(()=>{var Hm=Object.defineProperty;var Wm=(n,e)=>{for(var t in e)Hm(n,t,{get:e[t],enumerable:!0})};var Af=0,lu=1,Ef=2;var Ri=1,Rf=2,Qr=3,Bs=0,Bn=1,cn=2,or=0,ea=1,Xi=2,cu=3,hu=4,Cf=5;var lr=100,Pf=101,If=102,Lf=103,Df=104,Nf=200,Ff=201,Uf=202,Of=203,uu=204,du=205,Bf=206,zf=207,kf=208,Gf=209,Vf=210,Hf=211,Wf=212,Xf=213,qf=214,_l=0,xl=1,vl=2,kr=3,yl=4,Ml=5,Sl=6,bl=7,fu=0,$f=1,Yf=2,qi=0,pu=1,mu=2,gu=3,xs=4,_u=5,xu=6,vu=7;var yu=300,vs=301,zs=302,oo=303,lo=304,Ls=1e3,zi=1001,wl=1002,ln=1003,ic=1004;var Mu=1005;var Un=1006,Zf=1007;var cr=1008;var jn=1009,Su=1010,bu=1011,ta=1012,sc=1013,Ci=1014,ci=1015,Pi=1016,rc=1017,ac=1018,hr=1020,wu=35902,Tu=35899,Au=1021,Eu=1022,Ii=1023,ki=1026,$i=1027,oc=1028,lc=1029,ks=1030,cc=1031;var hc=1033,co=33776,ho=33777,uo=33778,fo=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,_c=37496,xc=37488,vc=37489,po=37490,yc=37491,Mc=37808,Sc=37809,bc=37810,wc=37811,Tc=37812,Ac=37813,Ec=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,Fc=36492,Uc=36494,Oc=36495,Bc=36283,zc=36284,mo=36285,kc=36286;var Aa=2300,Tl=2301,ml=2302,jh=2303,Qh=2400,eu=2401,tu=2402;var Jf=3200;var Gc=0,Kf=1,ys="",yn="srgb",Ea="srgb-linear",Ra="linear",Xt="srgb";var gl=7680;var jf=519,Qf=512,ep=513,tp=514,Ru=515,np=516,ip=517,Cu=518,Pu=519,Iu=35044;var Lu="300 es",di=2e3,Gr=2001;function Xm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var qm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qm.Float16Array=Float16Array);function $m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sp(){let n=Ca("canvas");return n.style.display="block",n}var Bd={},Vr=null;function Pa(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function rp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function dt(...n){n=rp(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=rp(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fi(...n){let e=n.join(" ");e in Bd||(Bd[e]=!0,dt(...n))}function ap(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var op={[_l]:_l,[vl]:Sl,[yl]:yl,[kr]:Ml,[xl]:xl,[Sl]:vl,[bl]:bl,[Ml]:kr},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,Al=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function Ym(n,e){return(n%e+e)%e}function wh(n,e,t){return(1-t)*n+t*e}function Vc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Hc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function cp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Bu=class Bu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bu.prototype.isVector2=!0;var me=Bu,Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zu=class zu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zu.prototype.isVector3=!0;var N=zu,Th=new N,zd=new Kn,ku=class ku{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=s[0],g=s[3],m=s[6],v=s[1],T=s[4],M=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*g+o*T+l*A,r[6]=a*m+o*M+l*_,r[1]=c*y+h*v+u*E,r[4]=c*g+h*T+u*A,r[7]=c*m+h*M+u*_,r[2]=d*y+f*v+p*E,r[5]=d*g+f*T+p*A,r[8]=d*m+f*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var wt=ku,Ah=new wt,kd=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let n={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ea]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:kd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:kd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var Ft=Zm();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,El=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mr===void 0&&(Mr=Ca("canvas")),Mr.width=e.width,Mr.height=e.height;let s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jm=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eh(s[a].image)):r.push(Eh(s[a]))}else r=Eh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Km=0,Rh=new N,Rn=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=Un,a=cr,o=Ii,l=jn,c=n.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Gs(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=yu;Rn.DEFAULT_ANISOTROPY=1;var Gu=class Gu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Dt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,E=(m+1)/2,A=(h+d)/4,_=(u+y)/4,w=(p+g)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=_/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gu.prototype.isVector4=!0;var Yt=Gu,Rl=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nc=class nc{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Qm)}lookAt(e,t,i){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Rs.crossVectors(i,ii),Rs.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Rs.crossVectors(i,ii)),Rs.normalize(),Uo.crossVectors(ii,Rs),s[0]=Rs.x,s[4]=Uo.x,s[8]=ii.x,s[1]=Rs.y,s[5]=Uo.y,s[9]=ii.y,s[2]=Rs.z,s[6]=Uo.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],v=i[3],T=i[7],M=i[11],E=i[15],A=s[0],_=s[4],w=s[8],F=s[12],C=s[1],O=s[5],G=s[9],B=s[13],W=s[2],$=s[6],ee=s[10],Y=s[14],le=s[3],J=s[7],oe=s[11],Re=s[15];return r[0]=a*A+o*C+l*W+c*le,r[4]=a*_+o*O+l*$+c*J,r[8]=a*w+o*G+l*ee+c*oe,r[12]=a*F+o*B+l*Y+c*Re,r[1]=h*A+u*C+d*W+f*le,r[5]=h*_+u*O+d*$+f*J,r[9]=h*w+u*G+d*ee+f*oe,r[13]=h*F+u*B+d*Y+f*Re,r[2]=p*A+y*C+g*W+m*le,r[6]=p*_+y*O+g*$+m*J,r[10]=p*w+y*G+g*ee+m*oe,r[14]=p*F+y*B+g*Y+m*Re,r[3]=v*A+T*C+M*W+E*le,r[7]=v*_+T*O+M*$+E*J,r[11]=v*w+T*G+M*ee+E*oe,r[15]=v*F+T*B+M*Y+E*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],v=l*f-c*d,T=o*f-c*u,M=o*d-l*u,E=a*f-c*h,A=a*d-l*h,_=a*u-o*h;return t*(y*v-g*T+m*M)-i*(p*v-g*E+m*A)+s*(p*T-y*E+m*_)-r*(p*M-y*A+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],v=t*o-i*a,T=t*l-s*a,M=t*c-r*a,E=i*l-s*o,A=i*c-r*o,_=s*c-r*l,w=h*y-u*p,F=h*g-d*p,C=h*m-f*p,O=u*g-d*y,G=u*m-f*y,B=d*m-f*g,W=v*B-T*G+M*O+E*C-A*F+_*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/W;return e[0]=(o*B-l*G+c*O)*$,e[1]=(s*G-i*B-r*O)*$,e[2]=(y*_-g*A+m*E)*$,e[3]=(d*A-u*_-f*E)*$,e[4]=(l*C-a*B-c*F)*$,e[5]=(t*B-s*C+r*F)*$,e[6]=(g*M-p*_-m*T)*$,e[7]=(h*_-d*M+f*T)*$,e[8]=(a*G-o*C+c*w)*$,e[9]=(i*C-t*G-r*w)*$,e[10]=(p*A-y*M+m*v)*$,e[11]=(u*M-h*A-f*v)*$,e[12]=(o*F-a*O-l*w)*$,e[13]=(t*O-i*F+s*w)*$,e[14]=(y*T-p*E-g*v)*$,e[15]=(h*E-u*T+d*v)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,v=l*c,T=l*h,M=l*u,E=i.x,A=i.y,_=i.z;return s[0]=(1-(y+m))*E,s[1]=(f+M)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(d+m))*A,s[6]=(g+v)*A,s[7]=0,s[8]=(p+T)*_,s[9]=(g-v)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=di,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===di)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nc.prototype.isMatrix4=!0;var zt=nc,Sr=new N,Mi=new zt,jm=new N(0,0,0),Qm=new N(1,1,1),Rs=new N,Uo=new N,ii=new N,Vd=new zt,Hd=new Kn,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eg=0,Wd=new N,br=new Kn,ls=new zt,Oo=new N,fa=new N,tg=new N,ng=new Kn,Xd=new N(1,0,0),qd=new N(0,1,0),$d=new N(0,0,1),Yd={type:"added"},ig={type:"removed"},wr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ph=!0,Ih=!0,Mn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Ti,i=new Kn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new wt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(qd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Wd.copy(e).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(qd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(fa,Oo,this.up):ls.lookAt(Oo,fa,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),br.setFromRotationMatrix(ls),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),wr.child=e,this.dispatchEvent(wr),wr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ig),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=e}};Mn.DEFAULT_UP=new N(0,1,0);var fn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Lh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=Ym(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Lh(a,r,e+1/3),this.g=Lh(a,r,e),this.b=Lh(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function i(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=hp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return Ft.workingToColorSpace(Gn.copy(this),e),Math.round(Dt(Gn.r*255,0,255))*65536+Math.round(Dt(Gn.g*255,0,255))*256+Math.round(Dt(Gn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Gn.copy(this),t);let i=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=yn){Ft.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,i=Gn.g,s=Gn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Js),Si.s===0&&(Si.h=Js.h),Js.s===0&&(Js.h=Si.h);let i=wh(Si.h,Js.h,t),s=wh(Si.s,Js.s,t),r=wh(Si.l,Js.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new $e;$e.NAMES=hp;var Vn=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new N,cs=new N,Dh=new N,hs=new N,Tr=new N,Ar=new N,Zd=new N,Nh=new N,Fh=new N,Uh=new N,Oh=new Yt,Bh=new Yt,zh=new Yt,Xr=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),cs.subVectors(i,t),Dh.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(cs),l=bi.dot(Dh),c=cs.dot(cs),h=cs.dot(Dh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Oh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),cs.subVectors(e,t),bi.cross(cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),bi.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,i),Ar.subVectors(r,i),Nh.subVectors(e,i);let l=Tr.dot(Nh),c=Ar.dot(Nh);if(l<=0&&c<=0)return t.copy(i);Fh.subVectors(e,s);let h=Tr.dot(Fh),u=Ar.dot(Fh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Tr,a);Uh.subVectors(e,r);let f=Tr.dot(Uh),p=Ar.dot(Uh);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ar,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Zd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Zd,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(Tr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),zo.subVectors(this.max,pa),Er.subVectors(e.a,pa),Rr.subVectors(e.b,pa),Cr.subVectors(e.c,pa),!kh(rg,Er,Rr,Cr,zo)))return!1;Cs.subVectors(Rr,Er),Ps.subVectors(Cr,Rr),Ks.subVectors(Er,Cr);let t=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-Ks.z,Ks.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,Ks.z,0,-Ks.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-Ks.y,Ks.x,0];return kh(t,Er,Rr,Cr,zo)?(ko.crossVectors(Cs,Ps),t=[ko.x,ko.y,ko.z],kh(t,Er,Rr,Cr,zo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new N,new N,new N,new N,new N,new N,new N,new N],wi=new N,Bo=new Vi,Er=new N,Rr=new N,Cr=new N,Cs=new N,Ps=new N,Ks=new N,pa=new N,zo=new N,ko=new N,js=new N,rg=[1,0,0,0,1,0,0,0,1];function kh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){js.fromArray(n,r);let o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=e.dot(js),c=t.dot(js),h=i.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vn=new N,Go=new me,ag=0,Nn=class extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Iu,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?Hc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.array)}};var Da=class extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},og=new Vi,ma=new N,Gh=new N,ps=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):og.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Gh)),this.expandByPoint(ma.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lg=0,ui=new zt,Vh=new Mn,Pr=new N,si=new Vi,ga=new Vi,Oi=new N,Vo=new N,Ho=new N,Jt=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?Na:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new wt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,si.min),Ho.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Vo.addVectors(si.min,ga.min),Ho.addVectors(si.max,ga.max),si.expandByPoint(Vo),si.expandByPoint(Ho)):(si.expandByPoint(ga.min),si.expandByPoint(ga.max))}si.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Oi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Oi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oi.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Oi.add(Pr)),s=Math.max(s,i.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new N,l[F]=new N;let h=new N,u=new N,d=new N,f=new me,p=new me,y=new me,g=new N,m=new N;function v(F,C,O){c[F]=c[C]=c[O]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,O),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,O),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let G=1/(p.x*y.y-y.x*p.y);isFinite(G)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(G),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(G),o[F].add(g),o[C].add(g),o[O].add(g),l[F].add(m),l[C].add(m),l[O].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,C=T.length;F<C;++F){let O=T[F],G=O.start,B=O.count;for(let W=G,$=Math.min(e.count,G+B);W<$;W+=3)v(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let M=new N,E=new N,A=new N,_=new N;function w(F){A.fromBufferAttribute(s,F),_.copy(A);let C=o[F];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,C);let G=E.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,G)}for(let F=0,C=i.count;F<C;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Nn(d,h,u)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=Gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var qn=new N,Fa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Hc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.data.array)}},Hh=new N,cg=new N,hg=new wt,ri=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hh.subVectors(i,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hg.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ug=0,Ai=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=ea,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=du,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hi=class extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,_a=new N,Lr=new N,Dr=new N,Nr=new me,xa=new me,up=new zt,Wo=new N,va=new N,Xo=new N,Kd=new me,Wh=new me,jd=new me,ms=class extends Mn{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(t,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Fa(i,3,0,!1)),Ir.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;qo(Wo.set(-.5,-.5,0),Dr,a,Lr,s,r),qo(va.set(.5,-.5,0),Dr,a,Lr,s,r),qo(Xo.set(.5,.5,0),Dr,a,Lr,s,r),Kd.set(0,0),Wh.set(1,0),jd.set(1,1);let o=e.ray.intersectTriangle(Wo,va,Xo,!1,_a);if(o===null&&(qo(va.set(-.5,.5,0),Dr,a,Lr,s,r),Wh.set(0,1),o=e.ray.intersectTriangle(Wo,Xo,va,!1,_a),o===null))return;let l=e.ray.origin.distanceTo(_a);l<e.near||l>e.far||t.push({distance:l,point:_a.clone(),uv:Xr.getInterpolation(_a,Wo,va,Xo,Kd,Wh,jd,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function qo(n,e,t,i,s,r){Nr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xa.x=r*Nr.x-s*Nr.y,xa.y=s*Nr.x+r*Nr.y):xa.copy(Nr),n.copy(e),n.x+=xa.x,n.y+=xa.y,n.applyMatrix4(up)}var ds=new N,Xh=new N,$o=new N,Yo=new N,Ua=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xh.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Xh);let r=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=Yo.dot(this.direction),l=-Yo.dot($o),c=Yo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector($o,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,M=Math.abs(l),E=Math.abs(c),A=Math.abs(h),_,w,F,C,O,G,B,W,$,ee,Y,le;if(M>=E&&M>=A?(F=l,G=u,$=p,le=m,l>=0?(_=c,w=h,C=d,O=f,B=y,W=g,ee=v,Y=T):(_=h,w=c,C=f,O=d,B=g,W=y,ee=T,Y=v)):E>=A?(F=c,G=d,$=y,le=v,c>=0?(_=h,w=l,C=f,O=u,B=g,W=p,ee=T,Y=m):(_=l,w=h,C=u,O=f,B=p,W=g,ee=m,Y=T)):(F=h,G=f,$=g,le=T,h>=0?(_=l,w=c,C=u,O=d,B=p,W=y,ee=m,Y=v):(_=c,w=l,C=d,O=u,B=y,W=p,ee=v,Y=m)),F===0)return null;let J=_/F,oe=w/F,Re=1/F,Ge=C-J*G,Qe=O-oe*G,ne=B-J*$,Ie=W-oe*$,ze=ee-J*le,Je=Y-oe*le,De=ze*Ie-Je*ne,it=Ge*Je-Qe*ze,Ht=ne*Qe-Ie*Ge;if(s){if(De<0||it<0||Ht<0)return null}else if((De<0||it<0||Ht<0)&&(De>0||it>0||Ht>0))return null;let je=De+it+Ht;if(je===0)return null;let Et=Re*(De*G+it*$+Ht*le);return(je>0?Et<0:Et>0)?null:this.at(Et/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new zt,Qs=new Ua,Zo=new ps,ef=new N,Jo=new N,Ko=new N,jo=new N,tf=new N,nf=new N,sf=new N,Qo=new me,el=new me,tl=new me,qh=new Yt,nl=new Yt,rf=new N,il=new N,_t=class extends Mn{constructor(e=new Jt,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){nl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(qh.fromBufferAttribute(a[c],t),o?nl.addScaledVector(qh,u):nl.addScaledVector(qh.sub(i),u))}i.add(nl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Zo.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Zo,ef)===null||Qs.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,E=T;M<E;M+=3){let A=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);s=sl(this,m,e,i,c,h,u,A,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=o.getX(g),T=o.getX(g+1),M=o.getX(g+2);s=sl(this,a,e,i,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,E=T;M<E;M+=3){let A=M,_=M+1,w=M+2;s=sl(this,m,e,i,c,h,u,A,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,T=g+1,M=g+2;s=sl(this,a,e,i,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function dg(n,e,t,i,s,r,a,o){let l;if(e.side===Bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Bs,o),l===null)return null;il.copy(o),il.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:n}}function sl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Jo),n.getVertexAttribute("position",l,Ko),n.getVertexAttribute("position",c,jo);let h=dg(n,e,t,i,Jo,Ko,jo,rf);if(h){let u=new N;Xr.getBarycoord(rf,Jo,Ko,jo,u),s&&(n.getVertexAttribute("uv",o,Qo),n.getVertexAttribute("uv",l,el),n.getVertexAttribute("uv",c,tl),h.uv=new me().addScaledVector(Qo,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),r&&(n.getVertexAttribute("uv1",o,Qo),n.getVertexAttribute("uv1",l,el),n.getVertexAttribute("uv1",c,tl),h.uv1=new me().addScaledVector(Qo,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),a&&(n.getVertexAttribute("normal",o,tf),n.getVertexAttribute("normal",l,nf),n.getVertexAttribute("normal",c,sf),h.normal=new N().addScaledVector(tf,u.x).addScaledVector(nf,u.y).addScaledVector(sf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Xr.getNormal(Jo,Ko,jo,d.normal),h.face=d,h.barycoord=u}return h}var Oa=class extends Rn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=ln,h=ln,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends Nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new zt,af=new zt,rl=[],of=new Vi,fg=new zt,ya=new _t,Ma=new ps,nr=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),of.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Ma.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),af.multiplyMatrices(i,Fr),ya.matrixWorld=af,ya.raycast(e,rl);for(let a=0,o=rl.length;a<o;a++){let l=rl[a];l.instanceId=r,l.object=this,t.push(l)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,oc,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new ps,pg=new me(.5,.5),al=new N,Ds=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-p,E-v).normalize(),s[1].setComponents(c+a,f+h,m+p,E+v).normalize(),s[2].setComponents(c+o,f+u,m+y,E+T).normalize(),s[3].setComponents(c-o,f-u,m-y,E-T).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,E-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,E-M).normalize(),t===di)s[5].setComponents(c+l,f+d,m+g,E+M).normalize();else if(t===Gr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=pg.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(al.x=s.normal.x>0?e.max.x:e.min.x,al.y=s.normal.y>0?e.max.y:e.min.y,al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new zt,Il=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ds),i[s].setFromProjectionMatrix(lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ds),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var qr=class extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ll=new N,Dl=new N,cf=new zt,Sa=new Ua,ol=new ps,$h=new N,hf=new N,Nl=class extends Mn{constructor(e=new Jt,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ll.fromBufferAttribute(t,s-1),Dl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ll.distanceTo(Dl);e.setAttribute("lineDistance",new xt(i,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,e.ray.intersectsSphere(ol)===!1)return;cf.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(cf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=h.getX(y),v=h.getX(y+1),T=ll(this,e,Sa,l,m,v,y);T&&t.push(T)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=ll(this,e,Sa,l,y,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=ll(this,e,Sa,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ll(this,e,Sa,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ll(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),Dl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ll,Dl,$h,hf)>i)return;$h.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($h);if(!(c<e.near||c>e.far))return{distance:c,point:hf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var uf=new N,df=new N,za=class extends Nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),df.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uf.distanceTo(df);e.setAttribute("lineDistance",new xt(i,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ka=class extends Rn{constructor(e=[],t=vs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends Rn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Rn{constructor(e,t,i=Ci,s,r,a,o=ln,l=ln,c,h=ki,u=1){if(h!==ki&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends gs{constructor(e,t=Ci,i=vs,s,r,a=ln,o=ln,l,c=ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ns=class n extends Jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function p(y,g,m,v,T,M,E,A,_,w,F){let C=M/_,O=E/w,G=M/2,B=E/2,W=A/2,$=_+1,ee=w+1,Y=0,le=0,J=new N;for(let oe=0;oe<ee;oe++){let Re=oe*O-B;for(let Ge=0;Ge<$;Ge++){let Qe=Ge*C-G;J[y]=Qe*v,J[g]=Re*T,J[m]=W,c.push(J.x,J.y,J.z),J[y]=0,J[g]=0,J[m]=A>0?1:-1,h.push(J.x,J.y,J.z),u.push(Ge/_),u.push(1-oe/w),Y+=1}}for(let oe=0;oe<w;oe++)for(let Re=0;Re<_;Re++){let Ge=d+Re+$*oe,Qe=d+Re+$*(oe+1),ne=d+(Re+1)+$*(oe+1),Ie=d+(Re+1)+$*oe;l.push(Ge,Qe,Ie),l.push(Qe,ne,Ie),le+=6}o.addGroup(f,le,F),f+=le,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ei=class n extends Jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=i/2,m=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function v(){let M=new N,E=new N,A=0,_=(t-e)/i;for(let w=0;w<=r;w++){let F=[],C=w/r,O=C*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,W=B*l+o,$=Math.sin(W),ee=Math.cos(W);E.x=O*$,E.y=-C*i+g,E.z=O*ee,u.push(E.x,E.y,E.z),M.set($,_,ee).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-C),F.push(p++)}y.push(F)}for(let w=0;w<s;w++)for(let F=0;F<r;F++){let C=y[F][w],O=y[F+1][w],G=y[F+1][w+1],B=y[F][w+1];(e>0||F!==0)&&(h.push(C,O,B),A+=3),(t>0||F!==r-1)&&(h.push(O,G,B),A+=3)}c.addGroup(m,A,0),m+=A}function T(M){let E=p,A=new me,_=new N,w=0,F=M===!0?e:t,C=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let O=p;for(let G=0;G<=s;G++){let W=G/s*l+o,$=Math.cos(W),ee=Math.sin(W);_.x=F*ee,_.y=g*C,_.z=F*$,u.push(_.x,_.y,_.z),d.push(0,C,0),A.x=$*.5+.5,A.y=ee*.5*C+.5,f.push(A.x,A.y),p++}for(let G=0;G<s;G++){let B=E+G,W=O+G;M===!0?h.push(W,W+1,B):h.push(W+1,W,B),w+=3}c.addGroup(m,w,M===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends Ei{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fl=class n extends Jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new N,M=new N,E=new N;for(let A=0;A<t.length;A+=3)f(t[A+0],T),f(t[A+1],M),f(t[A+2],E),l(T,M,E,v)}function l(v,T,M,E){let A=E+1,_=[];for(let w=0;w<=A;w++){_[w]=[];let F=v.clone().lerp(M,w/A),C=T.clone().lerp(M,w/A),O=A-w;for(let G=0;G<=O;G++)G===0&&w===A?_[w][G]=F:_[w][G]=F.clone().lerp(C,G/O)}for(let w=0;w<A;w++)for(let F=0;F<2*(A-w)-1;F++){let C=Math.floor(F/2);F%2===0?(d(_[w][C+1]),d(_[w+1][C]),d(_[w][C])):(d(_[w][C+1]),d(_[w+1][C+1]),d(_[w+1][C]))}}function c(v){let T=new N;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let v=new N;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let M=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(M,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let T=a[v+0],M=a[v+2],E=a[v+4],A=Math.max(T,M,E),_=Math.min(T,M,E);A>.9&&_<.1&&(T<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,T){let M=v*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function p(){let v=new N,T=new N,M=new N,E=new N,A=new me,_=new me,w=new me;for(let F=0,C=0;F<r.length;F+=9,C+=6){v.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),A.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),E.copy(v).add(T).add(M).divideScalar(3);let O=g(E);y(A,C+0,v,O),y(_,C+2,T,O),y(w,C+4,M,O)}}function y(v,T,M,E){E<0&&v.x===1&&(a[T]=v.x-1),M.x===0&&M.z===0&&(a[T]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new zt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends oi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends $r{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ff=new N,pf=new N,Yh=new Du,Zh=new Du,Jh=new Du,Yr=class extends oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pf.subVectors(s[0],s[1]).add(s[0]),c=pf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ff),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Yh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),Zh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),Jh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Jh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Yh.calc(l),Zh.calc(l),Jh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function mg(n,e){let t=1-n;return t*t*e}function gg(n,e){return 2*(1-n)*n*e}function _g(n,e){return n*n*e}function wa(n,e,t,i){return mg(n,e)+gg(n,t)+_g(n,i)}function xg(n,e){let t=1-n;return t*t*t*e}function vg(n,e){let t=1-n;return 3*t*t*n*e}function yg(n,e){return 3*(1-n)*n*n*e}function Mg(n,e){return n*n*n*e}function Ta(n,e,t,i,s){return xg(n,e)+vg(n,t)+yg(n,i)+Mg(n,s)}var Wa=class extends oi{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends oi{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y),Ta(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends oi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends oi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends oi{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends oi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mf(o,l.x,c.x,h.x,u.x),mf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Yr,CubicBezierCurve:Wa,CubicBezierCurve3:Ol,EllipseCurve:$r,LineCurve:Xa,LineCurve3:Bl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:$a,SplineCurve:Ya}),kl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Za=class extends kl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xa(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new qa(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Wa(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new $r(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zr=class extends Za{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Za().fromJSON(s))}return this}};function Sg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=dp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Eg(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ja(r,a,t,o,l,c,0),a}function dp(n,e,t,i,s){let r;if(s===Bg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=gf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=gf(a/i|0,n[a],n[a+1],r);return r&&Jr(r,r.next)&&(ja(r),r=r.next),r}function ir(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Jr(t,t.next)||on(t.prev,t,t.next)===0)){if(ja(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ja(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Lg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?wg(n,i,s,r):bg(n)){e.push(l.i,n.i,c.i),ja(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Tg(ir(n),e),Ja(n,e,t,i,s,r,2)):a===2&&Ag(n,e,t,i,s,r):Ja(ir(n),e,t,i,s,r,1);break}}}function bg(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ba(s,o,r,l,a,c,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),g=Math.max(h,u,d),m=nu(f,p,e,t,i),v=nu(y,g,e,t,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=m&&M&&M.z<=v;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&ba(o,h,l,u,c,d,T.x,T.y)&&on(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&ba(o,h,l,u,c,d,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&ba(o,h,l,u,c,d,T.x,T.y)&&on(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&ba(o,h,l,u,c,d,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Tg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Jr(i,s)&&pp(i,t,t.next,s)&&Ka(i,s)&&Ka(s,i)&&(e.push(i.i,t.i,s.i),ja(t),ja(t.next),t=n=s),t=t.next}while(t!==n);return ir(t)}function Ag(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fg(a,o)){let l=mp(a,o);a=ir(a,a.next),l=ir(l,l.next),Ja(a,e,t,i,s,r,0),Ja(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Eg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=dp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ng(c))}s.sort(Rg);for(let r=0;r<s.length;r++)t=Cg(s[r],t);return t}function Rg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Cg(n,e){let t=Pg(n,e);if(!t)return e;let i=mp(t,n);return ir(i,i.next),ir(t,t.next)}function Pg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Jr(n,t))return t;do{if(Jr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&fp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ka(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ig(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ig(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function Lg(n,e,t,i){let s=n;do s.z===0&&(s.z=nu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function nu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ng(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ba(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&fp(n,e,t,i,s,r,a,o)}function Fg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ug(n,e)&&(Ka(n,e)&&Ka(e,n)&&Og(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||Jr(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Jr(n,e){return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){let s=hl(on(n,e,t)),r=hl(on(n,e,i)),a=hl(on(t,i,n)),o=hl(on(t,i,e));return!!(s!==r&&a!==o||s===0&&cl(n,t,e)||r===0&&cl(n,i,e)||a===0&&cl(t,n,i)||o===0&&cl(t,e,i))}function cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function hl(n){return n>0?1:n<0?-1:0}function Ug(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ka(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function Og(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mp(n,e){let t=iu(n.i,n.x,n.y),i=iu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function gf(n,e,t,i){let s=iu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function iu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var su=class{static triangulate(e,t,i=2){return Sg(e,t,i)}},tr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];_f(e),xf(i,e);let a=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,xf(i,t[l]);let o=su.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Qa=class n extends Jt{constructor(e=new Zr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:zg,T,M=!1,E,A,_,w;if(m){T=m.getSpacedPoints(h),M=!0,d=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ae),A=new N,_=new N,w=new N}d||(g=0,f=0,p=0,y=0);let F=o.extractPoints(c),C=F.shape,O=F.holes;!tr.isClockWise(C)&&(C=C.reverse());for(let ae=0,Se=O.length;ae<Se;ae++){let ge=O[ae];tr.isClockWise(ge)&&(O[ae]=ge.reverse())}function B(ae){let ge=10000000000000001e-36,Oe=ae[0];for(let Ce=1;Ce<=ae.length;Ce++){let pt=Ce%ae.length,tt=ae[pt],gt=tt.x-Oe.x,Rt=tt.y-Oe.y,Ct=gt*gt+Rt*Rt,U=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(Oe.x),Math.abs(Oe.y)),Zt=ge*U*U;if(Ct<=Zt){ae.splice(pt,1),Ce--;continue}Oe=tt}}B(C),O.forEach(B);let W=O.length,$=C;for(let ae=0;ae<W;ae++){let Se=O[ae];C=C.concat(Se)}function ee(ae,Se,ge){return Se||ut("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(Se,ge)}let Y=C.length;function le(ae,Se,ge){let Oe,Ce,pt,tt=ae.x-Se.x,gt=ae.y-Se.y,Rt=ge.x-ae.x,Ct=ge.y-ae.y,U=tt*tt+gt*gt,Zt=tt*Ct-gt*Rt;if(Math.abs(Zt)>Number.EPSILON){let Tt=Math.sqrt(U),Ot=Math.sqrt(Rt*Rt+Ct*Ct),_e=Se.x-gt/Tt,$t=Se.y+tt/Tt,st=ge.x-Ct/Ot,qe=ge.y+Rt/Ot,R=((st-_e)*Ct-(qe-$t)*Rt)/(tt*Ct-gt*Rt);Oe=_e+tt*R-ae.x,Ce=$t+gt*R-ae.y;let S=Oe*Oe+Ce*Ce;if(S<=2)return new me(Oe,Ce);pt=Math.sqrt(S/2)}else{let Tt=!1;tt>Number.EPSILON?Rt>Number.EPSILON&&(Tt=!0):tt<-Number.EPSILON?Rt<-Number.EPSILON&&(Tt=!0):Math.sign(gt)===Math.sign(Ct)&&(Tt=!0),Tt?(Oe=-gt,Ce=tt,pt=Math.sqrt(U)):(Oe=tt,Ce=gt,pt=Math.sqrt(U/2))}return new me(Oe/pt,Ce/pt)}let J=[];for(let ae=0,Se=$.length,ge=Se-1,Oe=ae+1;ae<Se;ae++,ge++,Oe++)ge===Se&&(ge=0),Oe===Se&&(Oe=0),J[ae]=le($[ae],$[ge],$[Oe]);let oe=[],Re,Ge=J.concat();for(let ae=0,Se=W;ae<Se;ae++){let ge=O[ae];Re=[];for(let Oe=0,Ce=ge.length,pt=Ce-1,tt=Oe+1;Oe<Ce;Oe++,pt++,tt++)pt===Ce&&(pt=0),tt===Ce&&(tt=0),Re[Oe]=le(ge[Oe],ge[pt],ge[tt]);oe.push(Re),Ge=Ge.concat(Re)}let Qe;if(g===0)Qe=tr.triangulateShape($,O);else{let ae=[],Se=[];for(let ge=0;ge<g;ge++){let Oe=ge/g,Ce=f*Math.cos(Oe*Math.PI/2),pt=p*Math.sin(Oe*Math.PI/2)+y;for(let tt=0,gt=$.length;tt<gt;tt++){let Rt=ee($[tt],J[tt],pt);it(Rt.x,Rt.y,-Ce),Oe===0&&ae.push(Rt)}for(let tt=0,gt=W;tt<gt;tt++){let Rt=O[tt];Re=oe[tt];let Ct=[];for(let U=0,Zt=Rt.length;U<Zt;U++){let Tt=ee(Rt[U],Re[U],pt);it(Tt.x,Tt.y,-Ce),Oe===0&&Ct.push(Tt)}Oe===0&&Se.push(Ct)}}Qe=tr.triangulateShape(ae,Se)}let ne=Qe.length,Ie=p+y;for(let ae=0;ae<Y;ae++){let Se=d?ee(C[ae],Ge[ae],Ie):C[ae];M?(_.copy(E.normals[0]).multiplyScalar(Se.x),A.copy(E.binormals[0]).multiplyScalar(Se.y),w.copy(T[0]).add(_).add(A),it(w.x,w.y,w.z)):it(Se.x,Se.y,0)}for(let ae=1;ae<=h;ae++)for(let Se=0;Se<Y;Se++){let ge=d?ee(C[Se],Ge[Se],Ie):C[Se];M?(_.copy(E.normals[ae]).multiplyScalar(ge.x),A.copy(E.binormals[ae]).multiplyScalar(ge.y),w.copy(T[ae]).add(_).add(A),it(w.x,w.y,w.z)):it(ge.x,ge.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let Se=ae/g,ge=f*Math.cos(Se*Math.PI/2),Oe=p*Math.sin(Se*Math.PI/2)+y;for(let Ce=0,pt=$.length;Ce<pt;Ce++){let tt=ee($[Ce],J[Ce],Oe);it(tt.x,tt.y,u+ge)}for(let Ce=0,pt=O.length;Ce<pt;Ce++){let tt=O[Ce];Re=oe[Ce];for(let gt=0,Rt=tt.length;gt<Rt;gt++){let Ct=ee(tt[gt],Re[gt],Oe);M?it(Ct.x,Ct.y+T[h-1].y,T[h-1].x+ge):it(Ct.x,Ct.y,u+ge)}}}ze(),Je();function ze(){let ae=s.length/3;if(d){let Se=0,ge=Y*Se;for(let Oe=0;Oe<ne;Oe++){let Ce=Qe[Oe];Ht(Ce[2]+ge,Ce[1]+ge,Ce[0]+ge)}Se=h+g*2,ge=Y*Se;for(let Oe=0;Oe<ne;Oe++){let Ce=Qe[Oe];Ht(Ce[0]+ge,Ce[1]+ge,Ce[2]+ge)}}else{for(let Se=0;Se<ne;Se++){let ge=Qe[Se];Ht(ge[2],ge[1],ge[0])}for(let Se=0;Se<ne;Se++){let ge=Qe[Se];Ht(ge[0]+Y*h,ge[1]+Y*h,ge[2]+Y*h)}}i.addGroup(ae,s.length/3-ae,0)}function Je(){let ae=s.length/3,Se=0;De($,Se),Se+=$.length;for(let ge=0,Oe=O.length;ge<Oe;ge++){let Ce=O[ge];De(Ce,Se),Se+=Ce.length}i.addGroup(ae,s.length/3-ae,1)}function De(ae,Se){let ge=ae.length;for(;--ge>=0;){let Oe=ge,Ce=ge-1;Ce<0&&(Ce=ae.length-1);for(let pt=0,tt=h+g*2;pt<tt;pt++){let gt=Y*pt,Rt=Y*(pt+1),Ct=Se+Oe+gt,U=Se+Ce+gt,Zt=Se+Ce+Rt,Tt=Se+Oe+Rt;je(Ct,U,Zt,Tt)}}}function it(ae,Se,ge){l.push(ae),l.push(Se),l.push(ge)}function Ht(ae,Se,ge){Et(ae),Et(Se),Et(ge);let Oe=s.length/3,Ce=v.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);Mt(Ce[0]),Mt(Ce[1]),Mt(Ce[2])}function je(ae,Se,ge,Oe){Et(ae),Et(Se),Et(Oe),Et(Se),Et(ge),Et(Oe);let Ce=s.length/3,pt=v.generateSideWallUV(i,s,Ce-6,Ce-3,Ce-2,Ce-1);Mt(pt[0]),Mt(pt[1]),Mt(pt[3]),Mt(pt[1]),Mt(pt[2]),Mt(pt[3])}function Et(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Mt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return kg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zl[s.type]().fromJSON(s)),new n(i,e.options)}},zg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-p),new me(y,1-m)]:[new me(o,1-l),new me(h,1-u),new me(f,1-p),new me(g,1-m)]}};function kg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sr=class n extends Fl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},eo=class n extends Jt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new me,f=new N,p=new N,y=new N,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=t;v++){let T=i+v*h*s,M=Math.sin(T),E=Math.cos(T);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*E,a.push(u.x,u.y,u.z),d.x=v/t,d.y=A/(e.length-1),o.push(d.x,d.y);let _=l[3*A+0]*M,w=l[3*A+1],F=l[3*A+0]*E;c.push(_,w,F)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let M=T+v*e.length,E=M,A=M+e.length,_=M+e.length+1,w=M+1;r.push(E,A,w),r.push(_,w,A)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Sn=class n extends Jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let T=0;T<c;T++){let M=T*u-r;p.push(M,-v,0),y.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),A=v+1+c*m;f.push(T,M,A),f.push(M,E,A)}this.setIndex(f),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},to=class n extends Jt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new N,p=new me;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let v=m+g,T=v,M=v+i+1,E=v+i+2,A=v+1;o.push(T,M,A),o.push(M,E,A)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Kr=class n extends Jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let v=[],T=m/i,M=a+T*o,E=e*Math.cos(M),A=Math.sqrt(e*e-E*E),_=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let F=w/t,C=s+F*r;u.x=-A*Math.cos(C),u.y=E,u.z=A*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(F+_,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let T=h[m][v+1],M=h[m][v],E=h[m+1][v],A=h[m+1][v+1];(m!==0||a>0)&&f.push(T,M,A),(m!==i-1||l<Math.PI)&&f.push(M,E,A)}this.setIndex(f),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rr=class n extends Jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,p=new N;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,T=(s+1)*(y-1)+g,M=(s+1)*y+g;l.push(m,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var no=class n extends Jt{constructor(e=new $a(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new me,h=new N,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function y(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),v(),m()}function g(T){h=e.getPointAt(T/t,h);let M=a.normals[T],E=a.binormals[T];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,w=Math.sin(_),F=-Math.cos(_);l.x=F*M.x+w*E.x,l.y=F*M.y+w*E.y,l.z=F*M.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let E=(s+1)*(T-1)+(M-1),A=(s+1)*T+(M-1),_=(s+1)*T+M,w=(s+1)*(T-1)+M;p.push(E,A,w),p.push(A,_,w)}}function v(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _s=class extends Ai{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(vf(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(vf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function vf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var gp={clone:ur,merge:Hn},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gl=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ar=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vl=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=e,o=2*t-i;break;case tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,l=2*i-t;break;case tu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*y+.5*p,M=f*g-f*y;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+T*a[l+E]+M*a[u+E];return r}},Xl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ql=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends Fs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],T=u[m+1],M=e*d+p*2,E=h[M],A=h[M+1],_=Xg(i,t,v,E,s);r[p]=_p(_,y,T,A,g)}return r}};function _p(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Wg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Xg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=_p(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Wg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ul(e.settings)&&(i.settings={inTangents:Ur(e.settings.inTangents,Array),outTangents:Ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return dt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ul(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ul(this.settings)&&(Mf(this.settings.inTangents,e),Mf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ut("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$m(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Tl;var Us=class extends li{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Aa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends li{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Aa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Kl.prototype.ValueTypeName="vector";var jl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new jl,Ql=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pi=class extends so{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kh=new zt,Sf=new N,bf=new N,ec=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dl=new N,fl=new Kn,Bi=new N,ro=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,fl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(dl,fl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Is=new N,wf=new me,Tf=new me,dn=class extends ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ao=class extends ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends ec{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Or=-90,Br=1,jr=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Or,Br,e,t);s.layers=this.layers,this.add(s);let r=new dn(Or,Br,e,t);r.layers=this.layers,this.add(r);let a=new dn(Or,Br,e,t);a.layers=this.layers,this.add(a);let o=new dn(Or,Br,e,t);o.layers=this.layers,this.add(o);let l=new dn(Or,Br,e,t);l.layers=this.layers,this.add(l);let c=new dn(Or,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},tc=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fu="\\[\\]\\.:\\/",qg=new RegExp("["+Fu+"]","g"),Uu="[^"+Fu+"]",$g="[^"+Fu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),Zg=/(WCOD+)?/.source.replace("WCOD",$g),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),jg=new RegExp("^"+Yg+Zg+Jg+Kg+"$"),Qg=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"],au=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(i)||pl.includes(t.objectIndex)||pl.includes(s)||pl.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=au;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var Vu=class Vu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Vu.prototype.isMatrix2=!0;var ou=Vu;function Ou(n,e,t,i){let s=e0(i);switch(t){case Au:return n*e;case oc:return n*e/s.components*s.byteLength;case lc:return n*e/s.components*s.byteLength;case ks:return n*e*2/s.components*s.byteLength;case cc:return n*e*2/s.components*s.byteLength;case Eu:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case hc:return n*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case pc:return Math.max(n,16)*Math.max(e,8)/4;case uc:case fc:return Math.max(n,8)*Math.max(e,8)/2;case mc:case gc:case xc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case po:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Uc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bc:case zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mo:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(n){switch(n){case jn:case Su:return{byteLength:1,components:1};case ta:case bu:case Pi:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case Ci:case sc:case ci:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n0(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Y0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,e_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,G_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ax=`#define STANDARD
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
}`,Ex=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Px=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Nx=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:_0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:T0,common:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:U0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Y0,envmap_vertex:B0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:G0,fog_pars_fragment:V0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:$0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:e_,lights_fragment_begin:t_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:__,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:M_,normal_pars_fragment:S_,normal_pars_vertex:b_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:F_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:H_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:$_,tonemapping_fragment:Y_,tonemapping_pars_fragment:Z_,transmission_fragment:J_,transmission_pars_fragment:K_,uv_pars_fragment:j_,uv_pars_vertex:Q_,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ax,cube_frag:ox,depth_vert:lx,depth_frag:cx,distance_vert:hx,distance_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ax,meshphysical_frag:Ex,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Ix,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Fx},xo=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:or});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===cr&&(t.minFilter=Un),new jr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new _t(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===vs||e.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $c(n,e,t){return new xo(n,{minFilter:cr,generateMipmaps:e,type:Pi,colorSpace:Ea,depthBuffer:t})}function ia(n,e,t){return new bn({name:n,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:Bn,blending:or,depthTest:!1,depthWrite:!1})}function vp(n){return ia(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yp(n){return ia(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,Mp=256,Ox=512,Xu=class{constructor(e){this._cubeMapGenerator=new qc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vc(6/r),16),Ux),o=Math.min(2*a,Mp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=$c(a,!1,!1),i.texture.minFilter=Un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Bx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vs||e.mapping===zs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vc(s),Mp),Ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$c(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Bx(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Zi={basic:{uniforms:Hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Hn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Hn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new $e(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Hn([ke.points,ke.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Hn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Hn([ke.common,ke.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Hn([ke.sprite,ke.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:Hn([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:Hn([ke.lights,ke.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Zi.physical={uniforms:Hn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Wc={r:0,b:0,g:0},zx=new zt,Gp=new wt;Gp.set(-1,0,0,0,1,0,0,0,1);function kx(n,e,t,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let _=A.mapping;(_===vs||_===zs||_===oo||_===lo)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(E):A=e.get(A)}return A}function g(E){let A=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let w=E.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==w){let F=A.image;if(!(F&&(A.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new Xu(n)),_.renderTarget=p.fromTexture(A,w,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(E){let A=!1,_=y(E);_===null?T(a,o):_&&_.isColor&&(T(_,1),A=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,A){let _=y(A);_&&_.isCubeTexture?(c===void 0&&(c=new _t(new Ns(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ur(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=Ft.getTransfer(_.colorSpace)!==Xt,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new _t(new Sn(2,2),new bn({name:"BackgroundMaterial",uniforms:ur(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(_.colorSpace)!==Xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,A){E.getRGB(Wc,Nu(n)),t.buffers.color.setClear(Wc.r,Wc.g,Wc.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:m,addToRenderList:v,dispose:M}}function Gx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(O,G,B,W,$){let ee=!1,Y=u(O,W,B,G);r!==Y&&(r=Y,c(r.object)),ee=f(O,W,B,$),ee&&p(O,W,B,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,M(O,G,B,W),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function u(O,G,B,W){let $=W.wireframe===!0,ee=i[G.id];ee===void 0&&(ee={},i[G.id]=ee);let Y=O.isInstancedMesh===!0?O.id:0,le=ee[Y];le===void 0&&(le={},ee[Y]=le);let J=le[B.id];J===void 0&&(J={},le[B.id]=J);let oe=J[$];return oe===void 0&&(oe=d(l()),J[$]=oe),oe}function d(O){let G=[],B=[],W=[];for(let $=0;$<t;$++)G[$]=0,B[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:W,object:O,attributes:{},index:null}}function f(O,G,B,W){let $=r.attributes,ee=G.attributes,Y=0,le=B.getAttributes();for(let J in le)if(le[J].location>=0){let Re=$[J],Ge=ee[J];if(Ge===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Ge=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Ge=O.instanceColor)),Re===void 0||Re.attribute!==Ge||Ge&&Re.data!==Ge.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function p(O,G,B,W){let $={},ee=G.attributes,Y=0,le=B.getAttributes();for(let J in le)if(le[J].location>=0){let Re=ee[J];Re===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Re=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Re=O.instanceColor));let Ge={};Ge.attribute=Re,Re&&Re.data&&(Ge.data=Re.data),$[J]=Ge,Y++}r.attributes=$,r.attributesNum=Y,r.index=W}function y(){let O=r.newAttributes;for(let G=0,B=O.length;G<B;G++)O[G]=0}function g(O){m(O,0)}function m(O,G){let B=r.newAttributes,W=r.enabledAttributes,$=r.attributeDivisors;B[O]=1,W[O]===0&&(n.enableVertexAttribArray(O),W[O]=1),$[O]!==G&&(n.vertexAttribDivisor(O,G),$[O]=G)}function v(){let O=r.newAttributes,G=r.enabledAttributes;for(let B=0,W=G.length;B<W;B++)G[B]!==O[B]&&(n.disableVertexAttribArray(B),G[B]=0)}function T(O,G,B,W,$,ee,Y){Y===!0?n.vertexAttribIPointer(O,G,B,$,ee):n.vertexAttribPointer(O,G,B,W,$,ee)}function M(O,G,B,W){y();let $=W.attributes,ee=B.getAttributes(),Y=G.defaultAttributeValues;for(let le in ee){let J=ee[le];if(J.location>=0){let oe=$[le];if(oe===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let Re=oe.normalized,Ge=oe.itemSize,Qe=e.get(oe);if(Qe===void 0)continue;let ne=Qe.buffer,Ie=Qe.type,ze=Qe.bytesPerElement,Je=Ie===n.INT||Ie===n.UNSIGNED_INT||oe.gpuType===sc;if(oe.isInterleavedBufferAttribute){let De=oe.data,it=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ht=oe.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let je=0;je<J.locationSize;je++)m(J.location+je,De.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let je=0;je<J.locationSize;je++)g(J.location+je);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let je=0;je<J.locationSize;je++)T(J.location+je,Ge/J.locationSize,Ie,Re,it*ze,(Ht+Ge/J.locationSize*je)*ze,Je)}else{if(oe.isInstancedBufferAttribute){for(let De=0;De<J.locationSize;De++)m(J.location+De,oe.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<J.locationSize;De++)g(J.location+De);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let De=0;De<J.locationSize;De++)T(J.location+De,Ge/J.locationSize,Ie,Re,Ge*ze,Ge/J.locationSize*De*ze,Je)}}else if(Y!==void 0){let Re=Y[le];if(Re!==void 0)switch(Re.length){case 2:n.vertexAttrib2fv(J.location,Re);break;case 3:n.vertexAttrib3fv(J.location,Re);break;case 4:n.vertexAttrib4fv(J.location,Re);break;default:n.vertexAttrib1fv(J.location,Re)}}}}v()}function E(){F();for(let O in i){let G=i[O];for(let B in G){let W=G[B];for(let $ in W){let ee=W[$];for(let Y in ee)h(ee[Y].object),delete ee[Y];delete W[$]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;let G=i[O.id];for(let B in G){let W=G[B];for(let $ in W){let ee=W[$];for(let Y in ee)h(ee[Y].object),delete ee[Y];delete W[$]}}delete i[O.id]}function _(O){for(let G in i){let B=i[G];for(let W in B){let $=B[W];if($[O.id]===void 0)continue;let ee=$[O.id];for(let Y in ee)h(ee[Y].object),delete ee[Y];delete $[O.id]}}}function w(O){for(let G in i){let B=i[G],W=O.isInstancedMesh===!0?O.id:0,$=B[W];if($!==void 0){for(let ee in $){let Y=$[ee];for(let le in Y)h(Y[le].object),delete Y[le];delete $[ee]}delete B[W],Object.keys(B).length===0&&delete i[G]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Vx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ii&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==ci&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:A}}function Wx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ri,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,T=v*4,M=m.clippingState||null;l.value=M,M=h(p,d,T,f);for(let E=0;E!==T;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,M=f;T!==y;++T,M+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Sp=256,Xx=3,qx=20,Vp=256,Hp=16,$x=3,Yx=new N,Zx=new $e,Ji=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Yx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Zx));let g=new jr(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sp,Vc(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===zs?this._setSize(e.image.length===0?Sp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$c(e,!1,!1),i=Math.log2(e)-Xx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$c(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jx(),this._integrationMaterial=Kx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$x)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Jx(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kx(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jx(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oo||f===lo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new xo(p.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===oo||f===lo,y=f===vs||f===zs;if(p||y){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ji(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Ji(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=vs:f===lo&&(d.mapping=zs),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ev(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fi("WebGLRenderer: "+i+" extension not supported."),s}}}function tv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,T=g.count>=65535?Na:Da,M=new T(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let _=y.array;m=y.version;for(let w=0,F=0;w<v;w+=3){let C=_[w+0],O=_[w+1],G=_[w+2];E[F++]=C,E[F++]=O,E[F++]=O,E[F++]=G,E[F++]=G,E[F++]=C}}else{m=g.version;for(let _=0,w=0;_<v;_+=3){let F=_+0,C=_+1,O=_+2;E[w++]=F,E[w++]=C,E[w++]=C,E[w++]=O,E[w++]=O,E[w++]=F}}M.version=m;let A=r.get(p);A&&e.remove(A),r.set(p,M)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function nv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sv(n,e,t){let i=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let F=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let M=o.attributes.position.count*T,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*E*4*u),_=new Ia(A,M,E,u);_.type=ci,_.needsUpdate=!0;let w=T*4;for(let C=0;C<u;C++){let O=g[C],G=m[C],B=v[C],W=M*E*4*C;for(let $=0;$<O.count;$++){let ee=$*w;f===!0&&(s.fromBufferAttribute(O,$),A[W+ee+0]=s.x,A[W+ee+1]=s.y,A[W+ee+2]=s.z,A[W+ee+3]=0),p===!0&&(s.fromBufferAttribute(G,$),A[W+ee+4]=s.x,A[W+ee+5]=s.y,A[W+ee+6]=s.z,A[W+ee+7]=0),y===!0&&(s.fromBufferAttribute(B,$),A[W+ee+8]=s.x,A[W+ee+9]=s.y,A[W+ee+10]=s.z,A[W+ee+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new me(M,E)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function rv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var av={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[xs]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function ov(n,e,t,i,s,r){let a=new ai(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Jt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new _t(h,u),f=new ao(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,v=null,T=[],M=!1,E=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let w=0;w<T.length;w++){let F=T[w];F.setSize&&F.setSize(A,_)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let _=a.width,w=a.height;T.length>0&&o===null&&(o=new ai(_,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new ai(_,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&T.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new gs(_,w),r===!0&&(c.format=$i,c.type=hr)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<T.length;C++){let O=T[C];O.setSize&&O.setSize(_,w),F&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(A,_){if(g||A.toneMapping===qi&&T.length===0)return!1;if(v=_,_!==null){let w=_.width,F=_.height;(a.width!==w||a.height!==F)&&this.setSize(w,F)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=m,g=!0;let _=performance.now(),w=(_-E)/1e3;E=_;let F=a,C=o;for(let O=0;O<T.length;O++){let G=T[O];G.enabled!==!1&&(G.render(A,C,F,w),G.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(p!==A.outputColorSpace||y!==A.toneMapping){p=A.outputColorSpace,y=A.toneMapping,u.defines={},Ft.getTransfer(p)===Xt&&(u.defines.SRGB_TRANSFER="");let O=av[y];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,A.setRenderTarget(v),A.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wp=new Rn,Xp=new gs(1,1),qp=new Ga(1),$p=new Ia,Yp=new Cl,Zp=new ka,bp=[],wp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function sa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yc(n,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),Pn(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),Pn(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),Pn(t,e)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,i))return;Ep.set(i),n.uniformMatrix2fv(this.addr,!1,Ep),Pn(t,i)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),Pn(t,i)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,i))return;Tp.set(i),n.uniformMatrix4fv(this.addr,!1,Tp),Pn(t,i)}}function mv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),Pn(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),Pn(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),Pn(t,e)}}function vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),Pn(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),Pn(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),Pn(t,e)}}function Zc(n){return n.version===0&&(n.compareFunction=Pu,n.needsUpdate=!0),n}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zc(Xp):r=Wp,t.setTexture2D(e||r,s)}function wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yp,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zc(qp):r=Zp,t.setTextureCube(e||r,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$p,s)}function Ev(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return yv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}function Rv(n,e){n.uniform1fv(this.addr,e)}function Cv(n,e){let t=sa(e,this.size,2);n.uniform2fv(this.addr,t)}function Pv(n,e){let t=sa(e,this.size,3);n.uniform3fv(this.addr,t)}function Iv(n,e){let t=sa(e,this.size,4);n.uniform4fv(this.addr,t)}function Lv(n,e){let t=sa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dv(n,e){let t=sa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nv(n,e){let t=sa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fv(n,e){n.uniform1iv(this.addr,e)}function Uv(n,e){n.uniform2iv(this.addr,e)}function Ov(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function zv(n,e){n.uniform1uiv(this.addr,e)}function kv(n,e){n.uniform2uiv(this.addr,e)}function Gv(n,e){n.uniform3uiv(this.addr,e)}function Vv(n,e){n.uniform4uiv(this.addr,e)}function Hv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zc(Xp):a=Wp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yp,r[a])}function Xv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Zc(qp):a=Zp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function qv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$p,r[a])}function $v(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Uv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},$u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function Rp(n,e){n.seq.push(e),n.map[e.id]=e}function Yv(n,e,t){let i=n.name,s=i.length;for(Hu.lastIndex=0;;){let r=Hu.exec(i),a=Hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rp(t,c===void 0?new qu(o,n,e):new $u(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Yu(o),Rp(t,u)),t=u}}}var na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Cp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zv=37297,Jv=0;function Kv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Pp=new wt;function jv(n){Ft._getMatrix(Pp,Ft.workingColorSpace,n);let e=`mat3( ${Pp.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ip(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kv(n.getShaderSource(e),o)}else return r}function Qv(n,e){let t=jv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[xs]:"ACESFilmic",[xu]:"AgX",[vu]:"Neutral",[_u]:"Custom"};function ty(n,e){let t=ey[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xc=new N;function ny(){Ft.getLuminanceCoefficients(Xc);let n=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function sy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ry(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _o(n){return n!==""}function Lp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(ay,oy)}function oy(n,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(n){return n.replace(ly,cy)}function cy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var hy={[Ri]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function uy(n){return hy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[zs]:"ENVMAP_MODE_REFRACTION"};function fy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[fu]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function my(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":py[n.combine]||"ENVMAP_BLENDING_NONE"}function gy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=uy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fy(t),u=my(t),d=iy(t),f=sy(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_o).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_o).join(`
`),g.length>0&&(g+=`
`)):(y=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),g=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Nt.tonemapping_pars_fragment:"",t.toneMapping!==qi?ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),a=Zu(a),a=Lp(a,t),a=Dp(a,t),o=Zu(o),o=Lp(o,t),o=Dp(o,t),a=Np(a),o=Np(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+a,T=m+g+o,M=Cp(s,s.VERTEX_SHADER,v),E=Cp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(E)||"",W=O.trim(),$=G.trim(),ee=B.trim(),Y=!0,le=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,E);else{let J=Ip(s,M,"vertex"),oe=Ip(s,E,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+J+`
`+oe)}else W!==""?dt("WebGLProgram: Program Info Log:",W):($===""||ee==="")&&(le=!1);le&&(C.diagnostics={runnable:Y,programLog:W,vertexShader:{log:$,prefix:y},fragmentShader:{log:ee,prefix:g}})}s.deleteShader(M),s.deleteShader(E),_=new na(s,p),w=ry(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Zv)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var _y=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ku(e),t.set(e,i)),i}},Ku=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function xy(n){return n===ks||n===po||n===mo}function vy(n,e,t,i,s,r){let a=new La,o=new Ju,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,F,C,O,G){let B=C.fog,W=O.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||$,ee),le=d[_.type],J=i.precision;_.precision!==null&&(J=i.getMaxPrecision(_.precision),J!==_.precision&&dt("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Re=oe!==void 0?oe.length:0,Ge=0;W.morphAttributes.position!==void 0&&(Ge=1),W.morphAttributes.normal!==void 0&&(Ge=2),W.morphAttributes.color!==void 0&&(Ge=3);let Qe,ne,Ie,ze;if(le){let Le=Zi[le];Qe=Le.vertexShader,ne=Le.fragmentShader}else{Qe=_.vertexShader,ne=_.fragmentShader;let Le=o.getVertexShaderStage(_),L=o.getFragmentShaderStage(_);o.update(_,Le,L),Ie=Le.id,ze=L.id}let Je=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,Ht=O.isBatchedMesh===!0,je=!!_.map,Et=!!_.matcap,Mt=!!Y,ae=Mt&&Y.isPMREMTexture===!0,Se=!!_.aoMap,ge=!!_.lightMap,Oe=!!_.bumpMap&&_.wireframe===!1,Ce=!!_.normalMap,pt=!!_.displacementMap,tt=!!_.emissiveMap,gt=!!_.metalnessMap,Rt=!!_.roughnessMap,Ct=_.anisotropy>0,U=_.clearcoat>0,Zt=_.diffuseRoughness>0,Tt=_.dispersion>0,Ot=_.retroreflectivity>0,_e=_.iridescence>0,$t=_.sheen>0,st=_.transmission>0,qe=Ct&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,X=U&&!!_.clearcoatRoughnessMap,he=Zt&&!!_.diffuseRoughnessMap,K=_e&&!!_.iridescenceMap,Ae=_e&&!!_.iridescenceThicknessMap,pe=$t&&!!_.sheenColorMap,j=$t&&!!_.sheenRoughnessMap,te=!!_.specularMap,ye=!!_.specularColorMap,Pe=!!_.specularIntensityMap,I=st&&!!_.transmissionMap,q=st&&!!_.thicknessMap,ce=!!_.gradientMap,ue=!!_.alphaMap,xe=_.alphaTest>0,Fe=!!_.alphaHash,at=!!_.extensions,de=qi;_.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(de=n.toneMapping);let mt=ae?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ve={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:ne,defines:_.defines,customVertexShaderID:Ie,customFragmentShaderID:ze,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:Ht,batchingColor:Ht&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,outputColorSpace:Je===null?n.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:je,matcap:Et,envMap:Mt,envMapMode:Mt&&Y.mapping,envMapPMREM:ae,envMapMaxLod:ae?mt.length-1:null,envMapSize:ae?mt[0].width:null,aoMap:Se,lightMap:ge,bumpMap:Oe,normalMap:Ce,displacementMap:pt,emissiveMap:tt,normalMapObjectSpace:Ce&&_.normalMapType===Kf,normalMapTangentSpace:Ce&&_.normalMapType===Gc,packedNormalMap:Ce&&_.normalMapType===Gc&&xy(_.normalMap.format),metalnessMap:gt,roughnessMap:Rt,anisotropy:Ct,anisotropyMap:qe,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Zt,diffuseRoughnessMap:he,dispersion:Tt,retroreflection:Ot,iridescence:_e,iridescenceMap:K,iridescenceThicknessMap:Ae,sheen:$t,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:te,specularColorMap:ye,specularIntensityMap:Pe,transmission:st,transmissionMap:I,thicknessMap:q,gradientMap:ce,opaque:_.transparent===!1&&_.blending===ea&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:Fe,combine:_.combine,mapUv:je&&f(_.map.channel),aoMapUv:Se&&f(_.aoMap.channel),lightMapUv:ge&&f(_.lightMap.channel),bumpMapUv:Oe&&f(_.bumpMap.channel),normalMapUv:Ce&&f(_.normalMap.channel),displacementMapUv:pt&&f(_.displacementMap.channel),emissiveMapUv:tt&&f(_.emissiveMap.channel),metalnessMapUv:gt&&f(_.metalnessMap.channel),roughnessMapUv:Rt&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:ye&&f(_.specularColorMap.channel),specularIntensityMapUv:Pe&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:ue&&f(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ce||Ct),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(je||ue),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&Ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Ge,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:je&&_.map.isVideoTexture===!0&&Ft.getTransfer(_.map.colorSpace)===Xt,decodeVideoTextureEmissive:tt&&_.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(_.emissiveMap.colorSpace)===Xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:at&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&_.extensions.multiDraw===!0||Ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)w.push(F),w.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],F;if(w){let C=Zi[w];F=gp.clone(C.uniforms)}else F=_.uniforms;return F}function T(_,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new gy(n,w,_,s),c.push(F),h.set(w,F)),F}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:A}}function yy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function My(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Up(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Op(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,y,g,m,v){v.reversedDepth===!0&&(g=-g);let T=o(d,f,p,y,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,y,g,m){let v=o(d,f,p,y,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||My),i.length>1&&i.sort(f||Up),s.length>1&&s.sort(f||Up)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Sy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Op,n.set(i,[a])):s>=r.length?(a=new Op,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function by(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ty=0;function Ay(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ey(n){let e=new by,t=wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new zt,a=new zt;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,g=0,m=0,v=0,T=0,M=0,E=0,A=0,_=0,w=0,F=0;c.sort(Ay);for(let O=0,G=c.length;O<G;O++){let B=c[O],W=B.color,$=B.intensity,ee=B.distance,Y=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ks?Y=B.shadow.map.texture:Y=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=W.r*$,u+=W.g*$,d+=W.b*$;else if(B.isSunLight){let le=e.get(B);if(le.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,oe=t.get(B);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=oe,i.sunShadowMap[p]=Y;let Re=J.getViewportCount();for(let Ge=0;Ge<Re;Ge++)i.sunShadowMatrix[y+Ge]=J.getMatrix(Ge),i.sunShadowCascade[y+Ge]=J._cascadeData[Ge];y+=Re,p++}i.sun[f]=le,f++}else if(B.isDirectionalLight){let le=e.get(B);if(le.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,oe=t.get(B);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,i.directionalShadow[g]=oe,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=B.shadow.matrix,E++}i.directional[g]=le,g++}else if(B.isSpotLight){let le=e.get(B);le.position.setFromMatrixPosition(B.matrixWorld),le.color.copy(W).multiplyScalar($),le.distance=ee,le.coneCos=Math.cos(B.angle),le.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),le.decay=B.decay,i.spot[v]=le;let J=B.shadow;if(B.map&&(i.spotLightMap[w]=B.map,w++,J.updateMatrices(B),B.castShadow&&F++),i.spotLightMatrix[v]=J.matrix,B.castShadow){let oe=t.get(B);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,i.spotShadow[v]=oe,i.spotShadowMap[v]=Y,_++}v++}else if(B.isRectAreaLight){let le=e.get(B);le.color.copy(W).multiplyScalar($),le.halfWidth.set(B.width*.5,0,0),le.halfHeight.set(0,B.height*.5,0),i.rectArea[T]=le,T++}else if(B.isPointLight){let le=e.get(B);if(le.color.copy(B.color).multiplyScalar(B.intensity),le.distance=B.distance,le.decay=B.decay,B.castShadow){let J=B.shadow,oe=t.get(B);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,oe.shadowCameraNear=J.camera.near,oe.shadowCameraFar=J.camera.far,i.pointShadow[m]=oe,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=B.shadow.matrix,A++}i.point[m]=le,m++}else if(B.isHemisphereLight){let le=e.get(B);le.skyColor.copy(B.color).multiplyScalar($),le.groundColor.copy(B.groundColor).multiplyScalar($),i.hemi[M]=le,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==A||C.numSpotShadows!==_||C.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-F,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=F,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=A,C.numSpotShadows=_,C.numSpotMaps=w,i.version=Ty++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Bp(n){let e=new Ey(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ry(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bp(n),e.set(s,[o])):r>=a.length?(o=new Bp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ly=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],zp=new zt,go=new N,Wu=new N;function Dy(n,e,t){let i=new Ds,s=new me,r=new me,a=new Yt,o=new Vl,l=new Hl,c={},h=t.maxTextureSize,u={[Bs]:Bn,[Bn]:Bs,[cn]:cn},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Cy,fragmentShader:Py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let m=this.type;this.render=function(A,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Rf&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),G=n.state;G.setBlending(or),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=m!==this.type;B&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach($=>$.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,$=A.length;W<$;W++){let ee=A[W],Y=ee.shadow;if(Y===void 0){dt("WebGLShadowMap:",ee,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let le=Y.getFrameExtents();s.multiply(le),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Y.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||B===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Qr){if(ee.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ai(s.x,s.y,{format:ks,type:Pi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),Y.map.texture.name=ee.name+".shadowMap",Y.map.depthTexture=new gs(s.x,s.y,ci),Y.map.depthTexture.name=ee.name+".shadowMapDepth",Y.map.depthTexture.format=ki,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln}else ee.isPointLight?(Y.map=new xo(s.x),Y.map.depthTexture=new Ga(s.x,Ci)):(Y.map=new ai(s.x,s.y),Y.map.depthTexture=new gs(s.x,s.y,Ci)),Y.map.depthTexture.name=ee.name+".shadowMap",Y.map.depthTexture.format=ki,this.type===Ri?(Y.map.depthTexture.compareFunction=J?Cu:Ru,Y.map.depthTexture.minFilter=Un,Y.map.depthTexture.magFilter=Un):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let oe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();ee.isPointLight!==!0&&Y.updateMatrices(ee,w);let Re=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:w.layers;for(let Ge=0;Ge<oe;Ge++){let Qe=Y.getCamera(Ge);if(ee.isPointLight){let ne=Y.camera,Ie=Y.matrix,ze=ee.distance||ne.far;ze!==ne.far&&(ne.far=ze,ne.updateProjectionMatrix()),go.setFromMatrixPosition(ee.matrixWorld),ne.position.copy(go),Wu.copy(ne.position),Wu.add(Iy[Ge]),ne.up.copy(Ly[Ge]),ne.lookAt(Wu),ne.updateMatrixWorld(),Ie.makeTranslation(-go.x,-go.y,-go.z),zp.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(zp,ne.coordinateSystem,ne.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Ge),n.clear();else{Ge===0&&(n.setRenderTarget(Y.map),n.clear());let ne=Y.getViewport(Ge);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),G.viewport(a)}i=Y.getFrustum(Ge),M(_,w,Qe,ee,Re,this.type)}Y.isPointLightShadow!==!0&&this.type===Qr&&v(Y,w),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,C,O)};function v(A,_){let w=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ai(s.x,s.y,{format:ks,type:Pi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,w,d,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,w,f,y,null)}function T(A,_,w,F){let C=null,O=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)C=O;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=C.uuid,B=_.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let $=W[B];$===void 0&&($=C.clone(),W[B]=$,_.addEventListener("dispose",E)),C=$}if(C.visible=_.visible,C.wireframe=_.wireframe,F===Qr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=n.properties.get(C);G.light=w}return C}function M(A,_,w,F,C,O){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Qr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let W=e.update(A),$=A.material;if(Array.isArray($)){let ee=W.groups;for(let Y=0,le=ee.length;Y<le;Y++){let J=ee[Y],oe=$[J.materialIndex];if(oe&&oe.visible){let Re=T(A,oe,F,O);A.onBeforeShadow(n,A,_,w,W,Re,J),n.renderBufferDirect(w,null,W,Re,A,J),A.onAfterShadow(n,A,_,w,W,Re,J)}}}else if($.visible){let ee=T(A,$,F,O);A.onBeforeShadow(n,A,_,w,W,ee,null),n.renderBufferDirect(w,null,W,ee,A,null),A.onAfterShadow(n,A,_,w,W,ee,null)}}let B=A.children;for(let W=0,$=B.length;W<$;W++)M(B[W],_,w,F,C,O)}function E(A){A.target.removeEventListener("dispose",E);for(let w in c){let F=c[w],C=A.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function Ny(n,e){function t(){let I=!1,q=new Yt,ce=null,ue=new Yt(0,0,0,0);return{setMask:function(xe){ce!==xe&&!I&&(n.colorMask(xe,xe,xe,xe),ce=xe)},setLocked:function(xe){I=xe},setClear:function(xe,Fe,at,de,mt){mt===!0&&(xe*=de,Fe*=de,at*=de),q.set(xe,Fe,at,de),ue.equals(q)===!1&&(n.clearColor(xe,Fe,at,de),ue.copy(q))},reset:function(){I=!1,ce=null,ue.set(-1,0,0,0)}}}function i(){let I=!1,q=!1,ce=null,ue=null,xe=null;return{setReversed:function(Fe){if(q!==Fe){let at=e.get("EXT_clip_control");Fe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),q=Fe;let de=xe;xe=null,this.setClear(de)}},getReversed:function(){return q},setTest:function(Fe){Fe?De(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Fe){ce!==Fe&&!I&&(n.depthMask(Fe),ce=Fe)},setFunc:function(Fe){if(q&&(Fe=op[Fe]),ue!==Fe){switch(Fe){case _l:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Fe}},setLocked:function(Fe){I=Fe},setClear:function(Fe){xe!==Fe&&(xe=Fe,q&&(Fe=1-Fe),n.clearDepth(Fe))},reset:function(){I=!1,ce=null,ue=null,xe=null,q=!1}}}function s(){let I=!1,q=null,ce=null,ue=null,xe=null,Fe=null,at=null,de=null,mt=null;return{setTest:function(Ve){I||(Ve?De(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Ve){q!==Ve&&!I&&(n.stencilMask(Ve),q=Ve)},setFunc:function(Ve,Le,L){(ce!==Ve||ue!==Le||xe!==L)&&(n.stencilFunc(Ve,Le,L),ce=Ve,ue=Le,xe=L)},setOp:function(Ve,Le,L){(Fe!==Ve||at!==Le||de!==L)&&(n.stencilOp(Ve,Le,L),Fe=Ve,at=Le,de=L)},setLocked:function(Ve){I=Ve},setClear:function(Ve){mt!==Ve&&(n.clearStencil(Ve),mt=Ve)},reset:function(){I=!1,q=null,ce=null,ue=null,xe=null,Fe=null,at=null,de=null,mt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,v=null,T=null,M=null,E=null,A=null,_=null,w=new $e(0,0,0),F=0,C=!1,O=null,G=null,B=null,W=null,$=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,le=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=le>=2);let oe=null,Re={},Ge=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),ne=new Yt().fromArray(Ge),Ie=new Yt().fromArray(Qe);function ze(I,q,ce,ue){let xe=new Uint8Array(4),Fe=n.createTexture();n.bindTexture(I,Fe),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<ce;at++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(q+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Fe}let Je={};Je[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Je[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Je[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(n.DEPTH_TEST),a.setFunc(kr),Ce(!1),pt(lu),De(n.CULL_FACE),ge(or);function De(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function it(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ht(I,q){return I===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===q&&d[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),d[n.DRAW_FRAMEBUFFER]=q,d[n.READ_FRAMEBUFFER]=q,!0):d[I]===q?!1:(n.bindFramebuffer(I,q),d[I]=q,!0)}function je(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),d[I]||null}function Et(I,q){let ce=p,ue=!1;if(I){ce=f.get(q),ce===void 0&&(ce=[],f.set(q,ce));let xe=I.textures;if(ce.length!==xe.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Fe=0,at=xe.length;Fe<at;Fe++)ce[Fe]=n.COLOR_ATTACHMENT0+Fe;ce.length=xe.length,ue=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ce)}function Mt(I){return y!==I?(n.useProgram(I),y=I,!0):!1}let ae={[lr]:n.FUNC_ADD,[Pf]:n.FUNC_SUBTRACT,[If]:n.FUNC_REVERSE_SUBTRACT};ae[Lf]=n.MIN,ae[Df]=n.MAX;let Se={[Nf]:n.ZERO,[Ff]:n.ONE,[Uf]:n.SRC_COLOR,[uu]:n.SRC_ALPHA,[Vf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[du]:n.ONE_MINUS_SRC_ALPHA,[Gf]:n.ONE_MINUS_DST_COLOR,[zf]:n.ONE_MINUS_DST_ALPHA,[Hf]:n.CONSTANT_COLOR,[Wf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(I,q,ce,ue,xe,Fe,at,de,mt,Ve){if(I===or){g===!0&&(it(n.BLEND),g=!1);return}if(g===!1&&(De(n.BLEND),g=!0),I!==Cf){if(I!==m||Ve!==C){if((v!==lr||E!==lr)&&(n.blendEquation(n.FUNC_ADD),v=lr,E=lr),Ve)switch(I){case ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xi:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",I);break}else switch(I){case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",I);break}T=null,M=null,A=null,_=null,w.set(0,0,0),F=0,m=I,C=Ve}return}xe=xe||q,Fe=Fe||ce,at=at||ue,(q!==v||xe!==E)&&(n.blendEquationSeparate(ae[q],ae[xe]),v=q,E=xe),(ce!==T||ue!==M||Fe!==A||at!==_)&&(n.blendFuncSeparate(Se[ce],Se[ue],Se[Fe],Se[at]),T=ce,M=ue,A=Fe,_=at),(de.equals(w)===!1||mt!==F)&&(n.blendColor(de.r,de.g,de.b,mt),w.copy(de),F=mt),m=I,C=!1}function Oe(I,q){I.side===cn?it(n.CULL_FACE):De(n.CULL_FACE);let ce=I.side===Bn;q&&(ce=!ce),Ce(ce),I.blending===ea&&I.transparent===!1?ge(or):ge(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),gt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){O!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),O=I)}function pt(I){I!==Af?(De(n.CULL_FACE),I!==G&&(I===lu?n.cullFace(n.BACK):I===Ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),G=I}function tt(I){I!==B&&(Y&&n.lineWidth(I),B=I)}function gt(I,q,ce){I?(De(n.POLYGON_OFFSET_FILL),(W!==q||$!==ce)&&(W=q,$=ce,a.getReversed()&&(q=-q,ce=-ce),n.polygonOffset(q,ce))):it(n.POLYGON_OFFSET_FILL)}function Rt(I){I?De(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Ct(I){I===void 0&&(I=n.TEXTURE0+ee-1),oe!==I&&(n.activeTexture(I),oe=I)}function U(I,q,ce){ce===void 0&&(oe===null?ce=n.TEXTURE0+ee-1:ce=oe);let ue=Re[ce];ue===void 0&&(ue={type:void 0,texture:void 0},Re[ce]=ue),(ue.type!==I||ue.texture!==q)&&(oe!==ce&&(n.activeTexture(ce),oe=ce),n.bindTexture(I,q||Je[I]),ue.type=I,ue.texture=q)}function Zt(){let I=Re[oe];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(I){ut("WebGLState:",I)}}function Ot(){try{n.compressedTexImage3D(...arguments)}catch(I){ut("WebGLState:",I)}}function _e(){try{n.texSubImage2D(...arguments)}catch(I){ut("WebGLState:",I)}}function $t(){try{n.texSubImage3D(...arguments)}catch(I){ut("WebGLState:",I)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ut("WebGLState:",I)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ut("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){ut("WebGLState:",I)}}function S(){try{n.texStorage3D(...arguments)}catch(I){ut("WebGLState:",I)}}function X(){try{n.texImage2D(...arguments)}catch(I){ut("WebGLState:",I)}}function he(){try{n.texImage3D(...arguments)}catch(I){ut("WebGLState:",I)}}function K(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function Ae(I,q){u[I]!==q&&(n.pixelStorei(I,q),u[I]=q)}function pe(I){ne.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function j(I){Ie.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ie.copy(I))}function te(I,q){let ce=c.get(q);ce===void 0&&(ce=new WeakMap,c.set(q,ce));let ue=ce.get(I);ue===void 0&&(ue=n.getUniformBlockIndex(q,I.name),n.uniformBlockBinding(q,ue,ue),ce.set(I,ue))}function ye(I,q,ce){let xe=c.get(q).get(I);l[xe]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,ce),l[xe]=ce)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},oe=null,Re={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,v=null,T=null,M=null,E=null,A=null,_=null,w=new $e(0,0,0),F=0,C=!1,O=null,G=null,B=null,W=null,$=null,ne.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:it,bindFramebuffer:Ht,getBoundFramebuffer:je,drawBuffers:Et,useProgram:Mt,setBlending:ge,setMaterial:Oe,setFlipSided:Ce,setCullFace:pt,setLineWidth:tt,setPolygonOffset:gt,setScissorTest:Rt,activeTexture:Ct,bindTexture:U,unbindTexture:Zt,compressedTexImage2D:Tt,compressedTexImage3D:Ot,texImage2D:X,texImage3D:he,pixelStorei:Ae,getParameter:K,updateUBOMapping:te,uniformBlockBinding:ye,texStorage2D:R,texStorage3D:S,texSubImage2D:_e,texSubImage3D:$t,compressedTexSubImage2D:st,compressedTexSubImage3D:qe,scissor:pe,viewport:j,reset:Pe}}function Fy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):Ca("canvas")}function v(R,S,X){let he=1,K=qe(R);if((K.width>X||K.height>X)&&(he=X/Math.max(K.width,K.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ae=Math.floor(he*K.width),pe=Math.floor(he*K.height);d===void 0&&(d=m(Ae,pe));let j=S?m(Ae,pe):d;return j.width=Ae,j.height=pe,j.getContext("2d").drawImage(R,0,0,Ae,pe),dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Ae+"x"+pe+")."),j}else return"data"in R&&dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function T(R){return R.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,S,X,he,K,Ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;he&&(pe=e.get("EXT_texture_norm16"),pe||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),X===n.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),S===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),X===n.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),X===n.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),S===n.RGBA){let te=Ae?Ra:Ft.getTransfer(K);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=te===Xt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),X===n.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(R,S){let X;return R?S===null||S===Ci||S===hr?X=n.DEPTH24_STENCIL8:S===ci?X=n.DEPTH32F_STENCIL8:S===ta&&(X=n.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===hr?X=n.DEPTH_COMPONENT24:S===ci?X=n.DEPTH_COMPONENT32F:S===ta&&(X=n.DEPTH_COMPONENT16),X}function w(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function F(R){let S=new WeakRef(R);i.get(R).__ref=S,p.add(S),y.register(R,S,S)}function C(R){let S=i.get(R).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function O(R){B(R.target)}function G(R){W(R.target)}function B(R){R.removeEventListener("dispose",O),C(R),ee(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function W(R){R.removeEventListener("dispose",G),C(R),le(R)}function $(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):B(S))}p.clear(),u.clear()}function ee(R){let S=i.get(R);if(S.__webglInit===void 0)return;let X=R.source,he=f.get(X);if(he){let K=he[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&Y(R),Object.keys(he).length===0&&f.delete(X)}i.remove(R)}function Y(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let X=R.source,he=f.get(X);delete he[S.__cacheKey],a.memory.textures--}function le(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&B(X),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Ae=0;Ae<S.__webglFramebuffer[K].length;Ae++)n.deleteFramebuffer(S.__webglFramebuffer[K][Ae]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let he=R.textures;for(let K=0,Ae=he.length;K<Ae;K++){let pe=i.get(he[K]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(he[K])}i.remove(R)}let J=0;function oe(){J=0}function Re(){return J}function Ge(R){J=R}function Qe(){let R=J;return R>=s.maxTextures&&dt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function ne(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Ie(R,S){let X=i.get(R);if(R.isVideoTexture&&$t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let he=R.image;if(he===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(X,R,S);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function ze(R,S){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ge(X,R,S);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function Je(R,S){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ge(X,R,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function De(R,S){let X=i.get(R);if(R.version>0&&X.__version!==R.version){Oe(X,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}let it={[Ls]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[wl]:n.MIRRORED_REPEAT},Ht={[ln]:n.NEAREST,[ic]:n.NEAREST_MIPMAP_NEAREST,[Mu]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Zf]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},je={[Qf]:n.NEVER,[Pu]:n.ALWAYS,[ep]:n.LESS,[Ru]:n.LEQUAL,[tp]:n.EQUAL,[Cu]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function Et(R,S){let X=S.magFilter,he=S.minFilter;if(S.type===ci&&S.format!==ki&&S.format!==$i&&e.has("OES_texture_float_linear")===!1&&((X!==ln||he!==ln&&he!==ic)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=ln,he=he!==ln&&he!==Un&&S.mipmaps.length>0?ic:ln),n.texParameteri(R,n.TEXTURE_WRAP_S,it[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,it[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,it[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ht[X]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ht[he]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Mu&&S.minFilter!==cr||S.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Mt(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",O),F(S));let he=S.source,K=f.get(he);K===void 0&&(K={},f.set(he,K));let Ae=ne(S);if(Ae!==R.__cacheKey){K[Ae]===void 0&&(K[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),K[Ae].usedTimes++;let pe=K[R.__cacheKey];pe!==void 0&&(K[R.__cacheKey].usedTimes--,pe.usedTimes===0&&Y(S)),R.__cacheKey=Ae,R.__webglTexture=K[Ae].texture}return X}function ae(R,S,X){return Math.floor(Math.floor(R/X)/S)}function Se(R,S,X,he){let Ae=R.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,he,S.data);else{Ae.sort((Pe,I)=>Pe.start-I.start);let pe=0;for(let Pe=1;Pe<Ae.length;Pe++){let I=Ae[pe],q=Ae[Pe],ce=I.start+I.count,ue=ae(q.start,S.width,4),xe=ae(I.start,S.width,4);q.start<=ce+1&&ue===xe&&ae(q.start+q.count-1,S.width,4)===ue?I.count=Math.max(I.count,q.start+q.count-I.start):(++pe,Ae[pe]=q)}Ae.length=pe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Pe=0,I=Ae.length;Pe<I;Pe++){let q=Ae[Pe],ce=Math.floor(q.start/4),ue=Math.ceil(q.count/4),xe=ce%S.width,Fe=Math.floor(ce/S.width),at=ue,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,xe,Fe,at,de,X,he,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function ge(R,S,X){let he=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(he=n.TEXTURE_3D);let K=Mt(R,S),Ae=S.source;t.bindTexture(he,R.__webglTexture,n.TEXTURE0+X);let pe=i.get(Ae);if(Ae.version!==pe.__version||K===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=Ft.getPrimaries(Ft.workingColorSpace),mt=S.colorSpace===ys?null:Ft.getPrimaries(S.colorSpace),Ve=S.colorSpace===ys||de===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let te=v(S.image,!1,s.maxTextureSize);te=st(S,te);let ye=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),I=A(S.internalFormat,ye,Pe,S.normalized,S.colorSpace,S.isVideoTexture);Et(he,S);let q,ce=S.mipmaps,ue=S.isVideoTexture!==!0,xe=pe.__version===void 0||K===!0,Fe=Ae.dataReady,at=w(S,te);if(S.isDepthTexture)I=_(S.format===$i,S.type),xe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,I,te.width,te.height,0,ye,Pe,null));else if(S.isDataTexture)if(ce.length>0){ue&&xe&&t.texStorage2D(n.TEXTURE_2D,at,I,ce[0].width,ce[0].height);for(let de=0,mt=ce.length;de<mt;de++)q=ce[de],ue?Fe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,q.width,q.height,ye,Pe,q.data):t.texImage2D(n.TEXTURE_2D,de,I,q.width,q.height,0,ye,Pe,q.data);S.generateMipmaps=!1}else ue?(xe&&t.texStorage2D(n.TEXTURE_2D,at,I,te.width,te.height),Fe&&Se(S,te,ye,Pe)):t.texImage2D(n.TEXTURE_2D,0,I,te.width,te.height,0,ye,Pe,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,I,ce[0].width,ce[0].height,te.depth);for(let de=0,mt=ce.length;de<mt;de++)if(q=ce[de],S.format!==Ii)if(ye!==null)if(ue){if(Fe)if(S.layerUpdates.size>0){let Ve=Ou(q.width,q.height,S.format,S.type);for(let Le of S.layerUpdates){let L=q.data.subarray(Le*Ve/q.data.BYTES_PER_ELEMENT,(Le+1)*Ve/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Le,q.width,q.height,1,ye,L)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,q.width,q.height,te.depth,ye,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,I,q.width,q.height,te.depth,0,q.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,q.width,q.height,te.depth,ye,Pe,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,I,q.width,q.height,te.depth,0,ye,Pe,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ue&&xe&&t.texStorage2D(n.TEXTURE_2D,at,I,ce[0].width,ce[0].height);for(let de=0,mt=ce.length;de<mt;de++)q=ce[de],S.format!==Ii?ye!==null?ue?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,q.width,q.height,ye,q.data):t.compressedTexImage2D(n.TEXTURE_2D,de,I,q.width,q.height,0,q.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Fe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,q.width,q.height,ye,Pe,q.data):t.texImage2D(n.TEXTURE_2D,de,I,q.width,q.height,0,ye,Pe,q.data)}else if(S.isDataArrayTexture)if(ue){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,I,te.width,te.height,te.depth),Fe)if(S.layerUpdates.size>0){let de=Ou(te.width,te.height,S.format,S.type);for(let mt of S.layerUpdates){let Ve=te.data.subarray(mt*de/te.data.BYTES_PER_ELEMENT,(mt+1)*de/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,te.width,te.height,1,ye,Pe,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Pe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,ye,Pe,te.data);else if(S.isData3DTexture)ue?(xe&&t.texStorage3D(n.TEXTURE_3D,at,I,te.width,te.height,te.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Pe,te.data)):t.texImage3D(n.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,ye,Pe,te.data);else if(S.isFramebufferTexture){if(xe)if(ue)t.texStorage2D(n.TEXTURE_2D,at,I,te.width,te.height);else{let de=te.width,mt=te.height;for(let Ve=0;Ve<at;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,I,de,mt,0,ye,Pe,null),de>>=1,mt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==de){de.appendChild(te),u.add(S),de.onpaint=L=>{let H=L.changedElements;for(let se of u)H.includes(se.image)&&(se.needsUpdate=!0)},de.requestPaint();return}let mt;try{mt=de.getElementImageDefaultSize(te)}catch(L){if(L.name!=="InvalidStateError")throw L;de.requestPaint();return}let Ve=Math.ceil(mt.width),Le=Math.ceil(mt.height);if(Ve===0||Le===0)return;(xe||R.__width!==Ve||R.__height!==Le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Le,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ve,R.__height=Le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Ve,height:Le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ue&&xe){let de=qe(ce[0]);t.texStorage2D(n.TEXTURE_2D,at,I,de.width,de.height)}for(let de=0,mt=ce.length;de<mt;de++)q=ce[de],ue?Fe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ye,Pe,q):t.texImage2D(n.TEXTURE_2D,de,I,ye,Pe,q);S.generateMipmaps=!1}else if(ue){if(xe){let de=qe(te);t.texStorage2D(n.TEXTURE_2D,at,I,de.width,de.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Pe,te)}else t.texImage2D(n.TEXTURE_2D,0,I,ye,Pe,te);T(S)&&S.mipmapsAutoUpdate===!0&&M(he),pe.__version=Ae.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Oe(R,S,X){if(S.image.length!==6)return;let he=Mt(R,S),K=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);let Ae=i.get(K);if(K.version!==Ae.__version||he===!0){t.activeTexture(n.TEXTURE0+X);let pe=Ft.getPrimaries(Ft.workingColorSpace),j=S.colorSpace===ys?null:Ft.getPrimaries(S.colorSpace),te=S.colorSpace===ys||pe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=S.isCompressedTexture||S.image[0].isCompressedTexture,Pe=S.image[0]&&S.image[0].isDataTexture,I=[];for(let Le=0;Le<6;Le++)!ye&&!Pe?I[Le]=v(S.image[Le],!0,s.maxCubemapSize):I[Le]=Pe?S.image[Le].image:S.image[Le],I[Le]=st(S,I[Le]);let q=I[0],ce=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),xe=A(S.internalFormat,ce,ue,S.normalized,S.colorSpace),Fe=S.isVideoTexture!==!0,at=Ae.__version===void 0||he===!0,de=K.dataReady,mt=w(S,q);Et(n.TEXTURE_CUBE_MAP,S);let Ve;if(S.isDepthTexture){if(xe=_(S.format===$i,S.type),at)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,q.width,q.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,q.width,q.height,0,ce,ue,null)}else if(ye){Fe&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,xe,q.width,q.height);for(let Le=0;Le<6;Le++){Ve=I[Le].mipmaps;for(let L=0;L<Ve.length;L++){let H=Ve[L];S.format!==Ii?ce!==null?Fe?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L,0,0,H.width,H.height,ce,H.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L,xe,H.width,H.height,0,H.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L,0,0,H.width,H.height,ce,ue,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L,xe,H.width,H.height,0,ce,ue,H.data)}}}else{if(Ve=S.mipmaps,Fe&&at){Ve.length>0&&mt++;let Le=qe(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,xe,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Pe){Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,I[Le].width,I[Le].height,ce,ue,I[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,I[Le].width,I[Le].height,0,ce,ue,I[Le].data);for(let L=0;L<Ve.length;L++){let se=Ve[L].image[Le].image;Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L+1,0,0,se.width,se.height,ce,ue,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L+1,xe,se.width,se.height,0,ce,ue,se.data)}}else{Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ce,ue,I[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,xe,ce,ue,I[Le]);for(let L=0;L<Ve.length;L++){let H=Ve[L];Fe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L+1,0,0,ce,ue,H.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,L+1,xe,ce,ue,H.image[Le])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ae.__version=K.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ce(R,S,X,he,K,Ae){let pe=r.convert(X.format,X.colorSpace),j=r.convert(X.type),te=A(X.internalFormat,pe,j,X.normalized,X.colorSpace),ye=i.get(S),Pe=i.get(X);if(Pe.__renderTarget=S,!ye.__hasExternalTextures){let I=Math.max(1,S.width>>Ae),q=Math.max(1,S.height>>Ae);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,Ae,te,I,q,S.depth,0,pe,j,null):t.texImage2D(K,Ae,te,I,q,0,pe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),_e(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,K,Pe.__webglTexture,0,Ot(S)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,K,Pe.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(R,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let he=S.depthTexture,K=he&&he.isDepthTexture?he.type:null,Ae=_(S.stencilBuffer,K),pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(S),Ae,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(S),Ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,R)}else{let he=S.textures;for(let K=0;K<he.length;K++){let Ae=he[K],pe=r.convert(Ae.format,Ae.colorSpace),j=r.convert(Ae.type),te=A(Ae.internalFormat,pe,j,Ae.normalized,Ae.colorSpace);_e(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(S),te,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(S),te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(R,S,X){let he=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(S.depthTexture);K.__renderTarget=S;let Ae=he?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||Ae.width!==S.width||Ae.height!==S.height)&&(Ae.width=S.width,Ae.height=S.height,S.depthTexture.needsUpdate=!0),he?De(S.depthTexture,0):Ie(S.depthTexture,0);let pe=K.__webglTexture,j=Ot(S),te=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,ye=S.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ki)_e(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,te,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ye,te,pe,0);else if(S.depthTexture.format===$i)_e(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,te,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ye,te,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(R){let S=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),he){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,he.removeEventListener("dispose",K)};he.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=he}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)tt(S.__webglFramebuffer[he],R,he);else R.texture.mipmaps.length>0?tt(S.__webglFramebuffer[0],R,0):tt(S.__webglFramebuffer,R,0);else if(X){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]===void 0)S.__webglDepthbuffer[he]=n.createRenderbuffer(),pt(S.__webglDepthbuffer[he],R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=S.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),pt(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(R,S,X){let he=i.get(R);S!==void 0&&Ce(he.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&gt(R)}function Ct(R){let S=R.texture,X=i.get(R),he=i.get(S);R.addEventListener("dispose",G),F(R);let K=R.textures,Ae=R.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=S.version,a.memory.textures++),Ae){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let te=0;te<S.mipmaps.length;te++)X.__webglFramebuffer[j][te]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(pe)for(let j=0,te=K.length;j<te;j++){let ye=i.get(K[j]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let te=K[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let ye=r.convert(te.format,te.colorSpace),Pe=r.convert(te.type),I=A(te.internalFormat,ye,Pe,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),q=Ot(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Et(n.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Ce(X.__webglFramebuffer[j][te],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else Ce(X.__webglFramebuffer[j],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,te=K.length;j<te;j++){let ye=K[j],Pe=i.get(ye),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Pe.__webglTexture),Et(I,ye),Ce(X.__webglFramebuffer,R,ye,n.COLOR_ATTACHMENT0+j,I,0),T(ye)&&M(I)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,he.__webglTexture),Et(j,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Ce(X.__webglFramebuffer[te],R,S,n.COLOR_ATTACHMENT0,j,te);else Ce(X.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,j,0);T(S)?M(j):S.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&gt(R)}function U(R){let S=R.textures;for(let X=0,he=S.length;X<he;X++){let K=S[X];if(T(K)&&K.mipmapsAutoUpdate===!0){let Ae=E(R),pe=i.get(K).__webglTexture;t.bindTexture(Ae,pe),M(Ae),t.unbindTexture()}}}let Zt=[];function Tt(R){if(R.samples>0){if(_e(R)===!1){let S=R.textures,X=R.width,he=R.height,K=n.COLOR_BUFFER_BIT,Ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(R),j=S.length>1;if(j)for(let ye=0;ye<S.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ye=0;ye<S.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);let Pe=i.get(S[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,X,he,0,0,X,he,K,n.NEAREST),l===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zt.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ye=0;ye<S.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);let Pe=i.get(S[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ot(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $t(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function st(R,S){let X=R.colorSpace,he=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Ea&&X!==ys&&(Ft.getTransfer(X)===Xt?(he!==Ii||K!==jn)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",X)),S}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=oe,this.getTextureUnits=Re,this.setTextureUnits=Ge,this.setTexture2D=Ie,this.setTexture2DArray=ze,this.setTexture3D=Je,this.setTextureCube=De,this.rebindTextures=Rt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=_e,this.dispose=$}function Uy(n,e){function t(i,s=ys){let r,a=Ft.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return n.BYTE;if(i===bu)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Eu)return n.RGB;if(i===Ii)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===oc)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===ks)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===co||i===ho||i===uo||i===fo)if(a===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===dc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===_c||i===xc||i===vc||i===po||i===yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xc)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mc||i===Sc||i===bc||i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===Uc||i===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fc)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===zc||i===mo||i===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bn({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new ju,m={},v=t.getContextAttributes(),T=null,M=null,E=[],A=[],_=new me,w=null,F=null,C=new dn;C.viewport=new Yt;let O=new dn;O.viewport=new Yt;let G=[C,O],B=new tc,W=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ie=E[ne];return Ie===void 0&&(Ie=new Wr,E[ne]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ie=E[ne];return Ie===void 0&&(Ie=new Wr,E[ne]=Ie),Ie.getGripSpace()},this.getHand=function(ne){let Ie=E[ne];return Ie===void 0&&(Ie=new Wr,E[ne]=Ie),Ie.getHandSpace()};function ee(ne){let Ie=A.indexOf(ne.inputSource);if(Ie===-1)return;let ze=E[Ie];ze!==void 0&&(ze.update(ne.inputSource,ne.frame,c||a),ze.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",le);for(let ne=0;ne<E.length;ne++){let Ie=A[ne];Ie!==null&&(A[ne]=null,E[ne].disconnect(Ie))}W=null,$=null,g.reset();for(let ne in m)delete m[ne];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),F!==null){let ne=F.camera;ne.fov=F.fov,ne.zoom=F.zoom,ne.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Je=null,De=null;v.depth&&(De=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=v.stencil?$i:ki,Je=v.stencil?hr:Ci);let it={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ai(d.textureWidth,d.textureHeight,{format:Ii,type:jn,depthTexture:new gs(d.textureWidth,d.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ze={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ai(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(ne){for(let Ie=0;Ie<ne.removed.length;Ie++){let ze=ne.removed[Ie],Je=A.indexOf(ze);Je>=0&&(A[Je]=null,E[Je].disconnect(ze))}for(let Ie=0;Ie<ne.added.length;Ie++){let ze=ne.added[Ie],Je=A.indexOf(ze);if(Je===-1){for(let it=0;it<E.length;it++)if(it>=A.length){A.push(ze),Je=it;break}else if(A[it]===null){A[it]=ze,Je=it;break}if(Je===-1)break}let De=E[Je];De&&De.connect(ze)}}function J(ne,Ie){Ie===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ie.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ie=ne.near,ze=ne.far;g.texture!==null&&(g.depthNear>0&&(Ie=g.depthNear),g.depthFar>0&&(ze=g.depthFar)),B.near=O.near=C.near=Ie,B.far=O.far=C.far=ze,(W!==B.near||$!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),W=B.near,$=B.far),B.layers.mask=ne.layers.mask|6,C.layers.mask=B.layers.mask&-5,O.layers.mask=B.layers.mask&-3;let Je=ne.parent,De=B.cameras;J(B,Je);for(let it=0;it<De.length;it++)J(De[it],Je);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&ne.isPerspectiveCamera&&(F={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,B,Je)};function oe(ne,Ie,ze){ze===null?ne.matrix.copy(Ie.matrixWorld):(ne.matrix.copy(ze.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ie.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ie.projectionMatrix),ne.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Al*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ne){return m[ne]};let Re=null;function Ge(ne,Ie){if(h=Ie.getViewerPose(c||a),p=Ie,h!==null){let ze=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Je=!1;ze.length!==B.cameras.length&&(B.cameras.length=0,Je=!0);for(let je=0;je<ze.length;je++){let Et=ze[je],Mt=null;if(f!==null)Mt=f.getViewport(Et);else{let Se=u.getViewSubImage(d,Et);Mt=Se.viewport,je===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let ae=G[je];ae===void 0&&(ae=new dn,ae.layers.enable(je),ae.viewport=new Yt,G[je]=ae),ae.matrix.fromArray(Et.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Et.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),je===0&&(B.matrix.copy(ae.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Je===!0&&B.cameras.push(ae)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let je=u.getDepthInformation(ze[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(De&&De.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let je=0;je<ze.length;je++){let Et=ze[je].camera;if(Et){let Mt=m[Et];Mt||(Mt=new Va,m[Et]=Mt);let ae=u.getCameraImage(Et);Mt.sourceTexture=ae}}}}for(let ze=0;ze<E.length;ze++){let Je=A[ze],De=E[ze];Je!==null&&De!==void 0&&De.update(Je,Ie,c||a)}Re&&Re(ne,Ie),Ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ie}),p=null}let Qe=new kp;Qe.setAnimationLoop(Ge),this.setAnimationLoop=function(ne){Re=ne},this.dispose=function(){}}},zy=new zt,Jp=new wt;Jp.set(-1,0,0,0,1,0,0,0,1);function ky(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Nu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,M=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,e,t,i){let s={},r={};function a(v,T){let M=T.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let E=T.program;i.updateUBOMapping(v,E);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let T=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,_=M.length;A<_;A++){let w=M[A];if(Array.isArray(w))for(let F=0,C=w.length;F<C;F++)h(w[F],A,F,E);else h(w,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,M,E){if(d(v,T,M,E)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let F=0;F<_.length;F++){let C=_[F],O=y(C,!0);u(C,v.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function d(v,T,M,E){let A=v.value,_=T+"_"+M;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let w=E[_],F=!1;for(let C=0;C<A.length;C++)f(A[C],w,C)===!0&&(F=!0);return F}return f(A,E,_)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let E=T[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let T=v.uniforms,M=0,E=16;for(let _=0,w=T.length;_<w;_++){let F=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,O=F.length;C<O;C++){let G=F[C],B=Array.isArray(G.value)?G.value:[G.value],W=Array.isArray(T[_])||Array.isArray(G.value),$=M;for(let Y=0,le=B.length;Y<le;Y++){let J=B[Y],oe=y(J,W),Re=M%E,Ge=Re%oe.boundary,Qe=Re+Ge;M+=Ge,Qe!==0&&E-Qe<oe.storage&&(M+=E-Qe),Y===0&&($=M),M+=oe.storage}let ee=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ee((M-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}let A=M%E;return A>0&&(M+=E-A),v.__size=M,v.__cache={},this}function y(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let T=v.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Hy(){return Yi===null&&(Yi=new Oa(Vy,16,16,ks,Pi),Yi.name="DFG_LUT",Yi.minFilter=Un,Yi.magFilter=Un,Yi.wrapS=zi,Yi.wrapT=zi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Vs=class{constructor(e={}){let{canvas:t=sp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=jn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,g=new Set([hc,cc,lc]),m=new Set([jn,Ci,ta,hr,rc,ac]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,_=[],w=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,G=null,B=null,W=null,$=null;this._outputColorSpace=yn;let ee=0,Y=0,le=null,J=-1,oe=null,Re=new Yt,Ge=new Yt,Qe=null,ne=new $e(0),Ie=0,ze=t.width,Je=t.height,De=1,it=null,Ht=null,je=new Yt(0,0,ze,Je),Et=new Yt(0,0,ze,Je),Mt=!1,ae=new Ds,Se=new Il,ge=!1,Oe=!1,Ce=new zt,pt=new N,tt=new Yt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ct(){return le===null?De:1}let U=i;function Zt(x,P){return t.getContext(x,P)}let Tt,Ot,_e,$t,st,qe,R,S,X,he,K,Ae,pe,j,te,ye,Pe,I,q,ce,ue,xe,Fe;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Le,!1),U===null){let P="webgl2";if(U=Zt(P,x),U===null)throw Zt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(x){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ut("WebGLRenderer: "+x.message),x}function at(){Tt=new ev(U),Tt.init(),ue=new Uy(U,Tt),Ot=new Hx(U,Tt,e,ue),_e=new Ny(U,Tt),Ot.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),B=U.createFramebuffer(),W=U.createFramebuffer(),$=U.createFramebuffer(),$t=new iv(U),st=new yy,qe=new Fy(U,Tt,_e,st,Ot,ue,$t),R=new Qx(C),S=new n0(U),xe=new Gx(U,S),X=new tv(U,S,$t,xe),he=new rv(U,X,S,xe,$t),I=new sv(U,Ot,qe),te=new Wx(st),K=new vy(C,R,Tt,Ot,xe,te),Ae=new ky(C,st),pe=new Sy,j=new Ry(Tt),Pe=new kx(C,R,_e,he,p,l),ye=new Dy(C,he,Ot),Fe=new Gy(U,$t,Ot,_e),q=new Vx(U,Tt,$t),ce=new nv(U,Tt,$t),$t.programs=K.programs,C.capabilities=Ot,C.extensions=Tt,C.properties=st,C.renderLists=pe,C.shadowMap=ye,C.state=_e,C.info=$t}y!==jn&&(F=new ov(y,t.width,t.height,o,s,r));let de=new Qu(C,U);this.xr=de,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let x=Tt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Tt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(x){x===void 0||x===De||(De=x,this.setSize(ze,Je,!1))},this.getSize=function(x){return x.set(ze,Je)},this.setSize=function(x,P,k=!0){if(de.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=x,Je=P,t.width=Math.floor(x*De),t.height=Math.floor(P*De),k===!0&&(t.style.width=x+"px",t.style.height=P+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(ze*De,Je*De).floor()},this.setDrawingBufferSize=function(x,P,k){ze=x,Je=P,De=k,t.width=Math.floor(x*k),t.height=Math.floor(P*k),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(y===jn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Re)},this.getViewport=function(x){return x.copy(je)},this.setViewport=function(x,P,k,V){x.isVector4?je.set(x.x,x.y,x.z,x.w):je.set(x,P,k,V),_e.viewport(Re.copy(je).multiplyScalar(Ct()).round())},this.getScissor=function(x){return x.copy(Et)},this.setScissor=function(x,P,k,V){x.isVector4?Et.set(x.x,x.y,x.z,x.w):Et.set(x,P,k,V),_e.scissor(Ge.copy(Et).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(x){_e.setScissorTest(Mt=x)},this.setOpaqueSort=function(x){it=x},this.setTransparentSort=function(x){Ht=x},this.getClearColor=function(x){return x.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,k=!0){let V=0;if(x){let z=!1;if(le!==null){let Q=le.texture.format;z=g.has(Q)}if(z){let Q=le.texture.type,Be=m.has(Q),Ee=Pe.getClearColor(),be=Pe.getClearAlpha(),Ke=Ee.r,rt=Ee.g,St=Ee.b;Be?(v[0]=Ke,v[1]=rt,v[2]=St,v[3]=be,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Ke,T[1]=rt,T[2]=St,T[3]=be,U.clearBufferiv(U.COLOR,0,T))}else V|=U.COLOR_BUFFER_BIT}P&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),G=x},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),F!==null&&F.dispose(),Pe.dispose(),pe.dispose(),j.dispose(),qe.dispose(),st.dispose(),R.dispose(),he.dispose(),X.dispose(),xe.dispose(),Fe.dispose(),K.dispose(),de.dispose(),de.removeEventListener("sessionstart",Pt),de.removeEventListener("sessionend",lt),ct.stop()};function mt(x){x.preventDefault(),Pa("WebGLRenderer: Context Lost."),O=!0}function Ve(){Pa("WebGLRenderer: Context Restored."),O=!1;let x=$t.autoReset,P=ye.enabled,k=ye.autoUpdate,V=ye.needsUpdate,z=ye.type;at(),$t.autoReset=x,ye.enabled=P,ye.autoUpdate=k,ye.needsUpdate=V,ye.type=z}function Le(x){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function L(x){let P=x.target;P.removeEventListener("dispose",L),H(P)}function H(x){se(x),st.remove(x)}function se(x){let P=st.get(x).programs;P!==void 0&&(P.forEach(function(k){K.releaseProgram(k)}),(x.isShaderMaterial||x.isNodeMaterial)&&K.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,k,V,z,Q){P===null&&(P=gt);let Be=z.isMesh&&z.matrixWorld.determinantAffine()<0,Ee=ie(x,P,k,V,z);_e.setMaterial(V,Be);let be=k.index,Ke=1;if(V.wireframe===!0){if(be=X.getWireframeAttribute(k),be===void 0)return;Ke=2}let rt=k.drawRange,St=k.attributes.position,Ye=rt.start*Ke,bt=(rt.start+rt.count)*Ke;Q!==null&&(Ye=Math.max(Ye,Q.start*Ke),bt=Math.min(bt,(Q.start+Q.count)*Ke)),be!==null?(Ye=Math.max(Ye,0),bt=Math.min(bt,be.count)):St!=null&&(Ye=Math.max(Ye,0),bt=Math.min(bt,St.count));let jt=bt-Ye;if(jt<0||jt===1/0)return;xe.setup(z,V,Ee,k,be);let Ut,Bt=q;if(be!==null&&(Ut=S.get(be),Bt=ce,Bt.setIndex(Ut)),z.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*Ct()),Bt.setMode(U.LINES)):Bt.setMode(U.TRIANGLES);else if(z.isLine){let an=V.linewidth;an===void 0&&(an=1),_e.setLineWidth(an*Ct()),z.isLineSegments?Bt.setMode(U.LINES):z.isLineLoop?Bt.setMode(U.LINE_LOOP):Bt.setMode(U.LINE_STRIP)}else z.isPoints?Bt.setMode(U.POINTS):z.isSprite&&Bt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let an=z._multiDrawStarts,Ze=z._multiDrawCounts,Fn=z._multiDrawCount,Gt=be?S.get(be).bytesPerElement:1,Ys=st.get(V).currentProgram.getUniforms();for(let zn=0;zn<Fn;zn++)Ys.setValue(U,"_gl_DrawID",zn),Bt.render(an[zn]/Gt,Ze[zn])}else if(z.isInstancedMesh)Bt.renderInstances(Ye,jt,z.count);else if(k.isInstancedBufferGeometry){let an=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ze=Math.min(k.instanceCount,an);Bt.renderInstances(Ye,jt,Ze)}else Bt.render(Ye,jt)};function Ne(x,P,k,V){G!==null&&x.isNodeMaterial&&G.setObject(V,x),ge===!0&&te.setState(x,k,!1),x.transparent===!0&&x.side===cn&&x.forceSinglePass===!1?(x.side=Bn,x.needsUpdate=!0,re(x,P,V),x.side=Bs,x.needsUpdate=!0,re(x,P,V),x.side=cn):re(x,P,V)}this.compile=function(x,P,k=null){k===null&&(k=x),G!==null&&G.renderStart(x,P,k),A=j.get(k),A.init(P),w.push(A),k.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),x!==k&&x.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Oe=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Oe),ge===!0&&te.setGlobalState(this.clippingPlanes,P),G!==null&&ye.render(A.state.shadowsArray,k,P);let V=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let Q=z.material;if(Q)if(Array.isArray(Q))for(let Be=0;Be<Q.length;Be++){let Ee=Q[Be];Ne(Ee,k,P,z),V.add(Ee)}else Ne(Q,k,P,z),V.add(Q)}),A=w.pop(),G!==null&&G.renderEnd(),V},this.compileAsync=function(x,P,k=null){let V=this.compile(x,P,k);return new Promise(z=>{function Q(){if(V.forEach(function(Be){let be=st.get(Be).currentProgram;(be===void 0||be.isReady())&&V.delete(Be)}),V.size===0){z(x);return}setTimeout(Q,10)}Tt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let He=null;function ot(x){He&&He(x)}function Pt(){ct.stop()}function lt(){ct.start()}let ct=new kp;ct.setAnimationLoop(ot),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(x){He=x,de.setAnimationLoop(x),x===null?ct.stop():ct.start()},de.addEventListener("sessionstart",Pt),de.addEventListener("sessionend",lt),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;G!==null&&G.renderStart(x,P);let k=de.enabled===!0&&de.isPresenting===!0,V=F!==null&&(le===null||k)&&F.begin(C,le);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(P),P=de.getCamera()),x.isScene===!0&&x.onBeforeRender(C,x,P,le),A=j.get(x,w.length),A.init(P),A.state.textureUnits=qe.getTextureUnits(),w.push(A),Ce.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Se.setFromArrayCamera(P):ae.setFromProjectionMatrix(Ce,di,P.reversedDepth),Oe=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Oe),E=pe.get(x,_.length),E.init(),_.push(E),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();Be!==null&&nt(Be,P,-1/0,C.sortObjects)}nt(x,P,0,C.sortObjects),E.finish(),G!==null&&G.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(it,Ht),Rt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Rt&&Pe.addToRenderList(E,x),this.info.autoReset===!0&&this.info.reset(),ge===!0&&te.beginShadows();let z=A.state.shadowsArray;if(ye.render(z,x,P),ge===!0&&te.endShadows(),(V&&F.hasRenderPass())===!1){let Be=E.opaque,Ee=E.transmissive;if(A.setupLights(),P.isArrayCamera){let be=P.cameras;if(Ee.length>0)for(let Ke=0,rt=be.length;Ke<rt;Ke++){let St=be[Ke];Lt(Be,Ee,x,St)}Rt&&Pe.render(x);for(let Ke=0,rt=be.length;Ke<rt;Ke++){let St=be[Ke];kt(E,x,St,St.viewport)}}else Ee.length>0&&Lt(Be,Ee,x,P),Rt&&Pe.render(x),kt(E,x,P)}le!==null&&Y===0&&(qe.updateMultisampleRenderTarget(le),qe.updateRenderTargetMipmap(le)),V&&F.end(C),x.isScene===!0&&x.onAfterRender(C,x,P),xe.resetDefaultState(),J=-1,oe=null,w.pop(),w.length>0?(A=w[w.length-1],qe.setTextureUnits(A.state.textureUnits),ge===!0&&te.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,G!==null&&G.renderEnd()};function nt(x,P,k,V){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)k=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){let Be=P.isArrayCamera?Se:ae;if(!x.frustumCulled||x.intersectsFrustum(Be)){V&&tt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ce);let Ee=he.update(x),be=x.material;be.visible&&E.push(x,Ee,be,k,tt.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let Be=P.isArrayCamera?Se:ae;if(!x.frustumCulled||x.intersectsFrustum(Be)){let Ee=he.update(x),be=x.material;if(V&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),tt.copy(x.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),tt.copy(Ee.boundingSphere.center)),tt.applyMatrix4(x.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){let Ke=Ee.groups;for(let rt=0,St=Ke.length;rt<St;rt++){let Ye=Ke[rt],bt=be[Ye.materialIndex];bt&&bt.visible&&E.push(x,Ee,bt,k,tt.z,Ye,P)}}else be.visible&&E.push(x,Ee,be,k,tt.z,null,P)}}}let Q=x.children;for(let Be=0,Ee=Q.length;Be<Ee;Be++)nt(Q[Be],P,k,V)}function kt(x,P,k,V){let{opaque:z,transmissive:Q,transparent:Be}=x;A.setupLightsView(k),ge===!0&&te.setGlobalState(C.clippingPlanes,k),V&&_e.viewport(Re.copy(V)),z.length>0&&D(z,P,k),Q.length>0&&D(Q,P,k),Be.length>0&&D(Be,P,k),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Lt(x,P,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let Ye=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:Ye?Pi:jn,minFilter:cr,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let Q=A.state.transmissionRenderTarget[V.id],Be=V.viewport||Re;Q.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),be=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(Q),C.getClearColor(ne),Ie=C.getClearAlpha(),Ie<1&&C.setClearColor(16777215,.5),C.clear(),Rt&&Pe.render(k);let rt=C.toneMapping;C.toneMapping=qi;let St=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),ge===!0&&te.setGlobalState(C.clippingPlanes,V),D(x,k,V),qe.updateMultisampleRenderTarget(Q),qe.updateRenderTargetMipmap(Q),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let bt=0,jt=P.length;bt<jt;bt++){let Ut=P[bt],{object:Bt,geometry:an,material:Ze,group:Fn}=Ut;if(Ze.side===cn&&Bt.layers.test(V.layers)){let Gt=Ze.side;Ze.side=Bn,Ze.needsUpdate=!0,Z(Bt,k,V,an,Ze,Fn),Ze.side=Gt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(qe.updateMultisampleRenderTarget(Q),qe.updateRenderTargetMipmap(Q))}C.setRenderTarget(Ee,be,Ke),C.setClearColor(ne,Ie),St!==void 0&&(V.viewport=St),C.toneMapping=rt}function D(x,P,k){let V=P.isScene===!0?P.overrideMaterial:null;for(let z=0,Q=x.length;z<Q;z++){let Be=x[z],{object:Ee,geometry:be,group:Ke}=Be,rt=Be.material;rt.allowOverride===!0&&V!==null&&(rt=V),Ee.layers.test(k.layers)&&Z(Ee,P,k,be,rt,Ke)}}function Z(x,P,k,V,z,Q){G!==null&&z.isNodeMaterial&&G.setObject(x,z),x.onBeforeRender(C,P,k,V,z,Q),x.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(C,P,k,V,x,Q),z.transparent===!0&&z.side===cn&&z.forceSinglePass===!1?(z.side=Bn,z.needsUpdate=!0,C.renderBufferDirect(k,P,V,z,x,Q),z.side=Bs,z.needsUpdate=!0,C.renderBufferDirect(k,P,V,z,x,Q),z.side=cn):C.renderBufferDirect(k,P,V,z,x,Q),x.onAfterRender(C,P,k,V,z,Q)}function Te(x){let P=0;for(let k of x)k.texture!==null&&P++;return P}function re(x,P,k){P.isScene!==!0&&(P=gt);let V=st.get(x),z=A.state.lights,Q=A.state.shadowsArray,Be=z.state.version,Ee=K.getParameters(x,z.state,Q,P,k,A.state.lightProbeGridArray),be=K.getProgramCacheKey(Ee),Ke=V.programs;V.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,V.fog=P.fog;let rt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;V.envMap=R.get(x.envMap||V.environment,rt),V.envMapRotation=V.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Ke===void 0&&(x.addEventListener("dispose",L),Ke=new Map,V.programs=Ke,V.programVariants=new Map);let St=Ke.get(be);if(St!==void 0){if(V.currentProgram===St&&V.lightsStateVersion===Be)return Me(x,Ee),St}else Ee.uniforms=K.getUniforms(x),G!==null&&x.isNodeMaterial&&G.build(x,k,Ee),x.onBeforeCompile(Ee,C),St=K.acquireProgram(Ee,be),Ke.set(be,St),V.uniforms=Ee.uniforms;let Ye=V.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ye.clippingPlanes=te.uniform),Me(x,Ee),V.needsLights=fe(x),V.lightsStateVersion=Be,V.needsLights&&(Ye.ambientLightColor.value=z.state.ambient,Ye.sunLights.value=z.state.sun,Ye.sunLightShadows.value=z.state.sunShadow,Ye.directionalLights.value=z.state.directional,Ye.directionalLightShadows.value=z.state.directionalShadow,Ye.spotLights.value=z.state.spot,Ye.spotLightShadows.value=z.state.spotShadow,Ye.rectAreaLights.value=z.state.rectArea,Ye.ltc_1.value=z.state.rectAreaLTC1,Ye.ltc_2.value=z.state.rectAreaLTC2,Ye.pointLights.value=z.state.point,Ye.pointLightShadows.value=z.state.pointShadow,Ye.hemisphereLights.value=z.state.hemi,Ye.sunShadowMatrix.value=z.state.sunShadowMatrix,Ye.sunShadowCascade.value=z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=z.state.spotLightMatrix,Ye.spotLightMap.value=z.state.spotLightMap,Ye.pointShadowMatrix.value=z.state.pointShadowMatrix),V.numLightProbeGrids=Te(A.state.lightProbeGridArray),V.currentProgram=St,V.uniformsList=null,St}function We(x,P,k,V,z){let Q=st.get(x),Be=Q.currentProgram.id+","+V+","+z,Ee=Q.programVariants.get(Be);return Ee===void 0?(Ee=re(x,P,k),Q.programVariants.set(Be,Ee)):(Q.currentProgram=Ee,Q.uniformsList=null,Q.outputColorSpace=V,Q.toneMapping=z),Ee}function Xe(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=na.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function Me(x,P){let k=st.get(x);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function ie(x,P,k,V,z){P.isScene!==!0&&(P=gt),qe.resetTextureUnits();let Q=P.fog,Be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?P.environment:null,Ee=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ft.workingColorSpace,be=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ke=R.get(V.envMap||Be,be),rt=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,St=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ye=!!k.morphAttributes.position,bt=!!k.morphAttributes.normal,jt=!!k.morphAttributes.color,Ut=qi;V.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ut=C.toneMapping);let Bt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,an=Bt!==void 0?Bt.length:0,Ze=st.get(V),Fn=A.state.lights;if(ge===!0&&(Oe===!0||x!==oe)){let sn=x===oe&&V.id===J;te.setState(V,x,sn)}let Gt=!1,Ys=!1;V.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Fn.state.version||z.isBatchedMesh&&Ze.batching===!1||!z.isBatchedMesh&&Ze.batching===!0||z.isBatchedMesh&&Ze.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ze.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ze.instancing===!1||!z.isInstancedMesh&&Ze.instancing===!0||z.isSkinnedMesh&&Ze.skinning===!1||!z.isSkinnedMesh&&Ze.skinning===!0||z.isInstancedMesh&&Ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ze.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ze.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ze.instancingMorph===!1&&z.morphTexture!==null||Ze.envMap!==Ke||V.fog===!0&&Ze.fog!==Q||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==te.numPlanes||Ze.numIntersection!==te.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==St||Ze.morphTargets!==Ye||Ze.morphNormals!==bt||Ze.morphColors!==jt||Ze.morphTargetsCount!==an||Ze.numLightProbeGrids!==Te(A.state.lightProbeGridArray)?Gt=!0:(Ze.outputColorSpace!==Ee||Ze.toneMapping!==Ut)&&(Ys=!0):(Gt=!0,Ze.__version=V.version);let zn=Ze.currentProgram;(Gt===!0||Ys===!0)&&(zn=Ys===!0?We(V,P,z,Ee,Ut):re(V,P,z),G&&V.isNodeMaterial&&G.onUpdateProgram(V,zn,Ze));let Fo=!1,Es=!1,Zs=!1,Vt=zn.getUniforms(),Dn=Ze.uniforms;if(_e.useProgram(zn.program)&&(Fo=!0,Es=!0,Zs=!0),V.id!==J&&(J=V.id,Es=!0),Fo||oe!==x){_e.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Vt.setValue(U,"projectionMatrix",x.projectionMatrix),Vt.setValue(U,"viewMatrix",x.matrixWorldInverse);let En=Vt.map.cameraPosition;En!==void 0&&En.setValue(U,pt.setFromMatrixPosition(x.matrixWorld)),Ot.logarithmicDepthBuffer&&Vt.setValue(U,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Vt.setValue(U,"isOrthographic",x.isOrthographicCamera===!0),oe!==x&&(oe=x,Es=!0,Zs=!0)}if(Ze.needsLights&&(Fn.state.sunShadowMap.length>0&&Vt.setValue(U,"sunShadowMap",Fn.state.sunShadowMap,qe),Fn.state.directionalShadowMap.length>0&&Vt.setValue(U,"directionalShadowMap",Fn.state.directionalShadowMap,qe),Fn.state.spotShadowMap.length>0&&Vt.setValue(U,"spotShadowMap",Fn.state.spotShadowMap,qe),Fn.state.pointShadowMap.length>0&&Vt.setValue(U,"pointShadowMap",Fn.state.pointShadowMap,qe)),z.isSkinnedMesh){Vt.setOptional(U,z,"bindMatrix"),Vt.setOptional(U,z,"bindMatrixInverse");let sn=z.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Vt.setValue(U,"boneTexture",sn.boneTexture,qe))}z.isBatchedMesh&&(Vt.setOptional(U,z,"batchingTexture"),Vt.setValue(U,"batchingTexture",z._matricesTexture,qe),Vt.setOptional(U,z,"batchingIdTexture"),Vt.setValue(U,"batchingIdTexture",z._indirectTexture,qe),Vt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Vt.setValue(U,"batchingColorTexture",z._colorsTexture,qe));let yi=k.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&I.update(z,k,zn),(Es||Ze.receiveShadow!==z.receiveShadow)&&(Ze.receiveShadow=z.receiveShadow,Vt.setValue(U,"receiveShadow",z.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&P.environment!==null&&(Dn.envMapIntensity.value=P.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=Hy()),Es){if(Vt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&ve(Dn,Zs),Q&&V.fog===!0&&Ae.refreshFogUniforms(Dn,Q),Ae.refreshMaterialUniforms(Dn,V,De,Je,A.state.transmissionRenderTarget[x.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let sn=M,En=0;for(let Ui of A.state.lightProbeGridArray)Ui.texture!==null&&(sn.textures[En]=Ui.texture,sn.min[En]=Ui.boundingBox.min,sn.max[En]=Ui.boundingBox.max,sn.resolution[En]=Ui.resolution,sn.intensity[En]=Ui.intensity,En++);for(let Ui in sn)sn[Ui].length=En;Dn.probesSH.value=sn.textures,Dn.probesMin.value=sn.min,Dn.probesMax.value=sn.max,Dn.probesResolution.value=sn.resolution,Dn.probesIntensity.value=sn.intensity}na.upload(U,Xe(Ze),Dn,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(na.upload(U,Xe(Ze),Dn,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Vt.setValue(U,"center",z.center),Vt.setValue(U,"modelViewMatrix",z.modelViewMatrix),Vt.setValue(U,"normalMatrix",z.normalMatrix),Vt.setValue(U,"modelMatrix",z.matrixWorld),V.uniformsGroups!==void 0){let sn=V.uniformsGroups;for(let En=0,Ui=sn.length;En<Ui;En++){let Od=sn[En];Fe.update(Od,zn),Fe.bind(Od,zn)}}return zn}function ve(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function fe(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(x,P,k){let V=st.get(x);V.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),st.get(x.texture).__webglTexture=P,st.get(x.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let k=st.get(x);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,k=0){le=x,ee=P,Y=k;let V=null,z=!1,Q=!1;if(x){let Ee=st.get(x);if(Ee.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(U.FRAMEBUFFER,Ee.__webglFramebuffer),Re.copy(x.viewport),Ge.copy(x.scissor),Qe=x.scissorTest,_e.viewport(Re),_e.scissor(Ge),_e.setScissorTest(Qe),J=-1;return}else if(Ee.__webglFramebuffer===void 0)qe.setupRenderTarget(x);else if(Ee.__hasExternalTextures)qe.rebindTextures(x,st.get(x.texture).__webglTexture,st.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let rt=x.depthTexture;if(Ee.__boundDepthTexture!==rt){if(rt!==null&&st.has(rt)&&(x.width!==rt.image.width||x.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(x)}}let be=x.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Q=!0);let Ke=st.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ke[P])?V=Ke[P][k]:V=Ke[P],z=!0):x.samples>0&&qe.useMultisampledRTT(x)===!1?V=st.get(x).__webglMultisampledFramebuffer:Array.isArray(Ke)?V=Ke[k]:V=Ke,Re.copy(x.viewport),Ge.copy(x.scissor),Qe=x.scissorTest}else Re.copy(je).multiplyScalar(De).round(),Ge.copy(Et).multiplyScalar(De).round(),Qe=Mt;if(k!==0&&(V=B),_e.bindFramebuffer(U.FRAMEBUFFER,V)&&_e.drawBuffers(x,V),_e.viewport(Re),_e.scissor(Ge),_e.setScissorTest(Qe),z){let Ee=st.get(x.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,Ee.__webglTexture,k)}else if(Q){let Ee=P;for(let be=0;be<x.textures.length;be++){let Ke=st.get(x.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Ke.__webglTexture,k,Ee)}}else if(x!==null&&k!==0){let Ee=st.get(x.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,k)}J=-1};function Ue(x){let P=st.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=Ot.textureFormatReadable(x.format),P.__typeReadable=Ot.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,k,V,z,Q,Be,Ee=0){if(!(x&&x.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=st.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Be!==void 0&&(be=be[Be]),Array.isArray(be)&&(be=be[0]),be){let Ke=_e.getBoundFramebuffer(U.READ_FRAMEBUFFER);_e.bindFramebuffer(U.READ_FRAMEBUFFER,be);try{let rt=x.textures[Ee],St=rt.format,Ye=rt.type;x.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);let bt=Ue(rt);if(bt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-V&&k>=0&&k<=x.height-z&&U.readPixels(P,k,V,z,ue.convert(St),ue.convert(Ye),Q)}finally{_e.bindFramebuffer(U.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(x,P,k,V,z,Q,Be,Ee=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=st.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Be!==void 0&&(be=be[Be]),Array.isArray(be)&&(be=be[0]),be)if(P>=0&&P<=x.width-V&&k>=0&&k<=x.height-z){let Ke=_e.getBoundFramebuffer(U.READ_FRAMEBUFFER);_e.bindFramebuffer(U.READ_FRAMEBUFFER,be);let rt=x.textures[Ee],St=rt.format,Ye=rt.type;x.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);let bt=Ue(rt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,Q.byteLength,U.STREAM_READ),U.readPixels(P,k,V,z,ue.convert(St),ue.convert(Ye),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(U.READ_FRAMEBUFFER,Ke);let Ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ap(U,Ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Q),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(Ut),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,k=0){let V=Math.pow(2,-k),z=Math.floor(x.image.width*V),Q=Math.floor(x.image.height*V),Be=P!==null?P.x:0,Ee=P!==null?P.y:0;qe.setTexture2D(x,0),_e.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,k,0,0,Be,Ee,z,Q),_e.unbindTexture()},this.copyTextureToTexture=function(x,P,k=null,V=null,z=0,Q=0){let Be,Ee,be,Ke,rt,St,Ye,bt,jt,Ut=x.isCompressedTexture?x.mipmaps[Q]:x.image;if(k!==null)Be=k.max.x-k.min.x,Ee=k.max.y-k.min.y,be=k.isBox3?k.max.z-k.min.z:1,Ke=k.min.x,rt=k.min.y,St=k.isBox3?k.min.z:0;else{let Vt=Math.pow(2,-z);Be=Math.floor(x.width*Vt),Ee=Math.floor(x.height*Vt),x.isDataArrayTexture?be=Ut.depth:x.isData3DTexture?be=Math.floor(Ut.depth*Vt):be=1,Ke=0,rt=0,St=0}V!==null?(Ye=V.x,bt=V.y,jt=V.z):(Ye=0,bt=0,jt=0);let Bt=ue.convert(P.format),an=ue.convert(P.type),Ze;P.isData3DTexture?(qe.setTexture3D(P,0),Ze=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(qe.setTexture2DArray(P,0),Ze=U.TEXTURE_2D_ARRAY):(qe.setTexture2D(P,0),Ze=U.TEXTURE_2D),_e.activeTexture(U.TEXTURE0),_e.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),_e.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),_e.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let Fn=_e.getParameter(U.UNPACK_ROW_LENGTH),Gt=_e.getParameter(U.UNPACK_IMAGE_HEIGHT),Ys=_e.getParameter(U.UNPACK_SKIP_PIXELS),zn=_e.getParameter(U.UNPACK_SKIP_ROWS),Fo=_e.getParameter(U.UNPACK_SKIP_IMAGES);_e.pixelStorei(U.UNPACK_ROW_LENGTH,Ut.width),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut.height),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),_e.pixelStorei(U.UNPACK_SKIP_ROWS,rt),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let Es=x.isDataArrayTexture||x.isData3DTexture,Zs=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let Vt=st.get(x),Dn=st.get(P),yi=st.get(Vt.__renderTarget),sn=st.get(Dn.__renderTarget);_e.bindFramebuffer(U.READ_FRAMEBUFFER,yi.__webglFramebuffer),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let En=0;En<be;En++)Es&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.get(x).__webglTexture,z,St+En),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.get(P).__webglTexture,Q,jt+En)),U.blitFramebuffer(Ke,rt,Ke+Be,rt+Ee,Ye,bt,Ye+Be,bt+Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||st.has(x)){let Vt=st.get(x),Dn=st.get(P);_e.bindFramebuffer(U.READ_FRAMEBUFFER,W),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let yi=0;yi<be;yi++)Es?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.__webglTexture,z,St+yi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vt.__webglTexture,z),Zs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dn.__webglTexture,Q,jt+yi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dn.__webglTexture,Q),z!==0?U.blitFramebuffer(Ke,rt,Ke+Be,rt+Ee,Ye,bt,Ye+Be,bt+Ee,U.COLOR_BUFFER_BIT,U.NEAREST):Zs?U.copyTexSubImage3D(Ze,Q,Ye,bt,jt+yi,Ke,rt,Be,Ee):U.copyTexSubImage2D(Ze,Q,Ye,bt,Ke,rt,Be,Ee);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zs?x.isDataTexture||x.isData3DTexture?U.texSubImage3D(Ze,Q,Ye,bt,jt,Be,Ee,be,Bt,an,Ut.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(Ze,Q,Ye,bt,jt,Ut.width,Ut.height,be,Bt,Ut.data):U.texSubImage3D(Ze,Q,Ye,bt,jt,Be,Ee,be,Bt,an,Ut):x.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Q,Ye,bt,Be,Ee,Bt,an,Ut.data):x.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Q,Ye,bt,Ut.width,Ut.height,Bt,Ut.data):U.texSubImage2D(U.TEXTURE_2D,Q,Ye,bt,Be,Ee,Bt,an,Ut);_e.pixelStorei(U.UNPACK_ROW_LENGTH,Fn),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gt),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Ys),_e.pixelStorei(U.UNPACK_SKIP_ROWS,zn),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,Fo),Q===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(Ze),_e.unbindTexture()},this.initRenderTarget=function(x){st.get(x).__webglFramebuffer===void 0&&qe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?qe.setTextureCube(x,0):x.isData3DTexture?qe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?qe.setTexture2DArray(x,0):qe.setTexture2D(x,0),_e.unbindTexture()},this.resetState=function(){ee=0,Y=0,le=null,_e.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var Li=n=>String(n).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/[₂]/g,"2").replace(/[^a-z0-9]+/g," ").trim().replace(/^(der|die|das|den|dem|ein|eine|einen|the)\s+(?=\S)/,""),Kc={null:0,eins:1,ein:1,zwei:2,drei:3,vier:4,fuenf:5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,zwoelf:12,dreizehn:13,vierzehn:14,fuenfzehn:15,sechzehn:16,zwanzig:20,fuenfzig:50,hundert:100};function jc(n,e,t){if(Math.abs(n.length-e.length)>t)return t+1;let i=[...Array(e.length+1).keys()],s;for(let r=1;r<=n.length;r++){let a=[r],o=r;for(let l=1;l<=e.length;l++)a[l]=Math.min(i[l]+1,a[l-1]+1,i[l-1]+(n[r-1]!=e[l-1])),r>1&&l>1&&n[r-1]==e[l-2]&&n[r-2]==e[l-1]&&(a[l]=Math.min(a[l],s[l-2]+1)),o=Math.min(o,a[l]);if(o>t)return t+1;s=i,i=a}return i[e.length]}var Kp=n=>n.replace(/ph/g,"f").replace(/th/g,"t").replace(/ck/g,"k").replace(/tz/g,"z").replace(/dt\b/g,"t").replace(/c(?!h)/g,"k").replace(/y/g,"i").replace(/v/g,"f").replace(/ie/g,"i").replace(/([aeiou])h/g,"$1").replace(/(.)\1+/g,"$1").replace(/ /g,""),ed=n=>n<4?0:n<6?1:n<9?2:3;function Qc(n,e,t){let i=Li(n);if(!i)return!1;let s=i.replace(/ /g,""),r=99;for(let a of e){if(a[0]=="="){if(s==Li(a.slice(1)).replace(/ /g,""))return!0;continue}let o=Li(a),l=o.replace(/ /g,"");if(!l)continue;if(s==l||Kc[s]!==void 0&&String(Kc[s])==l)return!0;if((/\d/.test(l)||/\d/.test(s))&&(s.match(/\d+/g)||[]).join()!=(l.match(/\d+/g)||[]).join())continue;if(l.length>3){let u=i.split(" ");o.split(" ").every(d=>u.includes(d))&&(r=Math.min(r,.5))}let c=ed(l.length),h=jc(s,l,c);h<=c&&(r=Math.min(r,h)),l.length>4&&Kp(i)==Kp(o)&&(r=Math.min(r,1))}if(r>90)return!1;if(r>=1&&t)for(let a of t){let o=Li(a).replace(/ /g,"");if(o==s||r>1&&o.length>3&&jc(s,o,1)<=1)return!1}return!0}var jp=n=>{n=String(n).trim().toLowerCase().replace(/\s/g,"");let e=1,t=n.match(/(tausend|tsd\.?|mio\.?|millionen|milliarden|mrd\.?)$/);if(t&&(e=/^t/.test(t[1])?1e3:/^mi(o|ll?ionen)/.test(t[1])?1e6:1e9,n=n.slice(0,-t[1].length)),Kc[Li(n)]!==void 0)return Kc[Li(n)]*e;n=(n.match(/-?\d[\d.,]*/)||[""])[0].replace(/[.,]$/,""),/,/.test(n)?n=n.replace(/\./g,"").replace(",","."):/^-?\d{1,3}(\.\d{3})+$/.test(n)&&(n=n.replace(/\./g,""));let i=parseFloat(n);return isNaN(i)?null:i*e},td=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},Qp=(n,e)=>{let t=td(n+"|"+e);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,t=Math.imul(t,3266489917),t^=t>>>16,(t>>>0)/4294967296},nd=[["Schatzfund","Unter einer lockeren Steinplatte liegt ein vergessener Beutel. Finderlohn gibt es keinen, der Finder beh\xE4lt alles.",{ich:8}],["Affenbande","Eine Affenbande durchsucht deinen Sack. Sie mag es glitzernd.",{ich:-6}],["Der gute Geist","Ein uralter Geist hat gute Laune. Alle bekommen etwas ab.",{alle:4}],["Klebrige Finger","Der Reichste schl\xE4ft kurz ein. Du nicht.",{klau:6}],["Rutschige Platte","Die Platte ist bemoost, deine Sohlen sind glatt. Es geht r\xFCckw\xE4rts.",{schritt:-2}],["Liane","Du greifst nach einer Liane und schwingst dich ein St\xFCck weiter. Tarzan w\xE4re neidisch.",{schritt:2}],["Fluch des Tempels","Deine n\xE4chste richtige Antwort bringt nur die H\xE4lfte. Der Tempel findet das lustig.",{mal:.5}],["Segen der Sonne","Deine n\xE4chste richtige Antwort z\xE4hlt doppelt. Jetzt blo\xDF nicht patzen.",{mal:2}],["Steuerpr\xFCfung","Auch im Dschungel gibt es ein Finanzamt. Zehn Prozent, bitte.",{proz:-10}],["Dividende","Deine Edelsteine haben gearbeitet, w\xE4hrend du nachgedacht hast.",{proz:15}],["Robin Hood","Der Reichste gibt dem \xC4rmsten etwas ab. Freiwillig ist anders.",{robin:8}],["Loch im Sack","Du wunderst dich schon l\xE4nger, warum es hinter dir klimpert.",{ich:-4}],["Der Dorf\xE4lteste","Er erz\xE4hlt drei Stunden lang aus seinem Leben. F\xFCrs Zuh\xF6ren gibt es Schmerzensgeld.",{ich:6}],["Papagei petzt","Der Papagei verr\xE4t allen, was du \xFCber sie gesagt hast. Jeder bekommt Schweigegeld von dir.",{zahl:2}],["Regenzeit","Es sch\xFCttet. Aus allen S\xE4cken wird etwas weggesp\xFClt.",{alle:-3}],["Geburtstag","Du behauptest, du h\xE4ttest heute Geburtstag. Alle glauben es und schenken dir etwas.",{zahl:-3}],["Talisman","Du findest einen kleinen Gl\xFCcksbringer. Bei deiner n\xE4chsten falschen Antwort bekommst du einen zweiten Versuch.",{joker:1}],["Treibsand","Langsam sinkst du ein. Ein paar Edelsteine als Ballast abzuwerfen hilft.",{ich:-5}],["Abk\xFCrzung","Hinter dem Farn ist ein Trampelpfad, den sonst keiner gesehen hat.",{schritt:3}],["Tauschhandel","Ein H\xE4ndler nimmt deinen alten Wanderstock und gibt dir Edelsteine. Du hattest gar keinen Wanderstock.",{ich:10}],["Schatzkarte","Du findest eine Schatzkarte. Leider ist es der Lageplan der Toiletten. Unterwegs liegt trotzdem etwas herum.",{ich:5}],["Schlangenbeschw\xF6rer","Du fl\xF6test einer Schlange etwas vor. Sie ist begeistert und zahlt Eintritt.",{ich:7}],["Ameisenstra\xDFe","Tausend Ameisen tragen deinen Sack davon. Du bekommst ihn zur\xFCck. Fast voll.",{ich:-5}],["Souvenirstand","Mitten im Urwald verkauft jemand K\xFChlschrankmagnete. Du kaufst drei.",{ich:-3}],["M\xFCckenschwarm","Du rennst. Ohne Stil, aber in die richtige Richtung.",{schritt:2}],["Falsch abgebogen","Du warst dir ganz sicher. Wie damals ohne Navi.",{schritt:-2}],["Flaschenpost","Darin steht: Gutschein f\xFCr einen zweiten Versuch. Unterschrift unleserlich.",{joker:1}],["Trinkgeld","Du hast den Weg erkl\xE4rt. Falsch, aber freundlich. Jeder gibt dir etwas.",{zahl:-2}],["Runde aufs Haus","Du rufst laut: Die n\xE4chste Runde geht auf mich! Alle haben es geh\xF6rt.",{zahl:3}],["Echo","Das Echo sagt dir die Antwort voraus. Deine n\xE4chste richtige z\xE4hlt doppelt.",{mal:2}],["Schluckauf","Mit Schluckauf wirkt alles nur halb so klug. Die n\xE4chste richtige Antwort z\xE4hlt halb.",{mal:.5}],["Vollmond","Bei Vollmond glitzert der Boden. Alle d\xFCrfen sich b\xFCcken.",{alle:5}],["Kaffeekasse","Der Tempel sammelt f\xFCr eine neue Kaffeemaschine. Alle geben. Auch du.",{alle:-2}],["Taschenkontrolle","Der Reichste muss seinen Sack \xF6ffnen. Du h\xE4ltst ihn kurz fest. Sehr fest.",{klau:8}],["Solidarit\xE4tszuschlag","Der Reichste hilft dem \xC4rmsten. Nur vor\xFCbergehend, hei\xDFt es. Das hei\xDFt es immer.",{robin:6}],["Zinsen","Zwanzig Prozent Zinsen! So etwas gibt es wirklich nur noch im M\xE4rchen.",{proz:20}],["Kleingedrucktes","Auf der Steinplatte stand ganz unten etwas. Du hast unterschrieben.",{proz:-15}],["Selfie","Du machst ein Foto von dir und dem Krokodil. Das Krokodil m\xF6chte ein Honorar.",{ich:-4}],["Rolltreppe","Eine antike Rolltreppe. Sie funktioniert sogar. Offenbar nicht von der Bahn.",{schritt:3}],["Fundb\xFCro","Jemand hat deine Edelsteine abgegeben. Du hattest gar keine verloren. Du schweigst.",{ich:9}]],em={richtig:["Sauber!","Das sa\xDF.","Angeber.","Hast du heimlich ge\xFCbt?","Der Tempel nickt anerkennend.","Zu leicht f\xFCr dich, oder?","Bitte nicht zu laut freuen.","Da war aber jemand in der Schule. Und sogar wach.","Klugschei\xDFer-Punkte gibt es extra.","Kurz gegr\xFCbelt, voll getroffen.","Woher wei\xDF man so was? Und warum?","Richtig. Du darfst jetzt drei Sekunden lang arrogant gucken.","Das Kreuzwortr\xE4tsel im Wartezimmer hat sich gelohnt.","Deine alte Klassenlehrerin w\xE4re stolz. Also \xFCberrascht. Aber auch stolz.","Stimmt. Und jetzt tu nicht so, als w\xE4re das nicht geraten.","Da oben brennt ja doch Licht!","Google hat gerade angerufen und fragt nach einem Praktikum bei dir.","Richtig! Bitte einmal w\xFCrdevoll in die Runde nicken.","Ein Affe hat applaudiert. H\xF6heres Lob gibt es hier nicht.","{n} wei\xDF so was. {n} vergisst daf\xFCr, wo der Schl\xFCssel liegt.","Das war schon fast unversch\xE4mt richtig.","Zack! Weggeatmet.","Achtung, {n} bekommt gleich Schulterklopfen vom eigenen Arm.","Das h\xE4ttest du auch weniger selbstgef\xE4llig eintippen k\xF6nnen.","Unn\xFCtzes Wissen? Heute nicht!","Treffer. Die anderen l\xE4cheln, meinen es aber nicht so.","Endlich zahlt sich das viele Fernsehen aus.","Richtig. Die Steinfiguren tuscheln schon \xFCber dich.","Bei Jauch h\xE4ttest du jetzt noch drei Joker.","Souver\xE4n wie eine Katze, die gerade nicht vom Schrank gefallen ist.","Das Gehirn: l\xE4uft. Die Bescheidenheit: na ja.","Wow. Und das ganz ohne die Augenbrauen zu verziehen.","Genau richtig. Bitte hier unterschreiben, dass du nicht geschummelt hast.","{n} hat das gewusst und wird es uns heute noch \xF6fter erz\xE4hlen.","Das war K\xF6nnen. Oder Dusel. Wir schreiben K\xF6nnen auf.","Ein Arch\xE4ologe weint vor Gl\xFCck.","Perfekt. Man m\xF6chte dich fast m\xF6gen.","Da staunt der Papagei, und der kennt nur ein Wort.","Richtig! Darauf einen Keks.","So klug, und trotzdem hier am Tisch bei uns.","Volle Punktzahl. Den Eintrag ins Muttiheft gibt es f\xFCrs Grinsen.","Antwort richtig, Haltung l\xE4ssig, Frisur geht so.","Wenn du so weitermachst, will bald keiner mehr mit dir spielen.","Das ging schnell. Verd\xE4chtig schnell.","Klarer Fall von zu viel gelesen."],falsch:["Knapp daneben ist auch vorbei.","Mutig. Falsch, aber mutig.","Das war eher Kreativschreiben.","Der Tempel lacht leise.","In einem anderen Universum stimmt das.","Selbstbewusst vorgetragen, immerhin.","Dar\xFCber reden wir beim Nachtisch noch mal.","Nein. Aber sch\xF6n, dass du mitmachst.","Fast. Also, nicht wirklich.","Der Tempel hat kurz \xFCberlegt, ob er das gelten l\xE4sst. Nein.","Diese Antwort schicken wir mal ans Museum f\xFCr moderne Kunst.","Irgendwo hat gerade ein Lexikon geweint.","Falsch, aber mit sehr viel Gef\xFChl.","Das war die richtige Antwort auf eine ganz andere Frage.","Sagen wir so: Es war ein Wort. Oder eine Zahl.","Ein Faultier h\xE4tte es auch nicht gewusst. Es h\xE4tte aber l\xE4nger gebraucht.","Dein Bauchgef\xFChl sollte mal zum Arzt.","Der Dschungel schweigt. Peinlich ber\xFChrt.","Das behalten wir unter uns. Und erz\xE4hlen es Silvester allen.","Die Grundrichtung stimmte. Also die Himmelsrichtung.","Mit dieser Antwort kommst du \xFCberall durch, au\xDFer hier.","Der Affe hat das auch getippt. Nur so als Info.","Das steht so bestimmt irgendwo im Internet.","Falsch. Bitte jetzt so tun, als w\xE4re es ein Vertipper.","Die Tastatur war schuld. Ganz sicher die Tastatur.","Das war so falsch, dass es schon wieder Stil hat.","{n} hat eben Geschichte geschrieben. Die Geschichte stimmt nur nicht.","Wir haben die Antwort gepr\xFCft, gesch\xFCttelt und wieder weggelegt.","F\xFCr die Antwort gibt es Mitleid, aber keine Edelsteine.","Dein Gehirn ist kurz Kaffee holen gegangen.","Der W\xE4chter hat sich die Hand vors Gesicht geschlagen. Steinhand. Tat weh.","Nicht jede Idee muss man auch eintippen.","Das war Tempelsatire, oder?"],kurz:["leider falsch","knapp vorbei. Also weit.","Applaus f\xFCr den Mut","sch\xF6n getippt, trotzdem falsch","der Affe sch\xFCttelt den Kopf","interessant. Nein.","netter Versuch","da lacht der Papagei","wird nicht besser durch Gucken","fast. In einer anderen Welt","so nicht, mein Schatz","Tempel sagt: n\xF6","hat niemand kommen sehen","gef\xFChlt richtig, echt falsch","mit \xDCberzeugung daneben","Fantasie: eins. Wissen: na ja","das war wohl der Tippfinger","gewagt, gewagt","hust. Nein.","der N\xE4chste, bitte","kommt ins Museum f\xFCr Irrt\xFCmer","aber die Rechtschreibung!","kann passieren. Dir halt.","nein, nein und noch mal nein","klang so gut"],passt:["keine Ahnung, aber ehrlich","hebt sich das Wissen auf","verweigert die Aussage","ruft innerlich den Anwalt an","Gehirn gerade in der Pause","schaut unauff\xE4llig zur Decke","m\xF6chte jemanden anrufen","hat es gestern noch gewusst","sagt nichts ohne Nachtisch","war in der Stunde krank"],klau:["Eiskalt geklaut!","Danke f\xFCrs Vorarbeiten.","Freunde macht man sich so nicht, Edelsteine schon.","Wer zuletzt lacht, hat zugeh\xF6rt.","Das war kein Diebstahl, das war Recycling.","{n} nimmt, was rumliegt.","Andere nennen es gemein. {n} nennt es Strategie.","Mein Tempel, meine Beute, sagt {n}.","Falsch gedacht, richtig geklaut.","Elstern gucken sich das und machen Notizen.","Bitte ab jetzt alle die Taschen zuhalten.","{n} ern\xE4hrt sich von den Fehlern anderer. Und wird satt.","Das nennt man Nachbarschaftshilfe. Nur andersrum.","Die Edelsteine wechseln den Besitzer. Die Stimmung auch.","Skrupellos. Wir sind begeistert.","Da steht man einmal kurz auf dem Schlauch, und zack.","Erben ist langweilig, {n} klaut lieber.","Der fr\xFChe Vogel f\xE4ngt den Wurm, der zweite kriegt die Edelsteine.","Ein Gentleman h\xE4tte geschwiegen. Eine Lady auch.","Das gibt heute Abend Diskussionen beim Abwasch.","{n} sagt danke und meint es kein bisschen.","Mitleid kurz anget\xE4uscht, dann abkassiert.","Der Tempel hat nichts gesehen. Der Tempel war Zigaretten holen.","Auf dem Zettel steht jetzt: Rache. Dreimal unterstrichen.","Mit fremden Federn fliegt es sich am besten.","Taschendiebe nennen das Handwerk.","Geteiltes Leid ist halbes Leid. Geteilt wird hier aber nichts.","{n} hat gewartet wie ein Krokodil. Mit genau dem L\xE4cheln."],keiner:["Kollektives Schweigen. Sch\xF6n war es trotzdem.","Keiner wusste es. Bleibt unter uns.","Gemeinsam ahnungslos, das verbindet.","So viele K\xF6pfe am Tisch, und dann das.","Der Tempel macht sich langsam Sorgen.","Wir tun einfach so, als h\xE4tte es die Frage nie gegeben.","Zusammen wart ihr richtig gut. Richtig gut daneben.","Das war Teamarbeit. Leider.","Niemand? Wirklich niemand? Der Affe hat sich gemeldet.","Und so jemand hat Abitur. Also vielleicht. Wir fragen lieber nicht.","Eine Runde Mitleid f\xFCr alle.","Damit steht fest: Die Frage war schuld.","H\xF6rt ihr das? Das ist die Bildung, sie geht gerade.","Immerhin habt ihr jetzt was gelernt. Bis morgen fr\xFCh.","Geballtes Nichtwissen, wundersch\xF6n vorgetragen.","Ihr wart euch so sicher. Alle. Nacheinander.","Der Schatz bleibt hier und lacht.","Ein Fall f\xFCr den Joker. Den es nicht gibt.","Bitte alle einmal intelligent in die Kerze gucken.","Das Lexikon im Regal r\xE4uspert sich.","Jeder Fehler ein Unikat. Respekt.","Der Papagei h\xE4tte es gewusst. Ihn fragt ja keiner.","Keine Edelsteine, aber sehr sch\xF6ne Gesichter gerade.","Wir einigen uns auf: schlechte Akustik.","In der Kreidezeit war man auch nicht schlauer, und seht, wie das ausging."],weissnicht:["Alle geben auf. Der Tempel geht so lange ein Eis essen.","Schweigen ist Gold. Edelsteine gibt es daf\xFCr nicht.","Ehrlich w\xE4hrt am l\xE4ngsten. Dauert nur, bis man damit gewinnt.","So still war es hier seit 900 Jahren nicht.","Kein einziger Versuch? Raten kostet doch nichts!","Drei Fragezeichen. Leider ohne Detektei.","Ihr h\xE4ttet wenigstens \u201EGoethe\u201C sagen k\xF6nnen. Goethe geht immer.","Man h\xF6rt die Gehirne f\xF6rmlich nicht arbeiten."],pech3:["Dreimal daneben. Der Dschungel schickt dir eine Umarmung.","Statistisch gesehen muss jetzt etwas Richtiges kommen.","{n} sammelt heute Erfahrung statt Edelsteine.","{n} macht das nur, damit die anderen sich gut f\xFChlen.","Es gibt Tage, da verliert man. Und es gibt {n}.","Ein kleiner Trost: Schlimmer wird es kaum.","{n} hat eine Strategie. Wir kennen sie nur noch nicht.","Kopf hoch, {n}! Sonst rutscht die Tempelkrone. Welche Krone eigentlich?","Der Sack von {n} ist leicht. Praktisch beim Weglaufen!","Bitte jemand {n} einen Keks reichen. Sofort.","Das ist keine Pechstr\xE4hne mehr, das ist eine Frisur.","Konstante Leistung, {n}. Falsche Richtung, aber konstant."],serie3:["Dreimal in Folge. Lass den anderen auch mal eine Chance!","Drei Richtige! Wer hat hier gespickt?","Schon wieder! Kann bitte jemand das Handy von {n} kontrollieren?","Dreimal richtig. {n} wird langsam unertr\xE4glich.","Hattrick! Der Tempel wirft Konfetti. Ist aber nur Staub.","{n} brennt! Bitte nicht l\xF6schen.","Drei am St\xFCck. Die anderen fl\xFCstern schon.","{n} ist warmgelaufen. Tja, Pech f\xFCr den Rest.","Drei Treffer. Beim Lotto w\xE4ren das etwa zehn Euro.","Hat {n} die Fragen etwa selbst geschrieben?"],serie5:["F\xFCnf am St\xFCck. Langsam wird es unheimlich.","{n} gegen den Rest der Welt.","F\xFCnf! Der W\xE4chter hat {n} gerade gesiezt.","Bitte einmal nachsehen, ob {n} Batterien im R\xFCcken hat.","Man baut {n} jetzt ein Denkmal. Aus Pappe, das Budget ist knapp.","F\xFCnf Richtige. Ab jetzt nur noch mit Autogramm.","Die anderen d\xFCrfen gern schon mal abwaschen."],nah:["Volltreffer mit Ansage!","Das war kein Sch\xE4tzen, das war Wissen.","Auf den Punkt! Wer hat hier ein Ma\xDFband im Kopf?","Das war Hexerei. Fr\xFCher gab es daf\xFCr \xC4rger.","Genau! Morgen bitte die Lottozahlen.","Exakt. Der Taschenrechner f\xFChlt sich \xFCberfl\xFCssig.","Punktlandung! Und das ohne Fallschirm.","Wer so sch\xE4tzt, darf nie wieder \u201Eungef\xE4hr\u201C sagen.","Das kann kein Zufall sein. Doch, kann es."],knapp:["Nur {d} daneben. Fast schon unheimlich.","{d} daneben. Das lassen wir stolz so stehen.","Ganze {d} Abweichung. Der Tempel rundet innerlich auf.","{d} daneben, da hat jemand Augenma\xDF.","Um {d} am Volltreffer vorbei. Autsch, aber gut.","Bis auf {d} genau. Handwerker nennen das Ma\xDFarbeit.","Nur {d} daneben. Bei Google Maps w\xE4rst du angekommen.","Differenz: {d}. Angeberei: erlaubt."],weit:["Alle weit daneben. Wir nennen es k\xFCnstlerische Freiheit.","Gewonnen hat, wer am wenigsten danebenlag.","Erster Platz im Danebenliegen. Gratulation!","Das war kein Sch\xE4tzen, das war W\xFCrfeln ohne W\xFCrfel.","Gewonnen ist gewonnen. Fragt bitte nicht, wie.","Der Beste einer sehr schlechten Runde.","Ihr kocht hoffentlich nicht nach Augenma\xDF.","Beim Einparken m\xF6chte man euch lieber nicht zusehen.","Die Wahrheit lag in der Mitte. Von einem anderen Zahlenstrahl.","Bitte plant zusammen niemals einen Flughafen.","Weit daneben, aber mit W\xFCrde.","Ein Fernglas h\xE4tte auch nicht geholfen.","Knapp war das nur im Vergleich mit den anderen.","Die Zahl war da. Ihr wart nur woanders."],raus:["Bei {n} geht das Licht aus.","{n} ist raus und tut so, als w\xE4re es Absicht.","{n} gibt auf und widmet sich wieder den Keksen.","{n} h\xE4tte noch hundert gewusst. Sagt {n}.","Tsch\xFCss, {n}! War sch\xF6n mit dir.","{n} wechselt ins Publikum. Bitte nicht reinrufen!","{n} hat Feierabend.","{n} denkt noch. Wir warten aber nicht.","F\xFCr {n} endet die Reise hier. Mit Aussicht.","{n} wird es gleich im Bett wieder einfallen."],wurf:["{n}, w\xFCrfle!","{n}, lass rollen!","{n}, dein Auftritt!","{n}, zeig, was du kannst!","{n}, W\xFCrfel frei!","{n}, aufwachen, du bist dran!","{n}, jetzt blo\xDF keine Eins!","{n}, gib alles!","{n}, der Dschungel wartet!","{n}, einmal sch\xFCtteln, bitte!","{n}, wirf, aber triff den Tisch!","{n}, die H\xE4nde sind warm?"],dopgut:["Doppelt! Das Casino hat {n} gerade Hausverbot erteilt.","Alles riskiert, alles richtig. Bitte nicht zu Hause nachmachen.","Nerven aus Granit. Der Rest vermutlich auch.","Verdoppelt! {n} wird heute unertr\xE4glich.","Gier zahlt sich aus. Schlimm f\xFCr die Erziehung, sch\xF6n f\xFCr den Sack.","Wer wagt, gewinnt. Wer gewinnt, prahlt.","Das war mutig. Dass es klappt, h\xE4tte keiner gedacht.","{n} kauft den Tempel demn\xE4chst einfach."],dopweg:["Alles weg. Der Affe z\xE4hlt schon nach.","Man h\xE4tte auch einfach \u201EWeiter\u201C tippen k\xF6nnen.","Gier frisst Hirn. Und Edelsteine.","So schnell war noch niemand wieder arm.","Der Spatz in der Hand war {n} wohl zu klein.","Und genau deshalb l\xE4sst man {n} nicht ins Casino.","Kurz reich gewesen. Sch\xF6ne Erinnerung.","Das Risiko gr\xFC\xDFt freundlich und nimmt alles mit."],duell:["So klein ist der Dschungel.","Hier ist nur Platz f\xFCr einen!","Man sieht sich immer zweimal.","Das Feld ist besetzt. Ausdiskutieren gilt nicht.","{n} behauptet, zuerst hier gewesen zu sein.","Bitte keine Handgreiflichkeiten, nur Zahlen.","Der Affe nimmt Wetten an.","Erst freundlich winken, dann abkassieren.","Zwei Figuren, ein Stein, null R\xFCcksicht.","Es riecht nach Streit. Und nach Banane."]};var So={};Wm(So,{FIG:()=>im,Figur:()=>th,RUHE:()=>Ki,SCHM:()=>sh,ZYK:()=>Hs,bausatz:()=>fr,figur:()=>Ws,gehen:()=>yo,geo:()=>rd,jubel:()=>ji,mischen:()=>Qt,popo:()=>ih,sprung:()=>Ms,stehen:()=>Qn,traurig:()=>Mo,weich:()=>wn,winken:()=>ad,zappeln:()=>ra});var id=(n,e)=>new e(Uint8Array.from(atob(n),t=>t.charCodeAt(0)).buffer),rd=([n,e,t])=>{let i=new Jt,s=id(n,Int16Array),r=id(e,Int8Array);return i.setAttribute("position",new Nn(Float32Array.from(s,a=>a/12e3),3)),i.setAttribute("normal",new Nn(Float32Array.from(r,a=>-a/127),3)),i.setIndex(new Nn(id(t,Uint16Array).reverse(),1)),i},vo=(n,e,t)=>new N(n,e,t),eh=.22,hi=.081,Wy=.135,Qt=(n,e,t)=>{let i={};for(let s in n)i[s]=Array.isArray(n[s])?n[s].map((r,a)=>r+(e[s][a]-r)*t):n[s]+(e[s]-n[s])*t;return i},wn=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Ki=()=>({h:[0,.5,0],hr:[0,0,0],b:[0,0,0],k:[0,0,0],fl:[.15,hi,.01,0],fr:[-.15,hi,.01,0],al:[.05,.24,0,.35],ar:[.05,.24,0,.35]}),th=class{constructor(e,t,i){this.m1=t,this.m2=i;let s=(r,a,o=1)=>{let l=new fn;for(let[c,h]of[[r,t],[r+"S",i]])if(e[c]){let u=new _t(e[c],h);u.scale.x=o,u.castShadow=u.receiveShadow=!0,l.add(u)}return a.add(l),l};this.g=new fn,this.b=new fn,this.g.add(this.b),this.r=s("rumpf",this.b),this.k=s("kopf",this.r),this.k.position.set(0,.555,0),this.s={};for(let[r,a]of[["l",1],["r",-1]]){let o=s("oarm",this.r,a),l=s("uarm",o,a),c=s("obein",this.b,a),h=s("ubein",c,a),u=s("fuss",h,a);o.position.set(.345*a,.45,0),l.position.set(0,-.25,0),c.position.set(Wy*a,-.01,0),h.position.set(0,-eh,0),u.position.set(0,-eh,0),this.s[r]={o,u:l,B:c,U:h,F:u,s:a}}}stelle(e){this.b.position.set(...e.h),this.b.rotation.set(...e.hr,"YXZ"),this.r.rotation.set(...e.b,"YXZ"),this.k.rotation.set(...e.k,"YXZ"),this.b.updateMatrix();let t=this.b.quaternion.clone().invert();for(let i of["l","r"]){let s=this.s[i],r=e["a"+i],a=e["f"+i];s.o.rotation.set(-r[0],r[2]*s.s,r[1]*s.s,"XZY"),s.u.rotation.set(-r[3],0,0);let o=vo(a[0],a[1],a[2]).sub(this.b.position).applyQuaternion(t).sub(s.B.position),l=o.length(),c=2*eh*.998;l>c&&(l=c),l<.1&&(l=.1),o.normalize();let h=o.clone().negate(),u=vo(.16*s.s+(a[4]||0)*s.s,0,1);Math.abs(h.dot(u))>.93&&u.set(0,1,0);let d=vo().crossVectors(h,u).normalize(),f=vo().crossVectors(d,h),p=new Kn().setFromRotationMatrix(new zt().makeBasis(d,h,f)),y=Math.acos(Math.min(1,l/(2*eh)));s.B.quaternion.copy(p).multiply(new Kn().setFromAxisAngle(vo(1,0,0),-y)),s.U.rotation.set(2*y,0,0);let g=this.b.quaternion.clone().multiply(s.B.quaternion).multiply(s.U.quaternion).invert(),m=new Kn().setFromEuler(new Ti(a[3],(a[4]||.12)*s.s,0,"YXZ"));s.F.quaternion.copy(g.multiply(m))}}},Qn=(n,e=0)=>{let t=Ki(),i=Math.sin(n*1.9+e),s=Math.sin(n*.7+e*2);return t.h=[s*.022,.497+i*.005,0],t.hr=[0,0,-s*.03],t.b=[.02+i*.018,s*.05,s*.05],t.k=[-.02-i*.02,Math.sin(n*.53+e)*.42*wn(.1,.6,Math.abs(Math.sin(n*.31+e))),-s*.05],t.al=[.05+i*.03,.22+i*.02,0,.4],t.ar=[.05-i*.02,.22+i*.02,0,.4],t},Hs=.7,yo=n=>{let e=Ki(),t=n/Hs,i=.58,s=Hs*i/2,r=(l,c)=>{if(l=(l%1+1)%1,l<i){let d=l/i,f=s-2*s*d,p=wn(.62,1,d),y=1-wn(0,.18,d);return[c,hi+p*.062+y*.006,f+p*.02,p*.62-y*.3]}let h=(l-i)/(1-i),u=h*h*(3-2*h);return[c,hi+.062*(1-u)+Math.sin(h*Math.PI)*.085,-s+.02+(2*s-.02)*u,.62*(1-wn(0,.55,h))-.3*wn(.6,1,h)]},a=t*2*Math.PI;e.fl=r(t,.125),e.fr=r(t+.5,-.125),e.h=[-Math.cos(a-1)*-.028,.468+Math.cos(2*a-1.9)*.013,0],e.hr=[.05,-Math.cos(a)*.13,Math.cos(a-1)*.05],e.b=[.05,Math.cos(a)*.27,-Math.cos(a-1)*.07],e.k=[-.08+Math.cos(2*a)*.03,-Math.cos(a)*.13,.02];let o=Math.cos(a);return e.al=[-o*.62,.17,0,.62-o*.22],e.ar=[o*.62,.17,0,.62+o*.22],e},dr=()=>({h:[0,.315,-.05],hr:[.42,0,0],b:[.28,0,0],k:[-.5,0,0],fl:[.17,hi,.02,0],fr:[-.17,hi,.02,0],al:[-.95,.28,0,.25],ar:[-.95,.28,0,.25]}),nh=()=>({h:[0,.545,.02],hr:[.04,0,0],b:[-.12,0,0],k:[-.12,0,0],fl:[.14,.155,-.03,.75],fr:[-.14,.155,-.03,.75],al:[2.6,.35,0,.2],ar:[2.6,.35,0,.2]}),tm=()=>({h:[0,.5,0],hr:[.12,0,0],b:[.12,0,0],k:[-.2,0,0],fl:[.17,.26,.1,.3],fr:[-.17,.2,-.06,.6],al:[1.5,1,0,.4],ar:[1.5,1,0,.4]}),Ms=n=>{if(n<.26){let a=n/.26;return[a<.72?Qt(Ki(),dr(),wn(0,.72,a)):Qt(dr(),nh(),wn(.72,1,a)),0,0]}if(n<.74){let a=(n-.26)/.48;return[a<.4?Qt(nh(),tm(),wn(0,.4,a)):Qt(tm(),{...dr(),h:[0,.47,0],hr:[.1,0,0],b:[.1,0,0],k:[.12,0,0],fl:[.17,hi,.07,-.15],fr:[-.17,hi,.03,-.15],al:[.7,1,0,.5],ar:[.7,1,0,.5]},wn(.45,1,a)),a,4*a*(1-a)]}let i=(n-.74)/(1-.74),s={...dr(),al:[.75,.75,0,.4],ar:[.75,.75,0,.4],k:[-.25,0,0],h:[0,.3,-.04]},r={...dr(),h:[0,.47,0],hr:[.1,0,0],b:[.1,0,0],k:[.12,0,0],fl:[.17,hi,.07,-.15],fr:[-.17,hi,.03,-.15],al:[.7,1,0,.5],ar:[.7,1,0,.5]};return[i<.3?Qt(r,s,wn(0,.3,i)):Qt(s,Ki(),wn(.3,1,i)),1,0]},ra=n=>{let e=Ki(),t=n*15;return e.h=[0,.5,0],e.hr=[.2+Math.sin(n*3)*.25,Math.sin(n*2.3)*.5,Math.sin(n*2.7)*.35],e.b=[-.15,Math.sin(t*.5)*.2,0],e.k=[-.35,Math.sin(t*.4)*.35,Math.sin(t*.5)*.15],e.al=[2.1+Math.sin(t)*.8,.7+Math.cos(t)*.45,0,.45+.3*Math.sin(t+1)],e.ar=[2.1+Math.sin(t+2.4)*.8,.7+Math.cos(t+2.4)*.45,0,.45+.3*Math.sin(t+3)],e.fl=[.18,.2+Math.sin(t*.8)*.05,Math.sin(t*.8)*.2,.4],e.fr=[-.18,.2-Math.sin(t*.8)*.05,-Math.sin(t*.8)*.2,.4],e},ji=n=>{let e=n*8.4,t=Math.max(0,Math.sin(e)),i=Math.max(0,-Math.sin(e)),s=Ki();return s.h=[0,.5-i*.1,0],s.hr=[0,Math.sin(e*.5)*.12,0],s.b=[-.1,Math.sin(e*.5)*.12,0],s.k=[-.22,0,Math.sin(e*.5)*.1],s.al=[2.75-i*.35,.38,0,.25+i*1.1],s.ar=[2.75-i*.35,.38,0,.25+i*1.1],s.fl=[.16,hi+t*.02,0,t*.45],s.fr=[-.16,hi+t*.02,0,t*.45],[s,t*.16]},ad=n=>{let e=Qn(n);return e.ar=[2.5,.55+Math.sin(n*11)*.2,0,.55+Math.sin(n*11+.6)*.35],e.b[2]-=.07,e.k=[-.08,-.12,.1],e},Mo=n=>{let e=Qn(n),t=Math.sin(n*1.4);e.h=[0,.478,0],e.hr=[.06,0,0],e.b=[.26+t*.02,0,0],e.k=[.42+t*.03,Math.sin(n*1.1)*.22,0],e.al=[.28,.07,0,.12],e.ar=[.28,.07,0,.12];let i=wn(.2,.8,Math.sin(n*2.2));return e.fr=[-.13,hi+i*.025,.02+i*.12,i*.25],e},sd=()=>({h:[0,.165,0],hr:[-.12,0,0],b:[.12,0,0],k:[-.05,0,0],fl:[.2,.105,.4,-.35],fr:[-.2,.105,.4,-.35],al:[-.35,.42,0,.18],ar:[-.35,.42,0,.18]}),ih=n=>{if(n<.2){let a=n/.2;return[a<.7?Qt(Ki(),dr(),wn(0,.7,a)):Qt(dr(),nh(),wn(.7,1,a)),0,0]}let i={...sd(),h:[0,.4,0],fl:[.19,.36,.4,-.3],fr:[-.19,.36,.4,-.3],al:[2.2,1,0,.3],ar:[2.2,1,0,.3],k:[.15,0,0]},s={...sd(),h:[0,.165,0],fl:[.21,.3,.36,-.5],fr:[-.21,.3,.36,-.5],al:[.9,1.25,0,.5],ar:[.9,1.25,0,.5],k:[.35,0,0],b:[.3,0,0]};if(n<.56){let a=(n-.2)/.36000000000000004;return[a<.5?Qt(nh(),i,wn(0,.5,a)):Qt(i,s,wn(.8,1,a)),Math.min(1,a*1.02),a<.42?1-(1-a/.42)**2:1-((a-.42)/.58)**2.2]}let r=(n-.56)/(1-.56);return[Qt(s,sd(),wn(0,.35,r)),1,Math.max(0,Math.sin(r*16))*.05*Math.exp(-r*9)]},fr=()=>{let n=window.FIGUREN,e={};for(let i in n.r)e[i]=rd(n.r[i]);let t=[];return i=>({...e,kopf:t[i]=t[i]||rd(n.k[i])})},im=[["#e0a030",1,.24],["#17845a",0,.16],["#a3201c",0,.16],["#24222c",0,.08],["#2446a8",0,.2],["#25a3a6",0,.24],["#c9d0d6",1,.25],["#d9730f",0,.14],["#7a3bb0",0,.14],["#e9dcbc",0,.36]],sh=["#1f8f96","#e0a030","#e0a030","#c9d0d6","#e0a030","#d9730f","#a3201c","#24222c","#c9d0d6","#a3201c"],nm=(n,e,t)=>new ar({color:n,metalness:e,roughness:t,clearcoat:e?0:.7,clearcoatRoughness:.12,envMapIntensity:e?1.6:1.15}),Ws=(n,e)=>{let t=sh[e],i=/e0a030|c9d0d6/.test(t)?1:0;return new th(n(e),nm(...im[e]),nm(t,i,i?.24:.2))};var Qi=1180,es=820,ei=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),At=(n,e,t)=>(t=ei((t-n)/(e-n)),t*t*(3-2*t)),sm=At,en=(n,e,t)=>n+(e-n)*t,rm=9,pr=()=>(rm=rm*16807%2147483647)/2147483647,tn=(n,e)=>n+pr()*(e-n),od=[["#e0a030",1,.24],["#17845a",0,.16],["#a3201c",0,.16],["#24222c",0,.08],["#2446a8",0,.2],["#25a3a6",0,.24],["#c9d0d6",1,.25],["#d9730f",0,.14],["#7a3bb0",0,.14],["#e9dcbc",0,.36]],ld={},aa=n=>ld[n]=ld[n]||new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>{delete ld[n],t(new Error("Bild "+n))},i.src=n}),Xy=n=>{let e=new Vn;e.background=new $e("#0f1a12");let t=(i,s,r,a,o,l,c)=>{let h=new _t(new Sn(r,a),new On({color:new $e(i).multiplyScalar(s),side:cn}));h.position.set(o,l,c),h.lookAt(0,0,0),e.add(h)};return t("#ffe1a6",14,4,4,-5,8,-4),t("#8fd0a0",1.6,9,5,0,4,9),t("#5f8f5a",1.3,8,8,9,3,0),t("#3f6b46",1.4,9,9,-9,2,2),t("#ff8a3a",3,2,2,6,1,5),t("#4a3a26",.8,20,20,0,-6,0),n.fromScene(e,.03).texture},bo=n=>e=>{let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=s[0]-i[0],a=ei((e-i[0])/r),o=(c,h)=>{if(c<=0||c>=n.length-1){let f=n[Math.max(0,c-1)],p=n[Math.min(n.length-1,c+1)];return(p[h]-f[h])/(p[0]-f[0])*(c<=0||c>=n.length-1?.6:1)}let u=n[c-1],d=n[c+1];return(d[h]-u[h])/(d[0]-u[0])},l=[];for(let c=1;c<i.length;c++){let h=a*a,u=h*a;l.push((2*u-3*h+1)*i[c]+(u-2*h+a)*r*o(t,c)+(-2*u+3*h)*s[c]+(u-h)*r*o(t+1,c))}return l},Ss={finb:["#ffdfb0",3.3,.95,"#d9bd94"],finw:["#ffb067",1.5,.42,"#8a7a68"],fing:["#ffe2ac",3,.75,"#e2cba6"],ruine:["#ffe2ac",3.1,.7,"#e2cba6"],vulkan:["#ffb98a",2,.55,"#6d5f58"],wueste:["#ffdcaa",3.7,1.15,"#eac995"],sumpf:["#dfe6b8",2.2,.8,"#8d9a78"],schlucht:["#ffdfb0",3.3,.95,"#d9bd94"],kristall:["#a9c8ff",2,.9,"#9db4d8"],fall:["#fff0cc",3,.95,"#cfe4e6"],stadt:["#ffe6bd",3,.85,"#b9b4a6"],wrack:["#ffe4b4",3.4,1,"#e6d0a2"],eis:["#fff0dc",3,1.25,"#eef6ff"]},ts={vulkan:[.4,-.33],eis:[-.16,-.46],wueste:[.5,.17],schlucht:[.22,.02],fall:[-.1,-.06],ruine:[.02,.34],sumpf:[-.34,.36],stadt:[-.53,.02],kristall:[-.46,-.3],wrack:[.335,.462]},cd={finb:7,finw:2,wueste:1,vulkan:2,eis:3,kristall:4,fall:5,sumpf:6,wrack:7,schlucht:7},_n=n=>n.replace(/\d+$/,""),oa=n=>{let[e,t]=ts[_n(n)],i=(+n.match(/\d+$/)||1)-1,s=i*2.4+e*9;return i?[e+Math.cos(s)*.075,t+Math.sin(s)*.06]:[e,t]},qy=(n,e)=>{let t=n>1?e/n*Math.PI*2+.5:0,i=n>1?.36:0;return[Math.cos(t)*i,Math.sin(t)*i,.86*(n==1?1:n<4?.68:n<7?.54:.44)]},$y='<canvas class="cv"></canvas><canvas class="cfx" width="590" height="410"></canvas><div class="blitz"></div><div class="ftitel">Der Tempel der tausend Fragen</div><div class="ziel"><span></span></div><div class="wer"><span></span><div class="beg">beginnt</div></div><img class="frahmen" src="rahmen.webp" alt=""><div class="schw"></div>';async function hd(n,e,t,i={}){n.innerHTML=$y;let s=D=>n.querySelector(D),r=s(".cv"),a=t.length;s(".wer span").textContent=e[0].n,s(".ziel span").textContent=["Ein Weg","Ein Weg","Zwei Wege","Drei Wege","Vier Wege"][a]+". Ein Ziel.",e[0].n.length>9&&(s(".wer").style.fontSize="96px");let o=new Vs({canvas:r,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!i.test});o.setPixelRatio(i.leicht?.7:1),o.setSize(Qi,es,!1),o.toneMapping=xs,o.toneMappingExposure=1.05,o.shadowMap.enabled=!i.leicht,o.shadowMap.type=Ri;let[l,c,h,u,...d]=await Promise.all(["insel.jpg","hoehe.png","kueste.png","wolke.png",...t.map(D=>D.o+".jpg")].map(aa)),f=(D,Z=1)=>{let Te=new Rn(D);return Z&&(Te.colorSpace=yn),Te.anisotropy=8,Te.needsUpdate=!0,Te},p=new Vn,y=new dn(48,Qi/es,.08,1500),g=new N(-.62,.65,-.44).normalize(),m="vec3 haze(vec3 c,vec3 p){float d=length(p-cameraPosition);vec3 v=(p-cameraPosition)/d;float s=pow(max(dot(v,uS),0.),6.);return mix(c,mix(vec3(.68,.80,.90),vec3(1.,.90,.74),s),1.-exp(-d*d*.000028-d*.0011));}",v={value:0},T={value:0},M={value:-9},E=new N(ts.ruine[0]*50,0,ts.ruine[1]*50),A={uD:v,uG:T,uR:M,uZ:{value:E}},_="uniform float uD,uG,uR;uniform vec3 uZ;vec3 licht(vec3 c,vec3 p,float land){float q=length(p.xz-uZ.xz);vec3 g=vec3(1.,.66,.20);float n=dot(c,vec3(.3,.6,.1));vec3 d=mix(c,vec3(n)*vec3(.20,.30,.52)+c*vec3(.07,.10,.15),uD);d+=(c*1.5+vec3(.05))*g*uG*(exp(-q*q*.030)*1.6+exp(-q*q*.0045)*.55)*mix(.5,1.,land);float w=exp(-pow((q-uR)*.62,2.))*smoothstep(0.,2.,uR)*smoothstep(52.,20.,uR);return d+(c+vec3(.06))*g*w*1.9;}";p.add(new _t(new Kr(1100,40,24),new bn({side:Bn,depthWrite:!1,uniforms:{uS:{value:g}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 uS;void main(){vec3 d=normalize(p);float h=max(d.y,0.);vec3 c=mix(vec3(.66,.79,.90),vec3(.10,.30,.62),pow(h,.55));float s=max(dot(d,uS),0.);c+=vec3(1.,.75,.42)*(pow(s,7.)*.32+pow(s,60.)*.5+pow(s,1400.)*4.);c=mix(c,vec3(.80,.86,.90),exp(-abs(d.y)*14.)*.6);gl_FragColor=vec4(c,1.);}"})));let w=document.createElement("canvas");w.width=w.height=1024;let F=w.getContext("2d",{willReadFrequently:!0});F.drawImage(c,0,0);let C=F.getImageData(0,0,1024,1024).data,O=(D,Z)=>{let Te=ei(Math.round((D/100+.5)*1023),0,1023),re=ei(Math.round((Z/100+.5)*1023),0,1023),We=(re*1024+Te)*4;return((C[We]*256+C[We+1])/65535*620-60)*100/4096},G=i.leicht?256:640,B=new Sn(100,100,G,G).rotateX(-Math.PI/2),W=B.attributes.position;for(let D=0;D<W.count;D++)W.setY(D,Math.max(-1.2,O(W.getX(D),W.getZ(D))));let $=D=>{let Z=document.createElement("canvas");return Z.width=Z.height=2048,Z.getContext("2d").drawImage(D,0,0,2048,2048),Z},ee=f(i.leicht?$(l):l,0),Y="varying vec3 p;varying vec2 u;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}";p.add(new _t(B,new bn({uniforms:{m:{value:ee},uS:{value:g},...A},vertexShader:Y,fragmentShader:`varying vec3 p;varying vec2 u;uniform sampler2D m;uniform vec3 uS;${m}${_}void main(){if(p.y<-.02)discard;vec3 c=texture2D(m,u).rgb;gl_FragColor=vec4(licht(haze(c,p),p,1.),1.);}`})));let le={value:0};p.add(new _t(new Sn(1800,1800).rotateX(-Math.PI/2),new bn({uniforms:{m:{value:ee},k:{value:f(h,0)},uS:{value:g},t:le,...A},vertexShader:Y,fragmentShader:`varying vec3 p;uniform sampler2D m,k;uniform vec3 uS;uniform float t;${m}${_}
 float h(vec2 q){q=fract(q*vec2(123.34,345.45));q+=dot(q,q+34.345);return fract(q.x*q.y);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float w(vec2 q){return n(q*.9+t*.5)*.5+n(q*2.3-t*.7)*.27+n(q*5.7+t*1.1)*.15+n(q*13.-t*1.6)*.08;}
 void main(){vec2 u=vec2(p.x/100.+.5,.5-p.z/100.);bool in_=all(greaterThan(u,vec2(.004)))&&all(lessThan(u,vec2(.996)));vec3 c=in_?texture2D(m,u).rgb:vec3(.057,.258,.420);float d=length(p-cameraPosition),e=.05+d*.0035;vec2 q=p.xz;float a=w(q),bx=w(q+vec2(e,0.)),bz=w(q+vec2(0.,e));float am=.42/(1.+d*.03);vec3 N=normalize(vec3((a-bx)/e*am,1.,(a-bz)/e*am));vec3 v=(cameraPosition-p)/d;float fr=.02+.6*pow(1.-max(dot(N,v),0.),5.);c=mix(c*(.86+.28*a),vec3(.50,.68,.86),fr);vec3 hv=normalize(v+uS);c+=vec3(1.,.86,.62)*pow(max(dot(N,hv),0.),260.)*1.1;
 if(in_){float l=(texture2D(k,u).r-.5)/3.;float s=-l*70.;float f=smoothstep(.62,.95,sin(s*5.5+t*1.5+n(q*1.6)*3.6))*smoothstep(1.35,.0,s)*smoothstep(-.06,.03,s);f*=.45+.75*n(q*4.5+t*.3);f+=smoothstep(.16,.0,abs(s-.05))*.75;c=mix(c,vec3(.95,.985,1.),clamp(f,0.,.92));}
 gl_FragColor=vec4(licht(haze(c,p),p,0.),1.);}`})));let J=f(u,0),oe=[],Re=(D,Z,Te,re,We,Xe="#ffffff",Me=0)=>{let ie=new bn({transparent:!0,depthWrite:!1,uniforms:{m:{value:J},k:{value:new me(Math.floor(pr()*2)/2,Math.floor(pr()*2)/2)},a:{value:We},c:{value:new $e(Xe)},uS:{value:g},f:{value:pr()<.5?1:0}},vertexShader:"varying vec2 u;varying vec3 p;varying float d;void main(){u=uv;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);q.xy+=position.xy*vec2(s*length(modelMatrix[1].xyz)/s*1.,s);d=-q.z;p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 p;varying float d;uniform sampler2D m;uniform vec2 k;uniform float a,f;uniform vec3 c,uS;${m}void main(){vec2 q=clamp(u,.01,.99);vec4 x=texture2D(m,q*.5+k);float al=x.a*a*smoothstep(1.,9.,d);if(al<.004)discard;gl_FragColor=vec4(haze(x.rgb*c*1.04,p),al);}`}),ve=new _t(new Sn(1,1),ie);return ve.scale.set(re,re*(Me?1:1.75),re),ve.position.set(D,Z,Te),ve.frustumCulled=!1,ve.u={x:D,y:Z,z:Te,s:re,al:We,rauch:Me},p.add(ve),oe.push(ve),ve};for(let D=0;D<26;D++){let Z=tn(0,6.28),Te=60+Math.pow(pr(),.7)*260,re=tn(40,85),We=Math.cos(Z)*Te,Xe=Math.sin(Z)*Te-20,Me=tn(44,52);for(let ie=0;ie<4;ie++)Re(We+tn(-.6,.6)*re,Me+tn(-.1,.16)*re,Xe+tn(-.4,.4)*re,re*tn(.55,1),tn(.7,1))}for(let D=0;D<54;D++)Re(tn(-38,38),tn(47,57),tn(2,58),tn(9,24),tn(.6,.95));for(let D=0;D<9;D++){let Z=D*.7+.4,Te=Math.cos(Z)*tn(34,58),re=Math.sin(Z)*tn(32,52)-6,We=tn(16,23);for(let Xe=0;Xe<4;Xe++)Re(Te+tn(-4,4),We+tn(-.7,1),re+tn(-3,3),tn(5,11),tn(.45,.8))}let Ge=[];for(let D=0;D<20;D++)Ge.push(Re(21,11,-18,5,.8,D%3?"#6a625f":"#8a7a70",1));let Qe=new Vn;Qe.background=new $e("#7fa6cc");let ne=(D,Z,Te,re,We,Xe,Me)=>{let ie=new _t(new Sn(Te,re),new On({color:new $e(D).multiplyScalar(Z),side:cn}));ie.position.set(We,Xe,Me),ie.lookAt(0,0,0),Qe.add(ie)};ne("#ffe3b0",18,4,4,-6,6.5,-4.4),ne("#e8f2ff",1.7,30,5,0,1.5,-13),ne("#e8f2ff",1.7,30,5,0,1.5,13),ne("#2b6a6a",.7,40,40,0,-9,0),ne("#3b6fb4",1,30,30,0,14,0);let Ie=new Ji(o),ze=Ie.fromScene(Qe,.02).texture,Je=new mi("#ffe6b8",3.4);Je.castShadow=!0,Je.shadow.mapSize.set(1024,1024),Object.assign(Je.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:50}),Je.shadow.bias=-.001,Je.shadow.normalBias=.03,p.environment=ze,p.add(Je,Je.target,new pi("#d4e6ff","#4a7a72",.9));let De=(D,Z)=>new Z(Uint8Array.from(atob(D),Te=>Te.charCodeAt(0)).buffer),it=fr(),Ht=(D,Z)=>{let Te=Ki(),re=Math.sin(D*2.2+Z*1.7);return Te.b=[-.06,re*.1,0],Te.k=[.22+re*.05,Math.sin(D*1.1+Z)*.45,0],Te.al=[2.75,.3,0,.3+re*.06],Te.ar=[2.75,.3,0,.3-re*.06],Te.fl=[.16,.1+re*.03,re*.1,.45],Te.fr=[-.16,.13-re*.03,-re*.1,.55],Te},je=20,Et=D=>{let Z=je*8,Te=26,re=[],We=[],Xe=[],Me=new $e(D),ie=new $e("#f1e6cb"),ve=new $e("#d79a34"),fe=new $e;for(let x=0;x<=Te;x++)for(let P=0;P<=Z;P++){let k=x/Te,V=P/Z*Math.PI*2,z=P/Z*je%1,Q=Math.sin(z*Math.PI),Be=.1+k*1.62,Ee=Math.sin(Be)*(1+.055*Q*k),be=Math.cos(Be)*.8+.05*Q*k*k-(k>.985?.03:0);re.push(Math.cos(V)*Ee,be+(k>.96?-.05*Q*0:0),Math.sin(V)*Ee);let Ke=Math.floor(P/Z*je+1e-6)%je;fe.copy(Ke%2?ie:Me),k>.86&&k<.93&&fe.copy(ve),k<.12&&fe.copy(ve),fe.multiplyScalar(.8+.24*Q),We.push(fe.r,fe.g,fe.b)}for(let x=0;x<Te;x++)for(let P=0;P<Z;P++){let k=x*(Z+1)+P;Xe.push(k,k+1,k+Z+1,k+1,k+Z+2,k+Z+1)}let Ue=new Jt;return Ue.setAttribute("position",new xt(re,3)),Ue.setAttribute("color",new xt(We,3)),Ue.setIndex(Xe),Ue.computeVertexNormals(),Ue},Mt=(D,Z)=>{let[Te,re,We]=od[D.f],Xe=new fn,Me=new fn,ie=Ws(it,D.f),ve=ie.g;ie.m1.envMapIntensity=re?1.25:.9,ve.position.y=-.95,ie.stelle(Ht(0,Z));let fe=new _t(new Kr(.34,24,16),new $n({color:"#6b4526",roughness:.9}));fe.scale.set(1,1.15,.72),fe.position.set(0,-.1,-.4),fe.castShadow=!0,Me.add(ve,fe);let Ue=new fn,x=new _t(Et(Te),new $n({vertexColors:!0,side:cn,roughness:.72,emissive:"#ffffff",emissiveIntensity:0,envMapIntensity:.75}));x.castShadow=!0;let P=[];for(let z=0;z<je;z++){let Q=z/je*Math.PI*2;P.push(Math.cos(Q)*.99,-.115,Math.sin(Q)*.99,0,-1,0)}let k=new Jt;k.setAttribute("position",new xt(P,3));let V=new za(k,new qr({color:"#efe6cf",transparent:!0,opacity:.75}));return Ue.add(x,V),Xe.add(Me,Ue),Xe.K=Me,Xe.S=Ue,Xe.sm=x,Xe.li=V,Xe.fi=ve,Xe.rf=ie,Xe.j=Z,Xe.auf=(z,Q)=>{if(Ue.visible=z>0,z<=0)return;let Be=z<1?At(0,1,z):1,Ee=1+Math.sin(ei(z-.85,0,3)*7)*Math.exp(-ei(z-.85,0,9)*3)*.16,be=en(.1,2.35,Math.pow(Be,1.7))*Ee,Ke=en(1.5,2.1,Be),rt=en(1.2,3.55,At(0,.35,z));x.scale.set(be*(1+.02*Math.sin(Q*5+Z)),Ke*(1+.02*Math.sin(Q*5+Z+2)),be*(1+.02*Math.cos(Q*4+Z))),x.position.y=rt;let St=k.attributes.position;for(let Ye=0;Ye<je;Ye++){let bt=Ye/je*Math.PI*2;St.setXYZ(Ye*2,Math.cos(bt)*be*.995,rt-.115*Ke,Math.sin(bt)*be*.995),St.setXYZ(Ye*2+1,Math.cos(bt)*.1,.42,Math.sin(bt)*.1-.18)}St.needsUpdate=!0},Xe},ae=e.map(Mt);ae.forEach(D=>{D.scale.setScalar(.62),p.add(D)});let Se=new Vn,ge=new dn(2*Math.atan(Math.tan(.4)*es/Qi)*180/Math.PI,Qi/es,.1,60);ge.position.set(-.55,8.4,7.5),ge.lookAt(-.55,.1,-.12),Se.environment=Xy(Ie);let Oe=new mi("#ffe2ac",3.1);Oe.position.set(-5.2,8.6,-4.2),Oe.castShadow=!0,Oe.shadow.mapSize.set(2048,2048),Object.assign(Oe.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:30}),Oe.shadow.radius=5,Oe.shadow.bias=-8e-4,Oe.shadow.normalBias=.02;let Ce=new pi("#bfe0cf","#3a2a18",.7);Se.add(Oe,Ce);let pt=new _t(new Sn(40,40).rotateX(-Math.PI/2),new _s({opacity:.5}));pt.receiveShadow=!0,Se.add(pt);let tt=t.map((D,Z)=>{let Te=window.ORTE[D.o].tiles[D.t],re=Ss[_n(D.o)];return{...D,st:re[3],l:re,tx:f(d[Z]),z:new N(Te[0],Te[2],-Te[1])}}),gt=t.map(D=>D.sp.map((Z,Te)=>{let re=Mt(e[Z],Z),We=qy(D.sp.length,Te);return re.scale.setScalar(We[2]),re.ox=We[0],re.oz=We[1],re.gs=We[2]/.86,re.p=Z,re.visible=!1,Se.add(re),re})),Rt=[];for(let D=0;D<34;D++){let Z=new ms(new Hi({map:(()=>{let Te=f(u);return Te.repeat.set(.5,.5),Te.offset.set(D%2/2,(D>>1&1)/2),Te})(),transparent:!0,depthWrite:!1,opacity:0}));Z.w=D/34*6.283+tn(-.1,.1),Z.v=tn(.8,1.9),Z.g=tn(.5,1.1),Se.add(Z),Rt.push(Z)}let Ct=s(".cfx").getContext("webgl",{alpha:!1,preserveDrawingBuffer:!!i.test}),U=()=>{};if(Ct){let D=Ct,Z=D.createProgram();[[35633,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],[35632,window.FXS]].forEach(([Me,ie])=>{let ve=D.createShader(Me);D.shaderSource(ve,ie),D.compileShader(ve),D.attachShader(Z,ve)}),D.linkProgram(Z),D.useProgram(Z),D.bindBuffer(34962,D.createBuffer()),D.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);let Te=D.getAttribLocation(Z,"a");D.enableVertexAttribArray(Te),D.vertexAttribPointer(Te,2,5126,!1,0,0);let re=D.getUniformLocation(Z,"f"),We=D.getUniformLocation(Z,"t"),Xe=D.getUniformLocation(Z,"w");U=(Me,ie)=>{D.uniform1f(Xe,cd[_n(ie)]||0);let ve=[...window.ORTE[ie].fire];for(;ve.length<3;)ve.push([-9,-9]);D.uniform2fv(re,ve.slice(0,3).flatMap(fe=>[fe[0]*1180,fe[1]*820])),D.uniform1f(We,Me+20),D.drawArrays(4,0,3)}}let Zt=new N,Tt=(D,Z,Te,re,We,Xe=.5)=>{let Me=tt[D],ie=Te-re,ve=gt[D].find(Q=>Q.p==0),fe=Me.z.clone();ve&&Te>40&&(fe.x+=ve.ox,fe.z+=ve.oz),gt.forEach((Q,Be)=>Q.forEach(Ee=>Ee.visible=Be==D)),pt.position.y=Me.z.y,Oe.color.set(Me.l[0]),Oe.intensity=Me.l[1],Ce.intensity=Me.l[2];let Ue=ie>0?Math.exp(-ie*8)*10:0;ge.clearViewOffset(),ge.updateMatrixWorld(),Zt.copy(fe).add(new N(0,.8,0)).project(ge);let x=Qi/We,P=es/We,k=ei((Zt.x+1)/2*Qi-x*.5,0,Qi-x)+Math.sin(Z*71)*Ue*(We>1.02?1:0),V=ei((1-Zt.y)/2*es-P*Xe,0,es-P)+Math.cos(Z*83)*Ue*(We>1.02?1:0);ge.setViewOffset(Qi,es,k,V,x,P),Me.tx.repeat.set(1/We,1/We),Me.tx.offset.set(k/Qi,1-V/es-1/We),Se.background=Me.tx;let z=s(".cfx");z.style.transformOrigin="0 0",z.style.transform=`scale(${We}) translate(${-k}px,${-V}px)`,gt[D].forEach((Q,Be)=>{let Ee=re+Be*.22,be=Te-Ee,Ke=gt[D].length,rt=ei(Te/Ee),St=1-rt,Ye=Ke>1?1+St*5:1,bt=Ke>1?Math.sign(Q.ox)||1:D%2?-1:1;Q.position.set(Me.z.x+Q.ox*Ye+Math.sin(Z*2.4+Q.p)*.4*St+(Ke>1?0:bt*St),Me.z.y+.95*Q.scale.x+(be>0?0:(1-Math.pow(rt,.95))*5),Me.z.z+Q.oz*Ye-.5*St),Q.K.rotation.y=.62*At(0,1,rt),Q.rotation.z=be>0?0:Math.sin(Z*2.4+Q.p)*.1*St;let jt=be>0&&be<.26?1-.12*Math.sin(be/.26*Math.PI):1;Q.K.scale.set(1/Math.sqrt(jt),jt,1/Math.sqrt(jt)),Q.K.position.y=-(1-jt)*.95,Q.auf(2,Z);{let Ut=Te>40,Bt=Ut&&Q.p==0?sm(ue-.1,ue+.2,Z)*(1-sm(xe+.4,xe+1,Z)):0,an;be<=0?an=Qt(Ht(Z,Q.p),Ms(.735)[0],At(.8,1,rt)):be<.62?an=Ms(Math.min(1,.74+be*.42))[0]:an=Qn(Z,Q.p);let Ze=0;if(Bt>0){let[Fn,Gt]=ji(Math.max(0,Z-ue+.1));an=Qt(an,Fn,Bt),Ze=Gt*Bt}Q.rf.stelle(an),Q.fi.position.y=-.95+Ze}if(be>0){let Ut=At(0,1.1,be),Bt=Ke>1?bt:D%2?1:-1;Q.sm.scale.y*=en(1,.16,At(0,.6,be)),Q.sm.scale.x*=1+.25*Ut,Q.S.position.set(Bt*Ut*Ut*9.5/Q.gs,-Ut*2+Math.sin(ei(be/.5)*Math.PI)*.2,-Ut*3.2),Q.S.rotation.z=-Bt*Ut*.75,Q.li.material.opacity=.75*(1-At(0,.22,be)),Q.S.visible=be<1.3}else Q.S.position.set(0,0,0),Q.S.rotation.set(0,0,0),Q.li.material.opacity=.75}),Rt.forEach(Q=>{let Be=ie>0?1-Math.exp(-ie*3.4):0;Q.material.color.set(Me.st),Q.position.set(Me.z.x+Math.cos(Q.w)*(.45+Be*Q.v),Me.z.y+.06+Be*.32*Q.g,Me.z.z+Math.sin(Q.w)*(.45+Be*Q.v)*.9),Q.scale.setScalar(.35+Be*1.15*Q.g),Q.material.opacity=ie>0?.8*Math.exp(-ie*1.9):0,Q.visible=ie>0&&ie<2.6}),U(Z,Me.o),o.toneMappingExposure=1.05,o.render(Se,ge)},Ot=t.map(D=>{let[Z,Te]=oa(D.o),re=Z*50,We=Te*50;return[re,Math.max(.3,O(re,We)),We]}),_e=[];t.forEach((D,Z)=>D.sp.forEach((Te,re)=>_e.push({p:Te,k:Z,m:re,n:D.sp.length})));let $t=_e.map(({p:D,k:Z,m:Te,n:re})=>{let We=e[D],Xe=new $e(od[We.f][0]),Me=new fn,ie=new bn({transparent:!0,depthWrite:!1,blending:Xi,side:cn,uniforms:{c:{value:Xe},a:{value:0}},vertexShader:"varying vec2 u;varying vec3 n,e;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);e=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying vec3 n,e;uniform vec3 c;uniform float a;void main(){float k=pow(abs(dot(n,e)),1.6);gl_FragColor=vec4(c*(.9+.5*k),a*k*pow(1.-u.y,1.2)*1.1);}"}),ve=new _t(new Ei(1.15,1,26,40,1,!0).translate(0,13,0),ie),fe=new _t(new Ei(.34,.34,26,24,1,!0).translate(0,13,0),ie.clone());fe.material.uniforms.c.value=new $e("#fff6dc");let Ue=new _t(new to(.86,1,64).rotateX(-Math.PI/2),new On({color:Xe.clone().multiplyScalar(1.3),transparent:!0,blending:Xi,depthWrite:!1,depthTest:!1}));Me.add(ve,fe,Ue);{let x=Te/re*6.283+.5,P=re>1?2.1:0,k=Ot[Z];Me.position.set(k[0]+Math.cos(x)*P,k[1],k[2]+Math.sin(x)*P)}return Me.k=Z,Me.mi=Te,Me.renderOrder=900,[ve,fe,Ue].forEach(x=>x.renderOrder=900),Me.visible=!1,p.add(Me),{g:Me,s:ve,k:fe,ri:Ue}}),st=Math.max(1,O(E.x,E.z)),qe=new N(E.x,st,E.z),R=Ot.map((D,Z)=>{let Te=[],We=E.x-D[0],Xe=E.z-D[2],Me=Math.hypot(We,Xe),ie=Z%2?1:-1;for(let x=0;x<=60;x++){let P=x/60,k=(Math.sin(P*Math.PI)*.13+Math.sin(P*Math.PI*3)*.035)*Me*ie,V=D[0]+We*P-Xe/Me*k,z=D[2]+Xe*P+We/Me*k;Te.push(new N(V,Math.max(.2,O(V,z)),z))}for(let x=0;x<3;x++)for(let P=1;P<60;P++)Te[P].y=Math.max(Te[P].y,(Te[P-1].y+Te[P+1].y)/2);Te.forEach(x=>x.y+=.55);let ve=new $e(od[e[t[Z].sp[0]].f][0]).lerp(new $e("#ffffff"),.15),fe=new bn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Xi,uniforms:{c:{value:ve},h:{value:0},a:{value:0},t:le},vertexShader:"varying vec2 u;varying vec3 n,e;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);e=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying vec3 n,e;uniform vec3 c;uniform float h,a,t;void main(){if(u.x>h)discard;float k=pow(abs(dot(n,e)),2.);float d=h-u.x,s=.85+.35*sin(u.x*46.-t*9.);vec3 q=mix(c,vec3(1.,.74,.30),smoothstep(.55,1.,u.x));gl_FragColor=vec4(q*(s+1.6*exp(-d*26.))+vec3(1.)*exp(-d*60.)*.8,a*min(1.,k*1.7));}"}),Ue=new _t(new no(new Yr(Te),110,.4,10,!1),fe);return Ue.renderOrder=905,Ue.visible=!1,p.add(Ue),Ue}),S=(D,Z)=>new bn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Xi,side:cn,uniforms:{a:{value:0},t:le},vertexShader:"varying vec2 u;varying vec3 n,e;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);e=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 u;varying vec3 n,e;uniform float a,t;void main(){float k=pow(abs(dot(n,e)),${D.toFixed(1)});float s=.75+.25*sin(u.x*37.7+t*1.3)*sin(u.x*62.8-t*.9);gl_FragColor=vec4(mix(vec3(1.,.62,.16),vec3(1.,.93,.72),k),a*k*s*pow(1.-u.y,1.35)*${Z.toFixed(2)});}`}),X=[new _t(new Ei(3.4,1,34,48,1,!0).translate(0,17,0),S(1.6,.5)),new _t(new Ei(.9,.55,38,32,1,!0).translate(0,19,0),S(1.2,.95))];X.forEach(D=>{D.position.copy(qe),D.renderOrder=910,D.visible=!1,p.add(D)});let he=document.createElement("canvas");he.width=he.height=256;{let D=he.getContext("2d"),Z=D.createRadialGradient(128,128,0,128,128,128);Z.addColorStop(0,"rgba(255,240,200,1)"),Z.addColorStop(.12,"rgba(255,205,110,.75)"),Z.addColorStop(.4,"rgba(255,150,40,.20)"),Z.addColorStop(1,"rgba(255,120,20,0)"),D.fillStyle=Z,D.fillRect(0,0,256,256)}let K=new ms(new Hi({map:new Wi(he),transparent:!0,depthWrite:!1,depthTest:!1,blending:Xi,opacity:0}));K.position.copy(qe).add(new N(0,.4,0)),K.renderOrder=912,p.add(K);let Ae=[];for(let D=0;D<46;D++){let Z=new ms(new Hi({map:K.material.map,transparent:!0,depthWrite:!1,depthTest:!1,blending:Xi,opacity:0}));Z.w=pr()*6.283,Z.q=tn(1.2,6.5),Z.v=tn(.25,.55),Z.o=pr(),Z.renderOrder=911,p.add(Z),Ae.push(Z)}let pe=e.map((D,Z)=>6.5+[0,.3,.65][Z%3]+Math.floor(Z/3)*.12),j=1.2,te=2.4,ye=17.5,Pe=ye+te*a,I=Pe+2.1,q=Pe+4.1,ce=q+3.6,ue=ce+1.4,xe=ce+3.2,Fe=xe+1.5,at=[[[0,-1.3,92,47],[1.4,-1,76,46],[3.2,-.9,60,45],[4.6,-.7,47,44],[6.5,-.5,33.5,42.5]],[[0,1.5,94,45.5],[1.4,1.5,77.5,44.6],[3.2,1.4,61.2,43.6],[4.6,1.6,48.2,42.6],[6.5,2.1,35.4,41.2]],[[0,.2,97,48],[1.4,.35,79,47],[3.2,.5,60.4,46.2],[4.6,.6,46.2,45],[6.5,.9,33.4,43.7]]],de=[[0,0,0],[-3,2,-1.5],[3,-1.2,-2],[.2,4.2,-3.4]],mt=[3,49,58],Ve=e.length,Le=e.map((D,Z)=>{let Te=t.findIndex(Me=>Me.sp.includes(Z)),re=Ot[Te],We=t[Te].sp.length,Xe=t[Te].sp.indexOf(Z);return[re[0]+(We>1?(Xe-(We-1)/2)*7:0),re[1],re[2]]}),L=e.map((D,Z)=>Z).sort((D,Z)=>Le[D][0]-Le[Z][0]||D-Z),H=[];{let D=[0,0,0];L.forEach((Z,Te)=>{let re=Ve<3?[0,1][Te]:[0,2,1][Math.min(2,Math.floor(Te*3/Ve))];H[Z]=[re,D[re]++]})}let se=e.map((D,Z)=>{let Te=de[H[Z][1]%4],re=at[H[Z][0]].map(Me=>[Me[0],Me[1]+Te[0]*Math.min(1,.55+Me[0]*.12),Me[2]+Te[1],Me[3]+Te[2]]),We=re[4],Xe=mt.map((Me,ie)=>en(Me,Le[Z][ie],.46));return bo([...re,...[[7.7,.07,.06],[10.23,.32,.27],[13.43,.66,.61],[16.1,.89,.87],[17.7,1,1]].map(([Me,ie,ve])=>[Me,en(We[1],Xe[0],ie),en(We[2],Xe[1],ve),en(We[3],Xe[2],ve)])])}),Ne=bo([[0,0,80,56],[1.1,0,77.5,53.5],[2.4,.2,68,51.3],[3.4,.4,60.3,51],[4.6,.7,50.6,50.4],[5.6,.8,45.4,50],[6.6,1,39.2,49.4],[7.7,1.2,37,51],[10.37,1.9,40.4,53.4],[13.43,2.5,44.6,55.8],[16.1,2.9,47.9,57.5],[17.7,...mt]]),He=bo([[0,0,87,30],[1.1,0,80,44],[2.4,.2,66.2,45],[3.4,.3,56.2,44],[4.6,.3,35,33],[5.6,.4,22,22],[6.6,.6,23,25],[7.7,1.1,24.5,30],[10.37,1.9,15.5,18.5],[13.43,2.5,7,8],[16.1,2.9,1.6,1.8],[17.7,3,0,0]]),ot=Ot[a-1],Pt=bo([[Pe,3,50,54],[I,2.8,47,52],[q,1.8,37,48.5],[q+2.5,1.2,29,45],[q+3.05,en(1.2,ot[0],.72),en(29,ot[1]+17,.6),en(45,ot[2]+15,.7)],[ce+.1,ot[0],ot[1]+5.4,ot[2]+3.5]]),lt=bo([[Pe,3,0,-1.5],[I,2.8,0,-.5],[q,1.4,1.5,8.5],[q+2.5,1,4.5,14.5],[q+3.05,en(1,ot[0],.9),1,en(14.5,ot[2],.85)],[ce+.1,ot[0],ot[1],ot[2]]]),ct=new N,nt=D=>s(D).style,kt=[...t.map((D,Z)=>[ye+Z*te,.1]),[Pe,.16],[ce,.24]],Lt=D=>{let Z=At(3.55,4,D)*(1-At(4.05,4.55,D))*.93;kt.forEach(([ie,ve])=>{Z=Math.max(Z,At(ie-ve,ie,D)*(1-At(ie,ie+ve*2,D)))}),nt(".blitz").opacity=Z,nt(".schw").opacity=1-At(0,.5,D),nt(".ftitel").opacity=At(4.75,5.3,D)*(1-At(6,6.45,D)),nt(".ftitel").transform=`scale(${en(.96,1.04,At(4.7,6.5,D))})`,nt(".wer").opacity=At(ue-.06,ue+.1,D)*(1-At(xe,xe+.45,D)),nt(".wer").transform=`scale(${en(1.35,1,1-Math.pow(1-At(ue-.06,ue+.28,D),3))})`,nt(".beg").opacity=At(ue+.55,ue+.9,D),nt(".frahmen").opacity=At(xe,xe+.2,D),nt(".frahmen").transform=`scale(${en(1.45,1,1-Math.pow(1-At(xe,xe+.7,D),2))})`,D>=Pe&&D<ce||(nt(".ziel").opacity=0);let Te=D>=ye&&D<Pe||D>=ce;if(nt(".cfx").opacity=Te?1:0,D>=ce)return Tt(a-1,D,50,1,en(en(1.35,2,At(ce-.4,ue+.1,D))+.05*At(ue,xe,D),1,At(xe-.05,xe+.85,D)),en(.44,.5,At(xe,xe+.8,D)));if(D>=ye&&D<Pe){let ie=Math.min(a-1,Math.floor((D-ye)/te)),ve=D-ye-ie*te;return Tt(ie,D,ve,j,(t[ie].sp.length>1?1.25:1.34)+.05*ve)}le.value=D+4;let re=D>=Pe,We=re?Pt(D):Ne(D),Xe=re?lt(D):He(D),Me=re?0:At(.8,1.6,D)*(1-At(6.5,7.1,D));y.position.set(We[0]+Math.sin(D*31)*.018*Me,We[1]+Math.sin(D*37+1)*.022*Me,We[2]),ct.set(Xe[0],Xe[1],Xe[2]),y.up.set(re?0:Math.sin(D*1.1)*.05,1,0),y.lookAt(ct),y.fov=en(48,58,re?At(q+2.5,ce-.1,D):At(1,3,D)*(1-At(6.4,7.6,D))),y.updateProjectionMatrix(),y.updateMatrixWorld(),$t.forEach((ie,ve)=>{let fe=D-(Pe+.35+ie.g.k*(a>3?.45:.6)+ie.g.mi*.07),Ue=re?At(0,.35,fe):0;ie.g.visible=Ue>0,ie.s.material.uniforms.a.value=Ue*(1.35+.12*Math.sin(D*5+ve)),ie.k.material.uniforms.a.value=Ue*.6,ie.s.scale.set(1,Ue,1),ie.k.scale.set(1,Ue,1);let x=ei(fe/.9);ie.ri.scale.setScalar(1+5*(1-Math.pow(1-x,3))),ie.ri.material.opacity=(1-x)*.75});{let ie=re?At(I,I+1.1,D)*.86:0,ve=re?At(q,q+.35,D)*(1+.35*Math.exp(-Math.max(0,D-q)*2.2)):0;v.value=ie,T.value=ve*.72+(re?At(I+.6,q,D)*.1:0),M.value=re&&D>q?(D-q)*26:-9,R.forEach((fe,Ue)=>{let x=re?At(I+.15+Ue*.12,q+.02,D):0;fe.visible=x>0,fe.material.uniforms.h.value=x*1.001,fe.material.uniforms.a.value=.95}),X.forEach((fe,Ue)=>{let x=re?At(q-.02,q+.45+Ue*.1,D):0;fe.visible=x>0,fe.scale.set(1,x,1),fe.rotation.y=D*.15*(Ue?1:-1),fe.material.uniforms.a.value=x*(1+.6*Math.exp(-Math.max(0,D-q)*3))}),K.material.opacity=Math.min(1,ve*.55+(re?At(I+.8,q,D)*.25:0)),K.scale.setScalar(5+9*ve+Math.sin(D*2.1)*.5),Ae.forEach(fe=>{let Ue=((D-q)*fe.v+fe.o)%1,x=re&&D>q+.1?At(q+.1,q+.9,D):0;fe.visible=x>0&&Ue>0;let P=fe.w+D*.35;fe.position.set(qe.x+Math.cos(P)*fe.q*(1-Ue*.45),1.5+Ue*13,qe.z+Math.sin(P)*fe.q*(1-Ue*.45)),fe.scale.setScalar(.55),fe.material.opacity=x*Math.sin(Ue*Math.PI)*.9})}nt(".ziel").opacity=At(q+.45,q+1.1,D)*(1-At(q+2.25,q+2.7,D)),nt(".ziel").transform=`scale(${en(.95,1.03,At(q+.4,q+2.7,D))})`,ae.forEach((ie,ve)=>{if(ie.visible=!re,re)return;let fe=se[ve](D),Ue=se[ve](D+.12),x=(D-pe[ve])/.75,P=1-At(0,.55,x),k=Ue[0]-fe[0],V=Ue[2]-fe[2];ie.position.set(fe[0],fe[1]+Math.sin(ei(D-pe[ve],0,.9)/.9*Math.PI)*.8,fe[2]),ie.auf(x,D);let z=Math.sin(D*2.1+ve*2)*.13;ie.rotation.set(en(ei(V*.1,-.3,.3)+z*.4,0,P),0,en(ei(-k*.22,-.35,.35)+z,0,P)),ie.rf.stelle(Qt(Ht(D,ve),ra(D*.8+ve),P)),ie.K.rotation.set(en(0,.95+Math.sin(D*1.7+ve)*.28+(ve%3==2?D*2.6*(1-At(2.6,3.3,D)):0),P),en(Math.sin(D*.8+ve)*.35,(ve%3-1)*-.25+Math.sin(D*1.3+ve*2)*.5,P),en(0,Math.sin(D*2.2+ve*1.3)*.4,P))}),Je.position.copy(ae[0].position).addScaledVector(g,20),Je.target.position.copy(ae[0].position),oe.forEach(ie=>{let ve=ie.u;if(!ve.rauch){ie.position.x=ve.x+D*.35;{let fe=Math.hypot(ve.x-2,ve.z-20)<=58,Ue=fe?re?0:1-At(6.7,7.6,D):1;ie.visible=Ue>0,ie.material.uniforms.a.value=ve.al*Ue}}}),Ge.forEach((ie,ve)=>{let fe=((D+6)*.085+ve/20)%1;ie.position.set(21.2+fe*fe*17+Math.sin(ve*3+fe*4)*.7,9.6+fe*15,-18.2+fe*4+Math.cos(ve*5+fe*3)*.7),ie.scale.setScalar(2.6+fe*15),ie.material.uniforms.a.value=.85*Math.sin(Math.pow(fe,.55)*Math.PI)}),[...oe].sort((ie,ve)=>ve.position.distanceToSquared(y.position)-ie.position.distanceToSquared(y.position)).forEach((ie,ve)=>ie.renderOrder=ve+1),o.toneMappingExposure=1,o.render(p,y)};for(let D of[2,5.2,9,ye+.5,ye+1.5,Pe+1.4,q+.6,ue+.2])Lt(D),await new Promise(Z=>setTimeout(Z,0));return Lt(0),{dauer:Fe,LU:Pe,DU:I,IG:q,NAH:ce,NAME:ue,RA:xe,bild:Lt,ren:o,klein(D=.72){o.setPixelRatio(D),o.setSize(Qi,es,!1)},weg(){o.dispose(),o.forceContextLoss(),Ct&&Ct.getExtension("WEBGL_lose_context")?.loseContext(),n.innerHTML=""}}}var rh=n=>n?n<=90?Math.max(44,Math.round(n/90*100)):n<=150?Math.round(100+(n-90)*.5):Math.min(170,Math.round(130+(n-150)*2/3)):170;function am(n,e,t,i,s=Math.random){let r=Math.max(3,Math.round((rh(i)+2)/7)),a=n.map(p=>({o:p,r:_n(p),p:oa(p),u:-99})),o=ts.ruine,l=(p,y)=>Math.hypot(p[0]-y[0],p[1]-y[1]),c=[],h=[],u=null;for(let p=0;p<r;p++){let y=p==0?t:p%4==3?1:2,g=r-p,m=[];for(let v=0;v<y;v++){let T=a.filter(M=>!m.includes(M)&&p-M.u>7&&(p||!m.some(E=>E.r==M.r))).map(M=>{let E=s()*.3;if(p==0)E+=-l(M.p,o)*.55+s()*.35;else{E+=l(M.p,u)*.75;let A=l(M.p,o);E+=Math.abs(A-.16-.75*g/r)*.35,M.u>-99&&(E+=.9),m.some(w=>w.r==M.r)&&(E+=.5),h[p-1].map(w=>c[w]).some(w=>_n(w.o)==M.r)&&(E+=.3)}return[E,M]}).sort((M,E)=>M[0]-E[0]);m.push(T[0][1])}u=[0,1].map(v=>m.reduce((T,M)=>T+M.p[v],0)/y),h.push(m.map(v=>(v.u=p,c.push({o:v.o,s:p,g:s()<.5?0:1}),c.length-1)))}let d=[],f=()=>{let p;do p=e[Math.floor(s()*e.length)];while(d.includes(p)&&e.length>12);return d.push(p),d.length>10&&d.shift(),p};return h.forEach((p,y)=>p.forEach(g=>{let m=c[g],v=h[y+1];m.k=[f(),f()],v?v.length==1?m.z=[v[0],v[0]]:m.z=s()<.5?[v[0],v[1]]:[v[1],v[0]]:m.z=[-1,-1]})),{N:c,S:r,start:h[0]}}var ud=(n,e)=>{let t=n.netz.N[e.kn],i=e.t<7?e.t:e.t-3;return(n.netz.S-t.s)*7-i};var xn=1180,pn=820,Kt=wn,ah=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),om={kugel:[["Vor einem gro\xDFen Stein","ist jeder, der allein steht, klein.","Doch h\xF6rt er Schritte neben sich,","dann l\xE4uft er los und f\xFCrchtet nichts."],["Ich stand allein, da bebte schon der Stein,","und niemand rief: Lauf! Ich bin da.","Nun rollt er los, und wir sind viele.","Wer stolpert, den zieht einer mit."]],bruecke:[["Ein Brett allein ist nur ein Brett,","und unter ihm ist nichts.","Doch Brett an Brett und Hand in Hand","wird aus dem Abgrund ein Weg."],["Ich kam allein an diese Schlucht.","Das Seil war d\xFCnn, der Wind war laut.","Nun halten viele H\xE4nde fest,","und keiner l\xE4sst den anderen los."]],waechter:[["Im Dunkeln z\xE4hlt man seine Schritte","und h\xF6rt dabei nur sich.","Dann geht ein zweites Feuer an,","und jemand sagt: Ich sehe dich."],["Mein Licht war klein, die Nacht war gro\xDF.","Ich hielt die Fackel ganz allein.","Nun kommt ihr, jeder bringt sein Licht,","und auf einmal ist es hell."]],waage:[["Was wiegt ein Sack voll Edelsteine,","wenn keiner da ist, der ihn sieht?","Was wirklich z\xE4hlt, passt in kein S\xE4ckchen.","Es sitzt mit euch an diesem Tisch."],["Ich legte Gold auf diese Waage,","so viel ich hatte. Sie blieb stehn.","Dann habt ihr euch dazugesetzt.","Da sank sie bis zum Grund."]]},Yy={kugel:"fin",bruecke:"finb",waechter:"finw",waage:"fing"};async function lm(n,e){let t=document.createElement("div");t.id="szene",t.innerHTML='<canvas></canvas><div class="namen"></div><div class="blitz"></div>',n.append(t);let i=t.querySelector("canvas"),s=t.querySelector(".namen"),r=t.querySelector(".blitz"),a=new Vs({canvas:i,antialias:!0,preserveDrawingBuffer:!!e.test});a.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),a.setSize(xn,pn,!1),a.toneMapping=xs,a.toneMappingExposure=1.05,a.shadowMap.enabled=!0,a.shadowMap.type=Ri,a.autoClear=!1,a.localClippingEnabled=!0;let o=new Ji(a),l=(()=>{let L=new Vn;L.background=new $e("#0f1a12");let H=(se,Ne,He,ot,Pt,lt,ct)=>{let nt=new _t(new Sn(He,ot),new On({color:new $e(se).multiplyScalar(Ne),side:cn}));nt.position.set(Pt,lt,ct),nt.lookAt(0,0,0),L.add(nt)};return H("#ffe1a6",14,4,4,-5,8,-4),H("#8fd0a0",1.6,9,5,0,4,9),H("#5f8f5a",1.3,8,8,9,3,0),H("#3f6b46",1.4,9,9,-9,2,2),H("#ff8a3a",3,2,2,6,1,5),H("#4a3a26",.8,20,20,0,-6,0),o.fromScene(L,.03).texture})(),c=e.wer.length,h=e.wer.map((L,H)=>H).filter(L=>L!=e.e),u=Yy[e.art],[d,f,...p]=await Promise.all([u+".jpg","wolke.png",...h.map(L=>e.orte[L].o+".jpg")].map(aa)),y=fr(),g=(L,H=1)=>{let se=new Rn(L);return H&&(se.colorSpace=yn),se.needsUpdate=!0,se},m=(L,H,se)=>{let Ne=document.createElement("canvas");Ne.width=L,Ne.height=H,se(Ne.getContext("2d"));let He=new Wi(Ne);return He.colorSpace=yn,He.anisotropy=4,He},v=77,T=()=>(v=v*16807%2147483647)/2147483647,M=(L,H)=>L+T()*(H-L),E=m(512,512,L=>{L.fillStyle="#a59b92",L.fillRect(0,0,512,512);for(let H=0;H<7e3;H++){let se=60+T()*125;L.fillStyle=`rgba(${se},${se*.96},${se*.92},.17)`,L.beginPath(),L.arc(T()*512,T()*512,1+T()*10,0,7),L.fill()}for(let H=0;H<260;H++){let se=20+T()*30;L.fillStyle=`rgba(${se},${se*.85},${se*.65},.20)`,L.beginPath(),L.ellipse(T()*512,T()*512,3+T()*16,1+T()*3,T()*3,0,7),L.fill()}});E.wrapS=E.wrapT=Ls;let A=L=>{let H=Ws(y,e.wer[L].f),se=e.sack();return se.setze(e.wer[L].g),H.r.add(se),H.sa=se,H.g.visible=!1,H},_=(L,H,se,Ne,He,ot,Pt,lt=1)=>{L.g.visible=!0,L.stelle(H),L.g.position.set(se,Ne,He),L.g.rotation.y=ot,L.g.scale.setScalar(Pt),L.sa.position.x=-L.sa.bx*lt},w=(L,H)=>{let se=[];for(let Ne=0;Ne<H;Ne++){let He=g(f);He.repeat.set(.5,.5),He.offset.set(Ne%2/2,(Ne>>1&1)/2);let ot=new ms(new Hi({map:He,transparent:!0,depthWrite:!1,opacity:0}));ot.u={w:T()*6.283,v:M(.6,1.5),h:M(.2,1),g:M(.6,1.2),d:M(0,.25)},L.add(ot),se.push(ot)}return se},F=(()=>{let L=new sr(1,1),H=L.attributes.position,se=new N;for(let Ne=0;Ne<H.count;Ne++){se.fromBufferAttribute(H,Ne);let He=1+.28*Math.sin(se.x*5.1+se.y*3.3)+.2*Math.sin(se.z*6.7-se.y*4.1);H.setXYZ(Ne,se.x*He*1.2,se.y*He*.8,se.z*He)}return L.computeVertexNormals(),L})(),C=new Vn,O=new dn(2*Math.atan(Math.tan(.4)*pn/xn)*180/Math.PI,xn/pn,.1,60);O.position.set(-.55,8.4,7.5),O.lookAt(-.55,.1,-.12),O.updateMatrixWorld(),C.environment=l;let G=new mi("#ffe2ac",3),B=new pi("#ece2d6","#3a2a20",.7);G.position.set(-5.2,8.6,-4.2),G.castShadow=!0,G.shadow.mapSize.set(1024,1024),Object.assign(G.shadow.camera,{left:-3.5,right:3.5,top:5,bottom:-3.5,near:.5,far:26}),G.shadow.normalBias=.02,G.shadow.bias=-.001,C.add(G,G.target,B);let W=new zt().multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$=h.length,ee=[0,1,2,3,2,3,3,4,4,3,5][$]||4,Y=Math.ceil($/ee)||1,le=$>4,J=h.map((L,H)=>{let se=window.ORTE[e.orte[L].o].tiles[Math.min(e.orte[L].t,window.ORTE[e.orte[L].o].tiles.length-1)],Ne=new N(se[0],se[2],-se[1]),He=new fn,ot=new fn,Pt=g(p[H]);Pt.generateMipmaps=!1,Pt.minFilter=Un,He.add(ot),C.add(He);let lt=28,ct=[...Array(lt)].map((re,We)=>{let Xe=We/lt*6.283+.785,Me=Math.max(Math.abs(Math.cos(Xe)),Math.abs(Math.sin(Xe)));return[Math.cos(Xe)*(.7/Math.pow(Me,.8)+M(-.05,.06)),Math.sin(Xe)*(.7/Math.pow(Me,.8)+M(-.05,.06))]});{let re=[0,0,0],We=[];ct.forEach(([fe,Ue])=>re.push(fe,0,Ue));for(let fe=0;fe<lt;fe++)We.push(0,1+(fe+1)%lt,1+fe);let Xe=[],Me=new Yt;for(let fe=0;fe<=lt;fe++)Me.set(re[fe*3]+Ne.x,Ne.y,re[fe*3+2]+Ne.z,1).applyMatrix4(W),Xe.push(Me.x,Me.y,Me.w);let ie=new Jt;ie.setAttribute("position",new xt(re,3)),ie.setAttribute("pj",new xt(Xe,3)),ie.setIndex(We);let ve=Pt;ot.add(new _t(ie,new bn({side:cn,uniforms:{m:{value:ve},l:{value:1}},vertexShader:"attribute vec3 pj;varying vec3 q;void main(){q=pj;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 q;uniform sampler2D m;uniform float l;void main(){vec3 c=texture2D(m,q.xy/q.z*.5+.5).rgb*l;c=mix(c*12.92,1.055*pow(max(c,vec3(.0031)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}"})))}{let re=[],We=[],Xe=[],Me=[];for(let Ue=0;Ue<=22;Ue++)for(let x=0;x<=lt;x++){let[P,k]=ct[x%lt],V=Ue?1+.05*Math.sin(x*1.9+Ue*2.1)+.05*Math.sin(x*.7-Ue*1.3)-(Ue%5==0?.07:0):1,z=Ue?.92-.42*Kt(4,22,Ue):1,Q=/fall|sumpf|stadt/.test(e.orte[L].o)?Kt(3,0,Ue)*.55:0;re.push(P*V,-Ue*.34,k*V),We.push(x/lt*3,Ue*.17),Xe.push(z*(1-Q*.45),z*(1-Q*.1),z*(1-Q*.55))}for(let Ue=0;Ue<22;Ue++)for(let x=0;x<lt;x++){let P=Ue*(lt+1)+x;Me.push(P,P+1,P+lt+1,P+1,P+lt+2,P+lt+1)}let ve=new Jt;ve.setAttribute("position",new xt(re,3)),ve.setAttribute("uv",new xt(We,2)),ve.setAttribute("color",new xt(Xe,3)),ve.setIndex(Me),ve.computeVertexNormals();let fe=new _t(ve,new $n({map:E,bumpMap:E,bumpScale:2.2,vertexColors:!0,roughness:.95,envMapIntensity:.12,emissiveMap:E,emissive:new $e(Ss[_n(e.orte[L].o)][3]).multiplyScalar(.2),side:cn,color:new $e(Ss[_n(e.orte[L].o)][3]).multiply(new $e("#ffe6e0")),clippingPlanes:[new ri(new N(0,1,0),-(Ne.y-.1))]}));fe.castShadow=fe.receiveShadow=!0,ot.add(fe)}let nt=A(L);He.add(nt.g);let kt=new nr(F,new $n({map:E,roughness:1,envMapIntensity:.2,color:new $e(Ss[_n(e.orte[L].o)][3]).multiply(new $e("#ffe6e0"))}),26);kt.castShadow=!0,kt.frustumCulled=!1,kt.u=[...Array(26)].map(()=>({w:T()*6.283,v:M(1,3.4),h:M(4,9),s:M(.03,.12),q:M(-9,9),d:M(0,.12)})),He.add(kt);let Lt=new _t(new Sn(14,14).rotateX(-Math.PI/2),new _s({opacity:.45}));Lt.receiveShadow=!0,Lt.position.copy(Ne),Lt.position.y-=.05,He.add(Lt),ot.position.copy(Ne);let D=xn/ee,Z=pn/Y,Te=$%ee&&Math.floor(H/ee)==Y-1?(ee-$%ee)*D/2:0;{let re=new Yt(Ne.x,Ne.y+.5,Ne.z,1).applyMatrix4(W);Ne.pr=new N(re.x/re.w,re.y/re.w,0)}return{i:L,P:Ne,pr:Ne.pr,G:He,K:ot,bt:Pt,f:nt,ro:kt,rau:w(He,le?16:30),ob:Ss[_n(e.orte[L].o)],x:H%ee*D+Te,y:Math.floor(H/ee)*Z,b:D,h:Z,o:new Mn}}),oe=1.15,Re=$?3.1+($-1)*.1:0,Ge=L=>{a.setClearColor("#060804",1),a.clear(),a.setScissorTest(!0),J.forEach((H,se)=>{let Ne=oe+se*.1,He=L-Ne,ot=le?.8:Y==1&&ee<3?1.12:1.05,Pt=H.b/ot,lt=H.h/ot,ct=H.pr,nt=He<0?Kt(0,oe,L)*2.6:Math.exp(-He*4)*13,kt=Math.min(xn,Pt),Lt=Math.min(pn,lt),D=ah((ct.x+1)/2*xn-kt/2,0,xn-kt)+Math.sin(L*73+se)*nt*.5,Z=ah((1-ct.y)/2*pn-Lt*.8,-pn*0,pn-Lt)+Math.cos(L*87+se)*nt*.5;O.setViewOffset(xn,pn,D,Z,kt,Lt),H.bt.repeat.set(kt/xn,Lt/pn),H.bt.offset.set(D/xn,1-(Z+Lt)/pn),C.background=H.bt,G.color.set(H.ob[0]),G.intensity=H.ob[1],B.intensity=H.ob[2],G.position.set(H.P.x-5.2,8.6,H.P.z-4.2),G.target.position.copy(H.P),J.forEach(ie=>ie.G.visible=ie==H);let Te=He<0?Math.sin(L*66)*.012*Kt(0,oe,L):2.1*(1-Math.exp(-He*13))*(1+.1*Math.sin(He*24)*Math.exp(-He*6))+He*.05;H.K.position.y=H.P.y+Te,H.K.rotation.z=He>0?Math.sin(He*31)*.02*Math.exp(-He*4):0,H.K.visible=L>.02;let re=H.f;if(He<.07){let ie=Qt(Qn(L+se,se),{...Ms(.17)[0]},Kt(.25,1.05,L)*.6+ah(He*6));ie.b[2]+=Math.sin(L*61+se)*.05*Kt(0,oe,L),ie.k[1]=Math.sin(L*8.3+se)*.55,ie.al[1]=ie.ar[1]=.24+Kt(.2,.9,L)*.8,_(re,ie,H.P.x+Math.sin(L*79)*.014,H.P.y+Math.max(0,Te),H.P.z,.2,.84)}else{let ie=He-.07;_(re,Qt(Ms(.17)[0],ra(L+se*.7),Kt(0,.16,ie)),H.P.x+ie*(se%2?.7:-.7),H.P.y+1.8+ie*11.5-ie*ie*2.2,H.P.z-ie*.8,.2+ie*3.1*(se%2?1:-1),.84)}H.rau.forEach((ie,ve)=>{let fe=ie.u,Ue=He-fe.d*.6;if(Ue<0){let k=ah(L-.25-fe.d*2)*(ve%3==0?1:0);ie.material.opacity=k*.26,ie.position.set(H.P.x+Math.cos(fe.w)*.85,H.P.y+.05+(L*.5+fe.h)%1*.3,H.P.z+Math.sin(fe.w)*.85),ie.scale.setScalar(.35+.2*fe.g);return}let x=1-Math.exp(-Ue*3.4),P=ve%3==0;ie.position.set(H.P.x+Math.cos(fe.w)*(.7+x*fe.v*(P?.5:1.15)),H.P.y+(P?.6+x*fe.h*3.4+Ue*.6:.05+x*fe.h*.9+Ue*.25),H.P.z+Math.sin(fe.w)*(.7+x*fe.v*(P?.5:1.15))),ie.scale.setScalar((.6+x*1.7)*fe.g),ie.material.color.set(H.ob[3]),ie.material.opacity=.85*Math.exp(-Ue*1.25)}),H.ro.u.forEach((ie,ve)=>{let fe=He-ie.d,Ue=H.o;if(fe<0)Ue.scale.setScalar(0);else{let x=H.P.y+.1+ie.h*fe-9.8*fe*fe;Ue.position.set(H.P.x+Math.cos(ie.w)*(.8+ie.v*fe),x,H.P.z+Math.sin(ie.w)*(.8+ie.v*fe)),Ue.rotation.set(ie.q*fe,ie.q*fe*.7,ie.w),Ue.scale.setScalar(x<H.P.y-.3?0:ie.s)}Ue.updateMatrix(),H.ro.setMatrixAt(ve,Ue.matrix)}),H.ro.instanceMatrix.needsUpdate=!0;let We=3,Xe=H.x+We,Me=pn-H.y-H.h+We;a.setViewport(Xe,Me,H.b-2*We,H.h-2*We),a.setScissor(Xe,Me,H.b-2*We,H.h-2*We),a.clear(),a.render(C,O)}),a.setScissorTest(!1),a.setViewport(0,0,xn,pn)},Qe=new Vn,ne=new dn(30,xn/pn,.1,60);Qe.environment=l;let Ie=e.art=="waechter",ze=new mi(Ie?"#ffb067":"#ffe2ac",Ie?2.3:3.1),Je=new pi("#efe4d4","#3a2a18",Ie?.6:.9);ze.position.set(-4,8,6),ze.castShadow=!0,ze.shadow.mapSize.set(2048,2048),Object.assign(ze.shadow.camera,{left:-7,right:7,top:7,bottom:-5,near:.5,far:30}),ze.shadow.normalBias=.02,ze.shadow.radius=4,Qe.add(ze,Je),Qe.background=m(xn,pn,L=>{let H=document.createElement("canvas");H.width=96,H.height=67;let se=H.getContext("2d");se.imageSmoothingQuality="high";{let He=document.createElement("canvas");He.width=480,He.height=334,He.getContext("2d").drawImage(d,0,0,480,334),se.drawImage(He,0,0,96,67)}L.imageSmoothingEnabled=!0,L.imageSmoothingQuality="high",L.drawImage(H,-xn*.12,-pn*.12,xn*1.24,pn*1.24),L.fillStyle="rgba(0,0,0,.45)",L.fillRect(0,0,xn,pn);let Ne=L.createRadialGradient(xn/2,pn*.42,120,xn/2,pn*.5,xn*.62);Ne.addColorStop(0,"#0000"),Ne.addColorStop(1,"#000b"),L.fillStyle=Ne,L.fillRect(0,0,xn,pn)});let De=(L,H,se,Ne="#d6cabb",He=.07)=>{let ot=new Zr,Pt=L/2-He,lt=H/2-He;ot.moveTo(-Pt,-lt),ot.lineTo(Pt,-lt),ot.lineTo(Pt,lt),ot.lineTo(-Pt,lt),ot.closePath();let ct=new Qa(ot,{depth:se-2*He,bevelEnabled:!0,bevelSize:He,bevelThickness:He,bevelSegments:3}).translate(0,0,-(se-2*He)/2),nt=ct.attributes.uv;for(let Lt=0;Lt<nt.count;Lt++)nt.setXY(Lt,nt.getX(Lt)*.42,nt.getY(Lt)*.42);let kt=new _t(ct,new $n({map:E,bumpMap:E,bumpScale:1.6,roughness:.93,color:Ne,envMapIntensity:.16,emissiveMap:E,emissive:new $e(Ne).multiplyScalar(.1)}));return kt.castShadow=kt.receiveShadow=!0,kt},it=De(13,5.2,.6,"#b5ab96");it.rotation.x=-Math.PI/2,it.position.set(0,-.3,.3),Qe.add(it);for(let L=0;L<6;L++){let H=new _t(new Ns(.035,.012,5),new On({color:"#1a150e"}));H.position.set(-5+L*2+.4*Math.sin(L*3),.002,.4),Qe.add(H)}let Ht=De(7,3.35,.55,"#e6dacb",.1);Ht.position.set(0,3.25,-1.75),Qe.add(Ht),[-2.7,2.7].forEach(L=>{let H=De(.8,1.8,.7,"#c4b99f");H.position.set(L,.85,-1.75),Qe.add(H)});let je=om[e.art]||om.kugel,Et=je[e.v%je.length],Mt=1400,ae=670,Se=L=>{let H=new _t(new Sn(7,3.35),new On({map:m(Mt,ae,L),transparent:!0,toneMapped:!1,depthWrite:!1}));return H.position.set(0,3.25,-1.46),Qe.add(H),H},ge=[205,285,415,495],Oe=Se(L=>{L.fillStyle="rgba(18,11,4,.62)",L.fillRect(46,40,Mt-92,ae-80),L.strokeStyle="#2a1d0c",L.lineWidth=11,L.strokeRect(46,40,Mt-92,ae-80),L.strokeStyle="#d79a34",L.lineWidth=6,L.strokeRect(46,40,Mt-92,ae-80),L.lineWidth=2.5,L.strokeRect(64,58,Mt-128,ae-116),L.font="34px M",L.textAlign="center",L.fillStyle="#e0ad4e",L.fillText({kugel:"An der Steinkugel",bruecke:"An der H\xE4ngebr\xFCcke",waechter:"In der Nacht der Fackeln",waage:"An der goldenen Waage"}[e.art]||"",Mt/2,122)}),Ce=(L,H)=>{L.font="58px M";let se=L.measureText(H).width;se>1210&&(L.font=Math.floor(58*1210/se)+"px M")},pt=Et.map((L,H)=>{let se=Se(Ne=>{Ne.textAlign="center",Ce(Ne,L),Ne.shadowColor="#ff9a1c",Ne.shadowBlur=26,Ne.fillStyle="#ffe9b0",Ne.fillText(L,Mt/2,ge[H]),Ne.shadowBlur=8,Ne.shadowColor="#4a2500",Ne.fillText(L,Mt/2,ge[H])});return se.material.opacity=0,se}),tt=Et.map((L,H)=>Se(se=>{se.strokeStyle="#8d7a58",se.lineWidth=5,se.lineCap="round";let Ne=0;for(let He=330;He<1075;He+=46){Ne=(Ne+3+H)%7;let ot=ge[H]-18;if(se.save(),se.translate(He,ot),se.globalAlpha=.75,se.beginPath(),Ne==0&&se.arc(0,0,13,0,5),Ne==1&&(se.moveTo(-12,14),se.lineTo(0,-14),se.lineTo(12,14)),Ne==2&&se.rect(-11,-11,22,22),Ne==3&&(se.moveTo(-12,-10),se.lineTo(12,-10),se.moveTo(-12,2),se.lineTo(6,2),se.moveTo(-12,14),se.lineTo(12,14)),Ne==4&&(se.arc(0,0,14,0,6.3),se.moveTo(3,0),se.arc(0,0,3,0,6.3)),Ne==5&&(se.moveTo(0,-15),se.lineTo(0,15),se.moveTo(-11,-3),se.lineTo(11,-3)),Ne==6)for(let Pt=0;Pt<9;Pt+=.2)se.lineTo((2+Pt*1.3)*Math.cos(Pt),(2+Pt*1.3)*Math.sin(Pt));se.stroke(),se.restore()}})),gt=2.75,Rt=.85,Ct=new fn,U=De(1.7,1.7,.42,"#d6c8aa");U.rotation.x=-Math.PI/2,U.position.y=-.03,Ct.add(U);let Zt=new _t(new Sn(1.5,1.5).rotateX(-Math.PI/2),new On({transparent:!0,depthWrite:!1,toneMapped:!1,map:m(512,512,L=>{L.strokeStyle="#ffc65a",L.lineCap="round",L.shadowColor="#ff8a10",L.shadowBlur=20,L.lineWidth=13,L.strokeRect(34,34,444,444),L.beginPath();for(let H=0;H<17;H+=.06)L.lineTo(256+(8+H*9)*Math.cos(H),256+(8+H*9)*Math.sin(H));L.stroke()})}));Zt.position.y=.195,Ct.add(Zt),Ct.position.set(gt,0,Rt),Qe.add(Ct);let Tt=e.wer.map((L,H)=>{let se=A(H);return Qe.add(se.g),se}),Ot=w(Qe,60),_e=h.length,$t=_e>5?.62:_e>3?.8:1,st=_e>5?Math.ceil(_e/2):_e,qe=e.e>=0,R=h.map((L,H)=>{let se=H<st?0:1,Ne=se?_e-st:st;return[-4+(qe?5.6:8)*((H-(se?st:0)+.5)/Ne),_e>5?se?1.75:.35:1]}),S=qe?2.7:0,X=S+.1,he=X+1.5,K=he+3,Ae=1.75,pe=K+Ae*.56,j=qe?pe+1.15:0,te=j+Re,ye=.95,Pe=L=>te+ye+(qe?0:L?1.9:0)+L*(_e>5?.13:.24),I=_e?Pe(_e-1):te,q=I+(qe?.9:1),ce=q+1.6,ue=ce+1.7,xe=qe?[X,he,q,ce]:[Pe(0)+.35,Pe(0)+1.15,q,ce],Fe=(L,H,se,Ne,He,ot=1)=>{let Pt=L.u,lt=1-Math.exp(-H*3.2);L.position.set(se+Math.cos(Pt.w)*(.4+lt*Pt.v*ot),Ne+.1+lt*Pt.h*.4,He+Math.sin(Pt.w)*(.4+lt*Pt.v*ot)*.7),L.scale.setScalar(.35+lt*1.1*Pt.g),L.material.color.set("#d6c6a2"),L.material.opacity=H<0?0:.6*Math.exp(-H*2)},at=L=>{let H=0,se=(lt,ct)=>{let nt=L-lt;nt>0&&nt<1&&(H+=Math.exp(-nt*7)*ct*Math.sin(nt*62))};qe&&se(pe,.09),h.forEach((lt,ct)=>se(Pe(ct),.05)),qe&&L>pe+.3&&L<j+.1&&(H+=Math.sin(L*70)*.025*Kt(pe+.3,j,L));let Ne=qe?Kt(K-.6,K+.5,L)*(1-Kt(pe+.2,pe+1,L)):0;ne.position.set(0+Ne*1.5,2.75-Ne*.5+H,12.2-Ne*3.4),ne.lookAt(Ne*1.7,2.25-Ne*.95+H,0),pt.forEach((lt,ct)=>{let nt=Kt(xe[ct],xe[ct]+1.1,L);lt.material.opacity=nt*(.93+.07*Math.sin(L*2.3+ct)),tt[ct].material.opacity=1-nt}),Zt.material.opacity=.1+(qe&&L>pe?.9*Kt(pe,pe+.4,L)*(.8+.2*Math.sin(L*6)):0);let He=qe&&L>pe?.1*Math.min(1,(L-pe)*9):0;Ct.position.y=-He;let ot=L>I+.8,Pt=(lt,ct,nt)=>{let kt=L-ct,[Lt,D]=ji(Math.max(0,kt)+nt*.21),Z=Kt(0,.4,kt);return[Qt(lt,Lt,Z),D*Z]};if(Tt.forEach(lt=>lt.g.visible=!1),qe){let lt=Tt[e.e],ct=-5.6,nt=.35,kt=(nt-ct)/S,Lt,D=nt,Z=0,Te=Rt,re=.2,We=0,Xe=0;if(L<S+.35){let Me=Math.max(0,Math.min(1,L/S)),ie=1-Kt(S-.1,S+.2,L);D=ct+(nt-ct)*Me,Lt=Qt(Qn(L),yo(D-ct),ie),re=1.45+(-2.75-1.45)*0,re=1.45*(1-Kt(S,S+.35,L))+0}else if(L<K){Lt=Qn(L);let Me=Kt(S+.35,S+.9,L)*(1-Kt(K-1.4,K-1,L));Lt.k=[-.55*Me,Math.sin((L-S)*.8)*.1,0],Lt.b[0]-=.12*Me,re=3*Me;let ie=Kt(K-1.3,K-1,L)*(1-Kt(K-.45,K-.2,L));Lt.k[1]+=Math.sin((L-K+1.3)*7)*.8*ie,re+=1.35*Kt(K-.5,K-.05,L)}else if(L<K+Ae){let Me=(L-K)/Ae;[Lt,We,Xe]=ih(Me),D=nt+(gt-nt)*We,Z=Xe*1.05+We*.195,re=1.35*(1-Kt(.22,.55,Me))}else{let Me=ih(1)[0],ie=Math.sin(L*(ot?9:2)),ve=ot?Kt(I+.8,I+1.2,L):0;Me.al=[-.35+ve*(3.05+ie*.18),.42,0,.18+ve*.2],Me.ar=[-.35+ve*(3.05-ie*.18),.42,0,.18+ve*.2],Me.k=[-.05-ve*.15,(1-ve)*-.65*Kt(te,te+.6,L),0],Lt=Me,D=gt,Z=.195,re=0}L>=pe&&(Z-=He),_(lt,Lt,D,Z,Te,re,1,Math.sin(re)<-.3?-1:1)}h.forEach((lt,ct)=>{let nt=Pe(ct),[kt,Lt]=R[ct],D=Tt[lt];if(L<nt-ye||L<te)return;let Z=(L-(nt-ye))/ye,Te=ct%2?1:-1;if(Z<1){let re=1-Z;_(D,Qt(ra(L+ct),Ms(.73)[0],Kt(.6,1,Z)),kt+Te*re*1.6,re*6.2+Math.sin(re*3.14)*.5,Lt+re*.4,re*re*4*Te,$t)}else{let re=L-nt,We=Math.min(1,.74+re*.42),Xe=Ms(We)[0],Me=0;if(re>.6&&(Xe=Qt(Xe,Qn(L,ct),Kt(.6,.9,re))),!qe&&ct==0&&!ot&&(Xe.k=[-.4*Kt(.9,1.4,re),.2,0]),ot&&([Xe,Me]=Pt(Xe,I+.8+ct*.06,ct)),L>ue+1.5){let ie=Kt(ue+1.5,ue+2,L);Xe=Qt(Xe,Qn(L,ct),ie),Me*=1-ie}_(D,Xe,kt,Me*$t,Lt,.12*(kt<0?1:-1),$t)}}),Ot.forEach((lt,ct)=>{let nt=[];qe&&nt.push([pe,gt,.1,Rt,1.5]),h.forEach((Lt,D)=>nt.push([Pe(D),R[D][0],0,R[D][1],$t]));let kt=nt[ct%nt.length];Fe(lt,L-kt[0],...kt.slice(1))}),a.clear(),a.render(Qe,ne)},de=L=>{let H=L>=j&&L<te;s.style.display=H?"":"none",H?Ge(L-j):at(L);let se=0,Ne=(He,ot,Pt=1)=>{se=Math.max(se,Pt*Math.exp(-Math.abs(L-He)*ot))};qe&&Ne(j,14,.95),$&&Ne(te,9),r.style.opacity=se<.02?0:se};s.innerHTML=J.map(L=>`<span style="left:${L.x+L.b/2}px;top:${L.y+(Y==1?74:14)}px">${e.wer[L.i].n.replace(/[<&]/g,"")}</span>`).join("");let mt=[],Ve=(L,H)=>mt.push([L,H]);if(qe){for(let L=1;L<=Math.floor(5.95/(Hs/2));L++)Ve(L*Hs/2/5.95*S,()=>e.Tn.huepf(.3));Ve(X,()=>e.Tn.gem(2)),Ve(he,()=>e.Tn.gem(4)),Ve(pe,()=>{e.Tn.knall()}),Ve(pe+.35,()=>e.Tn.grollen(1.6))}$&&(Ve(j+.02,()=>e.Tn.grollen(1.5)),J.forEach((L,H)=>H<4&&Ve(j+oe+H*.1,()=>e.Tn.knall())),h.forEach((L,H)=>Ve(Pe(H),()=>{e.Tn.huepf(.5),e.Tn.stein()}))),Ve(q,()=>e.Tn.gem(1)),Ve(ce,()=>e.Tn.gem(5)),Ve(I+.8,()=>e.Tn.sieg()),mt.sort((L,H)=>L[0]-H[0]);for(let L of[0,...$?[j+.5,j+oe+.4]:[],I])de(L),await new Promise(H=>setTimeout(H,0));let Le=()=>{a.dispose(),a.forceContextLoss(),t.remove()};return{dauer:ue,zeiten:{GE:S,L2:he,SPR:K,AUF:pe,E1:j,AB:oe,E2:te,LE:I,Z3:q,EN:ue},bild:de,weg:Le,lauf(L){return new Promise(H=>{let se=document.createElement("button");se.className="bt",se.textContent="\xDCberspringen",t.append(se);let Ne=0,He=0,ot=performance.now(),Pt=0,lt=0,ct=0,nt=0;if(se.onclick=()=>{Ne=1},e.test){window.SZ={bild:de,E:this.zeiten,fertig:()=>{Le(),H()}};return}let kt=Lt=>{let D=Math.min(.1,(Lt-ot)/1e3);if(ot=Lt,He+=D,Ne)return Le(),H();for(;Pt<mt.length&&mt[Pt][0]<=He;)mt[Pt++][1]();He>=ue&&!se.gold&&(se.gold=1,se.className="bt gold",se.textContent="Weiter"),de(He),lt++,ct+=D,lt==40&&(ct/40>.026&&nt<2&&(a.setPixelRatio([1,.75][nt++]),a.setSize(xn,pn,!1)),lt=ct=0),requestAnimationFrame(kt)};requestAnimationFrame(kt)})}}}var _r=0,we=(n,e=document)=>e.querySelector(n),$s=1180,vr=820,Fi=window.ORTE,ns=window.FRAGEN,xd=window.LISTEN,yr=Object.keys(ns),It=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Po=n=>Number(n).toLocaleString("de-DE",{maximumFractionDigits:2}),An=n=>(_r=performance.now()+n,new Promise(e=>setTimeout(e,n))),vi=n=>n[Math.floor(Math.random()*n.length)],xi=(n,e)=>{try{return JSON.parse(localStorage["tempel_"+n])??e}catch{return e}},Xn=(n,e)=>{try{localStorage["tempel_"+n]=JSON.stringify(e)}catch{}},xh=[["Gold","#e0a030",1,.24],["Jade","#17845a",0,.16],["Karneol","#a3201c",0,.16],["Obsidian","#24222c",0,.08],["Lapislazuli","#2446a8",0,.2],["T\xFCrkis","#25a3a6",0,.24],["Silber","#c9d0d6",1,.25],["Bernstein","#d9730f",0,.14],["Amethyst","#7a3bb0",0,.14],["Elfenbein","#e9dcbc",0,.36]],cm=["Federk\xF6nig","Stufenpriester","Zweihorn","Widder","Totenkopf","Kondor","Jaguar","Sonnengott","Schlange","Federkrone"],b=null,Ni=[],ft=!1,da=xi("ton",!0),oh=xi("benutzt",{}),wo=xi("quatsch",{}),et,ss,Zy,vd=[],uh=!1,Jy=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0)).buffer;function As(){if(et){et.resume();return}try{et=new(window.AudioContext||window.webkitAudioContext),ss=et.createGain(),ss.gain.value=da?1:0,ss.connect(et.destination),vd=(window.HUEPF||[]).map(n=>{let e=new Int16Array(Jy(n)),t=et.createBuffer(1,e.length,24e3);return t.getChannelData(0).set(Float32Array.from(e,i=>i/32768)),t}),Ky()}catch{}}var xm=n=>{let e=et.createBuffer(1,et.sampleRate*n,et.sampleRate),t=e.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;return e};function Zn(n,e,t,i,s="sine",r){let a=et.createOscillator(),o=et.createGain();a.type=s,a.frequency.setValueAtTime(n,e),r&&a.frequency.exponentialRampToValueAtTime(r,e+t),o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(i,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(o).connect(ss),a.start(e),a.stop(e+t+.05)}function Xs(n,e,t,i,s,r=1){let a=et.createBufferSource(),o=et.createBiquadFilter(),l=et.createGain();a.buffer=xm(e),o.type="bandpass",o.Q.value=r,o.frequency.setValueAtTime(i,n),o.frequency.exponentialRampToValueAtTime(s,n+e),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(t,n+e*.3),l.gain.exponentialRampToValueAtTime(1e-4,n+e),a.connect(o).connect(l).connect(ss),a.start(n)}function Ky(){let n=et.createBufferSource(),e=et.createBiquadFilter(),t=et.createGain();n.buffer=xm(4),n.loop=!0,e.type="lowpass",e.frequency.value=420,t.gain.value=.022,n.connect(e).connect(t).connect(ss),n.start(),Zy=setInterval(()=>{if(!et||et.state!="running"||!da||uh)return;let i=et.currentTime+.1,s=Math.random();if(s<.4)for(let r=0;r<4+Math.random()*4;r++)Zn(4300+Math.random()*250,i+r*.07,.05,.007);else if(s<.65){let r=1500+Math.random()*1500;for(let a=0;a<3;a++)Zn(r*(1+a*.12),i+a*.16,.13,.012,"sine",r*1.4)}else if(s<.8)for(let r=0;r<3;r++)Xs(i+Math.random()*.6,.04,.05,900,2600,2)},1500)}var Wt={trommel(n=.2){if(!et||et.state!="running")return;let e=et.currentTime+.03;[0,.42,.63,1.2,1.62,1.83,2.02].forEach((t,i)=>{let s=n*(i%3?.55:1);Zn(i%3?104:72,e+t,.34,s,"sine",i%3?62:40),Xs(e+t,.05,s*.5,700,240,.8)})},grollen(n=1){if(!et)return;let e=et.currentTime;Xs(e,n,.7,60,190,.5),Zn(44,e,n,.3,"triangle",58)},knall(){if(!et)return;let n=et.currentTime;Xs(n,.8,.95,420,60,.5),Zn(96,n,.7,.5,"sine",30),Xs(n+.05,.5,.35,2600,500,.6)},huepf(n=.42){if(!et||!vd.length)return;let e=et.createBufferSource(),t=et.createGain();e.buffer=vi(vd),e.playbackRate.value=.95+Math.random()*.1,t.gain.value=n,e.connect(t).connect(ss),e.start()},stein(){Wt.huepf(.26)},gem(n=0){if(!et)return;let e=et.currentTime;Zn(1500+n*110%900,e,.28,.055),Zn(2700+n*170%1200,e+.02,.2,.03)},gut(){if(!et)return;let n=et.currentTime;[523,659,784,1047].forEach((e,t)=>Zn(e,n+t*.08,.45,.1,"triangle"))},schlecht(){if(!et)return;let n=et.currentTime;Zn(190,n,.5,.16,"sawtooth",92),Zn(143,n+.12,.6,.12,"sawtooth",70)},flug(){et&&Xs(et.currentTime,.9,.3,300,1700,.7)},donner(){if(!et)return;let n=et.currentTime;Xs(n,1.7,.65,150,55,.6),Zn(52,n,1.5,.35,"triangle",34)},sieg(){if(!et)return;let n=et.currentTime;[392,523,659,784,659,784,1047].forEach((e,t)=>{Zn(e,n+t*.16,.6,.13,"triangle"),Zn(e/2,n+t*.16,.6,.07,"sawtooth")})},aus(){if(!et)return;let n=et.currentTime;Xs(n,.55,.22,2400,300,.7),Zn(330,n+.05,.4,.05,"triangle",150)},tipp(){et&&Zn(700,et.currentTime,.04,.05,"triangle",420)}},ti=new Vs({canvas:we("#fig"),alpha:!0,antialias:!0});ti.setPixelRatio(Math.min(devicePixelRatio||1,2));ti.setSize($s,vr,!1);ti.toneMapping=xs;ti.toneMappingExposure=1.05;ti.shadowMap.enabled=!0;ti.shadowMap.type=Ri;var ni=new Vn,No=new dn(2*Math.atan(Math.tan(.4)*vr/$s)*180/Math.PI,$s/vr,.1,60);No.position.set(-.55,8.4,7.5);No.lookAt(-.55,.1,-.12);No.updateMatrixWorld();{let n=new Vn;n.background=new $e("#0f1a12");let e=(i,s,r,a,o,l,c)=>{let h=new _t(new Sn(r,a),new On({color:new $e(i).multiplyScalar(s),side:cn}));h.position.set(o,l,c),h.lookAt(0,0,0),n.add(h)};e("#ffe1a6",14,4,4,-5,8,-4),e("#8fd0a0",1.6,9,5,0,4,9),e("#5f8f5a",1.3,8,8,9,3,0),e("#3f6b46",1.4,9,9,-9,2,2),e("#ff8a3a",3,2,2,6,1,5),e("#4a3a26",.8,20,20,0,-6,0);let t=new Ji(ti);ni.environment=t.fromScene(n,.03).texture}var as=new mi("#ffe2ac",3.1);as.position.set(-5.2,8.6,-4.2);as.castShadow=!0;as.shadow.mapSize.set(2048,2048);Object.assign(as.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:26});as.shadow.radius=4;as.shadow.bias=-8e-4;as.shadow.normalBias=.02;var vm=new pi("#bfe0cf","#3a2a18",.7);ni.add(as,vm);var vh=new _t(new Sn(30,30).rotateX(-Math.PI/2),new _s({opacity:.5}));vh.receiveShadow=!0;vh.position.y=.44;ni.add(vh);var ym=fr(),jy=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)for(let s=0;s<256;s+=4){let r=((i+s)/4%2?150:95)+Math.random()*34;e.fillStyle=`rgb(${r},${r},${r})`,e.fillRect(i,s,4,3)}let t=new Wi(n);return t.wrapS=t.wrapT=Ls,t.repeat.set(5,4),t})(),Qy=new $n({color:"#7d5430",roughness:.92,bumpMap:jy,bumpScale:2.2,side:cn,envMapIntensity:.7}),eM=new $n({color:"#d8b375",roughness:.8}),tM=(()=>{let n=[];for(let i=0;i<=30;i++){let s=i/30,r=s<.78?Math.sin(Math.min(1,s/.42)*Math.PI/2)*(1-.62*Math.max(0,(s-.42)/.36)**1.7):.38+.3*((s-.78)/.22)**1.2;n.push(new me(Math.max(.001,r),s*1.9))}let e=new eo(n,40),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),a=t.getZ(i),o=Math.atan2(a,s),l=1+.045*Math.sin(o*7+r*2)*Math.min(1,r)+.03*Math.sin(o*3+r*5);t.setX(i,s*l),t.setZ(i,a*l)}return e.computeVertexNormals(),e})(),Mm=(()=>{let n=new Ei(.62,1,.34,8,1).toNonIndexed(),e=new Ha(1,.95,8,1).rotateX(Math.PI).translate(0,-.645,0).toNonIndexed(),t=new Jt,i=(s,r)=>{let a=new Float32Array(s.length+r.length);return a.set(s),a.set(r,s.length),a};return t.setAttribute("position",new Nn(i(n.attributes.position.array,e.attributes.position.array),3)),t.computeVertexNormals(),t})(),Sm=["#18c98f","#e5243f","#2d78ff","#b04cff","#ffb21a","#22d3e8"].map(n=>new $e(n)),bm=new ar({roughness:.05,metalness:0,clearcoat:1,envMapIntensity:2.6,flatShading:!0}),nM=n=>n<=0?0:.24+.104*Math.log(1+n/11);function wm(){let n=new fn,e=new _t(tM,Qy),t=new _t(new rr(.4,.045,8,30).rotateX(Math.PI/2),eM),i=new nr(Mm,bm,70),s=new Mn;e.castShadow=!0,i.castShadow=!0,t.position.y=1.5;for(let r=0;r<70;r++)i.setColorAt(r,Sm[r*7%6]);return n.add(e,t,i),n.b=e,n.n=i,n.s=t,n.setze=r=>{let a=r<=0,o=a?.24:nM(r);e.scale.set(o,a?o*.9:o*(1+.06*Math.min(1,r/40)),o),t.scale.setScalar(o),t.position.y=1.5*e.scale.y;let l=Math.min(70,Math.ceil(r*.45)),c=.092*(1-.12*Math.min(1,r/260)),h=o*.6,u=1.8*e.scale.y,d=Math.min(1,r/70);for(let f=0;f<70;f++){if(f>=l)s.scale.setScalar(0);else{let p=Math.sqrt((f+.5)/Math.max(l,9)),y=f*2.399963;s.position.set(Math.cos(y)*p*h,u-o*.34*(1-d)+o*.42*d*(1-p*p),Math.sin(y)*p*h),s.rotation.set(Math.sin(f*4.1)*.7,f*1.7,Math.cos(f*2.3)*.7),s.scale.setScalar(c*(1+.25*Math.sin(f*5.3)))}s.updateMatrix(),i.setMatrixAt(f,s.matrix)}i.instanceMatrix.needsUpdate=!0,n.bx=.43+o*.62,n.position.set(-n.bx,.36-1.62*e.scale.y*.6,-.08-o*.3),n.rotation.set(-.1,0,-.06)},n}var yd=class{constructor(e,t){this.i=t,this.f=e.f,this.R=Ws(ym,e.f),this.g=this.R.g,this.s=wm(),this.R.r.add(this.s),this.g.visible=!1,this.v=e.g,this.z=e.g,this.s.setze(e.g),this.e=0,this.weg_=0,this.zr=.25,this.sei=1,this.lp=null,this.t=t*1.7,this.akt=null,this.st=0,this.dy=0,ni.add(this.g)}weg(){ni.remove(this.g)}fest(e){this.lp=null,e!==void 0&&(this.zr=e,this.g.rotation.y=e)}grau(e){this.R.m1.color.set(e?"#77736a":xh[this.f][1]),this.R.m2.color.set(e?"#8a867c":sh[this.f])}spiele(e,t){this.akt={f:e,t:0,d:t}}tick(e){if(Math.abs(this.v-this.z)>.02&&(this.v+=(this.z-this.v)*Math.min(1,e*3.2),Math.abs(this.v-this.z)<=.02&&(this.v=this.z),this.s.setze(this.v)),!this.g.visible){this.lp=null;return}let t=this.g.position,i=this.g.scale.x;this.t+=e;let s=0;if(this.lp){let c=Math.hypot(t.x-this.lp[0],t.z-this.lp[1]);c<1.2&&(this.weg_+=c/i,s=c/Math.max(.001,e))}this.lp=[t.x,t.z],this.e+=((s>.12?1:0)-this.e)*Math.min(1,e*(s>.12?14:9)),this.e<.004&&(this.e=0);let r=Math.floor(this.weg_/(Hs/2));r!=this.st&&(this.st=r,this.e>.3&&Wt.huepf(.22)),s>.12?this.ruh=0:(this.ruh=(this.ruh||0)+e)>.3&&!this.halt&&(this.zr=.25);let a=this.zr-this.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),this.g.rotation.y+=a*Math.min(1,e*9),this.sei+=((Math.sin(this.g.rotation.y)<-.35?-1:1)-this.sei)*Math.min(1,e*5),this.s.position.x=-this.s.bx*this.sei;let o=Qn(this.t,this.i),l=0;if(this.e>0&&(o=Qt(o,yo(this.weg_),this.e)),this.akt){let c=this.akt;c.t+=e;let h=Math.min(1,c.t/.22,Math.max(0,(c.d-c.t)/.3)),u=c.f(c.t),d=u.h?[u,0]:u;o=Qt(o,d[0],h),l=d[1]*h,c.t>=c.d&&(this.akt=null)}this.R.b.position.y=0,this.R.stelle(o),l&&(this.R.b.position.y+=l)}},qt=[],iM=null,Pd=[],gi=(n,e)=>{let t=Fi[n].tiles[e];return new N(t[0],t[2],-t[1])},Tm=n=>{let e=n.clone().project(No);return[(e.x+1)/2*$s,(1-e.y)/2*vr]},Eo=[];function Am(n,e){if(e<=0)return;let t=Math.min(26,Math.max(3,e));for(let i=0;i<t;i++){let s=new _t(Mm,bm.clone());s.material.color=Sm[i%6],s.scale.setScalar(.075),s.castShadow=!0,Eo.push({m:s,f:n,t:-i*.07,x:(Math.random()-.5)*.5,k:i}),s.visible=!1,ni.add(s)}}var qs=(()=>{let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d");e.fillStyle="#8a8070",e.fillRect(0,0,512,256);for(let o=0;o<2600;o++){let l=60+Math.random()*120;e.fillStyle=`rgba(${l},${l*.93},${l*.8},.22)`,e.beginPath(),e.arc(Math.random()*512,Math.random()*256,Math.random()*13,0,7),e.fill()}e.strokeStyle="#241d14";for(let o=0;o<26;o++){e.lineWidth=1+Math.random()*2.5,e.beginPath();let l=Math.random()*512,c=Math.random()*256;e.moveTo(l,c);for(let h=0;h<7;h++)e.lineTo(l+=Math.random()*46-23,c+=Math.random()*36-18);e.stroke()}let t=new Wi(n);t.colorSpace=yn;let i=new sr(.56,24),s=i.attributes.position,r=new N;for(let o=0;o<s.count;o++)r.fromBufferAttribute(s,o),r.multiplyScalar(1+.035*Math.sin(r.x*9+r.y*5)+.03*Math.sin(r.z*11-r.x*6)),s.setXYZ(o,r.x,r.y,r.z);i.computeVertexNormals();let a=new _t(i,new $n({color:"#d8c3a4",map:t,bumpMap:t,bumpScale:5,roughness:.95}));return a.castShadow=a.receiveShadow=!0,a.visible=!1,ni.add(a),a})(),sM=["#2fe0d0","#ff7a3a"].map(n=>new On({color:n,transparent:!0,opacity:.75,toneMapped:!1})),_i=new _t(new rr(.56,.022,8,60).rotateX(Math.PI/2),new On({color:"#ffe08a",transparent:!0,toneMapped:!1}));ni.add(_i);_i.visible=!1;function Io(){Pd.splice(0).forEach(n=>ni.remove(n))}var hn=we("#fx").getContext("webgl",{alpha:!1}),Id=()=>{},Em=()=>{};if(hn){let n=hn.createProgram(),e=(a,o)=>{let l=hn.createShader(a);hn.shaderSource(l,o),hn.compileShader(l),hn.getShaderParameter(l,35713)||console.error(hn.getShaderInfoLog(l)),hn.attachShader(n,l)};e(35633,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"),e(35632,window.FXS),hn.linkProgram(n),hn.useProgram(n),hn.bindBuffer(34962,hn.createBuffer()),hn.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);let t=hn.getAttribLocation(n,"a");hn.enableVertexAttribArray(t),hn.vertexAttribPointer(t,2,5126,!1,0,0);let i=hn.getUniformLocation(n,"w"),s=hn.getUniformLocation(n,"f"),r=hn.getUniformLocation(n,"t");Id=a=>{hn.uniform1f(i,cd[_n(a)]||0);let o=[...Fi[a].fire];for(;o.length<3;)o.push([-9,-9]);hn.uniform2fv(s,o.slice(0,3).flatMap(l=>[l[0]*1180,l[1]*820]))},Em=a=>{hn.uniform1f(r,a),hn.drawArrays(4,0,3)}}var hm=performance.now(),rM=0;function Rm(n){let e=Math.min(.05,(n-hm)/1e3);hm=n,qt.forEach(t=>t.tick(e));for(let t=Eo.length-1;t>=0;t--){let i=Eo[t];if(i.t+=e,i.t<0)continue;i.m.visible=!0;let s=new N(0,1.5*i.f.s.b.scale.y,0);i.f.s.localToWorld(s);let r=i.t/.75;i.m.position.set(s.x+i.x*(1-r),s.y+3.2*(1-r*r),s.z),i.m.rotation.set(i.t*7,i.t*5+i.k,0),r>=1&&(ni.remove(i.m),Eo.splice(t,1),Wt.gem(i.k))}_i.material.opacity=.6+.35*Math.sin(n/330),Pd.forEach((t,i)=>t.scale.setScalar(1+.05*Math.sin(n/260+i*.5))),qs.visible&&(qs.rotation.z=-qs.position.x/.56),!window.TESTAUS&&!uh&&(ti.render(ni,No),rM++%2==0&&Em(n/1e3+20)),requestAnimationFrame(Rm)}var dh=Object.keys(Fi).filter(n=>!/^fin/.test(n)&&_n(n)!="ruine"),aM={ruine:"zur Tempelruine",sumpf:"in den Sumpf",schlucht:"zur H\xE4ngebr\xFCcke",kristall:"in die Kristallh\xF6hle",fall:"zum Wasserfall",wueste:"in die W\xFCste",stadt:"in die verlorene Stadt",vulkan:"zum Vulkan",wrack:"zum Schiffswrack",eis:"ins ewige Eis"},fh={ruine:"Tempelruine",sumpf:"Sumpf",schlucht:"Schlucht",kristall:"Kristallh\xF6hle",fall:"Wasserfall",wueste:"W\xFCste",stadt:"Verlorene Stadt",vulkan:"Vulkan",wrack:"Schiffswrack",eis:"Ewiges Eis"},os={kugel:{o:"fin",n:"Steinkugel",u:"Flucht vor der Kugel",e:"Der Tempel ist Geschichte"},bruecke:{o:"finb",n:"H\xE4ngebr\xFCcke",u:"\xDCber die H\xE4ngebr\xFCcke",e:"Die Br\xFCcke liegt in der Schlucht"},waechter:{o:"finw",n:"Nacht der Fackeln",u:"Die Nacht der Fackeln",e:"Der W\xE4chter verneigt sich"},waage:{o:"fing",n:"Goldene Waage",u:"Die goldene Waage",e:"Die Waage hat gesprochen"}},xr=Object.keys(os).filter(n=>Fi[os[n].o]),gn=()=>b&&b.fin?b.fin.art||"kugel":"",yh=()=>os[gn()].o,oM=()=>gn()=="waechter"||gn()=="waage",um={v:[[],[2],[1,3],[1,2,3],[0,1,3,4],[0,1,2,3,4]],h:[[],[7],[6,8],[6,7,8],[5,6,8,9],[5,6,7,8,9]]},lM=n=>{let e=b.sp.length,t=Math.min(5,e);return[...um.v[t],...um.h[e-t]][n]},cM=n=>{if(xr.includes(n))return n;let e=xi("finbeutel",[]).filter(s=>xr.includes(s)),t=xi("finletzt","");e.length||(e=[...xr].sort(()=>Math.random()-.5),e.length>1&&e.at(-1)==t&&e.unshift(e.pop()));let i=e.pop();return Xn("finbeutel",e),Xn("finletzt",i),i},dm='<svg class="fl_" viewBox="0 0 20 28"><path d="M10 1c1 6 8 9 8 17a8 8 0 0 1-16 0c0-4 3-6 4-9 1 2 2 3 3 3 1-3 0-7 1-11z" fill="#ff8a1c"/><path d="M10 12c1 3 4 5 4 9a4 4 0 0 1-8 0c0-3 3-5 4-9z" fill="#ffe48a"/></svg>',Md=n=>n>0?n>4?dm+"\xD7"+n:dm.repeat(n):'<i class="aus_">erloschen</i>',ph=n=>b.netz.N[n.kn],hM=(n,e)=>e>=7,uM=n=>n.k,dM=n=>{let e=Qp(b.seed,"t"+n.kn+"/"+n.t+"/"+b.runde),[t,i,s]=n.w?[.5,.63,.71]:[.7,.85,.95];return e<t?"frage":e<i?"schaetz":e<s?b.listen?"liste":"frage":"ereignis"},fM=n=>{let e=Math.random();return n.w?e<.1?1:e<.52?2:3:e<.52?1:e<.92?2:3},pM=n=>(n.w?1.5:1)*(b.ruf?2:1),mM=(n,e)=>e<7?6:Fi[n].tiles.length-1;function rs(){if(!b)return;let n=b.fin,e=n?yh():b.sp[b.i].o,t=oM(),i=b.sp[b.i];iM=e;let s={};b.sp.forEach((r,a)=>{let o=qt[a],l=n||r.o==i.o;if(o.g.visible=l,!l)return;let c=n?t?lM(a):Math.max(0,Math.min(Fi[e].tiles.length-1,n.pos[a])):r.t;(s[c]=s[c]||[]).push(a)});for(let r in s){let a=s[r],o=a.length,l=gi(e,+r);a.forEach((c,h)=>{let u=qt[c],d=o>1?h/o*Math.PI*2+.5:0,f=o>1?n?.27:.36:0,p=(n?t?.78:.62:.84)*(o==1?1:o<4?.68:o<7?.54:.44);u.g.position.set(l.x+Math.cos(d)*f,l.y,l.z+Math.sin(d)*f),u.fest(.25),u.g.scale.setScalar(p),u.grau(n&&(n.starr[c]||n.leb&&n.leb[c]<=0))})}_i.visible=!0,_i.position.copy(qt[b.i].g.position),_i.position.y+=.03,_i.scale.setScalar(Math.max(.55,qt[b.i].g.scale.x*1.12)),vh.position.y=n?.44:.45,qs.visible=gn()=="kugel",qs.visible&&qs.position.copy(Cm(n.stein))}function Cm(n){let e=gi("fin",0),t=gi("fin",1);if(n<0)return new N(e.x+n*(t.x-e.x),e.y+.5,e.z);let i=Math.min(14,Math.floor(n)),s=gi("fin",i),r=gi("fin",i+1);return s.lerp(r,Math.min(1,n-i)).add(new N(0,.5,0))}var la=null;async function Pm(n){let e=b.fin?yh():b.sp[b.i].o,t=e;if(la===t){rs(),mh();return}let i=la===null;la=t;let s=we("#welt");Io(),we("#schilder").innerHTML="",n&&!i&&(Wt.flug(),s.classList.add("raus"),await An(430));let r=we("#platte");if(!r.src.endsWith(e+".jpg")){r.src=e+".jpg";try{await Promise.race([r.decode(),An(4e3)])}catch{}}Id(e);{let a=Ss[_n(e)]||Ss.ruine;as.color.set(a[0]);let o=b.ruf&&!b.fin?.55:1;as.intensity=a[1]*o,vm.intensity=a[2]*o}rs(),mh(),n&&!i&&(s.classList.remove("raus"),s.classList.add("rein"),s.offsetWidth,s.classList.remove("rein"),await An(560))}var Mh=new Image;Mh.src="karte.jpg";Mh.onload=()=>{b&&mh()};var gM=(n,e)=>{let[t,i]=oa(n.o);return[(t+1)/2*e,(i+1)/2*e]};function Im(n,e,t){n.drawImage(Mh,0,0,e,e);let i={};if(b.sp.forEach((s,r)=>(i[s.o]=i[s.o]||[]).push(r)),t){let s=c=>{let[h,u]=oa(c.o);return[(h+1)/2*e,(u+1)/2*e-e*0]},r=c=>c<0?[(ts.ruine[0]+1)/2*e,(ts.ruine[1]+1)/2*e]:s(b.netz.N[c]),a=(c,h,u,d,f)=>{let p=(c[0]+h[0])/2+(h[1]-c[1])*.12,y=(c[1]+h[1])/2-(h[0]-c[0])*.12;n.beginPath(),n.moveTo(...c),n.quadraticCurveTo(p,y,...h),n.setLineDash(f||[]),n.lineWidth=d+e*.005,n.strokeStyle="#0a0602b0",n.stroke(),n.lineWidth=d,n.strokeStyle=u,n.stroke(),n.setLineDash([])};n.lineCap="round";let o=Math.min(...b.sp.map(c=>ph(c).s)),l=[b.sp[b.i].kn];for(let c=0;c<3;c++){let h=[];l.forEach(u=>{if(u<0)return;let d=b.netz.N[u];d.z.forEach((f,p)=>{a(s(d),r(f),(d.g==p?"#ff7a3a":"#3fe6d2")+["ff","b0","70"][c],e*(.0075-.0018*c)),h.push(f)})}),l=[...new Set(h)]}b.netz.N.forEach(c=>{if(c.s<o||c.s>ph(b.sp[b.i]).s+3)return;let[h,u]=s(c);n.beginPath(),n.arc(h,u,e*.007,0,7),n.fillStyle="#ffe9b8",n.fill(),n.lineWidth=e*.003,n.strokeStyle="#1a0f06",n.stroke()})}t&&(n.textAlign="center",n.font=`${e*.027}px M`,new Set(dh.map(_n)).forEach(s=>{let[r,a]=ts[s],o=(r+1)/2*e,l=(a+1)/2*e+e*.062;n.lineWidth=e*.007,n.strokeStyle="#120a04d0",n.lineJoin="round",n.strokeText(fh[s],o,l),n.fillStyle="#ffe3a3",n.fillText(fh[s],o,l)}));{let[s,r]=ts.ruine,a=(s+1)/2*e,o=(r+1)/2*e,l=e*(t?.075:.12),c=n.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"#fff0b8"),c.addColorStop(.25,"#ffc64acc"),c.addColorStop(1,"#ff9a1000"),n.globalCompositeOperation="lighter",n.fillStyle=c,n.fillRect(a-l,o-l,2*l,2*l),n.globalCompositeOperation="source-over",t&&(n.font=`${e*.034}px M`,n.textAlign="center",n.lineJoin="round",n.lineWidth=e*.009,n.strokeStyle="#120a04e0",n.strokeText("Der Tempel",a,o-e*.058),n.fillStyle="#ffd45e",n.fillText("Der Tempel",a,o-e*.058))}for(let s in i)i[s].forEach((r,a)=>{let o=b.sp[r],[l,c]=gM(o,e),h=i[s].length,u=a/h*6.283,d=h>1?e*(t?.026:.05):0,f=e*(r==b.i?.03:.024)*(t?.8:2.1),p=l+Math.cos(u)*d,y=c+Math.sin(u)*d-(t?e*.012:0);n.beginPath(),n.arc(p,y,f,0,7),n.fillStyle=xh[o.f][1],n.fill(),n.lineWidth=e*(r==b.i?.011:.007),n.strokeStyle=r==b.i?"#fff2c4":"#1a0f06",n.stroke(),t&&(b.sp.length<6||r==b.i)&&(n.font=`${e*.024}px M`,n.lineWidth=e*.007,n.strokeStyle="#000c",n.strokeText(o.n,p,y-f*1.5),n.fillStyle="#fff",n.fillText(o.n,p,y-f*1.5))})}var Ld=we("#kastenk"),_M=we("#karte"),xM=we("#kname");Ld.remove();var fm=()=>b.fin?[]:(mh(),[Ld]);function mh(){!b||b.fin||!Mh.naturalWidth||(Im(_M.getContext("2d"),300,!1),xM.innerHTML=`${fh[_n(b.sp[b.i].o)]}<small>noch ${ud(b,b.sp[b.i])} Felder</small>`)}Ld.onclick=()=>{if(!b||we("#gross"))return;As(),Wt.tipp();let n=document.createElement("div");n.id="gross",n.innerHTML='<canvas width="1400" height="1400"></canvas>',we("#stage").append(n),Im(we("canvas",n).getContext("2d"),1400,!0),n.insertAdjacentHTML("beforeend",'<p><i style="background:#3fe6d2"></i>sicherer Weg<i style="background:#ff7a3a"></i>gef\xE4hrlicher Weg</p>'),n.onclick=()=>n.remove()};var Ts=()=>{b&&(Xn("stand",b),Xn("hist",Ni.slice(-12)))};function nn(){Ni.push(JSON.stringify(b)),Ni.length>40&&Ni.shift()}async function vM(){if(ft||!Ni.length)return;let n=b.el;b=JSON.parse(Ni.pop()),b.el=Math.max(b.el,n),qt.forEach((e,t)=>{e.z=b.sp[t].g}),Ts(),Eo.splice(0).forEach(e=>ni.remove(e.m)),await yt(!0)}function In(n,e){let t=b.sp[n];e=Math.round(e);let i=t.g;t.g=Math.max(0,t.g+e),t.maxg=Math.max(t.maxg||0,t.g);let s=t.g-i;return s>0&&Am(qt[n],s),qt[n].z=t.g,s}var ca=n=>td(n[1]).toString(36),bs=(n,e,t)=>ns[n].q.filter(i=>i.length==4==e&&!wo[ca(i)]&&(!t||i[0]==t));function Di(n,e,t){if(!t&&!e){let o=Math.random();t=o<.3?1:o<.85?2:3}let i=bs(n,e,t),s=o=>o.filter(l=>!oh[ca(l)]),r=s(i);if(r.length||(r=s(bs(n,e))),!r.length){let o=yr.filter(c=>bs(c,e,e?0:t).length),l=o.flatMap(c=>s(bs(c,e,e?0:t)).map(h=>[c,h]));if(l.length){let c=vi(l);n=c[0],r=[c[1]]}else yr.forEach(c=>ns[c].q.forEach(h=>delete oh[ca(h)])),r=bs(n,e).length?bs(n,e):bs("zeit",!0)}let a=vi(r);return oh[ca(a)]=1,Xn("benutzt",oh),{k:n,q:a}}var Ro=(n,e=b.sp.length)=>[...Array(e)].map((t,i)=>(n+i)%b.sp.length),yM={1:4,2:8,3:12},mr={1:"Leicht",2:"Mittel",3:"Schwer"},dd=(n,e,t)=>Math.round(yM[n[0]]*(e.m||1)/2**Math.min(t,2)),pm={},MM=n=>pm[n]=pm[n]||[...new Set(ns[n].q.filter(e=>e.length==3).flatMap(e=>e[2].split(";")))],Jn=we("#ui"),Tn=we("#dock"),vt=n=>It(b.sp[n].n),Yn=(n,e=0)=>{let t=em[n],i=fd[n]||[];i=i.filter(r=>r<t.length),i.length>=t.length&&(i=i.slice(-Math.floor(t.length/3)));let s=vi(t.map((r,a)=>a).filter(r=>!i.includes(r)));return i.push(s),fd[n]=i,Xn("spr",fd),t[s].replaceAll("{n}",b.sp[e].n)},fd=xi("spr",{}),mn=n=>`${Po(n)} ${n==1?"Edelstein":"Edelsteine"}`;function is(){let n=b.sp.length>5;we("#leute").className=n?"viele":"",we("#leute").innerHTML=b.sp.map((e,t)=>`<div class="p ${t==b.i?"a":""}"><i style="background:${xh[e.f][1]}"></i>${It(e.n)}<b>${!b.fin||gn()=="waage"?Po(e.g):gn()=="waechter"?Md(b.fin.leb[t]):"Feld "+Math.max(0,Math.min(Fi[yh()].tiles.length-1,b.fin.pos[t]))}</b></div>`).join(""),Dd()}function Dd(){let n=we("#uhr");if(!b||b.fin){n.innerHTML=b?os[gn()].u:"";return}if(!b.zeit){n.innerHTML="Ohne Zeitlimit";return}let e=Math.max(0,b.zeit-b.el),t=Math.floor(e/3600),i=Math.floor(e/60)%60,s=e%60;n.innerHTML=e?`Tempel in<b>${t?t+":"+String(i).padStart(2,"0"):i}:${String(s).padStart(2,"0")}</b>`:"<b>Letzte Runde!</b>"}setInterval(()=>{b&&!document.hidden&&!we("#menue").classList.contains("da")&&!b.fin&&b.ph.k!="ende"&&(b.el++,Dd(),b.el%15==0&&Ts())},1e3);var ht=(n,e,t="")=>{let i=document.createElement("button");return i.className="bt "+t,i.innerHTML=n,i.onclick=()=>{ft||(As(),Wt.tipp(),e())},i};function Wn(n,e=""){return Jn.innerHTML=`<div class="dim"></div><div class="tafel ${e}">${n}</div><div id="unten"></div>`,we(".tafel")}function un(n,e){Tn.innerHTML="";let t=ht("R\xFCckg\xE4ngig",vM);Ni.length||(t.disabled=!0),Tn.append(t,...n);let i=document.createElement("span");i.style.flex=1,Tn.append(i,...e)}var pd=(n,e)=>`<form class="ein" autocomplete="off"><input id="ein" ${e?'inputmode="decimal"':'inputmode="text"'} placeholder="${n}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"><button class="bt gold">OK</button></form>`,md=n=>{let e=we(".ein");e.onsubmit=t=>{if(t.preventDefault(),ft)return;let i=we("#ein").value.trim();if(!i){we("#ein").focus();return}As(),we("#ein").blur(),n(i)},setTimeout(()=>{try{we("#ein").focus({preventScroll:!0})}catch{}},60)},To=n=>n.length>150?"xs":n.length>95?"s":n.length>55?"m":"";async function yt(n){we("#stage").classList.toggle("ruf",!!(b.ruf&&!b.fin)),_r=performance.now(),is(),Io(),we("#schilder").innerHTML="",Jn.innerHTML="",Tn.innerHTML="",ft=!0,await Pm(n),ft=!1,is(),Ts(),await Co[b.ph.k](b.ph)}var Co={async tempel(n){ft=!0;try{await(await lm(we("#stage"),{wer:b.sp.map(t=>({n:t.n,f:t.f,g:t.g})),orte:b.sp.map(t=>({o:t.o,t:t.t})),e:n.e,art:xr.includes(b.finArt)?b.finArt:"kugel",v:n.v,sack:wm,Tn:Wt,test:window.SZTEST})).lauf(ht)}catch(e){console.error("Szene",e),we("#szene")?.remove()}return ft=!1,b.ph=b.auftr&&b.sp.some(e=>e.au)?{k:"auftraege"}:null,b.ph?yt():wd()},async ruf(n){Wt.donner(),Wn(`<div class="ob"><span>Der Himmel wird dunkel</span><span></span></div><h1>Der Tempel ruft!</h1><p class="fr2">${n.w?`${It(n.w)} ist fast am Ziel.`:"Die Zeit l\xE4uft ab."} Ab jetzt ist <b>alles doppelt so viel wert</b>: Fragen, Sch\xE4tzen und Listen. ${b.zeit?"Ist die Zeit um, bebt die Erde.":"Wer zuerst ankommt, weckt den Tempel."}</p>`),un([],[ht("Weiter",()=>{nn(),b.ph={k:"wurf"},yt()},"gold")])},async duell(n){let[e,t]=[n.a,n.b];Wt.flug(),Wn(`<div class="ob"><span>Begegnung im Dschungel</span><span>${fh[_n(b.sp[e].o)]}</span></div><div class="due"><div><img src="${ua[b.sp[e].f]}"><b>${vt(e)}</b></div><i>gegen</i><div><img src="${ua[b.sp[t].f]}"><b>${vt(t)}</b></div></div><p class="spruch">${It(Yn("duell",e))} Eine Sch\xE4tzfrage, nur f\xFCr euch zwei. Der Verlierer zahlt 5 Edelsteine.</p>`),un([],[ht("Zum Duell",()=>{nn(),b.ph={k:"schaetz",kat:n.kat,q:n.q,r:[e,t],n:0,ans:[],auf:0,duell:1},yt()},"gold")])},async auftrag(n){let e=b.sp[n.n];Wn(`<div class="ob"><span>Geheimer Auftrag</span><span>${n.n+1} von ${b.sp.length}</span></div>${n.auf?`<h1>${It(Sd(e))}</h1><p class="spruch">Schaffst du das bis zum Tempel, gibt es 20 Edelsteine. Sag es keinem!</p>`:`<h1>${vt(n.n)}, nur f\xFCr dich!</h1><p class="fr2">Nimm das iPad. Alle anderen schauen kurz weg, ja, auch du da dr\xFCben.</p>`}`),un([],[n.auf?ht("Gemerkt",()=>{b.ph=n.n+1<b.sp.length?{k:"auftrag",n:n.n+1,auf:0}:{k:"wurf"},yt()},"gold"):ht("Auftrag zeigen",()=>{n.auf=1,yt()},"gold")])},async auftraege(n){n.f||(n.f=b.sp.map(e=>bd(e)>=e.au[1]?1:0),n.f.forEach((e,t)=>e&&In(t,20)),Ts()),Wt.gut(),Wn(`<div class="ob"><span>Die geheimen Auftr\xE4ge</span><span>geschafft: 20 Edelsteine</span></div><div class="ehre ${b.sp.length>4?"zwei":""}">${b.sp.map((e,t)=>`<div class="${n.f[t]?"ja_":"nein_"}"><b>${vt(t)}</b><i>${It(Sd(e))}</i><p>${n.f[t]?"Geschafft! + 20":`Nicht geschafft (${Math.min(bd(e),e.au[1])} von ${e.au[1]})`}</p></div>`).join("")}</div>`,"lang"),un([],[ht("Ins Finale",()=>{nn(),wd()},"gold")])},async wurf(){Tn.innerHTML="";let n=document.createElement("span");n.className="sag";let e=b.ph;n.textContent=e.sp||(e.sp=Yn("wurf",b.i));let t=[1,2,3,4,5,6].map(i=>{let s=document.createElement("button");return s.className="d",s.textContent=i,s.onclick=()=>{ft||(As(),nn(),[...Tn.querySelectorAll(".d")].forEach(r=>r.classList.toggle("a",r==s)),b.ph={k:"lauf",r:i},Ts(),Co.lauf(b.ph))},s});un([n,...t],[...fm(),...b.auftr&&b.sp[b.i].au?[ht("Auftrag",bM)]:[],ht("Men\xFC",NM)]),Tn.prepend(n,...t),Tn.scrollWidth>Tn.clientWidth+1&&(n.innerHTML=`${vt(b.i)}, w\xFCrfle!`)},async lauf(n){ft=!0;let e=b.sp[b.i],t=qt[b.i];for(Io(),we("#schilder").innerHTML="";n.r!=0;){let i=e.o;if(n.r<0){if(e.t==0||e.t==4||e.t==7){if(e.t==0)break;e.t=3}else e.t--;n.r++,await gr(t,i,e.t);continue}if(e.t==3)return ft=!1,b.ph={k:"weg",r:n.r},yt();if(e.t==mM(i,e.t)){let s=ph(e).z[hM(i,e.t)?1:0];if(s<0)return ft=!1,Ts(),Sh(b.i);e.kn=s,e.o=b.netz.N[s].o,e.t=0,n.r--,e.orte=(e.orte||0)+1;let r=_n(e.o);e.gg.includes(r)||e.gg.push(r),await Pm(!0),await LM(t,e.o)}else e.t++,n.r--,await gr(t,i,e.t);is()}await An(200),ft=!1,rs(),Lm()},async weg(n){let e=b.sp[b.i],t=e.o,i=ph(e);i.z.forEach(a=>a>=0&&aa(b.netz.N[a].o+".jpg").catch(()=>{}));let s=Fi[t].tiles.length;[4,7].forEach((a,o)=>{let l=i.g==o?1:0;for(let y=a;y<(o?s:7);y++){let g=new _t(new rr(.66,.016,8,4).rotateX(Math.PI/2).rotateY(Math.PI/4),sM[l]);g.geometry.scale(1.32,1,1.32),g.position.copy(gi(t,y)).add(new N(0,.05,0)),ni.add(g),Pd.push(g)}let c=gi(t,a),h=gi(t,a+1).sub(c).multiplyScalar(.32),u=Tm(c.clone().add(h)),d=document.createElement("button");d.className="schild s"+l;let f=i.z[o]<0?"zum Tempel":aM[_n(b.netz.N[i.z[o]].o)];d.innerHTML=`<small><b>${l?"Gef\xE4hrlich":"Sicher"}</b> ${f}</small>${It(ns[i.k[o]].n)}<em>${l?"schwerer, 50 % mehr Edelsteine":"leichter, weniger \xDCberraschungen"}</em>`;let p=330;d.style.left=Math.max(60,Math.min($s-60-p,u[0]-(o?40:90)))+"px",d.style.top=u[1]+(n.y||0)-(c.z<gi(t,a==4?7:4).z?132:-38)+"px",d.onclick=()=>{ft||(As(),nn(),e.t=a,e.k=i.k[o],e.w=l,l?e.gef=(e.gef||0)+1:e.sich=(e.sich||0)+1,b.ph={k:"lauf",r:n.r-1},ft=!0,Io(),we("#schilder").innerHTML="",gr(qt[b.i],t,a).then(()=>{ft=!1,Co.lauf(b.ph)}))},we("#schilder").append(d)});let r=document.createElement("span");r.className="sag",r.innerHTML=`${vt(b.i)}, welchen Weg nimmst du? Noch ${n.r} ${n.r==1?"Schritt":"Schritte"}.`,un([],fm()),Tn.prepend(r)},async frage(n){let e=n.q,t=n.kat,i=n.r[n.n],s=n.fin,r=e[1],a=t=="flagge"?r.match(/^\S+/)[0]:"";Wn(`<div class="ob"><span>${It(ns[t].n)}</span><span>${s?gn()=="kugel"?`${n.s} ${n.s==1?"Feld":"Felder"}`:gn()=="waage"?`${mr[e[0]]}, Einsatz ${n.ein}`:mr[e[0]]:n.dop?`Doppelt oder nichts, ${mr[e[0]].toLowerCase()}`:`${mr[e[0]]}, ${mn(dd(e,n,0))}`}</span></div>${a?`<div class="fl">${a}</div>`:""}<h1 class="${To(r)} ${a?"mitfl":""}">${It(a?r.slice(a.length+1):r)}</h1>${pd("Antwort von "+vt(i))}`),we("#unten").innerHTML=s?`<div class="wer a"><b>${vt(i)} antwortet</b>${gn()=="waechter"?"Bei Falsch erlischt eine Fackel.":gn()=="waage"?`Richtig: ${mn(n.ein)} dazu. Falsch: weg damit.`:n.starr?"Richtig hei\xDFt: wieder frei!":"Bei Falsch bleibst du stehen."}</div>`:n.r.map((l,c)=>`<div class="wer ${c==n.n?"a":""} ${c<n.n?"aus":""}"><b>${c<n.n?`${vt(l)}: ${It(n.ans[c].t||"keine Antwort")}`:c==n.n?vt(l)+(c?" darf klauen":" antwortet"):"dann "+vt(l)}</b>${c<n.n?It(n.ans[c].s||"leider falsch"):n.dop?`Richtig: ${mn(n.dop*2)}. Falsch: gar nichts.`:mn(dd(e,n,c))}</div>`).join("");let o=l=>{nn();let c=!!l&&Qc(l,e[2].split(";"),MM(t)),h=b.sp[i];if(!c&&l&&h.joker&&!s)return h.joker=0,b.ph.hin=`Falsch, aber der Talisman von ${h.n} rettet einen zweiten Versuch!`,Wt.schlecht(),Ts(),yt();n.ans.push({t:l,ok:c,s:c||s?"":Yn(l?"kurz":"passt")}),c||(h[l?"falsch":"weiss"]=(h[l?"falsch":"weiss"]||0)+1),n.hin="",c?Wt.gut():Wt.schlecht(),c||n.n+1>=n.r.length?b.ph={...n,k:"loes"}:n.n++,yt()};n.hin&&we("#unten").insertAdjacentHTML("afterbegin",`<div class="hin">${It(n.hin)}</div>`),md(o),un([ht("Frage ist Quatsch",()=>{nn(),wo[ca(e)]=1,Xn("quatsch",wo);let l=Di(t,!1,e[0]);b.ph={...n,q:l.q,kat:l.k,n:0,ans:[],hin:""},yt()})],[ht("Wei\xDF ich nicht",()=>o(""))])},async loes(n){let e=n.q,t=n.fin,i=n.ans.findIndex(c=>c.ok),s=i<0?-1:n.r[i],r=n.sp;if(!r){if(i<0)r=n.r.length>1?Yn(n.ans.every(c=>!c.t)?"weissnicht":"keiner",n.r[0]):Yn("falsch",n.r[0]);else if(i>0)r=Yn("klau",s);else{let c=b.sp[s].serie+1;r=c>=5&&c%5==0?Yn("serie5",s):c>=3&&c%3==0?Yn("serie3",s):Yn("richtig",s)}n.dop?r=Yn(i<0?"dopweg":"dopgut",n.r[0]):i!=0&&b.sp[n.r[0]].pech>=2&&Math.random()<.7&&(r=Yn("pech3",n.r[0])),n.sp=r}let a=e[2].split(";")[0].replace(/^=/,""),o=s>=0&&!t&&b.sp[s].mal||1,l=i<0?0:n.dop?n.dop*2:Math.round(dd(e,n,i)*o);Wn(`<div class="ob"><span>${It(ns[n.kat].n)}</span><span>${i<0?"Niemand":vt(s)}${t||i<0?"":" + "+mn(l)}</span></div><p class="fr2">${It(e[1])}</p><h1 class="lo ${To(a)}">${It(a)}</h1><p class="spruch">${It(r)}</p>`,i<0?"rot":"gruen"),we("#unten").innerHTML=n.ans.map((c,h)=>`<div class="wer ${c.ok?"a":"aus"}"><b>${vt(n.r[h])}: ${It(c.t||"keine Antwort")}</b><button data-j="${h}">${c.ok?"Z\xE4hlt nicht":"Z\xE4hlt doch"}</button></div>`).join(""),we("#unten").querySelectorAll("button").forEach(c=>c.onclick=()=>{nn();let h=+c.dataset.j,u=n.ans[h];u.ok=!u.ok,n.sp="",u.ok&&n.ans.forEach((d,f)=>{f!=h&&(d.ok=!1)}),!u.ok&&n.n+1<n.r.length&&h==n.ans.length-1&&(n.n=h+1,b.ph={...n,k:"frage"}),yt()}),un([],[...i==0&&!t&&!n.dop&&!n.neinD?[ht("Doppelt oder nichts",()=>{nn();let c=b.sp[s],h=Di(n.kat,!1,Math.min(3,e[0]+1));c.mal=0,b.ph={k:"frage",kat:h.k,q:h.q,r:[s],n:0,ans:[],dop:l},yt()})]:[],ht("Weiter",async()=>{nn();let c=n.r[0];if(!t){if(i==0?(b.sp[c].serie++,b.sp[c].pech=0,b.sp[c].ok++):(b.sp[c].serie=0,n.dop||b.sp[c].pech++),i>0&&b.sp[s].klau++,i>=0){b.sp[s].mal=0,Jn.innerHTML="",Tn.innerHTML="",ft=!0,In(s,l),is();{let u=b.sp[s];(u.th=u.th||[]).includes(n.kat)||u.th.push(n.kat),e[0]==3&&(u.schwer=(u.schwer||0)+1),n.dop&&(u.dopg=(u.dopg||0)+1),u.serm=Math.max(u.serm||0,u.serie)}qt[s].g.visible&&(qt[s].spiele(ji,1.6),s!=c&&qt[c].spiele(Mo,1.6),await An(1600)),ft=!1}else qt[c].g.visible&&(Jn.innerHTML="",Tn.innerHTML="",ft=!0,qt[c].spiele(Mo,1.3),await An(1250),ft=!1);return lh()}if(gn()=="waechter")return CM(c,i==0);if(gn()=="waage")return PM(c,i==0,n.ein);let h=b.fin;if(i==0){let u=n.s;h.starr[c]&&(h.starr[c]=!1,h.pos[c]=Math.max(h.pos[c],Math.floor(h.stein))),Jn.innerHTML="",Tn.innerHTML="",ft=!0,rs();for(let d=0;d<u&&h.pos[c]<15;d++)h.pos[c]++,await gr(qt[c],"fin",h.pos[c]);ft=!1}IM()},"gold")])},async schaetz(n){let e=n.r[n.n],t=n.q;if(!n.auf){Wn(`<div class="ob"><span>${n.fin?"Sch\xE4tzen im Tempel":n.duell?"Das Duell":"Sch\xE4tzfrage f\xFCr alle"}</span><span>${n.n+1} von ${n.r.length}</span></div><h1>${vt(e)} ist dran</h1><p class="fr2">${n.n?`Der Tipp von ${vt(n.r[n.n-1])} ist sicher verwahrt. Gib das iPad weiter.`:"Tippt verdeckt und nacheinander. Die anderen schauen kurz weg."}</p>`),un([],[ht("Ich bin bereit",()=>{n.auf=1,yt()},"gold")]);return}Wn(`<div class="ob"><span>${It(ns[n.kat].n)}</span><span>Sch\xE4tzfrage</span></div><h1 class="${To(t[1])}">${It(t[1])}</h1>${pd("Tipp von "+vt(e),1)}`),we("#unten").innerHTML=n.r.map((i,s)=>`<div class="wer ${s==n.n?"a":s<n.n?"aus":""}"><b>${vt(i)}</b>${s<n.n?"hat getippt":s==n.n?"tippt gerade":"wartet"}</div>`).join(""),md(i=>{let s=jp(i);if(s===null){we("#ein").value="",we("#ein").placeholder="Bitte eine Zahl eingeben";return}nn(),n.ans.push(s),n.auf=0,n.n++,n.n>=n.r.length&&(b.ph={...n,k:"alle"}),yt()}),un([ht("Frage ist Quatsch",()=>{nn(),wo[ca(t)]=1,Xn("quatsch",wo);let i=Di(n.kat,!0);b.ph={...n,q:i.q,kat:i.k,n:0,ans:[],auf:0},yt()})],[])},async alle(n){Wn('<div class="ob"><span>Sch\xE4tzfrage</span><span></span></div><h1>Alle haben getippt!</h1><p class="fr2">Jetzt gibt es kein Zur\xFCck mehr. Na gut, doch: unten links.</p>'),un([],[ht("Zur \xDCbersicht",()=>{b.ph={...n,k:"ueber"},yt()},"gold")])},async ueber(n){gd(n,!1),un([],[ht("Wer hat gewonnen?",()=>{b.ph={...n,k:"sieg",neu:1},yt()},"gold")])},async sieg(n){let e=n.q[2],t=n.ans.map(c=>Math.abs(c-e)),i=Math.min(...t),s=Math.abs(e)*n.q[3]/100+1e-9,r=n.r.filter((c,h)=>t[h]==i),a=n.r.filter((c,h)=>t[h]<=s&&t[h]>i);n.neu?(ft=!0,await gd(n,!0),ft=!1,n.neu=0,Wt.gut()):gd(n,!0,1);let o=i<1e-9,l=n.m||1;we("#urteil").innerHTML=`<h2>${r.map(vt).join(" und ")} ${n.fin&&gn()=="bruecke"?`${r.length>1?"rennen":"rennt"} ${o?4:3} Felder weit`:`${r.length>1?"gewinnen":"gewinnt"}${n.fin?" 2 Felder":" "+mn(n.duell?5:(o?15:10)*l)}`}!</h2><p>${n.sp||(n.sp=o?"Exakt richtig! "+Yn("nah"):i<=s?Yn("knapp").replace("{d}",Po(i)):Yn("weit"))}${a.length&&!n.fin&&!n.duell?` ${a.map(vt).join(" und ")} ${a.length>1?"waren":"war"} auch nah dran: je ${mn(4*l)}.`:""}${n.fin&&gn()=="bruecke"?EM(n,r):""}</p>`,un([],[ht("Weiter",async()=>{if(nn(),Jn.innerHTML="",Tn.innerHTML="",ft=!0,n.fin&&gn()=="bruecke")return RM(n,r,o);if(n.fin){let c=b.fin;for(let h of r){c.starr[h]&&(c.starr[h]=!1,c.pos[h]=Math.max(c.pos[h],Math.floor(c.stein))),rs();for(let u=0;u<2&&c.pos[h]<15;u++)c.pos[h]++,await gr(qt[h],"fin",c.pos[h])}return ft=!1,Om(!0)}if(n.duell){if(r.length==1){let c=n.r.find(h=>h!=r[0]);In(r[0],Math.max(2,-In(c,-5))),b.sp[r[0]].duell=(b.sp[r[0]].duell||0)+1,qt[r[0]].spiele(ji,1.7),qt[c].spiele(Mo,1.7)}}else r.forEach(c=>{In(c,(o?15:10)*l),b.sp[c].schaetz++,qt[c].spiele(ji,1.7)}),a.forEach(c=>In(c,4*l));is(),await An(1500),ft=!1,lh()},"gold")])},async liste(n){let e=xd[n.t],t=n.leb[n.n];Wn(`<div class="ob"><span>Reihum, bis keiner mehr kann</span><span>${n.w.length} genannt</span></div><h1 class="${To(n.t)}">${It(n.t)}</h1>${n.frag?`<p class="fr2">\u201E${It(n.frag)}\u201C kenne ich nicht. Gibt es das? Die anderen entscheiden.</p><div class="ja"></div>`:pd(vt(t)+" ist dran")}<div class="wolke">${n.w.slice(-22).map(r=>`<span>${It(r)}</span>`).join("")}</div>`,"lang"),n.hin&&we(".tafel").insertAdjacentHTML("beforeend",`<p class="spruch">${It(n.hin)}</p>`),we("#unten").innerHTML=n.r.map(r=>`<div class="wer ${r==t?"a":n.leb.includes(r)?"":"aus"}"><b>${vt(r)}</b>${n.leb.includes(r)?"noch dabei":"raus"}</div>`).join("");let i=r=>{n.hin=r,n.leb.splice(n.n,1),n.n>=n.leb.length&&(n.n=0),Wt.schlecht(),n.leb.length<=1&&(b.ph={...n,k:"listend"}),yt()},s=(r,a="")=>{n.w.push(r),n.hin=a,n.n=(n.n+1)%n.leb.length,Wt.stein(),yt()};if(n.frag){let r=n.frag;we(".ja").append(ht("Ja, das gibt es",()=>{nn(),n.frag="",s(r,"Einverstanden. Ich lerne ja noch.")},"gold"),ht("Nein, erfunden",()=>{nn(),n.frag="",i(`\u201E${r}\u201C? Netter Versuch, ${b.sp[t].n}.`)}))}else md(r=>{nn();let a=Li(r).replace(/ /g,""),o=null,l=99;for(let h of e)for(let u of h.split(";")){let d=Li(u).replace(/ /g,""),f=ed(d.length),p=a==d?0:jc(a,d,f);p<=f&&p<l&&(l=p,o=h.split(";")[0])}if(l>0&&!o){let h=e.find(u=>Qc(r,u.split(";")));h&&(o=h.split(";")[0])}let c=o||r;if(n.w.some(h=>Li(h)==Li(c)))return i(`\u201E${c}\u201C hatten wir schon. ${b.sp[t].n} ist raus.`);if(o)return s(o);n.frag=r,yt()});un([],n.frag?[]:[ht("Mir f\xE4llt nichts mehr ein",()=>{nn(),i(Yn("raus",t))})])},async listend(n){let e=n.leb[0],t=Math.round(Math.min(16,5+n.w.length)*(n.m||1));Wn(`<div class="ob"><span>${It(n.t)}</span><span>${n.w.length} genannt</span></div><h1>${vt(e)} bleibt \xFCbrig!</h1><p class="spruch">${It(n.hin||"")} ${mn(t)} f\xFCr das beste Ged\xE4chtnis.</p>`,"gruen"),un([],[ht("Weiter",async()=>{nn(),Jn.innerHTML="",Tn.innerHTML="",ft=!0,In(e,t),b.sp[e].listg=(b.sp[e].listg||0)+1,qt[e].spiele(ji,1.6),is(),await An(1500),ft=!1,lh()},"gold")])},async ereignis(n){let[e,t,i]=nd[n.e],s=b.i,r=b.sp.map(h=>h.g),a=r.indexOf(Math.max(...r)),o=r.indexOf(Math.min(...r)),l=b.sp.length,c="";i.ich&&(c=`${vt(s)}: ${i.ich>0?"+":"\u2212"} ${mn(Math.abs(i.ich))}`),i.alle&&(c=`Alle: ${i.alle>0?"+":"\u2212"} ${mn(Math.abs(i.alle))}`),i.klau&&(c=a==s?"Du bist selbst am reichsten. Du beklaust dich, ohne es zu merken.":`${vt(s)} nimmt ${vt(a)} bis zu ${mn(i.klau)} ab`),i.schritt&&(c=i.schritt>0?`${i.schritt} Felder vor`:`${-i.schritt} Felder zur\xFCck`),i.mal&&(c=i.mal>1?"N\xE4chste richtige Antwort z\xE4hlt doppelt":"N\xE4chste richtige Antwort z\xE4hlt halb"),i.proz&&(c=`${vt(s)}: ${i.proz>0?"+":"\u2212"} ${mn(Math.max(1,Math.round(b.sp[s].g*Math.abs(i.proz)/100)))}`),i.robin&&(c=`${vt(a)} gibt ${vt(o)} bis zu ${mn(i.robin)}`),i.zahl&&(c=i.zahl>0?`${vt(s)} zahlt jedem ${mn(i.zahl)}`:`Jeder schenkt ${vt(s)} ${mn(-i.zahl)}`),i.joker&&(c="Ein zweiter Versuch, wenn du ihn brauchst"),Wn(`<div class="ob"><span>Der Dschungel mischt mit</span><span></span></div><h1>${It(e)}</h1><p class="fr2">${It(t)}</p><p class="spruch">${c}</p>`),un([],[ht("Na gut",async()=>{nn(),Jn.innerHTML="",Tn.innerHTML="";let h=b.sp[s];if(h.ereig=(h.ereig||0)+1,ft=!0,i.ich&&In(s,i.ich),i.alle&&b.sp.forEach((u,d)=>In(d,i.alle)),i.klau&&a!=s&&In(s,-In(a,-i.klau)),i.mal&&(h.mal=i.mal),i.proz&&In(s,Math.sign(i.proz)*Math.max(1,Math.round(h.g*Math.abs(i.proz)/100))),i.robin&&a!=o&&In(o,-In(a,-i.robin)),i.zahl&&b.sp.forEach((u,d)=>{d!=s&&(i.zahl>0?In(d,-In(s,-i.zahl)):In(s,-In(d,i.zahl)))}),i.joker&&(h.joker=1),is(),i.schritt||await An(1300),ft=!1,i.schritt)return b.ph={k:"lauf",r:i.schritt},h.still=1,Co.lauf(b.ph);lh()},"gold")])},async finstart(){let n=b.sp.length,e=gn(),t=s=>`Euer Vorteil durch Edelsteine: ${b.sp.map((r,a)=>`${vt(a)} ${s(a)}`).join(", ")}`,i={kugel:["Der Tempel st\xFCrzt ein!","Endlich am Ziel, und dann das. Hinter euch rollt eine Steinkugel los, 15 Felder vor euch liegt der Ausgang. Leichte Frage: 1 Feld. Mittlere: 2. Schwere: 3. Wen die Kugel erwischt, der erstarrt bis zur n\xE4chsten richtigen Antwort.",`Euer Vorsprung: ${b.sp.map((s,r)=>`${vt(r)} ${b.fin.pos[r]}`).join(", ")}`,"Lauft!"],bruecke:["Die Br\xFCcke rei\xDFt!","Der Schatz liegt auf der anderen Seite der Schlucht, und die Seile halten nicht mehr lange. Hier wird nur gesch\xE4tzt, alle zugleich. Wer am n\xE4chsten dran ist, rennt 3 Felder, bei einem Volltreffer 4. "+(n>2?"Alle anderen gehen 1 Feld. Wer am weitesten daneben liegt, rutscht 1 zur\xFCck.":"Der andere bleibt stehen."),`Euer Vorsprung: ${b.sp.map((s,r)=>`${vt(r)} ${b.fin.pos[r]}`).join(", ")}`,"R\xFCber da!"],waechter:["Der W\xE4chter erwacht!","Es ist Nacht im Tempel. Der steinerne W\xE4chter l\xE4sst nur einen vorbei, und zwar den mit dem letzten Licht. Jede falsche Antwort l\xF6scht eine Fackel. Die Fragen werden immer schwerer.",`Eure Fackeln: ${b.sp.map((s,r)=>`${vt(r)} ${Md((b.fin.leb||[])[r])}`).join(" &nbsp; ")}`,"Ins Dunkel!"],waage:["Die goldene Waage","Jetzt z\xE4hlen eure Edelsteine selbst. In jeder Runde erfahrt ihr zuerst das Thema und legt dann etwas auf die Waage. Richtig verdoppelt den Einsatz, falsch ist er weg. "+b.fin.max+" Runden, dann gewinnt der schwerste Sack.",`In den S\xE4cken: ${b.sp.map((s,r)=>`${vt(r)} ${s.g}`).join(", ")}`,"Lasst uns wiegen!"]}[e];Wn(`<div class="ob"><span>Finale</span><span>${os[e].n}</span></div><h1>${i[0]}</h1><p class="fr2">${i[1]}</p><p class="spruch">${i[2]}</p>`,"lang"),e=="waechter"||e=="waage"?Wt.flug():Wt.donner(),un([],[ht(i[3],()=>{if(nn(),e=="bruecke")return Fm();e=="waechter"?b.ph=Td():e=="waage"?b.ph=Um():b.ph={k:"finwahl"},yt()},"gold")])},async wzug(n){let e=b.fin;gm(t=>Md(e.leb[t])),Jn.innerHTML=`<div class="setz"><small>Runde ${e.r}, ${mr[n.l].toLowerCase()}${e.r>6?", Fehler kosten jetzt 2 Fackeln":""}</small><h2>${vt(b.i)}, w\xE4hle dein Thema</h2></div>`,un([],n.t.map(t=>ht(It(ns[t].n),()=>{nn();let i=Di(t,!1,n.l);b.ph={k:"frage",kat:i.k,q:i.q,r:[b.i],n:0,ans:[],fin:1,s:0},yt()},"gold")))},async gwette(n){let e=b.fin,t=b.sp[b.i].g,i=Math.max(10,t),s=[["Vorsichtig",Math.max(5,Math.round(i/4))],["Halb und halb",Math.max(8,Math.round(i/2))],["Alles",i]];gm(r=>Po(b.sp[r].g)),Jn.innerHTML=`<div class="setz"><small>${e.r>e.max?"Stechen":`Runde ${e.r} von ${e.max}`}, ${mr[n.l].toLowerCase()}</small><h2>${It(ns[n.kat].n)}</h2><p>${vt(b.i)}, wie viel legst du auf die Waage? Du hast ${mn(t)}.${t<10?" Der Tempel leiht dir bis zu 10.":""}</p></div>`,un([],s.map(([r,a],o)=>ht(`${r}: ${a}`,()=>{nn();let l=Di(n.kat,!1,n.l);b.ph={k:"frage",kat:l.k,q:l.q,r:[b.i],n:0,ans:[],fin:1,s:0,ein:a},yt()},o<2?"":"gold")))},async finwahl(){let n=b.fin,e=document.createElement("span");e.className="sag",e.innerHTML=`${vt(b.i)}${n.starr[b.i]?" ist erstarrt!":", wie mutig bist du? Noch "+(15-n.pos[b.i])+" bis zum Ausgang."}`,un([e],[1,2,3].map(t=>ht(`${mr[t]} +${t}`,()=>{nn();let i=yr.filter(r=>bs(r,!1,t).length>4),s=Di(vi(i),!1,t);b.ph={k:"frage",kat:s.k,q:s.q,r:[b.i],n:0,ans:[],fin:1,s:t,starr:n.starr[b.i]},yt()},"gold"))),n.gesehen||(n.gesehen=1)},async ende(n){let e=n.rang,t=e[0];wM(e),Wt.sieg(),Am(qt[t],26);let i=[],s=(r,a)=>{let o=Math.max(...b.sp.map(l=>l[r]));if(o>0){let l=b.sp.findIndex(c=>c[r]==o);i.push(`${a}: ${vt(l)} (${o})`)}};s("ok","Meiste eigene Fragen"),s("klau","Gr\xF6\xDFter Dieb"),s("schaetz","Bestes Augenma\xDF"),Wn(`<div class="ob"><span>${os[gn()].e}</span><span></span></div><h1>${vt(t)} ${{kugel:"entkommt",bruecke:"ist dr\xFCben",waechter:"bringt das Licht nach drau\xDFen",waage:"gewinnt den Schatz"}[gn()]}!</h1><p class="fr2">${e.map((r,a)=>`${a+1}. ${vt(r)}, ${gn()=="waage"?"":gn()=="waechter"?(b.fin.leb[r]>0?"Fackel brennt":"erloschen in Runde "+b.fin.tod[r])+", ":`Feld ${Math.min(Fi[yh()].tiles.length-1,b.fin.pos[r])}, `}${mn(b.sp[r].g)}`).join("<br>")}</p><p class="spruch">${i.join(" \xB7 ")}</p>`,"lang gruen"),un([],[ht("Zur Siegerehrung",()=>{nn(),b.ph={k:"ehrung",rang:e,titel:AM(e)},yt()},"gold")])},async zeitung(n){Wt.flug();let e=b.sp.map((t,i)=>i).sort((t,i)=>b.sp[i].g-b.sp[t].g);Wn(`<div class="ob"><span>Dschungel-Nachrichten</span><span>Ausgabe ${Math.floor(b.runde/5)}, kostenlos und unabh\xE4ngig</span></div><h1 class="s">${It(n.z[0])}</h1><p class="fr2">${It(n.z[1])}</p><p class="spruch">${It(n.z[2])}</p>`,"lang"),we("#unten").innerHTML=e.map((t,i)=>`<div class="wer ${i?"":"a"}"><b>${i+1}. ${vt(t)}</b>${mn(b.sp[t].g)}</div>`).join(""),un([],[ht("Weiter geht\u2019s",()=>{nn(),b.ph={k:"wurf"},yt()},"gold")])},async ehrung(n){let e=n.titel.length;Wt.sieg(),Wn(`<div class="ob"><span>Die gro\xDFe Siegerehrung</span><span>${mm(b.sp[n.rang[0]].n)>1?`${mm(b.sp[n.rang[0]].n)}. Sieg f\xFCr ${vt(n.rang[0])}`:"Alles streng wissenschaftlich"}</span></div><div class="ehre ${e>5?"zwei":""}">${n.titel.map(([t,i,s])=>`<div><b>${vt(t)}</b><i>${It(i)}</i>${e>5?"":`<p>${It(s)}</p>`}</div>`).join("")}</div>`,"lang"),un([],[ht("Ruhmeshalle",Fd),ht("Neues Spiel",()=>{b=null,Ni=[],Xn("stand",null),Xn("hist",[]),Ud()},"gold")])}},gh=[[n=>`Klaue ${n} Fragen`,3,n=>n.klau],[n=>`Gewinne ${n} Sch\xE4tzfragen`,4,n=>n.schaetz],[n=>`Beantworte ${n} eigene Fragen richtig`,7,n=>n.ok],[n=>`Besuche ${n} verschiedene Gegenden`,7,n=>n.gg.length],[n=>`Gewinne ${n}-mal \u201EDoppelt oder nichts\u201C`,2,n=>n.dopg||0],[n=>`Geh ${n}-mal den gef\xE4hrlichen Weg`,7,n=>n.gef||0],[n=>`Geh ${n}-mal den sicheren Weg`,7,n=>n.sich||0],[n=>`Beantworte ${n} eigene Fragen in Folge richtig`,3,n=>n.serm||0,1],[n=>`Hab irgendwann ${n} Edelsteine im Sack`,90,n=>n.maxg||0],[n=>`Beantworte ${n} schwere Fragen richtig`,3,n=>n.schwer||0],[n=>`Punkte in ${n} verschiedenen Themen`,7,n=>(n.th||[]).length],[n=>`Lande ${n}-mal auf einem Ereignis`,5,n=>n.ereig||0]],Sd=n=>gh[n.au[0]][0](n.au[1]),bd=n=>gh[n.au[0]][2](n);function SM(){let n=b.netz.S*7/133,e=gh.map((t,i)=>i).sort(()=>Math.random()-.5);b.sp.forEach((t,i)=>{let s=e[i%e.length],[,r,,a]=gh[s];t.au=[s,a?r:Math.max(2,Math.round(r*n*(r>50?.2:1)/(r>50?.2:1)))],s==3&&(t.au[1]=Math.min(8,t.au[1]))})}function bM(){let n=b.sp[b.i],e=document.createElement("div");e.id="ruhm",e.innerHTML=`<div class="kasten"><h1>${It(n.n)}, nur f\xFCr dich!</h1><p>Alle anderen schauen weg.</p><div class="knoepfe"></div></div>`;let t=we(".knoepfe",e);t.append(ht("Zeigen",()=>{we("p",e).innerHTML=`<b>${It(Sd(n))}</b><br>Bisher: ${Math.min(bd(n),n.au[1])} von ${n.au[1]}`,t.firstChild.remove(),t.prepend(ht("Verstecken",()=>e.remove(),"gold"))},"gold"),ht("Schlie\xDFen",()=>e.remove())),we("#stage").append(e)}var _h=n=>n.trim().toLowerCase(),Nd=()=>{let n=xi("ruhm",[]);return Array.isArray(n)?n:[]};function wM(n){let e=Nd().filter(t=>t.id!=b.seed);e.push({id:b.seed,d:Date.now(),art:gn(),sp:n.map(t=>{let i=b.sp[t];return{n:i.n,g:i.g,ok:i.ok,klau:i.klau,schaetz:i.schaetz}})}),Xn("ruhm",e.sort((t,i)=>t.d-i.d).slice(-300))}var mm=n=>Nd().filter(e=>_h(e.sp[0].n)==_h(n)).length;function Fd(){let n=Nd(),e=document.createElement("div");e.id="ruhm";let t={};n.forEach(a=>a.sp.forEach((o,l)=>{let c=t[_h(o.n)]=t[_h(o.n)]||{n:o.n,s:0,t:0};c.n=o.n,c.t++,l||c.s++}));let i=Object.values(t).sort((a,o)=>o.s-a.s||a.t-o.t),s=(a,o,l)=>{let c=null;return n.forEach(h=>h.sp.forEach(u=>{(u[a]||0)>(c?c[a]:0)&&(c=u)})),c?`<p>${o}: <b>${It(c.n)}</b>, ${l(c[a])}</p>`:""};e.innerHTML=`<div class="kasten"><h1>Ruhmeshalle</h1>${n.length?`<div class="rz"><div><h2>Siege</h2>${i.slice(0,8).map((a,o)=>`<p class="${o?"":"g"}"><b>${It(a.n)}</b><span>${a.s} von ${a.t}</span></p>`).join("")}</div><div><h2>Letzte Spiele</h2>${n.slice(-6).reverse().map(a=>`<p><b>${It(a.sp[0].n)}</b><span>${os[a.art]?os[a.art].n:""}, ${new Date(a.d).toLocaleDateString("de-DE",{day:"numeric",month:"numeric",year:"2-digit"})}</span></p>`).join("")}</div></div><h2>Rekorde in einem Spiel</h2><div class="rk">${s("g","Schwerster Sack",mn)}${s("ok","Meiste eigene Fragen",a=>a+" richtig")}${s("klau","Frechster Dieb",a=>a+"-mal geklaut")}${s("schaetz","Bestes Augenma\xDF",a=>a+(a>1?" Sch\xE4tzrunden":" Sch\xE4tzrunde"))}</div>`:'<p class="leer">Noch ist alles leer und voller Spinnweben. Wer hier zuerst steht, steht f\xFCr immer hier.</p>'}<div class="knoepfe"></div></div>`;let r=ht("Schlie\xDFen",()=>e.remove(),"gold");n.length&&!b&&we(".knoepfe",e).append(ht("Leeren",()=>{if(e.dataset.s){Xn("ruhm",[]),e.remove(),Fd();return}e.dataset.s=1,we(".knoepfe .bt",e).textContent="Wirklich alles l\xF6schen?"})),we(".knoepfe",e).append(r),we("#stage").append(e)}function TM(){let n=b.sp,e=[...n].sort((f,p)=>p.g-f.g),t=e[0],i=e.at(-1),s=[...n].sort((f,p)=>p.klau-f.klau)[0],r=[...n].sort((f,p)=>(p.falsch||0)-(f.falsch||0))[0],a=vi(n).n,o=t.g-i.g,l=[];o>0&&l.push([`${t.n} f\xFChrt und l\xE4sst es alle wissen`,`Mit ${mn(t.g)} im Sack ist auch die Laune gestiegen. Der Rest der Gruppe spricht von einer \u201Eschwierigen Phase\u201C.`],[`Schwerer Sack: ${t.n} klagt \xFCber R\xFCcken`,`\u201EReichtum tut weh\u201C, hei\xDFt es aus dem Umfeld. \xC4rzte raten zum Verschenken. ${t.n} r\xE4t ab.`],[`${i.n} k\xFCndigt gro\xDFe Aufholjagd an`,`Der R\xFCckstand betr\xE4gt ${mn(o)}. Experten sprechen von einem Plan. ${i.n} spricht von Keksen.`],[`${t.n} plant angeblich schon die Siegesrede`,"Erste Entw\xFCrfe liegen der Redaktion vor. Sie sind lang. Sehr lang."],[`Umfrage: Neun von zehn Affen setzen auf ${i.n}`,"Der zehnte Affe hat die Umfrage aufgegessen."]),o>0&&o<=8&&l.push(["So eng war es noch nie",`Nur ${mn(o)} trennen Platz eins vom Schluss. Im Dschungel werden Fingern\xE4gel gekaut, auch fremde.`]),o||l.push(["Gleichstand! Langweilig oder spannend?","Alle haben gleich viel. Der Kommunismus l\xE4sst gr\xFC\xDFen, die Edelsteine sind nur sch\xF6ner."]),s.klau>1&&l.push([`Diebstahlserie: Spur f\xFChrt zu ${s.n}`,`${s.klau} F\xE4lle sind bereits aktenkundig. Der Verdacht: Zuh\xF6ren. ${s.n} weist alles zur\xFCck und beh\xE4lt alles.`],[`${s.n} er\xF6ffnet Laden f\xFCr gebrauchte Edelsteine`,`Woher die Ware kommt, will ${s.n} nicht sagen. \u201EGefunden\u201C sei das falsche Wort.`]),(r.falsch||0)>2&&l.push([`${r.n} erfindet die Welt neu`,`Schon ${r.falsch} v\xF6llig eigene Antworten. Ein Verlag hat Interesse, allerdings die Abteilung f\xFCr M\xE4rchen.`]),l.push([`Affe gibt Interview: \u201E${a} schuldet mir eine Banane\u201C`,`${a} wollte sich dazu nicht \xE4u\xDFern. Die Banane ist weiterhin fl\xFCchtig.`],["Tempel meldet: Das Dach ist noch dicht","Bei den Besuchern sei man sich da nicht so sicher."],[`Krokodil beschwert sich \xFCber ${a}`,"Es geht um L\xE4rm, Trampeln und unh\xF6fliches Vorbeih\xFCpfen."],["Forscher finden 2.000 Jahre alten Einkaufszettel","Er lautet: Milch, Eier, Menschenopfer, Klopapier."],[`Papagei lernt neues Wort: \u201E${a}\u201C`,"Er benutzt es seither als Schimpfwort. Zoologen sind begeistert."],["Knabberzeug wird knapp","Die Redaktion bittet um einen Blick in die Schale. Einer muss aufstehen."]);let c=["Wetter: feucht, mit Aussicht auf Treibsand.","Wetter: sonnig, vereinzelt fallende Affen.","Verkehr: Stau auf der Liane 7 Richtung Tempel.","B\xF6rse: Edelsteine fest, Selbstvertrauen schwankend.","Horoskop: Heute gewinnt jemand. Die Sterne kichern.","Kleinanzeige: Kompass abzugeben, zeigt nur S\xFCden.","Rezept des Tages: Banane. Sch\xE4len, fertig.","Sport: Faultier verpasst knapp den Bus von gestern.","Wetter: morgen gleich, nur mit mehr M\xFCcken.","Lottozahlen: verloren gegangen. Wie immer."];b.zg=b.zg||[];let h=(f,p)=>{let y=f.filter(m=>!b.zg.includes(p(m))),g=vi(y.length?y:f);return b.zg.push(p(g)),b.zg.length>24&&b.zg.shift(),g},u=f=>f[0].replace(new RegExp(n.map(p=>p.n.replace(/[^\p{L}\p{N} ]/gu,".")).filter(Boolean).join("|"),"g"),"#"),d=h(l,u);return[d[0],d[1],h(c,f=>f)]}function AM(n){let e=b.sp.length,t={},i=a=>b.sp.map(o=>o[a]||0),s=[["klau",a=>["Die goldene Elster",`${a}-mal bei anderen zugegriffen. Reue: keine.`]],["schaetz",a=>["Das Ma\xDFband auf zwei Beinen",`${a} gewonnene ${a>1?"Sch\xE4tzrunden":"Sch\xE4tzrunde"}. Bitte k\xFCnftig alle M\xF6bel ausmessen.`]],["falsch",a=>["Der Preis f\xFCr freie Erfindung",a>1?`${a} falsche Antworten, jede davon ein Unikat.`:"Nur eine falsche Antwort, aber was f\xFCr eine."]],["ok",a=>["Das wandelnde Lexikon",a>1?`${a} eigene Fragen gewusst. Und keine davon verschwiegen.`:"Eine eigene Frage gewusst. Mehr als alle anderen!"]],["weiss",a=>["Der Orden des edlen Schweigens",`${a}-mal \u201EWei\xDF ich nicht\u201C. So viel Ehrlichkeit ist selten.`]],["g",a=>["Die Schatztruhe",`${a} Edelsteine im Sack. Der R\xFCcken meldet sich morgen.`]]];for(let[a,o]of s){let l=i(a),c=Math.max(...l);if(c<1||l.filter(u=>u==c).length==e)continue;let h=l.findIndex((u,d)=>u==c&&!t[d]);h>=0&&(t[h]=o(c))}let r=[["Der Preis f\xFCrs gute Aussehen","Fachlich unauff\xE4llig, aber was f\xFCr eine Ausstrahlung."],["Die goldene Keksdose","Nicht immer richtig, aber nie hungrig."],["Die Medaille f\xFCr gute Laune","Ohne dich w\xE4re es hier drin ganz sch\xF6n steinig gewesen."],["Der Entdeckerhut","Hat den Weg gefunden. Irgendwann."],["Das stille Wasser","Sehr tief. Vielleicht auch nur still."],["Die Pokerfeder","Bis zuletzt wusste keiner, ob da ein Plan war."],["Der Affenfl\xFCsterer-Pokal","Die Affen fragen schon, wann ihr wiederkommt."],["Das Gl\xFCckskeks-Diplom","Bestanden mit freundlichem Kopfnicken."],["Der Sofa-Oscar","F\xFCr die beste Leistung im Sitzen."],["Die Trostananas","Sie ist s\xFC\xDF, stachelig und absolut verdient."]].sort(()=>Math.random()-.5);return n.map(a=>[a,...t[a]||r.pop()])}function Lm(){let n=b.sp[b.i],e=n.still;n.still=0;let t=dM(n);e&&t=="ereignis"&&(t="frage");let i=uM(n),s=pM(n),r=b.sp.map((a,o)=>o).filter(a=>a!=b.i&&b.sp[a].kn==n.kn&&b.sp[a].t==n.t&&!(b.runde-(b.du[[a,b.i].sort().join()]??-9)<4));if(r.length&&!e){let a=vi(r),o=Di(i,!0);return b.du[[a,b.i].sort().join()]=b.runde,b.ph={k:"duell",a:b.i,b:a,kat:o.k,q:o.q},yt()}if(t=="frage"){let a=Di(i,!1,fM(n));b.ph={k:"frage",kat:a.k,q:a.q,r:Ro(b.i,Math.min(3,b.sp.length)),n:0,ans:[],m:s}}if(t=="schaetz"){let a=Di(i,!0);b.ph={k:"schaetz",kat:a.k,q:a.q,r:Ro(b.i),n:0,ans:[],auf:0,m:s}}if(t=="liste"){let a=Object.keys(xd).filter(c=>!b.lz.includes(c)),o=vi(a.length?a:Object.keys(xd));b.lz.push(o),b.lz.length>20&&b.lz.shift();let l=Ro(b.i);b.ph={k:"liste",t:o,r:l,leb:[...l],n:0,w:[],m:s}}if(t=="ereignis"){let a;do a=Math.floor(Math.random()*nd.length);while(b.le.includes(a));b.le.push(a),b.le.length>25&&b.le.shift(),b.ph={k:"ereignis",e:a}}yt()}function lh(){if(b.i=(b.i+1)%b.sp.length,b.i==0){if(b.runde++,b.zeit&&b.el>=b.zeit)return Sh(-1);if(b.runde>1&&b.runde%5==1)return b.ph={k:"zeitung",z:TM()},yt(!0)}if(!b.ruf){let n=b.netz.S>5&&b.sp.find(t=>ud(b,t)<=20),e=b.zeit&&b.zeit-b.el<=Math.min(900,b.zeit*.15);if(n||e)return b.ruf=1,b.ph={k:"ruf",w:n?n.n:""},yt(!0)}return b.ph={k:"wurf"},yt(!0)}function Sh(n){return b.ph={k:"tempel",e:n,v:Math.floor(Math.random()*99)},yt()}function wd(){let n=Math.max(1,...b.sp.map(r=>r.g)),e=b.sp.length,t=xr.includes(b.finArt)?b.finArt:"kugel",i=r=>b.sp.map(a=>Math.round(r*a.g/n)),s=b.fin={art:t,pos:i(t=="bruecke"?4:6),starr:b.sp.map(()=>!1),stein:-2,r:1};return t=="waechter"&&(s.leb=i(e>5?1:2).map(r=>r+2),s.vor=[...s.leb],s.tod=b.sp.map(()=>0)),t=="waage"&&(s.max=e>5?3:e>3?4:5,s.ord=[],s.z=0),b.i=0,b.ph={k:"finstart"},yt(!0)}var Dm=(n,e)=>{let t=yr.filter(s=>bs(s,!1,e).length>4),i=[];for(;i.length<n;){let s=vi(t);i.includes(s)||i.push(s)}return i};function gm(n){b.sp.forEach((e,t)=>{let i=qt[t].g.position,s=Tm(i.clone().add(new N(0,qt[t].g.scale.x*2.15,0))),r=document.createElement("div");r.className="wapp"+(t==b.i?" a":""),r.innerHTML=`${vt(t)}<b>${n(t)}</b>`,r.style.left=s[0]+"px",r.style.top=s[1]+"px",we("#schilder").append(r)})}var Nm=(n,e)=>{let t=n.q[2],i=n.ans.map(c=>Math.abs(c-t)),s=Math.max(...i),r=n.r.filter((c,h)=>i[h]==s),a=n.r.length,o=i.some(c=>c<1e-9),l={};return n.r.forEach(c=>l[c]=e.includes(c)?o?4:3:a<3?0:r.length==1&&r[0]==c?-1:1),l},EM=(n,e)=>{let t=Nm(n,e),i=n.r.filter(s=>t[s]==-1);return i.length?` ${vt(i[0])} rutscht 1 Feld zur\xFCck.`:""};function Fm(){let n=b.fin,e=Di(vi(yr),!0);return b.i=(n.r-1)%b.sp.length,b.ph={k:"schaetz",fin:1,kat:e.k,q:e.q,r:Ro(b.i),n:0,ans:[],auf:0},yt()}async function RM(n,e){let t=b.fin,i=Nm(n,e),s=Fi.finb.tiles.length-1;rs();for(let r of[...n.r].sort((a,o)=>i[a]-i[o])){let a=Math.sign(i[r]);for(let o=0;o<Math.abs(i[r]);o++)t.pos[r]=Math.max(0,t.pos[r]+a),t.pos[r]<=s&&(a>0||t.pos[r]>=0)&&await gr(qt[r],"finb",t.pos[r])}return rs(),is(),ft=!1,t.r++,t.pos.some(r=>r>=s)?(b.ph={k:"ende",rang:b.sp.map((r,a)=>a).sort((r,a)=>t.pos[a]-t.pos[r]||b.sp[a].g-b.sp[r].g)},yt()):(ft=!0,Wt.donner(),we("#stage").classList.add("beben"),ha(["Ein Seil rei\xDFt!","Die Bretter knirschen!","Das h\xE4lt nicht mehr lange!","Nicht nach unten schauen!"][t.r%4]),await An(1100),we("#stage").classList.remove("beben"),ft=!1,Fm())}var Td=()=>{let n=Math.min(3,1+Math.floor((b.fin.r-1)/2));return{k:"wzug",l:n,t:Dm(2,n)}};async function CM(n,e){let t=b.fin,i=()=>t.leb.map((a,o)=>a>0?o:-1).filter(a=>a>=0);Jn.innerHTML="",Tn.innerHTML="",e||(t.leb[n]=Math.max(0,t.leb[n]-(t.r>6?2:1)),Wt.aus(),is(),rs(),t.leb[n]?ha("Eine Fackel erlischt."):(t.tod[n]=t.r,ha(`${b.sp[n].n} steht im Dunkeln!`)),ft=!0,await An(1300),ft=!1);let s=t.leb.findIndex((a,o)=>o>n&&a>0);if(s>=0)return b.i=s,b.ph=Td(),yt();i().length||(t.vor.forEach((a,o)=>{a>0&&(t.leb[o]=1,t.tod[o]=0)}),ha("Alle im Dunkeln? Der W\xE4chter gibt euch noch ein Streichholz."),ft=!0,await An(1900),ft=!1);let r=i();return r.length==1?(b.i=r[0],b.ph={k:"ende",rang:b.sp.map((a,o)=>o).sort((a,o)=>(t.leb[o]>0)-(t.leb[a]>0)||t.tod[o]-t.tod[a]||b.sp[o].g-b.sp[a].g)},yt()):(t.r++,t.vor=[...t.leb],b.i=r[0],b.ph=Td(),yt())}function Um(){let n=b.fin;n.ord.length||(n.ord=b.sp.map((t,i)=>i).sort((t,i)=>b.sp[i].g-b.sp[t].g)),b.i=n.ord[n.z];let e=n.r==1?1:n.r>=n.max?3:2;return{k:"gwette",l:e,kat:Dm(1,e)[0]}}async function PM(n,e,t){let i=b.fin;if(Jn.innerHTML="",Tn.innerHTML="",ft=!0,In(n,e?t:-Math.min(t,b.sp[n].g)),e||Wt.aus(),is(),await An(1500),ft=!1,i.z++,i.z>=i.ord.length){let s=i.r>i.max;if(i.r++,i.z=0,i.ord=[],i.r>i.max){let r=b.sp.map((o,l)=>l).sort((o,l)=>b.sp[l].g-b.sp[o].g||b.sp[l].ok-b.sp[o].ok),a=r.filter(o=>b.sp[o].g==b.sp[r[0]].g);if(a.length<2||i.r>i.max+3)return b.i=r[0],b.ph={k:"ende",rang:r},yt();i.ord=a,ha("Gleichstand! Es geht ins Stechen."),ft=!0,await An(1500),ft=!1}}return b.ph=Um(),yt()}function IM(){if(b.i++,b.i>=b.sp.length)return b.i=0,Om(!1);b.ph={k:"finwahl"},yt()}async function Om(n){let e=b.fin;if(e.pos.some(t=>t>=15))return b.ph={k:"ende",rang:b.sp.map((t,i)=>i).sort((t,i)=>e.pos[i]-e.pos[t]||b.sp[i].g-b.sp[t].g)},yt();if(!n){ft=!0,rs(),Wt.donner(),we("#stage").classList.add("beben");let t=e.stein,i=Math.min(13.5,t+(e.r<4?1:e.r<7?1.5:2)),s=performance.now();await new Promise(a=>{let o=l=>{let c=Math.min(1,(l-s)/1500),h=c*c*(3-2*c);qs.position.copy(Cm(t+(i-t)*h)),c<1?requestAnimationFrame(o):a()};requestAnimationFrame(o)}),we("#stage").classList.remove("beben"),e.stein=i;let r=[];if(e.pos.forEach((a,o)=>{a<=i&&!e.starr[o]&&(e.starr[o]=!0,r.push(o))}),rs(),ft=!1,e.r++,r.length&&(Wt.schlecht(),ha(`${r.map(a=>b.sp[a].n).join(" und ")} ${r.length>1?"sind":"ist"} erstarrt!`),ft=!0,await An(1400),ft=!1),(e.r-1)%3==0){let a=Di(vi(yr),!0);return b.ph={k:"schaetz",fin:1,kat:a.k,q:a.q,r:Ro(0),n:0,ans:[],auf:0},yt()}}b.i=0,b.ph={k:"finwahl"},yt()}function ha(n){let e=document.createElement("div");e.className="meld",e.textContent=n,we("#stage").append(e),setTimeout(()=>e.remove(),2200)}function gr(n,e,t){let i=n.g.position.clone(),s=gi(e,t),r=n.g.scale.x,a=b.fin?.62:.84,o=(b.tempo||480)*(b.fin?.95:1.45);return _r=performance.now()+o,_i.visible=!1,n.zr=Math.atan2(s.x-i.x,s.z-i.z),new Promise(l=>{let c=performance.now(),h=u=>{let d=Math.max(0,Math.min(1,(u-c)/o));n.g.position.lerpVectors(i,s,d),n.g.scale.setScalar(r+(a-r)*d),d<1?requestAnimationFrame(h):(_i.position.copy(s),_i.position.y+=.03,_i.visible=!0,l())};requestAnimationFrame(h)})}async function LM(n,e){let t=gi(e,0),i=gi(e,1);n.g.position.set(t.x-(i.x-t.x)*.95,t.y,t.z-(i.z-t.z)*.95),n.fest(Math.atan2(i.x-t.x,i.z-t.z)),await gr(n,e,0)}async function gd(n,e,t){let i=n.q[2],s=[...n.ans,...e?[i]:[]],r=Math.min(...s),a=Math.max(...s),o=r>0&&a/r>25,l=v=>o?Math.log(v):v,c=l(r),h=l(a),u=v=>150+(h-c<1e-9?.5:(l(v)-c)/(h-c))*880,d=Math.min(...n.ans.map(v=>Math.abs(v-i))),f=/^In welchem Jahr/.test(n.q[1]),p=v=>f?String(Math.round(v)):Po(v),y=n.r.map((v,T)=>({i:v,x:u(n.ans[T]),v:n.ans[T],b:e&&Math.abs(n.ans[T]-i)==d})).sort((v,T)=>v.x-T.x),g=-999,m=0;if(y.forEach(v=>{m=v.x-g<92?(m+1)%3:0,v.s=m,g=v.x}),Jn.innerHTML=`<div class="dim"></div><div class="tafel flach"><div class="ob"><span>${e?"Die Aufl\xF6sung":"Eure Tipps"}</span><span></span></div><h1 class="${To(n.q[1])}">${It(n.q[1])}</h1></div><div id="strahl"><div class="balken"></div>${y.map(v=>`<div class="pin ${v.b&&t?"best":""}" data-b="${v.b?1:0}" data-s="${v.s}" style="left:${v.x}px"><img src="${ua[b.sp[v.i].f]}"><b>${p(v.v)}</b><span>${vt(v.i)}</span></div>`).join("")}${e?`<div class="fahne ${t?"da":""}" style="left:${u(i)}px"><b>${t?p(i):"?"}</b></div>`:""}</div><div id="urteil"></div>`,e&&!t){Tn.innerHTML="";let v=we(".fahne"),T=performance.now(),M=f?i-90:0;v.classList.add("da"),await new Promise(E=>{let A=0,_=w=>{let F=Math.min(1,(w-T)/2e3),C=1-(1-F)**3;we("b",v).textContent=F<1?p(f||i>50?Math.round(M+(i-M)*C):M+(i-M)*C):p(i),A++%6==0&&Wt.tipp(),F<1?requestAnimationFrame(_):E()};requestAnimationFrame(_)}),Jn.querySelectorAll(".pin").forEach(E=>E.dataset.b=="1"&&E.classList.add("best")),await An(250)}}var ua=[];function DM(){let n=new Vn,e=new dn(26,.8,.1,20);n.environment=ni.environment;let t=new mi("#ffe2ac",3.4);t.position.set(-3,5,4),n.add(t,new pi("#bfe0cf","#3a2a18",.8)),e.position.set(0,2,4.9),e.lookAt(0,1,0),ti.setPixelRatio(1),ti.setSize(240,300,!1);for(let i=0;i<10;i++){let s=Ws(ym,i);s.stelle(i%2?ad(.35):Qn(1.2,i)),s.g.rotation.y=.22,n.add(s.g),ti.render(n,e),ua.push(ti.domElement.toDataURL("image/png")),n.remove(s.g)}ti.setPixelRatio(Math.min(devicePixelRatio||1,2)),ti.setSize($s,vr,!1)}var Ln=we("#menue"),Bm=[[850,"gem\xFCtlich"],[480,"normal"],[250,"schnell"]];function NM(){if(ft)return;Ln.className="da";let n=b.zeit?Math.floor(b.zeit/3600):0,e=b.zeit?Math.floor(b.zeit/60)%60:0;Ln.innerHTML=`<div class="kasten schmal"><h1>Pause</h1><p>Die Uhr steht. Der Spielstand ist gespeichert.</p><div class="zeile"><span>H\xFCpftempo</span><div class="seg" id="mt"></div></div><div class="zeile"><span>Zeitlimit gesamt</span><div class="zt"><input id="mh" inputmode="numeric" value="${n}"> Std. <input id="mm" inputmode="numeric" value="${e}"> Min.</div></div><div class="zeile"><span>Ger\xE4usche</span><div class="seg" id="mg"></div></div><div class="zeile"><span>Reihum-Listen</span><div class="seg" id="ml"></div></div><div class="zeile" id="vb"><span>Vollbild ohne Leiste</span></div><div class="knoepfe"></div></div>`,ws("#mt",Bm,b.tempo,s=>b.tempo=s),ws("#mg",[[!0,"an"],[!1,"aus"]],da,zm),ws("#ml",[[!0,"an"],[!1,"aus"]],b.listen,s=>b.listen=s),Vm(we("#vb"));let t=()=>{let s=((+we("#mh").value||0)*60+(+we("#mm").value||0))*60;b.zeit=s,Ln.className="",Dd(),Ts()},i=we(".knoepfe",Ln);i.append(ht("Weiterspielen",()=>{t()},"gold"),ht("So geht\u2019s",()=>Ad())),b.fin||i.append(ht("Jetzt in den Tempel",()=>_m("Sofort ins Finale? Die Reise endet damit f\xFCr alle.",()=>{t(),nn(),Sh(-1)}))),i.append(ht("Neues Spiel",()=>_m("Dieses Spiel wirklich beenden? Der Spielstand wird gel\xF6scht.",()=>{b=null,Ni=[],Xn("stand",null),Xn("hist",[]),Ud()})))}function _m(n,e){let t=document.createElement("div");t.className="kasten sicher",t.innerHTML=`<p>${n}</p><div class="knoepfe"></div>`,we(".knoepfe",t).append(ht("Ja",()=>{t.remove(),e()},"gold"),ht("Nein, zur\xFCck",()=>t.remove())),Ln.append(t)}var zm=n=>{da=n,Xn("ton",n),ss&&(ss.gain.value=n?1:0)};function ws(n,e,t,i){let s=we(n);s.innerHTML="",e.forEach(([r,a])=>{let o=document.createElement("button");o.textContent=a,o.className=r===t?"a":"",o.onclick=()=>{As(),Wt.tipp(),[...s.children].forEach(l=>l.className=""),o.className="a",i(r)},s.append(o)})}function Ud(){qt.forEach(r=>r.weg()),qt=[],qs.visible=!1,_i.visible=!1,Io(),Jn.innerHTML=Tn.innerHTML=we("#schilder").innerHTML=we("#leute").innerHTML=we("#uhr").innerHTML="",la=null;let n=xi("stand",null);n&&(n.v!=4||n.sp.some(r=>!Fi[r.o]))&&(n=null);let e=xi("einst",{n:["Gaby","Ren\xE9","J\xE9rome"],f:[0,1,2],h:2,m:30,t:480,l:!0,film:!0}),t=e.n.map((r,a)=>({n:r,f:e.f[a]??a})),i=-1,s=()=>{Ln.className="da voll",Ln.innerHTML=`<div class="kasten ${t.length>5?"eng":""}"><h1 class="titel">Der Tempel der tausend Fragen</h1>${n?'<div id="alt"></div>':""}<div class="spieler">${t.map((o,l)=>`<div class="sk ${i==l?"a":""}"><button class="fb" data-i="${l}"><img src="${ua[o.f]}"></button><input data-i="${l}" maxlength="12" value="${It(o.n)}" placeholder="Name"><small>${cm[o.f]}, ${xh[o.f][0]}</small>${t.length>2?`<button class="x" data-i="${l}" aria-label="Entfernen">\xD7</button>`:""}${l?`<button class="vor" data-i="${l}" aria-label="Weiter nach links">\u2039</button>`:"<em>beginnt</em>"}</div>`).join("")}${t.length<10?'<button class="plus">+<small>Mitspieler</small></button>':""}</div>${i>=0?`<div class="figs">${ua.map((o,l)=>`<button data-j="${l}" class="${t[i].f==l?"a":""}" ${t.some((c,h)=>h!=i&&c.f==l)?"disabled":""}><img src="${o}"><small>${cm[l]}</small></button>`).join("")}</div>`:""}<div class="opt"><div class="zeile"><span>Zeit bis zum Tempel</span><div class="zt"><input id="sh" inputmode="numeric" value="${e.h}"> Std. <input id="sm" inputmode="numeric" value="${e.m}"> Min.<small id="fe"></small></div></div><div class="zeile"><span>H\xFCpftempo</span><div class="seg" id="st"></div></div><div class="zeile"><span>Reihum-Listen</span><div class="seg" id="sl"></div></div><div class="zeile"><span>Ger\xE4usche</span><div class="seg" id="sg"></div></div><div class="zeile"><span>Einstiegsfilm</span><div class="seg" id="sf"></div></div><div class="zeile"><span>Erkl\xE4rung vor dem Start</span><div class="seg" id="se"></div></div><div class="zeile"><span>Geheime Auftr\xE4ge</span><div class="seg" id="sa"></div></div><div class="zeile"><span>Finale</span><div id="fi"></div></div><div class="zeile" id="vb"><span>Vollbild ohne Leiste</span></div></div><p class="klein">Wer ganz links steht, f\xE4ngt an. Mit den Pfeilen tauscht ihr die Reihenfolge.</p><div class="knoepfe"></div></div>`;let r=()=>{Ln.querySelectorAll(".sk input").forEach(o=>t[+o.dataset.i].n=o.value),e.h=Math.max(0,+we("#sh").value||0),e.m=Math.max(0,+we("#sm").value||0)};ws("#st",Bm,e.t,o=>e.t=o),ws("#sl",[[!0,"an"],[!1,"aus"]],e.l,o=>e.l=o),ws("#sg",[[!0,"an"],[!1,"aus"]],da,zm),ws("#sf",[[!0,"an"],[!1,"aus"]],e.film!==!1,o=>e.film=o),ws("#se",[[!0,"an"],[!1,"aus"]],e.erkl!==!1,o=>e.erkl=o),ws("#sa",[[!0,"an"],[!1,"aus"]],e.auf!==!1,o=>e.auf=o);{let o=["",...xr],l=ht("",()=>{e.fin=o[(o.indexOf(xr.includes(e.fin)?e.fin:"")+1)%o.length],c()}),c=()=>l.innerHTML=(e.fin&&os[e.fin]?os[e.fin].n:"\xDCberraschung")+" \u203A";c(),we("#fi").append(l)}{let o=()=>{let l=(+we("#sh").value||0)*60+(+we("#sm").value||0);we("#fe").textContent=l?`Weg: etwa ${rh(l)} Felder`:`ohne Limit, etwa ${rh(0)} Felder`};["#sh","#sm"].forEach(l=>we(l).addEventListener("input",o)),o()}we(".kasten",Ln).insertAdjacentHTML("beforeend",'<div id="fass"></div>'),Gm(),Vm(we("#vb")),Ln.querySelectorAll(".vor").forEach(o=>o.onclick=()=>{r(),As(),Wt.tipp();let l=+o.dataset.i;[t[l-1],t[l]]=[t[l],t[l-1]],i=-1,s()}),Ln.querySelectorAll(".fb").forEach(o=>o.onclick=()=>{r(),As(),Wt.tipp(),i=i==+o.dataset.i?-1:+o.dataset.i,s()}),Ln.querySelectorAll(".figs button").forEach(o=>o.onclick=()=>{r(),Wt.stein(),t[i].f=+o.dataset.j,i=-1,s()}),Ln.querySelectorAll(".x").forEach(o=>o.onclick=()=>{r(),t.splice(+o.dataset.i,1),i=-1,s()});let a=we(".plus",Ln);a&&(a.onclick=()=>{r(),As(),t.push({n:"",f:[...Array(10).keys()].find(o=>!t.some(l=>l.f==o))}),s()}),n&&we("#alt").append(ht(`Weiterspielen: ${n.sp.map(o=>It(o.n)).join(", ")}`,()=>{b=n,Ni=xi("hist",[]),Rd()},"gold")),we(".knoepfe",Ln).append(ht("So geht\u2019s",()=>Ad()),ht("Ruhmeshalle",Fd),ht("Expedition starten",()=>{r(),e.n=t.map((c,h)=>c.n.trim()||"Spieler "+(h+1)),e.f=t.map(c=>c.f),Xn("einst",e),Ni=[],b={v:4,seed:Math.random().toString(36).slice(2),sp:e.n.map((c,h)=>({n:c,f:e.f[h],g:0,o:"",kn:0,gg:[],k:"",w:0,t:2,serie:0,pech:0,ok:0,klau:0,schaetz:0,mal:0,joker:0})),i:0,runde:1,zeit:(e.h*60+e.m)*60,el:0,finArt:cM(e.fin),tempo:e.t,listen:e.l,lz:[],le:[],du:{},ruf:0,auftr:e.auf!==!1,fin:null,ph:e.auf!==!1?{k:"auftrag",n:0,auf:0}:{k:"wurf"}};let o=FM(),l=()=>e.film!==!1?UM(o):Rd();e.erkl!==!1?Ad(l,1):l()},n?"":"gold"))};s()}var ch=[["Darum geht es","Ihr landet verstreut auf der Insel. Euer gemeinsames Ziel ist <b>der Tempel</b>. Unterwegs sammelt ihr mit richtigen Antworten <b>Edelsteine</b>. Im Tempel wartet das <b>Finale</b>, und das entscheidet, wer gewinnt. Edelsteine bringen euch dabei Vorteile.",1],["W\xFCrfeln und laufen","Das iPad liegt in der Mitte, ihr sitzt <b>im Uhrzeigersinn</b> so, wie ihr im Men\xFC steht. Nehmt einen <b>echten W\xFCrfel</b> und tippt die Zahl an. An Kreuzungen w\xE4hlt ihr: <b>sicherer Weg</b> mit leichteren Fragen oder <b>gef\xE4hrlicher Weg</b> mit schwereren Fragen und 50 % mehr Edelsteinen. Alle Wege sind gleich lang.",2],["Fragen","Tippt die Antwort ein, kleine Tippfehler sind egal. Leicht bringt <b>4</b>, mittel <b>8</b>, schwer <b>12</b> Edelsteine. Ist die Antwort falsch, darf der N\xE4chste <b>klauen</b>, f\xFCr die H\xE4lfte. Danach noch einer, f\xFCr ein Viertel. Selbst gewusst? Dann d\xFCrft ihr alles riskieren: <b>doppelt oder nichts</b>.",3],["Sch\xE4tzfragen","Hier tippen <b>alle, nacheinander und verdeckt</b>. Wer am n\xE4chsten dran ist, bekommt <b>10</b> Edelsteine, bei einem Volltreffer <b>15</b>. Wer auch nah dran war, bekommt <b>4</b>.",4],["Begegnungen und \xDCberraschungen","Landet ihr auf dem Feld eines anderen, gibt es ein <b>Duell</b> um 5 Edelsteine. Bei <b>Reihum</b> nennt ihr abwechselnd etwas, zum Beispiel Biermarken. Und manchmal <b>mischt der Dschungel mit</b>.",5],["Geheimer Auftrag","Jeder bekommt am Anfang einen <b>Auftrag, den nur er kennt</b>. Wer ihn bis zum Tempel schafft, bekommt <b>20</b> Edelsteine. Vergessen? Ihr k\xF6nnt ihn bei eurem Zug \xFCber <b>\u201EAuftrag\u201C</b> noch mal ansehen.",8],["Wenn ihr streitet","Ihr habt das letzte Wort: <b>\u201EZ\xE4hlt doch\u201C</b> und <b>\u201EZ\xE4hlt nicht\u201C</b> nach jeder Frage. Vertippt? <b>\u201ER\xFCckg\xE4ngig\u201C</b>. Dumme Frage? <b>\u201EFrage ist Quatsch\u201C</b>. Der Spielstand wird immer gespeichert.",6],["Ab in den Tempel","Kurz vor Schluss <b>ruft der Tempel</b>: Alles z\xE4hlt doppelt. Kommt einer an oder ist die Zeit um, bebt die Erde und <b>alle fliegen hin</b>. Dann wird eines von <b>vier Finale</b> gelost. Die Regeln erkl\xE4rt euch der Bildschirm.",7]];function Ad(n,e){let t=0,i=document.createElement("div");i.id="erkl",we("#stage").append(i);let s=()=>{let[r,a,o]=ch[t];i.innerHTML=`<div class="kasten"><img src="hilfe${o}.jpg" alt=""><div class="et"><small>${t+1} von ${ch.length}</small><h2>${r}</h2><p>${a}</p></div><div class="knoepfe"></div></div>`;let l=we(".knoepfe",i),c=()=>{i.remove(),n&&n()};l.append(ht(e?"\xDCberspringen":"Schlie\xDFen",c)),t&&l.append(ht("Zur\xFCck",()=>{t--,s()})),l.append(ht(t<ch.length-1?"Weiter":e?"Los geht\u2019s":"Alles klar",()=>{++t>=ch.length?c():s()},"gold"))};s()}function FM(){let n=b.sp.length,e=Math.min(4,n);b.netz=am(dh,yr,e,b.zeit?b.zeit/60:0);let t=b.netz.start;return b.sp.forEach((i,s)=>{let r=b.netz.N[t[s%e]];i.kn=t[s%e],i.o=r.o,i.gg=[_n(r.o)],i.k=r.k[0]}),b.auftr&&SM(),[...Array(e)].map((i,s)=>{let r=e-1-s;return{o:b.netz.N[t[r]].o,t:2,sp:b.sp.map((a,o)=>o).filter(a=>a%e==r)}})}var _d={},km=n=>_d[n]=_d[n]||fetch("musik"+n+".mp3").then(e=>{if(!e.ok)throw 0;return e.arrayBuffer()}).catch(()=>(delete _d[n],null));async function UM(n){Ln.className="",Ln.innerHTML="",ft=!0;let e=document.createElement("div");e.id="film";let t=document.createElement("div");t.id="lade",t.textContent="Das Flugzeug hebt ab \u2026",t.className="film",we("#stage").append(e,t);let i=null,s=null,r=!1,a=()=>performance.now()/1e3;try{let o=n.length;await An(60);let[l,c]=await Promise.all([hd(e,b.sp,n,{test:window.FILMTEST}).catch(u=>(console.warn("Film, zweiter Versuch",u),hd(e,b.sp,n,{test:window.FILMTEST,leicht:!0}))),o>1&&et?km(o).then(u=>u&&et.decodeAudioData(u.slice(0))).catch(()=>null):null]);i=l,window.FI_=l,uh=!0,t.remove();let h=document.createElement("button");h.className="bt",h.id="weiterk",h.textContent="\xDCberspringen",e.append(h),await new Promise(u=>{if(window.FILMTEST){window.FILMEND=u;return}let d=a(),f=0,p=!1;if(c&&et.state=="running"){s=et.createBufferSource();let E=et.createGain();s.g=E,s.buffer=c,s.connect(E).connect(ss),f=et.currentTime+.08,s.start(f),p=!0}h.onclick=E=>{E.stopPropagation(),r=!0};let y=0,g=a(),m=0,v=0,T=a(),M=()=>{p&&et.state=="running"?et.currentTime-f>v+.001?T=a():a()-T>.6&&(p=!1,d=a()-v):T=a();let E=p&&et.state=="running"?et.currentTime-f:p?v:a()-d;if(v=E=Math.max(0,E),r||E>=l.dauer)return u();if(l.bild(E),++y%45==0){let A=(a()-g)/45;y>45&&A>.024&&m<2&&l.klein([.8,.62][m++]),g=a()}requestAnimationFrame(M)};requestAnimationFrame(M)})}catch(o){console.error("Film",o),t.textContent="Der Film lie\xDF sich nicht starten: "+String(o&&o.message||o).slice(0,90),await An(3500)}if(t.remove(),uh=!1,ft=!1,s&&r)try{s.g.gain.setTargetAtTime(0,et.currentTime,.12),s.stop(et.currentTime+.8)}catch{}Rd(),await An(250),e.classList.add("aus"),await An(650),i&&i.weg(),e.remove()}var Ed="",Gm=()=>{let n=we("#fass");n&&(n.textContent="Fassung 9"+(Ed?" \xB7 "+Ed:""))},OM=()=>navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,Ao=()=>document.fullscreenElement||document.webkitFullscreenElement;function hh(){if(we("#vh"))return;let n=document.createElement("div");n.id="vh",n.className="decke";let e=/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);n.innerHTML=`<div class="kasten schmal"><h1>Vollbild einrichten</h1><p>${e?"Dein Browser":"Dieser Browser"} gibt Webseiten auf dem iPad kein echtes Vollbild. Einmal einrichten, dann startet das Spiel wie eine App, ganz ohne Leiste:</p><ol><li>Oben in der Leiste auf <b>Teilen</b> tippen <svg width="24" height="28" viewBox="0 0 24 28" fill="none" stroke="#ffd887" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10H4v15h16V10h-4M12 17V3M7.5 7.5 12 3l4.5 4.5"/></svg></li><li><b>\u201EZum Home-Bildschirm\u201C</b> w\xE4hlen, eventuell etwas nach unten wischen</li><li>Auf <b>\u201EHinzuf\xFCgen\u201C</b> tippen</li><li>Das Spiel ab jetzt \xFCber das neue <b>Symbol</b> \xF6ffnen</li></ol><p class="klein">Macht das vor dem Spielen. Ein laufendes Spiel wandert nicht mit.</p><div class="knoepfe"></div></div>`,we(".knoepfe",n).append(ht("Verstanden",()=>n.remove(),"gold")),we("#stage").append(n)}function Vm(n){if(!n)return;let e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen;if(OM()&&!Ao()){n.remove();return}let i=ht(Ao()?"Vollbild beenden":"Vollbild",()=>{if(Ao())return(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(!t||document.fullscreenEnabled===!1&&!document.webkitFullscreenEnabled)return hh();try{let s=t.call(e);s&&s.catch&&s.catch(hh),setTimeout(()=>{Ao()||hh()},1200)}catch{hh()}});n.append(i),n.b=i}["fullscreenchange","webkitfullscreenchange"].forEach(n=>document.addEventListener(n,()=>{document.querySelectorAll("#vb .bt").forEach(e=>e.textContent=Ao()?"Vollbild beenden":"Vollbild"),Do=innerHeight,Lo(),setTimeout(()=>{Do=innerHeight,Lo()},350)}));function Rd(){Ln.className="",Ln.innerHTML="",qt.forEach(n=>n.weg()),qt=b.sp.map((n,e)=>new yd(n,e)),la=null,yt()}var Lo=()=>{let n=window.innerHeight,e=Math.min(innerWidth/$s,n/vr);we("#stage").style.transform=`translate(${(innerWidth-$s*e)/2}px,${Math.max(0,(n-vr*e)/2)}px) scale(${e})`},Do=innerHeight;addEventListener("resize",()=>{document.activeElement?.tagName=="INPUT"&&innerHeight<Do||(Do=innerHeight,Lo())});Lo();addEventListener("scroll",()=>scrollTo(0,0));document.addEventListener("focusout",()=>setTimeout(()=>{scrollTo(0,0),Do=innerHeight,Lo()},80));document.addEventListener("visibilitychange",()=>{document.hidden?(Ts(),et&&et.suspend()):et&&et.resume()});var Cd,BM=async()=>{try{Cd=await navigator.wakeLock?.request("screen")}catch{}};document.addEventListener("pointerdown",()=>{(!Cd||Cd.released)&&BM()});setInterval(()=>{if(!b||!ft||document.hidden||we("#film")||we("#szene")||document.querySelector(".kasten"))return void(_r=Math.max(_r,performance.now()));performance.now()-_r<9e3||(_r=performance.now(),ft=!1,la=null,we("#welt").classList.remove("raus","rein"),we("#stage").classList.remove("beben"),yt())},1500);setInterval(()=>{b&&b.ruf&&!b.fin&&!document.hidden&&da&&!we("#szene")&&!we("#menue").classList.contains("da")&&Wt.trommel()},2400);window.TEST={tempel:Sh,get FI(){return qt},RG:So,get G(){return b},set G(n){b=n},zeige:yt,finale:wd,treffer:Qc,landen:Lm,PH:Co,get l(){return ft}};document.fonts.ready.then(()=>{Id(dh[0]),DM(),we("#platte").src=dh[0]+".jpg",requestAnimationFrame(Rm),Ud(),we("#lade").remove(),setTimeout(()=>{["insel.jpg","hoehe.png","kueste.png","wolke.png"].forEach(n=>aa(n).catch(()=>{})),xi("einst",{n:[1,2,3]}).n.length>1&&km(Math.min(4,xi("einst",{n:[1,2,3]}).n.length))},400)});if("serviceWorker"in navigator&&location.protocol.startsWith("http")){let n=navigator.serviceWorker,e=!!n.controller,t=()=>n.controller&&n.controller.postMessage("alles");n.addEventListener("controllerchange",()=>{t()}),n.addEventListener("message",i=>{Ed=i.data.n>=i.data.v?"auch ohne Internet spielbar":"l\xE4dt f\xFCr offline: "+i.data.n+" von "+i.data.v,Gm()}),n.register("sw.js",{updateViaCache:"none"}).then(i=>{i.update&&i.update().catch(()=>{}),setTimeout(t,2500)}).catch(()=>{})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
