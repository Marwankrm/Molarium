(()=>{var Dx=Object.defineProperty;var Kp=(i,t)=>{for(var e in t)Dx(i,e,{get:t[e],enumerable:!0})};var hr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ur={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gm=0,yd=1,Hm=2;var Ur=1,Wm=2,qs=3,zn=0,ke=1,Je=2,Fr=0,Ys=1,vd=2,Sd=3,Md=4,Xm=5;var Or=100,qm=101,Ym=102,Zm=103,Jm=104,$m=200,Km=201,jm=202,Qm=203,bd=204,wd=205,tg=206,eg=207,ng=208,ig=209,rg=210,sg=211,og=212,ag=213,cg=214,nl=0,il=1,rl=2,Ts=3,sl=4,ol=5,al=6,cl=7,Bl=0,lg=1,hg=2,yi=0,Td=1,Ad=2,Ed=3,Ca=4,Rd=5,Cd=6,Id=7;var Pd=300,Br=301,Zs=302,zl=303,Vl=304,As=1e3,mi=1001,ll=1002,Ie=1003,ug=1004;var Ia=1005;var Sn=1006,kl=1007;var Bi=1008;var cn=1009,Js=1010,Pa=1011,dr=1012,zi=1013,$e=1014,Ve=1015,ii=1016,Gl=1017,Hl=1018,zr=1020,Dd=35902,Ld=35899,Nd=1021,Ud=1022,Ze=1023,Ni=1026,Vi=1027,$s=1028,Vr=1029,vi=1030,fr=1031;var pr=1033,Da=33776,La=33777,Na=33778,Ua=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Jl=37492,$l=37496,Kl=37488,jl=37489,Fa=37490,Ql=37491,th=37808,eh=37809,nh=37810,ih=37811,rh=37812,sh=37813,oh=37814,ah=37815,ch=37816,lh=37817,hh=37818,uh=37819,dh=37820,fh=37821,ph=36492,mh=36494,gh=36495,_h=36283,xh=36284,Oa=36285,yh=36286;var Ho=2300,hl=2301,tl=2302,od=2303,ad=2400,cd=2401,ld=2402;var dg=3200;var Ba=0,fg=1,ki="",mn="srgb",Wo="srgb-linear",Xo="linear",Me="srgb";var el=7680;var pg=519,mg=512,gg=513,_g=514,Fd=515,xg=516,yg=517,Od=518,Bd=519,zd=35044;var Vd="300 es",qn=2e3,Es=2001;function Lx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vg(){let i=qo("canvas");return i.style.display="block",i}var jp={},Rs=null;function Yo(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function Sg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Sg(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Sg(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pr(...i){let t=i.join(" ");t in jp||(jp[t]=!0,Zt(...i))}function Mg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var bg={[nl]:nl,[rl]:al,[sl]:sl,[Ts]:ol,[il]:il,[al]:rl,[cl]:cl,[ol]:Ts},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,zo=Math.PI/180,Cs=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function kd(i,t){return(i%t+t)%t}function Ux(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Fx(i,t,e){return i!==t?(e-i)/(t-i):0}function Vo(i,t,e){return(1-e)*i+e*t}function Ox(i,t,e,n){return Vo(i,t,1-Math.exp(-e*n))}function Bx(i,t=1){return t-Math.abs(kd(i,t*2)-t)}function zx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gx(i,t){return i+Math.random()*(t-i)}function Hx(i){return i*(.5-Math.random())}function Wx(i){i!==void 0&&(Qp=i);let t=Qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xx(i){return i*zo}function qx(i){return i*Cs}function Yx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jx(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),d=o((t+n)/2),f=s((t-n)/2),p=o((t-n)/2),g=s((n-t)/2),_=o((n-t)/2);switch(r){case"XYX":i.set(a*d,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*d,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*d,a*l);break;case"XZX":i.set(a*d,c*_,c*g,a*l);break;case"YXY":i.set(c*g,a*d,c*_,a*l);break;case"ZYZ":i.set(c*_,c*g,a*d,a*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(i,t){if(t.constructor===Float32Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wd(i,t){if(t.constructor===Float32Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xd={DEG2RAD:zo,RAD2DEG:Cs,generateUUID:Gi,clamp:ee,euclideanModulo:kd,mapLinear:Ux,inverseLerp:Fx,lerp:Vo,damp:Ox,pingpong:Bx,smoothstep:zx,smootherstep:Vx,randInt:kx,randFloat:Gx,randFloatSpread:Hx,seededRandom:Wx,degToRad:Xx,radToDeg:qx,isPowerOfTwo:Yx,ceilPowerOfTwo:Zx,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Jx,normalize:Wd,denormalize:Hd},Kd=class Kd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kd.prototype.isVector2=!0;var nt=Kd,Nn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],d=n[r+2],f=n[r+3],p=s[o+0],g=s[o+1],_=s[o+2],M=s[o+3];if(f!==M||c!==p||l!==g||d!==_){let x=c*p+l*g+d*_+f*M;x<0&&(p=-p,g=-g,_=-_,M=-M,x=-x);let y=1-a;if(x<.9995){let S=Math.acos(x),m=Math.sin(S);y=Math.sin(y*S)/m,a=Math.sin(a*S)/m,c=c*y+p*a,l=l*y+g*a,d=d*y+_*a,f=f*y+M*a}else{c=c*y+p*a,l=l*y+g*a,d=d*y+_*a,f=f*y+M*a;let S=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=S,l*=S,d*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],d=n[r+3],f=s[o],p=s[o+1],g=s[o+2],_=s[o+3];return t[e]=a*_+d*f+c*g-l*p,t[e+1]=c*_+d*p+l*f-a*g,t[e+2]=l*_+d*g+a*p-c*f,t[e+3]=d*_-a*f-c*p-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(r/2),f=a(s/2),p=c(n/2),g=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=p*d*f+l*g*_,this._y=l*g*f-p*d*_,this._z=l*d*_+p*g*f,this._w=l*d*f-p*g*_;break;case"YXZ":this._x=p*d*f+l*g*_,this._y=l*g*f-p*d*_,this._z=l*d*_-p*g*f,this._w=l*d*f+p*g*_;break;case"ZXY":this._x=p*d*f-l*g*_,this._y=l*g*f+p*d*_,this._z=l*d*_+p*g*f,this._w=l*d*f-p*g*_;break;case"ZYX":this._x=p*d*f-l*g*_,this._y=l*g*f+p*d*_,this._z=l*d*_-p*g*f,this._w=l*d*f+p*g*_;break;case"YZX":this._x=p*d*f+l*g*_,this._y=l*g*f+p*d*_,this._z=l*d*_-p*g*f,this._w=l*d*f-p*g*_;break;case"XZY":this._x=p*d*f-l*g*_,this._y=l*g*f-p*d*_,this._z=l*d*_+p*g*f,this._w=l*d*f+p*g*_;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],f=e[10],p=n+a+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-c)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(d-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+r*l-s*c,this._y=r*d+o*c+s*a-n*l,this._z=s*d+o*l+n*c-r*a,this._w=o*d-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),d=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*d,this.y=n+c*d+a*l-s*f,this.z=r+c*f+s*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pu.copy(this).projectOnVector(t),this.sub(Pu)}reflect(t){return this.sub(Pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var P=jd,Pu=new P,tm=new Nn,Qd=class Qd{constructor(t,e,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=r,d[2]=a,d[3]=e,d[4]=s,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],f=n[7],p=n[2],g=n[5],_=n[8],M=r[0],x=r[3],y=r[6],S=r[1],m=r[4],h=r[7],v=r[2],u=r[5],w=r[8];return s[0]=o*M+a*S+c*v,s[3]=o*x+a*m+c*u,s[6]=o*y+a*h+c*w,s[1]=l*M+d*S+f*v,s[4]=l*x+d*m+f*u,s[7]=l*y+d*h+f*w,s[2]=p*M+g*S+_*v,s[5]=p*x+g*m+_*u,s[8]=p*y+g*h+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*s*d+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=d*o-a*l,p=a*c-d*s,g=l*s-o*c,_=e*f+n*p+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(r*l-d*n)*M,t[2]=(a*n-r*o)*M,t[3]=p*M,t[4]=(d*e-r*c)*M,t[5]=(r*s-a*e)*M,t[6]=g*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qd.prototype.isMatrix3=!0;var Kt=Qd,Du=new Kt,em=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $x(){let i={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Me&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(r.r=ws(r.r),r.g=ws(r.g),r.b=ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wo]:{primaries:t,whitePoint:n,transfer:Xo,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var ce=$x();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=qo("canvas")),rs.width=t.width,rs.height=t.height;let r=rs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Li(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kx=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Lu(r[o].image)):s.push(Lu(r[o]))}else s=Lu(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Lu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var jx=0,Nu=new P,Mn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,r=mi,s=Sn,o=Bi,a=Ze,c=cn,l=i.DEFAULT_ANISOTROPY,d=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Gi(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Pd;Mn.DEFAULT_ANISOTROPY=1;var tf=class tf{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],d=c[4],f=c[8],p=c[1],g=c[5],_=c[9],M=c[2],x=c[6],y=c[10];if(Math.abs(d-p)<.01&&Math.abs(f-M)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+M)<.1&&Math.abs(_+x)<.1&&Math.abs(l+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,h=(g+1)/2,v=(y+1)/2,u=(d+p)/4,w=(f+M)/4,b=(_+x)/4;return m>h&&m>v?m<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(m),r=u/n,s=w/n):h>v?h<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(h),n=u/r,s=b/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=w/s,r=b/s),this.set(n,r,s,e),this}let S=Math.sqrt((x-_)*(x-_)+(f-M)*(f-M)+(p-d)*(p-d));return Math.abs(S)<.001&&(S=1),this.x=(x-_)/S,this.y=(f-M)/S,this.z=(p-d)/S,this.w=Math.acos((l+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tf.prototype.isVector4=!0;var fe=tf,dl=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Mn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zo=class extends Mn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends Mn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ol=class Ol{constructor(t,e,n,r,s,o,a,c,l,d,f,p,g,_,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,d,f,p,g,_,M,x)}set(t,e,n,r,s,o,a,c,l,d,f,p,g,_,M,x){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=c,y[2]=l,y[6]=d,y[10]=f,y[14]=p,y[3]=g,y[7]=_,y[11]=M,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ss.setFromMatrixColumn(t,0).length(),s=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=o*d,g=o*f,_=a*d,M=a*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=g+_*l,e[5]=p-M*l,e[9]=-a*c,e[2]=M-p*l,e[6]=_+g*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*d,g=c*f,_=l*d,M=l*f;e[0]=p+M*a,e[4]=_*a-g,e[8]=o*l,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=g*a-_,e[6]=M+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*d,g=c*f,_=l*d,M=l*f;e[0]=p-M*a,e[4]=-o*f,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*d,e[9]=M-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*d,g=o*f,_=a*d,M=a*f;e[0]=c*d,e[4]=_*l-g,e[8]=p*l+M,e[1]=c*f,e[5]=M*l+p,e[9]=g*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*l,_=a*c,M=a*l;e[0]=c*d,e[4]=M-p*f,e[8]=_*f+g,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=g*f+_,e[10]=p-M*f}else if(t.order==="XZY"){let p=o*c,g=o*l,_=a*c,M=a*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=p*f+M,e[5]=o*d,e[9]=g*f-_,e[2]=_*f-g,e[6]=a*d,e[10]=M*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qx,t,ty)}lookAt(t,e,n){let r=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ji.crossVectors(n,Pn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ji.crossVectors(n,Pn)),ji.normalize(),Sc.crossVectors(Pn,ji),r[0]=ji.x,r[4]=Sc.x,r[8]=Pn.x,r[1]=ji.y,r[5]=Sc.y,r[9]=Pn.y,r[2]=ji.z,r[6]=Sc.z,r[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],f=n[5],p=n[9],g=n[13],_=n[2],M=n[6],x=n[10],y=n[14],S=n[3],m=n[7],h=n[11],v=n[15],u=r[0],w=r[4],b=r[8],A=r[12],T=r[1],E=r[5],R=r[9],C=r[13],L=r[2],U=r[6],O=r[10],F=r[14],W=r[3],z=r[7],J=r[11],X=r[15];return s[0]=o*u+a*T+c*L+l*W,s[4]=o*w+a*E+c*U+l*z,s[8]=o*b+a*R+c*O+l*J,s[12]=o*A+a*C+c*F+l*X,s[1]=d*u+f*T+p*L+g*W,s[5]=d*w+f*E+p*U+g*z,s[9]=d*b+f*R+p*O+g*J,s[13]=d*A+f*C+p*F+g*X,s[2]=_*u+M*T+x*L+y*W,s[6]=_*w+M*E+x*U+y*z,s[10]=_*b+M*R+x*O+y*J,s[14]=_*A+M*C+x*F+y*X,s[3]=S*u+m*T+h*L+v*W,s[7]=S*w+m*E+h*U+v*z,s[11]=S*b+m*R+h*O+v*J,s[15]=S*A+m*C+h*F+v*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],f=t[6],p=t[10],g=t[14],_=t[3],M=t[7],x=t[11],y=t[15],S=c*g-l*p,m=a*g-l*f,h=a*p-c*f,v=o*g-l*d,u=o*p-c*d,w=o*f-a*d;return e*(M*S-x*m+y*h)-n*(_*S-x*v+y*u)+r*(_*m-M*v+y*w)-s*(_*h-M*u+x*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-n*(s*d-a*c)+r*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=t[9],p=t[10],g=t[11],_=t[12],M=t[13],x=t[14],y=t[15],S=e*a-n*o,m=e*c-r*o,h=e*l-s*o,v=n*c-r*a,u=n*l-s*a,w=r*l-s*c,b=d*M-f*_,A=d*x-p*_,T=d*y-g*_,E=f*x-p*M,R=f*y-g*M,C=p*y-g*x,L=S*C-m*R+h*E+v*T-u*A+w*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*C-c*R+l*E)*U,t[1]=(r*R-n*C-s*E)*U,t[2]=(M*w-x*u+y*v)*U,t[3]=(p*u-f*w-g*v)*U,t[4]=(c*T-o*C-l*A)*U,t[5]=(e*C-r*T+s*A)*U,t[6]=(x*h-_*w-y*m)*U,t[7]=(d*w-p*h+g*m)*U,t[8]=(o*R-a*T+l*b)*U,t[9]=(n*T-e*R-s*b)*U,t[10]=(_*u-M*h+y*S)*U,t[11]=(f*h-d*u-g*S)*U,t[12]=(a*A-o*E-c*b)*U,t[13]=(e*E-n*A+r*b)*U,t[14]=(M*m-_*v-x*S)*U,t[15]=(d*v-f*m+p*S)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,d=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,d*a+n,d*c-r*o,0,l*c-r*a,d*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,d=o+o,f=a+a,p=s*l,g=s*d,_=s*f,M=o*d,x=o*f,y=a*f,S=c*l,m=c*d,h=c*f,v=n.x,u=n.y,w=n.z;return r[0]=(1-(M+y))*v,r[1]=(g+h)*v,r[2]=(_-m)*v,r[3]=0,r[4]=(g-h)*u,r[5]=(1-(p+y))*u,r[6]=(x+S)*u,r[7]=0,r[8]=(_+m)*w,r[9]=(x-S)*w,r[10]=(1-(p+M))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ss.set(r[0],r[1],r[2]).length(),a=ss.set(r[4],r[5],r[6]).length(),c=ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Qn.copy(this);let l=1/o,d=1/a,f=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=d,Qn.elements[5]*=d,Qn.elements[6]*=d,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=qn,c=!1){let l=this.elements,d=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),_,M;if(c)_=s/(o-s),M=o*s/(o-s);else if(a===qn)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Es)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=qn,c=!1){let l=this.elements,d=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),_,M;if(c)_=1/(o-s),M=o/(o-s);else if(a===qn)_=-2/(o-s),M=-(o+s)/(o-s);else if(a===Es)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ol.prototype.isMatrix4=!0;var Nt=Ol,ss=new P,Qn=new Nt,Qx=new P(0,0,0),ty=new P(1,1,1),ji=new P,Sc=new P,Pn=new P,im=new Nt,rm=new Nn,gi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],d=r[9],f=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return im.makeRotationFromQuaternion(t),this.setFromRotationMatrix(im,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rm.setFromEuler(this),this.setFromQuaternion(rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ey=0,sm=new P,os=new Nn,Ri=new Nt,Mc=new P,Ro=new P,ny=new P,iy=new Nn,om=new P(1,0,0),am=new P(0,1,0),cm=new P(0,0,1),lm={type:"added"},ry={type:"removed"},as={type:"childadded",child:null},Uu={type:"childremoved",child:null},Fe=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new gi,n=new Nn,r=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Kt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(om,t)}rotateY(t){return this.rotateOnAxis(am,t)}rotateZ(t){return this.rotateOnAxis(cm,t)}translateOnAxis(t,e){return sm.copy(t).applyQuaternion(this.quaternion),this.position.add(sm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(om,t)}translateY(t){return this.translateOnAxis(am,t)}translateZ(t){return this.translateOnAxis(cm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mc.copy(t):Mc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ro,Mc,this.up):Ri.lookAt(Mc,Ro,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Ri),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lm),as.child=t,this.dispatchEvent(as),as.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ry),Uu.child=t,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lm),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,ny),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,iy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),f=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new P(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},sy={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),y=this._getHandJoint(l,M);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=d.position.distanceTo(f.position),g=.02,_=.005;l.inputState.pinching&&p>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sy)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Fu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ce.workingColorSpace){if(t=kd(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Fu(o,s,t+1/3),this.g=Fu(o,s,t),this.b=Fu(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=mn){function n(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=wg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ce.workingToColorSpace(fn.copy(this),t),Math.round(ee(fn.r*255,0,255))*65536+Math.round(ee(fn.g*255,0,255))*256+Math.round(ee(fn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(fn.copy(this),e);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=mn){ce.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,r=fn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(bc);let n=Vo(Qi.h,bc.h,e),r=Vo(Qi.s,bc.s,e),s=Vo(Qi.l,bc.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Jt;Jt.NAMES=wg;var Dr=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new P,Ci=new P,Ou=new P,Ii=new P,cs=new P,ls=new P,hm=new P,Bu=new P,zu=new P,Vu=new P,ku=new fe,Gu=new fe,Hu=new fe,ae=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ti.subVectors(t,e),r.cross(ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ti.subVectors(r,e),Ci.subVectors(n,e),Ou.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ci),c=ti.dot(Ou),l=Ci.dot(Ci),d=Ci.dot(Ou),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,g=(l*c-a*d)*p,_=(o*d-a*c)*p;return s.set(1-g-_,_,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return ku.setScalar(0),Gu.setScalar(0),Hu.setScalar(0),ku.fromBufferAttribute(t,e),Gu.fromBufferAttribute(t,n),Hu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ku,s.x),o.addScaledVector(Gu,s.y),o.addScaledVector(Hu,s.z),o}static isFrontFacing(t,e,n,r){return ti.subVectors(n,e),Ci.subVectors(t,e),ti.cross(Ci).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;cs.subVectors(r,n),ls.subVectors(s,n),Bu.subVectors(t,n);let c=cs.dot(Bu),l=ls.dot(Bu);if(c<=0&&l<=0)return e.copy(n);zu.subVectors(t,r);let d=cs.dot(zu),f=ls.dot(zu);if(d>=0&&f<=d)return e.copy(r);let p=c*f-d*l;if(p<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),e.copy(n).addScaledVector(cs,o);Vu.subVectors(t,s);let g=cs.dot(Vu),_=ls.dot(Vu);if(_>=0&&g<=_)return e.copy(s);let M=g*l-c*_;if(M<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(ls,a);let x=d*_-g*f;if(x<=0&&f-d>=0&&g-_>=0)return hm.subVectors(s,r),a=(f-d)/(f-d+(g-_)),e.copy(r).addScaledVector(hm,a);let y=1/(x+M+p);return o=M*y,a=p*y,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ie=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Co),Tc.subVectors(this.max,Co),hs.subVectors(t.a,Co),us.subVectors(t.b,Co),ds.subVectors(t.c,Co),tr.subVectors(us,hs),er.subVectors(ds,us),Tr.subVectors(hs,ds);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Tr.z,Tr.y,tr.z,0,-tr.x,er.z,0,-er.x,Tr.z,0,-Tr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Tr.y,Tr.x,0];return!Wu(e,hs,us,ds,Tc)||(e=[1,0,0,0,1,0,0,0,1],!Wu(e,hs,us,ds,Tc))?!1:(Ac.crossVectors(tr,er),e=[Ac.x,Ac.y,Ac.z],Wu(e,hs,us,ds,Tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,wc=new ie,hs=new P,us=new P,ds=new P,tr=new P,er=new P,Tr=new P,Co=new P,Tc=new P,Ac=new P,Ar=new P;function Wu(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ar.fromArray(i,s);let a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),c=t.dot(Ar),l=e.dot(Ar),d=n.dot(Ar);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Xe=new P,Ec=new nt,oy=0,be=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=Ve,this.version=0,this._normalizationScale=t!==void 0?vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ec.fromBufferAttribute(this,e),Ec.applyMatrix3(t),this.setXY(e,Ec.x,Ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.array)}};var $o=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},ay=new ie,Io=new P,Xu=new P,sn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ay.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Io.subVectors(t,this.center);let e=Io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Io,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Io.copy(t.center).add(Xu)),this.expandByPoint(Io.copy(t.center).sub(Xu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cy=0,Xn=new Nt,qu=new Fe,fs=new P,Dn=new ie,Po=new ie,rn=new P,we=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lx(t)?Ko:$o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return qu.lookAt(t),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Dn.min,Po.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Po.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Po.min),Dn.expandByPoint(Po.max))}Dn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)rn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(rn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)rn.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),rn.add(fs)),r=Math.max(r,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new P,c[A]=new P;let d=new P,f=new P,p=new P,g=new nt,_=new nt,M=new nt,x=new P,y=new P;function S(A,T,E){l[A]=l[T]=l[E]=1,d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),p.fromBufferAttribute(n,E),g.fromBufferAttribute(s,A),_.fromBufferAttribute(s,T),M.fromBufferAttribute(s,E),f.sub(d),p.sub(d),_.sub(g),M.sub(g);let R=1/(_.x*M.y-M.x*_.y);isFinite(R)&&(x.copy(f).multiplyScalar(M.y).addScaledVector(p,-_.y).multiplyScalar(R),y.copy(p).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(R),a[A].add(x),a[T].add(x),a[E].add(x),c[A].add(y),c[T].add(y),c[E].add(y))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let A=0,T=m.length;A<T;++A){let E=m[A],R=E.start,C=E.count;for(let L=R,U=R+C;L<U;L+=3)S(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let h=new P,v=new P,u=new P,w=new P;function b(A){u.fromBufferAttribute(r,A),w.copy(u);let T=a[A];h.copy(T),h.sub(u.multiplyScalar(u.dot(T))).normalize(),v.crossVectors(w,T);let R=v.dot(c[A])<0?-1:1;o.setXYZW(A,h.x,h.y,h.z,R)}for(let A=0,T=n.count;A<T;++A)l[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new P,s=new P,o=new P,a=new P,c=new P,l=new P,d=new P,f=new P;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),M=t.getX(p+1),x=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(d),c.add(d),l.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,f=a.normalized,p=new l.constructor(c.length*d),g=0,_=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?g=c[M]*a.data.stride+a.offset:g=c[M]*d;for(let y=0;y<d;y++)p[_++]=l[g++]}return new be(p,d,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let d=0,f=l.length;d<f;d++){let p=l[d],g=t(p,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,p=l.length;f<p;f++){let g=l[f];d.push(g.toJSON(t.data))}d.length>0&&(r[c]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let d=r[l];this.setAttribute(l,d.clone(e))}let s=t.morphAttributes;for(let l in s){let d=[],f=s[l];for(let p=0,g=f.length;p<g;p++)d.push(f[p].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=um(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=um(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function um(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new P,jo=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?vh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.data.array)}},Yu=new P,ly=new P,hy=new Kt,ze=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Yu.subVectors(n,e).cross(ly.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Yu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hy.getNormalMatrix(t),r=this.coplanarPoint(Yu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uy=0,Fn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Ys,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=wd,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ze().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ds=class extends Fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ps,Do=new P,ms=new P,gs=new P,_s=new nt,Lo=new nt,Tg=new Nt,Rc=new P,No=new P,Cc=new P,dm=new nt,Zu=new nt,fm=new nt,Qo=class extends Fe{constructor(t=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pl(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new jo(n,3,0,!1)),ps.setAttribute("uv",new jo(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Tg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ic(Rc.set(-.5,-.5,0),gs,o,ms,r,s),Ic(No.set(.5,-.5,0),gs,o,ms,r,s),Ic(Cc.set(.5,.5,0),gs,o,ms,r,s),dm.set(0,0),Zu.set(1,0),fm.set(1,1);let a=t.ray.intersectTriangle(Rc,No,Cc,!1,Do);if(a===null&&(Ic(No.set(-.5,.5,0),gs,o,ms,r,s),Zu.set(0,1),a=t.ray.intersectTriangle(Rc,Cc,No,!1,Do),a===null))return;let c=t.ray.origin.distanceTo(Do);c<t.near||c>t.far||e.push({distance:c,point:Do.clone(),uv:ae.getInterpolation(Do,Rc,No,Cc,dm,Zu,fm,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ic(i,t,e,n,r,s){_s.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Lo.x=s*_s.x-r*_s.y,Lo.y=r*_s.x+s*_s.y):Lo.copy(_s),i.copy(t),i.x+=Lo.x,i.y+=Lo.y,i.applyMatrix4(Tg)}var Di=new P,Ju=new P,Pc=new P,Dc=new P,Be=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ju.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),Dc.copy(this.origin).sub(Ju);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Pc),a=Dc.dot(this.direction),c=-Dc.dot(Pc),l=Dc.lengthSq(),d=Math.abs(1-o*o),f,p,g,_;if(d>0)if(f=o*c-a,p=o*a-c,_=s*d,f>=0)if(p>=-_)if(p<=_){let M=1/d;f*=M,p*=M,g=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=s,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;else p<=-_?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-c),s),g=-f*f+p*(p+2*c)+l):p<=_?(f=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+l):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-c),s),g=-f*f+p*(p+2*c)+l);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ju).addScaledVector(Pc,p),g}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),r=Di.dot(Di)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),d>=0?(s=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(s=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,f=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,M=e.y-o.y,x=e.z-o.z,y=n.x-o.x,S=n.y-o.y,m=n.z-o.z,h=Math.abs(c),v=Math.abs(l),u=Math.abs(d),w,b,A,T,E,R,C,L,U,O,F,W;if(h>=v&&h>=u?(A=c,R=f,U=_,W=y,c>=0?(w=l,b=d,T=p,E=g,C=M,L=x,O=S,F=m):(w=d,b=l,T=g,E=p,C=x,L=M,O=m,F=S)):v>=u?(A=l,R=p,U=M,W=S,l>=0?(w=d,b=c,T=g,E=f,C=x,L=_,O=m,F=y):(w=c,b=d,T=f,E=g,C=_,L=x,O=y,F=m)):(A=d,R=g,U=x,W=m,d>=0?(w=c,b=l,T=f,E=p,C=_,L=M,O=y,F=S):(w=l,b=c,T=p,E=f,C=M,L=_,O=S,F=y)),A===0)return null;let z=w/A,J=b/A,X=1/A,at=T-z*R,mt=E-J*R,G=C-z*U,tt=L-J*U,gt=O-z*W,_t=F-J*W,ct=gt*tt-_t*G,pt=at*_t-mt*gt,$=G*mt-tt*at;if(r){if(ct<0||pt<0||$<0)return null}else if((ct<0||pt<0||$<0)&&(ct>0||pt>0||$>0))return null;let ut=ct+pt+$;if(ut===0)return null;let Rt=X*(ct*R+pt*U+$*W);return(ut>0?Rt<0:Rt>0)?null:this.at(Rt/ut,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ir=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pm=new Nt,Er=new Be,Lc=new sn,mm=new P,Nc=new P,Uc=new P,Fc=new P,$u=new P,Oc=new P,gm=new P,Bc=new P,$t=class extends Fe{constructor(t=new we,e=new ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Oc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let d=a[c],f=s[c];d!==0&&($u.fromBufferAttribute(f,t),o?Oc.addScaledVector($u,d):Oc.addScaledVector($u.sub(e),d))}e.add(Oc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(s),Er.copy(t.ray).recast(t.near),!(Lc.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Lc,mm)===null||Er.origin.distanceToSquared(mm)>(t.far-t.near)**2))&&(pm.copy(s).invert(),Er.copy(t.ray).applyMatrix4(pm),!(n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Er)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){let x=p[_],y=o[x.materialIndex],S=Math.max(x.start,g.start),m=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let h=S,v=m;h<v;h+=3){let u=a.getX(h),w=a.getX(h+1),b=a.getX(h+2);r=zc(this,y,t,n,l,d,f,u,w,b),r&&(r.faceIndex=Math.floor(h/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let x=_,y=M;x<y;x+=3){let S=a.getX(x),m=a.getX(x+1),h=a.getX(x+2);r=zc(this,o,t,n,l,d,f,S,m,h),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){let x=p[_],y=o[x.materialIndex],S=Math.max(x.start,g.start),m=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let h=S,v=m;h<v;h+=3){let u=h,w=h+1,b=h+2;r=zc(this,y,t,n,l,d,f,u,w,b),r&&(r.faceIndex=Math.floor(h/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let x=_,y=M;x<y;x+=3){let S=x,m=x+1,h=x+2;r=zc(this,o,t,n,l,d,f,S,m,h),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function dy(i,t,e,n,r,s,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===zn,a),c===null)return null;Bc.copy(a),Bc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bc);return l<e.near||l>e.far?null:{distance:l,point:Bc.clone(),object:i}}function zc(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Nc),i.getVertexPosition(c,Uc),i.getVertexPosition(l,Fc);let d=dy(i,t,e,n,Nc,Uc,Fc,gm);if(d){let f=new P;ae.getBarycoord(gm,Nc,Uc,Fc,f),r&&(d.uv=ae.getInterpolatedAttribute(r,a,c,l,f,new nt)),s&&(d.uv1=ae.getInterpolatedAttribute(s,a,c,l,f,new nt)),o&&(d.normal=ae.getInterpolatedAttribute(o,a,c,l,f,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new P,materialIndex:0};ae.getNormal(Nc,Uc,Fc,p.normal),d.face=p,d.barycoord=f}return d}var Ln=class extends Mn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Ie,d=Ie,f,p){super(null,o,a,c,l,d,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends be{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new Nt,_m=new Nt,Vc=[],xm=new ie,fy=new Nt,Uo=new $t,Fo=new sn,ea=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,fy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ie),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),xm.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(xm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Fo.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xs),_m.multiplyMatrices(n,xs),Uo.matrixWorld=_m,Uo.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let c=Vc[o];c.instanceId=s,c.object=this,e.push(c)}Vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(r*this.count),r,this.count,$s,Ve));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rr=new sn,py=new nt(.5,.5),kc=new P,Ui=class{constructor(t=new ze,e=new ze,n=new ze,r=new ze,s=new ze,o=new ze){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],d=s[4],f=s[5],p=s[6],g=s[7],_=s[8],M=s[9],x=s[10],y=s[11],S=s[12],m=s[13],h=s[14],v=s[15];if(r[0].setComponents(l-o,g-d,y-_,v-S).normalize(),r[1].setComponents(l+o,g+d,y+_,v+S).normalize(),r[2].setComponents(l+a,g+f,y+M,v+m).normalize(),r[3].setComponents(l-a,g-f,y-M,v-m).normalize(),n)r[4].setComponents(c,p,x,h).normalize(),r[5].setComponents(l-c,g-p,y-x,v-h).normalize();else if(r[4].setComponents(l-c,g-p,y-x,v-h).normalize(),e===qn)r[5].setComponents(l+c,g+p,y+x,v+h).normalize();else if(e===Es)r[5].setComponents(c,p,x,h).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=py.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(kc.x=r.normal.x>0?t.max.x:t.min.x,kc.y=r.normal.y>0?t.max.y:t.min.y,kc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ym=new Nt,na=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];ym.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ui),n[r].setFromProjectionMatrix(ym,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ui),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Ku(i,t){return i-t}function my(i,t){return i.z-t.z}function gy(i,t){return t.z-i.z}var hd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},An=new Nt,_y=new Jt(1,1,1),xy=new Ui,yy=new na,Gc=new ie,Cr=new sn,ju=new P,vm=new P,Sm=new P,vy=new P,Qu=new hd,pn=new $t,Hc=[];function Sy(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,i.getComponent(s,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function fi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var ia=class extends $t{constructor(t,e,n=e*2,r){super(new we,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Ln(e,t,t,Ze,Ve);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Ln(e,t,t,Vr,$e);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Ln(e,t,t,Ze,Ve);n.colorSpace=ce.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,d=new a.constructor(n*c),f=new be(d,c,l);e.setAttribute(s,f)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(r):new Uint16Array(r);e.setIndex(new be(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=t.getAttribute(n),s=e.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingBoxAt(s,Gc).applyMatrix4(An),t.union(Gc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingSphereAt(s,Cr).applyMatrix4(An),t.union(Cr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ku),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;An.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(_y.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?o.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ku),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,t),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(r&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let d in n.attributes){let f=e.getAttribute(d),p=n.getAttribute(d);Sy(f,p,c);let g=f.itemSize;for(let _=f.count,M=l;_<M;_++){let x=c+_;for(let y=0;y<g;y++)p.setComponent(x,y,0)}p.needsUpdate=!0,p.addUpdateRange(c*g,l*g)}if(r){let d=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let p=0;p<o.count;p++)s.setX(d+p,c+o.getX(p));for(let p=o.count,g=f;p<g;p++)s.setX(d+p,c);s.needsUpdate=!0,s.addUpdateRange(d,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let r=0,s=n.length;r<s;r++)n[r].active&&n[r].geometryIndex===t&&this.deleteInstance(r);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,r=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=r[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){let{indexStart:d,vertexStart:f,reservedIndexCount:p}=l,g=s.index,_=g.array,M=t-f;for(let x=d;x<d+p;x++)_[x]=_[x]+M;g.array.copyWithin(e,d,d+p),g.addUpdateRange(e,p),g.needsUpdate=!0,l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:d,reservedVertexCount:f}=l,p=s.attributes;for(let g in p){let _=p[g],{array:M,itemSize:x}=_;M.copyWithin(t*x,d*x,(d+f)*x),_.addUpdateRange(t*x,f*x),_.needsUpdate=!0}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingBox===null){let s=new ie,o=n.index,a=n.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let d=c;o&&(d=o.getX(d)),s.expandByPoint(ju.fromBufferAttribute(a,d))}r.boundingBox=s}return e.copy(r.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingSphere===null){let s=new sn;this.getBoundingBoxAt(t,Gc),Gc.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=r.start,d=r.start+r.count;l<d;l++){let f=l;o&&(f=o.getX(f)),ju.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(ju))}s.radius=Math.sqrt(c),r.boundingSphere=s}return e.copy(r.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,r=this._matricesTexture.image.data;return e.toArray(r,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Ku);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let r=new Int32Array(t),s=new Int32Array(t);fi(this._multiDrawCounts,r),fi(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s;let o=new Int32Array(t),a=new Int32Array(t),c=new Int32Array(t);fi(this._mergedDrawCounts,o),fi(this._mergedDrawStarts,a),fi(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=t;let l=this._indirectTexture,d=this._matricesTexture,f=this._colorsTexture;l.dispose(),this._initIndirectTexture(),fi(l.image.data,this._indirectTexture.image.data),d.dispose(),this._initMatricesTexture(),fi(d.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),fi(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new we,this._initializeGeometry(s));let o=this.geometry;s.index&&fi(s.index.array,o.index.array);for(let a in s.attributes)fi(s.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;pn.material=this.material,pn.geometry.index=o.index,pn.geometry.attributes=o.attributes,pn.geometry.boundingBox===null&&(pn.geometry.boundingBox=new ie),pn.geometry.boundingSphere===null&&(pn.geometry.boundingSphere=new sn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,d=r[l];pn.geometry.setDrawRange(d.start,d.count),this.getMatrixAt(a,pn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,pn.geometry.boundingBox),this.getBoundingSphereAt(l,pn.geometry.boundingSphere),pn.raycast(t,Hc);for(let f=0,p=Hc.length;f<p;f++){let g=Hc[f];g.object=this,g.batchId=a,e.push(g)}Hc.length=0}pn.material=null,pn.geometry.index=null,pn.geometry.attributes={},pn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,r="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=e.getIndex(),o=s===null?1:s.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,d=this._multiDrawCounts,f=this._mergedDrawStarts,p=this._mergedDrawCounts,g=this._mergedDrawInstanceCounts,_=this._geometryInfo,M=this.perObjectFrustumCulled,x=this._indirectTexture,y=x.image.data,S=t.isArrayCamera?yy:xy;M&&(t.isArrayCamera?S.setFromArrayCamera(t):(An.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),S.setFromProjectionMatrix(An,t.coordinateSystem,t.reversedDepth)));let m=0,h=0;if(this.sortObjects){An.copy(this.matrixWorld).invert(),vm.setFromMatrixPosition(t.matrixWorld).applyMatrix4(An),Sm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(An);for(let w=0,b=c.length;w<b;w++)if(c[w].visible&&c[w].active){let A=c[w].geometryIndex;this.getMatrixAt(w,An),this.getBoundingSphereAt(A,Cr).applyMatrix4(An);let T=!1;if(M&&(T=!S.intersectsSphere(Cr)),!T){let E=_[A],R=vy.subVectors(Cr.center,vm).dot(Sm);Qu.push(E.start,E.count,R,w)}}let v=Qu.list,u=this.customSort;u===null?v.sort(n.transparent?gy:my):u.call(this,v,t);for(let w=0,b=v.length;w<b;w++){let A=v[w],T=A.start*o*a,E=A.count*a;r==="merged"?h>0&&f[h-1]===T&&p[h-1]===E?g[h-1]++:(f[h]=T,p[h]=E,g[h]=1,h++):(l[m]=T,d[m]=E),y[m]=A.index,m++}Qu.reset()}else for(let v=0,u=c.length;v<u;v++)if(c[v].visible&&c[v].active){let w=c[v].geometryIndex,b=!1;if(M&&(this.getMatrixAt(v,An),this.getBoundingSphereAt(w,Cr).applyMatrix4(An),b=!S.intersectsSphere(Cr)),!b){let A=_[w],T=A.start*o*a,E=A.count*a;r==="merged"?h>0&&f[h-1]===T&&p[h-1]===E?g[h-1]++:(f[h]=T,p[h]=E,g[h]=1,h++):(l[m]=T,d[m]=E),y[m]=v,m++}}x.needsUpdate=!0,this._multiDrawCount=m,this._mergedDrawCount=h,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,r,s){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,s)}onBeforeShadow(t,e,n,r,s,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(r,s,o)}},Ls=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ml=new P,gl=new P,Mm=new Nt,Oo=new Be,Wc=new sn,td=new P,bm=new P,rr=class extends Fe{constructor(t=new we,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ml.fromBufferAttribute(e,r-1),gl.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ml.distanceTo(gl);t.setAttribute("lineDistance",new pe(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(r),Wc.radius+=s,t.ray.intersectsSphere(Wc)===!1)return;Mm.copy(r).invert(),Oo.copy(t.ray).applyMatrix4(Mm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let M=g,x=_-1;M<x;M+=l){let y=d.getX(M),S=d.getX(M+1),m=Xc(this,t,Oo,c,y,S,M);m&&e.push(m)}if(this.isLineLoop){let M=d.getX(_-1),x=d.getX(g),y=Xc(this,t,Oo,c,M,x,_-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let M=g,x=_-1;M<x;M+=l){let y=Xc(this,t,Oo,c,M,M+1,M);y&&e.push(y)}if(this.isLineLoop){let M=Xc(this,t,Oo,c,_-1,g,_-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(ml.fromBufferAttribute(a,r),gl.fromBufferAttribute(a,s),e.distanceSqToSegment(ml,gl,td,bm)>n)return;td.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(td);if(!(l<t.near||l>t.far))return{distance:l,point:bm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wm=new P,Tm=new P,Ns=class extends rr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)wm.fromBufferAttribute(e,r),Tm.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+wm.distanceTo(Tm);t.setAttribute("lineDistance",new pe(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Us=class extends rr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},_l=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Am=new Nt,ud=new Be,qc=new sn,Yc=new P,Fs=class extends Fe{constructor(t=new we,e=new _l){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),qc.radius+=s,t.ray.intersectsSphere(qc)===!1)return;Am.copy(r).invert(),ud.copy(t.ray).applyMatrix4(Am);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let _=p,M=g;_<M;_++){let x=l.getX(_);Yc.fromBufferAttribute(f,x),Em(Yc,x,c,r,t,e,this)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,M=g;_<M;_++)Yc.fromBufferAttribute(f,_),Em(Yc,_,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Em(i,t,e,n,r,s,o){let a=ud.distanceSqToPoint(i);if(a<e){let c=new P;ud.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ra=class extends Mn{constructor(t=[],e=Br,n,r,s,o,a,c,l,d){super(t,e,n,r,s,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Os=class extends Mn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Mn{constructor(t,e,n=$e,r,s,o,a=Ie,c=Ie,l,d=Ni,f=1){if(d!==Ni&&d!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,r,s,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Fi{constructor(t,e=$e,n=Br,r,s,o=Ie,a=Ie,c,l=Ni){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,r,s,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class i extends we{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],d=[],f=[],p=0,g=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function _(M,x,y,S,m,h,v,u,w,b,A){let T=h/w,E=v/b,R=h/2,C=v/2,L=u/2,U=w+1,O=b+1,F=0,W=0,z=new P;for(let J=0;J<O;J++){let X=J*E-C;for(let at=0;at<U;at++){let mt=at*T-R;z[M]=mt*S,z[x]=X*m,z[y]=L,l.push(z.x,z.y,z.z),z[M]=0,z[x]=0,z[y]=u>0?1:-1,d.push(z.x,z.y,z.z),f.push(at/w),f.push(1-J/b),F+=1}}for(let J=0;J<b;J++)for(let X=0;X<w;X++){let at=p+X+U*J,mt=p+X+U*(J+1),G=p+(X+1)+U*(J+1),tt=p+(X+1)+U*J;c.push(at,mt,tt),c.push(mt,G,tt),W+=6}a.addGroup(g,W,A),g+=W,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var aa=class i extends we{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new P,d=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let g=n+f/e*r;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[p]/t+1)/2,d.y=(o[p+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oi=class i extends we{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let d=[],f=[],p=[],g=[],_=0,M=[],x=n/2,y=0;S(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(d),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(g,2));function S(){let h=new P,v=new P,u=0,w=(e-t)/n;for(let b=0;b<=s;b++){let A=[],T=b/s,E=T*(e-t)+t;for(let R=0;R<=r;R++){let C=R/r,L=C*c+a,U=Math.sin(L),O=Math.cos(L);v.x=E*U,v.y=-T*n+x,v.z=E*O,f.push(v.x,v.y,v.z),h.set(U,w,O).normalize(),p.push(h.x,h.y,h.z),g.push(C,1-T),A.push(_++)}M.push(A)}for(let b=0;b<r;b++)for(let A=0;A<s;A++){let T=M[A][b],E=M[A+1][b],R=M[A+1][b+1],C=M[A][b+1];(t>0||A!==0)&&(d.push(T,E,C),u+=3),(e>0||A!==s-1)&&(d.push(E,R,C),u+=3)}l.addGroup(y,u,0),y+=u}function m(h){let v=_,u=new nt,w=new P,b=0,A=h===!0?t:e,T=h===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*T,0),p.push(0,T,0),g.push(.5,.5),_++;let E=_;for(let R=0;R<=r;R++){let L=R/r*c+a,U=Math.cos(L),O=Math.sin(L);w.x=A*O,w.y=x*T,w.z=A*U,f.push(w.x,w.y,w.z),p.push(0,T,0),u.x=U*.5+.5,u.y=O*.5*T+.5,g.push(u.x,u.y),_++}for(let R=0;R<r;R++){let C=v+R,L=E+R;h===!0?d.push(L,L+1,C):d.push(L+1,L,C),b+=3}l.addGroup(y,b,h===!0?1:2),y+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let d=n[r],p=n[r+1]-d,g=(o-d)/p;return(r+g)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new nt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,r=[],s=[],o=[],a=new P,c=new Nt;for(let g=0;g<=t;g++){let _=g/t;r[g]=this.getTangentAt(_,new P)}s[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,d=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=t;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ee(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(a,_))}o[g].crossVectors(r[g],s[g])}if(e===!0){let g=Math.acos(ee(s[0].dot(s[t]),-1,1));g/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(g=-g);for(let _=1;_<=t;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],g*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Bs=class extends On{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,g=l-this.aY;c=p*d-g*f+this.aX,l=p*f+g*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends Bs{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,d,f){let p=(o-s)/l-(a-s)/(l+d)+(a-o)/d,g=(a-o)/d-(c-o)/(d+f)+(c-a)/f;p*=d,g*=d,r(o,a,p,g)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Rm=new P,Cm=new P,ed=new qd,nd=new qd,id=new qd,sr=class extends On{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new P){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,d;this.closed||a>0?l=r[(a-1)%s]:(Cm.subVectors(r[0],r[1]).add(r[0]),l=Cm);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Rm.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Rm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(f),g),M=Math.pow(f.distanceToSquared(p),g),x=Math.pow(p.distanceToSquared(d),g);M<1e-4&&(M=1),_<1e-4&&(_=M),x<1e-4&&(x=M),ed.initNonuniformCatmullRom(l.x,f.x,p.x,d.x,_,M,x),nd.initNonuniformCatmullRom(l.y,f.y,p.y,d.y,_,M,x),id.initNonuniformCatmullRom(l.z,f.z,p.z,d.z,_,M,x)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(l.x,f.x,p.x,d.x,this.tension),nd.initCatmullRom(l.y,f.y,p.y,d.y,this.tension),id.initCatmullRom(l.z,f.z,p.z,d.z,this.tension));return n.set(ed.calc(c),nd.calc(c),id.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Im(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function My(i,t){let e=1-i;return e*e*t}function by(i,t){return 2*(1-i)*i*t}function wy(i,t){return i*i*t}function ko(i,t,e,n){return My(i,t)+by(i,e)+wy(i,n)}function Ty(i,t){let e=1-i;return e*e*e*t}function Ay(i,t){let e=1-i;return 3*e*e*i*t}function Ey(i,t){return 3*(1-i)*i*i*t}function Ry(i,t){return i*i*i*t}function Go(i,t,e,n,r){return Ty(i,t)+Ay(i,e)+Ey(i,n)+Ry(i,r)}var ca=class extends On{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Go(t,r.x,s.x,o.x,a.x),Go(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends On{constructor(t=new P,e=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new P){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Go(t,r.x,s.x,o.x,a.x),Go(t,r.y,s.y,o.y,a.y),Go(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends On{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends On{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends On{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ko(t,r.x,s.x,o.x),ko(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends On{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ko(t,r.x,s.x,o.x),ko(t,r.y,s.y,o.y),ko(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],d=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Im(a,c.x,l.x,d.x,f.x),Im(a,c.y,l.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new nt().fromArray(r))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:sr,CubicBezierCurve:ca,CubicBezierCurve3:yl,EllipseCurve:Bs,LineCurve:la,LineCurve3:vl,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:da}),Ml=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Sl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},fa=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new la(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ha(this.currentPoint.clone(),new nt(t,e),new nt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new ca(this.currentPoint.clone(),new nt(t,e),new nt(n,r),new nt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new Bs(t,e,n,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lr=class extends fa{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new fa().fromJSON(r))}return this}};function Cy(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Ag(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Ny(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let d=a,f=c;for(let p=e;p<r;p+=e){let g=i[p],_=i[p+1];g<a&&(a=g),_<c&&(c=_),g>d&&(d=g),_>f&&(f=_)}l=Math.max(d-a,f-c),l=l!==0?32767/l:0}return pa(s,o,e,a,c,l,0),o}function Ag(i,t,e,n,r){let s;if(r===Xy(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Pm(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Pm(o/n|0,i[o],i[o+1],s);return s&&zs(s,s.next)&&(ga(s),s=s.next),s}function Nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,r,s,o){if(!i)return;!o&&s&&zy(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Py(i,n,r,s):Iy(i)){t.push(c.i,i.i,l.i),ga(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Dy(Nr(i),t),pa(i,t,e,n,r,s,2)):o===2&&Ly(i,t,e,n,r,s):pa(Nr(i),t,e,n,r,s,1);break}}}function Iy(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,d=Math.min(r,s,o),f=Math.min(a,c,l),p=Math.max(r,s,o),g=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=d&&_.x<=p&&_.y>=f&&_.y<=g&&Bo(r,a,s,c,o,l,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Py(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Ue(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,d=r.y,f=s.y,p=o.y,g=Math.min(a,c,l),_=Math.min(d,f,p),M=Math.max(a,c,l),x=Math.max(d,f,p),y=dd(g,_,t,e,n),S=dd(M,x,t,e,n),m=i.prevZ,h=i.nextZ;for(;m&&m.z>=y&&h&&h.z<=S;){if(m.x>=g&&m.x<=M&&m.y>=_&&m.y<=x&&m!==r&&m!==o&&Bo(a,d,c,f,l,p,m.x,m.y)&&Ue(m.prev,m,m.next)>=0||(m=m.prevZ,h.x>=g&&h.x<=M&&h.y>=_&&h.y<=x&&h!==r&&h!==o&&Bo(a,d,c,f,l,p,h.x,h.y)&&Ue(h.prev,h,h.next)>=0))return!1;h=h.nextZ}for(;m&&m.z>=y;){if(m.x>=g&&m.x<=M&&m.y>=_&&m.y<=x&&m!==r&&m!==o&&Bo(a,d,c,f,l,p,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;h&&h.z<=S;){if(h.x>=g&&h.x<=M&&h.y>=_&&h.y<=x&&h!==r&&h!==o&&Bo(a,d,c,f,l,p,h.x,h.y)&&Ue(h.prev,h,h.next)>=0)return!1;h=h.nextZ}return!0}function Dy(i,t){let e=i;do{let n=e.prev,r=e.next.next;!zs(n,r)&&Rg(n,e,e.next,r)&&ma(n,r)&&ma(r,n)&&(t.push(n.i,e.i,r.i),ga(e),ga(e.next),e=i=r),e=e.next}while(e!==i);return Nr(e)}function Ly(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gy(o,a)){let c=Cg(o,a);o=Nr(o,o.next),c=Nr(c,c.next),pa(o,t,e,n,r,s,0),pa(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Ny(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Ag(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(ky(l))}r.sort(Uy);for(let s=0;s<r.length;s++)e=Fy(r[s],e);return e}function Uy(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Fy(i,t){let e=Oy(i,t);if(!e)return t;let n=Cg(e,i);return Nr(n,n.next),Nr(e,e.next)}function Oy(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(zs(i,e))return e;do{if(zs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Eg(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let f=Math.abs(r-e.y)/(n-e.x);ma(e,i)&&(f<d||f===d&&(e.x>o.x||e.x===o.x&&By(o,e)))&&(o=e,d=f)}e=e.next}while(e!==a);return o}function By(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function zy(i,t,e,n){let r=i;do r.z===0&&(r.z=dd(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Vy(r)}function Vy(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function dd(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ky(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Eg(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Bo(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Eg(i,t,e,n,r,s,o,a)}function Gy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hy(i,t)&&(ma(i,t)&&ma(t,i)&&Wy(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||zs(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zs(i,t){return i.x===t.x&&i.y===t.y}function Rg(i,t,e,n){let r=Jc(Ue(i,t,e)),s=Jc(Ue(i,t,n)),o=Jc(Ue(e,n,i)),a=Jc(Ue(e,n,t));return!!(r!==s&&o!==a||r===0&&Zc(i,e,t)||s===0&&Zc(i,n,t)||o===0&&Zc(e,i,n)||a===0&&Zc(e,t,n))}function Zc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jc(i){return i>0?1:i<0?-1:0}function Hy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function Wy(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cg(i,t){let e=fd(i.i,i.x,i.y),n=fd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Pm(i,t,e,n){let r=fd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xy(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var pd=class{static triangulate(t,e,n=2){return Cy(t,e,n)}},Ir=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Dm(t),Lm(n,t);let o=t.length;e.forEach(Dm);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Lm(n,e[c]);let a=pd.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Dm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vs=class i extends we{constructor(t=new Lr([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new pe(r,3)),this.setAttribute("uv",new pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:g-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:qy,m,h=!1,v,u,w,b;if(y){m=y.getSpacedPoints(d),h=!0,p=!1;let H=y.isCatmullRomCurve3?y.closed:!1;v=y.computeFrenetFrames(d,H),u=new P,w=new P,b=new P}p||(x=0,g=0,_=0,M=0);let A=a.extractPoints(l),T=A.shape,E=A.holes;if(!Ir.isClockWise(T)){T=T.reverse();for(let H=0,K=E.length;H<K;H++){let Q=E[H];Ir.isClockWise(Q)&&(E[H]=Q.reverse())}}function C(H){let Q=10000000000000001e-36,lt=H[0];for(let ft=1;ft<=H.length;ft++){let Mt=ft%H.length,xt=H[Mt],Ut=xt.x-lt.x,Ft=xt.y-lt.y,Ot=Ut*Ut+Ft*Ft,V=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(lt.x),Math.abs(lt.y)),te=Q*V*V;if(Ot<=te){H.splice(Mt,1),ft--;continue}lt=xt}}C(T),E.forEach(C);let L=E.length,U=T;for(let H=0;H<L;H++){let K=E[H];T=T.concat(K)}function O(H,K,Q){return K||Qt("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(K,Q)}let F=T.length;function W(H,K,Q){let lt,ft,Mt,xt=H.x-K.x,Ut=H.y-K.y,Ft=Q.x-H.x,Ot=Q.y-H.y,V=xt*xt+Ut*Ut,te=xt*Ot-Ut*Ft;if(Math.abs(te)>Number.EPSILON){let Bt=Math.sqrt(V),Wt=Math.sqrt(Ft*Ft+Ot*Ot),dt=K.x-Ut/Bt,jt=K.y+xt/Bt,zt=Q.x-Ot/Wt,qt=Q.y+Ft/Wt,N=((zt-dt)*Ot-(qt-jt)*Ft)/(xt*Ot-Ut*Ft);lt=dt+xt*N-H.x,ft=jt+Ut*N-H.y;let I=lt*lt+ft*ft;if(I<=2)return new nt(lt,ft);Mt=Math.sqrt(I/2)}else{let Bt=!1;xt>Number.EPSILON?Ft>Number.EPSILON&&(Bt=!0):xt<-Number.EPSILON?Ft<-Number.EPSILON&&(Bt=!0):Math.sign(Ut)===Math.sign(Ot)&&(Bt=!0),Bt?(lt=-Ut,ft=xt,Mt=Math.sqrt(V)):(lt=xt,ft=Ut,Mt=Math.sqrt(V/2))}return new nt(lt/Mt,ft/Mt)}let z=[];for(let H=0,K=U.length,Q=K-1,lt=H+1;H<K;H++,Q++,lt++)Q===K&&(Q=0),lt===K&&(lt=0),z[H]=W(U[H],U[Q],U[lt]);let J=[],X,at=z.concat();for(let H=0,K=L;H<K;H++){let Q=E[H];X=[];for(let lt=0,ft=Q.length,Mt=ft-1,xt=lt+1;lt<ft;lt++,Mt++,xt++)Mt===ft&&(Mt=0),xt===ft&&(xt=0),X[lt]=W(Q[lt],Q[Mt],Q[xt]);J.push(X),at=at.concat(X)}let mt;if(x===0)mt=Ir.triangulateShape(U,E);else{let H=[],K=[];for(let Q=0;Q<x;Q++){let lt=Q/x,ft=g*Math.cos(lt*Math.PI/2),Mt=_*Math.sin(lt*Math.PI/2)+M;for(let xt=0,Ut=U.length;xt<Ut;xt++){let Ft=O(U[xt],z[xt],Mt);pt(Ft.x,Ft.y,-ft),lt===0&&H.push(Ft)}for(let xt=0,Ut=L;xt<Ut;xt++){let Ft=E[xt];X=J[xt];let Ot=[];for(let V=0,te=Ft.length;V<te;V++){let Bt=O(Ft[V],X[V],Mt);pt(Bt.x,Bt.y,-ft),lt===0&&Ot.push(Bt)}lt===0&&K.push(Ot)}}mt=Ir.triangulateShape(H,K)}let G=mt.length,tt=_+M;for(let H=0;H<F;H++){let K=p?O(T[H],at[H],tt):T[H];h?(w.copy(v.normals[0]).multiplyScalar(K.x),u.copy(v.binormals[0]).multiplyScalar(K.y),b.copy(m[0]).add(w).add(u),pt(b.x,b.y,b.z)):pt(K.x,K.y,0)}for(let H=1;H<=d;H++)for(let K=0;K<F;K++){let Q=p?O(T[K],at[K],tt):T[K];h?(w.copy(v.normals[H]).multiplyScalar(Q.x),u.copy(v.binormals[H]).multiplyScalar(Q.y),b.copy(m[H]).add(w).add(u),pt(b.x,b.y,b.z)):pt(Q.x,Q.y,f/d*H)}for(let H=x-1;H>=0;H--){let K=H/x,Q=g*Math.cos(K*Math.PI/2),lt=_*Math.sin(K*Math.PI/2)+M;for(let ft=0,Mt=U.length;ft<Mt;ft++){let xt=O(U[ft],z[ft],lt);pt(xt.x,xt.y,f+Q)}for(let ft=0,Mt=E.length;ft<Mt;ft++){let xt=E[ft];X=J[ft];for(let Ut=0,Ft=xt.length;Ut<Ft;Ut++){let Ot=O(xt[Ut],X[Ut],lt);h?pt(Ot.x,Ot.y+m[d-1].y,m[d-1].x+Q):pt(Ot.x,Ot.y,f+Q)}}}gt(),_t();function gt(){let H=r.length/3;if(p){let K=0,Q=F*K;for(let lt=0;lt<G;lt++){let ft=mt[lt];$(ft[2]+Q,ft[1]+Q,ft[0]+Q)}K=d+x*2,Q=F*K;for(let lt=0;lt<G;lt++){let ft=mt[lt];$(ft[0]+Q,ft[1]+Q,ft[2]+Q)}}else{for(let K=0;K<G;K++){let Q=mt[K];$(Q[2],Q[1],Q[0])}for(let K=0;K<G;K++){let Q=mt[K];$(Q[0]+F*d,Q[1]+F*d,Q[2]+F*d)}}n.addGroup(H,r.length/3-H,0)}function _t(){let H=r.length/3,K=0;ct(U,K),K+=U.length;for(let Q=0,lt=E.length;Q<lt;Q++){let ft=E[Q];ct(ft,K),K+=ft.length}n.addGroup(H,r.length/3-H,1)}function ct(H,K){let Q=H.length;for(;--Q>=0;){let lt=Q,ft=Q-1;ft<0&&(ft=H.length-1);for(let Mt=0,xt=d+x*2;Mt<xt;Mt++){let Ut=F*Mt,Ft=F*(Mt+1),Ot=K+lt+Ut,V=K+ft+Ut,te=K+ft+Ft,Bt=K+lt+Ft;ut(Ot,V,te,Bt)}}}function pt(H,K,Q){c.push(H),c.push(K),c.push(Q)}function $(H,K,Q){Rt(H),Rt(K),Rt(Q);let lt=r.length/3,ft=S.generateTopUV(n,r,lt-3,lt-2,lt-1);it(ft[0]),it(ft[1]),it(ft[2])}function ut(H,K,Q,lt){Rt(H),Rt(K),Rt(lt),Rt(K),Rt(Q),Rt(lt);let ft=r.length/3,Mt=S.generateSideWallUV(n,r,ft-6,ft-3,ft-2,ft-1);it(Mt[0]),it(Mt[1]),it(Mt[3]),it(Mt[1]),it(Mt[2]),it(Mt[3])}function Rt(H){r.push(c[H*3+0]),r.push(c[H*3+1]),r.push(c[H*3+2])}function it(H){s.push(H.x),s.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yy(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Sl[r.type]().fromJSON(r)),new i(n,t.options)}},qy={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],d=t[r*3+1];return[new nt(s,o),new nt(a,c),new nt(l,d)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],f=t[n*3+2],p=t[r*3],g=t[r*3+1],_=t[r*3+2],M=t[s*3],x=t[s*3+1],y=t[s*3+2];return Math.abs(a-d)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-f),new nt(p,1-_),new nt(M,1-y)]:[new nt(a,1-c),new nt(d,1-f),new nt(g,1-_),new nt(x,1-y)]}};function Yy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _a=class i extends we{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ee(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],d=1/e,f=new P,p=new nt,g=new P,_=new P,M=new P,x=0,y=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,y=t[S+1].y-t[S].y,g.x=y*1,g.y=-x,g.z=y*0,M.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:x=t[S+1].x-t[S].x,y=t[S+1].y-t[S].y,g.x=y*1,g.y=-x,g.z=y*0,_.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),c.push(g.x,g.y,g.z),M.copy(_)}for(let S=0;S<=e;S++){let m=n+S*d*r,h=Math.sin(m),v=Math.cos(m);for(let u=0;u<=t.length-1;u++){f.x=t[u].x*h,f.y=t[u].y,f.z=t[u].x*v,o.push(f.x,f.y,f.z),p.x=S/e,p.y=u/(t.length-1),a.push(p.x,p.y);let w=c[3*u+0]*h,b=c[3*u+1],A=c[3*u+0]*v;l.push(w,b,A)}}for(let S=0;S<e;S++)for(let m=0;m<t.length-1;m++){let h=m+S*t.length,v=h,u=h+t.length,w=h+t.length+1,b=h+1;s.push(v,u,b),s.push(w,b,u)}this.setIndex(s),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var xa=class i extends we{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,d=c+1,f=t/a,p=e/c,g=[],_=[],M=[],x=[];for(let y=0;y<d;y++){let S=y*p-o;for(let m=0;m<l;m++){let h=m*f-s;_.push(h,-S,0),M.push(0,0,1),x.push(m/a),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let S=0;S<a;S++){let m=S+l*y,h=S+l*(y+1),v=S+1+l*(y+1),u=S+1+l*y;g.push(m,h,u),g.push(h,v,u)}this.setIndex(g),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(M,3)),this.setAttribute("uv",new pe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _i=class i extends we{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],f=new P,p=new P,g=[],_=[],M=[],x=[];for(let y=0;y<=n;y++){let S=[],m=y/n,h=o+m*a,v=t*Math.cos(h),u=Math.sqrt(t*t-v*v),w=0;y===0&&o===0?w=.5/e:y===n&&c===Math.PI&&(w=-.5/e);for(let b=0;b<=e;b++){let A=b/e,T=r+A*s;f.x=-u*Math.cos(T),f.y=v,f.z=u*Math.sin(T),_.push(f.x,f.y,f.z),p.copy(f).normalize(),M.push(p.x,p.y,p.z),x.push(A+w,1-m),S.push(l++)}d.push(S)}for(let y=0;y<n;y++)for(let S=0;S<e;S++){let m=d[y][S+1],h=d[y][S],v=d[y+1][S],u=d[y+1][S+1];(y!==0||o>0)&&g.push(m,h,u),(y!==n-1||c<Math.PI)&&g.push(h,v,u)}this.setIndex(g),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(M,3)),this.setAttribute("uv",new pe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ya=class i extends we{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],d=[],f=[],p=new P,g=new P,_=new P;for(let M=0;M<=n;M++){let x=o+M/n*a;for(let y=0;y<=r;y++){let S=y/r*s;g.x=(t+e*Math.cos(x))*Math.cos(S),g.y=(t+e*Math.cos(x))*Math.sin(S),g.z=e*Math.sin(x),l.push(g.x,g.y,g.z),p.x=t*Math.cos(S),p.y=t*Math.sin(S),_.subVectors(g,p).normalize(),d.push(_.x,_.y,_.z),f.push(y/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=r;x++){let y=(r+1)*M+x-1,S=(r+1)*(M-1)+x-1,m=(r+1)*(M-1)+x,h=(r+1)*M+x;c.push(y,S,h),c.push(S,m,h)}this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ks=class i extends we{constructor(t=new ua(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new nt,d=new P,f=[],p=[],g=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(g,2));function M(){for(let m=0;m<e;m++)x(m);x(s===!1?e:0),S(),y()}function x(m){d=t.getPointAt(m/e,d);let h=o.normals[m],v=o.binormals[m];for(let u=0;u<=r;u++){let w=u/r*Math.PI*2,b=Math.sin(w),A=-Math.cos(w);c.x=A*h.x+b*v.x,c.y=A*h.y+b*v.y,c.z=A*h.z+b*v.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function y(){for(let m=1;m<=e;m++)for(let h=1;h<=r;h++){let v=(r+1)*(m-1)+(h-1),u=(r+1)*m+(h-1),w=(r+1)*m+h,b=(r+1)*(m-1)+h;_.push(v,u,b),_.push(u,w,b)}}function S(){for(let m=0;m<=e;m++)for(let h=0;h<=r;h++)l.x=m/e,l.y=h/r,g.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var va=class extends Fn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Nm(r))r.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Nm(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let r in n)t[r]=n[r]}return t}function Nm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Ig={clone:kr,merge:_n},Jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$y=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jy,this.fragmentShader=$y,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Zy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(r.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new P().fromArray(r.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},or=class extends Ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Sa=class extends Fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wl=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $c(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ar=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends ar{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case cd:s=t,a=2*e-n;break;case ld:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cd:o=t,c=2*n-e;break;case ld:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-e)/(r-e),M=_*_,x=M*_,y=-p*x+2*p*M-p*_,S=(1+p)*x+(-1.5-2*p)*M+(-.5+p)*_+1,m=(-1-g)*x+(1.5+g)*M+.5*_,h=g*x-g*M;for(let v=0;v!==a;++v)s[v]=y*o[d+v]+S*o[l+v]+m*o[c+v]+h*o[f+v];return s}},El=class extends ar{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(r-e),f=1-d;for(let p=0;p!==a;++p)s[p]=o[l+p]*f+o[c+p]*d;return s}},Rl=class extends ar{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends ar{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let _=(n-e)/(r-e),M=1-_;for(let x=0;x!==a;++x)s[x]=o[l+x]*M+o[c+x]*_;return s}let p=a*2,g=t-1;for(let _=0;_!==a;++_){let M=o[l+_],x=o[c+_],y=g*p+_*2,S=f[y],m=f[y+1],h=t*p+_*2,v=d[h],u=d[h+1],w=jy(n,e,S,v,r);s[_]=Pg(w,M,m,u,x)}return s}};function Pg(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Ky(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function jy(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=Pg(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let c=Ky(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Bn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),$c(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break;case od:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return od}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;$c(this.settings)&&(Um(this.settings.inTangents,t),Um(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;$c(this.settings)&&(Fm(this.settings.inTangents,t),Fm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&Nx(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tl,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*n,p=f-n,g=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[p+_]||M!==e[g+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[f+g]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,$c(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Um(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=hl;var cr=class extends Bn{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ho;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Il.prototype.ValueTypeName="color";var Pl=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Pl.prototype.ValueTypeName="number";var Dl=class extends ar{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let d=l+a;l!==d;l+=4)Nn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ma=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Bn{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ho;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Ll.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=l.length;f<p;f+=2){let g=l[f],_=l[f+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new Nl,Ul=class{constructor(t){this.manager=t!==void 0?t:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ba=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rd=new Nt,Om=new P,Bm=new P,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Om.setFromMatrixPosition(t.matrixWorld),e.position.copy(Om),Bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kc=new P,jc=new Nn,pi=new P,Ta=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kc,jc,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Kc,jc,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nr=new P,zm=new nt,Vm=new nt,gn=class extends Ta{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,zm,Vm),e.subVectors(Vm,zm)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var md=class extends wa{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Aa=class extends Gs{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ea=class extends Ta{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gd=class extends wa{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vs=-90,Ss=1,Ws=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(vs,Ss,t,e);r.layers=this.layers,this.add(r);let s=new gn(vs,Ss,t,e);s.layers=this.layers,this.add(s);let o=new gn(vs,Ss,t,e);o.layers=this.layers,this.add(o);let a=new gn(vs,Ss,t,e);a.layers=this.layers,this.add(a);let c=new gn(vs,Ss,t,e);c.layers=this.layers,this.add(c);let l=new gn(vs,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,d]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,p,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Fl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zd="\\[\\]\\.:\\/",Qy=new RegExp("["+Zd+"]","g"),Jd="[^"+Zd+"]",tv="[^"+Zd.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",Jd),nv=/(WCOD+)?/.source.replace("WCOD",tv),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),sv=new RegExp("^"+ev+nv+iv+rv+"$"),ov=["material","materials","bones","map"],_d=class{constructor(t,e,n){let r=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qy,"")}static parseTrackName(t){let e=sv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ov.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=_d;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HT=new Float32Array(1);var Xs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ef=class ef{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};ef.prototype.isMatrix2=!0;var xd=ef;var km=new P,Qc=new P,Ms=new P,bs=new P,sd=new P,av=new P,cv=new P,Te=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){km.subVectors(t,this.start),Qc.subVectors(this.end,this.start);let n=Qc.dot(Qc);if(n===0)return 0;let s=Qc.dot(km)/n;return e&&(s=ee(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=av,n=cv){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,d=t.end;Ms.subVectors(l,a),bs.subVectors(d,c),sd.subVectors(a,c);let f=Ms.dot(Ms),p=bs.dot(bs),g=bs.dot(sd);if(f<=r&&p<=r)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(f<=r)s=0,o=g/p,o=ee(o,0,1);else{let _=Ms.dot(sd);if(p<=r)o=0,s=ee(-_/f,0,1);else{let M=Ms.dot(bs),x=f*p-M*M;x!==0?s=ee((M*g-_*p)/x,0,1):s=0,o=(M*s+g)/p,o<0?(o=0,s=ee(-_/f,0,1)):o>1&&(o=1,s=ee((M-_)/f,0,1))}}return e.copy(a).addScaledVector(Ms,s),n.copy(c).addScaledVector(bs,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ra=class extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $d(i,t,e,n){let r=lv(n);switch(e){case Nd:return i*t;case $s:return i*t/r.components*r.byteLength;case Vr:return i*t/r.components*r.byteLength;case vi:return i*t*2/r.components*r.byteLength;case fr:return i*t*2/r.components*r.byteLength;case Ud:return i*t*3/r.components*r.byteLength;case Ze:return i*t*4/r.components*r.byteLength;case pr:return i*t*4/r.components*r.byteLength;case Da:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Jl:case Kl:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:case Fa:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lv(i){switch(i){case cn:case Js:return{byteLength:1,components:1};case dr:case Pa:case ii:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case $e:case zi:case Ve:return{byteLength:4,components:1};case Dd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function t0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function hv(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,d),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let d=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,d);else{f.sort((g,_)=>g.start-_.start);let p=0;for(let g=1;g<f.length;g++){let _=f[p],M=f[g];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,f[p]=M)}f.length=p+1;for(let g=0,_=f.length;g<_;g++){let M=f[g];i.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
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
#endif`,fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_v=`#ifdef USE_AOMAP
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
#endif`,xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yv=`#ifdef USE_BATCHING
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
#endif`,vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Tv=`#ifdef USE_BUMPMAP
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nv=`#define PI 3.141592653589793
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
} // validated`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kv=`#ifdef USE_GRADIENTMAP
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
}`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eS=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,nS=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aS=`PhysicalMaterial material;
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
#endif`,cS=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lS=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,uS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,fS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_S=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vS=`#if defined( USE_POINTS_UV )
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
#endif`,SS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wS=`#if defined( USE_MORPHCOLORS )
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
#endif`,TS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AS=`#ifdef USE_MORPHTARGETS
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
#endif`,ES=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LS=`#ifdef USE_NORMALMAP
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
#endif`,NS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,US=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,YS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JS=`float getShadowMask() {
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
}`,$S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KS=`#ifdef USE_SKINNING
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
#endif`,jS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QS=`#ifdef USE_SKINNING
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
#endif`,tM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rM=`#ifdef USE_TRANSMISSION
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
#endif`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uM=`uniform sampler2D t2D;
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`#include <common>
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
}`,_M=`#if DEPTH_PACKING == 3200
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
}`,xM=`#define DISTANCE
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
}`,yM=`#define DISTANCE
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`uniform float scale;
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
}`,bM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#define LAMBERT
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
}`,EM=`#define LAMBERT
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
}`,RM=`#define MATCAP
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
}`,CM=`#define MATCAP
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
}`,IM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,DM=`#define PHONG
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
}`,LM=`#define PHONG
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
}`,NM=`#define STANDARD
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
}`,UM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,OM=`#define TOON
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
}`,BM=`uniform float size;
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
}`,zM=`uniform vec3 diffuse;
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
}`,VM=`#include <common>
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
}`,kM=`uniform vec3 color;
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
}`,GM=`uniform float rotation;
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
}`,HM=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:uv,alphahash_pars_fragment:dv,alphamap_fragment:fv,alphamap_pars_fragment:pv,alphatest_fragment:mv,alphatest_pars_fragment:gv,aomap_fragment:_v,aomap_pars_fragment:xv,batching_pars_vertex:yv,batching_vertex:vv,begin_vertex:Sv,beginnormal_vertex:Mv,bsdfs:bv,iridescence_fragment:wv,bumpmap_pars_fragment:Tv,clipping_planes_fragment:Av,clipping_planes_pars_fragment:Ev,clipping_planes_pars_vertex:Rv,clipping_planes_vertex:Cv,color_fragment:Iv,color_pars_fragment:Pv,color_pars_vertex:Dv,color_vertex:Lv,common:Nv,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Ov,emissivemap_fragment:Bv,emissivemap_pars_fragment:zv,colorspace_fragment:Vv,colorspace_pars_fragment:kv,envmap_fragment:Gv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Wv,envmap_pars_vertex:Xv,envmap_physical_pars_fragment:nS,envmap_vertex:qv,fog_vertex:Yv,fog_pars_vertex:Zv,fog_fragment:Jv,fog_pars_fragment:$v,gradientmap_pars_fragment:Kv,lightmap_pars_fragment:jv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:tS,lights_pars_begin:eS,lights_toon_fragment:iS,lights_toon_pars_fragment:rS,lights_phong_fragment:sS,lights_phong_pars_fragment:oS,lights_physical_fragment:aS,lights_physical_pars_fragment:cS,lights_fragment_begin:lS,lights_fragment_maps:hS,lights_fragment_end:uS,lightprobes_pars_fragment:dS,logdepthbuf_fragment:fS,logdepthbuf_pars_fragment:pS,logdepthbuf_pars_vertex:mS,logdepthbuf_vertex:gS,map_fragment:_S,map_pars_fragment:xS,map_particle_fragment:yS,map_particle_pars_fragment:vS,metalnessmap_fragment:SS,metalnessmap_pars_fragment:MS,morphinstance_vertex:bS,morphcolor_vertex:wS,morphnormal_vertex:TS,morphtarget_pars_vertex:AS,morphtarget_vertex:ES,normal_fragment_begin:RS,normal_fragment_maps:CS,normal_pars_fragment:IS,normal_pars_vertex:PS,normal_vertex:DS,normalmap_pars_fragment:LS,clearcoat_normal_fragment_begin:NS,clearcoat_normal_fragment_maps:US,clearcoat_pars_fragment:FS,iridescence_pars_fragment:OS,opaque_fragment:BS,packing:zS,premultiplied_alpha_fragment:VS,project_vertex:kS,dithering_fragment:GS,dithering_pars_fragment:HS,roughnessmap_fragment:WS,roughnessmap_pars_fragment:XS,shadowmap_pars_fragment:qS,shadowmap_pars_vertex:YS,shadowmap_vertex:ZS,shadowmask_pars_fragment:JS,skinbase_vertex:$S,skinning_pars_vertex:KS,skinning_vertex:jS,skinnormal_vertex:QS,specularmap_fragment:tM,specularmap_pars_fragment:eM,tonemapping_fragment:nM,tonemapping_pars_fragment:iM,transmission_fragment:rM,transmission_pars_fragment:sM,uv_pars_fragment:oM,uv_pars_vertex:aM,uv_vertex:cM,worldpos_vertex:lM,background_vert:hM,background_frag:uM,backgroundCube_vert:dM,backgroundCube_frag:fM,cube_vert:pM,cube_frag:mM,depth_vert:gM,depth_frag:_M,distance_vert:xM,distance_frag:yM,equirect_vert:vM,equirect_frag:SM,linedashed_vert:MM,linedashed_frag:bM,meshbasic_vert:wM,meshbasic_frag:TM,meshlambert_vert:AM,meshlambert_frag:EM,meshmatcap_vert:RM,meshmatcap_frag:CM,meshnormal_vert:IM,meshnormal_frag:PM,meshphong_vert:DM,meshphong_frag:LM,meshphysical_vert:NM,meshphysical_frag:UM,meshtoon_vert:FM,meshtoon_frag:OM,points_vert:BM,points_frag:zM,shadow_vert:VM,shadow_frag:kM,sprite_vert:GM,sprite_frag:HM},Dt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Mi={basic:{uniforms:_n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:_n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:_n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:_n([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:_n([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:_n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:_n([Dt.points,Dt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:_n([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:_n([Dt.common,Dt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:_n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:_n([Dt.sprite,Dt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:_n([Dt.common,Dt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:_n([Dt.lights,Dt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Mi.physical={uniforms:_n([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Sh={r:0,b:0,g:0},WM=new Nt,e0=new Kt;e0.set(-1,0,0,0,1,0,0,0,1);function XM(i,t,e,n,r,s){let o=new Jt(0),a=r===!0?0:1,c,l,d=null,f=0,p=null;function g(S){let m=S.isScene===!0?S.background:null;if(m&&m.isTexture){let h=S.backgroundBlurriness>0;m=t.get(m,h)}return m}function _(S){let m=!1,h=g(S);h===null?x(o,a):h&&h.isColor&&(x(h,1),m=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||m)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,m){let h=g(m);h&&h.isCubeTexture?(l===void 0&&(l=new $t(new Yn(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:kr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,u,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=h,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(WM.makeRotationFromEuler(m.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(e0),l.material.toneMapped=ce.getTransfer(h.colorSpace)!==Me,(d!==h||f!==h.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=h,f=h.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new $t(new xa(2,2),new xi({name:"BackgroundMaterial",uniforms:kr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ce.getTransfer(h.colorSpace)!==Me,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||f!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=h,f=h.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function x(S,m){S.getRGB(Sh,Yd(i)),e.buffers.color.setClear(Sh.r,Sh.g,Sh.b,m,s)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,m=1){o.set(S),a=m,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,x(o,a)},render:_,addToRenderList:M,dispose:y}}function qM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(E,R,C,L,U){let O=!1,F=f(E,L,C,R);s!==F&&(s=F,l(s.object)),O=g(E,L,C,U),O&&_(E,L,C,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,h(E,R,C,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function d(E){return i.deleteVertexArray(E)}function f(E,R,C,L){let U=L.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let F=E.isInstancedMesh===!0?E.id:0,W=O[F];W===void 0&&(W={},O[F]=W);let z=W[C.id];z===void 0&&(z={},W[C.id]=z);let J=z[U];return J===void 0&&(J=p(c()),z[U]=J),J}function p(E){let R=[],C=[],L=[];for(let U=0;U<e;U++)R[U]=0,C[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:E,attributes:{},index:null}}function g(E,R,C,L){let U=s.attributes,O=R.attributes,F=0,W=C.getAttributes();for(let z in W)if(W[z].location>=0){let X=U[z],at=O[z];if(at===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),X===void 0||X.attribute!==at||at&&X.data!==at.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function _(E,R,C,L){let U={},O=R.attributes,F=0,W=C.getAttributes();for(let z in W)if(W[z].location>=0){let X=O[z];X===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));let at={};at.attribute=X,X&&X.data&&(at.data=X.data),U[z]=at,F++}s.attributes=U,s.attributesNum=F,s.index=L}function M(){let E=s.newAttributes;for(let R=0,C=E.length;R<C;R++)E[R]=0}function x(E){y(E,0)}function y(E,R){let C=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;C[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),U[E]!==R&&(i.vertexAttribDivisor(E,R),U[E]=R)}function S(){let E=s.newAttributes,R=s.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==E[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function m(E,R,C,L,U,O,F){F===!0?i.vertexAttribIPointer(E,R,C,U,O):i.vertexAttribPointer(E,R,C,L,U,O)}function h(E,R,C,L){M();let U=L.attributes,O=C.getAttributes(),F=R.defaultAttributeValues;for(let W in O){let z=O[W];if(z.location>=0){let J=U[W];if(J===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),J!==void 0){let X=J.normalized,at=J.itemSize,mt=t.get(J);if(mt===void 0)continue;let G=mt.buffer,tt=mt.type,gt=mt.bytesPerElement,_t=tt===i.INT||tt===i.UNSIGNED_INT||J.gpuType===zi;if(J.isInterleavedBufferAttribute){let ct=J.data,pt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,$=J.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let ut=0;ut<z.locationSize;ut++)y(z.location+ut,ct.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ut=0;ut<z.locationSize;ut++)x(z.location+ut);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ut=0;ut<z.locationSize;ut++)m(z.location+ut,at/z.locationSize,tt,X,pt*gt,($+at/z.locationSize*ut)*gt,_t)}else{if(J.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)y(z.location+ct,J.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ct=0;ct<z.locationSize;ct++)x(z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ct=0;ct<z.locationSize;ct++)m(z.location+ct,at/z.locationSize,tt,X,at*gt,at/z.locationSize*ct*gt,_t)}}else if(F!==void 0){let X=F[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}S()}function v(){A();for(let E in n){let R=n[E];for(let C in R){let L=R[C];for(let U in L){let O=L[U];for(let F in O)d(O[F].object),delete O[F];delete L[U]}}delete n[E]}}function u(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let C in R){let L=R[C];for(let U in L){let O=L[U];for(let F in O)d(O[F].object),delete O[F];delete L[U]}}delete n[E.id]}function w(E){for(let R in n){let C=n[R];for(let L in C){let U=C[L];if(U[E.id]===void 0)continue;let O=U[E.id];for(let F in O)d(O[F].object),delete O[F];delete U[E.id]}}}function b(E){for(let R in n){let C=n[R],L=E.isInstancedMesh===!0?E.id:0,U=C[L];if(U!==void 0){for(let O in U){let F=U[O];for(let W in F)d(F[W].object),delete F[W];delete U[O]}delete C[L],Object.keys(C).length===0&&delete n[R]}}}function A(){T(),o=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:u,releaseStatesOfObject:b,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function YM(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let p=0;for(let g=0;g<d;g++)p+=l[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ZM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Ze&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let b=w===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==cn&&w!==Ve&&!b&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Zt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),h=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),u=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:S,maxVaryings:m,maxFragmentUniforms:h,maxSamples:v,samples:u}}function JM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new ze,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||n!==0||r;return r=p,n=f.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=d(f,p,0)},this.setState=function(f,p,g){let _=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,y=i.get(f);if(!r||_===null||_.length===0||s&&!x)s?d(null):l();else{let S=s?0:n,m=S*4,h=y.clippingState||null;c.value=h,h=d(_,p,m,g);for(let v=0;v!==m;++v)h[v]=e[v];y.clippingState=h,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,p,g,_){let M=f!==null?f.length:0,x=null;if(M!==0){if(x=c.value,_!==!0||x===null){let y=g+M*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<y)&&(x=new Float32Array(y));for(let m=0,h=g;m!==M;++m,h+=4)o.copy(f[m]).applyMatrix4(S,a),o.normal.toArray(x,h),x[h+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var ka=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ra(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yn(5,5,5),s=new xi({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Fr});s.uniforms.tEquirect.value=e;let o=new $t(r,s),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Sn),new Ws(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Lg=256,$M=3,KM=20,n0=256,i0=16,jM=3,QM=new P,tb=new Jt,js=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new $t(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=QM}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(tb));let x=new Ws(n,r,d);return x.position.copy(a),x.update(c,t),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=_,t.background=M,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lg,Gd(t))}_fromTexture(t,e){t.mapping===Br||t.mapping===Zs?this._setSize(t.image.length===0?Lg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ng(t,!1,!1),n=Math.log2(t)-$M;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ng(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Br||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eb(),this._integrationMaterial=nb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/i0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jM)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(n0*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ib());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Ng(i,t,e){return new ka(i,{minFilter:Bi,generateMipmaps:t,type:ii,colorSpace:Wo,depthBuffer:e})}function Ga(i,t,e){return new xi({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:ke,blending:Fr,depthTest:!1,depthWrite:!1})}function eb(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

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
	`)}function nb(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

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
	`)}function ib(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${KM}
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
	`)}function Ug(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rb(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===zl||g===Vl)if(t.has(p)){let _=t.get(p).texture;return a(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let M=new ka(_.height);return M.fromEquirectangularTexture(i,p),t.set(p,M),p.addEventListener("dispose",l),a(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===zl||g===Vl,M=g===Br||g===Zs;if(_||M){let x=e.get(p),y=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new js(i)),x=_?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let S=p.image;return _&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new js(i)),x=_?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",d),x.texture):null}}}return p}function a(p,g){return g===zl?p.mapping=Br:g===Vl&&(p.mapping=Zs),p}function c(p){let g=0,_=6;for(let M=0;M<_;M++)p[M]!==void 0&&g++;return g===_}function l(p){let g=p.target;g.removeEventListener("dispose",l);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function d(p){let g=p.target;g.removeEventListener("dispose",d);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function sb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Pr("WebGLRenderer: "+n+" extension not supported."),r}}}function ob(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);let M=s.get(_);M&&(t.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function d(_){let M=_.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function f(_){let M=_.index,x=_.attributes.position,y=0;if(x===void 0)return;let S=M!==null?M.array.length:x.array.length/3-1,m=x.count>=65535?Ko:$o,h=new m(Math.ceil(S/3)*6,1),v=h.array;if(M!==null){let w=M.array;y=M.version;for(let b=0,A=0;b<S;b+=3){let T=w[b+0],E=w[b+1],R=w[b+2];v[A++]=T,v[A++]=E,v[A++]=E,v[A++]=R,v[A++]=R,v[A++]=T}}else{y=x.version;for(let w=0,b=0;w<S;w+=3){let A=w+0,T=w+1,E=w+2;v[b++]=A,v[b++]=T,v[b++]=T,v[b++]=E,v[b++]=E,v[b++]=A}}h.version=y;let u=s.get(_);u&&t.remove(u),s.set(_,h)}function p(_){let M=s.get(_);if(M){let x=_.index;x!==null&&M.version<x.version&&f(_)}else f(_);return s.get(_)}function g(){for(let _ in r){let M=r[_].deref();M!==void 0&&c(M)}}return{get:l,update:d,getWireframeAttribute:p,dispose:g}}function ab(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),e.update(p,n,g))}function d(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let M=0;for(let x=0;x<g;x++)M+=p[x];e.update(M,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function cb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function lb(i,t,e){let n=new WeakMap,r=new fe;function s(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==f){let A=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],m=0;g===!0&&(m=1),_===!0&&(m=2),M===!0&&(m=3);let h=a.attributes.position.count*m,v=1;h>t.maxTextureSize&&(v=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let u=new Float32Array(h*v*4*f),w=new Zo(u,h,v,f);w.type=Ve,w.needsUpdate=!0;let b=m*4;for(let T=0;T<f;T++){let E=x[T],R=y[T],C=S[T],L=h*v*4*T;for(let U=0;U<E.count;U++){let O=U*b;g===!0&&(r.fromBufferAttribute(E,U),u[L+O+0]=r.x,u[L+O+1]=r.y,u[L+O+2]=r.z,u[L+O+3]=0),_===!0&&(r.fromBufferAttribute(R,U),u[L+O+4]=r.x,u[L+O+5]=r.y,u[L+O+6]=r.z,u[L+O+7]=0),M===!0&&(r.fromBufferAttribute(C,U),u[L+O+8]=r.x,u[L+O+9]=r.y,u[L+O+10]=r.z,u[L+O+11]=C.itemSize===4?r.w:1)}}p={count:f,texture:w,size:new nt(h,v)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function hb(i,t,e,n,r){let s=new WeakMap;function o(l){let d=r.render.frame,f=l.geometry,p=t.get(l,f);if(s.get(p)!==d&&(t.update(p),s.set(p,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==d&&(g.update(),s.set(g,d))}return p}function a(){s=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var ub={[Td]:"LINEAR_TONE_MAPPING",[Ad]:"REINHARD_TONE_MAPPING",[Ed]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[Cd]:"AGX_TONE_MAPPING",[Id]:"NEUTRAL_TONE_MAPPING",[Rd]:"CUSTOM_TONE_MAPPING"};function db(i,t,e,n,r,s){let o=new Un(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,d=new we;d.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new pe([0,2,0,0,2,0],2));let f=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new $t(d,f),g=new Ea(-1,1,1,-1,0,1),_=null,M=null,x=!1,y,S=null,m=[],h=!1;this.setSize=function(v,u){o.setSize(v,u),a!==null&&a.setSize(v,u),c!==null&&c.setSize(v,u);for(let w=0;w<m.length;w++){let b=m[w];b.setSize&&b.setSize(v,u)}},this.setEffects=function(v){m=v,h=m.length>0&&m[0].isRenderPass===!0;let u=o.width,w=o.height;m.length>0&&a===null&&(a=new Un(u,w,{type:ii,depthBuffer:!1,stencilBuffer:!1}),c=new Un(u,w,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&m.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Fi(u,w),s===!0&&(l.format=Vi,l.type=zr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<m.length;A++){let T=m[A];T.setSize&&T.setSize(u,w),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(v,u){if(x||v.toneMapping===yi&&m.length===0)return!1;if(S=u,u!==null){let w=u.width,b=u.height;(o.width!==w||o.height!==b)&&this.setSize(w,b)}return h===!1&&v.setRenderTarget(o),y=v.toneMapping,v.toneMapping=yi,!0},this.hasRenderPass=function(){return h},this.end=function(v,u){v.toneMapping=y,x=!0;let w=o,b=a;for(let A=0;A<m.length;A++){let T=m[A];T.enabled!==!1&&(T.render(v,b,w,u),T.needsSwap!==!1&&(w=b,b=b===a?c:a))}if(_!==v.outputColorSpace||M!==v.toneMapping){_=v.outputColorSpace,M=v.toneMapping,f.defines={},ce.getTransfer(_)===Me&&(f.defines.SRGB_TRANSFER="");let A=ub[M];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(S),v.render(p,g),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var r0=new Mn,s0=new Fi(1,1),o0=new sa(1),a0=new Zo,c0=new fl,l0=new ra,Og=[],Bg=[],zg=new Float32Array(16),Vg=new Float32Array(9),kg=new Float32Array(4);function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Og[r];if(s===void 0&&(s=new Float32Array(r),Og[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wh(i,t){let e=Bg[t];e===void 0&&(e=new Int32Array(t),Bg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function _b(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;kg.set(n),i.uniformMatrix2fv(this.addr,!1,kg),je(e,n)}}function xb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Vg.set(n),i.uniformMatrix3fv(this.addr,!1,Vg),je(e,n)}}function yb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;zg.set(n),i.uniformMatrix4fv(this.addr,!1,zg),je(e,n)}}function vb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function wb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Th(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function Rb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Th(s0):s=r0,e.setTexture2D(t||s,r)}function Cb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||c0,r)}function Ib(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Th(o0):s=l0,e.setTextureCube(t||s,r)}function Pb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||a0,r)}function Db(i){switch(i){case 5126:return fb;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return _b;case 35675:return xb;case 35676:return yb;case 5124:case 35670:return vb;case 35667:case 35671:return Sb;case 35668:case 35672:return Mb;case 35669:case 35673:return bb;case 5125:return wb;case 36294:return Tb;case 36295:return Ab;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Rb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(i,t){i.uniform1fv(this.addr,t)}function Nb(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ub(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function Fb(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ob(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bb(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zb(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vb(i,t){i.uniform1iv(this.addr,t)}function kb(i,t){i.uniform2iv(this.addr,t)}function Gb(i,t){i.uniform3iv(this.addr,t)}function Hb(i,t){i.uniform4iv(this.addr,t)}function Wb(i,t){i.uniform1uiv(this.addr,t)}function Xb(i,t){i.uniform2uiv(this.addr,t)}function qb(i,t){i.uniform3uiv(this.addr,t)}function Yb(i,t){i.uniform4uiv(this.addr,t)}function Zb(i,t,e){let n=this.cache,r=t.length,s=wh(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(s0):o=r0;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Jb(i,t,e){let n=this.cache,r=t.length,s=wh(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||c0,s[o])}function $b(i,t,e){let n=this.cache,r=t.length,s=wh(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(o0):o=l0;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Kb(i,t,e){let n=this.cache,r=t.length,s=wh(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||a0,s[o])}function jb(i){switch(i){case 5126:return Lb;case 35664:return Nb;case 35665:return Ub;case 35666:return Fb;case 35674:return Ob;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return Vb;case 35667:case 35671:return kb;case 35668:case 35672:return Gb;case 35669:case 35673:return Hb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Kb}}var sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Db(e.type)}},of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jb(e.type)}},af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},nf=/(\w+)(\])?(\[|\.)?/g;function Gg(i,t){i.seq.push(t),i.map[t.id]=t}function Qb(i,t,e){let n=i.name,r=n.length;for(nf.lastIndex=0;;){let s=nf.exec(n),o=nf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Gg(e,l===void 0?new sf(a,i,t):new of(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new af(a),Gg(e,f)),e=f}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Qb(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Hg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t1=37297,e1=0;function n1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wg=new Kt;function i1(i){ce._getMatrix(Wg,ce.workingColorSpace,i);let t=`mat3( ${Wg.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+n1(i.getShaderSource(t),a)}else return s}function r1(i,t){let e=i1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[Td]:"Linear",[Ad]:"Reinhard",[Ed]:"Cineon",[Ca]:"ACESFilmic",[Cd]:"AgX",[Id]:"Neutral",[Rd]:"Custom"};function o1(i,t){let e=s1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mh=new P;function a1(){ce.getLuminanceCoefficients(Mh);let i=Mh.x.toFixed(4),t=Mh.y.toFixed(4),e=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function l1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Va(i){return i!==""}function qg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(i){return i.replace(u1,d1)}function d1(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cf(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zg(i){return i.replace(f1,p1)}function p1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jg(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var m1={[Ur]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function g1(i){return m1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Zs]:"ENVMAP_MODE_REFRACTION"};function x1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y1={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[lg]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};function v1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y1[i.combine]||"ENVMAP_BLENDING_NONE"}function S1(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=g1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=x1(e),f=v1(e),p=c1(e),g=l1(s),_=r.createProgram(),M,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Va).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Va).join(`
`),x.length>0&&(x+=`
`)):(M=[Jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),x=[Jg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?oe.tonemapping_pars_fragment:"",e.toneMapping!==yi?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),o=cf(o),o=qg(o,e),o=Yg(o,e),a=cf(a),a=qg(a,e),a=Yg(a,e),o=Zg(o),a=Zg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=y+M+o,m=y+x+a,h=Hg(r,r.VERTEX_SHADER,S),v=Hg(r,r.FRAGMENT_SHADER,m);r.attachShader(_,h),r.attachShader(_,v),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function u(T){if(i.debug.checkShaderErrors){let E=r.getProgramInfoLog(_)||"",R=r.getShaderInfoLog(h)||"",C=r.getShaderInfoLog(v)||"",L=E.trim(),U=R.trim(),O=C.trim(),F=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,h,v);else{let z=Xg(r,h,"vertex"),J=Xg(r,v,"fragment");Qt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+z+`
`+J)}else L!==""?Zt("WebGLProgram: Program Info Log:",L):(U===""||O==="")&&(W=!1);W&&(T.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:M},fragmentShader:{log:O,prefix:x}})}r.deleteShader(h),r.deleteShader(v),w=new Ks(r,_),b=h1(r,_)}let w;this.getUniforms=function(){return w===void 0&&u(this),w};let b;this.getAttributes=function(){return b===void 0&&u(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(_,t1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=h,this.fragmentShader=v,this}var M1=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hf(t),e.set(t,n)),n}},hf=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function b1(i){return i===vi||i===Fa||i===Oa}function w1(i,t,e,n,r,s){let o=new Jo,a=new lf,c=new Set,l=[],d=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function _(w,b,A,T,E,R){let C=T.fog,L=E.geometry,U=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?T.environment:null,O=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,F=t.get(w.envMap||U,O),W=p[w.type],z=n.precision;w.precision!==null&&(z=n.getMaxPrecision(w.precision),z!==w.precision&&Zt("WebGLProgram.getParameters:",w.precision,"not supported, using",z,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=J!==void 0?J.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let mt,G,tt,gt;if(W){let Pt=Mi[W];mt=Pt.vertexShader,G=Pt.fragmentShader}else{mt=w.vertexShader,G=w.fragmentShader;let Pt=a.getVertexShaderStage(w),Ee=a.getFragmentShaderStage(w);a.update(w,Pt,Ee),tt=Pt.id,gt=Ee.id}let _t=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),pt=E.isInstancedMesh===!0,$=E.isBatchedMesh===!0,ut=!!w.map,Rt=!!w.matcap,it=!!F,H=it&&F.isPMREMTexture===!0,K=!!w.aoMap,Q=!!w.lightMap,lt=!!w.bumpMap&&w.wireframe===!1,ft=!!w.normalMap,Mt=!!w.displacementMap,xt=!!w.emissiveMap,Ut=!!w.metalnessMap,Ft=!!w.roughnessMap,Ot=w.anisotropy>0,V=w.clearcoat>0,te=w.diffuseRoughness>0,Bt=w.dispersion>0,Wt=w.retroreflectivity>0,dt=w.iridescence>0,jt=w.sheen>0,zt=w.transmission>0,qt=Ot&&!!w.anisotropyMap,N=V&&!!w.clearcoatMap,I=V&&!!w.clearcoatNormalMap,Y=V&&!!w.clearcoatRoughnessMap,yt=te&&!!w.diffuseRoughnessMap,ht=dt&&!!w.iridescenceMap,bt=dt&&!!w.iridescenceThicknessMap,Ct=jt&&!!w.sheenColorMap,rt=jt&&!!w.sheenRoughnessMap,st=!!w.specularMap,Tt=!!w.specularColorMap,B=!!w.specularIntensityMap,ot=zt&&!!w.transmissionMap,et=zt&&!!w.thicknessMap,At=!!w.gradientMap,St=!!w.alphaMap,wt=w.alphaTest>0,Xt=!!w.alphaHash,se=!!w.extensions,vt=yi;w.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Yt=H?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,re={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:mt,fragmentShader:G,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:z,batching:$,batchingColor:$&&E._colorsTexture!==null,instancing:pt,instancingColor:pt&&E.instanceColor!==null,instancingMorph:pt&&E.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:ut,matcap:Rt,envMap:it,envMapMode:it&&F.mapping,envMapPMREM:H,envMapMaxLod:H?Yt.length-1:null,envMapSize:H?Yt[0].width:null,aoMap:K,lightMap:Q,bumpMap:lt,normalMap:ft,displacementMap:Mt,emissiveMap:xt,normalMapObjectSpace:ft&&w.normalMapType===fg,normalMapTangentSpace:ft&&w.normalMapType===Ba,packedNormalMap:ft&&w.normalMapType===Ba&&b1(w.normalMap.format),metalnessMap:Ut,roughnessMap:Ft,anisotropy:Ot,anisotropyMap:qt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:I,clearcoatRoughnessMap:Y,diffuseRoughness:te,diffuseRoughnessMap:yt,dispersion:Bt,retroreflection:Wt,iridescence:dt,iridescenceMap:ht,iridescenceThicknessMap:bt,sheen:jt,sheenColorMap:Ct,sheenRoughnessMap:rt,specularMap:st,specularColorMap:Tt,specularIntensityMap:B,transmission:zt,transmissionMap:ot,thicknessMap:et,gradientMap:At,opaque:w.transparent===!1&&w.blending===Ys&&w.alphaToCoverage===!1,alphaMap:St,alphaTest:wt,alphaHash:Xt,combine:w.combine,mapUv:ut&&g(w.map.channel),aoMapUv:K&&g(w.aoMap.channel),lightMapUv:Q&&g(w.lightMap.channel),bumpMapUv:lt&&g(w.bumpMap.channel),normalMapUv:ft&&g(w.normalMap.channel),displacementMapUv:Mt&&g(w.displacementMap.channel),emissiveMapUv:xt&&g(w.emissiveMap.channel),metalnessMapUv:Ut&&g(w.metalnessMap.channel),roughnessMapUv:Ft&&g(w.roughnessMap.channel),anisotropyMapUv:qt&&g(w.anisotropyMap.channel),clearcoatMapUv:N&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:I&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&g(w.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(w.sheenRoughnessMap.channel),specularMapUv:st&&g(w.specularMap.channel),specularColorMapUv:Tt&&g(w.specularColorMap.channel),specularIntensityMapUv:B&&g(w.specularIntensityMap.channel),transmissionMapUv:ot&&g(w.transmissionMap.channel),thicknessMapUv:et&&g(w.thicknessMap.channel),alphaMapUv:St&&g(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ft||Ot),vertexNormals:!!L.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(ut||St),fog:!!C,useFog:w.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||L.attributes.normal===void 0&&ft===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ut&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===Me,decodeVideoTextureEmissive:xt&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===Me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Je,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:se&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&w.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function M(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)b.push(A),b.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(x(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function x(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapPMREM),w.push(b.envMapMaxLod),w.push(b.envMapSize),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.diffuseRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.numSunLights),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numSunLightShadows),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.numLightProbeGrids),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function S(w){let b=p[w.type],A;if(b){let T=Mi[b];A=Ig.clone(T.uniforms)}else A=w.uniforms;return A}function m(w,b){let A=d.get(b);return A!==void 0?++A.usedTimes:(A=new S1(i,b,w,r),l.push(A),d.set(b,A)),A}function h(w){if(--w.usedTimes===0){let b=l.indexOf(w);l[b]=l[l.length-1],l.pop(),d.delete(w.cacheKey),w.destroy()}}function v(w){a.remove(w)}function u(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:m,releaseProgram:h,releaseShaderCache:v,programs:l,dispose:u}}function T1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kg(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,_,M,x,y){let S=i[t];return S===void 0?(S={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:x,group:y},i[t]=S):(S.id=p.id,S.object=p,S.geometry=g,S.material=_,S.materialVariant=o(p),S.groupOrder=M,S.renderOrder=p.renderOrder,S.z=x,S.group=y),t++,S}function c(p,g,_,M,x,y,S){S.reversedDepth===!0&&(x=-x);let m=a(p,g,_,M,x,y);_.transmission>0?n.push(m):_.transparent===!0?r.push(m):e.push(m)}function l(p,g,_,M,x,y){let S=a(p,g,_,M,x,y);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):e.unshift(S)}function d(p,g){e.length>1&&e.sort(p||A1),n.length>1&&n.sort(g||$g),r.length>1&&r.sort(g||$g)}function f(){for(let p=t,g=i.length;p<g;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:f,sort:d}}function E1(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Kg,i.set(n,[o])):r>=s.length?(o=new Kg,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Jt};break;case"SpotLight":e={position:new P,direction:new P,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I1=0;function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D1(i){let t=new R1,e=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let r=new P,s=new Nt,o=new Nt;function a(l){let d=0,f=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let g=0,_=0,M=0,x=0,y=0,S=0,m=0,h=0,v=0,u=0,w=0,b=0,A=0,T=0;l.sort(P1);for(let R=0,C=l.length;R<C;R++){let L=l[R],U=L.color,O=L.intensity,F=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===vi?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=U.r*O,f+=U.g*O,p+=U.b*O;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],O);T++}else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=X,n.sunShadowMap[_]=W;let at=J.getViewportCount();for(let mt=0;mt<at;mt++)n.sunShadowMatrix[M+mt]=J.getMatrix(mt),n.sunShadowCascade[M+mt]=J._cascadeData[mt];M+=at,_++}n.sun[g]=z,g++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=W,n.directionalShadowMatrix[x]=L.shadow.matrix,v++}n.directional[x]=z,x++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(U).multiplyScalar(O),z.distance=F,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[S]=z;let J=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,J.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[S]=J.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=W,w++}S++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(U).multiplyScalar(O),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let J=L.shadow,X=e.get(L);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[y]=X,n.pointShadowMap[y]=W,n.pointShadowMatrix[y]=L.shadow.matrix,u++}n.point[y]=z,y++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(O),z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[h]=z,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let E=n.hash;(E.sunLength!==g||E.directionalLength!==x||E.pointLength!==y||E.spotLength!==S||E.rectAreaLength!==m||E.hemiLength!==h||E.numSunShadows!==_||E.numDirectionalShadows!==v||E.numPointShadows!==u||E.numSpotShadows!==w||E.numSpotMaps!==b||E.numLightProbes!==T)&&(n.sun.length=g,n.directional.length=x,n.spot.length=S,n.rectArea.length=m,n.point.length=y,n.hemi.length=h,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=u,n.pointShadowMap.length=u,n.pointShadowMatrix.length=u,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.sunLength=g,E.directionalLength=x,E.pointLength=y,E.spotLength=S,E.rectAreaLength=m,E.hemiLength=h,E.numSunShadows=_,E.numDirectionalShadows=v,E.numPointShadows=u,E.numSpotShadows=w,E.numSpotMaps=b,E.numLightProbes=T,n.version=I1++)}function c(l,d){let f=0,p=0,g=0,_=0,M=0,x=0,y=d.matrixWorldInverse;for(let S=0,m=l.length;S<m;S++){let h=l[S];if(h.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(h.matrixWorld),v.direction.transformDirection(y),f++}else if(h.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(h.matrixWorld),r.setFromMatrixPosition(h.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),p++}else if(h.isSpotLight){let v=n.spot[_];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(h.matrixWorld),r.setFromMatrixPosition(h.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),_++}else if(h.isRectAreaLight){let v=n.rectArea[M];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(y),o.identity(),s.copy(h.matrixWorld),s.premultiply(y),o.extractRotation(s),v.halfWidth.set(h.width*.5,0,0),v.halfHeight.set(0,h.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),M++}else if(h.isPointLight){let v=n.point[g];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(y),g++}else if(h.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(h.matrixWorld),v.direction.transformDirection(y),x++}}}return{setup:a,setupView:c,state:n}}function jg(i){let t=new D1(i),e=[],n=[],r=[];function s(f){d.camera=f,e.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function l(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function L1(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new jg(i),t.set(r,[a])):s>=o.length?(a=new jg(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],O1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Qg=new Nt,za=new P,rf=new P;function B1(i,t,e){let n=new Ui,r=new nt,s=new nt,o=new fe,a=new wl,c=new Tl,l={},d=e.maxTextureSize,f={[zn]:ke,[ke]:zn,[Je]:Je},p=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new we;_.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new $t(_,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let y=this.type;this.render=function(u,w,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||u.length===0)return;this.type===Wm&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Fr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=y!==this.type;C&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=u.length;L<U;L++){let O=u[L],F=O.shadow;if(F===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let W=F.getFrameExtents();r.multiply(W),s.copy(F.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/W.x),r.x=s.x*W.x,F.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/W.y),r.y=s.y*W.y,F.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===qs){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Un(r.x,r.y,{format:vi,type:ii,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new Fi(r.x,r.y,Ve),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=Ni,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ie,F.map.depthTexture.magFilter=Ie}else O.isPointLight?(F.map=new ka(r.x),F.map.depthTexture=new sa(r.x,$e)):(F.map=new Un(r.x,r.y),F.map.depthTexture=new Fi(r.x,r.y,$e)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=Ni,this.type===Ur?(F.map.depthTexture.compareFunction=z?Od:Fd,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ie,F.map.depthTexture.magFilter=Ie);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,b);let X=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let at=0;at<J;at++){let mt=F.getCamera(at);if(O.isPointLight){let G=F.camera,tt=F.matrix,gt=O.distance||G.far;gt!==G.far&&(G.far=gt,G.updateProjectionMatrix()),za.setFromMatrixPosition(O.matrixWorld),G.position.copy(za),rf.copy(G.position),rf.add(F1[at]),G.up.copy(O1[at]),G.lookAt(rf),G.updateMatrixWorld(),tt.makeTranslation(-za.x,-za.y,-za.z),Qg.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Qg,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,at),i.clear();else{at===0&&(i.setRenderTarget(F.map),i.clear());let G=F.getViewport(at);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),R.viewport(o)}n=F.getFrustum(at),h(w,b,mt,O,X,this.type)}F.isPointLightShadow!==!0&&this.type===qs&&S(F,b),F.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(A,T,E)};function S(u,w){let b=t.update(M);p.defines.VSM_SAMPLES!==u.blurSamples&&(p.defines.VSM_SAMPLES=u.blurSamples,g.defines.VSM_SAMPLES=u.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),u.mapPass===null?u.mapPass=new Un(r.x,r.y,{format:vi,type:ii}):(u.mapPass.width!==u.map.width||u.mapPass.height!==u.map.height)&&u.mapPass.setSize(u.map.width,u.map.height),p.uniforms.shadow_pass.value=u.map.depthTexture,p.uniforms.resolution.value.set(u.map.width,u.map.height),p.uniforms.radius.value=u.radius,i.setRenderTarget(u.mapPass),i.clear(),i.renderBufferDirect(w,null,b,p,M,null),g.uniforms.shadow_pass.value=u.mapPass.texture,g.uniforms.resolution.value.set(u.map.width,u.map.height),g.uniforms.radius.value=u.radius,i.setRenderTarget(u.map),i.clear(),i.renderBufferDirect(w,null,b,g,M,null)}function m(u,w,b,A){let T=null,E=b.isPointLight===!0?u.customDistanceMaterial:u.customDepthMaterial;if(E!==void 0)T=E;else if(T=b.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=T.uuid,C=w.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let U=L[C];U===void 0&&(U=T.clone(),L[C]=U,w.addEventListener("dispose",v)),T=U}if(T.visible=w.visible,T.wireframe=w.wireframe,A===qs?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=b}return T}function h(u,w,b,A,T,E){if(u.visible===!1)return;if(u.layers.test(T)&&(u.isMesh||u.isLine||u.isPoints)&&(u.castShadow||u.receiveShadow&&E===qs)&&(!u.frustumCulled||u.intersectsFrustum(n))){u.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,u.matrixWorld);let L=t.update(u),U=u.material;if(Array.isArray(U)){let O=L.groups;for(let F=0,W=O.length;F<W;F++){let z=O[F],J=U[z.materialIndex];if(J&&J.visible){let X=m(u,J,A,E);u.onBeforeShadow(i,u,w,b,L,X,z),i.renderBufferDirect(b,null,L,X,u,z),u.onAfterShadow(i,u,w,b,L,X,z)}}}else if(U.visible){let O=m(u,U,A,E);u.onBeforeShadow(i,u,w,b,L,O,null),i.renderBufferDirect(b,null,L,O,u,null),u.onAfterShadow(i,u,w,b,L,O,null)}}let C=u.children;for(let L=0,U=C.length;L<U;L++)h(C[L],w,b,A,T,E)}function v(u){u.target.removeEventListener("dispose",v);for(let b in l){let A=l[b],T=u.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function z1(i,t){function e(){let B=!1,ot=new fe,et=null,At=new fe(0,0,0,0);return{setMask:function(St){et!==St&&!B&&(i.colorMask(St,St,St,St),et=St)},setLocked:function(St){B=St},setClear:function(St,wt,Xt,se,vt){vt===!0&&(St*=se,wt*=se,Xt*=se),ot.set(St,wt,Xt,se),At.equals(ot)===!1&&(i.clearColor(St,wt,Xt,se),At.copy(ot))},reset:function(){B=!1,et=null,At.set(-1,0,0,0)}}}function n(){let B=!1,ot=!1,et=null,At=null,St=null;return{setReversed:function(wt){if(ot!==wt){let Xt=t.get("EXT_clip_control");wt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),ot=wt;let se=St;St=null,this.setClear(se)}},getReversed:function(){return ot},setTest:function(wt){wt?ct(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(wt){et!==wt&&!B&&(i.depthMask(wt),et=wt)},setFunc:function(wt){if(ot&&(wt=bg[wt]),At!==wt){switch(wt){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=wt}},setLocked:function(wt){B=wt},setClear:function(wt){St!==wt&&(St=wt,ot&&(wt=1-wt),i.clearDepth(wt))},reset:function(){B=!1,et=null,At=null,St=null,ot=!1}}}function r(){let B=!1,ot=null,et=null,At=null,St=null,wt=null,Xt=null,se=null,vt=null;return{setTest:function(Yt){B||(Yt?ct(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Yt){ot!==Yt&&!B&&(i.stencilMask(Yt),ot=Yt)},setFunc:function(Yt,re,Pt){(et!==Yt||At!==re||St!==Pt)&&(i.stencilFunc(Yt,re,Pt),et=Yt,At=re,St=Pt)},setOp:function(Yt,re,Pt){(wt!==Yt||Xt!==re||se!==Pt)&&(i.stencilOp(Yt,re,Pt),wt=Yt,Xt=re,se=Pt)},setLocked:function(Yt){B=Yt},setClear:function(Yt){vt!==Yt&&(i.clearStencil(Yt),vt=Yt)},reset:function(){B=!1,ot=null,et=null,At=null,St=null,wt=null,Xt=null,se=null,vt=null}}}let s=new e,o=new n,a=new r,c={},l=new WeakMap,d={},f={},p={},g=new WeakMap,_=[],M=null,x=!1,y=null,S=null,m=null,h=null,v=null,u=null,w=null,b=new Jt(0,0,0),A=0,T=!1,E=null,R=null,C=null,L=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=W>=2);let J=null,X={},at=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),G=new fe().fromArray(at),tt=new fe().fromArray(mt);function gt(B,ot,et,At){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(B,wt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<et;Xt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(ot+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let _t={};_t[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Ts),lt(!1),ft(yd),ct(i.CULL_FACE),K(Fr);function ct(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function pt(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function $(B,ot){return p[B]!==ot?(i.bindFramebuffer(B,ot),p[B]=ot,B===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ot),B===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function ut(B,ot){let et=_,At=!1;if(B){et=g.get(ot),et===void 0&&(et=[],g.set(ot,et));let St=B.textures;if(et.length!==St.length||et[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Xt=St.length;wt<Xt;wt++)et[wt]=i.COLOR_ATTACHMENT0+wt;et.length=St.length,At=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,At=!0);At&&i.drawBuffers(et)}function Rt(B){return M!==B?(i.useProgram(B),M=B,!0):!1}let it={[Or]:i.FUNC_ADD,[qm]:i.FUNC_SUBTRACT,[Ym]:i.FUNC_REVERSE_SUBTRACT};it[Zm]=i.MIN,it[Jm]=i.MAX;let H={[$m]:i.ZERO,[Km]:i.ONE,[jm]:i.SRC_COLOR,[bd]:i.SRC_ALPHA,[rg]:i.SRC_ALPHA_SATURATE,[ng]:i.DST_COLOR,[tg]:i.DST_ALPHA,[Qm]:i.ONE_MINUS_SRC_COLOR,[wd]:i.ONE_MINUS_SRC_ALPHA,[ig]:i.ONE_MINUS_DST_COLOR,[eg]:i.ONE_MINUS_DST_ALPHA,[sg]:i.CONSTANT_COLOR,[og]:i.ONE_MINUS_CONSTANT_COLOR,[ag]:i.CONSTANT_ALPHA,[cg]:i.ONE_MINUS_CONSTANT_ALPHA};function K(B,ot,et,At,St,wt,Xt,se,vt,Yt){if(B===Fr){x===!0&&(pt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),B!==Xm){if(B!==y||Yt!==T){if((S!==Or||v!==Or)&&(i.blendEquation(i.FUNC_ADD),S=Or,v=Or),Yt)switch(B){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vd:i.blendFunc(i.ONE,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sd:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Md:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",B);break}m=null,h=null,u=null,w=null,b.set(0,0,0),A=0,y=B,T=Yt}return}St=St||ot,wt=wt||et,Xt=Xt||At,(ot!==S||St!==v)&&(i.blendEquationSeparate(it[ot],it[St]),S=ot,v=St),(et!==m||At!==h||wt!==u||Xt!==w)&&(i.blendFuncSeparate(H[et],H[At],H[wt],H[Xt]),m=et,h=At,u=wt,w=Xt),(se.equals(b)===!1||vt!==A)&&(i.blendColor(se.r,se.g,se.b,vt),b.copy(se),A=vt),y=B,T=!1}function Q(B,ot){B.side===Je?pt(i.CULL_FACE):ct(i.CULL_FACE);let et=B.side===ke;ot&&(et=!et),lt(et),B.blending===Ys&&B.transparent===!1?K(Fr):K(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let At=B.stencilWrite;a.setTest(At),At&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function ft(B){B!==Gm?(ct(i.CULL_FACE),B!==R&&(B===yd?i.cullFace(i.BACK):B===Hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),R=B}function Mt(B){B!==C&&(F&&i.lineWidth(B),C=B)}function xt(B,ot,et){B?(ct(i.POLYGON_OFFSET_FILL),(L!==ot||U!==et)&&(L=ot,U=et,o.getReversed()&&(ot=-ot,et=-et),i.polygonOffset(ot,et))):pt(i.POLYGON_OFFSET_FILL)}function Ut(B){B?ct(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Ft(B){B===void 0&&(B=i.TEXTURE0+O-1),J!==B&&(i.activeTexture(B),J=B)}function Ot(B,ot,et){et===void 0&&(J===null?et=i.TEXTURE0+O-1:et=J);let At=X[et];At===void 0&&(At={type:void 0,texture:void 0},X[et]=At),(At.type!==B||At.texture!==ot)&&(J!==et&&(i.activeTexture(et),J=et),i.bindTexture(B,ot||_t[B]),At.type=B,At.texture=ot)}function V(){let B=X[J];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function Wt(){try{i.texSubImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function dt(){try{i.texSubImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function qt(){try{i.texStorage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function N(){try{i.texStorage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function I(){try{i.texImage2D(...arguments)}catch(B){Qt("WebGLState:",B)}}function Y(){try{i.texImage3D(...arguments)}catch(B){Qt("WebGLState:",B)}}function yt(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function ht(B,ot){f[B]!==ot&&(i.pixelStorei(B,ot),f[B]=ot)}function bt(B){G.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),G.copy(B))}function Ct(B){tt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),tt.copy(B))}function rt(B,ot){let et=l.get(ot);et===void 0&&(et=new WeakMap,l.set(ot,et));let At=et.get(B);At===void 0&&(At=i.getUniformBlockIndex(ot,B.name),i.uniformBlockBinding(ot,At,At),et.set(B,At))}function st(B,ot,et){let St=l.get(ot).get(B);c[St]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,et),c[St]=et)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},J=null,X={},p={},c={},g=new WeakMap,_=[],M=null,x=!1,y=null,S=null,m=null,h=null,v=null,u=null,w=null,b=new Jt(0,0,0),A=0,T=!1,E=null,R=null,C=null,L=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:pt,bindFramebuffer:$,drawBuffers:ut,useProgram:Rt,setBlending:K,setMaterial:Q,setFlipSided:lt,setCullFace:ft,setLineWidth:Mt,setPolygonOffset:xt,setScissorTest:Ut,activeTexture:Ft,bindTexture:Ot,unbindTexture:V,compressedTexImage2D:te,compressedTexImage3D:Bt,texImage2D:I,texImage3D:Y,pixelStorei:ht,getParameter:yt,updateUBOMapping:rt,uniformBlockBinding:st,texStorage2D:qt,texStorage3D:N,texSubImage2D:Wt,texSubImage3D:dt,compressedTexSubImage2D:jt,compressedTexSubImage3D:zt,scissor:bt,viewport:Ct,reset:Tt}}function V1(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,d=new WeakMap,f=new Set,p,g=new WeakMap,_=new Set,M=new FinalizationRegistry(N=>_.delete(N)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,I){return x?new OffscreenCanvas(N,I):qo("canvas")}function S(N,I,Y){let yt=1,ht=qt(N);if((ht.width>Y||ht.height>Y)&&(yt=Y/Math.max(ht.width,ht.height)),yt<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let bt=Math.floor(yt*ht.width),Ct=Math.floor(yt*ht.height);p===void 0&&(p=y(bt,Ct));let rt=I?y(bt,Ct):p;return rt.width=bt,rt.height=Ct,rt.getContext("2d").drawImage(N,0,0,bt,Ct),Zt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+bt+"x"+Ct+")."),rt}else return"data"in N&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),N;return N}function m(N){return N.generateMipmaps}function h(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function u(N,I,Y,yt,ht,bt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ct;yt&&(Ct=t.get("EXT_texture_norm16"),Ct||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=I;if(I===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8),Y===i.UNSIGNED_SHORT&&Ct&&(rt=Ct.R16_EXT),Y===i.SHORT&&Ct&&(rt=Ct.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),I===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8),Y===i.UNSIGNED_SHORT&&Ct&&(rt=Ct.RG16_EXT),Y===i.SHORT&&Ct&&(rt=Ct.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),I===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),I===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),I===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ct&&(rt=Ct.RGB16_EXT),Y===i.SHORT&&Ct&&(rt=Ct.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),I===i.RGBA){let st=bt?Xo:ce.getTransfer(ht);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=st===Me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ct&&(rt=Ct.RGBA16_EXT),Y===i.SHORT&&Ct&&(rt=Ct.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function w(N,I){let Y;return N?I===null||I===$e||I===zr?Y=i.DEPTH24_STENCIL8:I===Ve?Y=i.DEPTH32F_STENCIL8:I===dr&&(Y=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===$e||I===zr?Y=i.DEPTH_COMPONENT24:I===Ve?Y=i.DEPTH_COMPONENT32F:I===dr&&(Y=i.DEPTH_COMPONENT16),Y}function b(N,I){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ie&&N.minFilter!==Sn?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function A(N){let I=new WeakRef(N);n.get(N).__ref=I,_.add(I),M.register(N,I,I)}function T(N){let I=n.get(N).__ref;I!==void 0&&(_.delete(I),M.unregister(I))}function E(N){C(N.target)}function R(N){L(N.target)}function C(N){N.removeEventListener("dispose",E),T(N),O(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&f.delete(N)}function L(N){N.removeEventListener("dispose",R),T(N),W(N)}function U(){for(let N of _){let I=N.deref();I!==void 0&&(I.isRenderTarget===!0?L(I):C(I))}_.clear(),f.clear()}function O(N){let I=n.get(N);if(I.__webglInit===void 0)return;let Y=N.source,yt=g.get(Y);if(yt){let ht=yt[I.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&F(N),Object.keys(yt).length===0&&g.delete(Y)}n.remove(N)}function F(N){let I=n.get(N);i.deleteTexture(I.__webglTexture);let Y=N.source,yt=g.get(Y);delete yt[I.__cacheKey],o.memory.textures--}function W(N){let I=n.get(N);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Y=N.depthTexture;if(Y&&Y.renderTarget===N&&C(Y),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(I.__webglFramebuffer[ht]))for(let bt=0;bt<I.__webglFramebuffer[ht].length;bt++)i.deleteFramebuffer(I.__webglFramebuffer[ht][bt]);else i.deleteFramebuffer(I.__webglFramebuffer[ht]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ht])}else{if(Array.isArray(I.__webglFramebuffer))for(let ht=0;ht<I.__webglFramebuffer.length;ht++)i.deleteFramebuffer(I.__webglFramebuffer[ht]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ht=0;ht<I.__webglColorRenderbuffer.length;ht++)I.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ht]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let yt=N.textures;for(let ht=0,bt=yt.length;ht<bt;ht++){let Ct=n.get(yt[ht]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(yt[ht])}n.remove(N)}let z=0;function J(){z=0}function X(){return z}function at(N){z=N}function mt(){let N=z;return N>=r.maxTextures&&Zt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,N}function G(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.mipmapsAutoUpdate),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function tt(N,I){let Y=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let yt=N.image;if(yt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,N,I);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+I)}function gt(N,I){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Q(Y,N,I);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+I)}function _t(N,I){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Q(Y,N,I);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+I)}function ct(N,I){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){lt(Y,N,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+I)}let pt={[As]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},$={[Ie]:i.NEAREST,[ug]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[kl]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},ut={[mg]:i.NEVER,[Bd]:i.ALWAYS,[gg]:i.LESS,[Fd]:i.LEQUAL,[_g]:i.EQUAL,[Od]:i.GEQUAL,[xg]:i.GREATER,[yg]:i.NOTEQUAL};function Rt(N,I){if(I.type===Ve&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Sn||I.magFilter===kl||I.magFilter===Ia||I.magFilter===Bi||I.minFilter===Sn||I.minFilter===kl||I.minFilter===Ia||I.minFilter===Bi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,pt[I.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,pt[I.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,pt[I.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,$[I.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,$[I.minFilter]),I.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ut[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ie||I.minFilter!==Ia&&I.minFilter!==Bi||I.type===Ve&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function it(N,I){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",E),A(I));let yt=I.source,ht=g.get(yt);ht===void 0&&(ht={},g.set(yt,ht));let bt=G(I);if(bt!==N.__cacheKey){ht[bt]===void 0&&(ht[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[bt].usedTimes++;let Ct=ht[N.__cacheKey];Ct!==void 0&&(ht[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&F(I)),N.__cacheKey=bt,N.__webglTexture=ht[bt].texture}return Y}function H(N,I,Y){return Math.floor(Math.floor(N/Y)/I)}function K(N,I,Y,yt){let bt=N.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Y,yt,I.data);else{bt.sort((B,ot)=>B.start-ot.start);let Ct=0;for(let B=1;B<bt.length;B++){let ot=bt[Ct],et=bt[B],At=ot.start+ot.count,St=H(et.start,I.width,4),wt=H(ot.start,I.width,4);et.start<=At+1&&St===wt&&H(et.start+et.count-1,I.width,4)===St?ot.count=Math.max(ot.count,et.start+et.count-ot.start):(++Ct,bt[Ct]=et)}bt.length=Ct+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let B=0,ot=bt.length;B<ot;B++){let et=bt[B],At=Math.floor(et.start/4),St=Math.ceil(et.count/4),wt=At%I.width,Xt=Math.floor(At/I.width),se=St,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Xt,se,vt,Y,yt,I.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Q(N,I,Y){let yt=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(yt=i.TEXTURE_3D);let ht=it(N,I),bt=I.source;e.bindTexture(yt,N.__webglTexture,i.TEXTURE0+Y);let Ct=n.get(bt);if(bt.version!==Ct.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap!="undefined"&&I.image instanceof ImageBitmap)===!1){let vt=ce.getPrimaries(ce.workingColorSpace),Yt=I.colorSpace===ki?null:ce.getPrimaries(I.colorSpace),re=I.colorSpace===ki||vt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let st=S(I.image,!1,r.maxTextureSize);st=zt(I,st);let Tt=s.convert(I.format,I.colorSpace),B=s.convert(I.type),ot=u(I.internalFormat,Tt,B,I.normalized,I.colorSpace,I.isVideoTexture);Rt(yt,I);let et,At=I.mipmaps,St=I.isVideoTexture!==!0,wt=Ct.__version===void 0||ht===!0,Xt=bt.dataReady,se=b(I,st);if(I.isDepthTexture)ot=w(I.format===Vi,I.type),wt&&(St?e.texStorage2D(i.TEXTURE_2D,1,ot,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,ot,st.width,st.height,0,Tt,B,null));else if(I.isDataTexture)if(At.length>0){St&&wt&&e.texStorage2D(i.TEXTURE_2D,se,ot,At[0].width,At[0].height);for(let vt=0,Yt=At.length;vt<Yt;vt++)et=At[vt],St?Xt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,et.width,et.height,Tt,B,et.data):e.texImage2D(i.TEXTURE_2D,vt,ot,et.width,et.height,0,Tt,B,et.data);I.generateMipmaps=!1}else St?(wt&&e.texStorage2D(i.TEXTURE_2D,se,ot,st.width,st.height),Xt&&K(I,st,Tt,B)):e.texImage2D(i.TEXTURE_2D,0,ot,st.width,st.height,0,Tt,B,st.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){St&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,ot,At[0].width,At[0].height,st.depth);for(let vt=0,Yt=At.length;vt<Yt;vt++)if(et=At[vt],I.format!==Ze)if(Tt!==null)if(St){if(Xt)if(I.layerUpdates.size>0){let re=$d(et.width,et.height,I.format,I.type);for(let Pt of I.layerUpdates){let Ee=et.data.subarray(Pt*re/et.data.BYTES_PER_ELEMENT,(Pt+1)*re/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Pt,et.width,et.height,1,Tt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,et.width,et.height,st.depth,Tt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,ot,et.width,et.height,st.depth,0,et.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,et.width,et.height,st.depth,Tt,B,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,ot,et.width,et.height,st.depth,0,Tt,B,et.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{St&&wt&&e.texStorage2D(i.TEXTURE_2D,se,ot,At[0].width,At[0].height);for(let vt=0,Yt=At.length;vt<Yt;vt++)et=At[vt],I.format!==Ze?Tt!==null?St?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,et.width,et.height,Tt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,ot,et.width,et.height,0,et.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Xt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,et.width,et.height,Tt,B,et.data):e.texImage2D(i.TEXTURE_2D,vt,ot,et.width,et.height,0,Tt,B,et.data)}else if(I.isDataArrayTexture)if(St){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,ot,st.width,st.height,st.depth),Xt)if(I.layerUpdates.size>0){let vt=$d(st.width,st.height,I.format,I.type);for(let Yt of I.layerUpdates){let re=st.data.subarray(Yt*vt/st.data.BYTES_PER_ELEMENT,(Yt+1)*vt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,st.width,st.height,1,Tt,B,re)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Tt,B,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,st.width,st.height,st.depth,0,Tt,B,st.data);else if(I.isData3DTexture)St?(wt&&e.texStorage3D(i.TEXTURE_3D,se,ot,st.width,st.height,st.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Tt,B,st.data)):e.texImage3D(i.TEXTURE_3D,0,ot,st.width,st.height,st.depth,0,Tt,B,st.data);else if(I.isFramebufferTexture){if(wt)if(St)e.texStorage2D(i.TEXTURE_2D,se,ot,st.width,st.height);else{let vt=st.width,Yt=st.height;for(let re=0;re<se;re++)e.texImage2D(i.TEXTURE_2D,re,ot,vt,Yt,0,Tt,B,null),vt>>=1,Yt>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){let vt=i.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),st.parentNode!==vt){vt.appendChild(st),f.add(I),vt.onpaint=Yt=>{let re=Yt.changedElements;for(let Pt of f)re.includes(Pt.image)&&(Pt.needsUpdate=!0)},vt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let re=i.RGBA,Pt=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Pt,Ee,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(St&&wt){let vt=qt(At[0]);e.texStorage2D(i.TEXTURE_2D,se,ot,vt.width,vt.height)}for(let vt=0,Yt=At.length;vt<Yt;vt++)et=At[vt],St?Xt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Tt,B,et):e.texImage2D(i.TEXTURE_2D,vt,ot,Tt,B,et);I.generateMipmaps=!1}else if(St){if(wt){let vt=qt(st);e.texStorage2D(i.TEXTURE_2D,se,ot,vt.width,vt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,B,st)}else e.texImage2D(i.TEXTURE_2D,0,ot,Tt,B,st);m(I)&&I.mipmapsAutoUpdate===!0&&h(yt),Ct.__version=bt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function lt(N,I,Y){if(I.image.length!==6)return;let yt=it(N,I),ht=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let bt=n.get(ht);if(ht.version!==bt.__version||yt===!0){e.activeTexture(i.TEXTURE0+Y);let Ct=ce.getPrimaries(ce.workingColorSpace),rt=I.colorSpace===ki?null:ce.getPrimaries(I.colorSpace),st=I.colorSpace===ki||Ct===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Tt=I.isCompressedTexture||I.image[0].isCompressedTexture,B=I.image[0]&&I.image[0].isDataTexture,ot=[];for(let Pt=0;Pt<6;Pt++)!Tt&&!B?ot[Pt]=S(I.image[Pt],!0,r.maxCubemapSize):ot[Pt]=B?I.image[Pt].image:I.image[Pt],ot[Pt]=zt(I,ot[Pt]);let et=ot[0],At=s.convert(I.format,I.colorSpace),St=s.convert(I.type),wt=u(I.internalFormat,At,St,I.normalized,I.colorSpace),Xt=I.isVideoTexture!==!0,se=bt.__version===void 0||yt===!0,vt=ht.dataReady,Yt=b(I,et);Rt(i.TEXTURE_CUBE_MAP,I);let re;if(I.isDepthTexture){if(wt=w(I.format===Vi,I.type),se)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,et.width,et.height,0,At,St,null)}else if(Tt){Xt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,wt,et.width,et.height);for(let Pt=0;Pt<6;Pt++){re=ot[Pt].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let en=re[Ee];I.format!==Ze?At!==null?Xt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,0,0,en.width,en.height,At,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,wt,en.width,en.height,0,en.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,0,0,en.width,en.height,At,St,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee,wt,en.width,en.height,0,At,St,en.data)}}}else{if(re=I.mipmaps,Xt&&se){re.length>0&&Yt++;let Pt=qt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,wt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(B){Xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ot[Pt].width,ot[Pt].height,At,St,ot[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,ot[Pt].width,ot[Pt].height,0,At,St,ot[Pt].data);for(let Ee=0;Ee<re.length;Ee++){let $i=re[Ee].image[Pt].image;Xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,0,0,$i.width,$i.height,At,St,$i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,wt,$i.width,$i.height,0,At,St,$i.data)}}else{Xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,At,St,ot[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,At,St,ot[Pt]);for(let Ee=0;Ee<re.length;Ee++){let en=re[Ee];Xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,0,0,At,St,en.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ee+1,wt,At,St,en.image[Pt])}}}m(I)&&I.mipmapsAutoUpdate===!0&&h(i.TEXTURE_CUBE_MAP),bt.__version=ht.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function ft(N,I,Y,yt,ht,bt){let Ct=s.convert(Y.format,Y.colorSpace),rt=s.convert(Y.type),st=u(Y.internalFormat,Ct,rt,Y.normalized,Y.colorSpace),Tt=n.get(I),B=n.get(Y);if(B.__renderTarget=I,!Tt.__hasExternalTextures){let ot=Math.max(1,I.width>>bt),et=Math.max(1,I.height>>bt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,bt,st,ot,et,I.depth,0,Ct,rt,null):e.texImage2D(ht,bt,st,ot,et,0,Ct,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),dt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ht,B.__webglTexture,0,Wt(I)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,ht,B.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(N,I,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),I.depthBuffer){let yt=I.depthTexture,ht=yt&&yt.isDepthTexture?yt.type:null,bt=w(I.stencilBuffer,ht),Ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(I),bt,I.width,I.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(I),bt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,N)}else{let yt=I.textures;for(let ht=0;ht<yt.length;ht++){let bt=yt[ht],Ct=s.convert(bt.format,bt.colorSpace),rt=s.convert(bt.type),st=u(bt.internalFormat,Ct,rt,bt.normalized,bt.colorSpace);dt(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(I),st,I.width,I.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(I),st,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,st,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(N,I,Y){let yt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(I.depthTexture);ht.__renderTarget=I;let bt=yt?I.depthTexture.image[0]:I.depthTexture.image;(!ht.__webglTexture||bt.width!==I.width||bt.height!==I.height)&&(bt.width=I.width,bt.height=I.height,I.depthTexture.needsUpdate=!0),yt?ct(I.depthTexture,0):tt(I.depthTexture,0);let Ct=ht.__webglTexture,rt=Wt(I),st=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=I.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===Ni)dt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,st,Ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,st,Ct,0);else if(I.depthTexture.format===Vi)dt(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,st,Ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,st,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(N){let I=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let yt=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),yt){let ht=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,yt.removeEventListener("dispose",ht)};yt.addEventListener("dispose",ht),I.__depthDisposeCallback=ht}I.__boundDepthTexture=yt}if(N.depthTexture&&!I.__autoAllocateDepthBuffer)if(Y)for(let yt=0;yt<6;yt++)xt(I.__webglFramebuffer[yt],N,yt);else N.texture.mipmaps.length>0?xt(I.__webglFramebuffer[0],N,0):xt(I.__webglFramebuffer,N,0);else if(Y){I.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[yt]),I.__webglDepthbuffer[yt]===void 0)I.__webglDepthbuffer[yt]=i.createRenderbuffer(),Mt(I.__webglDepthbuffer[yt],N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,bt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Mt(I.__webglDepthbuffer,N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(N,I,Y){let yt=n.get(N);I!==void 0&&ft(yt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ut(N)}function Ot(N){let I=N.texture,Y=n.get(N),yt=n.get(I);N.addEventListener("dispose",R),A(N);let ht=N.textures,bt=N.isWebGLCubeRenderTarget===!0,Ct=ht.length>1;if(Ct||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=I.version,o.memory.textures++),bt){Y.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(I.mipmaps.length>0){Y.__webglFramebuffer[rt]=[];for(let st=0;st<I.mipmaps.length;st++)Y.__webglFramebuffer[rt][st]=i.createFramebuffer()}else Y.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let rt=0;rt<I.mipmaps.length;rt++)Y.__webglFramebuffer[rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let rt=0,st=ht.length;rt<st;rt++){let Tt=n.get(ht[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&dt(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let rt=0;rt<ht.length;rt++){let st=ht[rt];Y.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt]);let Tt=s.convert(st.format,st.colorSpace),B=s.convert(st.type),ot=u(st.internalFormat,Tt,B,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),et=Wt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,ot,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,I);for(let rt=0;rt<6;rt++)if(I.mipmaps.length>0)for(let st=0;st<I.mipmaps.length;st++)ft(Y.__webglFramebuffer[rt][st],N,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,st);else ft(Y.__webglFramebuffer[rt],N,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(I)?h(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let rt=0,st=ht.length;rt<st;rt++){let Tt=ht[rt],B=n.get(Tt),ot=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,B.__webglTexture),Rt(ot,Tt),ft(Y.__webglFramebuffer,N,Tt,i.COLOR_ATTACHMENT0+rt,ot,0),m(Tt)&&h(ot)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(rt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,yt.__webglTexture),Rt(rt,I),I.mipmaps.length>0)for(let st=0;st<I.mipmaps.length;st++)ft(Y.__webglFramebuffer[st],N,I,i.COLOR_ATTACHMENT0,rt,st);else ft(Y.__webglFramebuffer,N,I,i.COLOR_ATTACHMENT0,rt,0);m(I)?h(rt):I.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ut(N)}function V(N){let I=N.textures;for(let Y=0,yt=I.length;Y<yt;Y++){let ht=I[Y];if(m(ht)&&ht.mipmapsAutoUpdate===!0){let bt=v(N),Ct=n.get(ht).__webglTexture;e.bindTexture(bt,Ct),h(bt),e.unbindTexture()}}}let te=[];function Bt(N){if(N.samples>0){if(dt(N)===!1){let I=N.textures,Y=N.width,yt=N.height,ht=i.COLOR_BUFFER_BIT,bt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(N),rt=I.length>1;if(rt)for(let Tt=0;Tt<I.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<I.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let B=n.get(I[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Y,yt,0,0,Y,yt,ht,i.NEAREST),c===!0&&(te.length=0,te.push(i.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&te.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<I.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let B=n.get(I[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let I=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Wt(N){return Math.min(r.maxSamples,N.samples)}function dt(N){let I=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function jt(N){let I=o.render.frame;d.get(N)!==I&&(d.set(N,I),N.update())}function zt(N,I){let Y=N.colorSpace,yt=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Wo&&Y!==ki&&(ce.getTransfer(Y)===Me?(yt!==Ze||ht!==cn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Y)),I}function qt(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=mt,this.resetTextureUnits=J,this.getTextureUnits=X,this.setTextureUnits=at,this.setTexture2D=tt,this.setTexture2DArray=gt,this.setTexture3D=_t,this.setTextureCube=ct,this.rebindTextures=Ft,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=dt,this.dispose=U}function k1(i,t){function e(n,r=ki){let s,o=ce.getTransfer(r);if(n===cn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Js)return i.BYTE;if(n===Pa)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===zi)return i.INT;if(n===$e)return i.UNSIGNED_INT;if(n===Ve)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Ud)return i.RGB;if(n===Ze)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===$s)return i.RED;if(n===Vr)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===fr)return i.RG_INTEGER;if(n===pr)return i.RGBA_INTEGER;if(n===Da||n===La||n===Na||n===Ua)if(o===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Fa||n===Ql)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===Jl)return o===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return s.COMPRESSED_R11_EAC;if(n===jl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return s.COMPRESSED_RG11_EAC;if(n===Ql)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===th||n===eh||n===nh||n===ih||n===rh||n===sh||n===oh||n===ah||n===ch||n===lh||n===hh||n===uh||n===dh||n===fh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===th)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ah)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ph||n===mh||n===gh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ph)return o===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===xh||n===Oa||n===yh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===_h)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:G1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends ni{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,p=null,g=null,_=null,M=typeof XRWebGLBinding!="undefined",x=new uf,y={},S=e.getContextAttributes(),m=null,h=null,v=[],u=[],w=new nt,b=null,A=null,T=new gn;T.viewport=new fe;let E=new gn;E.viewport=new fe;let R=[T,E],C=new Fl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let tt=v[G];return tt===void 0&&(tt=new Ps,v[G]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(G){let tt=v[G];return tt===void 0&&(tt=new Ps,v[G]=tt),tt.getGripSpace()},this.getHand=function(G){let tt=v[G];return tt===void 0&&(tt=new Ps,v[G]=tt),tt.getHandSpace()};function O(G){let tt=u.indexOf(G.inputSource);if(tt===-1)return;let gt=v[tt];gt!==void 0&&(gt.update(G.inputSource,G.frame,l||o),gt.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let G=0;G<v.length;G++){let tt=u[G];tt!==null&&(u[G]=null,v[G].disconnect(tt))}L=null,U=null,x.reset();for(let G in y)delete y[G];if(t.setRenderTarget(m),g=null,p=null,f=null,r=null,h=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,_t=null,ct=null;S.depth&&(ct=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=S.stencil?Vi:Ni,_t=S.stencil?zr:$e);let pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(pt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),h=new Un(p.textureWidth,p.textureHeight,{format:Ze,type:cn,depthTexture:new Fi(p.textureWidth,p.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,gt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),h=new Un(g.framebufferWidth,g.framebufferHeight,{format:Ze,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}h.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),mt.setContext(r),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(G){for(let tt=0;tt<G.removed.length;tt++){let gt=G.removed[tt],_t=u.indexOf(gt);_t>=0&&(u[_t]=null,v[_t].disconnect(gt))}for(let tt=0;tt<G.added.length;tt++){let gt=G.added[tt],_t=u.indexOf(gt);if(_t===-1){for(let pt=0;pt<v.length;pt++)if(pt>=u.length){u.push(gt),_t=pt;break}else if(u[pt]===null){u[pt]=gt,_t=pt;break}if(_t===-1)break}let ct=v[_t];ct&&ct.connect(gt)}}function z(G,tt){tt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(tt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let tt=G.near,gt=G.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),C.near=E.near=T.near=tt,C.far=E.far=T.far=gt,(L!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,U=C.far),C.layers.mask=G.layers.mask|6,T.layers.mask=C.layers.mask&-5,E.layers.mask=C.layers.mask&-3;let _t=G.parent,ct=C.cameras;z(C,_t);for(let pt=0;pt<ct.length;pt++)z(ct[pt],_t);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),J(G,C,_t)};function J(G,tt,gt){gt===null?G.matrix.copy(tt.matrixWorld):(G.matrix.copy(gt.matrixWorld),G.matrix.invert(),G.matrix.multiply(tt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Cs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(G){c=G,p!==null&&(p.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(G){return y[G]};let X=null;function at(G,tt){if(d=tt.getViewerPose(l||o),_=tt,d!==null){let gt=d.views;g!==null&&(t.setRenderTargetFramebuffer(h,g.framebuffer),t.setRenderTarget(h));let _t=!1;gt.length!==C.cameras.length&&(C.cameras.length=0,_t=!0);for(let ut=0;ut<gt.length;ut++){let Rt=gt[ut],it=null;if(g!==null)it=g.getViewport(Rt);else{let K=f.getViewSubImage(p,Rt);it=K.viewport,ut===0&&(t.setRenderTargetTextures(h,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(h))}let H=R[ut];H===void 0&&(H=new gn,H.layers.enable(ut),H.viewport=new fe,R[ut]=H),H.matrix.fromArray(Rt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Rt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(it.x,it.y,it.width,it.height),ut===0&&(C.matrix.copy(H.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),_t===!0&&C.cameras.push(H)}let ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let ut=f.getDepthInformation(gt[0]);ut&&ut.isValid&&ut.texture&&x.init(ut,r.renderState)}if(ct&&ct.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let ut=0;ut<gt.length;ut++){let Rt=gt[ut].camera;if(Rt){let it=y[Rt];it||(it=new oa,y[Rt]=it);let H=f.getCameraImage(Rt);it.sourceTexture=H}}}}for(let gt=0;gt<v.length;gt++){let _t=u[gt],ct=v[gt];_t!==null&&ct!==void 0&&ct.update(_t,tt,l||o)}X&&X(G,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}let mt=new t0;mt.setAnimationLoop(at),this.setAnimationLoop=function(G){X=G},this.dispose=function(){}}},W1=new Nt,h0=new Kt;h0.set(-1,0,0,0,1,0,0,0,1);function X1(i,t){function e(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,Yd(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,S,m,h){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(x,y):y.isMeshLambertMaterial?(s(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(x,y),f(x,y)):y.isMeshPhongMaterial?(s(x,y),d(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(x,y),p(x,y),y.isMeshPhysicalMaterial&&g(x,y,h)):y.isMeshMatcapMaterial?(s(x,y),_(x,y)):y.isMeshDepthMaterial?s(x,y):y.isMeshDistanceMaterial?(s(x,y),M(x,y)):y.isMeshNormalMaterial?s(x,y):y.isLineBasicMaterial?(o(x,y),y.isLineDashedMaterial&&a(x,y)):y.isPointsMaterial?c(x,y,S,m):y.isSpriteMaterial?l(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,e(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ke&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,e(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ke&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,e(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,e(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let S=t.get(y),m=S.envMap,h=S.envMapRotation;m&&(x.envMap.value=m,x.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(h)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(h0),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,x.aoMapTransform))}function o(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform))}function a(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,S,m){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*S,x.scale.value=m*.5,y.map&&(x.map.value=y.map,e(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function l(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function d(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function f(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function p(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,S){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ke&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,y){y.matcap&&(x.matcap.value=y.matcap)}function M(x,y){let S=t.get(y).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function q1(i,t,e,n){let r={},s={};function o(S,m){let h=m.program;n.uniformBlockBinding(S,h,r[S.id])}function a(S,m){let h=r[S.id];h===void 0&&(_(S),h=c(S),r[S.id]=h,S.addEventListener("dispose",x));let v=m.program;n.updateUBOMapping(S,v);let u=t.render.frame;s[S.id]!==u&&(l(S),s[S.id]=u)}function c(S){let m=i.createBuffer(),h=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,h,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m}function l(S){let m=r[S.id],h=S.uniforms,v=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let u=0,w=h.length;u<w;u++){let b=h[u];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)d(b[A],u,A,v);else d(b,u,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,m,h,v){if(p(S,m,h,v)===!0){let u=S.__offset,w=S.value;if(Array.isArray(w)){let b=0;for(let A=0;A<w.length;A++){let T=w[A],E=M(T,!0);f(T,S.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(w,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,u,S.__data)}}function f(S,m,h){typeof S=="number"||typeof S=="boolean"?m[h]=S:S.isMatrix3?(m[h]=S.elements[0],m[h+1]=S.elements[1],m[h+2]=S.elements[2],m[h+3]=0,m[h+4]=S.elements[3],m[h+5]=S.elements[4],m[h+6]=S.elements[5],m[h+7]=0,m[h+8]=S.elements[6],m[h+9]=S.elements[7],m[h+10]=S.elements[8],m[h+11]=0):ArrayBuffer.isView(S)?m.set(S.subarray(0,m.length-h),h):S.toArray(m,h)}function p(S,m,h,v){let u=S.value,w=m+"_"+h;if(Array.isArray(u)){v[w]===void 0&&(v[w]=[]);let b=v[w],A=!1;for(let T=0;T<u.length;T++)g(u[T],b,T)===!0&&(A=!0);return A}return g(u,v,w)}function g(S,m,h){if(m[h]===void 0)return typeof S=="number"||typeof S=="boolean"?m[h]=S:ArrayBuffer.isView(S)?m[h]=S.slice():m[h]=S.clone(),!0;{let v=m[h];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return m[h]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function _(S){let m=S.uniforms,h=0,v=16;for(let w=0,b=m.length;w<b;w++){let A=Array.isArray(m[w])?m[w]:[m[w]];for(let T=0,E=A.length;T<E;T++){let R=A[T],C=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(m[w])||Array.isArray(R.value),U=h;for(let F=0,W=C.length;F<W;F++){let z=C[F],J=M(z,L),X=h%v,at=X%J.boundary,mt=X+at;h+=at,mt!==0&&v-mt<J.storage&&(h+=v-mt),F===0&&(U=h),h+=J.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((h-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let u=h%v;return u>0&&(h+=v-u),S.__size=h,S.__cache={},this}function M(S,m){let h={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(h.boundary=4,h.storage=4):S.isVector2?(h.boundary=8,h.storage=8):S.isVector3||S.isColor?(h.boundary=16,h.storage=12):S.isVector4?(h.boundary=16,h.storage=16):S.isMatrix3?(h.boundary=16,h.storage=48):S.isMatrix4?(h.boundary=16,h.storage=64):S.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(h.boundary=16,h.storage=S.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",S),m===!0&&(h.boundary=16,h.storage=Math.ceil(h.storage/16)*16),h}function x(S){let m=S.target;m.removeEventListener("dispose",x),i.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function y(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:y}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Z1(){return Si===null&&(Si=new Ln(Y1,16,16,vi,ii),Si.name="DFG_LUT",Si.minFilter=Sn,Si.magFilter=Sn,Si.wrapS=mi,Si.wrapT=mi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var bh=class{constructor(t={}){let{canvas:e=vg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:g=cn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let M=g,x=new Set([pr,fr,Vr]),y=new Set([cn,$e,dr,zr,Gl,Hl]),S=new Uint32Array(4),m=new Int32Array(4),h={textures:[],min:[],max:[],resolution:[]},v=null,u=null,w=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,R=null,C=null,L=null,U=null;this._outputColorSpace=mn;let O=0,F=0,W=null,z=-1,J=null,X=new fe,at=new fe,mt=null,G=new Jt(0),tt=0,gt=e.width,_t=e.height,ct=1,pt=null,$=null,ut=new fe(0,0,gt,_t),Rt=new fe(0,0,gt,_t),it=!1,H=new Ui,K=new na,Q=!1,lt=!1,ft=new Nt,Mt=new P,xt=new fe,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Ot(){return W===null?ct:1}let V=n;function te(D,k){return e.getContext(D,k)}let Bt,Wt,dt,jt,zt,qt,N,I,Y,yt,ht,bt,Ct,rt,st,Tt,B,ot,et,At,St,wt,Xt;try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),V===null){let k="webgl2";if(V=te(k,D),V===null)throw te(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(D){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Qt("WebGLRenderer: "+D.message),D}function se(){Bt=new sb(V),Bt.init(),St=new k1(V,Bt),Wt=new ZM(V,Bt,t,St),dt=new z1(V,Bt),Wt.reversedDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),C=V.createFramebuffer(),L=V.createFramebuffer(),U=V.createFramebuffer(),jt=new cb(V),zt=new T1,qt=new V1(V,Bt,dt,zt,Wt,St,jt),N=new rb(T),I=new hv(V),wt=new qM(V,I),Y=new ob(V,I,jt,wt),yt=new hb(V,Y,I,wt,jt),ot=new lb(V,Wt,qt),st=new JM(zt),ht=new w1(T,N,Bt,Wt,wt,st),bt=new X1(T,zt),Ct=new E1,rt=new L1(Bt),B=new XM(T,N,dt,yt,_,c),Tt=new B1(T,yt,Wt),Xt=new q1(V,jt,Wt,dt),et=new YM(V,Bt,jt),At=new ab(V,Bt,jt),jt.programs=ht.programs,T.capabilities=Wt,T.extensions=Bt,T.properties=zt,T.renderLists=Ct,T.shadowMap=Tt,T.state=dt,T.info=jt}M!==cn&&(A=new db(M,e.width,e.height,a,r,s));let vt=new df(T,V);this.xr=vt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let D=Bt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Bt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(D){D!==void 0&&(ct=D,this.setSize(gt,_t,!1))},this.getSize=function(D){return D.set(gt,_t)},this.setSize=function(D,k,j=!0){if(vt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=D,_t=k,e.width=Math.floor(D*ct),e.height=Math.floor(k*ct),j===!0&&(e.style.width=D+"px",e.style.height=k+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,D,k)},this.getDrawingBufferSize=function(D){return D.set(gt*ct,_t*ct).floor()},this.setDrawingBufferSize=function(D,k,j){gt=D,_t=k,ct=j,e.width=Math.floor(D*j),e.height=Math.floor(k*j),this.setViewport(0,0,D,k)},this.setEffects=function(D){if(M===cn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let k=0;k<D.length;k++)if(D[k].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(X)},this.getViewport=function(D){return D.copy(ut)},this.setViewport=function(D,k,j,q){D.isVector4?ut.set(D.x,D.y,D.z,D.w):ut.set(D,k,j,q),dt.viewport(X.copy(ut).multiplyScalar(Ot()).round())},this.getScissor=function(D){return D.copy(Rt)},this.setScissor=function(D,k,j,q){D.isVector4?Rt.set(D.x,D.y,D.z,D.w):Rt.set(D,k,j,q),dt.scissor(at.copy(Rt).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(D){dt.setScissorTest(it=D)},this.setOpaqueSort=function(D){pt=D},this.setTransparentSort=function(D){$=D},this.getClearColor=function(D){return D.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(D=!0,k=!0,j=!0){let q=0;if(D){let Z=!1;if(W!==null){let It=W.texture.format;Z=x.has(It)}if(Z){let It=W.texture.type,Vt=y.has(It),Et=B.getClearColor(),Lt=B.getClearAlpha(),Ht=Et.r,ne=Et.g,he=Et.b;Vt?(S[0]=Ht,S[1]=ne,S[2]=he,S[3]=Lt,V.clearBufferuiv(V.COLOR,0,S)):(m[0]=Ht,m[1]=ne,m[2]=he,m[3]=Lt,V.clearBufferiv(V.COLOR,0,m))}else q|=V.COLOR_BUFFER_BIT}k&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),R=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),B.dispose(),Ct.dispose(),rt.dispose(),qt.dispose(),zt.dispose(),N.dispose(),yt.dispose(),Y.dispose(),wt.dispose(),Xt.dispose(),ht.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",kp),vt.removeEventListener("sessionend",Gp),Mr.stop()};function Yt(D){D.preventDefault(),Yo("WebGLRenderer: Context Lost."),E=!0}function re(){Yo("WebGLRenderer: Context Restored."),E=!1;let D=jt.autoReset,k=Tt.enabled,j=Tt.autoUpdate,q=Tt.needsUpdate,Z=Tt.type;se(),jt.autoReset=D,Tt.enabled=k,Tt.autoUpdate=j,Tt.needsUpdate=q,Tt.type=Z}function Pt(D){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ee(D){let k=D.target;k.removeEventListener("dispose",Ee),en(k)}function en(D){$i(D),zt.remove(D)}function $i(D){let k=zt.get(D).programs;k!==void 0&&(k.forEach(function(j){ht.releaseProgram(j)}),D.isShaderMaterial&&ht.releaseShaderCache(D))}this.renderBufferDirect=function(D,k,j,q,Z,It){k===null&&(k=Ut);let Vt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Et=Cx(D,k,j,q,Z);dt.setMaterial(q,Vt);let Lt=j.index,Ht=1;if(q.wireframe===!0){if(Lt=Y.getWireframeAttribute(j),Lt===void 0)return;Ht=2}let ne=j.drawRange,he=j.attributes.position,kt=ne.start*Ht,ue=(ne.start+ne.count)*Ht;It!==null&&(kt=Math.max(kt,It.start*Ht),ue=Math.min(ue,(It.start+It.count)*Ht)),Lt!==null?(kt=Math.max(kt,0),ue=Math.min(ue,Lt.count)):he!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,he.count));let We=ue-kt;if(We<0||We===1/0)return;wt.setup(Z,q,Et,j,Lt);let Ce,Re=et;if(Lt!==null&&(Ce=I.get(Lt),Re=At,Re.setIndex(Ce)),Z.isMesh)q.wireframe===!0?(dt.setLineWidth(q.wireframeLinewidth*Ot()),Re.setMode(V.LINES)):Re.setMode(V.TRIANGLES);else if(Z.isLine){let hn=q.linewidth;hn===void 0&&(hn=1),dt.setLineWidth(hn*Ot()),Z.isLineSegments?Re.setMode(V.LINES):Z.isLineLoop?Re.setMode(V.LINE_LOOP):Re.setMode(V.LINE_STRIP)}else Z.isPoints?Re.setMode(V.POINTS):Z.isSprite&&Re.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let hn=Z._multiDrawStarts,Gt=Z._multiDrawCounts,yn=Z._multiDrawCount,xe=Lt?I.get(Lt).bytesPerElement:1,br=zt.get(q).currentProgram.getUniforms();for(let un=0;un<yn;un++)br.setValue(V,"_gl_DrawID",un),Re.render(hn[un]/xe,Gt[un])}else if(Z.isInstancedMesh)Re.renderInstances(kt,We,Z.count);else if(j.isInstancedBufferGeometry){let hn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,hn);Re.renderInstances(kt,We,Gt)}else Re.render(kt,We)};function Vp(D,k,j,q){R!==null&&D.isNodeMaterial&&R.setObject(q,D),Q===!0&&st.setState(D,j,!1),D.transparent===!0&&D.side===Je&&D.forceSinglePass===!1?(D.side=ke,D.needsUpdate=!0,Eo(D,k,q),D.side=zn,D.needsUpdate=!0,Eo(D,k,q),D.side=Je):Eo(D,k,q)}this.compile=function(D,k,j=null){j===null&&(j=D),R!==null&&R.renderStart(D,k,j),u=rt.get(j),u.init(k),b.push(u),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),D!==j&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),u.setupLights(),R!==null&&R.updateLights(u.state.lightsArray),lt=this.localClippingEnabled,Q=st.init(this.clippingPlanes,lt),Q===!0&&st.setGlobalState(this.clippingPlanes,k),R!==null&&Tt.render(u.state.shadowsArray,j,k);let q=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let It=Z.material;if(It)if(Array.isArray(It))for(let Vt=0;Vt<It.length;Vt++){let Et=It[Vt];Vp(Et,j,k,Z),q.add(Et)}else Vp(It,j,k,Z),q.add(It)}),u=b.pop(),R!==null&&R.renderEnd(),q},this.compileAsync=function(D,k,j=null){let q=this.compile(D,k,j);return new Promise(Z=>{function It(){if(q.forEach(function(Vt){let Lt=zt.get(Vt).currentProgram;(Lt===void 0||Lt.isReady())&&q.delete(Vt)}),q.size===0){Z(D);return}setTimeout(It,10)}Bt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Cu=null;function Ex(D){Cu&&Cu(D)}function kp(){Mr.stop()}function Gp(){Mr.start()}let Mr=new t0;Mr.setAnimationLoop(Ex),typeof self!="undefined"&&Mr.setContext(self),this.setAnimationLoop=function(D){Cu=D,vt.setAnimationLoop(D),D===null?Mr.stop():Mr.start()},vt.addEventListener("sessionstart",kp),vt.addEventListener("sessionend",Gp),this.render=function(D,k){if(k!==void 0&&k.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(D,k);let j=vt.enabled===!0&&vt.isPresenting===!0,q=A!==null&&(W===null||j)&&A.begin(T,W);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(k),k=vt.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,k,W),u=rt.get(D,b.length),u.init(k),u.state.textureUnits=qt.getTextureUnits(),b.push(u),ft.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?K.setFromArrayCamera(k):H.setFromProjectionMatrix(ft,qn,k.reversedDepth),lt=this.localClippingEnabled,Q=st.init(this.clippingPlanes,lt),v=Ct.get(D,w.length),v.init(),w.push(v),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Vt=T.xr.getDepthSensingMesh();Vt!==null&&Iu(Vt,k,-1/0,T.sortObjects)}Iu(D,k,0,T.sortObjects),v.finish(),R!==null&&R.updateLights(u.state.lightsArray),T.sortObjects===!0&&v.sort(pt,$),Ft=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ft&&B.addToRenderList(v,D),this.info.autoReset===!0&&this.info.reset(),Q===!0&&st.beginShadows();let Z=u.state.shadowsArray;if(Tt.render(Z,D,k),Q===!0&&st.endShadows(),(q&&A.hasRenderPass())===!1){let Vt=v.opaque,Et=v.transmissive;if(u.setupLights(),k.isArrayCamera){let Lt=k.cameras;if(Et.length>0)for(let Ht=0,ne=Lt.length;Ht<ne;Ht++){let he=Lt[Ht];Wp(Vt,Et,D,he)}Ft&&B.render(D);for(let Ht=0,ne=Lt.length;Ht<ne;Ht++){let he=Lt[Ht];Hp(v,D,he,he.viewport)}}else Et.length>0&&Wp(Vt,Et,D,k),Ft&&B.render(D),Hp(v,D,k)}W!==null&&F===0&&(qt.updateMultisampleRenderTarget(W),qt.updateRenderTargetMipmap(W)),q&&A.end(T),D.isScene===!0&&D.onAfterRender(T,D,k),wt.resetDefaultState(),z=-1,J=null,b.pop(),b.length>0?(u=b[b.length-1],qt.setTextureUnits(u.state.textureUnits),Q===!0&&st.setGlobalState(T.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?v=w[w.length-1]:v=null,R!==null&&R.renderEnd()};function Iu(D,k,j,q){if(D.visible===!1)return;if(D.layers.test(k.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(k);else if(D.isLight)u.pushLight(D),D.castShadow&&u.pushShadow(D);else if(D.isSprite){let Vt=k.isArrayCamera?K:H;if(!D.frustumCulled||D.intersectsFrustum(Vt)){q&&xt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ft);let Et=yt.update(D),Lt=D.material;Lt.visible&&v.push(D,Et,Lt,j,xt.z,null,k)}}else if(D.isMesh||D.isLine||D.isPoints){let Vt=k.isArrayCamera?K:H;if(!D.frustumCulled||D.intersectsFrustum(Vt)){let Et=yt.update(D),Lt=D.material;if(q&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),xt.copy(D.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),xt.copy(Et.boundingSphere.center)),xt.applyMatrix4(D.matrixWorld).applyMatrix4(ft)),Array.isArray(Lt)){let Ht=Et.groups;for(let ne=0,he=Ht.length;ne<he;ne++){let kt=Ht[ne],ue=Lt[kt.materialIndex];ue&&ue.visible&&v.push(D,Et,ue,j,xt.z,kt,k)}}else Lt.visible&&v.push(D,Et,Lt,j,xt.z,null,k)}}}let It=D.children;for(let Vt=0,Et=It.length;Vt<Et;Vt++)Iu(It[Vt],k,j,q)}function Hp(D,k,j,q){let{opaque:Z,transmissive:It,transparent:Vt}=D;u.setupLightsView(j),Q===!0&&st.setGlobalState(T.clippingPlanes,j),q&&dt.viewport(X.copy(q)),Z.length>0&&yc(Z,k,j),It.length>0&&yc(It,k,j),Vt.length>0&&yc(Vt,k,j),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Wp(D,k,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(u.state.transmissionRenderTarget[q.id]===void 0){let kt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");u.state.transmissionRenderTarget[q.id]=new Un(1,1,{generateMipmaps:!0,type:kt?ii:cn,minFilter:Bi,samples:Math.max(4,Wt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let It=u.state.transmissionRenderTarget[q.id],Vt=q.viewport||X;It.setSize(Vt.z*T.transmissionResolutionScale,Vt.w*T.transmissionResolutionScale);let Et=T.getRenderTarget(),Lt=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(It),T.getClearColor(G),tt=T.getClearAlpha(),tt<1&&T.setClearColor(16777215,.5),T.clear(),Ft&&B.render(j);let ne=T.toneMapping;T.toneMapping=yi;let he=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),Q===!0&&st.setGlobalState(T.clippingPlanes,q),yc(D,j,q),qt.updateMultisampleRenderTarget(It),qt.updateRenderTargetMipmap(It),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,We=k.length;ue<We;ue++){let Ce=k[ue],{object:Re,geometry:hn,material:Gt,group:yn}=Ce;if(Gt.side===Je&&Re.layers.test(q.layers)){let xe=Gt.side;Gt.side=ke,Gt.needsUpdate=!0,Xp(Re,j,q,hn,Gt,yn),Gt.side=xe,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(qt.updateMultisampleRenderTarget(It),qt.updateRenderTargetMipmap(It))}T.setRenderTarget(Et,Lt,Ht),T.setClearColor(G,tt),he!==void 0&&(q.viewport=he),T.toneMapping=ne}function yc(D,k,j){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,It=D.length;Z<It;Z++){let Vt=D[Z],{object:Et,geometry:Lt,group:Ht}=Vt,ne=Vt.material;ne.allowOverride===!0&&q!==null&&(ne=q),Et.layers.test(j.layers)&&Xp(Et,k,j,Lt,ne,Ht)}}function Xp(D,k,j,q,Z,It){R!==null&&Z.isNodeMaterial&&R.setObject(D,Z),D.onBeforeRender(T,k,j,q,Z,It),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(T,k,j,q,D,It),Z.transparent===!0&&Z.side===Je&&Z.forceSinglePass===!1?(Z.side=ke,Z.needsUpdate=!0,T.renderBufferDirect(j,k,q,Z,D,It),Z.side=zn,Z.needsUpdate=!0,T.renderBufferDirect(j,k,q,Z,D,It),Z.side=Je):T.renderBufferDirect(j,k,q,Z,D,It),D.onAfterRender(T,k,j,q,Z,It)}function qp(D){let k=0;for(let j of D)j.texture!==null&&k++;return k}function Eo(D,k,j){k.isScene!==!0&&(k=Ut);let q=zt.get(D),Z=u.state.lights,It=u.state.shadowsArray,Vt=Z.state.version,Et=ht.getParameters(D,Z.state,It,k,j,u.state.lightProbeGridArray),Lt=ht.getProgramCacheKey(Et),Ht=q.programs;q.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let ne=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;q.envMap=N.get(D.envMap||q.environment,ne),q.envMapRotation=q.environment!==null&&D.envMap===null?k.environmentRotation:D.envMapRotation,Ht===void 0&&(D.addEventListener("dispose",Ee),Ht=new Map,q.programs=Ht,q.programVariants=new Map);let he=Ht.get(Lt);if(he!==void 0){if(q.currentProgram===he&&q.lightsStateVersion===Vt)return Zp(D,Et),he}else Et.uniforms=ht.getUniforms(D),R!==null&&D.isNodeMaterial&&R.build(D,j,Et),D.onBeforeCompile(Et,T),he=ht.acquireProgram(Et,Lt),Ht.set(Lt,he),q.uniforms=Et.uniforms;let kt=q.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(kt.clippingPlanes=st.uniform),Zp(D,Et),q.needsLights=Px(D),q.lightsStateVersion=Vt,q.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.sunLights.value=Z.state.sun,kt.sunLightShadows.value=Z.state.sunShadow,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.sunShadowMatrix.value=Z.state.sunShadowMatrix,kt.sunShadowCascade.value=Z.state.sunShadowCascade,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=qp(u.state.lightProbeGridArray),q.currentProgram=he,q.uniformsList=null,he}function Rx(D,k,j,q,Z){let It=zt.get(D),Vt=It.currentProgram.id+","+q+","+Z,Et=It.programVariants.get(Vt);return Et===void 0?(Et=Eo(D,k,j),It.programVariants.set(Vt,Et)):(It.currentProgram=Et,It.uniformsList=null,It.outputColorSpace=q,It.toneMapping=Z),Et}function Yp(D){if(D.uniformsList===null){let k=D.currentProgram.getUniforms();D.uniformsList=Ks.seqWithValue(k.seq,D.uniforms)}return D.uniformsList}function Zp(D,k){let j=zt.get(D);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Cx(D,k,j,q,Z){k.isScene!==!0&&(k=Ut),qt.resetTextureUnits();let It=k.fog,Vt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Et=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ce.workingColorSpace,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ht=N.get(q.envMap||Vt,Lt),ne=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,he=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,We=!!j.morphAttributes.color,Ce=yi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ce=T.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,hn=Re!==void 0?Re.length:0,Gt=zt.get(q),yn=u.state.lights;if(Q===!0&&(lt===!0||D!==J)){let Ne=D===J&&q.id===z;st.setState(q,D,Ne)}let xe=!1,br=!1;q.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==yn.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Ht||q.fog===!0&&Gt.fog!==It||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==ne||Gt.vertexTangents!==he||Gt.morphTargets!==kt||Gt.morphNormals!==ue||Gt.morphColors!==We||Gt.morphTargetsCount!==hn||Gt.numLightProbeGrids!==qp(u.state.lightProbeGridArray)?xe=!0:(Gt.outputColorSpace!==Et||Gt.toneMapping!==Ce)&&(br=!0):(xe=!0,Gt.__version=q.version);let un=Gt.currentProgram;(xe===!0||br===!0)&&(un=br===!0?Rx(q,k,Z,Et,Ce):Eo(q,k,Z),R&&q.isNodeMaterial&&R.onUpdateProgram(q,un,Gt));let vc=!1,Ki=!1,wr=!1,ge=un.getUniforms(),an=Gt.uniforms;if(dt.useProgram(un.program)&&(vc=!0,Ki=!0,wr=!0),q.id!==z&&(z=q.id,Ki=!0),vc||J!==D){dt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),ge.setValue(V,"projectionMatrix",D.projectionMatrix),ge.setValue(V,"viewMatrix",D.matrixWorldInverse);let nn=ge.map.cameraPosition;nn!==void 0&&nn.setValue(V,Mt.setFromMatrixPosition(D.matrixWorld)),Wt.logarithmicDepthBuffer&&ge.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),J!==D&&(J=D,Ki=!0,wr=!0)}if(Gt.needsLights&&(yn.state.sunShadowMap.length>0&&ge.setValue(V,"sunShadowMap",yn.state.sunShadowMap,qt),yn.state.directionalShadowMap.length>0&&ge.setValue(V,"directionalShadowMap",yn.state.directionalShadowMap,qt),yn.state.spotShadowMap.length>0&&ge.setValue(V,"spotShadowMap",yn.state.spotShadowMap,qt),yn.state.pointShadowMap.length>0&&ge.setValue(V,"pointShadowMap",yn.state.pointShadowMap,qt)),Z.isSkinnedMesh){ge.setOptional(V,Z,"bindMatrix"),ge.setOptional(V,Z,"bindMatrixInverse");let Ne=Z.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ge.setValue(V,"boneTexture",Ne.boneTexture,qt))}Z.isBatchedMesh&&(ge.setOptional(V,Z,"batchingTexture"),ge.setValue(V,"batchingTexture",Z._matricesTexture,qt),ge.setOptional(V,Z,"batchingIdTexture"),ge.setValue(V,"batchingIdTexture",Z._indirectTexture,qt),ge.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ge.setValue(V,"batchingColorTexture",Z._colorsTexture,qt));let jn=j.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ot.update(Z,j,un),(Ki||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,ge.setValue(V,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(an.envMapIntensity.value=k.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Z1()),Ki){if(ge.setValue(V,"toneMappingExposure",T.toneMappingExposure),Gt.needsLights&&Ix(an,wr),It&&q.fog===!0&&bt.refreshFogUniforms(an,It),bt.refreshMaterialUniforms(an,q,ct,_t,u.state.transmissionRenderTarget[D.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ne=h,nn=0;for(let Ei of u.state.lightProbeGridArray)Ei.texture!==null&&(Ne.textures[nn]=Ei.texture,Ne.min[nn]=Ei.boundingBox.min,Ne.max[nn]=Ei.boundingBox.max,Ne.resolution[nn]=Ei.resolution,nn++);for(let Ei in Ne)Ne[Ei].length=nn;an.probesSH.value=Ne.textures,an.probesMin.value=Ne.min,an.probesMax.value=Ne.max,an.probesResolution.value=Ne.resolution}Ks.upload(V,Yp(Gt),an,qt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ks.upload(V,Yp(Gt),an,qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(V,"center",Z.center),ge.setValue(V,"modelViewMatrix",Z.modelViewMatrix),ge.setValue(V,"normalMatrix",Z.normalMatrix),ge.setValue(V,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ne=q.uniformsGroups;for(let nn=0,Ei=Ne.length;nn<Ei;nn++){let $p=Ne[nn];Xt.update($p,un),Xt.bind($p,un)}}return un}function Ix(D,k){D.ambientLightColor.needsUpdate=k,D.lightProbe.needsUpdate=k,D.sunLights.needsUpdate=k,D.sunLightShadows.needsUpdate=k,D.directionalLights.needsUpdate=k,D.directionalLightShadows.needsUpdate=k,D.pointLights.needsUpdate=k,D.pointLightShadows.needsUpdate=k,D.spotLights.needsUpdate=k,D.spotLightShadows.needsUpdate=k,D.rectAreaLights.needsUpdate=k,D.hemisphereLights.needsUpdate=k}function Px(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(D,k,j){let q=zt.get(D);q.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),zt.get(D.texture).__webglTexture=k,zt.get(D.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,k){let j=zt.get(D);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(D,k=0,j=0){W=D,O=k,F=j;let q=null,Z=!1,It=!1;if(D){let Et=zt.get(D);if(Et.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(V.FRAMEBUFFER,Et.__webglFramebuffer),X.copy(D.viewport),at.copy(D.scissor),mt=D.scissorTest,dt.viewport(X),dt.scissor(at),dt.setScissorTest(mt),z=-1;return}else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(D);else if(Et.__hasExternalTextures)qt.rebindTextures(D,zt.get(D.texture).__webglTexture,zt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ne=D.depthTexture;if(Et.__boundDepthTexture!==ne){if(ne!==null&&zt.has(ne)&&(D.width!==ne.image.width||D.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(D)}}let Lt=D.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(It=!0);let Ht=zt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?q=Ht[k][j]:q=Ht[k],Z=!0):D.samples>0&&qt.useMultisampledRTT(D)===!1?q=zt.get(D).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[j]:q=Ht,X.copy(D.viewport),at.copy(D.scissor),mt=D.scissorTest}else X.copy(ut).multiplyScalar(ct).floor(),at.copy(Rt).multiplyScalar(ct).floor(),mt=it;if(j!==0&&(q=C),dt.bindFramebuffer(V.FRAMEBUFFER,q)&&dt.drawBuffers(D,q),dt.viewport(X),dt.scissor(at),dt.setScissorTest(mt),Z){let Et=zt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,j)}else if(It){let Et=k;for(let Lt=0;Lt<D.textures.length;Lt++){let Ht=zt.get(D.textures[Lt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Lt,Ht.__webglTexture,j,Et)}}else if(D!==null&&j!==0){let Et=zt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,j)}z=-1};function Jp(D){let k=zt.get(D);return(k.__readFormat!==D.format||k.__readType!==D.type)&&(k.__readFormat=D.format,k.__readType=D.type,k.__formatReadable=Wt.textureFormatReadable(D.format),k.__typeReadable=Wt.textureTypeReadable(D.type)),k}this.readRenderTargetPixels=function(D,k,j,q,Z,It,Vt,Et=0){if(!(D&&D.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Lt=Lt[Vt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){dt.bindFramebuffer(V.FRAMEBUFFER,Lt);try{let Ht=D.textures[Et],ne=Ht.format,he=Ht.type;D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let kt=Jp(Ht);if(kt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=D.width-q&&j>=0&&j<=D.height-Z&&V.readPixels(k,j,q,Z,St.convert(ne),St.convert(he),It)}finally{let Ht=W!==null?zt.get(W).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(D,k,j,q,Z,It,Vt,Et=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=zt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Vt!==void 0&&(Lt=Lt[Vt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(k>=0&&k<=D.width-q&&j>=0&&j<=D.height-Z){dt.bindFramebuffer(V.FRAMEBUFFER,Lt);let Ht=D.textures[Et],ne=Ht.format,he=Ht.type;D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let kt=Jp(Ht);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ue),V.bufferData(V.PIXEL_PACK_BUFFER,It.byteLength,V.STREAM_READ),V.readPixels(k,j,q,Z,St.convert(ne),St.convert(he),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let We=W!==null?zt.get(W).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,We);let Ce=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Mg(V,Ce,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ue),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,It),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ue),V.deleteSync(Ce),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,k=null,j=0){let q=Math.pow(2,-j),Z=Math.floor(D.image.width*q),It=Math.floor(D.image.height*q),Vt=k!==null?k.x:0,Et=k!==null?k.y:0;qt.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Vt,Et,Z,It),dt.unbindTexture()},this.copyTextureToTexture=function(D,k,j=null,q=null,Z=0,It=0){let Vt,Et,Lt,Ht,ne,he,kt,ue,We,Ce=D.isCompressedTexture?D.mipmaps[It]:D.image;if(j!==null)Vt=j.max.x-j.min.x,Et=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,ne=j.min.y,he=j.isBox3?j.min.z:0;else{let ge=Math.pow(2,-Z);Vt=Math.floor(Ce.width*ge),Et=Math.floor(Ce.height*ge),D.isDataArrayTexture?Lt=Ce.depth:D.isData3DTexture?Lt=Math.floor(Ce.depth*ge):Lt=1,Ht=0,ne=0,he=0}q!==null?(kt=q.x,ue=q.y,We=q.z):(kt=0,ue=0,We=0);let Re=St.convert(k.format),hn=St.convert(k.type),Gt;k.isData3DTexture?(qt.setTexture3D(k,0),Gt=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qt.setTexture2DArray(k,0),Gt=V.TEXTURE_2D_ARRAY):(qt.setTexture2D(k,0),Gt=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let yn=dt.getParameter(V.UNPACK_ROW_LENGTH),xe=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),br=dt.getParameter(V.UNPACK_SKIP_PIXELS),un=dt.getParameter(V.UNPACK_SKIP_ROWS),vc=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Ce.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),dt.pixelStorei(V.UNPACK_SKIP_ROWS,ne),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,he);let Ki=D.isDataArrayTexture||D.isData3DTexture,wr=k.isDataArrayTexture||k.isData3DTexture;if(D.isDepthTexture){let ge=zt.get(D),an=zt.get(k),jn=zt.get(ge.__renderTarget),Ne=zt.get(an.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,jn.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let nn=0;nn<Lt;nn++)Ki&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,Z,he+nn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(k).__webglTexture,It,We+nn)),V.blitFramebuffer(Ht,ne,Ht+Vt,ne+Et,kt,ue,kt+Vt,ue+Et,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||D.isRenderTargetTexture||zt.has(D)){let ge=zt.get(D),an=zt.get(k);dt.bindFramebuffer(V.READ_FRAMEBUFFER,L),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let jn=0;jn<Lt;jn++)Ki?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ge.__webglTexture,Z,he+jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,Z),wr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,an.__webglTexture,It,We+jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,an.__webglTexture,It),Z!==0?V.blitFramebuffer(Ht,ne,Ht+Vt,ne+Et,kt,ue,kt+Vt,ue+Et,V.COLOR_BUFFER_BIT,V.NEAREST):wr?V.copyTexSubImage3D(Gt,It,kt,ue,We+jn,Ht,ne,Vt,Et):V.copyTexSubImage2D(Gt,It,kt,ue,Ht,ne,Vt,Et);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else wr?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(Gt,It,kt,ue,We,Vt,Et,Lt,Re,hn,Ce.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Gt,It,kt,ue,We,Vt,Et,Lt,Re,Ce.data):V.texSubImage3D(Gt,It,kt,ue,We,Vt,Et,Lt,Re,hn,Ce):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,It,kt,ue,Vt,Et,Re,hn,Ce.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,It,kt,ue,Ce.width,Ce.height,Re,Ce.data):V.texSubImage2D(V.TEXTURE_2D,It,kt,ue,Vt,Et,Re,hn,Ce);dt.pixelStorei(V.UNPACK_ROW_LENGTH,yn),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xe),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,br),dt.pixelStorei(V.UNPACK_SKIP_ROWS,un),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,vc),It===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Gt),dt.unbindTexture()},this.initRenderTarget=function(D){zt.get(D).__webglFramebuffer===void 0&&qt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?qt.setTextureCube(D,0):D.isData3DTexture?qt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?qt.setTexture2DArray(D,0):qt.setTexture2D(D,0),dt.unbindTexture()},this.resetState=function(){O=0,F=0,W=null,dt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var u0={type:"change"},pf={type:"start"},f0={type:"end"},Ah=new Be,d0=new ze,J1=Math.cos(70*Xd.DEG2RAD),Qe=new P,En=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ff=1e-6,Eh=class extends Ra{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hr.ROTATE,MIDDLE:hr.DOLLY,RIGHT:hr.PAN},this.touches={ONE:ur.ROTATE,TWO:ur.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Nn,this._lastTargetPosition=new P,this._quat=new Nn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new P,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new P,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=K1.bind(this),this._onPointerDown=$1.bind(this),this._onPointerUp=j1.bind(this),this._onContextMenu=sw.bind(this),this._onMouseWheel=ew.bind(this),this._onKeyDown=nw.bind(this),this._onTouchStart=iw.bind(this),this._onTouchMove=rw.bind(this),this._onMouseDown=Q1.bind(this),this._onMouseMove=tw.bind(this),this._interceptControlDown=ow.bind(this),this._interceptControlUp=aw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(u0),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),r<-Math.PI?r+=En:r>Math.PI&&(r-=En),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qe.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ah.origin.copy(this.object.position),Ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ah.direction))<J1?this.object.lookAt(this.target):(d0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ah.intersectPlane(d0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ff||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ff||this._lastTargetPosition.distanceToSquared(this.target)>ff?(this.dispatchEvent(u0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qe.copy(r).sub(this.target);let s=Qe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function K1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function j1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(f0),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Q1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case hr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case hr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case hr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(pf)}function tw(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ew(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(pf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(f0))}function nw(i){this.enabled!==!1&&this._handleKeyDown(i)}function iw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ur.ROTATE:if(this.enableRotate===!1){this.state=ye.NONE;break}this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case ur.PAN:if(this.enablePan===!1){this.state=ye.NONE;break}this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case ur.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case ur.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(pf)}function rw(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function sw(i){this.enabled!==!1&&i.preventDefault()}function ow(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rh=class extends Dr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Yn;t.deleteAttribute("uv");let e=new Ye({side:ke}),n=new Ye,r=new Aa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new $t(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new ea(t,n,6),a=new Fe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new $t(t,to(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new $t(t,to(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let d=new $t(t,to(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let f=new $t(t,to(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new $t(t,to(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new $t(t,to(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function to(i){return new Sa({color:0,emissive:16777215,emissiveIntensity:i})}var dp={};Kp(dp,{AVERAGE:()=>gf,BVH:()=>Gr,BVHHelper:()=>tp,BVHShaderGLSL:()=>uc,CENTER:()=>mf,CONTAINED:()=>Ch,ExtendedTriangle:()=>De,FloatVertexAttributeTexture:()=>cc,GeometryBVH:()=>ai,INTERSECTED:()=>ri,IntVertexAttributeTexture:()=>np,LineBVH:()=>Wf,LineLoopBVH:()=>eu,LineSegmentsBVH:()=>tu,MeshBVH:()=>ci,MeshBVHUniformStruct:()=>ip,NOT_INTERSECTED:()=>bn,ObjectBVH:()=>rc,OrientedBox:()=>Oe,PointsBVH:()=>qf,REVISION:()=>zh,SAH:()=>_f,SKIP_GENERATION:()=>bi,STOP_TRAVERSAL:()=>p0,SkinnedMeshBVH:()=>Kf,StaticGeometryGenerator:()=>ap,UIntVertexAttributeTexture:()=>ac,VertexAttributeTexture:()=>xo,acceleratedRaycast:()=>Vw,computeBatchedBoundsTree:()=>Ww,computeBoundsTree:()=>Gw,disposeBatchedBoundsTree:()=>Xw,disposeBoundsTree:()=>Hw,estimateMemoryInBytes:()=>E_,generateIndirectBuffer:()=>T0,getBVHExtremes:()=>A_,getJSONStructure:()=>C_,getTriangleHitPointInfo:()=>O0,shaderDistanceFunction:()=>eT,shaderIntersectFunction:()=>nT,shaderStructs:()=>tT,validateBounds:()=>R_});var mf=0,gf=1,_f=2,bn=0,ri=1,Ch=2,p0=3;var eo=Math.pow(2,-24),bi=Symbol("SKIP_GENERATION"),Ih={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[bi]:!1};function me(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Ha(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function xf(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],s=t[i+2*n+1],o=r-s,a=r+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Ph(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function de(i,t){return t[i+15]===65535}function _e(i,t){return t[i+6]}function Ae(i,t){return t[i+14]}function ve(i){return i+8}function Se(i,t){let e=t[i+6];return i+e*8}function mr(i,t){return t[i+7]}function Dh(i,t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,d=-1/0,f=1/0,p=1/0,g=1/0,_=-1/0,M=-1/0,x=-1/0,y=i.offset||0;for(let S=(t-y)*6,m=(t+e-y)*6;S<m;S+=6){let h=i[S+0],v=i[S+1],u=h-v,w=h+v;u<s&&(s=u),w>c&&(c=w),h<f&&(f=h),h>_&&(_=h);let b=i[S+2],A=i[S+3],T=b-A,E=b+A;T<o&&(o=T),E>l&&(l=E),b<p&&(p=b),b>M&&(M=b);let R=i[S+4],C=i[S+5],L=R-C,U=R+C;L<a&&(a=L),U>d&&(d=U),R<g&&(g=R),R>x&&(x=R)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=d,r[0]=f,r[1]=p,r[2]=g,r[3]=_,r[4]=M,r[5]=x}var Ti=8,Sf=8,vf=new Int32Array(Ti),wi=new Float32Array(Ti*6),no=new Float32Array(Ti*6),si=new Float32Array(6),Lh=new Float32Array(6),gr=new Int32Array(Sf),g0=new Float32Array(Sf*6);function lw(i,t,e,n){for(let r=0;r<3;r++){let s=t[i+2*r],o=t[i+2*r+1],a=s-o,c=s+o;a<e[n+r]&&(e[n+r]=a),c>e[n+r+3]&&(e[n+r+3]=c)}}function _0(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],r=i[t+5]-i[t+2];return 2*(e*n+n*r+r*e)}function x0(i,t,e,n,r,s){let o=-1,a=0;if(s===0)o=Ha(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=Ha(i),o!==-1&&(a=hw(e,n,r,o));else if(s===2){let c=Ph(i),l=1.25*r,d=e.offset||0,f=(n-d)*6,p=(n+r-d)*6;for(let g=0;g<3;g++){let _=t[g],y=(t[g+3]-_)/Ti;if(r<Sf){for(let S=0;S<r;S++){let m=f+S*6,h=e[m+2*g],v=S;for(;v>0&&e[gr[v-1]+2*g]>h;)gr[v]=gr[v-1],v--;gr[v]=m}for(let S=0;S<3;S++)si[S]=1/0,si[S+3]=-1/0,Lh[S]=1/0,Lh[S+3]=-1/0;for(let S=r-1;S>=0;S--)xf(gr[S],e,Lh),g0.set(Lh,S*6);for(let S=0;S<r-1;S++){xf(gr[S],e,si);let m=e[gr[S+1]+2*g];if(e[gr[S]+2*g]===m)continue;let h=S+1,v=r-h,u=Ph(si)/c,w=_0(g0,h*6)/c,b=1+1.25*(u*h+w*v);b<l&&(o=g,l=b,a=m)}}else{for(let h=0;h<Ti;h++){vf[h]=0;for(let v=0;v<3;v++)wi[h*6+v]=1/0,wi[h*6+v+3]=-1/0}for(let h=f;h<p;h+=6){let w=~~((e[h+2*g]-_)/y);w>=Ti&&(w=Ti-1),vf[w]++,lw(h,e,wi,w*6)}let S=(Ti-1)*6;for(let h=0;h<6;h++)no[S+h]=wi[S+h];for(let h=Ti-2;h>=0;h--){let v=h*6,u=v+6;for(let w=0;w<3;w++)no[v+w]=Math.min(wi[v+w],no[u+w]),no[v+w+3]=Math.max(wi[v+w+3],no[u+w+3])}let m=0;for(let h=0;h<Ti-1;h++){let v=h*6,u=vf[h];if(u!==0)for(let E=0;E<3;E++)m===0?(si[E]=wi[v+E],si[E+3]=wi[v+E+3]):(si[E]=Math.min(si[E],wi[v+E]),si[E+3]=Math.max(si[E+3],wi[v+E+3]));m+=u;let w=0,b=0;m!==0&&(w=Ph(si)/c);let A=r-m;A!==0&&(b=_0(no,v+6)/c);let T=1+1.25*(w*m+b*A);T<l&&(o=g,l=T,a=_+y+h*y)}}}}else typeof s=="function"?{axis:o,pos:a}=s(i,t,e,n,r,e.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function hw(i,t,e,n){let r=0,s=i.offset;for(let o=t,a=t+e;o<a;o++)r+=i[(o-s)*6+n*2];return r/e}function y0(i,t,e,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2,d=e.offset||0;for(;;){for(;o<=a&&e[(o-d)*6+l]<c;)o++;for(;o<=a&&e[(a-d)*6+l]>=c;)a--;if(o<a){for(let f=0;f<t;f++){let p=i[o*t+f];i[o*t+f]=i[a*t+f],i[a*t+f]=p}for(let f=0;f<6;f++){let p=o-d,g=a-d,_=e[p*6+f];e[p*6+f]=e[g*6+f],e[g*6+f]=_}o++,a--}else return o}}var uw=Math.pow(2,32),io=new Float32Array(6),Nh=new Float32Array(6);function dw(i,t,e,n,r,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:d,onProgress:f,useSharedArrayBuffer:p=!1}=r,g=i.primitiveBuffer,_=i.primitiveBufferStride,M=p?SharedArrayBuffer:ArrayBuffer,x=new M(32*Math.max(1,2*Math.ceil(n)-1)),y=new Float32Array(x),S=new Uint32Array(x),m=new Uint16Array(x),h=0,v=!1;return Dh(t,e,n,io,Nh),b(e,n,0),x.slice(0,h*32);function u(A){f&&f((A-s.offset)/s.count)}function w(A,T,E){let R=A*2;S[A+6]=T,m[R+14]=E,m[R+15]=65535,u(T+E)}function b(A,T,E){let R=h++,C=R*8;y.set(io,C),!v&&E>=o&&(v=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let L=T>l;if(T<=c&&!L||E>=o){w(C,A,T);return}let U=x0(io,Nh,t,A,T,d),O=U.axis===-1?-1:y0(g,_,t,A,T,U);if(U.axis===-1||O===A||O===A+T){if(!L){w(C,A,T);return}U.axis=Math.max(0,Ha(io)),O=A+Math.max(1,Math.floor(T/2))}S[C+7]=U.axis;let F=O-A;Dh(t,A,F,io,Nh),b(A,F,E+1);let W=h-R;if(W>uw)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");S[C+6]=W;let z=T-F;Dh(t,O,z,io,Nh),b(O,z,E+1)}}function v0(i,t){let e=i.getRootRanges(t.range),n=e[0],r=e[e.length-1],s={offset:n.offset,count:r.offset+r.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,i.computePrimitiveBounds(s.offset,s.count,o),i._roots=e.map(a=>dw(i,o,a.offset,a.count,t,s))}var Zn=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Mf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},le=new Mf;var _r,so,ro=[],Uh=new Zn(()=>new ie);function S0(i,t,e,n,r,s){_r=Uh.getPrimitive(),so=Uh.getPrimitive(),ro.push(_r,so),le.setBuffer(i._roots[t]);let o=bf(0,i.geometry,e,n,r,s);le.clearBuffer(),Uh.releasePrimitive(_r),Uh.releasePrimitive(so),ro.pop(),ro.pop();let a=ro.length;return a>0&&(so=ro[a-1],_r=ro[a-2]),o}function bf(i,t,e,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=le,d=i*2;if(de(d,c)){let p=_e(i,l),g=Ae(d,c);return me(i,a,_r),n(p,g,!1,o,s+i/8,_r)}else{let T=function(R){let{uint16Array:C,uint32Array:L}=le,U=R*2;for(;!de(U,C);)R=ve(R),U=R*2;return _e(R,L)},E=function(R){let{uint16Array:C,uint32Array:L}=le,U=R*2;for(;!de(U,C);)R=Se(R,L),U=R*2;return _e(R,L)+Ae(U,C)},p=ve(i),g=Se(i,l),_=p,M=g,x,y,S,m;if(r&&(S=_r,m=so,me(_,a,S),me(M,a,m),x=r(S),y=r(m),y<x)){_=g,M=p;let R=x;x=y,y=R,S=m}S||(S=_r,me(_,a,S));let h=de(_*2,c),v=e(S,h,x,o+1,s+_/8),u;if(v===2){let R=T(_),L=E(_)-R;u=n(R,L,!0,o+1,s+_/8,S)}else u=v&&bf(_,t,e,n,r,s,o+1);if(u)return!0;m=so,me(M,a,m);let w=de(M*2,c),b=e(m,w,y,o+1,s+M/8),A;if(b===2){let R=T(M),L=E(M)-R;A=n(R,L,!0,o+1,s+M/8,m)}else A=b&&bf(M,t,e,n,r,s,o+1);return!!A}}var Wa=new le.constructor,Oh=new le.constructor,xr=new Zn(()=>new ie),oo=new ie,ao=new ie,wf=new ie,Tf=new ie,Af=!1;function M0(i,t,e,n){if(Af)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Af=!0;let r=i._roots,s=t._roots,o,a=0,c=0,l=new Nt().copy(e).invert();for(let d=0,f=r.length;d<f;d++){Wa.setBuffer(r[d]),c=0;let p=xr.getPrimitive();me(0,Wa.float32Array,p),p.applyMatrix4(l);for(let g=0,_=s.length;g<_&&(Oh.setBuffer(s[g]),o=oi(0,0,e,l,n,a,c,0,0,p),Oh.clearBuffer(),c+=s[g].byteLength/32,!o);g++);if(xr.releasePrimitive(p),Wa.clearBuffer(),a+=r[d].byteLength/32,o)break}return Af=!1,o}function oi(i,t,e,n,r,s=0,o=0,a=0,c=0,l=null,d=!1){let f,p;d?(f=Oh,p=Wa):(f=Wa,p=Oh);let g=f.float32Array,_=f.uint32Array,M=f.uint16Array,x=p.float32Array,y=p.uint32Array,S=p.uint16Array,m=i*2,h=t*2,v=de(m,M),u=de(h,S),w=!1;if(u&&v)d?w=r(_e(t,y),Ae(t*2,S),_e(i,_),Ae(i*2,M),c,o+t/8,a,s+i/8):w=r(_e(i,_),Ae(i*2,M),_e(t,y),Ae(t*2,S),a,s+i/8,c,o+t/8);else if(u){let b=xr.getPrimitive();me(t,x,b),b.applyMatrix4(e);let A=ve(i),T=Se(i,_);me(A,g,oo),me(T,g,ao);let E=b.intersectsBox(oo),R=b.intersectsBox(ao);w=E&&oi(t,A,n,e,r,o,s,c,a+1,b,!d)||R&&oi(t,T,n,e,r,o,s,c,a+1,b,!d),xr.releasePrimitive(b)}else{let b=ve(t),A=Se(t,y);me(b,x,wf),me(A,x,Tf);let T=l.intersectsBox(wf),E=l.intersectsBox(Tf);if(T&&E)w=oi(i,b,e,n,r,s,o,a,c+1,l,d)||oi(i,A,e,n,r,s,o,a,c+1,l,d);else if(T)if(v)w=oi(i,b,e,n,r,s,o,a,c+1,l,d);else{let R=xr.getPrimitive();R.copy(wf).applyMatrix4(e);let C=ve(i),L=Se(i,_);me(C,g,oo),me(L,g,ao);let U=R.intersectsBox(oo),O=R.intersectsBox(ao);w=U&&oi(b,C,n,e,r,o,s,c,a+1,R,!d)||O&&oi(b,L,n,e,r,o,s,c,a+1,R,!d),xr.releasePrimitive(R)}else if(E)if(v)w=oi(i,A,e,n,r,s,o,a,c+1,l,d);else{let R=xr.getPrimitive();R.copy(Tf).applyMatrix4(e);let C=ve(i),L=Se(i,_);me(C,g,oo),me(L,g,ao);let U=R.intersectsBox(oo),O=R.intersectsBox(ao);w=U&&oi(A,C,n,e,r,o,s,c,a+1,R,!d)||O&&oi(A,L,n,e,r,o,s,c,a+1,R,!d),xr.releasePrimitive(R)}}return w}var Bh=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=s._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!de(o,e);)s=ve(s),o=s*2;return _e(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!de(o,e);)s=Se(s,t),o=s*2;return _e(s,t)+Ae(o,e)};let r=(s,o,a)=>{let c=o*2,l=de(c,e);if(!s(a,l,o)&&!l){let f=ve(o),p=Se(o,t);r(s,f,a+1),r(s,p,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{r(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,d=t[c+6],f=e[l+14];return s(o,a,new Float32Array(i,c*4,6),d,f)}else{let l=mr(c,t);return s(o,a,new Float32Array(i,c*4,6),l)}})}}};var zh="0.10.1";var b0=new ie,co=new Float32Array(6);typeof window!="undefined"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=zh);var Gr=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Ih,...t},v0(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,d=-1/0;for(let f=t,p=t+e;f<p;f++){this.writePrimitiveBounds(f,co,0);let[g,_,M,x,y,S]=co;g<s&&(s=g),x>c&&(c=x),_<o&&(o=_),y>l&&(l=y),M<a&&(a=M),S>d&&(d=S)}return n[r+0]=s,n[r+1]=o,n[r+2]=a,n[r+3]=c,n[r+4]=l,n[r+5]=d,n}computePrimitiveBounds(t,e,n){let r=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,co,0);let[a,c,l,d,f,p]=co,g=(a+d)/2,_=(c+f)/2,M=(l+p)/2,x=(d-a)/2,y=(f-c)/2,S=(p-l)/2,m=(s-r)*6;n[m+0]=g,n[m+1]=x+(Math.abs(g)+x)*eo,n[m+2]=_,n[m+3]=y+(Math.abs(_)+y)*eo,n[m+4]=M,n[m+5]=S+(Math.abs(M)+S)*eo}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,r=e.length;n<r;n++)e[n]+=t}else{let n=this._roots;for(let r=0;r<n.length;r++){let s=n[r],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let d=8*l,f=2*d;de(f,a)&&(o[d+6]+=t)}}}}traverse(t,e=0){Bh.setBVH(this,e),Bh.traverse(t),Bh.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let r=t[e],s=new Uint32Array(r),o=new Uint16Array(r),a=new Float32Array(r),c=r.byteLength/32;for(let l=c-1;l>=0;l--){let d=l*8,f=d*2;if(de(f,o)){let g=_e(d,s),_=Ae(f,o);this.writePrimitiveRangeBounds(g,_,co,0),a.set(co,d)}else{let g=ve(d),_=Se(d,s);for(let M=0;M<3;M++){let x=a[g+M],y=a[g+M+3],S=a[_+M],m=a[_+M+3];a[d+M]=x<S?x:S,a[d+M+3]=y>m?y:m}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{me(0,new Float32Array(n),b0),t.union(b0)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(r&&s){let f=r;r=(p,g,_,M,x)=>f(p,g,_,M,x)?!0:a(p,g,this,s,_,M,o)}else r||(s?r=(f,p,g,_)=>a(f,p,this,s,g,_,o):r=(f,p,g)=>g);let c=!1,l=0,d=this._roots;for(let f=0,p=d.length;f<p;f++){let g=d[f];if(c=S0(this,f,n,r,e,l),c)break;l+=g.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:r}=n;return M0(this,t,e,r)}};function Vh(){return typeof SharedArrayBuffer!="undefined"}function Xa(i){return i.index?i.index.count:i.attributes.position.count}function yr(i){return Xa(i)/3}function Ef(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function w0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Ef(e,n);i.setIndex(new be(r,1));for(let s=0;s<e;s++)r[s]=s}}function Rf(i,t,e){let n=Xa(i)/e,r=t||i.drawRange,s=r.start/e,o=(r.start+r.count)/e,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function fw(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Cf(i,t,e){let n=Rf(i,t,e),r=fw(i,e);if(!r.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=Xa(i)/e,l=[];for(let p of r){let{offset:g,count:_}=p,M=g,x=isFinite(_)?_:c-g,y=g+x;M<a&&y>o&&(l.push({pos:Math.max(o,M),isStart:!0}),l.push({pos:Math.min(a,y),isStart:!1}))}l.sort((p,g)=>p.pos!==g.pos?p.pos-g.pos:p.type==="end"?-1:1);let d=0,f=null;for(let p of l){let g=p.pos;d!==0&&g!==f&&s.push({offset:f,count:g-f}),d+=p.isStart?1:-1,f=g}return s}function T0(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,r=i.reduce((l,d)=>l+d.count,0),s=n?4:2,o=t?new SharedArrayBuffer(r*s):new ArrayBuffer(r*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<i.length;l++){let{offset:d,count:f}=i[l];for(let p=0;p<f;p++)a[c+p]=d+p;c+=f}return a}var ai=class extends Gr{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Vh())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Ih,...e},e[bi]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let r=Cf(e,t.range,n),s=T0(r,t.useSharedArrayBuffer);this._indirectBuffer=s}else w0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ie))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Cf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var kn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};kn.prototype.setFromBox=(function(){let i=new P;return function(e,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let d=0;d<=1;d++){i.x=r.x*c+s.x*(1-c),i.y=r.y*l+s.y*(1-l),i.z=r.z*d+s.z*(1-d);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var pw=(function(){let i=new P,t=new P,e=new P;return function(r,s,o){let a=r.start,c=i,l=s.start,d=t;e.subVectors(a,l),i.subVectors(r.end,r.start),t.subVectors(s.end,s.start);let f=e.dot(d),p=d.dot(c),g=d.dot(d),_=e.dot(c),x=c.dot(c)*g-p*p,y,S;x!==0?y=(f*p-_*g)/x:y=0,S=(f+y*p)/g,o.x=y,o.y=S}})(),qa=(function(){let i=new nt,t=new P,e=new P;return function(r,s,o,a){pw(r,s,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let d;c<0?d=r.start:d=r.end;let f;l<0?f=s.start:f=s.end;let p=t,g=e;if(r.closestPointToPoint(f,!0,t),s.closestPointToPoint(d,!0,e),p.distanceToSquared(f)<=g.distanceToSquared(d)){o.copy(p),a.copy(f);return}else{o.copy(d),a.copy(g);return}}}})(),A0=(function(){let i=new P,t=new P,e=new ze,n=new Te;return function(s,o){let{radius:a,center:c}=s,{a:l,b:d,c:f}=o;if(n.start=l,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=d,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let M=o.getPlane(e);if(Math.abs(M.distanceToPoint(c))<=a){let y=M.projectPoint(c,t);if(o.containsPoint(y))return!0}return!1}})();var mw=["x","y","z"],Hi=1e-15,E0=Hi*Hi;function Jn(i){return Math.abs(i)<Hi}var De=class extends ae{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new kn),this.points=[this.a,this.b,this.c],this.plane=new ze,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Te,this.needsUpdate=!0}intersectsSphere(t){return A0(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],d=o[1];l.subVectors(t,e),d.setFromPoints(l,r);let f=s[2],p=o[2];f.subVectors(e,n),p.setFromPoints(f,r);let g=s[3],_=o[3];g.subVectors(n,t),_.setFromPoints(g,r);let M=l.length(),x=f.length(),y=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,M<Hi?x<Hi||y<Hi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):x<Hi?y<Hi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):y<Hi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};De.prototype.closestPointToSegment=(function(){let i=new P,t=new P,e=new Te;return function(r,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=r,l=this.points,d,f=1/0,p=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(c);if(p*g<0&&this.plane.intersectLine(r,i)!==null&&this.containsPoint(i))return s&&s.copy(i),o&&o.copy(i),0;for(let _=0;_<3;_++){let M=(_+1)%3;e.start.copy(l[_]),e.end.copy(l[M]),qa(e,r,i,t),d=i.distanceToSquared(t),d<f&&(f=d,s&&s.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),d=a.distanceToSquared(i),d<f&&(f=d,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),d=c.distanceToSquared(i),d<f&&(f=d,s&&s.copy(i),o&&o.copy(c)),Math.sqrt(f)}})();De.prototype.intersectsTriangle=(function(){let i=new De,t=new kn,e=new kn,n=new P,r=new P,s=new P,o=new P,a=new Te,c=new Te,l=new P,d=new nt,f=new nt;function p(m,h,v,u){let w=n;!m.isDegenerateIntoPoint&&!m.isDegenerateIntoSegment?w.copy(m.plane.normal):w.copy(h.plane.normal);let b=m.satBounds,A=m.satAxes;for(let R=1;R<4;R++){let C=b[R],L=A[R];if(t.setFromPoints(L,h.points),C.isSeparated(t)||(o.copy(w).cross(L),t.setFromPoints(o,m.points),e.setFromPoints(o,h.points),t.isSeparated(e)))return!1}let T=h.satBounds,E=h.satAxes;for(let R=1;R<4;R++){let C=T[R],L=E[R];if(t.setFromPoints(L,m.points),C.isSeparated(t)||(o.crossVectors(w,L),t.setFromPoints(o,m.points),e.setFromPoints(o,h.points),t.isSeparated(e)))return!1}return v&&(u||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function g(m,h,v,u,w,b,A,T,E,R,C){let L=A/(A-T);R.x=u+(w-u)*L,C.start.subVectors(h,m).multiplyScalar(L).add(m),L=A/(A-E),R.y=u+(b-u)*L,C.end.subVectors(v,m).multiplyScalar(L).add(m)}function _(m,h,v,u,w,b,A,T,E,R,C){if(w>0)g(m.c,m.a,m.b,u,h,v,E,A,T,R,C);else if(b>0)g(m.b,m.a,m.c,v,h,u,T,A,E,R,C);else if(T*E>0||A!=0)g(m.a,m.b,m.c,h,v,u,A,T,E,R,C);else if(T!=0)g(m.b,m.a,m.c,v,h,u,T,A,E,R,C);else if(E!=0)g(m.c,m.a,m.b,u,h,v,E,A,T,R,C);else return!0;return!1}function M(m,h,v,u){let w=h.degenerateSegment,b=m.plane.distanceToPoint(w.start),A=m.plane.distanceToPoint(w.end);return Jn(b)?Jn(A)?p(m,h,v,u):(v&&(v.start.copy(w.start),v.end.copy(w.start)),m.containsPoint(w.start)):Jn(A)?(v&&(v.start.copy(w.end),v.end.copy(w.end)),m.containsPoint(w.end)):m.plane.intersectLine(w,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),m.containsPoint(n)):!1}function x(m,h,v){let u=h.a;return Jn(m.plane.distanceToPoint(u))&&m.containsPoint(u)?(v&&(v.start.copy(u),v.end.copy(u)),!0):!1}function y(m,h,v){let u=m.degenerateSegment,w=h.a;return u.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<E0?(v&&(v.start.copy(w),v.end.copy(w)),!0):!1}function S(m,h,v,u){if(m.isDegenerateIntoSegment)if(h.isDegenerateIntoSegment){let w=m.degenerateSegment,b=h.degenerateSegment,A=r,T=s;w.delta(A),b.delta(T);let E=n.subVectors(b.start,w.start),R=A.x*T.y-A.y*T.x;if(Jn(R))return!1;let C=(E.x*T.y-E.y*T.x)/R,L=-(A.x*E.y-A.y*E.x)/R;if(C<0||C>1||L<0||L>1)return!1;let U=w.start.z+A.z*C,O=b.start.z+T.z*L;return Jn(U-O)?(v&&(v.start.copy(w.start).addScaledVector(A,C),v.end.copy(w.start).addScaledVector(A,C)),!0):!1}else return h.isDegenerateIntoPoint?y(m,h,v):M(h,m,v,u);else{if(m.isDegenerateIntoPoint)return h.isDegenerateIntoPoint?h.a.distanceToSquared(m.a)<E0?(v&&(v.start.copy(m.a),v.end.copy(m.a)),!0):!1:h.isDegenerateIntoSegment?y(h,m,v):x(h,m,v);if(h.isDegenerateIntoPoint)return x(m,h,v);if(h.isDegenerateIntoSegment)return M(m,h,v,u)}}return function(h,v=null,u=!1){this.needsUpdate&&this.update(),h.isExtendedTriangle?h.needsUpdate&&h.update():(i.copy(h),i.update(),h=i);let w=S(this,h,v,u);if(w!==void 0)return w;let b=this.plane,A=h.plane,T=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),R=A.distanceToPoint(this.c);Jn(T)&&(T=0),Jn(E)&&(E=0),Jn(R)&&(R=0);let C=T*E,L=T*R;if(C>0&&L>0)return!1;let U=b.distanceToPoint(h.a),O=b.distanceToPoint(h.b),F=b.distanceToPoint(h.c);Jn(U)&&(U=0),Jn(O)&&(O=0),Jn(F)&&(F=0);let W=U*O,z=U*F;if(W>0&&z>0)return!1;r.copy(b.normal),s.copy(A.normal);let J=r.cross(s),X=0,at=Math.abs(J.x),mt=Math.abs(J.y);mt>at&&(at=mt,X=1),Math.abs(J.z)>at&&(X=2);let tt=mw[X],gt=this.a[tt],_t=this.b[tt],ct=this.c[tt],pt=h.a[tt],$=h.b[tt],ut=h.c[tt];if(_(this,gt,_t,ct,C,L,T,E,R,d,a))return p(this,h,v,u);if(_(h,pt,$,ut,W,z,U,O,F,f,c))return p(this,h,v,u);if(d.y<d.x){let Rt=d.y;d.y=d.x,d.x=Rt,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){let Rt=f.y;f.y=f.x,f.x=Rt,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return d.y<f.x||f.y<d.x?!1:(v&&(f.x>d.x?v.start.copy(c.start):v.start.copy(a.start),f.y<d.y?v.end.copy(c.end):v.end.copy(a.end)),!0)}})();De.prototype.distanceToPoint=(function(){let i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();De.prototype.distanceToTriangle=(function(){let i=new P,t=new P,e=["a","b","c"],n=new Te,r=new Te;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let d=1/0;for(let f=0;f<3;f++){let p,g=e[f],_=o[g];this.closestPointToPoint(_,i),p=_.distanceToSquared(i),p<d&&(d=p,a&&a.copy(i),c&&c.copy(_));let M=this[g];o.closestPointToPoint(M,i),p=M.distanceToSquared(i),p<d&&(d=p,a&&a.copy(M),c&&c.copy(i))}for(let f=0;f<3;f++){let p=e[f],g=e[(f+1)%3];n.set(this[p],this[g]);for(let _=0;_<3;_++){let M=e[_],x=e[(_+1)%3];r.set(o[M],o[x]),qa(n,r,i,t);let y=i.distanceToSquared(t);y<d&&(d=y,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(d)}})();var Oe=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new Nt,this.invMatrix=new Nt,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new kn),this.alignedSatBounds=new Array(3).fill().map(()=>new kn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Oe.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let l=0;l<=1;l++)for(let d=0;d<=1;d++)for(let f=0;f<=1;f++){let p=1*l|2*d|4*f,g=r[p];g.x=l?n.x:e.x,g.y=d?n.y:e.y,g.z=f?n.z:e.z,g.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let d=o[l],f=s[l],p=1<<l,g=r[p];d.subVectors(a,g),f.setFromPoints(d,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Oe.prototype.intersectsBox=(function(){let i=new kn;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],d=s[c];if(i.setFromBox(l,e),d.isSeparated(i))return!1}return!0}})();Oe.prototype.intersectsTriangle=(function(){let i=new De,t=new Array(3),e=new kn,n=new kn,r=new P;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let p=0;p<3;p++){let g=a[p],_=c[p];if(e.setFromPoints(_,t),g.isSeparated(e))return!1}let l=o.satBounds,d=o.satAxes,f=this.points;for(let p=0;p<3;p++){let g=l[p],_=d[p];if(e.setFromPoints(_,f),g.isSeparated(e))return!1}for(let p=0;p<3;p++){let g=c[p];for(let _=0;_<4;_++){let M=d[_];if(r.crossVectors(g,M),e.setFromPoints(r,t),n.setFromPoints(r,f),e.isSeparated(n))return!1}}return!0}})();Oe.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Oe.prototype.distanceToPoint=(function(){let i=new P;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Oe.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Te),e=new Array(12).fill().map(()=>new Te),n=new P,r=new P;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.clampPoint(n,r),c&&c.copy(n),l&&l.copy(r)),0;let d=a*a,f=o.min,p=o.max,g=this.points,_=1/0;for(let x=0;x<8;x++){let y=g[x];r.copy(y).clamp(f,p);let S=y.distanceToSquared(r);if(S<_&&(_=S,c&&c.copy(y),l&&l.copy(r),S<d))return Math.sqrt(S)}let M=0;for(let x=0;x<3;x++)for(let y=0;y<=1;y++)for(let S=0;S<=1;S++){let m=(x+1)%3,h=(x+2)%3,v=y<<m|S<<h,u=1<<x|y<<m|S<<h,w=g[v],b=g[u];t[M].set(w,b);let T=i[x],E=i[m],R=i[h],C=e[M],L=C.start,U=C.end;L[T]=f[T],L[E]=y?f[E]:p[E],L[R]=S?f[R]:p[R],U[T]=p[T],U[E]=y?f[E]:p[E],U[R]=S?f[R]:p[R],M++}for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)for(let S=0;S<=1;S++){r.x=x?p.x:f.x,r.y=y?p.y:f.y,r.z=S?p.z:f.z,this.closestPointToPoint(r,n);let m=r.distanceToSquared(n);if(m<_&&(_=m,c&&c.copy(n),l&&l.copy(r),m<d))return Math.sqrt(m)}for(let x=0;x<12;x++){let y=t[x];for(let S=0;S<12;S++){let m=e[S];qa(y,m,n,r);let h=n.distanceToSquared(r);if(h<_&&(_=h,c&&c.copy(n),l&&l.copy(r),h<d))return Math.sqrt(h)}}return Math.sqrt(_)}})();var If=class extends Zn{constructor(){super(()=>new De)}},Tn=new If;var Ya=new P,Pf=new P;function R0(i,t,e={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:d=>(Ya.copy(t).clamp(d.min,d.max),Ya.distanceToSquared(t)),intersectsBounds:(d,f,p)=>p<a&&p<o,intersectsTriangle:(d,f)=>{d.closestPointToPoint(t,Ya);let p=t.distanceToSquared(Ya);return p<a&&(Pf.copy(Ya),a=p,c=f),p<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Pf):e.point=Pf.clone(),e.distance=l,e.faceIndex=c,e}var kh=parseInt("187")>=169,gw=parseInt("187")<=161,Hr=new P,Wr=new P,Xr=new P,Gh=new nt,Hh=new nt,Wh=new nt,C0=new P,I0=new P,P0=new P,Za=new P;function _w(i,t,e,n,r,s,o,a){let c;if(s===ke?c=i.intersectTriangle(n,e,t,!0,r):c=i.intersectTriangle(t,e,n,s!==Je,r),c===null)return null;let l=i.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function D0(i,t,e,n,r,s,o,a,c,l,d){Hr.fromBufferAttribute(t,s),Wr.fromBufferAttribute(t,o),Xr.fromBufferAttribute(t,a);let f=_w(i,Hr,Wr,Xr,Za,c,l,d);if(f){if(n){Gh.fromBufferAttribute(n,s),Hh.fromBufferAttribute(n,o),Wh.fromBufferAttribute(n,a),f.uv=new nt;let g=ae.getInterpolation(Za,Hr,Wr,Xr,Gh,Hh,Wh,f.uv);kh||(f.uv=g)}if(r){Gh.fromBufferAttribute(r,s),Hh.fromBufferAttribute(r,o),Wh.fromBufferAttribute(r,a),f.uv1=new nt;let g=ae.getInterpolation(Za,Hr,Wr,Xr,Gh,Hh,Wh,f.uv1);kh||(f.uv1=g),gw&&(f.uv2=f.uv1)}if(e){C0.fromBufferAttribute(e,s),I0.fromBufferAttribute(e,o),P0.fromBufferAttribute(e,a),f.normal=new P;let g=ae.getInterpolation(Za,Hr,Wr,Xr,C0,I0,P0,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),kh||(f.normal=g)}let p={a:s,b:o,c:a,normal:new P,materialIndex:0};if(ae.getNormal(Hr,Wr,Xr,p.normal),f.face=p,f.faceIndex=s,kh){let g=new P;ae.getBarycoord(Za,Hr,Wr,Xr,g),f.barycoord=g}}return f}function L0(i){return i&&i.isMaterial?i.side:i}function lo(i,t,e,n,r,s,o){let a=n*3,c=a+0,l=a+1,d=a+2,{index:f,groups:p}=i;i.index&&(c=f.getX(c),l=f.getX(l),d=f.getX(d));let{position:g,normal:_,uv:M,uv1:x}=i.attributes;if(Array.isArray(t)){let y=n*3;for(let S=0,m=p.length;S<m;S++){let{start:h,count:v,materialIndex:u}=p[S];if(y>=h&&y<h+v){let w=L0(t[u]),b=D0(e,g,_,M,x,c,l,d,w,s,o);if(b)if(b.faceIndex=n,b.face.materialIndex=u,r)r.push(b);else return b}}}else{let y=L0(t),S=D0(e,g,_,M,x,c,l,d,y,s,o);if(S)if(S.faceIndex=n,S.face.materialIndex=0,r)r.push(S);else return S}return null}function Le(i,t,e,n){let r=i.a,s=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}var Ja=new P,$a=new P,Ka=new P,N0=new nt,U0=new nt,F0=new nt;function O0(i,t,e,n){let r=t.getIndex().array,s=t.getAttribute("position"),o=t.getAttribute("uv"),a=r[e*3],c=r[e*3+1],l=r[e*3+2];Ja.fromBufferAttribute(s,a),$a.fromBufferAttribute(s,c),Ka.fromBufferAttribute(s,l);let d=0,f=t.groups,p=e*3;for(let M=0,x=f.length;M<x;M++){let y=f[M],{start:S,count:m}=y;if(p>=S&&p<S+m){d=y.materialIndex;break}}let g=n&&n.barycoord?n.barycoord:new P;ae.getBarycoord(i,Ja,$a,Ka,g);let _=null;return o&&(N0.fromBufferAttribute(o,a),U0.fromBufferAttribute(o,c),F0.fromBufferAttribute(o,l),n&&n.uv?_=n.uv:_=new nt,ae.getInterpolation(i,Ja,$a,Ka,N0,U0,F0,_)),n?(n.face||(n.face={}),n.face.a=a,n.face.b=c,n.face.c=l,n.face.materialIndex=d,n.face.normal||(n.face.normal=new P),ae.getNormal(Ja,$a,Ka,n.face.normal),_&&(n.uv=_),n.barycoord=g,n):{face:{a,b:c,c:l,materialIndex:d,normal:ae.getNormal(Ja,$a,Ka,new P)},uv:_,barycoord:g}}function B0(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let d=n,f=n+r;d<f;d++)lo(c,t,e,d,s,o,a)}function z0(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,d=null;for(let f=n,p=n+r;f<p;f++){let g;g=lo(a,t,e,f,null,s,o),g&&g.distance<l&&(d=g,l=g.distance)}return d}function V0(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let d=i,f=t+i;d<f;d++){let p;if(p=d,Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function k0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,d=i._roots;for(let p=0,g=d.length;p<g;p++)s=d[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),f(0,l),l+=s.byteLength;function f(p,g,_=!1){let M=p*2;if(de(M,a)){let x=_e(p,o),y=Ae(M,a),S=1/0,m=1/0,h=1/0,v=-1/0,u=-1/0,w=-1/0;for(let b=3*x,A=3*(x+y);b<A;b++){let T=n[b],E=r.getX(T),R=r.getY(T),C=r.getZ(T);E<S&&(S=E),E>v&&(v=E),R<m&&(m=R),R>u&&(u=R),C<h&&(h=C),C>w&&(w=C)}return c[p+0]!==S||c[p+1]!==m||c[p+2]!==h||c[p+3]!==v||c[p+4]!==u||c[p+5]!==w?(c[p+0]=S,c[p+1]=m,c[p+2]=h,c[p+3]=v,c[p+4]=u,c[p+5]=w,!0):!1}else{let x=ve(p),y=Se(p,o),S=_,m=!1,h=!1;if(t){if(!S){let T=x/8+g/32,E=y/8+g/32;m=t.has(T),h=t.has(E),S=!m&&!h}}else m=!0,h=!0;let v=S||m,u=S||h,w=!1;v&&(w=f(x,g,S));let b=!1;u&&(b=f(y,g,S));let A=w||b;if(A)for(let T=0;T<3;T++){let E=x+T,R=y+T,C=c[E],L=c[E+3],U=c[R],O=c[R+3];c[p+T]=C<U?C:U,c[p+T+3]=L>O?L:O}return A}}}function xn(i,t,e,n,r){let s,o,a,c,l,d,f=1/e.direction.x,p=1/e.direction.y,g=1/e.direction.z,_=e.origin.x,M=e.origin.y,x=e.origin.z,y=t[i],S=t[i+3],m=t[i+1],h=t[i+3+1],v=t[i+2],u=t[i+3+2];return f>=0?(s=(y-_)*f,o=(S-_)*f):(s=(S-_)*f,o=(y-_)*f),p>=0?(a=(m-M)*p,c=(h-M)*p):(a=(h-M)*p,c=(m-M)*p),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),g>=0?(l=(v-x)*g,d=(u-x)*g):(l=(u-x)*g,d=(v-x)*g),s>d||l>o)?!1:((l>s||s!==s)&&(s=l),(d<o||o!==o)&&(o=d),s<=r&&o>=n)}function G0(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let d=n,f=n+r;d<f;d++){let p=l?l[d]:d;lo(c,t,e,p,s,o,a)}}function H0(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,d=null;for(let f=n,p=n+r;f<p;f++){let g;g=lo(a,t,e,c?c[f]:f,null,s,o),g&&g.distance<l&&(d=g,l=g.distance)}return d}function W0(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let d=i,f=t+i;d<f;d++){let p;if(p=e.resolveTriangleIndex(d),Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function X0(i,t,e,n,r,s,o){le.setBuffer(i._roots[t]),xn(0,le.float32Array,n,s,o)&&Df(0,i,e,n,r,s,o),le.clearBuffer()}function Df(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=le,d=i*2;if(de(d,c)){let p=_e(i,l),g=Ae(d,c);B0(t,e,n,p,g,r,s,o)}else{let p=ve(i);xn(p,a,n,s,o)&&Df(p,t,e,n,r,s,o);let g=Se(i,l);xn(g,a,n,s,o)&&Df(g,t,e,n,r,s,o)}}var xw=["x","y","z"];function q0(i,t,e,n,r,s){le.setBuffer(i._roots[t]);let o=null;return xn(0,le.float32Array,n,r,s)&&(o=Lf(0,i,e,n,r,s)),le.clearBuffer(),o}function Lf(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=le,l=i*2;if(de(l,a)){let f=_e(i,c),p=Ae(l,a);return z0(t,e,n,f,p,r,s)}else{let f=mr(i,c),p=xw[f],_=n.direction[p]>=0,M,x;_?(M=ve(i),x=Se(i,c)):(M=Se(i,c),x=ve(i));let S=xn(M,o,n,r,s)?Lf(M,t,e,n,r,s):null;if(S){let v=S.point[p];if(_?v<=o[x+f]:v>=o[x+f+3])return S}let h=xn(x,o,n,r,s)?Lf(x,t,e,n,r,s):null;return S&&h?S.distance<=h.distance?S:h:S||h||null}}var Xh=new ie,ho=new De,uo=new De,ja=new Nt,Y0=new Oe,qh=new Oe;function Z0(i,t,e,n){le.setBuffer(i._roots[t]);let r=Nf(0,i,e,n);return le.clearBuffer(),r}function Nf(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=le,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),Y0.set(e.boundingBox.min,e.boundingBox.max,n),r=Y0),de(c,o)){let d=t.geometry,f=d.index,p=d.attributes.position,g=e.index,_=e.attributes.position,M=_e(i,a),x=Ae(c,o);if(ja.copy(n).invert(),e.boundsTree)return me(i,s,qh),qh.matrix.copy(ja),qh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>qh.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let m=M*3,h=(x+M)*3;m<h;m+=3)if(Le(uo,m,f,p),uo.needsUpdate=!0,S.intersectsTriangle(uo))return!0;return!1}});{let y=yr(e);for(let S=M*3,m=(x+M)*3;S<m;S+=3){Le(ho,S,f,p),ho.a.applyMatrix4(ja),ho.b.applyMatrix4(ja),ho.c.applyMatrix4(ja),ho.needsUpdate=!0;for(let h=0,v=y*3;h<v;h+=3)if(Le(uo,h,g,_),uo.needsUpdate=!0,ho.intersectsTriangle(uo))return!0}}}else{let d=ve(i),f=Se(i,a);return me(d,s,Xh),!!(r.intersectsBox(Xh)&&Nf(d,t,e,n,r)||(me(f,s,Xh),r.intersectsBox(Xh)&&Nf(f,t,e,n,r)))}}var Yh=new Nt,Uf=new Oe,Qa=new Oe,yw=new P,vw=new P,Sw=new P,Mw=new P;function J0(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Uf.set(t.boundingBox.min,t.boundingBox.max,e),Uf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,d=t.attributes.position,f=t.index,p=Tn.getPrimitive(),g=Tn.getPrimitive(),_=yw,M=vw,x=null,y=null;r&&(x=Sw,y=Mw);let S=1/0,m=null,h=null;return Yh.copy(e).invert(),Qa.matrix.copy(Yh),i.shapecast({boundsTraverseOrder:v=>Uf.distanceToBox(v),intersectsBounds:(v,u,w)=>w<S&&w<o?(u&&(Qa.min.copy(v.min),Qa.max.copy(v.max),Qa.needsUpdate=!0),!0):!1,intersectsRange:(v,u)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>Qa.distanceToBox(b),intersectsBounds:(b,A,T)=>T<S&&T<o,intersectsRange:(b,A)=>{for(let T=b,E=b+A;T<E;T++){Le(g,3*T,f,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let R=v,C=v+u;R<C;R++){Le(p,3*R,l,c),p.needsUpdate=!0;let L=p.distanceToTriangle(g,_,x);if(L<S&&(M.copy(_),y&&y.copy(x),S=L,m=R,h=T),L<s)return!0}}}});{let w=yr(t);for(let b=0,A=w;b<A;b++){Le(g,3*b,f,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let T=v,E=v+u;T<E;T++){Le(p,3*T,l,c),p.needsUpdate=!0;let R=p.distanceToTriangle(g,_,x);if(R<S&&(M.copy(_),y&&y.copy(x),S=R,m=T,h=b),R<s)return!0}}}}}),Tn.releasePrimitive(p),Tn.releasePrimitive(g),S===1/0?null:(n.point?n.point.copy(M):n.point=M.clone(),n.distance=S,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(Yh),M.applyMatrix4(Yh),r.distance=M.sub(r.point).length(),r.faceIndex=h),n)}function $0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,d=i._roots;for(let p=0,g=d.length;p<g;p++)s=d[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),f(0,l),l+=s.byteLength;function f(p,g,_=!1){let M=p*2;if(de(M,a)){let x=_e(p,o),y=Ae(M,a),S=1/0,m=1/0,h=1/0,v=-1/0,u=-1/0,w=-1/0;for(let b=x,A=x+y;b<A;b++){let T=3*i.resolveTriangleIndex(b);for(let E=0;E<3;E++){let R=T+E;R=n?n[R]:R;let C=r.getX(R),L=r.getY(R),U=r.getZ(R);C<S&&(S=C),C>v&&(v=C),L<m&&(m=L),L>u&&(u=L),U<h&&(h=U),U>w&&(w=U)}}return c[p+0]!==S||c[p+1]!==m||c[p+2]!==h||c[p+3]!==v||c[p+4]!==u||c[p+5]!==w?(c[p+0]=S,c[p+1]=m,c[p+2]=h,c[p+3]=v,c[p+4]=u,c[p+5]=w,!0):!1}else{let x=ve(p),y=Se(p,o),S=_,m=!1,h=!1;if(t){if(!S){let T=x/8+g/32,E=y/8+g/32;m=t.has(T),h=t.has(E),S=!m&&!h}}else m=!0,h=!0;let v=S||m,u=S||h,w=!1;v&&(w=f(x,g,S));let b=!1;u&&(b=f(y,g,S));let A=w||b;if(A)for(let T=0;T<3;T++){let E=x+T,R=y+T,C=c[E],L=c[E+3],U=c[R],O=c[R+3];c[p+T]=C<U?C:U,c[p+T+3]=L>O?L:O}return A}}}function K0(i,t,e,n,r,s,o){le.setBuffer(i._roots[t]),xn(0,le.float32Array,n,s,o)&&Ff(0,i,e,n,r,s,o),le.clearBuffer()}function Ff(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=le,d=i*2;if(de(d,c)){let p=_e(i,l),g=Ae(d,c);G0(t,e,n,p,g,r,s,o)}else{let p=ve(i);xn(p,a,n,s,o)&&Ff(p,t,e,n,r,s,o);let g=Se(i,l);xn(g,a,n,s,o)&&Ff(g,t,e,n,r,s,o)}}var bw=["x","y","z"];function j0(i,t,e,n,r,s){le.setBuffer(i._roots[t]);let o=null;return xn(0,le.float32Array,n,r,s)&&(o=Of(0,i,e,n,r,s)),le.clearBuffer(),o}function Of(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=le,l=i*2;if(de(l,a)){let f=_e(i,c),p=Ae(l,a);return H0(t,e,n,f,p,r,s)}else{let f=mr(i,c),p=bw[f],_=n.direction[p]>=0,M,x;_?(M=ve(i),x=Se(i,c)):(M=Se(i,c),x=ve(i));let S=xn(M,o,n,r,s)?Of(M,t,e,n,r,s):null;if(S){let v=S.point[p];if(_?v<=o[x+f]:v>=o[x+f+3])return S}let h=xn(x,o,n,r,s)?Of(x,t,e,n,r,s):null;return S&&h?S.distance<=h.distance?S:h:S||h||null}}var Zh=new ie,fo=new De,po=new De,tc=new Nt,Q0=new Oe,Jh=new Oe;function t_(i,t,e,n){le.setBuffer(i._roots[t]);let r=Bf(0,i,e,n);return le.clearBuffer(),r}function Bf(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=le,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),Q0.set(e.boundingBox.min,e.boundingBox.max,n),r=Q0),de(c,o)){let d=t.geometry,f=d.index,p=d.attributes.position,g=e.index,_=e.attributes.position,M=_e(i,a),x=Ae(c,o);if(tc.copy(n).invert(),e.boundsTree)return me(i,s,Jh),Jh.matrix.copy(tc),Jh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>Jh.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let m=M,h=x+M;m<h;m++)if(Le(po,3*t.resolveTriangleIndex(m),f,p),po.needsUpdate=!0,S.intersectsTriangle(po))return!0;return!1}});{let y=yr(e);for(let S=M,m=x+M;S<m;S++){let h=t.resolveTriangleIndex(S);Le(fo,3*h,f,p),fo.a.applyMatrix4(tc),fo.b.applyMatrix4(tc),fo.c.applyMatrix4(tc),fo.needsUpdate=!0;for(let v=0,u=y*3;v<u;v+=3)if(Le(po,v,g,_),po.needsUpdate=!0,fo.intersectsTriangle(po))return!0}}}else{let d=ve(i),f=Se(i,a);return me(d,s,Zh),!!(r.intersectsBox(Zh)&&Bf(d,t,e,n,r)||(me(f,s,Zh),r.intersectsBox(Zh)&&Bf(f,t,e,n,r)))}}var $h=new Nt,zf=new Oe,ec=new Oe,ww=new P,Tw=new P,Aw=new P,Ew=new P;function e_(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),zf.set(t.boundingBox.min,t.boundingBox.max,e),zf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,d=t.attributes.position,f=t.index,p=Tn.getPrimitive(),g=Tn.getPrimitive(),_=ww,M=Tw,x=null,y=null;r&&(x=Aw,y=Ew);let S=1/0,m=null,h=null;return $h.copy(e).invert(),ec.matrix.copy($h),i.shapecast({boundsTraverseOrder:v=>zf.distanceToBox(v),intersectsBounds:(v,u,w)=>w<S&&w<o?(u&&(ec.min.copy(v.min),ec.max.copy(v.max),ec.needsUpdate=!0),!0):!1,intersectsRange:(v,u)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:b=>ec.distanceToBox(b),intersectsBounds:(b,A,T)=>T<S&&T<o,intersectsRange:(b,A)=>{for(let T=b,E=b+A;T<E;T++){let R=w.resolveTriangleIndex(T);Le(g,3*R,f,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let C=v,L=v+u;C<L;C++){let U=i.resolveTriangleIndex(C);Le(p,3*U,l,c),p.needsUpdate=!0;let O=p.distanceToTriangle(g,_,x);if(O<S&&(M.copy(_),y&&y.copy(x),S=O,m=C,h=T),O<s)return!0}}}})}else{let w=yr(t);for(let b=0,A=w;b<A;b++){Le(g,3*b,f,d),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let T=v,E=v+u;T<E;T++){let R=i.resolveTriangleIndex(T);Le(p,3*R,l,c),p.needsUpdate=!0;let C=p.distanceToTriangle(g,_,x);if(C<S&&(M.copy(_),y&&y.copy(x),S=C,m=T,h=b),C<s)return!0}}}}}),Tn.releasePrimitive(p),Tn.releasePrimitive(g),S===1/0?null:(n.point?n.point.copy(M):n.point=M.clone(),n.distance=S,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4($h),M.applyMatrix4($h),r.distance=M.sub(r.point).length(),r.faceIndex=h),n)}function Vf(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var Kh=new Oe,jh=new Be,n_=new P,i_=new Nt,r_=new P,kf=["getX","getY","getZ"],ci=class i extends ai{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=r.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=r,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new i(e,{...n,[bi]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let d=new be(t.index,1,!1);e.setIndex(d)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a;function c(l){for(let d=0;d<l.length;d++){let f=l[d],p=new Uint32Array(f),g=new Uint16Array(f);for(let _=0,M=f.byteLength/32;_<M;_++){let x=8*_,y=2*x;de(y,g)||(p[x+6]=p[x+6]/8-_)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,l=(s?s[t]:t)*3,d=l+0,f=l+1,p=l+2;a&&(d=a[d],f=a[f],p=a[p]);for(let g=0;g<3;g++){let _=o[kf[g]](d),M=o[kf[g]](f),x=o[kf[g]](p),y=_;M<y&&(y=M),x<y&&(y=x);let S=_;M>S&&(S=M),x>S&&(S=x),e[n+g]=y,e[n+g+3]=S}return e}computePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,d=o.offset||0,f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);let p=["getX","getY","getZ"],g=n.offset;for(let _=t,M=t+e;_<M;_++){let y=(s?s[_]:_)*3,S=(_-g)*6,m=y+0,h=y+1,v=y+2;a&&(m=a[m],h=a[h],v=a[v]),c||(m=m*f+d,h=h*f+d,v=v*f+d);for(let u=0;u<3;u++){let w,b,A;c?(w=o[p[u]](m),b=o[p[u]](h),A=o[p[u]](v)):(w=l[m+u],b=l[h+u],A=l[v+u]);let T=w;b<T&&(T=b),A<T&&(T=A);let E=w;b>E&&(E=b),A>E&&(E=A);let R=(E-T)/2,C=u*2;n[S+C+0]=T+R,n[S+C+1]=R+(Math.abs(T)+R)*eo}}return n}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;i_.copy(t.matrixWorld).invert(),jh.copy(e.ray).applyMatrix4(i_),r_.setFromMatrixScale(t.matrixWorld),n_.copy(jh.direction).multiply(r_);let s=n_.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(jh,r,o,a);c=Vf(c,t,e),c&&n.push(c)}else{let c=this.raycast(jh,r,o,a);for(let l=0,d=c.length;l<d;l++){let f=Vf(c[l],t,e);f&&n.push(f)}}return n}refit(t=null){return(this.indirect?$0:k0)(this,t)}raycast(t,e=zn,n=0,r=1/0){let s=this._roots,o=[],a=this.indirect?K0:X0;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,n,r);return o}raycastFirst(t,e=zn,n=0,r=1/0){let s=this._roots,o=null,a=this.indirect?j0:q0;for(let c=0,l=s.length;c<l;c++){let d=a(this,c,e,t,n,r);d!=null&&(o==null||d.distance<o.distance)&&(o=d)}return o}intersectsGeometry(t,e){let n=!1,r=this._roots,s=this.indirect?t_:Z0;for(let o=0,a=r.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=Tn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?W0:V0});return Tn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=Tn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=Tn.getPrimitive(),d=t.geometry.index,f=t.geometry.attributes.position;if(s){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let p=(g,_,M,x,y,S,m,h)=>{for(let v=M,u=M+x;v<u;v++){let w=t.resolveTriangleIndex(v);Le(l,w*3,d,f),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let b=g,A=g+_;b<A;b++){let T=this.resolveTriangleIndex(b);if(Le(o,T*3,a,c),o.needsUpdate=!0,s(o,l,T,w,y,S,m,h))return!0}}return!1};if(r){let g=r;r=function(_,M,x,y,S,m,h,v){return g(_,M,x,y,S,m,h,v)?!0:p(_,M,x,y,S,m,h,v)}}else r=p}return super.bvhcast(t,e,{intersectsRanges:r})}intersectsBox(t,e){return Kh.set(t.min,t.max,e),Kh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Kh.intersectsBox(n),intersectsTriangle:n=>Kh.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},s=0,o=1/0){return(this.indirect?e_:J0)(this,t,e,n,r,s,o)}closestPointToPoint(t,e={},n=0,r=1/0){return R0(this,t,e,n,r)}};var Rw=parseInt("187")>=188,s_=new Nt,mo=new Be,o_=new Zn(()=>new Te),Gf=new P,a_=new P,Qh=new ie,Hf=new P,c_=["getX","getY","getZ"],tu=class extends ai{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s,primitiveStride:o}=this,a=s.attributes.position,c=s.index,d=(r?r[t]:t)*o,f=l_(this,d);c&&(d=c.getX(d),f=c.getX(f));for(let p=0;p<3;p++){let g=a[c_[p]](d),_=a[c_[p]](f),M=g<_?g:_,x=g>_?g:_;e[n+p]=M,e[n+p+3]=x}return e}shapecast(t){let e=o_.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:Cw});return o_.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{matrixWorld:r}=t,{firstHitOnly:s}=e;s_.copy(r).invert(),mo.copy(e.ray).applyMatrix4(s_);let o=e.params.Line.threshold,a=Rw?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,c=o/a,l=c*c,d=null,f=1/0;return this.shapecast({boundsTraverseOrder:p=>p.distanceToPoint(mo.origin),intersectsBounds:p=>{if(Qh.copy(p).expandByScalar(c),s){if(!mo.intersectBox(Qh,Hf))return 0;let g;return Qh.containsPoint(mo.origin)?g=0:(Hf.applyMatrix4(r),g=e.ray.origin.distanceTo(Hf)),g<f?1:0}else return mo.intersectsBox(Qh)?1:0},intersectsLine:(p,g)=>{if(mo.distanceSqToSegment(p.start,p.end,Gf,a_)>l)return;Gf.applyMatrix4(t.matrixWorld);let M=e.ray.origin.distanceTo(Gf);M<e.near||M>e.far||s&&M>=f||(f=M,g=this.resolvePrimitiveIndex(g),d={distance:M,point:a_.clone().applyMatrix4(r),index:g*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},s||n.push(d))}}),s&&d&&n.push(d),n}},eu=class extends tu{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}init(t){let{offset:e,count:n}=Rf(this.geometry,t.range,1);this._loopStart=e,this._loopEnd=e+n,super.init(t)}},Wf=class extends eu{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(n=>n.count=Math.max(n.count-1,0)),e}};function Cw(i,t,e,n,r,s,o){let{geometry:a,primitiveStride:c}=e,{index:l}=a,d=a.attributes.position;for(let f=i,p=t+i;f<p;f++){let _=e.resolvePrimitiveIndex(f)*c,M=l_(e,_);if(l&&(_=l.getX(_),M=l.getX(M)),o.start.fromBufferAttribute(d,_),o.end.fromBufferAttribute(d,M),n(o,f,r,s))return!0}return!1}function l_(i,t){let e=t+1;return e===i._loopEnd?i._loopStart:e}var Iw=parseInt("187")>=188,h_=new Nt,qr=new Be,u_=new Zn(()=>new P),nu=new ie,Xf=new P,qf=class extends ai{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s}=this,o=s.attributes.position,a=s.index,c=r?r[t]:t;a&&(c=a.getX(c));let l=o.getX(c),d=o.getY(c),f=o.getZ(c);return e[n+0]=l,e[n+1]=d,e[n+2]=f,e[n+3]=l,e[n+4]=d,e[n+5]=f,e}shapecast(t){let e=u_.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:Pw});return u_.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{geometry:r}=this,{matrixWorld:s}=t,{firstHitOnly:o}=e;h_.copy(s).invert(),qr.copy(e.ray).applyMatrix4(h_);let a=e.params.Points.threshold,c=Iw?s.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=a/c,d=l*l,f=null,p=1/0;return this.shapecast({boundsTraverseOrder:g=>g.distanceToPoint(qr.origin),intersectsBounds:g=>{if(nu.copy(g).expandByScalar(l),o){if(!qr.intersectBox(nu,Xf))return 0;let _;return nu.containsPoint(qr.origin)?_=0:(Xf.applyMatrix4(s),_=e.ray.origin.distanceTo(Xf)),_<p?1:0}else return qr.intersectsBox(nu)?1:0},intersectsPoint:(g,_)=>{let M=qr.distanceSqToPoint(g);if(M<d){let x=new P;qr.closestPointToPoint(g,x),x.applyMatrix4(s);let y=e.ray.origin.distanceTo(x);if(y<e.near||y>e.far||o&&y>=p)return;p=y,_=this.resolvePrimitiveIndex(_),f={distance:y,distanceToRay:Math.sqrt(M),point:x,index:r.index?r.index.getX(_):_,face:null,faceIndex:null,barycoord:null,object:t},o||n.push(f)}}}),o&&f&&n.push(f),n}};function Pw(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let d=i,f=t+i;d<f;d++){let p=e.resolvePrimitiveIndex(d),g=c?c.array[p]:p;if(o.fromBufferAttribute(l,g),n(o,d,r,s))return!0}return!1}function d_(i,t){if(i.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)t(e);else if(i.isBatchedMesh){let{instanceCount:e,maxInstanceCount:n}=i,r=0;for(let s=0;s<n&&r<e;s++)Dw(i,s)&&(t(s),r++)}else t(0)}function Dw(i,t){try{return i.getVisibleAt(t),!0}catch{return!1}}var $n=new we,on=new Nt,nc=new Nt,f_=new ie,go=new sn,Wi=new P,ic=new Be,Kn=new $t,p_={},rc=class extends Gr{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new Nt:t.matrixWorld,targetLeafSize:1,...e},super();let n=new Set;g_(t,n);let r=Array.from(n),s=Math.ceil(Math.log2(r.length)),o=(1<<s)-1;this.objects=r,this.idBits=s,this.idMask=o,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:n}=this,r=Zf(t,e);return n[r]}getInstanceFromId(t){let{idMask:e,idBits:n}=this;return Jf(t,n,e)}init(t){let{objects:e,idBits:n,matrixWorld:r}=this;nc.copy(r).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){nc.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){let{primitiveBuffer:r}=this;this._getPrimitiveBoundingBox(r[t],nc,f_);let{min:s,max:o}=f_;e[n+0]=s.x,e[n+1]=s.y,e[n+2]=s.z,e[n+3]=o.x,e[n+4]=o.y,e[n+5]=o.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:Lw})}raycast(t,e=[]){let{matrixWorld:n,includeInstances:r}=this,{firstHitOnly:s}=t,o=[];nc.copy(n).invert(),ic.copy(t.ray).applyMatrix4(nc);let a=1/0,c=null;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(ic.origin),intersectsBounds:l=>{if(s){if(!ic.intersectBox(l,Wi))return 0;let d;return l.containsPoint(ic.origin)?d=0:(Wi.applyMatrix4(n),d=t.ray.origin.distanceTo(Wi)),d<a?1:0}else return ic.intersectsBox(l)?1:0},intersectsObject(l,d){if(l.visible){if(o.length=0,l.isInstancedMesh&&r)Kn.geometry=l.geometry,Kn.material=l.material,l.getMatrixAt(d,Kn.matrixWorld),Kn.matrixWorld.premultiply(l.matrixWorld),Kn.raycast(t,o),o.forEach(f=>{f.object=l,f.instanceId=d}),Kn.material=null;else if(l.isBatchedMesh&&r){if(!l.getVisibleAt(d))return;let f=l.getGeometryIdAt(d),p=l.getGeometryRangeAt(f,p_);$n.index=l.geometry.index,$n.attributes=l.geometry.attributes,$n.setDrawRange(p.start,p.count),Kn.geometry=$n,Kn.material=l.material,l.getMatrixAt(d,Kn.matrixWorld),Kn.matrixWorld.premultiply(l.matrixWorld),Kn.raycast(t,o),o.forEach(g=>{g.object=l,g.batchId=d}),Kn.material=null,$n.index=null,$n.attributes=null,$n.setDrawRange(0,1/0)}else l.raycast(t,o);s?o.forEach(f=>{f.distance<a&&(a=f.distance,c=f)}):e.push(...o)}}}),s&&c&&e.push(c),e}_getPrimitiveBoundingBox(t,e,n){let{objects:r,idMask:s,idBits:o,precise:a,includeInstances:c}=this,l=Zf(t,s),d=Jf(t,o,s),f=r[l];if(!c&&(f.isInstancedMesh||f.isBatchedMesh))f.boundingBox||f.computeBoundingBox(),f.boundingSphere||f.computeBoundingSphere(),on.copy(f.matrixWorld).premultiply(e),go.copy(f.boundingSphere).applyMatrix4(on),n.copy(f.boundingBox).applyMatrix4(on),Yf(n,go);else if(a)if(f.isInstancedMesh)f.getMatrixAt(d,on),on.premultiply(f.matrixWorld).premultiply(e),m_(f.geometry,on,n);else if(f.isBatchedMesh){let p=f.getGeometryIdAt(d),g=f.getGeometryRangeAt(p,p_);$n.index=f.geometry.index,$n.attributes=f.geometry.attributes,$n.setDrawRange(g.start,g.count),f.getMatrixAt(d,on),on.premultiply(f.matrixWorld).premultiply(e),m_($n,on,n),$n.attributes=null}else on.copy(f.matrixWorld).premultiply(e),n.setFromObject(f,!0).applyMatrix4(e);else if(f.isInstancedMesh)f.geometry.boundingBox||f.geometry.computeBoundingBox(),f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),f.getMatrixAt(d,on),on.premultiply(f.matrixWorld).premultiply(e),go.copy(f.geometry.boundingSphere).applyMatrix4(on),n.copy(f.geometry.boundingBox).applyMatrix4(on),Yf(n,go);else if(f.isBatchedMesh){let p=f.getGeometryIdAt(d);f.getMatrixAt(d,on),on.premultiply(f.matrixWorld).premultiply(e),f.getBoundingSphereAt(p,go).applyMatrix4(on),f.getBoundingBoxAt(p,n).applyMatrix4(on),Yf(n,go)}else n.setFromObject(f,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,n=0;return t.forEach(r=>{if(r.isInstancedMesh&&e)n+=r.count;else if(r.isBatchedMesh&&e){if(!("instanceCount"in r))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=r.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){let{includeInstances:r}=this,s=0;t.forEach((o,a)=>{r?d_(o,c=>{n[s]=c<<e|a,s++}):(n[s]=a,s++)})}};function Zf(i,t){return i&t}function Jf(i,t,e){return(i&~e)>>>t}function g_(i,t=new Set){Array.isArray(i)?i.forEach(e=>g_(e,t)):i.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function m_(i,t,e){e.makeEmpty();let n=i.drawRange,r=i.index,s=i.attributes.position,o=n.start,a=r?r.count:s.count,c=Math.min(a-o,n.count);for(let l=o,d=o+c;l<d;l++){let f=l;r&&(f=r.getX(f)),Wi.fromBufferAttribute(s,f).applyMatrix4(t),e.expandByPoint(Wi)}return e}function Lw(i,t,e,n,r,s){let{primitiveBuffer:o,objects:a,idMask:c,idBits:l}=e;for(let d=i,f=t+i;d<f;d++){let p=o[d],g=Zf(p,c),_=Jf(p,l,c),M=a[g];if(n(M,_,r,s))return!0}return!1}function Yf(i,t){Wi.copy(t.center).addScalar(-t.radius),i.min.max(Wi),Wi.copy(t.center).addScalar(t.radius),i.max.min(Wi)}var __=new P,x_=new P,y_=new P,Xi=new Be,v_=new Nt,Yr=new P,$f=new P,Nw=["x","y","z"],iu=parseInt("187")>=169,Uw=parseInt("187")<=161,ru=new nt,su=new nt,ou=new nt,S_=new P,M_=new P,b_=new P,Kf=class extends ai{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[bi]:!0}),this.mesh=t,e[bi]||this.init(e)}writePrimitiveBounds(t,e,n){let{mesh:r,geometry:s}=this,o=this._indirectBuffer,a=s.index?s.index.array:null,l=(o?o[t]:t)*3,d=l+0,f=l+1,p=l+2;a&&(d=a[d],f=a[f],p=a[p]),r.getVertexPosition(d,__),r.getVertexPosition(f,x_),r.getVertexPosition(p,y_);for(let g=0;g<3;g++){let _=Nw[g],M=__[_],x=x_[_],y=y_[_],S=M;x<S&&(S=x),y<S&&(S=y);let m=M;x>m&&(m=x),y>m&&(m=y),e[n+g]=S,e[n+g+3]=m}return e}shapecast(t){let e=new De;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:Fw})}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;let{matrixWorld:s}=t,{firstHitOnly:o}=e;v_.copy(s).invert(),Xi.copy(e.ray).applyMatrix4(v_);let a=null,c=1/0;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(Xi.origin),intersectsBounds:l=>{if(o){if(!Xi.intersectBox(l,$f))return 0;let d;return l.containsPoint(Xi.origin)?d=0:($f.applyMatrix4(s),d=e.ray.origin.distanceTo($f)),d<c?1:0}else return Xi.intersectsBox(l)?1:0},intersectsTriangle:(l,d)=>{let f=null;if(r.side===zn?f=Xi.intersectTriangle(l.a,l.b,l.c,!0,Yr):r.side===ke?f=Xi.intersectTriangle(l.c,l.b,l.a,!0,Yr):f=Xi.intersectTriangle(l.a,l.b,l.c,!1,Yr),!f)return;f=f.clone().applyMatrix4(s);let p=e.ray.origin.distanceTo(f);if(p>=e.near&&p<=e.far){if(o&&p>=c)return;let{geometry:g}=this,{index:_}=g,M=this.resolvePrimitiveIndex(d),x=M*3,y=x+0,S=x+1,m=x+2;_&&(y=_.array[y],S=_.array[S],m=_.array[m]);let h={distance:p,point:f.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:y,b:S,c:m,normal:ae.getNormal(l.a,l.b,l.c,new P),materialIndex:0},faceIndex:M};if(iu){let b=new P;ae.getBarycoord(Yr,l.a,l.b,l.c,b),h.barycoord=b}let v=g.attributes.uv,u=g.attributes.uv1,w=g.attributes.normal;if(v){ru.fromBufferAttribute(v,y),su.fromBufferAttribute(v,S),ou.fromBufferAttribute(v,m),h.uv=new nt;let b=ae.getInterpolation(Yr,l.a,l.b,l.c,ru,su,ou,h.uv);iu||(h.uv=b)}if(u){ru.fromBufferAttribute(u,y),su.fromBufferAttribute(u,S),ou.fromBufferAttribute(u,m),h.uv1=new nt;let b=ae.getInterpolation(Yr,l.a,l.b,l.c,ru,su,ou,h.uv1);iu||(h.uv1=b),Uw&&(h.uv2=h.uv1)}if(w){S_.fromBufferAttribute(w,y),M_.fromBufferAttribute(w,S),b_.fromBufferAttribute(w,m),h.normal=new P;let b=ae.getInterpolation(Yr,l.a,l.b,l.c,S_,M_,b_,h.normal);h.normal.dot(Xi.direction)>0&&h.normal.multiplyScalar(-1),iu||(h.normal=b)}c=h.distance,a=h,o||n.push(h)}}}),o&&a&&n.push(a),n}};function Fw(i,t,e,n,r,s,o){let{mesh:a,geometry:c}=e,l=c.index?c.index.array:null;for(let d=i,f=t+i;d<f;d++){let p=e.resolvePrimitiveIndex(d),g=3*p+0,_=3*p+1,M=3*p+2;if(l&&(g=l[g],_=l[_],M=l[M]),a.getVertexPosition(g,o.a),a.getVertexPosition(_,o.b),a.getVertexPosition(M,o.c),o.needsUpdate=!0,n(o,d,r,s))return!0}return!1}var sc=new ie,w_=new Nt,jf=new P,Qf=class extends Fe{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return $t.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,r=0){super(),this.material=e,this.geometry=new we,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=r}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{let o=t._roots.map((l,d)=>this.getBVHBoundPositions(t,d)),a=o.reduce((l,d)=>l+d.length,0);n=new Float32Array(a);let c=0;o.forEach(l=>{n.set(l,c),c+=l.length})}let r=this.getBVHBoundIndices(n),s=new we;return s.setIndex(new be(r,1,!1)),s.setAttribute("position",new be(n,3,!1)),s}getBVHBoundIndices(t){let e=t.length/24,n,r;this.displayEdges?r=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):r=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(r.length*e):n=new Uint16Array(r.length*e);let s=r.length;for(let o=0;o<e;o++){let a=o*8,c=o*s;for(let l=0;l<s;l++)n[c+l]=a+r[l]}return n}getBVHBoundPositions(t,e=0,n=null){let r=this.depth-1,s=this.displayParents,o=0;t.traverse((l,d,f)=>{if(me(0,f,sc),sc.isEmpty())return!0;if(l>=r||d)return o++,!0;s&&o++},e);let a=0,c=new Float32Array(24*o);return t.traverse((l,d,f)=>{if(me(0,f,sc),sc.isEmpty())return!0;let p=l>=r||d;if(p||s){let{min:g,max:_}=sc;for(let M=-1;M<=1;M+=2){let x=M<0?g.x:_.x;for(let y=-1;y<=1;y+=2){let S=y<0?g.y:_.y;for(let m=-1;m<=1;m+=2){let h=m<0?g.z:_.z;jf.set(x,S,h),n&&jf.applyMatrix4(n),jf.toArray(c,a),a+=3}}}return p}},e),c}},tp=class i extends qe{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof ci&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let r=new Ls({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),s=new ir({color:65416,transparent:!0,opacity:.3,depthWrite:!1});s.color=r.color,this.edgeMaterial=r,this.meshMaterial=s,this.update()}update(){let t=this.mesh,e=this.instanceId,n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){let c=(t._drawInfo||t._instanceInfo)[e];c&&(n=t.boundsTrees[c.geometryIndex]||n)}let r=n?n._roots.length:0;for(;this._roots.length>r;){let c=this._roots.pop();c.geometry.dispose(),this.remove(c)}for(let c=0;c<r;c++){let{depth:l,edgeMaterial:d,meshMaterial:f,displayParents:p,displayEdges:g}=this;if(c>=this._roots.length){let M=new Qf(n,d,l,c);this.add(M),this._roots.push(M)}let _=this._roots[c];_.bvh=n,_.depth=l,_.displayParents=p,_.displayEdges=g,_.material=g?d:f,_.update()}let s=this._childHelpers,o=this.displayChildBVHs&&n instanceof rc?n.primitiveBuffer:[],a=o.length;for(;s.length>a;){let c=s.pop();c._disposeGeometry(),this.remove(c)}for(let c=0;c<a;c++){let l=n.getObjectFromId(o[c]);if(c>=s.length){let f=new i(l,this.depth);f.edgeMaterial.dispose(),f.meshMaterial.dispose(),f.edgeMaterial=this.edgeMaterial,f.meshMaterial=this.meshMaterial,this.add(f),s.push(f)}let d=s[c];d.mesh=l,d.instanceId=n.getInstanceFromId(o[c]),d.depth=this.depth,d.displayParents=this.displayParents,d.displayEdges=this.displayEdges,d.update()}}updateMatrixWorld(...t){let e=this.mesh,n=this.parent,r=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&r>=0&&(e.getMatrixAt(r,w_),this.matrix.multiply(w_)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new i().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};var ep=new ie,oc=new ie;function T_(i){switch(typeof i){case"number":return 8;case"string":return i.length*2;case"boolean":return 4;default:return 0}}function Ow(i){return/(Uint|Int|Float)(8|16|32)Array/.test(i.constructor.name)}function Bw(i,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return i.traverse((n,r,s,o,a)=>{let c=s[3]-s[0],l=s[4]-s[1],d=s[5]-s[2],f=2*(c*l+l*d+d*c);e.nodeCount++,r?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(a,e.primitives.min),e.primitives.max=Math.max(a,e.primitives.max),e.surfaceAreaScore+=f*1.25*a):(e.splits[o]++,e.surfaceAreaScore+=f*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function A_(i){return i._roots.map((t,e)=>Bw(i,e))}function E_(i){let t=new Set,e=[i],n=0;for(;e.length;){let r=e.pop();if(!t.has(r)){t.add(r);for(let s in r){if(!Object.hasOwn(r,s))continue;n+=T_(s);let o=r[s];o&&(typeof o=="object"||typeof o=="function")?Ow(o)||Vh()&&o instanceof SharedArrayBuffer||o instanceof ArrayBuffer?n+=o.byteLength:e.push(o):n+=T_(o)}}}return n}function R_(i){let t=[],e=new Float32Array(6),n=!0;return i.traverse((r,s,o,a,c)=>{let l={depth:r,isLeaf:s,boundingData:o,offset:a,count:c};t[r]=l,me(0,o,ep);let d=t[r-1];if(s){i.writePrimitiveRangeBounds(a,c,e,0),oc.min.set(e[0],e[1],e[2]),oc.max.set(e[3],e[4],e[5]);let f=ep.containsBox(oc);console.assert(f,"Leaf bounds does not fully contain primitives."),n=n&&f}if(d){me(0,d.boundingData,oc);let f=oc.containsBox(ep);console.assert(f,"Parent bounds does not fully contain child."),n=n&&f}}),n}function C_(i){let t=[];return i.traverse((e,n,r,s,o)=>{let a={bounds:me(0,r,new ie)};n?(a.count=o,a.offset=s):(a.left=null,a.right=null),t[e]=a;let c=t[e-1];c&&(c.left===null?c.left=a:c.right=a)}),t[0]}var zw=parseInt("187")>=166,_o={Mesh:$t.prototype.raycast,Line:rr.prototype.raycast,LineSegments:Ns.prototype.raycast,LineLoop:Us.prototype.raycast,Points:Fs.prototype.raycast,BatchedMesh:ia.prototype.raycast},ln=new $t,au=[];function Vw(i,t){if(this.isBatchedMesh)kw.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof $t)n=_o.Mesh;else if(this instanceof Ns)n=_o.LineSegments;else if(this instanceof Us)n=_o.LineLoop;else if(this instanceof rr)n=_o.Line;else if(this instanceof Fs)n=_o.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function kw(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;ln.material=this.material,ln.geometry=this.geometry;let o=ln.geometry.boundsTree,a=ln.geometry.drawRange;ln.geometry.boundingSphere===null&&(ln.geometry.boundingSphere=new sn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let d=n[c].geometryIndex;if(ln.geometry.boundsTree=e[d],this.getMatrixAt(c,ln.matrixWorld).premultiply(s),!ln.geometry.boundsTree){this.getBoundingBoxAt(d,ln.geometry.boundingBox),this.getBoundingSphereAt(d,ln.geometry.boundingSphere);let f=r[d];ln.geometry.setDrawRange(f.start,f.count)}ln.raycast(i,au);for(let f=0,p=au.length;f<p;f++){let g=au[f];g.object=this,g.batchId=c,t.push(g)}au.length=0}ln.geometry.boundsTree=o,ln.geometry.drawRange=a,ln.material=null,ln.geometry=null}else _o.BatchedMesh.call(this,i,t)}function Gw(i={}){let{type:t=ci}=i;return this.boundsTree=new t(this,i),this.boundsTree}function Hw(){this.boundsTree=null}function Ww(i=-1,t={}){if(!zw)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));let r=this.boundsTrees;for(;r.length<n;)r.push(null);if(i<0){for(let s=0;s<n;s++)t.range=e[s],r[s]=new ci(this.geometry,t);return r}else return i<e.length&&(t.range=e[i],r[i]=new ci(this.geometry,t)),r[i]||null}function Xw(i=-1){i<0?this.boundsTrees.fill(null):i<this.boundsTrees.length&&(this.boundsTrees[i]=null)}function qw(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Yw(i){switch(i){case 1:return $s;case 2:return vi;case 3:return Ze;case 4:return Ze}}function I_(i){switch(i){case 1:return Vr;case 2:return fr;case 3:return pr;case 4:return pr}}var xo=class extends Ln{constructor(){super(),this.minFilter=Ie,this.magFilter=Ie,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,r=t.count;if(e!==null){if(n*r%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=r*n/e}let s=t.itemSize,o=t.count,a=t.normalized,c=t.array.constructor,l=c.BYTES_PER_ELEMENT,d=this._forcedType,f=s;if(d===null)switch(c){case Float32Array:d=Ve;break;case Uint8Array:case Uint16Array:case Uint32Array:d=$e;break;case Int8Array:case Int16Array:case Int32Array:d=zi;break}let p,g,_,M,x=qw(s);switch(d){case Ve:_=1,g=Yw(s),a&&l===1?(M=c,x+="8",c===Uint8Array?p=cn:(p=Js,x+="_SNORM")):(M=Float32Array,x+="32F",p=Ve);break;case zi:x+=l*8+"I",_=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=I_(s),l===1?(M=Int8Array,p=Js):l===2?(M=Int16Array,p=Pa):(M=Int32Array,p=zi);break;case $e:x+=l*8+"UI",_=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=I_(s),l===1?(M=Uint8Array,p=cn):l===2?(M=Uint16Array,p=dr):(M=Uint32Array,p=$e);break}f===3&&(g===Ze||g===pr)&&(f=4);let y=Math.ceil(Math.sqrt(o))||1,S=f*y*y,m=new M(S),h=t.normalized;t.normalized=!1;for(let v=0;v<o;v++){let u=f*v;m[u]=t.getX(v)/_,s>=2&&(m[u+1]=t.getY(v)/_),s>=3&&(m[u+2]=t.getZ(v)/_,f===4&&(m[u+3]=1)),s>=4&&(m[u+3]=t.getW(v)/_)}t.normalized=h,this.internalFormat=x,this.format=g,this.type=p,this.image.width=y,this.image.height=y,this.image.data=m,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=r}},ac=class extends xo{constructor(){super(),this._forcedType=$e}},np=class extends xo{constructor(){super(),this._forcedType=zi}},cc=class extends xo{constructor(){super(),this._forcedType=Ve}};var ip=class{constructor(){this.index=new ac,this.position=new cc,this.bvhBounds=new Ln,this.bvhContents=new Ln,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(Jw(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let r=Ef(Xa(e));this._cachedIndexAttr=new be(r,1,!1)}Zw(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:r}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),r&&r.dispose()}};function Zw(i,t,e){let n=e.array,r=i.index?i.index.array:null;for(let s=0,o=t.length;s<o;s++){let a=3*s,c=3*t[s];for(let l=0;l<3;l++)n[a+l]=r?r[c+l]:c+l}}function Jw(i,t,e){let n=i._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let r=n[0],s=new Uint16Array(r),o=new Uint32Array(r),a=new Float32Array(r),c=r.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),d=new Float32Array(4*l*l),f=Math.ceil(Math.sqrt(c)),p=new Uint32Array(2*f*f);for(let g=0;g<c;g++){let _=g*32/4,M=_*2,x=_;for(let y=0;y<3;y++)d[8*g+0+y]=a[x+0+y],d[8*g+4+y]=a[x+3+y];if(de(M,s)){let y=Ae(M,s),S=_e(_,o),m=-65536|y;p[g*2+0]=m,p[g*2+1]=S}else{let y=o[_+6],S=mr(_,o);p[g*2+0]=S,p[g*2+1]=y}}t.image.data=d,t.image.width=l,t.image.height=l,t.format=Ze,t.type=Ve,t.internalFormat="RGBA32F",t.minFilter=Ie,t.magFilter=Ie,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=p,e.image.width=f,e.image.height=f,e.format=fr,e.type=$e,e.internalFormat="RG32UI",e.minFilter=Ie,e.magFilter=Ie,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var Zr=new P,Jr=new P,$r=new P,P_=new fe,cu=new P,rp=new P,D_=new fe,L_=new fe,lu=new Nt,N_=new Nt;function lc(i,t){if(!i&&!t)return;let e=i.count===t.count,n=i.normalized===t.normalized,r=i.array.constructor===t.array.constructor,s=i.itemSize===t.itemSize;if(!e||!n||!r||!s)throw new Error}function hc(i,t=null){let e=i.array.constructor,n=i.normalized,r=i.itemSize,s=t===null?i.count:t;return new be(new e(r*s),r,n)}function F_(i,t,e=0){if(i.isInterleavedBufferAttribute){let n=i.itemSize;for(let r=0,s=i.count;r<s;r++){let o=r+e;t.setX(o,i.getX(r)),n>=2&&t.setY(o,i.getY(r)),n>=3&&t.setZ(o,i.getZ(r)),n>=4&&t.setW(o,i.getW(r))}}else{let n=t.array,r=n.constructor,s=n.BYTES_PER_ELEMENT*i.itemSize*e;new r(n.buffer,s,i.array.length).set(i.array)}}function $w(i,t,e){let n=i.elements,r=t.elements;for(let s=0,o=r.length;s<o;s++)n[s]+=r[s]*e}function U_(i,t,e){let n=i.skeleton,r=i.geometry,s=n.bones,o=n.boneInverses;D_.fromBufferAttribute(r.attributes.skinIndex,t),L_.fromBufferAttribute(r.attributes.skinWeight,t),lu.elements.fill(0);for(let a=0;a<4;a++){let c=L_.getComponent(a);if(c!==0){let l=D_.getComponent(a);N_.multiplyMatrices(s[l].matrixWorld,o[l]),$w(lu,N_,c)}}return lu.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse),e.transformDirection(lu),e}function sp(i,t,e,n,r){cu.set(0,0,0);for(let s=0,o=i.length;s<o;s++){let a=t[s],c=i[s];a!==0&&(rp.fromBufferAttribute(c,n),e?cu.addScaledVector(rp,a):cu.addScaledVector(rp.sub(r),a))}r.add(cu)}function Kw(i,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new we){let n=i[0].index!==null,{useGroups:r=!1,updateIndex:s=!1,skipAttributes:o=[]}=t,a=new Set(Object.keys(i[0].attributes)),c={},l=0;e.clearGroups();for(let d=0;d<i.length;++d){let f=i[d],p=0;if(n!==(f.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let g in f.attributes){if(!a.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');c[g]===void 0&&(c[g]=[]),c[g].push(f.attributes[g]),p++}if(p!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(r){let g;if(n)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(l,g,d),l+=g}}if(n){let d=!1;if(!e.index){let f=0;for(let p=0;p<i.length;++p)f+=i[p].index.count;e.setIndex(new be(new Uint32Array(f),1,!1)),d=!0}if(s||d){let f=e.index,p=0,g=0;for(let _=0;_<i.length;++_){let M=i[_],x=M.index;if(o[_]!==!0)for(let y=0;y<x.count;++y)f.setX(p,x.getX(y)+g),p++;g+=M.attributes.position.count}}}for(let d in c){let f=c[d];if(!(d in e.attributes)){let _=0;for(let M in f)_+=f[M].count;e.setAttribute(d,hc(c[d][0],_))}let p=e.attributes[d],g=0;for(let _=0,M=f.length;_<M;_++){let x=f[_];o[_]!==!0&&F_(x,p,g),g+=x.count}}return e}function jw(i,t){if(i===null||t===null)return i===t;if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qw(i){let{index:t,attributes:e}=i;if(t)for(let n=0,r=t.count;n<r;n+=3){let s=t.getX(n),o=t.getX(n+2);t.setX(n,o),t.setX(n+2,s)}else for(let n in e){let r=e[n],s=r.itemSize;for(let o=0,a=r.count;o<a;o+=3)for(let c=0;c<s;c++){let l=r.getComponent(o,c),d=r.getComponent(o+2,c);r.setComponent(o,c,d),r.setComponent(o+2,c,l)}}return i}var op=class{constructor(t){this.matrixWorld=new Nt,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,n=t.skeleton,r=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=r,n){n.boneTexture||n.computeBoneTexture(),n.update();let s=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==s.length?this.boneMatrices=s.slice():this.boneMatrices.set(s)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&jw(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},ap=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(n=>{n.traverseVisible(r=>{r.isMesh&&e.push(r)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new we),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new we){let e=[],{meshes:n,useGroups:r,_intermediateGeometry:s,_diffMap:o}=this;for(let a=0,c=n.length;a<c;a++){let l=n[a],d=s[a],f=o.get(l);!f||f.didChange(l)?(this._convertToStaticGeometry(l,d),e.push(!1),f?f.update():o.set(l,new op(l))):e.push(!0)}if(s.length===0){t.setIndex(null);let a=t.attributes;for(let c in a)t.deleteAttribute(c);for(let c in this.attributes)t.setAttribute(this.attributes[c],new be(new Float32Array(0),4,!1))}else Kw(s,{useGroups:r,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new we){let n=t.geometry,r=this.applyWorldTransforms,s=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),a=n.attributes,c=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),c.position||e.setAttribute("position",hc(a.position)),s&&!c.normal&&a.normal&&e.setAttribute("normal",hc(a.normal)),o&&!c.tangent&&a.tangent&&e.setAttribute("tangent",hc(a.tangent)),lc(n.index,e.index),lc(a.position,c.position),s&&lc(a.normal,c.normal),o&&lc(a.tangent,c.tangent);let l=a.position,d=s?a.normal:null,f=o?a.tangent:null,p=n.morphAttributes.position,g=n.morphAttributes.normal,_=n.morphAttributes.tangent,M=n.morphTargetsRelative,x=t.morphTargetInfluences,y=new Kt;y.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let S=0,m=a.position.count;S<m;S++)Zr.fromBufferAttribute(l,S),d&&Jr.fromBufferAttribute(d,S),f&&(P_.fromBufferAttribute(f,S),$r.fromBufferAttribute(f,S)),x&&(p&&sp(p,x,M,S,Zr),g&&sp(g,x,M,S,Jr),_&&sp(_,x,M,S,$r)),t.isSkinnedMesh&&(t.applyBoneTransform(S,Zr),d&&U_(t,S,Jr),f&&U_(t,S,$r)),r&&Zr.applyMatrix4(t.matrixWorld),c.position.setXYZ(S,Zr.x,Zr.y,Zr.z),d&&(r&&Jr.applyNormalMatrix(y),c.normal.setXYZ(S,Jr.x,Jr.y,Jr.z)),f&&(r&&$r.transformDirection(t.matrixWorld),c.tangent.setXYZW(S,$r.x,$r.y,$r.z,P_.w));for(let S in this.attributes){let m=this.attributes[S];m==="position"||m==="tangent"||m==="normal"||!(m in a)||(c[m]||e.setAttribute(m,hc(a[m])),lc(a[m],c[m]),F_(a[m],c[m]))}return t.matrixWorld.determinant()<0&&Qw(e),e}};var uc={};Kp(uc,{bvh_distance_functions:()=>lp,bvh_ray_functions:()=>hp,bvh_struct_definitions:()=>up,common_functions:()=>cp});var cp=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var lp=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var hp=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var up=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var tT=up,eT=lp,nT=`
	${cp}
	${hp}
`;var O_=Math.pow(10,-Math.log10(1e-6)),iT=5e-7*O_;function li(i){return~~(i*O_+iT)}function B_(i){return`${li(i.x)},${li(i.y)}`}function fp(i){return`${li(i.x)},${li(i.y)},${li(i.z)}`}function z_(i){return`${li(i.x)},${li(i.y)},${li(i.z)},${li(i.w)}`}function V_(i,t,e){e.direction.subVectors(t,i).normalize();let n=i.dot(e.direction);return e.origin.copy(i).addScaledVector(e.direction,-n),e}function hu(){return typeof SharedArrayBuffer!="undefined"}function k_(i){if(i.buffer instanceof SharedArrayBuffer)return i;let t=i.constructor,e=i.buffer,n=new SharedArrayBuffer(e.byteLength),r=new Uint8Array(e);return new Uint8Array(n).set(r,0),new t(n)}function rT(i){return i.index?i.index.count:i.attributes.position.count}function yo(i){return rT(i)/3}var sT=1e-8,oT=new P;function H_(i){return~~(i/3)}function W_(i){return i%3}function G_(i,t){return i.start-t.start}function pp(i,t){return oT.subVectors(t,i.origin).dot(i.direction)}function X_(i,t,e,n=sT){i.sort(G_),t.sort(G_);for(let a=0;a<i.length;a++){let c=i[a];for(let l=0;l<t.length;l++){let d=t[l];if(!(d.start>c.end)){if(c.end<d.start||d.end<c.start)continue;if(c.start<=d.start&&c.end>=d.end)s(d.end,c.end)||i.splice(a+1,0,{start:d.end,end:c.end,index:c.index}),c.end=d.start,d.start=0,d.end=0;else if(c.start>=d.start&&c.end<=d.end)s(c.end,d.end)||t.splice(l+1,0,{start:c.end,end:d.end,index:d.index}),d.end=c.start,c.start=0,c.end=0;else if(c.start<=d.start&&c.end<=d.end){let f=c.end;c.end=d.start,d.start=f}else if(c.start>=d.start&&c.end>=d.end){let f=d.end;d.end=c.start,c.start=f}else throw new Error}if(e.has(c.index)||e.set(c.index,[]),e.has(d.index)||e.set(d.index,[]),e.get(c.index).push(d.index),e.get(d.index).push(c.index),o(d)&&(t.splice(l,1),l--),o(c)){i.splice(a,1),a--;break}}}r(i),r(t);function r(a){for(let c=0;c<a.length;c++)o(a[c])&&(a.splice(c,1),c--)}function s(a,c){return Math.abs(c-a)<n}function o(a){return Math.abs(a.end-a.start)<n}}var uu=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let r=1/0,s=null;for(let c=0,l=e.length;c<l;c++){let d=e[c];if(o(d,t)&&o(d,n))continue;let f=a(d,t),p=a(d,n),g=Math.min(f,p);g<r&&(r=g,s=d)}return s;function o(c,l){let d=c.origin.distanceTo(l.origin)>1e-5;return c.direction.angleTo(l.direction)>1e-4||d}function a(c,l){let d=c.origin.distanceTo(l.origin),f=c.direction.angleTo(l.direction);return d/1e-5+f/1e-4}}};var mp=new P,gp=new P,du=new Be;function q_(i,t,e){let n=i.attributes,r=i.index,s=n.position,o=new Map,a=new Map,c=Array.from(t),l=new uu;for(let d=0,f=c.length;d<f;d++){let p=c[d],g=H_(p),_=W_(p),M=3*g+_,x=3*g+(_+1)%3;r&&(M=r.getX(M),x=r.getX(x)),mp.fromBufferAttribute(s,M),gp.fromBufferAttribute(s,x),V_(mp,gp,du);let y,S=l.findClosestRay(du);S===null&&(S=du.clone(),l.addRay(S)),a.has(S)||a.set(S,{forward:[],reverse:[],ray:S}),y=a.get(S);let m=pp(S,mp),h=pp(S,gp);m>h&&([m,h]=[h,m]),du.direction.dot(S.direction)<0?y.reverse.push({start:m,end:h,index:p}):y.forward.push({start:m,end:h,index:p})}return a.forEach(({forward:d,reverse:f},p)=>{X_(d,f,o,e),d.length===0&&f.length===0&&a.delete(p)}),{disjointConnectivityMap:o,fragmentMap:a}}var aT=new nt,_p=new P,cT=new fe,xp=["","",""],fu=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>~~(s/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>s%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:r,degenerateEpsilon:s}=this,o=e?m:S,a=new Map,{attributes:c}=t,l=e?Object.keys(c):null,d=t.index,f=c.position,p=yo(t),g=p,_=0;n&&(_=t.drawRange.start,t.drawRange.count!==1/0&&(p=~~(t.drawRange.count/3)));let M=this.data;(!M||M.length<3*g)&&(M=new Int32Array(3*g)),M.fill(-1);let x=0,y=new Set;for(let h=_,v=p*3+_;h<v;h+=3){let u=h;for(let w=0;w<3;w++){let b=u+w;d&&(b=d.getX(b)),xp[w]=o(b)}for(let w=0;w<3;w++){let b=(w+1)%3,A=xp[w],T=xp[b],E=`${T}_${A}`;if(a.has(E)){let R=u+w,C=a.get(E);M[R]=C,M[C]=R,a.delete(E),x+=2,y.delete(C)}else{let R=`${A}_${T}`,C=u+w;a.set(R,C),y.add(C)}}}if(r){let{fragmentMap:h,disjointConnectivityMap:v}=q_(t,y,s);y.clear(),h.forEach(({forward:u,reverse:w})=>{u.forEach(({index:b})=>y.add(b)),w.forEach(({index:b})=>y.add(b))}),this.unmatchedDisjointEdges=h,this.disjointConnections=v,x=p*3-y.size}this.matchedEdges=x,this.unmatchedEdges=y.size,this.data=M;function S(h){return _p.fromBufferAttribute(f,h),fp(_p)}function m(h){let v="";for(let u=0,w=l.length;u<w;u++){let b=c[l[u]],A;switch(b.itemSize){case 1:A=li(b.getX(h));break;case 2:A=B_(aT.fromBufferAttribute(b,h));break;case 3:A=fp(_p.fromBufferAttribute(b,h));break;case 4:A=z_(cT.fromBufferAttribute(b,h));break}v!==""&&(v+="|"),v+=A}return v}}};var qi=class extends $t{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new Nt,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,r=e.elements;for(let s=0;s<16;s++)if(n[s]!==r[s])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=hu(),r=t.index,s=t.attributes.position,o=r?`${r.uuid}_${r.count}_${r.version}`:"-1_-1_-1",a=`${s.uuid}_${s.count}_${s.version}`,c=`${t.uuid}_${o}_${a}`;if(this._hash===c)return;if(this._hash=c,n)for(let p in e){let g=e[p];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=k_(g.array)}t.boundsTree=new ci(t,{targetLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new fu),t.halfEdges.updateFrom(t);let l=yo(t);(!t.groupIndices||t.groupIndices.length!==l)&&(t.groupIndices=new Uint16Array(l));let d=t.groupIndices,f=t.groups;for(let p=0,g=f.length;p<g;p++){let{start:_,count:M}=f[p];for(let x=_/3,y=(_+M)/3;x<y;x++)d[x]=p}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var lT=Object.getOwnPropertyNames,Gn=(i,t)=>function(){return t||(0,i[lT(i)[0]])((t={exports:{}}).exports,t),t.exports},pu=Gn({"node_modules/binary-search-bounds/search-bounds.js"(i,t){"use strict";function e(c,l,d,f,p){for(var g=p+1;f<=p;){var _=f+p>>>1,M=c[_],x=d!==void 0?d(M,l):M-l;x>=0?(g=_,p=_-1):f=_+1}return g}function n(c,l,d,f,p){for(var g=p+1;f<=p;){var _=f+p>>>1,M=c[_],x=d!==void 0?d(M,l):M-l;x>0?(g=_,p=_-1):f=_+1}return g}function r(c,l,d,f,p){for(var g=f-1;f<=p;){var _=f+p>>>1,M=c[_],x=d!==void 0?d(M,l):M-l;x<0?(g=_,f=_+1):p=_-1}return g}function s(c,l,d,f,p){for(var g=f-1;f<=p;){var _=f+p>>>1,M=c[_],x=d!==void 0?d(M,l):M-l;x<=0?(g=_,f=_+1):p=_-1}return g}function o(c,l,d,f,p){for(;f<=p;){var g=f+p>>>1,_=c[g],M=d!==void 0?d(_,l):_-l;if(M===0)return g;M<=0?f=g+1:p=g-1}return-1}function a(c,l,d,f,p,g){return typeof d=="function"?g(c,l,d,f===void 0?0:f|0,p===void 0?c.length-1:p|0):g(c,l,void 0,d===void 0?0:d|0,f===void 0?c.length-1:f|0)}t.exports={ge:function(c,l,d,f,p){return a(c,l,d,f,p,e)},gt:function(c,l,d,f,p){return a(c,l,d,f,p,n)},lt:function(c,l,d,f,p){return a(c,l,d,f,p,r)},le:function(c,l,d,f,p){return a(c,l,d,f,p,s)},eq:function(c,l,d,f,p){return a(c,l,d,f,p,o)}}}}),yp=Gn({"node_modules/two-product/two-product.js"(i,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(r,s,o){var a=r*s,c=e*r,l=c-r,d=c-l,f=r-d,p=e*s,g=p-s,_=p-g,M=s-_,x=a-d*_,y=x-f*_,S=y-d*M,m=f*M-S;return o?(o[0]=m,o[1]=a,o):[m,a]}}}),Y_=Gn({"node_modules/robust-sum/robust-sum.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,d=r-c,f=d+l;return f?[f,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],s[0]);var c=o+a,l=new Array(c),d=0,f=0,p=0,g=Math.abs,_=r[f],M=g(_),x=s[p],y=g(x),S,m;M<y?(m=_,f+=1,f<o&&(_=r[f],M=g(_))):(m=x,p+=1,p<a&&(x=s[p],y=g(x))),f<o&&M<y||p>=a?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=s[p],y=g(x)));for(var h=S+m,v=h-S,u=m-v,w=u,b=h,A,T,E,R,C;f<o&&p<a;)M<y?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=s[p],y=g(x))),m=w,h=S+m,v=h-S,u=m-v,u&&(l[d++]=u),A=b+h,T=A-b,E=A-T,R=h-T,C=b-E,w=C+R,b=A;for(;f<o;)S=_,m=w,h=S+m,v=h-S,u=m-v,u&&(l[d++]=u),A=b+h,T=A-b,E=A-T,R=h-T,C=b-E,w=C+R,b=A,f+=1,f<o&&(_=r[f]);for(;p<a;)S=x,m=w,h=S+m,v=h-S,u=m-v,u&&(l[d++]=u),A=b+h,T=A-b,E=A-T,R=h-T,C=b-E,w=C+R,b=A,p+=1,p<a&&(x=s[p]);return w&&(l[d++]=w),b&&(l[d++]=b),d||(l[d++]=0),l.length=d,l}}}),hT=Gn({"node_modules/two-sum/two-sum.js"(i,t){"use strict";t.exports=e;function e(n,r,s){var o=n+r,a=o-n,c=o-a,l=r-a,d=n-c;return s?(s[0]=d+l,s[1]=o,s):[d+l,o]}}}),Z_=Gn({"node_modules/robust-scale/robust-scale.js"(i,t){"use strict";var e=yp(),n=hT();t.exports=r;function r(s,o){var a=s.length;if(a===1){var c=e(s[0],o);return c[0]?c:[c[1]]}var l=new Array(2*a),d=[.1,.1],f=[.1,.1],p=0;e(s[0],o,d),d[0]&&(l[p++]=d[0]);for(var g=1;g<a;++g){e(s[g],o,f);var _=d[1];n(_,f[0],d),d[0]&&(l[p++]=d[0]);var M=f[1],x=d[1],y=M+x,S=y-M,m=x-S;d[1]=y,m&&(l[p++]=m)}return d[1]&&(l[p++]=d[1]),p===0&&(l[p++]=0),l.length=p,l}}}),J_=Gn({"node_modules/robust-subtract/robust-diff.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,d=r-c,f=d+l;return f?[f,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],-s[0]);var c=o+a,l=new Array(c),d=0,f=0,p=0,g=Math.abs,_=r[f],M=g(_),x=-s[p],y=g(x),S,m;M<y?(m=_,f+=1,f<o&&(_=r[f],M=g(_))):(m=x,p+=1,p<a&&(x=-s[p],y=g(x))),f<o&&M<y||p>=a?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=-s[p],y=g(x)));for(var h=S+m,v=h-S,u=m-v,w=u,b=h,A,T,E,R,C;f<o&&p<a;)M<y?(S=_,f+=1,f<o&&(_=r[f],M=g(_))):(S=x,p+=1,p<a&&(x=-s[p],y=g(x))),m=w,h=S+m,v=h-S,u=m-v,u&&(l[d++]=u),A=b+h,T=A-b,E=A-T,R=h-T,C=b-E,w=C+R,b=A;for(;f<o;)S=_,m=w,h=S+m,v=h-S,u=m-v,u&&(l[d++]=u),A=b+h,T=A-b,E=A-T,R=h-T,C=b-E,w=C+R,b=A,f+=1,f<o&&(_=r[f]);for(;p<a;)S=x,m=w,h=S+m,v=h-S,u=m-v,u&&(l[d++]=u),A=b+h,T=A-b,E=A-T,R=h-T,C=b-E,w=C+R,b=A,p+=1,p<a&&(x=-s[p]);return w&&(l[d++]=w),b&&(l[d++]=b),d||(l[d++]=0),l.length=d,l}}}),uT=Gn({"node_modules/robust-orientation/orientation.js"(i,t){"use strict";var e=yp(),n=Y_(),r=Z_(),s=J_(),o=5,a=11102230246251565e-32,c=(3+16*a)*a,l=(7+56*a)*a;function d(h,v,u,w){return function(A,T,E){var R=h(h(v(T[1],E[0]),v(-E[1],T[0])),h(v(A[1],T[0]),v(-T[1],A[0]))),C=h(v(A[1],E[0]),v(-E[1],A[0])),L=w(R,C);return L[L.length-1]}}function f(h,v,u,w){return function(A,T,E,R){var C=h(h(u(h(v(E[1],R[0]),v(-R[1],E[0])),T[2]),h(u(h(v(T[1],R[0]),v(-R[1],T[0])),-E[2]),u(h(v(T[1],E[0]),v(-E[1],T[0])),R[2]))),h(u(h(v(T[1],R[0]),v(-R[1],T[0])),A[2]),h(u(h(v(A[1],R[0]),v(-R[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),R[2])))),L=h(h(u(h(v(E[1],R[0]),v(-R[1],E[0])),A[2]),h(u(h(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),u(h(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),h(u(h(v(T[1],E[0]),v(-E[1],T[0])),A[2]),h(u(h(v(A[1],E[0]),v(-E[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),E[2])))),U=w(C,L);return U[U.length-1]}}function p(h,v,u,w){return function(A,T,E,R,C){var L=h(h(h(u(h(u(h(v(R[1],C[0]),v(-C[1],R[0])),E[2]),h(u(h(v(E[1],C[0]),v(-C[1],E[0])),-R[2]),u(h(v(E[1],R[0]),v(-R[1],E[0])),C[2]))),T[3]),h(u(h(u(h(v(R[1],C[0]),v(-C[1],R[0])),T[2]),h(u(h(v(T[1],C[0]),v(-C[1],T[0])),-R[2]),u(h(v(T[1],R[0]),v(-R[1],T[0])),C[2]))),-E[3]),u(h(u(h(v(E[1],C[0]),v(-C[1],E[0])),T[2]),h(u(h(v(T[1],C[0]),v(-C[1],T[0])),-E[2]),u(h(v(T[1],E[0]),v(-E[1],T[0])),C[2]))),R[3]))),h(u(h(u(h(v(E[1],R[0]),v(-R[1],E[0])),T[2]),h(u(h(v(T[1],R[0]),v(-R[1],T[0])),-E[2]),u(h(v(T[1],E[0]),v(-E[1],T[0])),R[2]))),-C[3]),h(u(h(u(h(v(R[1],C[0]),v(-C[1],R[0])),T[2]),h(u(h(v(T[1],C[0]),v(-C[1],T[0])),-R[2]),u(h(v(T[1],R[0]),v(-R[1],T[0])),C[2]))),A[3]),u(h(u(h(v(R[1],C[0]),v(-C[1],R[0])),A[2]),h(u(h(v(A[1],C[0]),v(-C[1],A[0])),-R[2]),u(h(v(A[1],R[0]),v(-R[1],A[0])),C[2]))),-T[3])))),h(h(u(h(u(h(v(T[1],C[0]),v(-C[1],T[0])),A[2]),h(u(h(v(A[1],C[0]),v(-C[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),C[2]))),R[3]),h(u(h(u(h(v(T[1],R[0]),v(-R[1],T[0])),A[2]),h(u(h(v(A[1],R[0]),v(-R[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),R[2]))),-C[3]),u(h(u(h(v(E[1],R[0]),v(-R[1],E[0])),T[2]),h(u(h(v(T[1],R[0]),v(-R[1],T[0])),-E[2]),u(h(v(T[1],E[0]),v(-E[1],T[0])),R[2]))),A[3]))),h(u(h(u(h(v(E[1],R[0]),v(-R[1],E[0])),A[2]),h(u(h(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),u(h(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),-T[3]),h(u(h(u(h(v(T[1],R[0]),v(-R[1],T[0])),A[2]),h(u(h(v(A[1],R[0]),v(-R[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),R[2]))),E[3]),u(h(u(h(v(T[1],E[0]),v(-E[1],T[0])),A[2]),h(u(h(v(A[1],E[0]),v(-E[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),E[2]))),-R[3]))))),U=h(h(h(u(h(u(h(v(R[1],C[0]),v(-C[1],R[0])),E[2]),h(u(h(v(E[1],C[0]),v(-C[1],E[0])),-R[2]),u(h(v(E[1],R[0]),v(-R[1],E[0])),C[2]))),A[3]),u(h(u(h(v(R[1],C[0]),v(-C[1],R[0])),A[2]),h(u(h(v(A[1],C[0]),v(-C[1],A[0])),-R[2]),u(h(v(A[1],R[0]),v(-R[1],A[0])),C[2]))),-E[3])),h(u(h(u(h(v(E[1],C[0]),v(-C[1],E[0])),A[2]),h(u(h(v(A[1],C[0]),v(-C[1],A[0])),-E[2]),u(h(v(A[1],E[0]),v(-E[1],A[0])),C[2]))),R[3]),u(h(u(h(v(E[1],R[0]),v(-R[1],E[0])),A[2]),h(u(h(v(A[1],R[0]),v(-R[1],A[0])),-E[2]),u(h(v(A[1],E[0]),v(-E[1],A[0])),R[2]))),-C[3]))),h(h(u(h(u(h(v(E[1],C[0]),v(-C[1],E[0])),T[2]),h(u(h(v(T[1],C[0]),v(-C[1],T[0])),-E[2]),u(h(v(T[1],E[0]),v(-E[1],T[0])),C[2]))),A[3]),u(h(u(h(v(E[1],C[0]),v(-C[1],E[0])),A[2]),h(u(h(v(A[1],C[0]),v(-C[1],A[0])),-E[2]),u(h(v(A[1],E[0]),v(-E[1],A[0])),C[2]))),-T[3])),h(u(h(u(h(v(T[1],C[0]),v(-C[1],T[0])),A[2]),h(u(h(v(A[1],C[0]),v(-C[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),C[2]))),E[3]),u(h(u(h(v(T[1],E[0]),v(-E[1],T[0])),A[2]),h(u(h(v(A[1],E[0]),v(-E[1],A[0])),-T[2]),u(h(v(A[1],T[0]),v(-T[1],A[0])),E[2]))),-C[3])))),O=w(L,U);return O[O.length-1]}}function g(h){var v=h===3?d:h===4?f:p;return v(n,e,r,s)}var _=g(3),M=g(4),x=[function(){return 0},function(){return 0},function(v,u){return u[0]-v[0]},function(v,u,w){var b=(v[1]-w[1])*(u[0]-w[0]),A=(v[0]-w[0])*(u[1]-w[1]),T=b-A,E;if(b>0){if(A<=0)return T;E=b+A}else if(b<0){if(A>=0)return T;E=-(b+A)}else return T;var R=c*E;return T>=R||T<=-R?T:_(v,u,w)},function(v,u,w,b){var A=v[0]-b[0],T=u[0]-b[0],E=w[0]-b[0],R=v[1]-b[1],C=u[1]-b[1],L=w[1]-b[1],U=v[2]-b[2],O=u[2]-b[2],F=w[2]-b[2],W=T*L,z=E*C,J=E*R,X=A*L,at=A*C,mt=T*R,G=U*(W-z)+O*(J-X)+F*(at-mt),tt=(Math.abs(W)+Math.abs(z))*Math.abs(U)+(Math.abs(J)+Math.abs(X))*Math.abs(O)+(Math.abs(at)+Math.abs(mt))*Math.abs(F),gt=l*tt;return G>gt||-G>gt?G:M(v,u,w,b)}];function y(h){var v=x[h.length];return v||(v=x[h.length]=g(h.length)),v.apply(void 0,h)}function S(h,v,u,w,b,A,T){return function(R,C,L,U,O){switch(arguments.length){case 0:case 1:return 0;case 2:return w(R,C);case 3:return b(R,C,L);case 4:return A(R,C,L,U);case 5:return T(R,C,L,U,O)}for(var F=new Array(arguments.length),W=0;W<arguments.length;++W)F[W]=arguments[W];return h(F)}}function m(){for(;x.length<=o;)x.push(g(x.length));t.exports=S.apply(void 0,[y].concat(x));for(var h=0;h<=o;++h)t.exports[h]=x[h]}m()}}),dT=Gn({"node_modules/cdt2d/lib/monotone.js"(i,t){"use strict";var e=pu(),n=uT()[3],r=0,s=1,o=2;t.exports=M;function a(x,y,S,m,h){this.a=x,this.b=y,this.idx=S,this.lowerIds=m,this.upperIds=h}function c(x,y,S,m){this.a=x,this.b=y,this.type=S,this.idx=m}function l(x,y){var S=x.a[0]-y.a[0]||x.a[1]-y.a[1]||x.type-y.type;return S||x.type!==r&&(S=n(x.a,x.b,y.b),S)?S:x.idx-y.idx}function d(x,y){return n(x.a,x.b,y)}function f(x,y,S,m,h){for(var v=e.lt(y,m,d),u=e.gt(y,m,d),w=v;w<u;++w){for(var b=y[w],A=b.lowerIds,E=A.length;E>1&&n(S[A[E-2]],S[A[E-1]],m)>0;)x.push([A[E-1],A[E-2],h]),E-=1;A.length=E,A.push(h);for(var T=b.upperIds,E=T.length;E>1&&n(S[T[E-2]],S[T[E-1]],m)<0;)x.push([T[E-2],T[E-1],h]),E-=1;T.length=E,T.push(h)}}function p(x,y){var S;return x.a[0]<y.a[0]?S=n(x.a,x.b,y.a):S=n(y.b,y.a,x.a),S||(y.b[0]<x.b[0]?S=n(x.a,x.b,y.b):S=n(y.b,y.a,x.b),S||x.idx-y.idx)}function g(x,y,S){var m=e.le(x,S,p),h=x[m],v=h.upperIds,u=v[v.length-1];h.upperIds=[u],x.splice(m+1,0,new a(S.a,S.b,S.idx,[u],v))}function _(x,y,S){var m=S.a;S.a=S.b,S.b=m;var h=e.eq(x,S,p),v=x[h],u=x[h-1];u.upperIds=v.upperIds,x.splice(h,1)}function M(x,y){for(var S=x.length,m=y.length,h=[],v=0;v<S;++v)h.push(new c(x[v],null,r,v));for(var v=0;v<m;++v){var u=y[v],w=x[u[0]],b=x[u[1]];w[0]<b[0]?h.push(new c(w,b,o,v),new c(b,w,s,v)):w[0]>b[0]&&h.push(new c(b,w,o,v),new c(w,b,s,v))}h.sort(l);for(var A=h[0].a[0]-(1+Math.abs(h[0].a[0]))*Math.pow(2,-52),T=[new a([A,1],[A,0],-1,[],[],[],[])],E=[],v=0,R=h.length;v<R;++v){var C=h[v],L=C.type;L===r?f(E,T,x,C.a,C.idx):L===o?g(T,x,C):_(T,x,C)}return E}}}),fT=Gn({"node_modules/cdt2d/lib/triangulation.js"(i,t){"use strict";var e=pu();t.exports=o;function n(a,c){this.stars=a,this.edges=c}var r=n.prototype;function s(a,c,l){for(var d=1,f=a.length;d<f;d+=2)if(a[d-1]===c&&a[d]===l){a[d-1]=a[f-2],a[d]=a[f-1],a.length=f-2;return}}r.isConstraint=(function(){var a=[0,0];function c(l,d){return l[0]-d[0]||l[1]-d[1]}return function(l,d){return a[0]=Math.min(l,d),a[1]=Math.max(l,d),e.eq(this.edges,a,c)>=0}})(),r.removeTriangle=function(a,c,l){var d=this.stars;s(d[a],c,l),s(d[c],l,a),s(d[l],a,c)},r.addTriangle=function(a,c,l){var d=this.stars;d[a].push(c,l),d[c].push(l,a),d[l].push(a,c)},r.opposite=function(a,c){for(var l=this.stars[c],d=1,f=l.length;d<f;d+=2)if(l[d]===a)return l[d-1];return-1},r.flip=function(a,c){var l=this.opposite(a,c),d=this.opposite(c,a);this.removeTriangle(a,c,l),this.removeTriangle(c,a,d),this.addTriangle(a,d,l),this.addTriangle(c,l,d)},r.edges=function(){for(var a=this.stars,c=[],l=0,d=a.length;l<d;++l)for(var f=a[l],p=0,g=f.length;p<g;p+=2)c.push([f[p],f[p+1]]);return c},r.cells=function(){for(var a=this.stars,c=[],l=0,d=a.length;l<d;++l)for(var f=a[l],p=0,g=f.length;p<g;p+=2){var _=f[p],M=f[p+1];l<Math.min(_,M)&&c.push([l,_,M])}return c};function o(a,c){for(var l=new Array(a),d=0;d<a;++d)l[d]=[];return new n(l,c)}}}),pT=Gn({"node_modules/robust-in-sphere/in-sphere.js"(i,t){"use strict";var e=yp(),n=Y_(),r=J_(),s=Z_(),o=6;function a(m){var h=m===3?f:m===4?p:m===5?g:_;return h(n,r,e,s)}function c(){return 0}function l(){return 0}function d(){return 0}function f(m,h,v,u){function w(b,A,T){var E=v(b[0],b[0]),R=u(E,A[0]),C=u(E,T[0]),L=v(A[0],A[0]),U=u(L,b[0]),O=u(L,T[0]),F=v(T[0],T[0]),W=u(F,b[0]),z=u(F,A[0]),J=m(h(z,O),h(U,R)),X=h(W,C),at=h(J,X);return at[at.length-1]}return w}function p(m,h,v,u){function w(b,A,T,E){var R=m(v(b[0],b[0]),v(b[1],b[1])),C=u(R,A[0]),L=u(R,T[0]),U=u(R,E[0]),O=m(v(A[0],A[0]),v(A[1],A[1])),F=u(O,b[0]),W=u(O,T[0]),z=u(O,E[0]),J=m(v(T[0],T[0]),v(T[1],T[1])),X=u(J,b[0]),at=u(J,A[0]),mt=u(J,E[0]),G=m(v(E[0],E[0]),v(E[1],E[1])),tt=u(G,b[0]),gt=u(G,A[0]),_t=u(G,T[0]),ct=m(m(u(h(_t,mt),A[1]),m(u(h(gt,z),-T[1]),u(h(at,W),E[1]))),m(u(h(gt,z),b[1]),m(u(h(tt,U),-A[1]),u(h(F,C),E[1])))),pt=m(m(u(h(_t,mt),b[1]),m(u(h(tt,U),-T[1]),u(h(X,L),E[1]))),m(u(h(at,W),b[1]),m(u(h(X,L),-A[1]),u(h(F,C),T[1])))),$=h(ct,pt);return $[$.length-1]}return w}function g(m,h,v,u){function w(b,A,T,E,R){var C=m(v(b[0],b[0]),m(v(b[1],b[1]),v(b[2],b[2]))),L=u(C,A[0]),U=u(C,T[0]),O=u(C,E[0]),F=u(C,R[0]),W=m(v(A[0],A[0]),m(v(A[1],A[1]),v(A[2],A[2]))),z=u(W,b[0]),J=u(W,T[0]),X=u(W,E[0]),at=u(W,R[0]),mt=m(v(T[0],T[0]),m(v(T[1],T[1]),v(T[2],T[2]))),G=u(mt,b[0]),tt=u(mt,A[0]),gt=u(mt,E[0]),_t=u(mt,R[0]),ct=m(v(E[0],E[0]),m(v(E[1],E[1]),v(E[2],E[2]))),pt=u(ct,b[0]),$=u(ct,A[0]),ut=u(ct,T[0]),Rt=u(ct,R[0]),it=m(v(R[0],R[0]),m(v(R[1],R[1]),v(R[2],R[2]))),H=u(it,b[0]),K=u(it,A[0]),Q=u(it,T[0]),lt=u(it,E[0]),ft=m(m(m(u(m(u(h(lt,Rt),T[1]),m(u(h(Q,_t),-E[1]),u(h(ut,gt),R[1]))),A[2]),m(u(m(u(h(lt,Rt),A[1]),m(u(h(K,at),-E[1]),u(h($,X),R[1]))),-T[2]),u(m(u(h(Q,_t),A[1]),m(u(h(K,at),-T[1]),u(h(tt,J),R[1]))),E[2]))),m(u(m(u(h(ut,gt),A[1]),m(u(h($,X),-T[1]),u(h(tt,J),E[1]))),-R[2]),m(u(m(u(h(lt,Rt),A[1]),m(u(h(K,at),-E[1]),u(h($,X),R[1]))),b[2]),u(m(u(h(lt,Rt),b[1]),m(u(h(H,F),-E[1]),u(h(pt,O),R[1]))),-A[2])))),m(m(u(m(u(h(K,at),b[1]),m(u(h(H,F),-A[1]),u(h(z,L),R[1]))),E[2]),m(u(m(u(h($,X),b[1]),m(u(h(pt,O),-A[1]),u(h(z,L),E[1]))),-R[2]),u(m(u(h(ut,gt),A[1]),m(u(h($,X),-T[1]),u(h(tt,J),E[1]))),b[2]))),m(u(m(u(h(ut,gt),b[1]),m(u(h(pt,O),-T[1]),u(h(G,U),E[1]))),-A[2]),m(u(m(u(h($,X),b[1]),m(u(h(pt,O),-A[1]),u(h(z,L),E[1]))),T[2]),u(m(u(h(tt,J),b[1]),m(u(h(G,U),-A[1]),u(h(z,L),T[1]))),-E[2]))))),Mt=m(m(m(u(m(u(h(lt,Rt),T[1]),m(u(h(Q,_t),-E[1]),u(h(ut,gt),R[1]))),b[2]),u(m(u(h(lt,Rt),b[1]),m(u(h(H,F),-E[1]),u(h(pt,O),R[1]))),-T[2])),m(u(m(u(h(Q,_t),b[1]),m(u(h(H,F),-T[1]),u(h(G,U),R[1]))),E[2]),u(m(u(h(ut,gt),b[1]),m(u(h(pt,O),-T[1]),u(h(G,U),E[1]))),-R[2]))),m(m(u(m(u(h(Q,_t),A[1]),m(u(h(K,at),-T[1]),u(h(tt,J),R[1]))),b[2]),u(m(u(h(Q,_t),b[1]),m(u(h(H,F),-T[1]),u(h(G,U),R[1]))),-A[2])),m(u(m(u(h(K,at),b[1]),m(u(h(H,F),-A[1]),u(h(z,L),R[1]))),T[2]),u(m(u(h(tt,J),b[1]),m(u(h(G,U),-A[1]),u(h(z,L),T[1]))),-R[2])))),xt=h(ft,Mt);return xt[xt.length-1]}return w}function _(m,h,v,u){function w(b,A,T,E,R,C){var L=m(m(v(b[0],b[0]),v(b[1],b[1])),m(v(b[2],b[2]),v(b[3],b[3]))),U=u(L,A[0]),O=u(L,T[0]),F=u(L,E[0]),W=u(L,R[0]),z=u(L,C[0]),J=m(m(v(A[0],A[0]),v(A[1],A[1])),m(v(A[2],A[2]),v(A[3],A[3]))),X=u(J,b[0]),at=u(J,T[0]),mt=u(J,E[0]),G=u(J,R[0]),tt=u(J,C[0]),gt=m(m(v(T[0],T[0]),v(T[1],T[1])),m(v(T[2],T[2]),v(T[3],T[3]))),_t=u(gt,b[0]),ct=u(gt,A[0]),pt=u(gt,E[0]),$=u(gt,R[0]),ut=u(gt,C[0]),Rt=m(m(v(E[0],E[0]),v(E[1],E[1])),m(v(E[2],E[2]),v(E[3],E[3]))),it=u(Rt,b[0]),H=u(Rt,A[0]),K=u(Rt,T[0]),Q=u(Rt,R[0]),lt=u(Rt,C[0]),ft=m(m(v(R[0],R[0]),v(R[1],R[1])),m(v(R[2],R[2]),v(R[3],R[3]))),Mt=u(ft,b[0]),xt=u(ft,A[0]),Ut=u(ft,T[0]),Ft=u(ft,E[0]),Ot=u(ft,C[0]),V=m(m(v(C[0],C[0]),v(C[1],C[1])),m(v(C[2],C[2]),v(C[3],C[3]))),te=u(V,b[0]),Bt=u(V,A[0]),Wt=u(V,T[0]),dt=u(V,E[0]),jt=u(V,R[0]),zt=m(m(m(u(m(m(u(m(u(h(jt,Ot),E[1]),m(u(h(dt,lt),-R[1]),u(h(Ft,Q),C[1]))),T[2]),u(m(u(h(jt,Ot),T[1]),m(u(h(Wt,ut),-R[1]),u(h(Ut,$),C[1]))),-E[2])),m(u(m(u(h(dt,lt),T[1]),m(u(h(Wt,ut),-E[1]),u(h(K,pt),C[1]))),R[2]),u(m(u(h(Ft,Q),T[1]),m(u(h(Ut,$),-E[1]),u(h(K,pt),R[1]))),-C[2]))),A[3]),m(u(m(m(u(m(u(h(jt,Ot),E[1]),m(u(h(dt,lt),-R[1]),u(h(Ft,Q),C[1]))),A[2]),u(m(u(h(jt,Ot),A[1]),m(u(h(Bt,tt),-R[1]),u(h(xt,G),C[1]))),-E[2])),m(u(m(u(h(dt,lt),A[1]),m(u(h(Bt,tt),-E[1]),u(h(H,mt),C[1]))),R[2]),u(m(u(h(Ft,Q),A[1]),m(u(h(xt,G),-E[1]),u(h(H,mt),R[1]))),-C[2]))),-T[3]),u(m(m(u(m(u(h(jt,Ot),T[1]),m(u(h(Wt,ut),-R[1]),u(h(Ut,$),C[1]))),A[2]),u(m(u(h(jt,Ot),A[1]),m(u(h(Bt,tt),-R[1]),u(h(xt,G),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),A[1]),m(u(h(Bt,tt),-T[1]),u(h(ct,at),C[1]))),R[2]),u(m(u(h(Ut,$),A[1]),m(u(h(xt,G),-T[1]),u(h(ct,at),R[1]))),-C[2]))),E[3]))),m(m(u(m(m(u(m(u(h(dt,lt),T[1]),m(u(h(Wt,ut),-E[1]),u(h(K,pt),C[1]))),A[2]),u(m(u(h(dt,lt),A[1]),m(u(h(Bt,tt),-E[1]),u(h(H,mt),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),A[1]),m(u(h(Bt,tt),-T[1]),u(h(ct,at),C[1]))),E[2]),u(m(u(h(K,pt),A[1]),m(u(h(H,mt),-T[1]),u(h(ct,at),E[1]))),-C[2]))),-R[3]),u(m(m(u(m(u(h(Ft,Q),T[1]),m(u(h(Ut,$),-E[1]),u(h(K,pt),R[1]))),A[2]),u(m(u(h(Ft,Q),A[1]),m(u(h(xt,G),-E[1]),u(h(H,mt),R[1]))),-T[2])),m(u(m(u(h(Ut,$),A[1]),m(u(h(xt,G),-T[1]),u(h(ct,at),R[1]))),E[2]),u(m(u(h(K,pt),A[1]),m(u(h(H,mt),-T[1]),u(h(ct,at),E[1]))),-R[2]))),C[3])),m(u(m(m(u(m(u(h(jt,Ot),E[1]),m(u(h(dt,lt),-R[1]),u(h(Ft,Q),C[1]))),A[2]),u(m(u(h(jt,Ot),A[1]),m(u(h(Bt,tt),-R[1]),u(h(xt,G),C[1]))),-E[2])),m(u(m(u(h(dt,lt),A[1]),m(u(h(Bt,tt),-E[1]),u(h(H,mt),C[1]))),R[2]),u(m(u(h(Ft,Q),A[1]),m(u(h(xt,G),-E[1]),u(h(H,mt),R[1]))),-C[2]))),b[3]),u(m(m(u(m(u(h(jt,Ot),E[1]),m(u(h(dt,lt),-R[1]),u(h(Ft,Q),C[1]))),b[2]),u(m(u(h(jt,Ot),b[1]),m(u(h(te,z),-R[1]),u(h(Mt,W),C[1]))),-E[2])),m(u(m(u(h(dt,lt),b[1]),m(u(h(te,z),-E[1]),u(h(it,F),C[1]))),R[2]),u(m(u(h(Ft,Q),b[1]),m(u(h(Mt,W),-E[1]),u(h(it,F),R[1]))),-C[2]))),-A[3])))),m(m(m(u(m(m(u(m(u(h(jt,Ot),A[1]),m(u(h(Bt,tt),-R[1]),u(h(xt,G),C[1]))),b[2]),u(m(u(h(jt,Ot),b[1]),m(u(h(te,z),-R[1]),u(h(Mt,W),C[1]))),-A[2])),m(u(m(u(h(Bt,tt),b[1]),m(u(h(te,z),-A[1]),u(h(X,U),C[1]))),R[2]),u(m(u(h(xt,G),b[1]),m(u(h(Mt,W),-A[1]),u(h(X,U),R[1]))),-C[2]))),E[3]),u(m(m(u(m(u(h(dt,lt),A[1]),m(u(h(Bt,tt),-E[1]),u(h(H,mt),C[1]))),b[2]),u(m(u(h(dt,lt),b[1]),m(u(h(te,z),-E[1]),u(h(it,F),C[1]))),-A[2])),m(u(m(u(h(Bt,tt),b[1]),m(u(h(te,z),-A[1]),u(h(X,U),C[1]))),E[2]),u(m(u(h(H,mt),b[1]),m(u(h(it,F),-A[1]),u(h(X,U),E[1]))),-C[2]))),-R[3])),m(u(m(m(u(m(u(h(Ft,Q),A[1]),m(u(h(xt,G),-E[1]),u(h(H,mt),R[1]))),b[2]),u(m(u(h(Ft,Q),b[1]),m(u(h(Mt,W),-E[1]),u(h(it,F),R[1]))),-A[2])),m(u(m(u(h(xt,G),b[1]),m(u(h(Mt,W),-A[1]),u(h(X,U),R[1]))),E[2]),u(m(u(h(H,mt),b[1]),m(u(h(it,F),-A[1]),u(h(X,U),E[1]))),-R[2]))),C[3]),u(m(m(u(m(u(h(dt,lt),T[1]),m(u(h(Wt,ut),-E[1]),u(h(K,pt),C[1]))),A[2]),u(m(u(h(dt,lt),A[1]),m(u(h(Bt,tt),-E[1]),u(h(H,mt),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),A[1]),m(u(h(Bt,tt),-T[1]),u(h(ct,at),C[1]))),E[2]),u(m(u(h(K,pt),A[1]),m(u(h(H,mt),-T[1]),u(h(ct,at),E[1]))),-C[2]))),b[3]))),m(m(u(m(m(u(m(u(h(dt,lt),T[1]),m(u(h(Wt,ut),-E[1]),u(h(K,pt),C[1]))),b[2]),u(m(u(h(dt,lt),b[1]),m(u(h(te,z),-E[1]),u(h(it,F),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),b[1]),m(u(h(te,z),-T[1]),u(h(_t,O),C[1]))),E[2]),u(m(u(h(K,pt),b[1]),m(u(h(it,F),-T[1]),u(h(_t,O),E[1]))),-C[2]))),-A[3]),u(m(m(u(m(u(h(dt,lt),A[1]),m(u(h(Bt,tt),-E[1]),u(h(H,mt),C[1]))),b[2]),u(m(u(h(dt,lt),b[1]),m(u(h(te,z),-E[1]),u(h(it,F),C[1]))),-A[2])),m(u(m(u(h(Bt,tt),b[1]),m(u(h(te,z),-A[1]),u(h(X,U),C[1]))),E[2]),u(m(u(h(H,mt),b[1]),m(u(h(it,F),-A[1]),u(h(X,U),E[1]))),-C[2]))),T[3])),m(u(m(m(u(m(u(h(Wt,ut),A[1]),m(u(h(Bt,tt),-T[1]),u(h(ct,at),C[1]))),b[2]),u(m(u(h(Wt,ut),b[1]),m(u(h(te,z),-T[1]),u(h(_t,O),C[1]))),-A[2])),m(u(m(u(h(Bt,tt),b[1]),m(u(h(te,z),-A[1]),u(h(X,U),C[1]))),T[2]),u(m(u(h(ct,at),b[1]),m(u(h(_t,O),-A[1]),u(h(X,U),T[1]))),-C[2]))),-E[3]),u(m(m(u(m(u(h(K,pt),A[1]),m(u(h(H,mt),-T[1]),u(h(ct,at),E[1]))),b[2]),u(m(u(h(K,pt),b[1]),m(u(h(it,F),-T[1]),u(h(_t,O),E[1]))),-A[2])),m(u(m(u(h(H,mt),b[1]),m(u(h(it,F),-A[1]),u(h(X,U),E[1]))),T[2]),u(m(u(h(ct,at),b[1]),m(u(h(_t,O),-A[1]),u(h(X,U),T[1]))),-E[2]))),C[3]))))),qt=m(m(m(u(m(m(u(m(u(h(jt,Ot),E[1]),m(u(h(dt,lt),-R[1]),u(h(Ft,Q),C[1]))),T[2]),u(m(u(h(jt,Ot),T[1]),m(u(h(Wt,ut),-R[1]),u(h(Ut,$),C[1]))),-E[2])),m(u(m(u(h(dt,lt),T[1]),m(u(h(Wt,ut),-E[1]),u(h(K,pt),C[1]))),R[2]),u(m(u(h(Ft,Q),T[1]),m(u(h(Ut,$),-E[1]),u(h(K,pt),R[1]))),-C[2]))),b[3]),m(u(m(m(u(m(u(h(jt,Ot),E[1]),m(u(h(dt,lt),-R[1]),u(h(Ft,Q),C[1]))),b[2]),u(m(u(h(jt,Ot),b[1]),m(u(h(te,z),-R[1]),u(h(Mt,W),C[1]))),-E[2])),m(u(m(u(h(dt,lt),b[1]),m(u(h(te,z),-E[1]),u(h(it,F),C[1]))),R[2]),u(m(u(h(Ft,Q),b[1]),m(u(h(Mt,W),-E[1]),u(h(it,F),R[1]))),-C[2]))),-T[3]),u(m(m(u(m(u(h(jt,Ot),T[1]),m(u(h(Wt,ut),-R[1]),u(h(Ut,$),C[1]))),b[2]),u(m(u(h(jt,Ot),b[1]),m(u(h(te,z),-R[1]),u(h(Mt,W),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),b[1]),m(u(h(te,z),-T[1]),u(h(_t,O),C[1]))),R[2]),u(m(u(h(Ut,$),b[1]),m(u(h(Mt,W),-T[1]),u(h(_t,O),R[1]))),-C[2]))),E[3]))),m(m(u(m(m(u(m(u(h(dt,lt),T[1]),m(u(h(Wt,ut),-E[1]),u(h(K,pt),C[1]))),b[2]),u(m(u(h(dt,lt),b[1]),m(u(h(te,z),-E[1]),u(h(it,F),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),b[1]),m(u(h(te,z),-T[1]),u(h(_t,O),C[1]))),E[2]),u(m(u(h(K,pt),b[1]),m(u(h(it,F),-T[1]),u(h(_t,O),E[1]))),-C[2]))),-R[3]),u(m(m(u(m(u(h(Ft,Q),T[1]),m(u(h(Ut,$),-E[1]),u(h(K,pt),R[1]))),b[2]),u(m(u(h(Ft,Q),b[1]),m(u(h(Mt,W),-E[1]),u(h(it,F),R[1]))),-T[2])),m(u(m(u(h(Ut,$),b[1]),m(u(h(Mt,W),-T[1]),u(h(_t,O),R[1]))),E[2]),u(m(u(h(K,pt),b[1]),m(u(h(it,F),-T[1]),u(h(_t,O),E[1]))),-R[2]))),C[3])),m(u(m(m(u(m(u(h(jt,Ot),T[1]),m(u(h(Wt,ut),-R[1]),u(h(Ut,$),C[1]))),A[2]),u(m(u(h(jt,Ot),A[1]),m(u(h(Bt,tt),-R[1]),u(h(xt,G),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),A[1]),m(u(h(Bt,tt),-T[1]),u(h(ct,at),C[1]))),R[2]),u(m(u(h(Ut,$),A[1]),m(u(h(xt,G),-T[1]),u(h(ct,at),R[1]))),-C[2]))),b[3]),u(m(m(u(m(u(h(jt,Ot),T[1]),m(u(h(Wt,ut),-R[1]),u(h(Ut,$),C[1]))),b[2]),u(m(u(h(jt,Ot),b[1]),m(u(h(te,z),-R[1]),u(h(Mt,W),C[1]))),-T[2])),m(u(m(u(h(Wt,ut),b[1]),m(u(h(te,z),-T[1]),u(h(_t,O),C[1]))),R[2]),u(m(u(h(Ut,$),b[1]),m(u(h(Mt,W),-T[1]),u(h(_t,O),R[1]))),-C[2]))),-A[3])))),m(m(m(u(m(m(u(m(u(h(jt,Ot),A[1]),m(u(h(Bt,tt),-R[1]),u(h(xt,G),C[1]))),b[2]),u(m(u(h(jt,Ot),b[1]),m(u(h(te,z),-R[1]),u(h(Mt,W),C[1]))),-A[2])),m(u(m(u(h(Bt,tt),b[1]),m(u(h(te,z),-A[1]),u(h(X,U),C[1]))),R[2]),u(m(u(h(xt,G),b[1]),m(u(h(Mt,W),-A[1]),u(h(X,U),R[1]))),-C[2]))),T[3]),u(m(m(u(m(u(h(Wt,ut),A[1]),m(u(h(Bt,tt),-T[1]),u(h(ct,at),C[1]))),b[2]),u(m(u(h(Wt,ut),b[1]),m(u(h(te,z),-T[1]),u(h(_t,O),C[1]))),-A[2])),m(u(m(u(h(Bt,tt),b[1]),m(u(h(te,z),-A[1]),u(h(X,U),C[1]))),T[2]),u(m(u(h(ct,at),b[1]),m(u(h(_t,O),-A[1]),u(h(X,U),T[1]))),-C[2]))),-R[3])),m(u(m(m(u(m(u(h(Ut,$),A[1]),m(u(h(xt,G),-T[1]),u(h(ct,at),R[1]))),b[2]),u(m(u(h(Ut,$),b[1]),m(u(h(Mt,W),-T[1]),u(h(_t,O),R[1]))),-A[2])),m(u(m(u(h(xt,G),b[1]),m(u(h(Mt,W),-A[1]),u(h(X,U),R[1]))),T[2]),u(m(u(h(ct,at),b[1]),m(u(h(_t,O),-A[1]),u(h(X,U),T[1]))),-R[2]))),C[3]),u(m(m(u(m(u(h(Ft,Q),T[1]),m(u(h(Ut,$),-E[1]),u(h(K,pt),R[1]))),A[2]),u(m(u(h(Ft,Q),A[1]),m(u(h(xt,G),-E[1]),u(h(H,mt),R[1]))),-T[2])),m(u(m(u(h(Ut,$),A[1]),m(u(h(xt,G),-T[1]),u(h(ct,at),R[1]))),E[2]),u(m(u(h(K,pt),A[1]),m(u(h(H,mt),-T[1]),u(h(ct,at),E[1]))),-R[2]))),b[3]))),m(m(u(m(m(u(m(u(h(Ft,Q),T[1]),m(u(h(Ut,$),-E[1]),u(h(K,pt),R[1]))),b[2]),u(m(u(h(Ft,Q),b[1]),m(u(h(Mt,W),-E[1]),u(h(it,F),R[1]))),-T[2])),m(u(m(u(h(Ut,$),b[1]),m(u(h(Mt,W),-T[1]),u(h(_t,O),R[1]))),E[2]),u(m(u(h(K,pt),b[1]),m(u(h(it,F),-T[1]),u(h(_t,O),E[1]))),-R[2]))),-A[3]),u(m(m(u(m(u(h(Ft,Q),A[1]),m(u(h(xt,G),-E[1]),u(h(H,mt),R[1]))),b[2]),u(m(u(h(Ft,Q),b[1]),m(u(h(Mt,W),-E[1]),u(h(it,F),R[1]))),-A[2])),m(u(m(u(h(xt,G),b[1]),m(u(h(Mt,W),-A[1]),u(h(X,U),R[1]))),E[2]),u(m(u(h(H,mt),b[1]),m(u(h(it,F),-A[1]),u(h(X,U),E[1]))),-R[2]))),T[3])),m(u(m(m(u(m(u(h(Ut,$),A[1]),m(u(h(xt,G),-T[1]),u(h(ct,at),R[1]))),b[2]),u(m(u(h(Ut,$),b[1]),m(u(h(Mt,W),-T[1]),u(h(_t,O),R[1]))),-A[2])),m(u(m(u(h(xt,G),b[1]),m(u(h(Mt,W),-A[1]),u(h(X,U),R[1]))),T[2]),u(m(u(h(ct,at),b[1]),m(u(h(_t,O),-A[1]),u(h(X,U),T[1]))),-R[2]))),-E[3]),u(m(m(u(m(u(h(K,pt),A[1]),m(u(h(H,mt),-T[1]),u(h(ct,at),E[1]))),b[2]),u(m(u(h(K,pt),b[1]),m(u(h(it,F),-T[1]),u(h(_t,O),E[1]))),-A[2])),m(u(m(u(h(H,mt),b[1]),m(u(h(it,F),-A[1]),u(h(X,U),E[1]))),T[2]),u(m(u(h(ct,at),b[1]),m(u(h(_t,O),-A[1]),u(h(X,U),T[1]))),-E[2]))),R[3]))))),N=h(zt,qt);return N[N.length-1]}return w}var M=[c,l,d];function x(m){var h=M[m.length];return h||(h=M[m.length]=a(m.length)),h.apply(void 0,m)}function y(m,h,v,u,w,b,A,T){function E(R,C,L,U,O,F){switch(arguments.length){case 0:case 1:return 0;case 2:return u(R,C);case 3:return w(R,C,L);case 4:return b(R,C,L,U);case 5:return A(R,C,L,U,O);case 6:return T(R,C,L,U,O,F)}for(var W=new Array(arguments.length),z=0;z<arguments.length;++z)W[z]=arguments[z];return m(W)}return E}function S(){for(;M.length<=o;)M.push(a(M.length));t.exports=y.apply(void 0,[x].concat(M));for(var m=0;m<=o;++m)t.exports[m]=M[m]}S()}}),mT=Gn({"node_modules/cdt2d/lib/delaunay.js"(i,t){"use strict";var e=pT()[4],n=pu();t.exports=s;function r(o,a,c,l,d,f){var p=a.opposite(l,d);if(!(p<0)){if(d<l){var g=l;l=d,d=g,g=f,f=p,p=g}a.isConstraint(l,d)||e(o[l],o[d],o[f],o[p])<0&&c.push(l,d)}}function s(o,a){for(var c=[],l=o.length,d=a.stars,f=0;f<l;++f)for(var p=d[f],g=1;g<p.length;g+=2){var _=p[g];if(!(_<f)&&!a.isConstraint(f,_)){for(var M=p[g-1],x=-1,y=1;y<p.length;y+=2)if(p[y-1]===_){x=p[y];break}x<0||e(o[f],o[_],o[M],o[x])<0&&c.push(f,_)}}for(;c.length>0;){for(var _=c.pop(),f=c.pop(),M=-1,x=-1,p=d[f],S=1;S<p.length;S+=2){var m=p[S-1],h=p[S];m===_?x=h:h===_&&(M=m)}M<0||x<0||e(o[f],o[_],o[M],o[x])>=0||(a.flip(f,_),r(o,a,c,M,f,x),r(o,a,c,f,x,M),r(o,a,c,x,_,M),r(o,a,c,_,M,x))}}}}),gT=Gn({"node_modules/cdt2d/lib/filter.js"(i,t){"use strict";var e=pu();t.exports=c;function n(l,d,f,p,g,_,M){this.cells=l,this.neighbor=d,this.flags=p,this.constraint=f,this.active=g,this.next=_,this.boundary=M}var r=n.prototype;function s(l,d){return l[0]-d[0]||l[1]-d[1]||l[2]-d[2]}r.locate=(function(){var l=[0,0,0];return function(d,f,p){var g=d,_=f,M=p;return f<p?f<d&&(g=f,_=p,M=d):p<d&&(g=p,_=d,M=f),g<0?-1:(l[0]=g,l[1]=_,l[2]=M,e.eq(this.cells,l,s))}})();function o(l,d){for(var f=l.cells(),p=f.length,g=0;g<p;++g){var _=f[g],M=_[0],x=_[1],y=_[2];x<y?x<M&&(_[0]=x,_[1]=y,_[2]=M):y<M&&(_[0]=y,_[1]=M,_[2]=x)}f.sort(s);for(var S=new Array(p),g=0;g<S.length;++g)S[g]=0;var m=[],h=[],v=new Array(3*p),u=new Array(3*p),w=null;d&&(w=[]);for(var b=new n(f,v,u,S,m,h,w),g=0;g<p;++g)for(var _=f[g],A=0;A<3;++A){var M=_[A],x=_[(A+1)%3],T=v[3*g+A]=b.locate(x,M,l.opposite(x,M)),E=u[3*g+A]=l.isConstraint(M,x);T<0&&(E?h.push(g):(m.push(g),S[g]=1),d&&w.push([x,M,-1]))}return b}function a(l,d,f){for(var p=0,g=0;g<l.length;++g)d[g]===f&&(l[p++]=l[g]);return l.length=p,l}function c(l,d,f){var p=o(l,f);if(d===0)return f?p.cells.concat(p.boundary):p.cells;for(var g=1,_=p.active,M=p.next,x=p.flags,y=p.cells,S=p.constraint,m=p.neighbor;_.length>0||M.length>0;){for(;_.length>0;){var h=_.pop();if(x[h]!==-g){x[h]=g;for(var v=y[h],u=0;u<3;++u){var w=m[3*h+u];w>=0&&x[w]===0&&(S[3*h+u]?M.push(w):(_.push(w),x[w]=g))}}}var b=M;M=_,_=b,M.length=0,g=-g}var A=a(y,x,d);return f?A.concat(p.boundary):A}}}),_T=Gn({"node_modules/cdt2d/cdt2d.js"(i,t){var e=dT(),n=fT(),r=mT(),s=gT();t.exports=d;function o(f){return[Math.min(f[0],f[1]),Math.max(f[0],f[1])]}function a(f,p){return f[0]-p[0]||f[1]-p[1]}function c(f){return f.map(o).sort(a)}function l(f,p,g){return p in f?f[p]:g}function d(f,p,g){Array.isArray(p)?(g=g||{},p=p||[]):(g=p||{},p=[]);var _=!!l(g,"delaunay",!0),M=!!l(g,"interior",!0),x=!!l(g,"exterior",!0),y=!!l(g,"infinity",!1);if(!M&&!x||f.length===0)return[];var S=e(f,p);if(_||M!==x||y){for(var m=n(f.length,c(p)),h=0;h<S.length;++h){var v=S[h];m.addTriangle(v[0],v[1],v[2])}return _&&r(f,m),x?M?y?s(m,0,y):m.cells():s(m,1,y):s(m,-1)}else return S}}}),$_=_T();var Hn=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var K_=1e-16,xT=1e-16,Kr=new P,j_=new P,Q_=new Hn(()=>({param:0,index:0})),yT=new Hn(()=>new P);function vT(i,t,e,n){Q_.clear(),t.length=0,e.length=0;for(let l=0,d=i.length;l<d;l++){let f=i[l];c(f.start),c(f.end)}for(let l=0,d=i.length;l<d;l++){let f=i[l];for(let p=l+1;p<d;p++){let g=i[p];f.distanceSqToLine3(g,Kr,j_)<K_*n&&c(j_)}}let r=[];for(let l=0,d=i.length;l<d;l++){r.length=0;let f=i[l];for(let p=0,g=t.length;p<g;p++){let _=t[p],M=f.closestPointToPointParameter(_,!0);if(f.at(M,Kr),_.distanceToSquared(Kr)<K_*n){let x=Q_.getInstance();x.param=M,x.index=p,r.push(x)}}r.sort(a);for(let p=0,g=r.length-1;p<g;p++){let _=r[p].index,M=r[p+1].index;_!==M&&e.push([_,M])}}let s=new Set,o=0;for(let l=0,d=e.length;l<d;l++){let f=e[l],p=Math.min(f[0],f[1]),g=Math.max(f[0],f[1]),_=p+","+g;s.has(_)||(s.add(_),e[o++]=f)}e.length=o;function a(l,d){return l.param-d.param}function c(l){for(let d=0;d<t.length;d++){let f=t[d];if(l===f||l.distanceToSquared(f)<xT*n)return d}return t.push(yT.getInstance().copy(l)),t.length-1}}var dc=class{constructor(){this.trianglePool=new Hn(()=>new De),this.linePool=new Hn(()=>new Te),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new P,this.projOrigin=new P,this.projU=new P,this.projV=new P,this.baseTri=new De,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,r=null){this.reset();let{normal:s,baseTri:o,projU:a,projV:c,projOrigin:l,constrainedEdges:d,linePool:f,baseIndices:p}=this;t.getNormal(s),o.copy(t),o.update(),p[0]=e,p[1]=n,p[2]=r,d.length=0;let g=f.getInstance();g.start.copy(o.a),g.end.copy(o.b);let _=f.getInstance();_.start.copy(o.b),_.end.copy(o.c);let M=f.getInstance();M.start.copy(o.c),M.end.copy(o.a),d.push(g,_,M),l.copy(o.a),a.subVectors(o.b,o.a).normalize(),c.crossVectors(s,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,r=n.getInstance().copy(t);e.push(r)}_to2D(t,e){let{projOrigin:n,projU:r,projV:s}=this;return Kr.subVectors(t,n),e.set(Kr.dot(r),Kr.dot(s),0)}_from2D(t,e,n){let{projOrigin:r,projU:s,projV:o}=this;return n.copy(r).addScaledVector(s,t).addScaledVector(o,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:r,linePool:s,baseTri:o,constrainedEdges:a,baseIndices:c}=this;t.length=0,e.clear();let l=[];for(let y=0,S=a.length;y<S;y++){let m=a[y],h=s.getInstance();this._to2D(m.start,h.start),this._to2D(m.end,h.end),l.push(h)}let d=0;for(let y=0;y<3;y++){let S=this._to2D(o.points[y],Kr);d=Math.max(d,Math.abs(S.x),Math.abs(S.y))}let f=[],p=[];vT(l,f,p,d);let g=[];for(let y=0,S=f.length;y<S;y++){let m=f[y];g.push([m.x,m.y])}let _=$_(g,p,{exterior:!1}),M=new Map;for(let y=0,S=p.length;y<S;y++){let m=p[y];M.set(`${m[0]}_${m[1]}`,-1),M.set(`${m[1]}_${m[0]}`,-1)}let x=`${c[0]}_${c[1]}_${c[2]}_`;for(let y=0,S=_.length;y<S;y++){let m=_[y],[h,v,u]=m,w=e.getInstance();this._from2D(g[h][0],g[h][1],w.a),this._from2D(g[v][0],g[v][1],w.b),this._from2D(g[u][0],g[u][1],w.c),t.push(w);let b=[];n.push(b);let A=[];r.push(A);for(let T=0;T<3;T++){let E=m[T];A.push(E<3?c[E]:x+E);let R=m[(T+1)%3],C=`${E}_${R}`;if(M.has(C)){let L=M.get(C);L!==-1&&(b.push(L),n[L].push(y))}else{let L=`${R}_${E}`;M.set(L,y)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var ST=1e-14,vp=new P,tx=new P,ex=new P;function hi(i,t=ST){vp.subVectors(i.b,i.a),tx.subVectors(i.c,i.a),ex.subVectors(i.b,i.c);let e=vp.angleTo(tx),n=vp.angleTo(ex),r=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(r)<t||i.a.distanceToSquared(i.b)<t||i.a.distanceToSquared(i.c)<t||i.b.distanceToSquared(i.c)<t}var Sp=1e-10,fc=1e-10,Yi=new Te,He=new Te,Zi=new P,nx=new P,ix=new P,mu=new ze,Mp=new De,pc=class{constructor(){this.trianglePool=new Hn(()=>new ae),this.triangles=[],this.normal=new P}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:r}=this;if(Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];if(s===0)a.getNormal(r);else if(Math.abs(1-a.getNormal(Zi).dot(r))>Sp)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let c=n.getInstance();c.copy(a),e.push(c)}else{t.getNormal(r);let s=n.getInstance();s.copy(t),e.push(s)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let s=0,o=n.length;s<o;s++){let a=n[s];a.coplanarCount=0}let r=[t.a,t.b,t.c];for(let s=0;s<3;s++){let o=(s+1)%3,a=r[s],c=r[o];t.getNormal(nx).normalize(),Zi.subVectors(c,a).normalize(),ix.crossVectors(nx,Zi),mu.setFromNormalAndCoplanarPoint(ix,a),this.splitByPlane(mu,t)}}else t.getPlane(mu),this.splitByPlane(mu,t)}splitByPlane(t,e){let{triangles:n,trianglePool:r}=this;Mp.copy(e),Mp.needsUpdate=!0;for(let s=0,o=n.length;s<o;s++){let a=n[s];if(!Mp.intersectsTriangle(a,Yi,!0))continue;let{a:c,b:l,c:d}=a,f=0,p=-1,g=!1,_=[],M=[],x=[c,l,d];for(let y=0;y<3;y++){let S=(y+1)%3;Yi.start.copy(x[y]),Yi.end.copy(x[S]);let m=t.distanceToPoint(Yi.start),h=t.distanceToPoint(Yi.end);if(Math.abs(m)<fc&&Math.abs(h)<fc){g=!0;break}if(m>0?_.push(y):M.push(y),Math.abs(m)<fc)continue;let v=!!t.intersectLine(Yi,Zi);!v&&Math.abs(h)<fc&&(Zi.copy(Yi.end),v=!0),v&&!(Zi.distanceTo(Yi.start)<Sp)&&(Zi.distanceTo(Yi.end)<Sp&&(p=y),f===0?He.start.copy(Zi):He.end.copy(Zi),f++)}if(!g&&f===2&&He.distance()>fc)if(p!==-1){p=(p+1)%3;let y=0;y===p&&(y=(y+1)%3);let S=y+1;S===p&&(S=(S+1)%3);let m=r.getInstance();m.a.copy(x[S]),m.b.copy(He.end),m.c.copy(He.start),hi(m)||n.push(m),a.a.copy(x[y]),a.b.copy(He.start),a.c.copy(He.end),hi(a)&&(n.splice(s,1),s--,o--)}else{let y=_.length>=2?M[0]:_[0];if(y===0){let u=He.start;He.start=He.end,He.end=u}let S=(y+1)%3,m=(y+2)%3,h=r.getInstance(),v=r.getInstance();x[S].distanceToSquared(He.start)<x[m].distanceToSquared(He.end)?(h.a.copy(x[S]),h.b.copy(He.start),h.c.copy(He.end),v.a.copy(x[S]),v.b.copy(x[m]),v.c.copy(He.start)):(h.a.copy(x[m]),h.b.copy(He.start),h.c.copy(He.end),v.a.copy(x[S]),v.b.copy(x[m]),v.c.copy(He.end)),a.a.copy(x[y]),a.b.copy(He.end),a.c.copy(He.start),hi(h)||n.push(h),hi(v)||n.push(v),hi(a)&&(n.splice(s,1),s--,o--)}else f===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var mc=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:r,coplanarSet:s,ids:o}=this;r.has(t)||(r.set(t,[]),o.push(t)),r.get(t).push(e),n&&(s.has(t)||s.set(t,new Set),s.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var bp=1e-10,MT=1e-15,bT=1e-10,wT=1e-10,rx=new Te,vo=new Te,sx=new P,ox=new P,ax=new P,wp=new ze,So=new P,gu=new P;function lx(i,t){i.getNormal(So),t.getNormal(gu);let e=So.dot(gu);if(Math.abs(1-Math.abs(e))>=bT)return!1;let n=So.dot(i.a),r=So.dot(t.a);return Math.abs(n-r)<wT}function cx(i,t,e,n){let r=0,s=1;i.delta(sx);let o=[t.a,t.b,t.c];for(let a=0;a<3;a++){let c=o[a],l=o[(a+1)%3];ox.subVectors(l,c),ax.crossVectors(e,ox),wp.setFromNormalAndCoplanarPoint(ax,c);let d=wp.distanceToPoint(i.start),f=wp.normal.dot(sx);if(Math.abs(f)<MT){if(d<-bp)return null;continue}let p=-d/f;if(f>0?r=Math.max(r,p):s=Math.min(s,p),r>s+bp)return null}return s-r<bp?null:(i.at(r,n.start),i.at(s,n.end),n)}function Tp(i,t,e){let n=0;i.getNormal(So),t.getNormal(gu);let r=[t.a,t.b,t.c];for(let o=0;o<3;o++){vo.start.copy(r[o]),vo.end.copy(r[(o+1)%3]);let a=cx(vo,i,So,rx);a!==null&&(n>=e.length&&e.push(new Te),e[n].copy(a),n++)}let s=[i.a,i.b,i.c];for(let o=0;o<3;o++){vo.start.copy(s[o]),vo.end.copy(s[(o+1)%3]);let a=cx(vo,t,gu,rx);a!==null&&(n>=e.length&&e.push(new Te),e[n].copy(a),n++)}return n}var hx=!("REVISION"in dp),Mo=new Be,ux=new Nt,_u=new Te,Ap=[],xu=new Hn(()=>new Te),bo=-1,wo=1,gc=-2,_c=2,To=0,jr=1,vu=2,yu=null;function Ep(i){yu=i}function Rp(i,t,e=null){i.getMidpoint(Mo.origin),i.getNormal(Mo.direction),e&&(Mo.origin.applyMatrix4(e),Mo.direction.transformDirection(e));let n=t.raycastFirst(Mo,Je);return!!(n&&Mo.direction.dot(n.face.normal)>0)?bo:wo}function fx(i,t){let e=new mc,n=new mc;return xu.clear(),ux.copy(i.matrixWorld).invert().multiply(t.matrixWorld),i.geometry.boundsTree.bvhcast(t.geometry.boundsTree,ux,{intersectsTriangles(r,s,o,a){if(!hi(r)&&!hi(s)){let l=(lx(r,s)?Tp(r,s,Ap):0)>2;if(l||r.intersectsTriangle(s,_u,!0)){let f=hx?i.geometry.boundsTree.resolveTriangleIndex(o):o,p=hx?t.geometry.boundsTree.resolveTriangleIndex(a):a;if(e.add(f,p,l),n.add(p,f,l),l){let g=Tp(r,s,Ap);for(let _=0;_<g;_++){let M=xu.getInstance().copy(Ap[_]);e.addIntersectionEdge(f,M),n.addIntersectionEdge(p,M)}}else{let g=xu.getInstance().copy(_u),_=xu.getInstance().copy(_u);e.addIntersectionEdge(f,g),n.addIntersectionEdge(p,_)}yu&&(yu.addEdge(_u),yu.addIntersectingTriangles(o,r,a,s))}}return!1}}),{aIntersections:e,bIntersections:n}}function Cp(i,t,e=!1){switch(i){case 0:if(t===wo||t===_c&&!e)return jr;break;case 1:if(e){if(t===bo)return To}else if(t===wo||t===gc)return jr;break;case 2:if(e){if(t===wo||t===gc)return jr}else if(t===bo)return To;break;case 4:if(t===bo)return To;if(t===wo)return jr;break;case 3:if(t===bo||t===_c&&!e)return jr;break;case 5:if(!e&&(t===wo||t===gc))return jr;break;case 6:if(!e&&(t===bo||t===_c))return jr;break;default:throw new Error(`Unrecognized CSG operation enum "${i}".`)}return vu}var Ip=class{constructor(t){this.triangle=new ae().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new ae().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},Su=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,r){let{data:s}=this;s[t]||(s[t]=new Ip(e)),s[t].addTriangle(n,r)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let r in e)n.push(e[r].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,r=new Set,s=[],o=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&s.push(n[a].intersects[e]);else{let c=n[a].intersects;for(let l in c)r.has(l)||(r.add(l),s.push(c[l]))}};if(t!==null)o(t);else for(let a in n)o(a);return s}reset(){this.data={}}},Mu=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new Su,this.triangleIntersectsB=new Su,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,r){let{triangleIntersectsA:s,triangleIntersectsB:o}=this;s.addTriangleIntersection(t,e,n,r),o.addTriangleIntersection(n,r,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),Ep(this))}complete(){this.enabled&&Ep(null)}};var Wn=new Nt,Qr=new Nt,Rn=new Nt,Sr=new Kt,ui=new ae,ts=new ae,di=new ae,vr=new ae,es=[],Ai=[],bu=new Set,px=new P,mx=new P,gx=new Hn(()=>new ae),_x=new P,wu=[];function vx(i,t,e,n,r,s={}){let{useGroups:o=!0}=s,{aIntersections:a,bIntersections:c}=fx(i,t),l=[],d=null,f;return f=o?0:-1,yx(i,t,a,e,!1,r,f),xx(i,t,a,e,!1,n,r,f),e.findIndex(g=>g!==6&&g!==5)!==-1&&(r.forEach(g=>g.clearIndexMap()),f=o?i.geometry.groups.length||1:-1,yx(t,i,c,e,!0,r,f),xx(t,i,c,e,!0,n,r,f)),r.forEach(g=>g.clearIndexMap()),es.length=0,{groups:l,materials:d}}function xx(i,t,e,n,r,s,o,a=0){Wn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),Qr.copy(Wn).invert(),r?Rn.copy(Wn):Rn.identity();let c=Rn.determinant()<0;Sr.getNormalMatrix(Rn).multiplyScalar(c?-1:1);let l=i.geometry.groupIndices,d=i.geometry.index,f=i.geometry.attributes.position,p=t.geometry.boundsTree,g=t.geometry.index,_=t.geometry.attributes.position,M=e.ids;for(let x=0,y=M.length;x<y;x++){let S=M[x],m=a===-1?0:l[S]+a,h=3*S,v=h+0,u=h+1,w=h+2;d&&(v=d.getX(v),u=d.getX(u),w=d.getX(w)),ui.a.fromBufferAttribute(f,v),ui.b.fromBufferAttribute(f,u),ui.c.fromBufferAttribute(f,w),r&&(ui.a.applyMatrix4(Wn),ui.b.applyMatrix4(Wn),ui.c.applyMatrix4(Wn)),s.reset(),s.initialize(ui,v,u,w),wu.length=0,gx.clear(),ui.getNormal(mx);let b=e.coplanarSet.get(S);if(b)for(let R of b){let C=3*R,L=C+0,U=C+1,O=C+2;g&&(L=g.getX(L),U=g.getX(U),O=g.getX(O));let F=gx.getInstance();F.a.fromBufferAttribute(_,L),F.b.fromBufferAttribute(_,U),F.c.fromBufferAttribute(_,O),r||(F.a.applyMatrix4(Qr),F.b.applyMatrix4(Qr),F.c.applyMatrix4(Qr)),wu.push(F)}if(s.addConstraintEdge){let R=e.getIntersectionEdges(S);if(R)for(let C of R)s.addConstraintEdge(C);s.triangulate()}else{let C=e.intersectionSet.get(S);for(let L=0,U=C.length;L<U;L++){let O=C[L],F=b&&b.has(O),W=3*O,z=W+0,J=W+1,X=W+2;g&&(z=g.getX(z),J=g.getX(J),X=g.getX(X)),ts.a.fromBufferAttribute(_,z),ts.b.fromBufferAttribute(_,J),ts.c.fromBufferAttribute(_,X),r||(ts.a.applyMatrix4(Qr),ts.b.applyMatrix4(Qr),ts.c.applyMatrix4(Qr)),s.splitByTriangle(ts,F)}}let{triangles:A,triangleIndices:T=[],triangleConnectivity:E=[]}=s;for(let R=0,C=o.length;R<C;R++)o[R].initInterpolatedAttributeData(i.geometry,Rn,Sr,v,u,w);bu.clear();for(let R=0,C=A.length;R<C;R++){if(bu.has(R))continue;let L=A[R],U=r?null:Wn,O=null;L.getMidpoint(px);for(let F=0,W=wu.length;F<W;F++){let z=wu[F];if(z.containsPoint(px)){z.getNormal(_x),O=mx.dot(_x)>0?_c:gc;break}}O===null&&(O=Rp(L,p,U)),es.length=0,Ai.length=0;for(let F=0,W=n.length;F<W;F++){let z=Cp(n[F],O,r);z!==vu&&(es.push(z),Ai.push(o[F]))}if(Ai.length!==0){let F=[R];for(;F.length>0;){let W=F.pop();if(bu.has(W))continue;bu.add(W);let z=T[W],J=null,X=null,at=null;z&&(J=z[0],X=z[1],at=z[2]);let mt=A[W];ui.getBarycoord(mt.a,vr.a),ui.getBarycoord(mt.b,vr.b),ui.getBarycoord(mt.c,vr.c);for(let G=0,tt=Ai.length;G<tt;G++){let gt=Ai[G],ct=es[G]===To,pt=c!==ct;gt.appendInterpolatedAttributeData(m,vr.a,J,pt),pt?(gt.appendInterpolatedAttributeData(m,vr.c,at,pt),gt.appendInterpolatedAttributeData(m,vr.b,X,pt)):(gt.appendInterpolatedAttributeData(m,vr.b,X,pt),gt.appendInterpolatedAttributeData(m,vr.c,at,pt))}}}}}return M.length}function yx(i,t,e,n,r,s,o=0){Wn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),r?Rn.copy(Wn):Rn.identity();let a=Rn.determinant()<0;Sr.getNormalMatrix(Rn).multiplyScalar(a?-1:1);let c=t.geometry.boundsTree,l=i.geometry.groupIndices,d=i.geometry.index,p=i.geometry.attributes.position,g=[],_=i.geometry.halfEdges,M=new Set(e.ids),x=yo(i.geometry);for(let y=0;y<x&&M.size!==x;y++){if(M.has(y))continue;M.add(y),g.push(y);let S=3*y,m=S+0,h=S+1,v=S+2;d&&(m=d.getX(m),h=d.getX(h),v=d.getX(v)),di.a.fromBufferAttribute(p,m),di.b.fromBufferAttribute(p,h),di.c.fromBufferAttribute(p,v),r&&(di.a.applyMatrix4(Wn),di.b.applyMatrix4(Wn),di.c.applyMatrix4(Wn));let u=Rp(di,c,r?null:Wn);es.length=0,Ai.length=0;for(let w=0,b=n.length;w<b;w++){let A=Cp(n[w],u,r);A!==vu&&(es.push(A),Ai.push(s[w]))}for(;g.length>0;){let w=g.pop();for(let b=0;b<3;b++){let A=_.getSiblingTriangleIndex(w,b);A!==-1&&!M.has(A)&&(g.push(A),M.add(A))}if(Ai.length!==0){let b=3*w,A=b+0,T=b+1,E=b+2;d&&(A=d.getX(A),T=d.getX(T),E=d.getX(E));let R=o===-1?0:l[w]+o;if(di.a.fromBufferAttribute(p,A),di.b.fromBufferAttribute(p,T),di.c.fromBufferAttribute(p,E),!hi(di))for(let C=0,L=Ai.length;C<L;C++){let U=Ai[C],W=es[C]===To!==a;U.appendIndexFromGeometry(i.geometry,Rn,Sr,R,A,W),W?(U.appendIndexFromGeometry(i.geometry,Rn,Sr,R,E,W),U.appendIndexFromGeometry(i.geometry,Rn,Sr,R,T,W)):(U.appendIndexFromGeometry(i.geometry,Rn,Sr,R,T,W),U.appendIndexFromGeometry(i.geometry,Rn,Sr,R,E,W))}}}}}function ET(i){return i=~~i,i+4-i%4}var Tu=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=hu()?SharedArrayBuffer:ArrayBuffer,r=new e(new n(ET(t*e.BYTES_PER_ELEMENT)));this.array&&r.set(this.array,0),this.array=r}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let r=0,s=t.length;r<s;r++)e[n+r]=t[r];this.length+=t.length}clear(){this.length=0}};var Cn=new P,Pp=new P,Dp=new P,Lp=new P,Au=new fe,RT=new fe,CT=new fe,IT=new fe;function PT(i,t,e,n,r,s=!1,o=!1){return r.set(0,0,0,0).addScaledVector(i,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),s&&r.normalize(),o&&r.multiplyScalar(-1),r}function Sx(i,t,e){switch(t){case 1:e.push(i.x);break;case 2:e.push(i.x,i.y);break;case 3:e.push(i.x,i.y,i.z);break;case 4:e.push(i.x,i.y,i.z,i.w);break}}var xc=class extends Tu{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},Eu=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,r=t.attributes;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=r[a],l=c.array.constructor;n[a]||(n[a]=new xc(l)),n[a].setType(l),n[a].itemSize=c.itemSize,n[a].normalized=c.normalized}for(let s in n)e.includes(s)||delete n[s]}initInterpolatedAttributeData(t,e,n,r,s,o){let{attributeData:a,interpolatedFields:c}=this,{attributes:l}=t;for(let d in a){let f=l[d];if(!f)throw new Error(`CSG Operations: Attribute ${d} not available on geometry.`);let p,g,_;if(d==="position"?(p=Pp.fromBufferAttribute(f,r).applyMatrix4(e),g=Dp.fromBufferAttribute(f,s).applyMatrix4(e),_=Lp.fromBufferAttribute(f,o).applyMatrix4(e)):d==="normal"?(p=Pp.fromBufferAttribute(f,r).applyNormalMatrix(n),g=Dp.fromBufferAttribute(f,s).applyNormalMatrix(n),_=Lp.fromBufferAttribute(f,o).applyNormalMatrix(n)):d==="tangent"?(p=Pp.fromBufferAttribute(f,r).transformDirection(e),g=Dp.fromBufferAttribute(f,s).transformDirection(e),_=Lp.fromBufferAttribute(f,o).transformDirection(e)):(p=RT.fromBufferAttribute(f,r),g=CT.fromBufferAttribute(f,s),_=IT.fromBufferAttribute(f,o)),!c[d])c[d]=[p.clone(),g.clone(),_.clone()];else{let M=c[d];M[0].copy(p),M[1].copy(g),M[2].copy(_)}}}appendInterpolatedAttributeData(t,e,n=null,r=!1){let{groupIndices:s,attributeData:o,interpolatedFields:a,forwardIndexMap:c,invertedIndexMap:l}=this;for(;s.length<=t;)s.push(new xc(Uint32Array));let d=r?l:c,f=s[t];if(n!==null&&d.has(n))f.push(d.get(n));else{d.set(n,o.position.count),f.push(o.position.count);for(let p in a){let g=o[p],_=p==="normal"||p==="tangent",M=r&&_,x=g.itemSize,[y,S,m]=a[p];PT(y,S,m,e,Au,_,M),Sx(Au,x,g)}}}appendIndexFromGeometry(t,e,n,r,s,o=!1){let{groupIndices:a,attributeData:c,forwardIndexMap:l,invertedIndexMap:d}=this;for(;a.length<=r;)a.push(new xc(Uint32Array));let f=o?d:l,p=a[r];if(s!==null&&f.has(s))p.push(f.get(s));else{f.set(s,c.position.count),p.push(c.position.count);let{attributes:g}=t;for(let _ in c){let M=c[_],x=g[_];if(!x)throw new Error(`CSG Operations: Attribute ${_} not available on geometry.`);let y=x.itemSize;_==="position"?(Cn.fromBufferAttribute(x,s).applyMatrix4(e),M.push(Cn.x,Cn.y,Cn.z)):_==="normal"?(Cn.fromBufferAttribute(x,s).applyNormalMatrix(n),o&&Cn.multiplyScalar(-1),M.push(Cn.x,Cn.y,Cn.z)):_==="tangent"?(Cn.fromBufferAttribute(x,s).transformDirection(e),o&&Cn.multiplyScalar(-1),M.push(Cn.x,Cn.y,Cn.z)):(Au.fromBufferAttribute(x,s),Sx(Au,y,M))}}}buildGeometry(t,e){let n=!1,{groupIndices:r,attributeData:s}=this,{attributes:o,index:a}=t;for(let d in s){let f=s[d],{type:p,itemSize:g,normalized:_,length:M,count:x}=f,y=f.array.buffer,S=o[d];(!S||S.count<x||S.array.type!==p)&&(S=new be(new p(M),g,_),t.setAttribute(d,S),n=!0),S.array.set(new p(y,0,M),0),S.needsUpdate=!0}let c=r.reduce((d,f)=>f.count+d,0);(!t.index||a.count<c||a.array.type!==Uint32Array)&&(t.setIndex(new be(new Uint32Array(c),1)),n=!0),t.clearGroups();let l=0;for(let d=0,f=Math.min(e.length,r.length);d<f;d++){let{index:p,materialIndex:g}=e[d],{count:_}=r[p],M=r[p].array.buffer;_!==0&&(t.index.array.set(new Uint32Array(M,0,_),l),t.addGroup(l,_,g),l+=_)}t.setDrawRange(0,l),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function Mx(i,t){for(let e in i.attributes)t.includes(e)||(i.deleteAttribute(e),i.dispose());return i}function bx(i,t){let e=[];for(let n=0,r=i.length;n<r;n++){let s=i[n],o=t[s.materialIndex];e.push({...s,materialIndex:t.indexOf(o)})}return e}function wx(i,t){let e=[],n=new Map;for(let r=0,s=i.length;r<s;r++){let o=i[r];n.has(o.materialIndex)||(n.set(o.materialIndex,e.length),e.push(t[o.materialIndex])),o.materialIndex=n.get(o.materialIndex)}return e}function Tx(i){for(let t=0;t<i.length-1;t++){let e=i[t],n=i[t+1];if(e.materialIndex===n.materialIndex){let r=e.start,s=n.start+n.count;n.start=r,n.count=s-r,i.splice(t,1),t--}}}function Np(i,t){let e=t;return Array.isArray(t)||(e=[],i.forEach(n=>{e[n.materialIndex]=t})),e}var Ru=class{get useCDTClipping(){return this.triangleSplitter instanceof dc}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new dc:new pc)}constructor(){this.triangleSplitter=new pc,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new Mu}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,r=new qi){let s=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(r)||(r=[r],s=!1),r.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:o,geometryBuilders:a,attributes:c,useGroups:l,consolidateGroups:d,removeUnusedMaterials:f,debug:p}=this;for(;a.length<r.length;)a.push(new Eu);r.forEach((m,h)=>{a[h].initFromGeometry(t.geometry,c),Mx(m.geometry,c)}),p.init(),vx(t,e,n,o,a,{useGroups:l}),p.complete();let g=this.getGroupRanges(t.geometry),_=Np(g,t.material),M=this.getGroupRanges(e.geometry),x=Np(M,e.material);M.forEach(m=>m.materialIndex+=_.length);let y=[..._,...x],S=[...g,...M].map((m,h)=>({...m,index:h}));return l?l&&d&&(S=bx(S,y),S.sort((m,h)=>m.materialIndex-h.materialIndex)):S=[{start:0,count:1/0,index:0,materialIndex:0}],r.forEach((m,h)=>{let v=m.geometry;a[h].buildGeometry(v,S),t.matrixWorld.decompose(m.position,m.quaternion,m.scale),m.updateMatrix(),m.matrixWorld.copy(t.matrixWorld),l?(m.material=y,d&&Tx(v.groups),f&&(m.material=wx(v.groups,y))):m.material=y[0]}),s?r:r[0]}evaluateHierarchy(t,e=new qi){t.updateMatrixWorld(!0);let n=(s,o)=>{let a=s.children;for(let c=0,l=a.length;c<l;c++){let d=a[c];d.isOperationGroup?n(d,o):o(d)}},r=s=>{let o=s.children,a=!1;for(let l=0,d=o.length;l<d;l++){let f=o[l];a=r(f)||a}let c=s.isDirty();if(c&&s.markUpdated(),a&&!s.isOperationGroup){let l;return n(s,d=>{l?l=this.evaluate(l,d,d.operation):l=this.evaluate(s,d,d.operation)}),s._cachedGeometry=l.geometry,s._cachedMaterials=l.material,!0}else return a||c};return r(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};var Ji=[{t:"Anesth\xE9sie",tag:"Artica\xEFne adr\xE9nalin\xE9e 1/200 000",x:"Anesth\xE9sie para-apicale, tronculaire ou intraligamentaire selon la dent. Attendre que l'anesth\xE9sie soit efficace avant de commencer."},{t:"Syndesmotomie",tag:"Syndesmotome",x:"Le syndesmotome d\xE9sins\xE8re l'attache gingivale autour du collet de la dent, pour pr\xE9parer la luxation."},{t:"Luxation",tag:"\xC9l\xE9vateur",x:"L'\xE9l\xE9vateur prend appui sur l'os, jamais sur la dent voisine. Il rompt les fibres du ligament et \xE9branle la dent dans son alv\xE9ole."},{t:"Extraction",tag:"Davier adapt\xE9 \xE0 la dent",x:"Le davier saisit la dent au plus pr\xE8s du collet. Mouvements adapt\xE9s \xE0 l'anatomie radiculaire (ici : de lat\xE9ralit\xE9, puis traction). En cas de r\xE9sistance, chercher la cause plut\xF4t que forcer."},{t:"Contr\xF4le de l'alv\xE9ole",tag:"Curette de Lucas \xB7 chlorhexidine",x:"Curetage du tissu de granulation, irrigation \xE0 la chlorhexidine et v\xE9rification de la dent extraite : la racine doit \xEAtre enti\xE8re."},{t:"H\xE9mostase et suture",tag:"\xC9ponge r\xE9sorbable \xB7 Polysorb 4-0",x:"Compression, \xE9ponge r\xE9sorbable dans l'alv\xE9ole si besoin, rapprochement des berges et suture (points simples ou en croix)."}],Up=[{p:[-52,14,92],t:[-3,-9,0]},{p:[-34,22,76],t:[-2,-4,0]},{p:[-38,20,78],t:[-1,-3,0]},{p:[36,30,128],t:[0,10,0]},{p:[30,28,100],t:[14,4,0]},{p:[22,28,84],t:[10,-2,0]}];function Op(i){return i<0?0:i>1?1:i}function In(i,t,e){return Op((i-t)/(e-t))}function ns(i){return i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}function Ao(i){return 1-Math.pow(1-i,3)}function is(i,t,e){return i+(t-i)*e}function Fp(i,t,e){var n=Op((e-i)/(t-i));return n*n*(3-2*n)}function tn(i,t,e){var n=document.createElement(i);return Object.keys(t||{}).forEach(function(r){r==="class"?n.className=t[r]:r==="text"?n.textContent=t[r]:r.slice(0,2)==="on"?n.addEventListener(r.slice(2),t[r]):t[r]!=null&&t[r]!==!1&&n.setAttribute(r,t[r])}),(e||[]).forEach(function(r){r&&n.appendChild(typeof r=="string"?document.createTextNode(r):r)}),n}function LT(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function NT(){var i=document.createElement("canvas");i.width=i.height=512;var t=i.getContext("2d"),e=LT(7);t.fillStyle="#efe3c9",t.fillRect(0,0,512,512);for(var n=0;n<900;n++){var r=e()*512,s=e()*512,o=3+e()*14,a=2+e()*6;t.fillStyle="rgba("+(150+e()*40|0)+","+(120+e()*30|0)+","+(80+e()*30|0)+","+(.12+e()*.28)+")",t.save(),t.translate(r,s),t.rotate(e()*3.14),t.beginPath(),t.ellipse(0,0,o,a,0,0,6.3),t.fill(),t.restore()}for(var c=0;c<260;c++){t.strokeStyle="rgba(255,255,255,"+(.25+e()*.3)+")",t.lineWidth=1+e()*2;var l=e()*512,d=e()*512;t.beginPath(),t.moveTo(l,d),t.lineTo(l+(e()-.5)*40,d+(e()-.5)*40),t.stroke()}var f=new Os(i);return f.wrapS=f.wrapT=As,f.colorSpace=mn,f}var UT=13.7;function FT(i){return i<0?1*Math.pow(-i/UT,2):0}function Bp(i,t){return new _a(i.map(function(e){return new nt(e[0],e[1])}),t||56)}function zp(i,t){for(var e=i.attributes.position,n=0;n<e.count;n++){var r=e.getY(n);e.setZ(n,e.getZ(n)*t+FT(r))}return i.computeVertexNormals(),i}var Ax=[[0,-13.7],[.3,-13.55],[.8,-13.15],[1.45,-12],[2,-9.8],[2.45,-7],[2.8,-4],[3,-1.5],[3.05,0]];function OT(){for(var i=[[3.05,0],[3.25,1],[3.6,2.2],[3.85,3.6],[3.85,5],[3.6,6.3],[3.1,7.3],[2.4,7.9],[1.7,7.8],[1.2,7.3],[.6,6.95],[0,6.85]],t=Bp(i,72),e=t.attributes.position,n=0;n<e.count;n++){var r=e.getX(n),s=e.getY(n),o=e.getZ(n),a=Math.atan2(o,r),c=Math.sqrt(r*r+o*o),l=Fp(6,7.9,s)*Fp(0,1.2,c);e.setY(n,s+l*(.75*Math.cos(2*a)+.15*Math.cos(4*a)))}return zp(t,.86)}function BT(){return zp(Bp(Ax.slice().reverse().reverse(),56),.86)}function zT(){var i=[[0,-14.15]];return Ax.slice(0,-1).forEach(function(t){i.push([t[0]+.3,t[1]-.12])}),i.push([3.4,.6],[3.4,3.4],[0,3.4]),i.sort(function(t,e){return 0}),zp(Bp(i,56),.86)}function VT(){var i={};i.enamel=new or({color:16249055,roughness:.3,clearcoat:.65,clearcoatRoughness:.22}),i.root=new Ye({color:14666140,roughness:.62}),i.gum=new or({color:13197930,roughness:.5,sheen:1,sheenColor:new Jt(16755368),sheenRoughness:.4}),i.gumCut=new Ye({color:14253956,roughness:.7}),i.bone=new Ye({color:15326400,roughness:.75}),i.boneCut=new Ye({color:16777215,map:NT(),roughness:.85}),i.socket=new Ye({color:12746092,roughness:.8,side:Je}),i.canal=new Ye({color:11901816,roughness:.9,side:Je}),i.metal=new Ye({color:14673128,metalness:1,roughness:.2}),i.metalDark=new Ye({color:9213857,metalness:1,roughness:.32}),i.grip=new Ye({color:3100247,metalness:.6,roughness:.45}),i.glass=new or({color:14677752,roughness:.05,transparent:!0,opacity:.35,clearcoat:1}),i.liquid=new or({color:1548980,roughness:.2,transparent:!0,opacity:.75}),i.nerve=new Ye({color:15980410,roughness:.5}),i.sponge=new Ye({color:15918529,roughness:1}),i.thread=new Ye({color:739926,roughness:.5}),i.cloud=new ir({color:1548980,transparent:!0,opacity:0,depthWrite:!1}),i.boneCut.map.repeat.set(1/14,1/14);var t=new Ru;t.useGroups=!0,t.attributes=["position","normal","uv"];function e(it,H,K,Q,lt){var ft=new qi(it,H);return ft.position.set(K||0,Q||0,lt||0),ft.updateMatrixWorld(),ft}function n(it,H){var K=t.evaluate(it,H,1);return K.updateMatrixWorld(),K}function r(it,H,K,Q,lt,ft,Mt,xt){var Ut=new Yn(H,K,Q);if(xt)for(var Ft=Ut.attributes.uv,Ot=0;Ot<Ft.count;Ot++)Ft.setXY(Ot,Ft.getX(Ot)*H,Ft.getY(Ot)*K);return e(Ut,it,lt,ft,Mt)}var s=new qe,o=new Lr;o.moveTo(-5.2,0),o.lineTo(5.6,0),new sr([[5.6,0],[6.4,-3],[7.4,-9],[7.9,-15],[7.6,-22],[5.6,-28],[1.5,-30.6],[-3.2,-29.6],[-6,-25],[-6.6,-17],[-6,-9],[-5.5,-4],[-5.2,0]].map(function(it){return new P(it[0],it[1],0)}),!1,"centripetal").getPoints(70).forEach(function(it){o.lineTo(it.x,it.y)});var a=new Vs(o,{depth:48,bevelEnabled:!1,curveSegments:8});a.translate(0,0,-24);var c=new qi(a,[i.bone,i.bone]),l=new Lr;l.moveTo(-7.4,-16),[[-7.2,-8],[-6.9,-2],[-6.2,.5],[-5.3,.95]].forEach(function(it){l.lineTo(it[0],it[1])}),l.lineTo(6.4,.95),[[7.3,.4],[8,-3],[8.7,-7],[9,-12]].forEach(function(it){l.lineTo(it[0],it[1])}),l.lineTo(9,-12.1),l.lineTo(-7.4,-16);var d=new Vs(l,{depth:48,bevelEnabled:!1});d.translate(0,0,-24);var f=new qi(d,[i.gum,i.gum]),p=e(zT(),i.socket,0,0,0),g=e(new Oi(1.95,1.95,60,28),i.canal,1.2,-21.5,0);g.rotation.x=Math.PI/2,g.updateMatrixWorld();var _=r(i.boneCut,140,140,60,0,0,30,!0),M=r(i.gumCut,140,140,60,0,0,30,!1),x=n(n(n(f,c),p),M),y=n(n(n(c,p),g),_);[y,x].forEach(function(it){it.castShadow=!0,it.receiveShadow=!0,s.add(it)});var S=new $t(new Oi(1.2,1.2,24,20),i.nerve);S.rotation.x=Math.PI/2,S.position.set(1.2,-21.5,-12),S.castShadow=!0,s.add(S),i.jaw=s;var m=new qe,h=new $t(OT(),i.enamel),v=new $t(BT(),i.root);h.castShadow=v.castShadow=!0,m.add(h,v),i.tooth=m;function u(it,H,K,Q,lt){var ft=new $t(new Oi(it,H,K,lt||24),Q);return ft.castShadow=!0,ft}function w(it,H,K,Q){return it.position.set(H||0,K||0,Q||0),it}function b(it,H,K,Q,lt,ft){for(var Mt=0;Mt<K;Mt++)it.add(w(new $t(new ya(lt,.35,8,24),ft),0,H+Mt*Q,0))}function A(it,H,K,Q){var lt=new $t(new ks(new sr(it.map(function(ft){return new P(ft[0],ft[1],ft[2]||0)})),Q||40,H,12,!1),K);return lt.castShadow=!0,lt}var T=new qe;T.add(w(u(.1,.38,17,i.metal,12),0,8.5),w(u(1.3,1.3,2.6,i.metalDark,16),0,18.3));var E=w(u(3.3,3.3,36,i.glass,28),0,38);T.add(E);var R=w(u(2.7,2.7,26,i.liquid,24),0,33);T.add(R),T.add(w(new $t(new Yn(13,1.4,4.5),i.metal),0,57.5),w(u(1,1,24,i.metalDark,12),0,70));var C=new qe;C.add(w(u(.9,.9,22,i.metal,12),0,12),w(u(3.4,3.4,1.4,i.metal,24),0,24)),C.position.y=58,T.add(C),T.userData.plunger=C,T.userData.liq=R,i.syr=T;var L=new qe,U=new $t(new _i(1,20,12),i.metal);U.scale.set(1,3.2,.22),U.position.set(-.25,3,0),U.castShadow=!0,L.add(U),L.add(A([[0,4,0],[.2,9,0],[.3,22,0]],.55,i.metal),w(u(1.7,1.7,22,i.grip,24),0,33)),b(L,24,4,1.4,1.75,i.metalDark),L.children.forEach(function(it,H){H>3&&(it.rotation.x=Math.PI/2)}),i.syn=L;var O=new qe,F=new $t(new Oi(2.2,2.2,9,20,1,!0,0,Math.PI),i.metal);F.material=i.metal.clone(),F.material.side=Je,F.position.set(0,4.4,0),F.rotation.y=Math.PI/2,F.scale.set(.55,1,1),F.castShadow=!0,O.add(F),O.add(A([[0,8.5,0],[0,26,0]],.8,i.metal),w(u(2.2,2,24,i.grip,24),0,38));for(var W=0;W<6;W++)O.add(w(u(2.35,2.35,.5,i.metalDark,24),0,29+W*1.8));O.add(w(new $t(new _i(2.5,20,14),i.grip),0,51)),i.elv=O;var z=new qe;function J(it){var H=new qe,K=[[-4,-21.8],[-4.2,-17],[-5.6,-9],[-2.6,-3],[0,0],[5,8],[12,23],[17,36]],Q=K.map(function(Ut){return[it*Ut[0],Ut[1]]}),lt=A(Q.slice(0,6),.95,i.metal,50),ft=A(Q.slice(4),1.5,i.metalDark,30),Mt=new $t(new Yn(.9,5.2,6),i.metal);Mt.position.set(it*-3.9,-20.8,0),Mt.castShadow=!0;var xt=new $t(new _i(2.2,16,12),i.grip);return xt.position.set(Q[7][0],Q[7][1],0),xt.scale.set(1,1.6,1),xt.rotation.z=it*-.5,H.add(lt,ft,Mt,xt),H}var X=J(1),at=J(-1);z.add(X,at,w(u(1.5,1.5,6,i.metalDark,16),0,0,0)),z.children[2].rotation.x=Math.PI/2,z.userData={armL:X,armR:at},i.fx=z;var mt=new qe,G=new $t(new _i(1.5,20,14,0,Math.PI*2,0,Math.PI/2),i.metal);G.material=i.metal.clone(),G.material.side=Je,G.rotation.x=Math.PI,G.scale.set(1,1.2,.7),G.position.set(0,1.4,0),G.castShadow=!0,mt.add(G),mt.add(A([[0,1.5,0],[.4,8,0],[.6,24,0]],.5,i.metal),w(u(1.8,1.8,22,i.grip,24),.6,36)),b(mt,27,3,1.5,1.85,i.metalDark),mt.children.forEach(function(it,H){H>2&&(it.position.x=.6,it.rotation.x=Math.PI/2)}),i.cur=mt;var tt=new qe;tt.add(w(u(.45,.45,16,i.metal,12),0,8),w(u(1.2,1.2,2,i.metalDark,16),0,17),w(u(3.6,3.6,40,i.glass,28),0,38),w(u(3,3,30,i.liquid,24),0,33),w(u(1,1,24,i.metalDark,12),0,70)),i.irr=tt,i.drops=[];for(var gt=0;gt<4;gt++){var _t=new $t(new _i(.55,12,10),i.liquid);_t.visible=!1,i.drops.push(_t)}var ct=new $t(new Oi(2.9,2.5,5.2,28),i.sponge);ct.scale.z=.86,ct.castShadow=!0,i.sponge=ct;function pt(it){var H=new sr([new P(-5.4,.2,it),new P(-4,2.2,it),new P(0,3.1,it),new P(4,2.2,it),new P(5.4,.2,it)]),K=new ks(H,60,.22,8,!1),Q=new $t(K,i.thread);Q.castShadow=!0;var lt=new $t(new _i(.6,12,10),i.thread);return lt.position.set(0,3.2,it),Q.userData.knot=lt,Q.userData.count=K.index.count,Q}i.stitches=[pt(-4.6),pt(-8.6)];var $=document.createElement("canvas");$.width=$.height=128;var ut=$.getContext("2d"),Rt=ut.createRadialGradient(64,64,2,64,64,62);return Rt.addColorStop(0,"rgba(23,162,180,.85)"),Rt.addColorStop(.55,"rgba(23,162,180,.35)"),Rt.addColorStop(1,"rgba(23,162,180,0)"),ut.fillStyle=Rt,ut.fillRect(0,0,128,128),i.cloud=new Qo(new Ds({map:new Os($),transparent:!0,opacity:0,depthWrite:!1})),i}function kT(i){var t=tn("canvas",{class:"av3-canvas"}),e;try{e=new bh({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return!1}if(!e.getContext())return!1;e.shadowMap.enabled=!0,e.shadowMap.type=Ur,e.toneMapping=Ca,e.toneMappingExposure=1.05,e.outputColorSpace=mn,e.setClearColor(0,0);var n=new Dr,r=new js(e);n.environment=r.fromScene(new Rh,.04).texture,n.environmentIntensity=.75,n.add(new ba(16777215,13621468,.35));var s=new Hs(16777215,2.2);s.position.set(-30,60,45),s.castShadow=!0,s.shadow.mapSize.set(2048,2048);var o=s.shadow.camera;o.left=-60,o.right=60,o.top=60,o.bottom=-60,o.near=10,o.far=220,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,n.add(s);var a=new Hs(12577263,.8);a.position.set(40,20,-40),n.add(a);var c;try{c=VT()}catch($){return console.error($),!1}n.add(c.jaw,c.tooth,c.syr,c.syn,c.elv,c.fx,c.cur,c.irr,c.sponge,c.cloud),c.drops.forEach(function($){n.add($)}),c.stitches.forEach(function($){n.add($,$.userData.knot)});var l=new $t(new aa(90,64),new va({opacity:.16}));l.rotation.x=-Math.PI/2,l.position.y=-34,l.receiveShadow=!0,n.add(l);var d=new gn(30,1,1,400),f=new Eh(d,t);f.enableDamping=!0,f.dampingFactor=.08,f.minDistance=25,f.maxDistance=140,f.enablePan=!1,t.style.touchAction="pan-y",f.maxPolarAngle=Math.PI*.62,f.minPolarAngle=Math.PI*.12,d.position.fromArray(Up[0].p),f.target.fromArray(Up[0].t);var p=tn("div",{class:"av-stage av3-stage"});p.appendChild(t);var g=[{t:"Gencive",p:new P(-7.6,-6,0)},{t:"Os alv\xE9olaire",p:new P(-6.4,-17,0)},{t:"Ligament (alv\xE9ole)",p:new P(3.2,-9,0),step:"empty"},{t:"Nerf alv\xE9olaire inf\xE9rieur",p:new P(1.2,-21.5,0)}];g.forEach(function($){$.el=tn("span",{class:"av3-lbl",text:$.t}),p.appendChild($.el)});var _=tn("span",{class:"av-tag"}),M=tn("span",{class:"av-hint",text:"Glissez pour tourner \xB7 pincez pour zoomer"});p.appendChild(_),p.appendChild(M);var x=1,y=0,S=!1,m=null,h=null,v="in",u=new P(0,-8,0);function w(){[c.syr,c.syn,c.elv,c.fx,c.cur,c.irr,c.sponge].forEach(function($){$.visible=!1}),c.stitches.forEach(function($){$.visible=!1,$.userData.knot.visible=!1}),c.drops.forEach(function($){$.visible=!1}),c.cloud.visible=!1,c.cloud.material.opacity=0,c.tooth.visible=!0,c.tooth.position.set(0,0,0),c.tooth.rotation.set(0,0,0),c.socket.color.set(12746092)}function b($,ut){var Rt=Math.cos($),it=Math.sin($),H=u.x,K=u.y;c.tooth.rotation.set(0,0,$),c.tooth.position.set(H-(Rt*H-it*K),K-(it*H+Rt*K)+ut,0)}function A($,ut,Rt,it,H,K){$.position.set(ut,Rt,it),$.rotation.set(0,K||0,H||0),$.visible=!0}function T($){if(w(),x===1){var ut=Ao(In($,0,1.3));A(c.syr,is(-70,-6.4,ut),-12.8,0,Math.PI/2+.03);var Rt=ns(In($,1.5,4.5));c.syr.userData.plunger.position.y=58-Rt*7,c.syr.userData.liq.scale.y=1-Rt*.25,c.syr.userData.liq.position.y=33-Rt*3.2,c.cloud.visible=!0,c.cloud.position.set(-4.2,-12.2,0);var it=1+6*ns(In($,1.6,6));c.cloud.scale.set(it*2,it*2,1),c.cloud.material.opacity=.9*Fp(1.5,2.2,$)*(1-.5*In($,6,8))}else if(x===2){c.cloud.visible=!0,c.cloud.position.set(-4.2,-12.2,0),c.cloud.scale.set(15,15,1),c.cloud.material.opacity=.35;var H=Ao(In($,0,1.1)),K=is(.1,1.2,Math.sin($*1.7-1.2)*.5+.5),Q=3.5,lt=.5-1.4*(Math.sin($*5)*.5+.5)*H,ft=(1-H)*26;A(c.syn,-Q*Math.cos(K)-ft*Math.cos(K),lt+ft,-Q*Math.sin(K)-ft*Math.sin(K),.42,-K)}else if(x===3){var Mt=Ao(In($,0,1.2)),xt=(Math.sin($*2.4-1)*.5+.5)*Mt;A(c.elv,is(-40,-4.1,Mt),is(30,.3,Mt),-2.2,.5-xt*.3),b(-xt*.04,0)}else if(x===4){var Ut=Ao(In($,0,1.4)),Ft=ns(In($,1.2,2)),Ot=0,V=0;$>2.2&&$<6.2&&(Ot=Math.sin(($-2.2)*Math.PI)*.1*(1-In($,5.2,6.2))),$>=6.2&&(V=ns(In($,6.2,8.4))*21),b(Ot,V),c.tooth.updateMatrix();var te=new P(0,22.4,0).applyMatrix4(c.tooth.matrix),Bt=(1-Ft)*.16;c.fx.visible=!0,c.fx.userData.armL.rotation.z=Bt,c.fx.userData.armR.rotation.z=-Bt,c.fx.rotation.set(0,0,Ot),c.fx.position.set(te.x,te.y+(1-Ut)*46,0)}else if(x===5){c.tooth.position.set(34,22,6),c.tooth.rotation.set(0,$*.6,0),c.socket.color.set(new Jt(12746092).lerp(new Jt(11022136),ns(In($,0,1.4))));var Wt=Ao(In($,0,1.2)),dt=Math.sin($*2.3)*.5+.5;A(c.cur,is(-12,-.2,Wt),is(40,3.5-dt*6.5,Wt),0,.05-.08*dt),A(c.irr,5.2+(1-Wt)*8,14+(1-Wt)*14,0,-.35),c.drops.forEach(function(zt,qt){var N=($*.9+qt*.27)%1;zt.visible=Wt>.9,zt.position.set(5-4*N,13-12*N,0),zt.scale.setScalar(1-N*.3)})}else{c.tooth.position.set(34,22,6),c.tooth.rotation.set(0,$*.6,0),c.socket.color.set(11022136);var jt=Ao(In($,0,1.3));A(c.sponge,0,is(26,-.4,jt),0,0),c.stitches.forEach(function(zt,qt){var N=ns(In($,1.6+qt*1.2,2.8+qt*1.2));zt.visible=N>0,zt.geometry.setDrawRange(0,Math.floor(zt.userData.count*N/3)*3),zt.userData.knot.visible=N>=1})}}var E=new P;function R($,ut){g.forEach(function(Rt){E.copy(Rt.p).project(d);var it=E.z<1&&Math.abs(E.x)<1&&Math.abs(E.y)<1,H=Rt.step==="empty"&&x<5;Rt.el.style.display=it&&!H?"":"none",Rt.el.style.transform="translate("+((E.x*.5+.5)*$).toFixed(1)+"px,"+((-E.y*.5+.5)*ut).toFixed(1)+"px) translate(-100%,-50%)"})}var C=!0,L=performance.now();function U($){if(C){if(!document.body.contains(i)){F();return}requestAnimationFrame(U);var ut=Math.min(.05,($-L)/1e3);if(L=$,y+=ut,h){h.t+=ut/1.3;var Rt=ns(Op(h.t));d.position.lerpVectors(h.p0,h.p1,Rt),f.target.lerpVectors(h.t0,h.t1,Rt),h.t>=1&&(h=null)}f.update(),T(y),e.render(n,d),R(p.clientWidth,p.clientHeight)}}function O(){var $=p.clientWidth||640,ut=Math.round($*($<560?.95:.62));p.style.height=ut+"px",e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.setSize($,ut,!1),t.style.width="100%",t.style.height="100%",d.aspect=$/ut,d.fov=$<560?38:30,d.updateProjectionMatrix()}function F(){C=!1,window.removeEventListener("resize",O);try{e.dispose()}catch{}}var W=tn("button",{type:"button",class:"av-replay","aria-label":"Rejouer",onclick:function(){y=0}},["\u21BB Rejouer"]);p.appendChild(W);var z=tn("h2",{class:"av-title"}),J=tn("p",{class:"av-text"}),X=tn("ol",{class:"av-dots"});Ji.forEach(function($,ut){X.appendChild(tn("li",null,[tn("button",{type:"button",onclick:function(){pt(),tt(ut+1)}},[tn("span",{class:"n",text:String(ut+1)}),tn("span",{class:"l",text:$.t})])]))});var at=tn("button",{type:"button",class:"btn",onclick:function(){pt(),tt(x-1)}},["Pr\xE9c\xE9dent"]),mt=tn("button",{type:"button",class:"btn primary",onclick:function(){pt(),tt(x+1)}},["Suivant"]),G=tn("button",{type:"button",class:"btn",onclick:function(){S?pt():ct()}});function tt($){$=Math.max(1,Math.min(Ji.length,$));var ut=$!==x;x=$,y=0;var Rt=Up[$-1],it=new P().fromArray(Rt.t),H=p.clientWidth<560?.72:1;h={t:0,p0:d.position.clone(),t0:f.target.clone(),p1:new P().fromArray(Rt.p).sub(it).multiplyScalar(H).add(it),t1:it},z.textContent="\xC9tape "+$+" sur "+Ji.length+" \xB7 "+Ji[$-1].t,J.textContent=Ji[$-1].x,_.textContent=Ji[$-1].tag,Array.prototype.forEach.call(X.children,function(K,Q){K.className=(Q+1===$?"on":"")+(Q+1<$?" done":"")}),at.disabled=$===1,mt.disabled=$===Ji.length,W.hidden=$!==4}function gt(){G.textContent=S?"\u275A\u275A Pause":"\u25B6 Lecture automatique"}function _t(){clearTimeout(m),m=setTimeout(function(){if(S){if(x>=Ji.length){pt();return}tt(x+1),_t()}},x===4?11e3:7500)}function ct(){x>=Ji.length&&tt(1),S=!0,gt(),_t()}function pt(){S=!1,clearTimeout(m),gt()}return document.addEventListener("keydown",function $(ut){if(!document.body.contains(i)){document.removeEventListener("keydown",$);return}ut.key==="ArrowRight"?(pt(),tt(x+1)):ut.key==="ArrowLeft"&&(pt(),tt(x-1))}),i.appendChild(p),i.appendChild(X),i.appendChild(tn("div",{class:"av-card"},[z,J,tn("div",{class:"av-ctrl"},[at,mt,G])])),i.appendChild(tn("p",{class:"av-note",text:"Sch\xE9ma p\xE9dagogique en 3D : coupe vestibulo-linguale d'une pr\xE9molaire mandibulaire \xE0 une racine (mod\xE9lisation simplifi\xE9e, instruments agrandis). Les instruments, les appuis et les mouvements varient selon la dent. Contenu \xE0 faire valider par l'encadrant."})),gt(),O(),tt(1),window.addEventListener("resize",O),window.ResizeObserver&&new ResizeObserver(O).observe(p),requestAnimationFrame(U),!0}window.renderAvulsion3D=kT;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
