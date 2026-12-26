(()=>{var Yt={PP:"a5a0eeed70d3d9e7",PT:"1c29cc3803d42513",TP:"d892dfba6a097dc6",TT:"867de2ed9c6fa022"};function Jd(n){let t=document.createElement("div");t.className="studioTools shell";let e=document.createElement("div");e.className="studyLinks",e.setAttribute("role","navigation"),e.setAttribute("aria-label","Shot studio tools");let i=[["rim","Rim & lip","studio.html"],["lab","Serve Lab","studio.html?lab=cut"]],s=n==="lab"?"lab":"rim",r={};for(let[o,a,c]of i){let l=document.createElement("a");l.href=o===n?"":c,l.textContent=a,o===s&&l.setAttribute("aria-current","page"),l.dataset.tool=o,e.append(l),r[o]=l}return t.append(e),document.querySelector("body>header").after(t),{links:r,holder:t}}function $d({serve:n,hand:t,ballId:e,set:i,angle:s}){let r=["reverse","drop","dooley"].includes(n)?n:"cut";return"studio.html?"+new URLSearchParams({lab:r,hand:t,ballId:e||i,set:i,angle:s})}var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,wu=1,Df=2;var Tu=1,Uf=2,Mi=3,ci=0,nn=1,Ie=2,Wi=0,ks=1,Eu=2,Au=3,Cu=4,Nf=5,us=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Vf=201,Hf=202,Gf=203,Pc=204,Ic=205,Wf=206,Xf=207,qf=208,Yf=209,Zf=210,jf=211,Kf=212,Jf=213,$f=214,rl=0,ol=1,al=2,Vs=3,cl=4,ll=5,hl=6,ul=7,Ru=0,Qf=1,tp=2,Xi=0,ep=1,np=2,ip=3,sp=4,rp=5,op=6,ap=7;var Pu=300,js=301,Ks=302,dl=303,fl=304,Ea=306,Vr=1e3,hs=1001,Lc=1002,An=1003,cp=1004;var Aa=1005;var li=1006,pl=1007;var vs=1008;var di=1009,Iu=1010,Lu=1011,ao=1012,ml=1013,Ms=1014,fi=1015,co=1016,gl=1017,xl=1018,lo=1020,Du=35902,Uu=35899,Nu=1021,Fu=1022,jn=1023,Hr=1026,ho=1027,_l=1028,yl=1029,Ou=1030,vl=1031;var Ml=1033,Ca=33776,Ra=33777,Pa=33778,Ia=33779,bl=35840,Sl=35841,wl=35842,Tl=35843,El=36196,Al=37492,Cl=37496,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Ul=37813,Nl=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Vl=37820,Hl=37821,Gl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Zl=36285,jl=36286;var Qo=2300,Dc=2301,Rc=2302,uu=2400,du=2401,fu=2402;var lp=3200,hp=3201;var Bu=0,up=1,qi="",_n="srgb",Hs="srgb-linear",ta="linear",me="srgb";var zs=7680;var pu=519,dp=512,fp=513,pp=514,zu=515,mp=516,gp=517,xp=518,_p=519,mu=35044,Kl=35048;var ku="300 es",ai=2e3,ea=2001;var _i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,jo=Math.PI/180,Gr=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Vu(n,t){return(n%t+t)%t}function I0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function L0(n,t,e){return n!==t?(e-n)/(t-n):0}function Ko(n,t,e){return(1-e)*n+e*t}function D0(n,t,e,i){return Ko(n,t,1-Math.exp(-e*i))}function U0(n,t=1){return t-Math.abs(Vu(n,t*2)-t)}function N0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function F0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function O0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function B0(n,t){return n+Math.random()*(t-n)}function z0(n){return n*(.5-Math.random())}function k0(n){n!==void 0&&(Qd=n);let t=Qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V0(n){return n*jo}function H0(n){return n*Gr}function G0(n){return(n&n-1)===0&&n!==0}function W0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function X0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function q0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Br(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sn={DEG2RAD:jo,RAD2DEG:Gr,generateUUID:Js,clamp:Zt,euclideanModulo:Vu,mapLinear:I0,inverseLerp:L0,lerp:Ko,damp:D0,pingpong:U0,smoothstep:N0,smootherstep:F0,randInt:O0,randFloat:B0,randFloatSpread:z0,seededRandom:k0,degToRad:V0,radToDeg:H0,isPowerOfTwo:G0,ceilPowerOfTwo:W0,floorPowerOfTwo:X0,setQuaternionFromProperEuler:q0,normalize:xn,denormalize:Br},_t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==m||h!==g){let p=1-a,d=c*f+l*m+h*g+u*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,d*v);p=Math.sin(p*S)/M,a=Math.sin(a*S)/M}let _=a*v;if(c=c*p+f*_,l=l*p+m*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*f,t[e+1]=c*g+h*f+l*u-a*m,t[e+2]=l*g+h*m+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new z,tf=new Cn,qt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],v=s[1],y=s[4],_=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*p+a*y+c*S,r[6]=o*d+a*_+c*E,r[1]=l*x+h*v+u*M,r[4]=l*p+h*y+u*S,r[7]=l*d+h*_+u*E,r[2]=f*x+m*v+g*M,r[5]=f*p+m*y+g*S,r[8]=f*d+m*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=e*u+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kh.makeScale(t,e)),this}rotate(t){return this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kh=new qt;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yp(){let n=na("canvas");return n.style.display="block",n}var ef={};function Wr(n){n in ef||(ef[n]=!0,console.warn(n))}function vp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var nf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:t,whitePoint:i,transfer:ta,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:me,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var ae=Y0();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tr===void 0&&(Tr=na("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var j0=0,Hh=new z,yn=class n extends _i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hs,s=hs,r=li,o=vs,a=jn,c=di,l=n.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Js(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Pu;yn.DEFAULT_ANISOTROPY=1;var Ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(m+1)/2,M=(d+1)/2,S=(h+f)/4,E=(u+x)/4,R=(g+p)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends _i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new yn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Nc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ia=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),oc.subVectors(this.max,Vo),Er.subVectors(t.a,Vo),Ar.subVectors(t.b,Vo),Cr.subVectors(t.c,Vo),is.subVectors(Ar,Er),ss.subVectors(Cr,Ar),Ns.subVectors(Er,Cr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ns.z,Ns.y,is.z,0,-is.x,ss.z,0,-ss.x,Ns.z,0,-Ns.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ns.y,Ns.x,0];return!Gh(e,Er,Ar,Cr,oc)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,Er,Ar,Cr,oc))?!1:(ac.crossVectors(is,ss),e=[ac.x,ac.y,ac.z],Gh(e,Er,Ar,Cr,oc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new z,new z,new z,new z,new z,new z,new z,new z],si=new z,rc=new Nn,Er=new z,Ar=new z,Cr=new z,is=new z,ss=new z,Ns=new z,Vo=new z,oc=new z,ac=new z,Fs=new z;function Gh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=t.dot(Fs),l=e.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var K0=new Nn,Ho=new z,Wh=new z,ki=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):K0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);let e=Ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Wh)),this.expandByPoint(Ho.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ni=new z,Xh=new z,cc=new z,rs=new z,qh=new z,lc=new z,Yh=new z,ds=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xh.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=rs.dot(this.direction),c=-rs.dot(cc),l=rs.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(cc,f),m}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,s,r){qh.subVectors(e,t),lc.subVectors(i,t),Yh.crossVectors(qh,lc);let o=this.direction.dot(Yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);let c=a*this.direction.dot(lc.crossVectors(rs,lc));if(c<0)return null;let l=a*this.direction.dot(qh.cross(rs));if(l<0||c+l>o)return null;let h=-a*rs.dot(Yh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,$0)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),os.crossVectors(i,Dn),os.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),os.crossVectors(i,Dn)),os.normalize(),hc.crossVectors(Dn,os),s[0]=os.x,s[4]=hc.x,s[8]=Dn.x,s[1]=os.y,s[5]=hc.y,s[9]=Dn.y,s[2]=os.z,s[6]=hc.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],v=i[3],y=i[7],_=i[11],M=i[15],S=s[0],E=s[4],R=s[8],w=s[12],b=s[1],C=s[5],I=s[9],L=s[13],O=s[2],T=s[6],N=s[10],V=s[14],U=s[3],X=s[7],k=s[11],J=s[15];return r[0]=o*S+a*b+c*O+l*U,r[4]=o*E+a*C+c*T+l*X,r[8]=o*R+a*I+c*N+l*k,r[12]=o*w+a*L+c*V+l*J,r[1]=h*S+u*b+f*O+m*U,r[5]=h*E+u*C+f*T+m*X,r[9]=h*R+u*I+f*N+m*k,r[13]=h*w+u*L+f*V+m*J,r[2]=g*S+x*b+p*O+d*U,r[6]=g*E+x*C+p*T+d*X,r[10]=g*R+x*I+p*N+d*k,r[14]=g*w+x*L+p*V+d*J,r[3]=v*S+y*b+_*O+M*U,r[7]=v*E+y*C+_*T+M*X,r[11]=v*R+y*I+_*N+M*k,r[15]=v*w+y*L+_*V+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*m-i*c*m)+x*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],p=t[14],d=t[15],v=u*p*l-x*f*l+x*c*m-a*p*m-u*c*d+a*f*d,y=g*f*l-h*p*l-g*c*m+o*p*m+h*c*d-o*f*d,_=h*x*l-g*u*l+g*a*m-o*x*m-h*a*d+o*u*d,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*p-o*u*p,S=e*v+i*y+s*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=v*E,t[1]=(x*f*r-u*p*r-x*s*m+i*p*m+u*s*d-i*f*d)*E,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*d+i*c*d)*E,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*m-i*c*m)*E,t[4]=y*E,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*i*m+e*x*m+h*i*d-e*u*d)*E,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*m-e*a*m)*E,t[12]=M*E,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*p+e*u*p)*E,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*E,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,x=o*h,p=o*u,d=a*u,v=c*l,y=c*h,_=c*u,M=i.x,S=i.y,E=i.z;return s[0]=(1-(x+d))*M,s[1]=(m+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(m-_)*S,s[5]=(1-(f+d))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+y)*E,s[9]=(p-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ea)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ea)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new z,ri=new he,J0=new z(0,0,0),$0=new z(1,1,1),os=new z,hc=new z,Dn=new z,rf=new he,of=new Cn,hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q0=0,af=new z,Pr=new Cn,Fi=new he,uc=new z,Go=new z,tg=new z,eg=new Cn,cf=new z(1,0,0),lf=new z(0,1,0),hf=new z(0,0,1),uf={type:"added"},ng={type:"removed"},Ir={type:"childadded",child:null},Zh={type:"childremoved",child:null},Ve=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new hi,i=new Cn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uc.copy(t):uc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Go,uc,this.up):Fi.lookAt(uc,Go,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Fi),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ng),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new z(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new z,Oi=new z,jh=new z,Bi=new z,Lr=new z,Dr=new z,df=new z,Kh=new z,Jh=new z,$h=new z,Qh=new Ce,tu=new Ce,eu=new Ce,ls=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),Oi.subVectors(i,e),jh.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Oi),c=oi.dot(jh),l=Oi.dot(Oi),h=Oi.dot(jh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qh.setScalar(0),tu.setScalar(0),eu.setScalar(0),Qh.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,i),eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qh,r.x),o.addScaledVector(tu,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),Oi.subVectors(t,e),oi.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),oi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,i),Dr.subVectors(r,i),Kh.subVectors(t,i);let c=Lr.dot(Kh),l=Dr.dot(Kh);if(c<=0&&l<=0)return e.copy(i);Jh.subVectors(t,s);let h=Lr.dot(Jh),u=Dr.dot(Jh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Lr,o);$h.subVectors(t,r);let m=Lr.dot($h),g=Dr.dot($h);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Dr,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return df.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(df,a);let d=1/(p+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},dc={h:0,s:0,l:0};function nu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Vu(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nu(o,r,t+1/3),this.g=nu(o,r,t),this.b=nu(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let i=Mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ae.workingToColorSpace(pn.copy(this),t),Math.round(Zt(pn.r*255,0,255))*65536+Math.round(Zt(pn.g*255,0,255))*256+Math.round(Zt(pn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=_n){ae.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(dc);let i=Ko(as.h,dc.h,e),s=Ko(as.s,dc.s,e),r=Ko(as.l,dc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ut;Ut.NAMES=Mp;var ig=0,Vi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=ks,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new z,fc=new _t,sg=0,we=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fc.fromBufferAttribute(this,e),fc.applyMatrix3(t),this.setXY(e,fc.x,fc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Br(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Br(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Br(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Br(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}};var sa=class extends we{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends we{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends we{constructor(t,e,i){super(new Float32Array(t),e,i)}},rg=0,Zn=new he,iu=new Ve,Ur=new z,Un=new Nn,Wo=new Nn,je=new z,Qt=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Un.min,Wo.min),Un.expandByPoint(je),je.addVectors(Un.max,Wo.max),Un.expandByPoint(je)):(Un.expandByPoint(Wo.min),Un.expandByPoint(Wo.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Ur.fromBufferAttribute(t,l),je.add(Ur)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new z,c[R]=new z;let l=new z,h=new z,u=new z,f=new _t,m=new _t,g=new _t,x=new z,p=new z;function d(R,w,b){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[w].add(x),a[b].add(x),c[R].add(p),c[w].add(p),c[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,w=v.length;R<w;++R){let b=v[R],C=b.start,I=b.count;for(let L=C,O=C+I;L<O;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new z,_=new z,M=new z,S=new z;function E(R){M.fromBufferAttribute(s,R),S.copy(M);let w=a[R];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(S,w);let C=_.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,w=v.length;R<w;++R){let b=v[R],C=b.start,I=b.count;for(let L=C,O=C+I;L<O;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new we(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new he,Os=new ds,pc=new ki,pf=new z,mc=new z,gc=new z,xc=new z,su=new z,_c=new z,mf=new z,yc=new z,re=class extends Ve{constructor(t=new Qt,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_c.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(su.fromBufferAttribute(u,t),o?_c.addScaledVector(su,h):_c.addScaledVector(su.sub(e),h))}e.add(_c)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(pc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(pc,pf)===null||Os.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(ff.copy(r).invert(),Os.copy(t.ray).applyMatrix4(ff),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,M=y;_<M;_+=3){let S=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=vc(this,d,t,i,l,h,u,S,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=vc(this,o,t,i,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=o[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,M=y;_<M;_+=3){let S=_,E=_+1,R=_+2;s=vc(this,d,t,i,l,h,u,S,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let v=p,y=p+1,_=p+2;s=vc(this,o,t,i,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function og(n,t,e,i,s,r,o,a){let c;if(t.side===nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;yc.copy(a),yc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(yc);return l<e.near||l>e.far?null:{distance:l,point:yc.clone(),object:n}}function vc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,mc),n.getVertexPosition(c,gc),n.getVertexPosition(l,xc);let h=og(n,t,e,i,mc,gc,xc,mf);if(h){let u=new z;ls.getBarycoord(mf,mc,gc,xc,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,c,l,u,new _t)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,c,l,u,new _t)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};ls.getNormal(mc,gc,xc,f.normal),h.face=f,h.barycoord=u}return h}var fs=class n extends Qt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(x,p,d,v,y,_,M,S,E,R,w){let b=_/E,C=M/R,I=_/2,L=M/2,O=S/2,T=E+1,N=R+1,V=0,U=0,X=new z;for(let k=0;k<N;k++){let J=k*C-L;for(let tt=0;tt<T;tt++){let ot=tt*b-I;X[x]=ot*v,X[p]=J*y,X[d]=O,l.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[d]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(tt/E),u.push(1-k/R),V+=1}}for(let k=0;k<R;k++)for(let J=0;J<E;J++){let tt=f+J+T*k,ot=f+J+T*(k+1),et=f+(J+1)+T*(k+1),Y=f+(J+1)+T*k;c.push(tt,ot,Y),c.push(ot,et,Y),U+=6}a.addGroup(m,U,w),m+=U,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function ag(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var bp={clone:$s,merge:mn},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},oa=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new z,gf=new _t,xf=new _t,Tn=class extends oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nr=-90,Fr=1,Oc=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Nr,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Nr,Fr,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Nr,Fr,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Nr,Fr,t,e);a.layers=this.layers,this.add(a);let c=new Tn(Nr,Fr,t,e);c.layers=this.layers,this.add(c);let l=new Tn(Nr,Fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},aa=class extends yn{constructor(t=[],e=js,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:Wi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=li),new Oc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Se=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Zr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zc=class extends yn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=An,h=An,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends we{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new he,_f=new he,Mc=[],yf=new Nn,ug=new he,Xo=new re,qo=new ki,ca=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),yf.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),qo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),t.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),_f.multiplyMatrices(i,Or),Xo.matrixWorld=_f,Xo.raycast(t,Mc);for(let o=0,a=Mc.length;o<a;o++){let c=Mc[o];c.instanceId=r,c.object=this,e.push(c)}Mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zc(new Float32Array(s*this.count),s,this.count,_l,fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ru=new z,dg=new z,fg=new qt,En=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ru.subVectors(i,e).cross(dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ru),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fg.getNormalMatrix(t),s=this.coplanarPoint(ru).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new ki,pg=new _t(.5,.5),bc=new z,Kr=class{constructor(t=new En,e=new En,i=new En,s=new En,r=new En,o=new En){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],x=r[9],p=r[10],d=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,m-h,d-g,M-v).normalize(),s[1].setComponents(l+o,m+h,d+g,M+v).normalize(),s[2].setComponents(l+a,m+u,d+x,M+y).normalize(),s[3].setComponents(l-a,m-u,d-x,M-y).normalize(),i)s[4].setComponents(c,f,p,_).normalize(),s[5].setComponents(l-c,m-f,d-p,M-_).normalize();else if(s[4].setComponents(l-c,m-f,d-p,M-_).normalize(),e===ai)s[5].setComponents(l+c,m+f,d+p,M+_).normalize();else if(e===ea)s[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=pg.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bc.x=s.normal.x>0?t.max.x:t.min.x,bc.y=s.normal.y>0?t.max.y:t.min.y,bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},kc=new z,Vc=new z,vf=new he,Yo=new ds,Sc=new ki,ou=new z,Mf=new z,Jr=class extends Ve{constructor(t=new Qt,e=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kc.fromBufferAttribute(e,s-1),Vc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kc.distanceTo(Vc);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,t.ray.intersectsSphere(Sc)===!1)return;vf.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=l){let d=h.getX(x),v=h.getX(x+1),y=wc(this,t,Yo,c,d,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),d=wc(this,t,Yo,c,x,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=l){let d=wc(this,t,Yo,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=wc(this,t,Yo,c,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(kc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),e.distanceSqToSegment(kc,Vc,ou,Mf)>i)return;ou.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ou);if(!(l<t.near||l>t.far))return{distance:l,point:Mf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var bf=new z,Sf=new z,Hc=class extends Jr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)bf.fromBufferAttribute(e,s),Sf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bf.distanceTo(Sf);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends yn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends yn{constructor(t,e,i=Ms,s,r,o,a=An,c=An,l,h=Hr,u=1){if(h!==Hr&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ha=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ws=class n extends Qt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new _t;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=i+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vi=class n extends Qt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,x=[],p=i/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2));function v(){let _=new z,M=new z,S=0,E=(e-t)/i;for(let R=0;R<=r;R++){let w=[],b=R/r,C=b*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,O=L*c+a,T=Math.sin(O),N=Math.cos(O);M.x=C*T,M.y=-b*i+p,M.z=C*N,u.push(M.x,M.y,M.z),_.set(T,E,N).normalize(),f.push(_.x,_.y,_.z),m.push(L,1-b),w.push(g++)}x.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let b=x[w][R],C=x[w+1][R],I=x[w+1][R+1],L=x[w][R+1];(t>0||w!==0)&&(h.push(b,C,L),S+=3),(e>0||w!==r-1)&&(h.push(C,I,L),S+=3)}l.addGroup(d,S,0),d+=S}function y(_){let M=g,S=new _t,E=new z,R=0,w=_===!0?t:e,b=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*b,0),f.push(0,b,0),m.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let O=I/s*c+a,T=Math.cos(O),N=Math.sin(O);E.x=w*N,E.y=p*b,E.z=w*T,u.push(E.x,E.y,E.z),f.push(0,b,0),S.x=T*.5+.5,S.y=N*.5*b+.5,m.push(S.x,S.y),g++}for(let I=0;I<s;I++){let L=M+I,O=C+I;_===!0?h.push(O,O+1,L):h.push(O+1,O,L),R+=3}l.addGroup(d,R,_===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class n extends vi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new he;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gc=class extends Qr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Tc=new z,au=new Wu,cu=new Wu,lu=new Wu,Hi=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Tc.subVectors(s[0],s[1]).add(s[0]),l=Tc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),au.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),cu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),lu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(au.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),cu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(au.calc(c),cu.calc(c),lu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function mg(n,t){let e=1-n;return e*e*t}function gg(n,t){return 2*(1-n)*n*t}function xg(n,t){return n*n*t}function Jo(n,t,e,i){return mg(n,t)+gg(n,e)+xg(n,i)}function _g(n,t){let e=1-n;return e*e*e*t}function yg(n,t){let e=1-n;return 3*e*e*n*t}function vg(n,t){return 3*(1-n)*n*n*t}function Mg(n,t){return n*n*n*t}function $o(n,t,e,i,s){return _g(n,t)+yg(n,e)+vg(n,i)+Mg(n,s)}var ua=class extends On{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($o(t,s.x,r.x,o.x,a.x),$o(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends On{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($o(t,s.x,r.x,o.x,a.x),$o(t,s.y,r.y,o.y,a.y),$o(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends On{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends On{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends On{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends On{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y),Jo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(wf(a,c.x,l.x,h.x,u.x),wf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},gu=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Hi,CubicBezierCurve:ua,CubicBezierCurve3:Wc,EllipseCurve:Qr,LineCurve:da,LineCurve3:Xc,QuadraticBezierCurve:fa,QuadraticBezierCurve3:pa,SplineCurve:ma}),qc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new gu[s.type]().fromJSON(s))}return this}},Xs=class extends qc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new da(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new fa(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ua(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Qr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},to=class extends Xs{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Xs().fromJSON(s))}return this}};function bg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Sp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Ag(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let m=n[f],g=n[f+1];m<a&&(a=m),g<c&&(c=g),m>h&&(h=m),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ga(r,o,e,a,c,l,0),o}function Sp(n,t,e,i,s){let r;if(s===Bg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Tf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Tf(o/i|0,n[o],n[o+1],r);return r&&eo(r,r.next)&&(_a(r),r=r.next),r}function qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(eo(e,e.next)||Ae(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ga(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Lg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?wg(n,i,s,r):Sg(n)){t.push(c.i,n.i,l.i),_a(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Tg(qs(n),t),ga(n,t,e,i,s,r,2)):o===2&&Eg(n,t,e,i,s,r):ga(qs(n),t,e,i,s,r,1);break}}}function Sg(n){let t=n.prev,e=n,i=n.next;if(Ae(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),m=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&Zo(s,a,r,c,o,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,m=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),p=Math.max(h,u,f),d=xu(m,g,t,e,i),v=xu(x,p,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Zo(a,h,c,u,l,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Zo(a,h,c,u,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Zo(a,h,c,u,l,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Zo(a,h,c,u,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Tg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!eo(i,s)&&Tp(i,e,e.next,s)&&xa(i,s)&&xa(s,i)&&(t.push(i.i,e.i,s.i),_a(e),_a(e.next),e=n=s),e=e.next}while(e!==n);return qs(e)}function Eg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let c=Ep(o,a);o=qs(o,o.next),c=qs(c,c.next),ga(o,t,e,i,s,r,0),ga(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ag(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Sp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ug(l))}s.sort(Cg);for(let r=0;r<s.length;r++)e=Rg(s[r],e);return e}function Cg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Rg(n,t){let e=Pg(n,t);if(!e)return t;let i=Ep(e,n);return qs(i,i.next),qs(e,e.next)}function Pg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(eo(n,e))return e;do{if(eo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&wp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);xa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ig(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ig(n,t){return Ae(n.prev,n,t.prev)<0&&Ae(t.next,n,n.next)<0}function Lg(n,t,e,i){let s=n;do s.z===0&&(s.z=xu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function xu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ug(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function wp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Zo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&wp(n,t,e,i,s,r,o,a)}function Ng(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Fg(n,t)&&(xa(n,t)&&xa(t,n)&&Og(n,t)&&(Ae(n.prev,n,t.prev)||Ae(n,t.prev,t))||eo(n,t)&&Ae(n.prev,n,n.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function eo(n,t){return n.x===t.x&&n.y===t.y}function Tp(n,t,e,i){let s=Ac(Ae(n,t,e)),r=Ac(Ae(n,t,i)),o=Ac(Ae(e,i,n)),a=Ac(Ae(e,i,t));return!!(s!==r&&o!==a||s===0&&Ec(n,e,t)||r===0&&Ec(n,i,t)||o===0&&Ec(e,n,i)||a===0&&Ec(e,t,i))}function Ec(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ac(n){return n>0?1:n<0?-1:0}function Fg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Tp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xa(n,t){return Ae(n.prev,n,n.next)<0?Ae(n,t,n.next)>=0&&Ae(n,n.prev,t)>=0:Ae(n,t,n.prev)<0||Ae(n,n.next,t)<0}function Og(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){let e=_u(n.i,n.x,n.y),i=_u(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tf(n,t,e,i){let s=_u(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yu=class{static triangulate(t,e,i=2){return bg(t,e,i)}},kr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ef(t),Af(i,t);let o=t.length;e.forEach(Ef);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Af(i,e[c]);let a=yu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ef(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Af(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ya=class n extends Qt{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new z,f=new _t,m=new z,g=new z,x=new z,p=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,m.x=d*1,m.y=-p,m.z=d*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=e;v++){let y=i+v*h*s,_=Math.sin(y),M=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let E=c[3*S+0]*_,R=c[3*S+1],w=c[3*S+0]*M;l.push(E,R,w)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,M=_,S=_+t.length,E=_+t.length+1,R=_+1;r.push(M,S,R),r.push(E,R,S)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Gi=class n extends Qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let v=d*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let y=v+l*d,_=v+l*(d+1),M=v+1+l*(d+1),S=v+1+l*d;m.push(y,_,S),m.push(_,M,S)}this.setIndex(m),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},no=class n extends Qt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,m=new z,g=new _t;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let d=r+p/i*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(i+1);for(let d=0;d<i;d++){let v=d+p,y=v,_=v+i+1,M=v+i+2,S=v+1;a.push(y,_,S),a.push(_,M,S)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},va=class n extends Qt{constructor(t=new to([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),m=f.shape,g=f.holes;kr.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=g.length;p<d;p++){let v=g[p];kr.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=kr.triangulateShape(m,g);for(let p=0,d=g.length;p<d;p++){let v=g[p];m=m.concat(v)}for(let p=0,d=m.length;p<d;p++){let v=m[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,d=x.length;p<d;p++){let v=x[p],y=v[0]+u,_=v[1]+u,M=v[2]+u;i.push(y,_,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function zg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ui=class n extends Qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,m=[],g=[],x=[],p=[];for(let d=0;d<=i;d++){let v=[],y=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let S=M/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+_,1-y),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let y=h[d][v+1],_=h[d][v],M=h[d+1][v],S=h[d+1][v+1];(d!==0||o>0)&&m.push(y,_,S),(d!==i-1||c<Math.PI)&&m.push(_,M,S)}this.setIndex(m),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var io=class n extends Qt{constructor(t=new pa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new _t,h=new z,u=[],f=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),d()}function p(y){h=t.getPointAt(y/e,h);let _=o.normals[y],M=o.binormals[y];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);c.x=w*_.x+R*M.x,c.y=w*_.y+R*M.y,c.z=w*_.z+R*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let M=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),E=(s+1)*y+_,R=(s+1)*(y-1)+_;g.push(M,S,R),g.push(S,E,R)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new gu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var He=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yc=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Ma=class extends ps{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Cc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function kg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=t,a=2*e-i;break;case fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=t,c=2*i-e;break;case fu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+v*o[l+M]+y*o[c+M]+_*o[u+M];return r}},Kc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Jc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cc(e,this.TimeBufferType),this.values=Cc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cc(t.times,Array),values:Cc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case Rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&kg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Dc;var ms=class extends Bn{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Qo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};$c.prototype.ValueTypeName="color";var Qc=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Qc.prototype.ValueTypeName="number";var tl=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ba=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Bn{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Qo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="vector";var nl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ap=new nl,il=class{constructor(t){this.manager=t!==void 0?t:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},so=class extends Sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hu=new he,Cf=new z,Rf=new z,vu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cf),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xs=class extends oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends vu{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xu="\\[\\]\\.:\\/",Vg=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",Hg="[^"+Xu.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",qu),Wg=/(WCOD+)?/.source.replace("WCOD",Hg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),Yg=new RegExp("^"+Gg+Wg+Xg+qg+"$"),Zg=["material","materials","bones","map"],bu=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=Yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=bu;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a2=new Float32Array(1);var Pf=new he,wa=class{constructor(t,e,i=0,s=1/0){this.ray=new ds(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,i=[]){return Su(t,this,i,e),i.sort(If),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Su(t[s],this,i,e);return i.sort(If),i}};function If(n,t){return n.distance-t.distance}function Su(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Su(r[o],t,e,!0)}}var ro=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oo=class extends Hc{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ut(i),s=new Ut(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,m=0,g=-a;f<=e;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=f===r?i:s;x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3}let h=new Qt;h.setAttribute("position",new zt(c,3)),h.setAttribute("color",new zt(l,3));let u=new ps({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ta=class extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yu(n,t,e,i){let s=jg(i);switch(e){case Nu:return n*t;case _l:return n*t/s.components*s.byteLength;case yl:return n*t/s.components*s.byteLength;case Ou:return n*t*2/s.components*s.byteLength;case vl:return n*t*2/s.components*s.byteLength;case Fu:return n*t*3/s.components*s.byteLength;case jn:return n*t*4/s.components*s.byteLength;case Ml:return n*t*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Tl:return Math.max(n,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(n,8)*Math.max(t,8)/2;case El:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(n){switch(n){case di:case Iu:return{byteLength:1,components:1};case ao:case Lu:case co:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Ms:case ml:case fi:return{byteLength:4,components:1};case Du:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function s1(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var r1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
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
#endif`,a1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f1=`#ifdef USE_BATCHING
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
#endif`,p1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,R1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P1=`vec3 transformedNormal = objectNormal;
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
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`struct PhysicalMaterial {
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,A_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,P_=`#define TOON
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
}`,I_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,F_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:r1,alphahash_pars_fragment:o1,alphamap_fragment:a1,alphamap_pars_fragment:c1,alphatest_fragment:l1,alphatest_pars_fragment:h1,aomap_fragment:u1,aomap_pars_fragment:d1,batching_pars_vertex:f1,batching_vertex:p1,begin_vertex:m1,beginnormal_vertex:g1,bsdfs:x1,iridescence_fragment:_1,bumpmap_pars_fragment:y1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:M1,clipping_planes_pars_vertex:b1,clipping_planes_vertex:S1,color_fragment:w1,color_pars_fragment:T1,color_pars_vertex:E1,color_vertex:A1,common:C1,cube_uv_reflection_fragment:R1,defaultnormal_vertex:P1,displacementmap_pars_vertex:I1,displacementmap_vertex:L1,emissivemap_fragment:D1,emissivemap_pars_fragment:U1,colorspace_fragment:N1,colorspace_pars_fragment:F1,envmap_fragment:O1,envmap_common_pars_fragment:B1,envmap_pars_fragment:z1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:J1,envmap_vertex:V1,fog_vertex:H1,fog_pars_vertex:G1,fog_fragment:W1,fog_pars_fragment:X1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:Y1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:j1,lights_pars_begin:K1,lights_toon_fragment:$1,lights_toon_pars_fragment:Q1,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:xx,morphcolor_vertex:_x,morphnormal_vertex:yx,morphtarget_pars_vertex:vx,morphtarget_vertex:Mx,normal_fragment_begin:bx,normal_fragment_maps:Sx,normal_pars_fragment:wx,normal_pars_vertex:Tx,normal_vertex:Ex,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Ix,opaque_fragment:Lx,packing:Dx,premultiplied_alpha_fragment:Ux,project_vertex:Nx,dithering_fragment:Fx,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Gx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:Zx,specularmap_pars_fragment:jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:Jx,transmission_fragment:$x,transmission_pars_fragment:Qx,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:c_,cube_frag:l_,depth_vert:h_,depth_frag:u_,distanceRGBA_vert:d_,distanceRGBA_frag:f_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:x_,meshbasic_vert:__,meshbasic_frag:y_,meshlambert_vert:v_,meshlambert_frag:M_,meshmatcap_vert:b_,meshmatcap_frag:S_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:E_,meshphong_frag:A_,meshphysical_vert:C_,meshphysical_frag:R_,meshtoon_vert:P_,meshtoon_frag:I_,points_vert:L_,points_frag:D_,shadow_vert:U_,shadow_frag:N_,sprite_vert:F_,sprite_frag:O_},wt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},bi={basic:{uniforms:mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:mn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:mn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:mn([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:mn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:mn([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:mn([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:mn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:mn([wt.lights,wt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};bi.physical={uniforms:mn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Jl={r:0,b:0,g:0},Qs=new hi,B_=new he;function z_(n,t,e,i,s,r,o){let a=new Ut(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,M=g(y);M===null?d(a,c):M&&M.isColor&&(d(M,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Ea)?(h===void 0&&(h=new re(new fs(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:$s(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Qs)),h.material.toneMapped=ae.getTransfer(M.colorSpace)!==me,(u!==M||f!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,m=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new re(new Gi(2,2),new Fn({name:"BackgroundMaterial",uniforms:$s(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,m=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,_){y.getRGB(Jl,Gu(n)),i.buffers.color.setClear(Jl.r,Jl.g,Jl.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:p,dispose:v}}function k_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,C,I,L,O){let T=!1,N=u(L,I,C);r!==N&&(r=N,l(r.object)),T=m(b,L,I,O),T&&g(b,L,I,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(T||o)&&(o=!1,_(b,C,I,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,C,I){let L=I.wireframe===!0,O=i[b.id];O===void 0&&(O={},i[b.id]=O);let T=O[C.id];T===void 0&&(T={},O[C.id]=T);let N=T[L];return N===void 0&&(N=f(c()),T[L]=N),N}function f(b){let C=[],I=[],L=[];for(let O=0;O<e;O++)C[O]=0,I[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:b,attributes:{},index:null}}function m(b,C,I,L){let O=r.attributes,T=C.attributes,N=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let k=O[U],J=T[U];if(J===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),k===void 0||k.attribute!==J||J&&k.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function g(b,C,I,L){let O={},T=C.attributes,N=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let k=T[U];k===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let J={};J.attribute=k,k&&k.data&&(J.data=k.data),O[U]=J,N++}r.attributes=O,r.attributesNum=N,r.index=L}function x(){let b=r.newAttributes;for(let C=0,I=b.length;C<I;C++)b[C]=0}function p(b){d(b,0)}function d(b,C){let I=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;I[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),O[b]!==C&&(n.vertexAttribDivisor(b,C),O[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==b[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function y(b,C,I,L,O,T,N){N===!0?n.vertexAttribIPointer(b,C,I,O,T):n.vertexAttribPointer(b,C,I,L,O,T)}function _(b,C,I,L){x();let O=L.attributes,T=I.getAttributes(),N=C.defaultAttributeValues;for(let V in T){let U=T[V];if(U.location>=0){let X=O[V];if(X===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let k=X.normalized,J=X.itemSize,tt=t.get(X);if(tt===void 0)continue;let ot=tt.buffer,et=tt.type,Y=tt.bytesPerElement,B=et===n.INT||et===n.UNSIGNED_INT||X.gpuType===ml;if(X.isInterleavedBufferAttribute){let H=X.data,j=H.stride,nt=X.offset;if(H.isInstancedInterleavedBuffer){for(let K=0;K<U.locationSize;K++)d(U.location+K,H.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<U.locationSize;K++)p(U.location+K);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let K=0;K<U.locationSize;K++)y(U.location+K,J/U.locationSize,et,k,j*Y,(nt+J/U.locationSize*K)*Y,B)}else{if(X.isInstancedBufferAttribute){for(let H=0;H<U.locationSize;H++)d(U.location+H,X.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<U.locationSize;H++)p(U.location+H);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let H=0;H<U.locationSize;H++)y(U.location+H,J/U.locationSize,et,k,J*Y,J/U.locationSize*H*Y,B)}}else if(N!==void 0){let k=N[V];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(U.location,k);break;case 3:n.vertexAttrib3fv(U.location,k);break;case 4:n.vertexAttrib4fv(U.location,k);break;default:n.vertexAttrib1fv(U.location,k)}}}}v()}function M(){R();for(let b in i){let C=i[b];for(let I in C){let L=C[I];for(let O in L)h(L[O].object),delete L[O];delete C[I]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let I in C){let L=C[I];for(let O in L)h(L[O].object),delete L[O];delete C[I]}delete i[b.id]}function E(b){for(let C in i){let I=i[C];if(I[b.id]===void 0)continue;let L=I[b.id];for(let O in L)h(L[O].object),delete L[O];delete I[b.id]}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function V_(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function c(l,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function H_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==jn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==di&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==fi&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:S}}function G_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new En,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,y=v*4,_=d.clippingState||null;c.value=_,_=h(g,f,y,m);for(let M=0;M!==y;++M)_[M]=e[M];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,_=m;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function W_(n){let t=new WeakMap;function e(o,a){return a===dl?o.mapping=js:a===fl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dl||a===fl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fo=4,Cp=[.125,.215,.35,.446,.526,.582],nr=20,Zu=new xs,Rp=new Ut,ju=null,Ku=0,Ju=0,$u=!1,er=(1+Math.sqrt(5))/2,uo=1/er,Pp=[new z(-er,uo,0),new z(er,uo,0),new z(-uo,0,er),new z(uo,0,er),new z(0,er,-uo),new z(0,er,uo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],X_=new z,th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=X_}=r;ju=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ju,Ku,Ju),this._renderer.xr.enabled=$u,t.scissorTest=!1,$l(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ju=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:co,format:jn,colorSpace:Hs,depthBuffer:!1},s=Ip(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ip(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q_(r)),this._blurMaterial=Y_(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Zu)}_sceneToCubeUV(t,e,i,s,r){let c=new Tn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(Rp),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Re({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),p=new re(new fs,x),d=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,d=!0):(x.color.copy(Rp),d=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;$l(s,_*M,y>2?M:0,M,M),u.setRenderTarget(s),d&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;$l(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Zu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pp[(s-r-1)%Pp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*nr-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):nr;p>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${nr}`);let d=[],v=0;for(let E=0;E<nr;++E){let R=E/x,w=Math.exp(-R*R/2);d.push(w),E===0?v+=w:E<p&&(v+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let _=this._sizeLods[s],M=3*_*(s>y-fo?s-y+fo:0),S=4*(this._cubeSize-_);$l(e,M,S,3*_,2*_),c.setRenderTarget(e),c.render(u,Zu)}};function q_(n){let t=[],e=[],i=[],s=n,r=n-fo+1+Cp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-fo?c=Cp[o-n+fo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,d=1,v=new Float32Array(x*g*m),y=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let S=0;S<m;S++){let E=S%3*2/3-1,R=S>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(w,x*g*S),y.set(f,p*g*S);let b=[S,S,S,S,S,S];_.set(b,d*g*S)}let M=new Qt;M.setAttribute("position",new we(v,x)),M.setAttribute("uv",new we(y,p)),M.setAttribute("faceIndex",new we(_,d)),t.push(M),s>fo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ip(n,t,e){let i=new yi(n,t,e);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $l(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Y_(n,t,e){let i=new Float32Array(nr),s=new z(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Lp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Dp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function Z_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===dl||c===fl,h=c===js||c===Ks;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new th(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new th(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function j_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function K_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],S=v[y+1],E=v[y+2];f.push(M,S,S,E,E,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,S=y+1,E=y+2;f.push(M,S,S,E,E,M)}}else return;let p=new(Hu(f)?ra:sa)(f,1);p.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function J_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),e.update(m,i,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function u(f,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=m[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Q_(n,t,e){let i=new WeakMap,s=new Ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*u),E=new ia(S,_,M,u);E.type=fi,E.needsUpdate=!0;let R=y*4;for(let b=0;b<u;b++){let C=p[b],I=d[b],L=v[b],O=_*M*4*b;for(let T=0;T<C.count;T++){let N=T*R;m===!0&&(s.fromBufferAttribute(C,T),S[O+N+0]=s.x,S[O+N+1]=s.y,S[O+N+2]=s.z,S[O+N+3]=0),g===!0&&(s.fromBufferAttribute(I,T),S[O+N+4]=s.x,S[O+N+5]=s.y,S[O+N+6]=s.z,S[O+N+7]=0),x===!0&&(s.fromBufferAttribute(L,T),S[O+N+8]=s.x,S[O+N+9]=s.y,S[O+N+10]=s.z,S[O+N+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new _t(_,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ty(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $p=new yn,Up=new la(1,1),Qp=new ia,tm=new Fc,em=new aa,Np=[],Fp=[],Op=new Float32Array(16),Bp=new Float32Array(9),zp=new Float32Array(4);function mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Np[s];if(r===void 0&&(r=new Float32Array(s),Np[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eh(n,t){let e=Fp[t];e===void 0&&(e=new Int32Array(t),Fp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;zp.set(i),n.uniformMatrix2fv(this.addr,!1,zp),We(e,i)}}function oy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Bp.set(i),n.uniformMatrix3fv(this.addr,!1,Bp),We(e,i)}}function ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Op.set(i),n.uniformMatrix4fv(this.addr,!1,Op),We(e,i)}}function cy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Up.compareFunction=zu,r=Up):r=$p,e.setTexture2D(t||r,s)}function xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tm,s)}function _y(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||em,s)}function yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qp,s)}function vy(n){switch(n){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return cy;case 35667:case 35671:return ly;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}function My(n,t){n.uniform1fv(this.addr,t)}function by(n,t){let e=mo(t,this.size,2);n.uniform2fv(this.addr,e)}function Sy(n,t){let e=mo(t,this.size,3);n.uniform3fv(this.addr,e)}function wy(n,t){let e=mo(t,this.size,4);n.uniform4fv(this.addr,e)}function Ty(n,t){let e=mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ey(n,t){let e=mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ay(n,t){let e=mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cy(n,t){n.uniform1iv(this.addr,t)}function Ry(n,t){n.uniform2iv(this.addr,t)}function Py(n,t){n.uniform3iv(this.addr,t)}function Iy(n,t){n.uniform4iv(this.addr,t)}function Ly(n,t){n.uniform1uiv(this.addr,t)}function Dy(n,t){n.uniform2uiv(this.addr,t)}function Uy(n,t){n.uniform3uiv(this.addr,t)}function Ny(n,t){n.uniform4uiv(this.addr,t)}function Fy(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$p,r[o])}function Oy(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tm,r[o])}function By(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||em,r[o])}function zy(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function ky(n){switch(n){case 5126:return My;case 35664:return by;case 35665:return Sy;case 35666:return wy;case 35674:return Ty;case 35675:return Ey;case 35676:return Ay;case 5124:case 35670:return Cy;case 35667:case 35671:return Ry;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ly;case 36294:return Dy;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}var td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vy(e.type)}},ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ky(e.type)}},nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function kp(n,t){n.seq.push(t),n.map[t.id]=t}function Vy(n,t,e){let i=n.name,s=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),o=Qu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kp(e,l===void 0?new td(a,n,t):new ed(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new nd(a),kp(e,u)),e=u}}}var po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Vy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Vp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Hy=37297,Gy=0;function Wy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Hp=new qt;function Xy(n){ae._getMatrix(Hp,ae.workingColorSpace,n);let t=`mat3( ${Hp.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case ta:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Gp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wy(n.getShaderSource(t),a)}else return r}function qy(n,t){let e=Xy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yy(n,t){let e;switch(t){case ep:e="Linear";break;case np:e="Reinhard";break;case ip:e="Cineon";break;case sp:e="ACESFilmic";break;case op:e="AgX";break;case ap:e="Neutral";break;case rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new z;function Zy(){ae.getLuminanceCoefficients(Ql);let n=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Ky(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function La(n){return n!==""}function Wp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(n){return n.replace($y,tv)}var Qy=new Map;function tv(n,t){let e=Kt[t];if(e===void 0){let i=Qy.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return id(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(n){return n.replace(ev,nv)}function nv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function iv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Ks:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function ov(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function av(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=iv(e),l=sv(e),h=rv(e),u=ov(e),f=av(e),m=jy(e),g=Ky(r),x=s.createProgram(),p,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(La).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(La).join(`
`),d.length>0&&(d+=`
`)):(p=[Yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),d=[Yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),Zy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=id(o),o=Wp(o,e),o=Xp(o,e),a=id(a),a=Wp(a,e),a=Xp(a,e),o=qp(o),a=qp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+p+o,_=v+d+a,M=Vp(s,s.VERTEX_SHADER,y),S=Vp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(S)||"",T=I.trim(),N=L.trim(),V=O.trim(),U=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let k=Gp(s,M,"vertex"),J=Gp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+T+`
`+k+`
`+J)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(N===""||V==="")&&(X=!1);X&&(C.diagnostics={runnable:U,programLog:T,vertexShader:{log:N,prefix:p},fragmentShader:{log:V,prefix:d}})}s.deleteShader(M),s.deleteShader(S),R=new po(s,x),w=Jy(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Hy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var lv=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rd(t),e.set(t,i)),i}},rd=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function hv(n,t,e,i,s,r,o){let a=new qr,c=new sd,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,b,C,I,L){let O=I.fog,T=L.geometry,N=w.isMeshStandardMaterial?I.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),U=V&&V.mapping===Ea?V.image.height:null,X=g[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let k=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,J=k!==void 0?k.length:0,tt=0;T.morphAttributes.position!==void 0&&(tt=1),T.morphAttributes.normal!==void 0&&(tt=2),T.morphAttributes.color!==void 0&&(tt=3);let ot,et,Y,B;if(X){let le=bi[X];ot=le.vertexShader,et=le.fragmentShader}else ot=w.vertexShader,et=w.fragmentShader,c.update(w),Y=c.getVertexShaderID(w),B=c.getFragmentShaderID(w);let H=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,it=!!w.map,Et=!!w.matcap,D=!!V,pt=!!w.aoMap,lt=!!w.lightMap,xt=!!w.bumpMap,yt=!!w.normalMap,$t=!!w.displacementMap,Ct=!!w.emissiveMap,It=!!w.metalnessMap,ie=!!w.roughnessMap,ue=w.anisotropy>0,F=w.clearcoat>0,A=w.dispersion>0,Z=w.iridescence>0,rt=w.sheen>0,at=w.transmission>0,st=ue&&!!w.anisotropyMap,Ft=F&&!!w.clearcoatMap,gt=F&&!!w.clearcoatNormalMap,Rt=F&&!!w.clearcoatRoughnessMap,Nt=Z&&!!w.iridescenceMap,mt=Z&&!!w.iridescenceThicknessMap,St=rt&&!!w.sheenColorMap,Vt=rt&&!!w.sheenRoughnessMap,At=!!w.specularMap,vt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,G=at&&!!w.transmissionMap,ft=at&&!!w.thicknessMap,ut=!!w.gradientMap,Pt=!!w.alphaMap,dt=w.alphaTest>0,ct=!!w.alphaHash,Lt=!!w.extensions,Xt=Xi;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let de={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:ot,fragmentShader:et,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:B,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Hs,alphaToCoverage:!!w.alphaToCoverage,map:it,matcap:Et,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:U,aoMap:pt,lightMap:lt,bumpMap:xt,normalMap:yt,displacementMap:f&&$t,emissiveMap:Ct,normalMapObjectSpace:yt&&w.normalMapType===up,normalMapTangentSpace:yt&&w.normalMapType===Bu,metalnessMap:It,roughnessMap:ie,anisotropy:ue,anisotropyMap:st,clearcoat:F,clearcoatMap:Ft,clearcoatNormalMap:gt,clearcoatRoughnessMap:Rt,dispersion:A,iridescence:Z,iridescenceMap:Nt,iridescenceThicknessMap:mt,sheen:rt,sheenColorMap:St,sheenRoughnessMap:Vt,specularMap:At,specularColorMap:vt,specularIntensityMap:Wt,transmission:at,transmissionMap:G,thicknessMap:ft,gradientMap:ut,opaque:w.transparent===!1&&w.blending===ks&&w.alphaToCoverage===!1,alphaMap:Pt,alphaTest:dt,alphaHash:ct,combine:w.combine,mapUv:it&&x(w.map.channel),aoMapUv:pt&&x(w.aoMap.channel),lightMapUv:lt&&x(w.lightMap.channel),bumpMapUv:xt&&x(w.bumpMap.channel),normalMapUv:yt&&x(w.normalMap.channel),displacementMapUv:$t&&x(w.displacementMap.channel),emissiveMapUv:Ct&&x(w.emissiveMap.channel),metalnessMapUv:It&&x(w.metalnessMap.channel),roughnessMapUv:ie&&x(w.roughnessMap.channel),anisotropyMapUv:st&&x(w.anisotropyMap.channel),clearcoatMapUv:Ft&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(w.sheenRoughnessMap.channel),specularMapUv:At&&x(w.specularMap.channel),specularColorMapUv:vt&&x(w.specularColorMap.channel),specularIntensityMapUv:Wt&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:ft&&x(w.thicknessMap.channel),alphaMapUv:Pt&&x(w.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(yt||ue),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!T.attributes.uv&&(it||Pt),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:L.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:tt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:it&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:Ct&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ie,flipSided:w.side===nn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function d(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(b,w),y(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let b=g[w.type],C;if(b){let I=bi[b];C=bp.clone(I.uniforms)}else C=w.uniforms;return C}function M(w,b){let C;for(let I=0,L=h.length;I<L;I++){let O=h[I];if(O.cacheKey===b){C=O,++C.usedTimes;break}}return C===void 0&&(C=new cv(n,b,w,r),h.push(C)),C}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:R}}function uv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function jp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,m,g,x,p){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=p),t++,d}function a(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(u,f,m,g,x,p){let d=o(u,f,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||dv),i.length>1&&i.sort(f||Zp),s.length>1&&s.sort(f||Zp)}function h(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new jp,n.set(i,[o])):s>=r.length?(o=new jp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function pv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ut};break;case"SpotLight":e={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function mv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gv=0;function xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _v(n){let t=new pv,e=mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new he,o=new he;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,v=0,y=0,_=0,M=0,S=0,E=0;l.sort(xv);for(let w=0,b=l.length;w<b;w++){let C=l[w],I=C.color,L=C.intensity,O=C.distance,T=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,u+=I.g*L,f+=I.b*L;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],L);E++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,U=e.get(C);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=T,i.directionalShadowMatrix[m]=C.shadow.matrix,v++}i.directional[m]=N,m++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(I).multiplyScalar(L),N.distance=O,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[x]=N;let V=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,V.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[x]=V.matrix,C.castShadow){let U=e.get(C);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=T,_++}x++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(I).multiplyScalar(L),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=N,p++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let V=C.shadow,U=e.get(C);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=T,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=N,g++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(L),N.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[d]=N,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=E,i.version=gv++)}function c(l,h){let u=0,f=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let y=l[d];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Kp(n){let t=new _v(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kp(n),t.set(s,[a])):r>=o.length?(a=new Kp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`;function bv(n,t,e){let i=new Kr,s=new _t,r=new _t,o=new Ce,a=new Yc({depthPacking:hp}),c=new Zc,l={},h=e.maxTextureSize,u={[ci]:nn,[nn]:ci,[Ie]:Ie},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:vv,fragmentShader:Mv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let d=this.type;this.render=function(S,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Wi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==Mi&&this.type===Mi,O=d===Mi&&this.type!==Mi;for(let T=0,N=S.length;T<N;T++){let V=S[T],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();if(s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||L===!0||O===!0){let J=this.type!==Mi?{minFilter:An,magFilter:An}:{};U.map!==null&&U.map.dispose(),U.map=new yi(s.x,s.y,J),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let k=U.getViewportCount();for(let J=0;J<k;J++){let tt=U.getViewport(J);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),I.viewport(o),U.updateMatrices(V,J),i=U.getFrustum(),_(E,R,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===Mi&&v(U,R),U.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(w,b,C)};function v(S,E){let R=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,R,f,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,R,m,x,null)}function y(S,E,R,w){let b=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=b.uuid,L=E.uuid,O=l[I];O===void 0&&(O={},l[I]=O);let T=O[L];T===void 0&&(T=b.clone(),O[L]=T,E.addEventListener("dispose",M)),b=T}if(b.visible=E.visible,b.wireframe=E.wireframe,w===Mi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=R}return b}function _(S,E,R,w,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=t.update(S),O=S.material;if(Array.isArray(O)){let T=L.groups;for(let N=0,V=T.length;N<V;N++){let U=T[N],X=O[U.materialIndex];if(X&&X.visible){let k=y(S,X,w,b);S.onBeforeShadow(n,S,E,R,L,k,U),n.renderBufferDirect(R,null,L,k,S,U),S.onAfterShadow(n,S,E,R,L,k,U)}}}else if(O.visible){let T=y(S,O,w,b);S.onBeforeShadow(n,S,E,R,L,T,null),n.renderBufferDirect(R,null,L,T,S,null),S.onAfterShadow(n,S,E,R,L,T,null)}}let I=S.children;for(let L=0,O=I.length;L<O;L++)_(I[L],E,R,w,b)}function M(S){S.target.removeEventListener("dispose",M);for(let R in l){let w=l[R],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Sv={[rl]:ol,[al]:hl,[cl]:ul,[Vs]:ll,[ol]:rl,[hl]:al,[ul]:cl,[ll]:Vs};function wv(n,t){function e(){let G=!1,ft=new Ce,ut=null,Pt=new Ce(0,0,0,0);return{setMask:function(dt){ut!==dt&&!G&&(n.colorMask(dt,dt,dt,dt),ut=dt)},setLocked:function(dt){G=dt},setClear:function(dt,ct,Lt,Xt,de){de===!0&&(dt*=Xt,ct*=Xt,Lt*=Xt),ft.set(dt,ct,Lt,Xt),Pt.equals(ft)===!1&&(n.clearColor(dt,ct,Lt,Xt),Pt.copy(ft))},reset:function(){G=!1,ut=null,Pt.set(-1,0,0,0)}}}function i(){let G=!1,ft=!1,ut=null,Pt=null,dt=null;return{setReversed:function(ct){if(ft!==ct){let Lt=t.get("EXT_clip_control");ct?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ft=ct;let Xt=dt;dt=null,this.setClear(Xt)}},getReversed:function(){return ft},setTest:function(ct){ct?H(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(ct){ut!==ct&&!G&&(n.depthMask(ct),ut=ct)},setFunc:function(ct){if(ft&&(ct=Sv[ct]),Pt!==ct){switch(ct){case rl:n.depthFunc(n.NEVER);break;case ol:n.depthFunc(n.ALWAYS);break;case al:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case ll:n.depthFunc(n.GEQUAL);break;case hl:n.depthFunc(n.GREATER);break;case ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=ct}},setLocked:function(ct){G=ct},setClear:function(ct){dt!==ct&&(ft&&(ct=1-ct),n.clearDepth(ct),dt=ct)},reset:function(){G=!1,ut=null,Pt=null,dt=null,ft=!1}}}function s(){let G=!1,ft=null,ut=null,Pt=null,dt=null,ct=null,Lt=null,Xt=null,de=null;return{setTest:function(le){G||(le?H(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(le){ft!==le&&!G&&(n.stencilMask(le),ft=le)},setFunc:function(le,ni,Yn){(ut!==le||Pt!==ni||dt!==Yn)&&(n.stencilFunc(le,ni,Yn),ut=le,Pt=ni,dt=Yn)},setOp:function(le,ni,Yn){(ct!==le||Lt!==ni||Xt!==Yn)&&(n.stencilOp(le,ni,Yn),ct=le,Lt=ni,Xt=Yn)},setLocked:function(le){G=le},setClear:function(le){de!==le&&(n.clearStencil(le),de=le)},reset:function(){G=!1,ft=null,ut=null,Pt=null,dt=null,ct=null,Lt=null,Xt=null,de=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,y=null,_=null,M=null,S=null,E=new Ut(0,0,0),R=0,w=!1,b=null,C=null,I=null,L=null,O=null,T=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=V>=2);let X=null,k={},J=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),ot=new Ce().fromArray(J),et=new Ce().fromArray(tt);function Y(G,ft,ut,Pt){let dt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(G,ct),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<ut;Lt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(ft+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ct}let B={};B[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(Vs),xt(!1),yt(wu),H(n.CULL_FACE),pt(Wi);function H(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function j(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function nt(G,ft){return u[G]!==ft?(n.bindFramebuffer(G,ft),u[G]=ft,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function K(G,ft){let ut=m,Pt=!1;if(G){ut=f.get(ft),ut===void 0&&(ut=[],f.set(ft,ut));let dt=G.textures;if(ut.length!==dt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Lt=dt.length;ct<Lt;ct++)ut[ct]=n.COLOR_ATTACHMENT0+ct;ut.length=dt.length,Pt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(ut)}function it(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let Et={[us]:n.FUNC_ADD,[Ff]:n.FUNC_SUBTRACT,[Of]:n.FUNC_REVERSE_SUBTRACT};Et[Bf]=n.MIN,Et[zf]=n.MAX;let D={[kf]:n.ZERO,[Vf]:n.ONE,[Hf]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[Zf]:n.SRC_ALPHA_SATURATE,[qf]:n.DST_COLOR,[Wf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[Yf]:n.ONE_MINUS_DST_COLOR,[Xf]:n.ONE_MINUS_DST_ALPHA,[jf]:n.CONSTANT_COLOR,[Kf]:n.ONE_MINUS_CONSTANT_COLOR,[Jf]:n.CONSTANT_ALPHA,[$f]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(G,ft,ut,Pt,dt,ct,Lt,Xt,de,le){if(G===Wi){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&(H(n.BLEND),x=!0),G!==Nf){if(G!==p||le!==w){if((d!==us||_!==us)&&(n.blendEquation(n.FUNC_ADD),d=us,_=us),le)switch(G){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,M=null,S=null,E.set(0,0,0),R=0,p=G,w=le}return}dt=dt||ft,ct=ct||ut,Lt=Lt||Pt,(ft!==d||dt!==_)&&(n.blendEquationSeparate(Et[ft],Et[dt]),d=ft,_=dt),(ut!==v||Pt!==y||ct!==M||Lt!==S)&&(n.blendFuncSeparate(D[ut],D[Pt],D[ct],D[Lt]),v=ut,y=Pt,M=ct,S=Lt),(Xt.equals(E)===!1||de!==R)&&(n.blendColor(Xt.r,Xt.g,Xt.b,de),E.copy(Xt),R=de),p=G,w=!1}function lt(G,ft){G.side===Ie?j(n.CULL_FACE):H(n.CULL_FACE);let ut=G.side===nn;ft&&(ut=!ut),xt(ut),G.blending===ks&&G.transparent===!1?pt(Wi):pt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Pt=G.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function yt(G){G!==Lf?(H(n.CULL_FACE),G!==C&&(G===wu?n.cullFace(n.BACK):G===Df?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),C=G}function $t(G){G!==I&&(N&&n.lineWidth(G),I=G)}function Ct(G,ft,ut){G?(H(n.POLYGON_OFFSET_FILL),(L!==ft||O!==ut)&&(n.polygonOffset(ft,ut),L=ft,O=ut)):j(n.POLYGON_OFFSET_FILL)}function It(G){G?H(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function ie(G){G===void 0&&(G=n.TEXTURE0+T-1),X!==G&&(n.activeTexture(G),X=G)}function ue(G,ft,ut){ut===void 0&&(X===null?ut=n.TEXTURE0+T-1:ut=X);let Pt=k[ut];Pt===void 0&&(Pt={type:void 0,texture:void 0},k[ut]=Pt),(Pt.type!==G||Pt.texture!==ft)&&(X!==ut&&(n.activeTexture(ut),X=ut),n.bindTexture(G,ft||B[G]),Pt.type=G,Pt.texture=ft)}function F(){let G=k[X];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(G){ot.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),ot.copy(G))}function Vt(G){et.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),et.copy(G))}function At(G,ft){let ut=l.get(ft);ut===void 0&&(ut=new WeakMap,l.set(ft,ut));let Pt=ut.get(G);Pt===void 0&&(Pt=n.getUniformBlockIndex(ft,G.name),ut.set(G,Pt))}function vt(G,ft){let Pt=l.get(ft).get(G);c.get(ft)!==Pt&&(n.uniformBlockBinding(ft,Pt,G.__bindingPointIndex),c.set(ft,Pt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,k={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,v=null,y=null,_=null,M=null,S=null,E=new Ut(0,0,0),R=0,w=!1,b=null,C=null,I=null,L=null,O=null,ot.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:j,bindFramebuffer:nt,drawBuffers:K,useProgram:it,setBlending:pt,setMaterial:lt,setFlipSided:xt,setCullFace:yt,setLineWidth:$t,setPolygonOffset:Ct,setScissorTest:It,activeTexture:ie,bindTexture:ue,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:Z,texImage2D:Nt,texImage3D:mt,updateUBOMapping:At,uniformBlockBinding:vt,texStorage2D:gt,texStorage3D:Rt,texSubImage2D:rt,texSubImage3D:at,compressedTexSubImage2D:st,compressedTexSubImage3D:Ft,scissor:St,viewport:Vt,reset:Wt}}function Tv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return m?new OffscreenCanvas(F,A):na("canvas")}function x(F,A,Z){let rt=1,at=ue(F);if((at.width>Z||at.height>Z)&&(rt=Z/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let st=Math.floor(rt*at.width),Ft=Math.floor(rt*at.height);u===void 0&&(u=g(st,Ft));let gt=A?g(st,Ft):u;return gt.width=st,gt.height=Ft,gt.getContext("2d").drawImage(F,0,0,st,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+st+"x"+Ft+")."),gt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),F;return F}function p(F){return F.generateMipmaps}function d(F){n.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,A,Z,rt,at=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let st=A;if(A===n.RED&&(Z===n.FLOAT&&(st=n.R32F),Z===n.HALF_FLOAT&&(st=n.R16F),Z===n.UNSIGNED_BYTE&&(st=n.R8)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.R8UI),Z===n.UNSIGNED_SHORT&&(st=n.R16UI),Z===n.UNSIGNED_INT&&(st=n.R32UI),Z===n.BYTE&&(st=n.R8I),Z===n.SHORT&&(st=n.R16I),Z===n.INT&&(st=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(st=n.RG32F),Z===n.HALF_FLOAT&&(st=n.RG16F),Z===n.UNSIGNED_BYTE&&(st=n.RG8)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.RG8UI),Z===n.UNSIGNED_SHORT&&(st=n.RG16UI),Z===n.UNSIGNED_INT&&(st=n.RG32UI),Z===n.BYTE&&(st=n.RG8I),Z===n.SHORT&&(st=n.RG16I),Z===n.INT&&(st=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(st=n.RGB16UI),Z===n.UNSIGNED_INT&&(st=n.RGB32UI),Z===n.BYTE&&(st=n.RGB8I),Z===n.SHORT&&(st=n.RGB16I),Z===n.INT&&(st=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),Z===n.UNSIGNED_INT&&(st=n.RGBA32UI),Z===n.BYTE&&(st=n.RGBA8I),Z===n.SHORT&&(st=n.RGBA16I),Z===n.INT&&(st=n.RGBA32I)),A===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),A===n.RGBA){let Ft=at?ta:ae.getTransfer(rt);Z===n.FLOAT&&(st=n.RGBA32F),Z===n.HALF_FLOAT&&(st=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(st=Ft===me?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(F,A){let Z;return F?A===null||A===Ms||A===lo?Z=n.DEPTH24_STENCIL8:A===fi?Z=n.DEPTH32F_STENCIL8:A===ao&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ms||A===lo?Z=n.DEPTH_COMPONENT24:A===fi?Z=n.DEPTH_COMPONENT32F:A===ao&&(Z=n.DEPTH_COMPONENT16),Z}function M(F,A){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==An&&F.minFilter!==li?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function S(F){let A=F.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function E(F){let A=F.target;A.removeEventListener("dispose",E),b(A)}function R(F){let A=i.get(F);if(A.__webglInit===void 0)return;let Z=F.source,rt=f.get(Z);if(rt){let at=rt[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(F),Object.keys(rt).length===0&&f.delete(Z)}i.remove(F)}function w(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let Z=F.source,rt=f.get(Z);delete rt[A.__cacheKey],o.memory.textures--}function b(F){let A=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let at=0;at<A.__webglFramebuffer[rt].length;at++)n.deleteFramebuffer(A.__webglFramebuffer[rt][at]);else n.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)n.deleteFramebuffer(A.__webglFramebuffer[rt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=F.textures;for(let rt=0,at=Z.length;rt<at;rt++){let st=i.get(Z[rt]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Z[rt])}i.remove(F)}let C=0;function I(){C=0}function L(){let F=C;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),C+=1,F}function O(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function T(F,A){let Z=i.get(F);if(F.isVideoTexture&&It(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){let rt=F.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Z,F,A);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function N(F,A){let Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){B(Z,F,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function V(F,A){let Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){B(Z,F,A);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function U(F,A){let Z=i.get(F);if(F.version>0&&Z.__version!==F.version){H(Z,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let X={[Vr]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},k={[An]:n.NEAREST,[cp]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},J={[dp]:n.NEVER,[_p]:n.ALWAYS,[fp]:n.LESS,[zu]:n.LEQUAL,[pp]:n.EQUAL,[xp]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function tt(F,A){if(A.type===fi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===li||A.magFilter===pl||A.magFilter===Aa||A.magFilter===vs||A.minFilter===li||A.minFilter===pl||A.minFilter===Aa||A.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,X[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,X[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,X[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,k[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,k[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===An||A.minFilter!==Aa&&A.minFilter!==vs||A.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ot(F,A){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",S));let rt=A.source,at=f.get(rt);at===void 0&&(at={},f.set(rt,at));let st=O(A);if(st!==F.__cacheKey){at[st]===void 0&&(at[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),at[st].usedTimes++;let Ft=at[F.__cacheKey];Ft!==void 0&&(at[F.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(A)),F.__cacheKey=st,F.__webglTexture=at[st].texture}return Z}function et(F,A,Z){return Math.floor(Math.floor(F/Z)/A)}function Y(F,A,Z,rt){let st=F.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Z,rt,A.data);else{st.sort((mt,St)=>mt.start-St.start);let Ft=0;for(let mt=1;mt<st.length;mt++){let St=st[Ft],Vt=st[mt],At=St.start+St.count,vt=et(Vt.start,A.width,4),Wt=et(St.start,A.width,4);Vt.start<=At+1&&vt===Wt&&et(Vt.start+Vt.count-1,A.width,4)===vt?St.count=Math.max(St.count,Vt.start+Vt.count-St.start):(++Ft,st[Ft]=Vt)}st.length=Ft+1;let gt=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let mt=0,St=st.length;mt<St;mt++){let Vt=st[mt],At=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),Wt=At%A.width,G=Math.floor(At/A.width),ft=vt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,Wt,G,ft,ut,Z,rt,A.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function B(F,A,Z){let rt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=n.TEXTURE_3D);let at=ot(F,A),st=A.source;e.bindTexture(rt,F.__webglTexture,n.TEXTURE0+Z);let Ft=i.get(st);if(st.version!==Ft.__version||at===!0){e.activeTexture(n.TEXTURE0+Z);let gt=ae.getPrimaries(ae.workingColorSpace),Rt=A.colorSpace===qi?null:ae.getPrimaries(A.colorSpace),Nt=A.colorSpace===qi||gt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let mt=x(A.image,!1,s.maxTextureSize);mt=ie(A,mt);let St=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type),At=y(A.internalFormat,St,Vt,A.colorSpace,A.isVideoTexture);tt(rt,A);let vt,Wt=A.mipmaps,G=A.isVideoTexture!==!0,ft=Ft.__version===void 0||at===!0,ut=st.dataReady,Pt=M(A,mt);if(A.isDepthTexture)At=_(A.format===ho,A.type),ft&&(G?e.texStorage2D(n.TEXTURE_2D,1,At,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,At,mt.width,mt.height,0,St,Vt,null));else if(A.isDataTexture)if(Wt.length>0){G&&ft&&e.texStorage2D(n.TEXTURE_2D,Pt,At,Wt[0].width,Wt[0].height);for(let dt=0,ct=Wt.length;dt<ct;dt++)vt=Wt[dt],G?ut&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,vt.width,vt.height,St,Vt,vt.data):e.texImage2D(n.TEXTURE_2D,dt,At,vt.width,vt.height,0,St,Vt,vt.data);A.generateMipmaps=!1}else G?(ft&&e.texStorage2D(n.TEXTURE_2D,Pt,At,mt.width,mt.height),ut&&Y(A,mt,St,Vt)):e.texImage2D(n.TEXTURE_2D,0,At,mt.width,mt.height,0,St,Vt,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){G&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,At,Wt[0].width,Wt[0].height,mt.depth);for(let dt=0,ct=Wt.length;dt<ct;dt++)if(vt=Wt[dt],A.format!==jn)if(St!==null)if(G){if(ut)if(A.layerUpdates.size>0){let Lt=Yu(vt.width,vt.height,A.format,A.type);for(let Xt of A.layerUpdates){let de=vt.data.subarray(Xt*Lt/vt.data.BYTES_PER_ELEMENT,(Xt+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Xt,vt.width,vt.height,1,St,de)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,vt.width,vt.height,mt.depth,St,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,At,vt.width,vt.height,mt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,vt.width,vt.height,mt.depth,St,Vt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,At,vt.width,vt.height,mt.depth,0,St,Vt,vt.data)}else{G&&ft&&e.texStorage2D(n.TEXTURE_2D,Pt,At,Wt[0].width,Wt[0].height);for(let dt=0,ct=Wt.length;dt<ct;dt++)vt=Wt[dt],A.format!==jn?St!==null?G?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,At,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ut&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,vt.width,vt.height,St,Vt,vt.data):e.texImage2D(n.TEXTURE_2D,dt,At,vt.width,vt.height,0,St,Vt,vt.data)}else if(A.isDataArrayTexture)if(G){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,At,mt.width,mt.height,mt.depth),ut)if(A.layerUpdates.size>0){let dt=Yu(mt.width,mt.height,A.format,A.type);for(let ct of A.layerUpdates){let Lt=mt.data.subarray(ct*dt/mt.data.BYTES_PER_ELEMENT,(ct+1)*dt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,mt.width,mt.height,1,St,Vt,Lt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,St,Vt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,mt.width,mt.height,mt.depth,0,St,Vt,mt.data);else if(A.isData3DTexture)G?(ft&&e.texStorage3D(n.TEXTURE_3D,Pt,At,mt.width,mt.height,mt.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,St,Vt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,At,mt.width,mt.height,mt.depth,0,St,Vt,mt.data);else if(A.isFramebufferTexture){if(ft)if(G)e.texStorage2D(n.TEXTURE_2D,Pt,At,mt.width,mt.height);else{let dt=mt.width,ct=mt.height;for(let Lt=0;Lt<Pt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,At,dt,ct,0,St,Vt,null),dt>>=1,ct>>=1}}else if(Wt.length>0){if(G&&ft){let dt=ue(Wt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,At,dt.width,dt.height)}for(let dt=0,ct=Wt.length;dt<ct;dt++)vt=Wt[dt],G?ut&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,St,Vt,vt):e.texImage2D(n.TEXTURE_2D,dt,At,St,Vt,vt);A.generateMipmaps=!1}else if(G){if(ft){let dt=ue(mt);e.texStorage2D(n.TEXTURE_2D,Pt,At,dt.width,dt.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Vt,mt)}else e.texImage2D(n.TEXTURE_2D,0,At,St,Vt,mt);p(A)&&d(rt),Ft.__version=st.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function H(F,A,Z){if(A.image.length!==6)return;let rt=ot(F,A),at=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Z);let st=i.get(at);if(at.version!==st.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);let Ft=ae.getPrimaries(ae.workingColorSpace),gt=A.colorSpace===qi?null:ae.getPrimaries(A.colorSpace),Rt=A.colorSpace===qi||Ft===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,mt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let ct=0;ct<6;ct++)!Nt&&!mt?St[ct]=x(A.image[ct],!0,s.maxCubemapSize):St[ct]=mt?A.image[ct].image:A.image[ct],St[ct]=ie(A,St[ct]);let Vt=St[0],At=r.convert(A.format,A.colorSpace),vt=r.convert(A.type),Wt=y(A.internalFormat,At,vt,A.colorSpace),G=A.isVideoTexture!==!0,ft=st.__version===void 0||rt===!0,ut=at.dataReady,Pt=M(A,Vt);tt(n.TEXTURE_CUBE_MAP,A);let dt;if(Nt){G&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Wt,Vt.width,Vt.height);for(let ct=0;ct<6;ct++){dt=St[ct].mipmaps;for(let Lt=0;Lt<dt.length;Lt++){let Xt=dt[Lt];A.format!==jn?At!==null?G?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Xt.width,Xt.height,At,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,Wt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Xt.width,Xt.height,At,vt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,Wt,Xt.width,Xt.height,0,At,vt,Xt.data)}}}else{if(dt=A.mipmaps,G&&ft){dt.length>0&&Pt++;let ct=ue(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Wt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(mt){G?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,St[ct].width,St[ct].height,At,vt,St[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,St[ct].width,St[ct].height,0,At,vt,St[ct].data);for(let Lt=0;Lt<dt.length;Lt++){let de=dt[Lt].image[ct].image;G?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,de.width,de.height,At,vt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,Wt,de.width,de.height,0,At,vt,de.data)}}else{G?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,At,vt,St[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,At,vt,St[ct]);for(let Lt=0;Lt<dt.length;Lt++){let Xt=dt[Lt];G?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,At,vt,Xt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,Wt,At,vt,Xt.image[ct])}}}p(A)&&d(n.TEXTURE_CUBE_MAP),st.__version=at.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function j(F,A,Z,rt,at,st){let Ft=r.convert(Z.format,Z.colorSpace),gt=r.convert(Z.type),Rt=y(Z.internalFormat,Ft,gt,Z.colorSpace),Nt=i.get(A),mt=i.get(Z);if(mt.__renderTarget=A,!Nt.__hasExternalTextures){let St=Math.max(1,A.width>>st),Vt=Math.max(1,A.height>>st);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,st,Rt,St,Vt,A.depth,0,Ft,gt,null):e.texImage2D(at,st,Rt,St,Vt,0,Ft,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Ct(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,at,mt.__webglTexture,0,$t(A)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,at,mt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(F,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let rt=A.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,st=_(A.stencilBuffer,at),Ft=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=$t(A);Ct(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,st,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,st,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,st,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,F)}else{let rt=A.textures;for(let at=0;at<rt.length;at++){let st=rt[at],Ft=r.convert(st.format,st.colorSpace),gt=r.convert(st.type),Rt=y(st.internalFormat,Ft,gt,st.colorSpace),Nt=$t(A);Z&&Ct(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Rt,A.width,A.height):Ct(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Rt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(A.depthTexture);rt.__renderTarget=A,(!rt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),T(A.depthTexture,0);let at=rt.__webglTexture,st=$t(A);if(A.depthTexture.format===Hr)Ct(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(A.depthTexture.format===ho)Ct(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function it(F){let A=i.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let rt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=rt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let rt=F.texture.mipmaps;rt&&rt.length>0?K(A.__webglFramebuffer[0],F):K(A.__webglFramebuffer,F)}else if(Z){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=n.createRenderbuffer(),nt(A.__webglDepthbuffer[rt],F,!1);else{let at=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=A.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,st)}}else{let rt=F.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),nt(A.__webglDepthbuffer,F,!1);else{let at=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(F,A,Z){let rt=i.get(F);A!==void 0&&j(rt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&it(F)}function D(F){let A=F.texture,Z=i.get(F),rt=i.get(A);F.addEventListener("dispose",E);let at=F.textures,st=F.isWebGLCubeRenderTarget===!0,Ft=at.length>1;if(Ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=A.version,o.memory.textures++),st){Z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[gt]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)Z.__webglFramebuffer[gt][Rt]=n.createFramebuffer()}else Z.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)Z.__webglFramebuffer[gt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let gt=0,Rt=at.length;gt<Rt;gt++){let Nt=i.get(at[gt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Ct(F)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){let Rt=at[gt];Z.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[gt]);let Nt=r.convert(Rt.format,Rt.colorSpace),mt=r.convert(Rt.type),St=y(Rt.internalFormat,Nt,mt,Rt.colorSpace,F.isXRRenderTarget===!0),Vt=$t(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,St,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(Z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),tt(n.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)j(Z.__webglFramebuffer[gt][Rt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Rt);else j(Z.__webglFramebuffer[gt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(A)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let gt=0,Rt=at.length;gt<Rt;gt++){let Nt=at[gt],mt=i.get(Nt),St=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(St=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,mt.__webglTexture),tt(St,Nt),j(Z.__webglFramebuffer,F,Nt,n.COLOR_ATTACHMENT0+gt,St,0),p(Nt)&&d(St)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(gt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),tt(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)j(Z.__webglFramebuffer[Rt],F,A,n.COLOR_ATTACHMENT0,gt,Rt);else j(Z.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,gt,0);p(A)&&d(gt),e.unbindTexture()}F.depthBuffer&&it(F)}function pt(F){let A=F.textures;for(let Z=0,rt=A.length;Z<rt;Z++){let at=A[Z];if(p(at)){let st=v(F),Ft=i.get(at).__webglTexture;e.bindTexture(st,Ft),d(st),e.unbindTexture()}}}let lt=[],xt=[];function yt(F){if(F.samples>0){if(Ct(F)===!1){let A=F.textures,Z=F.width,rt=F.height,at=n.COLOR_BUFFER_BIT,st=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(F),gt=A.length>1;if(gt)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let Rt=F.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Nt]);let mt=i.get(A[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,at,n.NEAREST),c===!0&&(lt.length=0,xt.length=0,lt.push(n.COLOR_ATTACHMENT0+Nt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(lt.push(st),xt.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Nt]);let mt=i.get(A[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function $t(F){return Math.min(s.maxSamples,F.samples)}function Ct(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function It(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function ie(F,A){let Z=F.colorSpace,rt=F.format,at=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Hs&&Z!==qi&&(ae.getTransfer(Z)===me?(rt!==jn||at!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function ue(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=T,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=Et,this.setupRenderTarget=D,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ct}function Ev(n,t){function e(i,s=qi){let r,o=ae.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===Ms)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===co)return n.HALF_FLOAT;if(i===Nu)return n.ALPHA;if(i===Fu)return n.RGB;if(i===jn)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===ho)return n.DEPTH_STENCIL;if(i===_l)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===Ou)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===Ca||i===Ra||i===Pa||i===Ia)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Sl||i===wl||i===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Al||i===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Al)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Vl||i===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Wl||i===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Yl||i===Zl||i===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:Av,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends _i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new od,d={},v=e.getContextAttributes(),y=null,_=null,M=[],S=[],E=new _t,R=null,w=new Tn;w.viewport=new Ce;let b=new Tn;b.viewport=new Ce;let C=[w,b],I=new sl,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let H=M[B];return H===void 0&&(H=new Yr,M[B]=H),H.getTargetRaySpace()},this.getControllerGrip=function(B){let H=M[B];return H===void 0&&(H=new Yr,M[B]=H),H.getGripSpace()},this.getHand=function(B){let H=M[B];return H===void 0&&(H=new Yr,M[B]=H),H.getHandSpace()};function T(B){let H=S.indexOf(B.inputSource);if(H===-1)return;let j=M[H];j!==void 0&&(j.update(B.inputSource,B.frame,l||o),j.dispatchEvent({type:B.type,data:B.inputSource}))}function N(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let B=0;B<M.length;B++){let H=S[B];H!==null&&(S[B]=null,M[B].disconnect(H))}L=null,O=null,p.reset();for(let B in d)delete d[B];t.setRenderTarget(y),m=null,f=null,u=null,s=null,_=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,nt=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?ho:Hr,nt=v.stencil?lo:Ms);let it={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new yi(f.textureWidth,f.textureHeight,{format:jn,type:di,depthTexture:new la(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new yi(m.framebufferWidth,m.framebufferHeight,{format:jn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(B){for(let H=0;H<B.removed.length;H++){let j=B.removed[H],nt=S.indexOf(j);nt>=0&&(S[nt]=null,M[nt].disconnect(j))}for(let H=0;H<B.added.length;H++){let j=B.added[H],nt=S.indexOf(j);if(nt===-1){for(let it=0;it<M.length;it++)if(it>=S.length){S.push(j),nt=it;break}else if(S[it]===null){S[it]=j,nt=it;break}if(nt===-1)break}let K=M[nt];K&&K.connect(j)}}let U=new z,X=new z;function k(B,H,j){U.setFromMatrixPosition(H.matrixWorld),X.setFromMatrixPosition(j.matrixWorld);let nt=U.distanceTo(X),K=H.projectionMatrix.elements,it=j.projectionMatrix.elements,Et=K[14]/(K[10]-1),D=K[14]/(K[10]+1),pt=(K[9]+1)/K[5],lt=(K[9]-1)/K[5],xt=(K[8]-1)/K[0],yt=(it[8]+1)/it[0],$t=Et*xt,Ct=Et*yt,It=nt/(-xt+yt),ie=It*-xt;if(H.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ie),B.translateZ(It),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),K[10]===-1)B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let ue=Et+It,F=D+It,A=$t-ie,Z=Ct+(nt-ie),rt=pt*D/F*ue,at=lt*D/F*ue;B.projectionMatrix.makePerspective(A,Z,rt,at,ue,F),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function J(B,H){H===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(H.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let H=B.near,j=B.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(j=p.depthFar)),I.near=b.near=w.near=H,I.far=b.far=w.far=j,(L!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,O=I.far),I.layers.mask=B.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let nt=B.parent,K=I.cameras;J(I,nt);for(let it=0;it<K.length;it++)J(K[it],nt);K.length===2?k(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),tt(B,I,nt)};function tt(B,H,j){j===null?B.matrix.copy(H.matrixWorld):(B.matrix.copy(j.matrixWorld),B.matrix.invert(),B.matrix.multiply(H.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Gr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(B){return d[B]};let ot=null;function et(B,H){if(h=H.getViewerPose(l||o),g=H,h!==null){let j=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let nt=!1;j.length!==I.cameras.length&&(I.cameras.length=0,nt=!0);for(let D=0;D<j.length;D++){let pt=j[D],lt=null;if(m!==null)lt=m.getViewport(pt);else{let yt=u.getViewSubImage(f,pt);lt=yt.viewport,D===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let xt=C[D];xt===void 0&&(xt=new Tn,xt.layers.enable(D),xt.viewport=new Ce,C[D]=xt),xt.matrix.fromArray(pt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(pt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(lt.x,lt.y,lt.width,lt.height),D===0&&(I.matrix.copy(xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),nt===!0&&I.cameras.push(xt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(j[0]);D&&D.isValid&&D.texture&&p.init(D,s.renderState)}if(K&&K.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<j.length;D++){let pt=j[D].camera;if(pt){let lt=d[pt];lt||(lt=new ha,d[pt]=lt);let xt=u.getCameraImage(pt);lt.sourceTexture=xt}}}}for(let j=0;j<M.length;j++){let nt=S[j],K=M[j];nt!==null&&K!==void 0&&K.update(nt,H,l||o)}ot&&ot(B,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let Y=new Jp;Y.setAnimationLoop(et),this.setAnimationLoop=function(B){ot=B},this.dispose=function(){}}},tr=new hi,Rv=new he;function Pv(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Gu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,v,y):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===nn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===nn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,tr.copy(_),tr.x*=-1,tr.y*=-1,tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),p.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(tr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,v,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=y*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let M=y.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let _=n.createBuffer(),M=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,E=_.length;S<E;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,b=R.length;w<b;w++){let C=R[w];if(m(C,S,w,M)===!0){let I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],O=0;for(let T=0;T<L.length;T++){let N=L[T],V=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,I+O,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,O),O+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,y,_,M){let S=v.value,E=y+"_"+_;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let R=M[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return M[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(v){let y=v.uniforms,_=0,M=16;for(let E=0,R=y.length;E<R;E++){let w=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,C=w.length;b<C;b++){let I=w[b],L=Array.isArray(I.value)?I.value:[I.value];for(let O=0,T=L.length;O<T;O++){let N=L[O],V=x(N),U=_%M,X=U%V.boundary,k=U+X;_+=X,k!==0&&M-k<V.storage&&(_+=M-k),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=V.storage}}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Da=class{constructor(t={}){let{canvas:e=yp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=_n;let S=0,E=0,R=null,w=-1,b=null,C=new Ce,I=new Ce,L=null,O=new Ut(0),T=0,N=e.width,V=e.height,U=1,X=null,k=null,J=new Ce(0,0,N,V),tt=new Ce(0,0,N,V),ot=!1,et=new Kr,Y=!1,B=!1,H=new he,j=new z,nt=new Ce,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Et(){return R===null?U:1}let D=i;function pt(P,q){return e.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),D===null){let q="webgl2";if(D=pt(q,P),D===null)throw pt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let lt,xt,yt,$t,Ct,It,ie,ue,F,A,Z,rt,at,st,Ft,gt,Rt,Nt,mt,St,Vt,At,vt,Wt;function G(){lt=new j_(D),lt.init(),At=new Ev(D,lt),xt=new H_(D,lt,t,At),yt=new wv(D,lt),xt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),$t=new $_(D),Ct=new uv,It=new Tv(D,lt,yt,Ct,xt,At,$t),ie=new W_(_),ue=new Z_(_),F=new s1(D),vt=new k_(D,F),A=new K_(D,F,$t,vt),Z=new ty(D,A,F,$t),mt=new Q_(D,xt,It),gt=new G_(Ct),rt=new hv(_,ie,ue,lt,xt,vt,gt),at=new Pv(_,Ct),st=new fv,Ft=new yv(lt),Nt=new z_(_,ie,ue,yt,Z,m,c),Rt=new bv(_,Z,xt),Wt=new Iv(D,$t,xt,yt),St=new V_(D,lt,$t),Vt=new J_(D,lt,$t),$t.programs=rt.programs,_.capabilities=xt,_.extensions=lt,_.properties=Ct,_.renderLists=st,_.shadowMap=Rt,_.state=yt,_.info=$t}G();let ft=new ad(_,D);this.xr=ft,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=lt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=lt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(N,V,!1))},this.getSize=function(P){return P.set(N,V)},this.setSize=function(P,q,$=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,V=q,e.width=Math.floor(P*U),e.height=Math.floor(q*U),$===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(N*U,V*U).floor()},this.setDrawingBufferSize=function(P,q,$){N=P,V=q,U=$,e.width=Math.floor(P*$),e.height=Math.floor(q*$),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,q,$,Q){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,q,$,Q),yt.viewport(C.copy(J).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(tt)},this.setScissor=function(P,q,$,Q){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,q,$,Q),yt.scissor(I.copy(tt).multiplyScalar(U).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(P){yt.setScissorTest(ot=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,$=!0){let Q=0;if(P){let W=!1;if(R!==null){let ht=R.texture.format;W=ht===Ml||ht===vl||ht===yl}if(W){let ht=R.texture.type,bt=ht===di||ht===Ms||ht===ao||ht===lo||ht===gl||ht===xl,Dt=Nt.getClearColor(),Tt=Nt.getClearAlpha(),Bt=Dt.r,Ht=Dt.g,Ot=Dt.b;bt?(g[0]=Bt,g[1]=Ht,g[2]=Ot,g[3]=Tt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Bt,x[1]=Ht,x[2]=Ot,x[3]=Tt,D.clearBufferiv(D.COLOR,0,x))}else Q|=D.COLOR_BUFFER_BIT}q&&(Q|=D.DEPTH_BUFFER_BIT),$&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Nt.dispose(),st.dispose(),Ft.dispose(),Ct.dispose(),ie.dispose(),ue.dispose(),Z.dispose(),vt.dispose(),Wt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Yn),ft.removeEventListener("sessionend",In),Li.stop()};function ut(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=$t.autoReset,q=Rt.enabled,$=Rt.autoUpdate,Q=Rt.needsUpdate,W=Rt.type;G(),$t.autoReset=P,Rt.enabled=q,Rt.autoUpdate=$,Rt.needsUpdate=Q,Rt.type=W}function dt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ct(P){let q=P.target;q.removeEventListener("dispose",ct),Lt(q)}function Lt(P){Xt(P),Ct.remove(P)}function Xt(P){let q=Ct.get(P).programs;q!==void 0&&(q.forEach(function($){rt.releaseProgram($)}),P.isShaderMaterial&&rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,$,Q,W,ht){q===null&&(q=K);let bt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=Qe(P,q,$,Q,W);yt.setMaterial(Q,bt);let Tt=$.index,Bt=1;if(Q.wireframe===!0){if(Tt=A.getWireframeAttribute($),Tt===void 0)return;Bt=2}let Ht=$.drawRange,Ot=$.attributes.position,jt=Ht.start*Bt,oe=(Ht.start+Ht.count)*Bt;ht!==null&&(jt=Math.max(jt,ht.start*Bt),oe=Math.min(oe,(ht.start+ht.count)*Bt)),Tt!==null?(jt=Math.max(jt,0),oe=Math.min(oe,Tt.count)):Ot!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,Ot.count));let _e=oe-jt;if(_e<0||_e===1/0)return;vt.setup(W,Q,Dt,$,Tt);let fe,te=St;if(Tt!==null&&(fe=F.get(Tt),te=Vt,te.setIndex(fe)),W.isMesh)Q.wireframe===!0?(yt.setLineWidth(Q.wireframeLinewidth*Et()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(W.isLine){let kt=Q.linewidth;kt===void 0&&(kt=1),yt.setLineWidth(kt*Et()),W.isLineSegments?te.setMode(D.LINES):W.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else W.isPoints?te.setMode(D.POINTS):W.isSprite&&te.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kt=W._multiDrawStarts,ye=W._multiDrawCounts,se=W._multiDrawCount,ve=Tt?F.get(Tt).bytesPerElement:1,hn=Ct.get(Q).currentProgram.getUniforms();for(let De=0;De<se;De++)hn.setValue(D,"_gl_DrawID",De),te.render(kt[De]/ve,ye[De])}else if(W.isInstancedMesh)te.renderInstances(jt,_e,W.count);else if($.isInstancedBufferGeometry){let kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ye=Math.min($.instanceCount,kt);te.renderInstances(jt,_e,ye)}else te.render(jt,_e)};function de(P,q,$){P.transparent===!0&&P.side===Ie&&P.forceSinglePass===!1?(P.side=nn,P.needsUpdate=!0,Ds(P,q,$),P.side=ci,P.needsUpdate=!0,Ds(P,q,$),P.side=Ie):Ds(P,q,$)}this.compile=function(P,q,$=null){$===null&&($=P),d=Ft.get($),d.init(q),y.push(d),$.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),P!==$&&P.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let Q=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ht=W.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let Dt=ht[bt];de(Dt,$,W),Q.add(Dt)}else de(ht,$,W),Q.add(ht)}),d=y.pop(),Q},this.compileAsync=function(P,q,$=null){let Q=this.compile(P,q,$);return new Promise(W=>{function ht(){if(Q.forEach(function(bt){Ct.get(bt).currentProgram.isReady()&&Q.delete(bt)}),Q.size===0){W(P);return}setTimeout(ht,10)}lt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let le=null;function ni(P){le&&le(P)}function Yn(){Li.stop()}function In(){Li.start()}let Li=new Jp;Li.setAnimationLoop(ni),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(P){le=P,ft.setAnimationLoop(P),P===null?Li.stop():Li.start()},ft.addEventListener("sessionstart",Yn),ft.addEventListener("sessionend",In),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(q),q=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,q,R),d=Ft.get(P,y.length),d.init(q),y.push(d),H.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),et.setFromProjectionMatrix(H,ai,q.reversedDepth),B=this.localClippingEnabled,Y=gt.init(this.clippingPlanes,B),p=st.get(P,v.length),p.init(),v.push(p),ft.enabled===!0&&ft.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&ii(ht,q,-1/0,_.sortObjects)}ii(P,q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(X,k),it=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,it&&Nt.addToRenderList(p,P),this.info.render.frame++,Y===!0&&gt.beginShadows();let $=d.state.shadowsArray;Rt.render($,P,q),Y===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,W=p.transmissive;if(d.setupLights(),q.isArrayCamera){let ht=q.cameras;if(W.length>0)for(let bt=0,Dt=ht.length;bt<Dt;bt++){let Tt=ht[bt];vr(Q,W,P,Tt)}it&&Nt.render(P);for(let bt=0,Dt=ht.length;bt<Dt;bt++){let Tt=ht[bt];Ls(p,P,Tt,Tt.viewport)}}else W.length>0&&vr(Q,W,P,q),it&&Nt.render(P),Ls(p,P,q);R!==null&&E===0&&(It.updateMultisampleRenderTarget(R),It.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(_,P,q),vt.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],Y===!0&&gt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function ii(P,q,$,Q){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||et.intersectsSprite(P)){Q&&nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(H);let bt=Z.update(P),Dt=P.material;Dt.visible&&p.push(P,bt,Dt,$,nt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||et.intersectsObject(P))){let bt=Z.update(P),Dt=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nt.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),nt.copy(bt.boundingSphere.center)),nt.applyMatrix4(P.matrixWorld).applyMatrix4(H)),Array.isArray(Dt)){let Tt=bt.groups;for(let Bt=0,Ht=Tt.length;Bt<Ht;Bt++){let Ot=Tt[Bt],jt=Dt[Ot.materialIndex];jt&&jt.visible&&p.push(P,bt,jt,$,nt.z,Ot)}}else Dt.visible&&p.push(P,bt,Dt,$,nt.z,null)}}let ht=P.children;for(let bt=0,Dt=ht.length;bt<Dt;bt++)ii(ht[bt],q,$,Q)}function Ls(P,q,$,Q){let W=P.opaque,ht=P.transmissive,bt=P.transparent;d.setupLightsView($),Y===!0&&gt.setGlobalState(_.clippingPlanes,$),Q&&yt.viewport(C.copy(Q)),W.length>0&&Di(W,q,$),ht.length>0&&Di(ht,q,$),bt.length>0&&Di(bt,q,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function vr(P,q,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new yi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?co:di,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ht=d.state.transmissionRenderTarget[Q.id],bt=Q.viewport||C;ht.setSize(bt.z*_.transmissionResolutionScale,bt.w*_.transmissionResolutionScale);let Dt=_.getRenderTarget(),Tt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(ht),_.getClearColor(O),T=_.getClearAlpha(),T<1&&_.setClearColor(16777215,.5),_.clear(),it&&Nt.render($);let Ht=_.toneMapping;_.toneMapping=Xi;let Ot=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),Y===!0&&gt.setGlobalState(_.clippingPlanes,Q),Di(P,$,Q),It.updateMultisampleRenderTarget(ht),It.updateRenderTargetMipmap(ht),lt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let oe=0,_e=q.length;oe<_e;oe++){let fe=q[oe],te=fe.object,kt=fe.geometry,ye=fe.material,se=fe.group;if(ye.side===Ie&&te.layers.test(Q.layers)){let ve=ye.side;ye.side=nn,ye.needsUpdate=!0,zo(te,$,Q,kt,ye,se),ye.side=ve,ye.needsUpdate=!0,jt=!0}}jt===!0&&(It.updateMultisampleRenderTarget(ht),It.updateRenderTargetMipmap(ht))}_.setRenderTarget(Dt,Tt,Bt),_.setClearColor(O,T),Ot!==void 0&&(Q.viewport=Ot),_.toneMapping=Ht}function Di(P,q,$){let Q=q.isScene===!0?q.overrideMaterial:null;for(let W=0,ht=P.length;W<ht;W++){let bt=P[W],Dt=bt.object,Tt=bt.geometry,Bt=bt.group,Ht=bt.material;Ht.allowOverride===!0&&Q!==null&&(Ht=Q),Dt.layers.test($.layers)&&zo(Dt,q,$,Tt,Ht,Bt)}}function zo(P,q,$,Q,W,ht){P.onBeforeRender(_,q,$,Q,W,ht),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(_,q,$,Q,P,ht),W.transparent===!0&&W.side===Ie&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,_.renderBufferDirect($,q,Q,W,P,ht),W.side=ci,W.needsUpdate=!0,_.renderBufferDirect($,q,Q,W,P,ht),W.side=Ie):_.renderBufferDirect($,q,Q,W,P,ht),P.onAfterRender(_,q,$,Q,W,ht)}function Ds(P,q,$){q.isScene!==!0&&(q=K);let Q=Ct.get(P),W=d.state.lights,ht=d.state.shadowsArray,bt=W.state.version,Dt=rt.getParameters(P,W.state,ht,q,$),Tt=rt.getProgramCacheKey(Dt),Bt=Q.programs;Q.environment=P.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(P.isMeshStandardMaterial?ue:ie).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Bt===void 0&&(P.addEventListener("dispose",ct),Bt=new Map,Q.programs=Bt);let Ht=Bt.get(Tt);if(Ht!==void 0){if(Q.currentProgram===Ht&&Q.lightsStateVersion===bt)return Fe(P,Dt),Ht}else Dt.uniforms=rt.getUniforms(P),P.onBeforeCompile(Dt,_),Ht=rt.acquireProgram(Dt,Tt),Bt.set(Tt,Ht),Q.uniforms=Dt.uniforms;let Ot=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=gt.uniform),Fe(P,Dt),Q.needsLights=br(P),Q.lightsStateVersion=bt,Q.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Ht,Q.uniformsList=null,Ht}function Mr(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=po.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Fe(P,q){let $=Ct.get(P);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function Qe(P,q,$,Q,W){q.isScene!==!0&&(q=K),It.resetTextureUnits();let ht=q.fog,bt=Q.isMeshStandardMaterial?q.environment:null,Dt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Hs,Tt=(Q.isMeshStandardMaterial?ue:ie).get(Q.envMap||bt),Bt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ht=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ot=!!$.morphAttributes.position,jt=!!$.morphAttributes.normal,oe=!!$.morphAttributes.color,_e=Xi;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=_.toneMapping);let fe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,te=fe!==void 0?fe.length:0,kt=Ct.get(Q),ye=d.state.lights;if(Y===!0&&(B===!0||P!==b)){let tn=P===b&&Q.id===w;gt.setState(Q,P,tn)}let se=!1;Q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ye.state.version||kt.outputColorSpace!==Dt||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==Tt||Q.fog===!0&&kt.fog!==ht||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==Ht||kt.morphTargets!==Ot||kt.morphNormals!==jt||kt.morphColors!==oe||kt.toneMapping!==_e||kt.morphTargetsCount!==te)&&(se=!0):(se=!0,kt.__version=Q.version);let ve=kt.currentProgram;se===!0&&(ve=Ds(Q,q,W));let hn=!1,De=!1,Ln=!1,Me=ve.getUniforms(),un=kt.uniforms;if(yt.useProgram(ve.program)&&(hn=!0,De=!0,Ln=!0),Q.id!==w&&(w=Q.id,De=!0),hn||b!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",P.projectionMatrix),Me.setValue(D,"viewMatrix",P.matrixWorldInverse);let en=Me.map.cameraPosition;en!==void 0&&en.setValue(D,j.setFromMatrixPosition(P.matrixWorld)),xt.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,De=!0,Ln=!0)}if(W.isSkinnedMesh){Me.setOptional(D,W,"bindMatrix"),Me.setOptional(D,W,"bindMatrixInverse");let tn=W.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Me.setValue(D,"boneTexture",tn.boneTexture,It))}W.isBatchedMesh&&(Me.setOptional(D,W,"batchingTexture"),Me.setValue(D,"batchingTexture",W._matricesTexture,It),Me.setOptional(D,W,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",W._indirectTexture,It),Me.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",W._colorsTexture,It));let dn=$.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&mt.update(W,$,ve),(De||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,Me.setValue(D,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(un.envMap.value=Tt,un.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),De&&(Me.setValue(D,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Us(un,Ln),ht&&Q.fog===!0&&at.refreshFogUniforms(un,ht),at.refreshMaterialUniforms(un,Q,U,V,d.state.transmissionRenderTarget[P.id]),po.upload(D,Mr(kt),un,It)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(po.upload(D,Mr(kt),un,It),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(D,"center",W.center),Me.setValue(D,"modelViewMatrix",W.modelViewMatrix),Me.setValue(D,"normalMatrix",W.normalMatrix),Me.setValue(D,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let tn=Q.uniformsGroups;for(let en=0,ns=tn.length;en<ns;en++){let xi=tn[en];Wt.update(xi,ve),Wt.bind(xi,ve)}}return ve}function Us(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function br(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,q,$){let Q=Ct.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ct.get(P.texture).__webglTexture=q,Ct.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let $=Ct.get(P);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};let Sr=D.createFramebuffer();this.setRenderTarget=function(P,q=0,$=0){R=P,S=q,E=$;let Q=!0,W=null,ht=!1,bt=!1;if(P){let Tt=Ct.get(P);if(Tt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Tt.__webglFramebuffer===void 0)It.setupRenderTarget(P);else if(Tt.__hasExternalTextures)It.rebindTextures(P,Ct.get(P.texture).__webglTexture,Ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ot=P.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&Ct.has(Ot)&&(P.width!==Ot.image.width||P.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(P)}}let Bt=P.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(bt=!0);let Ht=Ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ht[q])?W=Ht[q][$]:W=Ht[q],ht=!0):P.samples>0&&It.useMultisampledRTT(P)===!1?W=Ct.get(P).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[$]:W=Ht,C.copy(P.viewport),I.copy(P.scissor),L=P.scissorTest}else C.copy(J).multiplyScalar(U).floor(),I.copy(tt).multiplyScalar(U).floor(),L=ot;if($!==0&&(W=Sr),yt.bindFramebuffer(D.FRAMEBUFFER,W)&&Q&&yt.drawBuffers(P,W),yt.viewport(C),yt.scissor(I),yt.setScissorTest(L),ht){let Tt=Ct.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,Tt.__webglTexture,$)}else if(bt){let Tt=q;for(let Bt=0;Bt<P.textures.length;Bt++){let Ht=Ct.get(P.textures[Bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,$,Tt)}}else if(P!==null&&$!==0){let Tt=Ct.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(P,q,$,Q,W,ht,bt,Dt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt){yt.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let Bt=P.textures[Dt],Ht=Bt.format,Ot=Bt.type;if(!xt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-Q&&$>=0&&$<=P.height-W&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),D.readPixels(q,$,Q,W,At.convert(Ht),At.convert(Ot),ht))}finally{let Bt=R!==null?Ct.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(P,q,$,Q,W,ht,bt,Dt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt)if(q>=0&&q<=P.width-Q&&$>=0&&$<=P.height-W){yt.bindFramebuffer(D.FRAMEBUFFER,Tt);let Bt=P.textures[Dt],Ht=Bt.format,Ot=Bt.type;if(!xt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),D.readPixels(q,$,Q,W,At.convert(Ht),At.convert(Ot),0);let oe=R!==null?Ct.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,oe);let _e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await vp(D,_e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(jt),D.deleteSync(_e),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,$=0){let Q=Math.pow(2,-$),W=Math.floor(P.image.width*Q),ht=Math.floor(P.image.height*Q),bt=q!==null?q.x:0,Dt=q!==null?q.y:0;It.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,bt,Dt,W,ht),yt.unbindTexture()};let wr=D.createFramebuffer(),ko=D.createFramebuffer();this.copyTextureToTexture=function(P,q,$=null,Q=null,W=0,ht=null){ht===null&&(W!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=W,W=0):ht=0);let bt,Dt,Tt,Bt,Ht,Ot,jt,oe,_e,fe=P.isCompressedTexture?P.mipmaps[ht]:P.image;if($!==null)bt=$.max.x-$.min.x,Dt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,Bt=$.min.x,Ht=$.min.y,Ot=$.isBox3?$.min.z:0;else{let dn=Math.pow(2,-W);bt=Math.floor(fe.width*dn),Dt=Math.floor(fe.height*dn),P.isDataArrayTexture?Tt=fe.depth:P.isData3DTexture?Tt=Math.floor(fe.depth*dn):Tt=1,Bt=0,Ht=0,Ot=0}Q!==null?(jt=Q.x,oe=Q.y,_e=Q.z):(jt=0,oe=0,_e=0);let te=At.convert(q.format),kt=At.convert(q.type),ye;q.isData3DTexture?(It.setTexture3D(q,0),ye=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(It.setTexture2DArray(q,0),ye=D.TEXTURE_2D_ARRAY):(It.setTexture2D(q,0),ye=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);let se=D.getParameter(D.UNPACK_ROW_LENGTH),ve=D.getParameter(D.UNPACK_IMAGE_HEIGHT),hn=D.getParameter(D.UNPACK_SKIP_PIXELS),De=D.getParameter(D.UNPACK_SKIP_ROWS),Ln=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,fe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);let Me=P.isDataArrayTexture||P.isData3DTexture,un=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let dn=Ct.get(P),tn=Ct.get(q),en=Ct.get(dn.__renderTarget),ns=Ct.get(tn.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let xi=0;xi<Tt;xi++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(P).__webglTexture,W,Ot+xi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(q).__webglTexture,ht,_e+xi)),D.blitFramebuffer(Bt,Ht,bt,Dt,jt,oe,bt,Dt,D.DEPTH_BUFFER_BIT,D.NEAREST);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||Ct.has(P)){let dn=Ct.get(P),tn=Ct.get(q);yt.bindFramebuffer(D.READ_FRAMEBUFFER,wr),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ko);for(let en=0;en<Tt;en++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,W,Ot+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,W),un?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ht,_e+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ht),W!==0?D.blitFramebuffer(Bt,Ht,bt,Dt,jt,oe,bt,Dt,D.COLOR_BUFFER_BIT,D.NEAREST):un?D.copyTexSubImage3D(ye,ht,jt,oe,_e+en,Bt,Ht,bt,Dt):D.copyTexSubImage2D(ye,ht,jt,oe,Bt,Ht,bt,Dt);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else un?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(ye,ht,jt,oe,_e,bt,Dt,Tt,te,kt,fe.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(ye,ht,jt,oe,_e,bt,Dt,Tt,te,fe.data):D.texSubImage3D(ye,ht,jt,oe,_e,bt,Dt,Tt,te,kt,fe):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,jt,oe,bt,Dt,te,kt,fe.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,jt,oe,fe.width,fe.height,te,fe.data):D.texSubImage2D(D.TEXTURE_2D,ht,jt,oe,bt,Dt,te,kt,fe);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve),D.pixelStorei(D.UNPACK_SKIP_PIXELS,hn),D.pixelStorei(D.UNPACK_SKIP_ROWS,De),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ln),ht===0&&q.generateMipmaps&&D.generateMipmap(ye),yt.unbindTexture()},this.initRenderTarget=function(P){Ct.get(P).__webglFramebuffer===void 0&&It.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?It.setTextureCube(P,0):P.isData3DTexture?It.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?It.setTexture2DArray(P,0):It.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,yt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Si={index:[[33,28,11,10.8],[46,30,9.6,10.1],[60,33,9.2,9.5],[74,36,8.7,9.1],[83,37.5,8.4,9.4],[93,39,7.2,8.5],[102,40,5.9,8.3],[111,40.7,4.2,7.8],[118,41,2.6,7.7]],middle:[[34,9,12,11.8],[48,9,10.1,10.6],[64,9,9.1,9.9],[78,9,8.1,9.4],[88,9,7.5,9.9],[99,9,5.9,8.8],[109,9,4.3,8.6],[118,8.6,2.2,8.1],[125,8,0,8]],ring:[[33,-10,11,11.1],[46,-11,9.3,10],[60,-12.3,8.3,9.4],[74,-13.8,7.3,9],[82,-14.5,6.7,9.5],[93,-15.4,4.8,8.4],[102,-16.1,2.8,8.2],[111,-16.4,.1,7.7],[117,-16.4,-2.3,7.6]],little:[[27,-28,10.8,10.1],[39,-30.7,9.3,9.1],[50,-33.6,8.1,8.4],[61,-36.6,6.9,8],[68,-38.2,6.1,8.4],[76,-39.9,4.3,7.3],[84,-41.2,2.3,7.3],[91,-42.2,-.4,6.9],[96,-42.6,-3.5,6.7]],thumb:[[-24,27,14,14],[-16,37,13.2,13.5],[-8,46,11.8,12.1],[0,54.5,10.2,11.2],[7,60.8,9,11.6],[15,66.7,6.5,10.4],[23,71.2,3.7,10.2],[30,74.6,1.3,9.7],[36,77,-1,9.4]]},Lv=[[-31,-15,13.5,12],[-31,0,13,12],[-31,15,13.7,12.5],[-16,-25,11.5,11],[-16,-10,12,11.6],[-16,6,12.5,12.5],[0,-27,11.5,11.5],[0,-14,12,12],[0,0,13,13],[0,14,12.4,12.2],[15,-27,11.1,11],[15,-13,11.8,12],[15,1,12.6,12.8],[15,15,12.1,12.4],[15,28,11.2,10.7],[27,-17,11.1,11.2],[28,-2,11.5,11.8],[28,14,11.6,11.8]],Dv=[[-29,24,12.7,12.1],[-16,21,12.4,13],[-6,26,11.5,12.6],[4,29,11,11.6]],zn=Object.entries({palm:Lv,thenar:Dv,...Si}).flatMap(([n,t])=>t.map(([e,i,s,r],o)=>({x:e,y:i,z:s,r,part:n,station:o}))),Uv={m:[1,0,0,0,1,0,0,0,1,0,0,0],omega:[0,0,0],v:[0,0,0]},ld=(n,[t,e,i])=>[n[0]*t+n[1]*e+n[2]*i,n[3]*t+n[4]*e+n[5]*i,n[6]*t+n[7]*e+n[8]*i],Nv=(n,t)=>ld(n,t).map((e,i)=>e+n[9+i]),Fv=([n,t,e],[i,s,r])=>[t*r-e*s,e*i-n*r,n*s-t*i];function nm(n,t,e,i,s){if(!i&&!s)return n;let[r,o]=e,a=Math.cos(i),c=Math.sin(i),l=1-a,h=[a+l*r*r,l*r*o,o*c,l*r*o,a+l*o*o,-r*c,-o*c,r*c,a],u=[],f=n.m;for(let v=0;v<9;v+=3)for(let y=0;y<3;y++)u.push(f[v]*h[y]+f[v+1]*h[3+y]+f[v+2]*h[6+y]);let m=Nv(f,t),g=ld(u,t);u.push(m[0]-g[0],m[1]-g[1],m[2]-g[2]);let x=ld(f,e).map(v=>v*s),p=n.omega.map((v,y)=>v+x[y]),d=Fv(m,x).map((v,y)=>v+n.v[y]);return{m:u,omega:p,v:d}}var Ov=Object.entries(Si).map(([n,t])=>{let e=t[8][0]-t[0][0],i=t[8][1]-t[0][1],s=Math.hypot(e,i);return{name:n,path:t,axis:[-i/s,e/s,0]}}),Bv=[[0,1],[4,0],[6,0]],zv=[[0,.45],[4,.35],[6,.2]],kv={index:{index:21,middle:-24,ring:-15,little:-9,thumb:0},two:{index:19,middle:15,ring:-12,little:-8,thumb:0},fingers:{index:-10,middle:20,ring:12,little:20,thumb:0},cup:{index:32,middle:28,ring:30,little:36,thumb:0}};function go(n,t,e){let s=(n==="cup"?.21:0)+.12*t,r=[1,0,-1].map(c=>nm(Uv,[0,0,12],[1,0,0],c*s,c*.12*e)),o=c=>r[c<-11?0:c>11?2:1],a={};for(let{name:c,path:l,axis:h}of Ov){let u=kv[n]?.[c]??0,f=u<0?0:c==="thumb"?.5:1,m=u*Math.PI/180+f*t,g=a[c]=[],x=o(l[0][1]);for(let[p,d]of u<0?Bv:zv)x=nm(x,l[p],h,m*d,f*e*d),g.push(x)}return zn.map(c=>{let{m:l,omega:h,v:u}=a[c.part]?.[c.station<4?0:c.station<6?1:2]??o(c.y),f=l[0]*c.x+l[1]*c.y+l[2]*c.z+l[9],m=l[3]*c.x+l[4]*c.y+l[5]*c.z+l[10],g=l[6]*c.x+l[7]*c.y+l[8]*c.z+l[11],x=[h[1]*g-h[2]*m+u[0],h[2]*f-h[0]*g+u[1],h[0]*m-h[1]*f+u[2]];return{x:f,y:m,z:g,r:c.r,part:c.part,station:c.station,m:l,omega:h,vel:x}})}function im(n,t,e,i){let s=i,r=0;if(n==="cup")s=22;else if(n!=="palm"){let a=n==="index"?["index"]:n==="two"?["index","middle"]:["middle","ring","little"],c=t.filter(l=>l.station===8&&a.includes(l.part));s=c.reduce((l,h)=>l+h.x,0)/c.length-24,r=c.reduce((l,h)=>l+h.y,0)/c.length}let o=0;for(let a of t){let c=(e+a.r)**2-(a.x-s)**2-(a.y-r)**2;c>0&&(o=Math.max(o,Math.sqrt(c)-a.z))}return[s,r,o]}var{abs:am,PI:Vv,max:Kn,min:Hv,hypot:cm,acos:Gv}=Math,Wv=Vv/180,Xv=[1,0,0],ud=[0,0,1],nh=()=>[0,0,0],lm=[0,0,-9.81],Te=(n,t,e=1)=>[n[0]+e*t[0],n[1]+e*t[1],n[2]+e*t[2]],ne=(n,t)=>Te(n,t,-1),$n=(n,t)=>[t*n[0],t*n[1],t*n[2]],bs=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Jn=([n,t,e],[i,s,r])=>[t*r-e*s,e*i-n*r,n*s-t*i],rn=n=>cm(...n),Be=n=>$n(n,1/(rn(n)||1)),ih=(n,t,e=.5)=>Te(n,ne(t,n),e),sm=(n,t)=>Gv(Kn(-1,Hv(1,bs(Be(n),Be(t)))))/Wv,dd=(n,t)=>{let e=Te(n,t,-bs(n,t));return rn(e)>1e-8?Be(e):Be(Jn(am(t[2])<.88?ud:Xv,t))},fd=n=>$n(n,.001),qv=n=>[n.x,n.y,n.z],rm=n=>[n.vx,n.vy,n.vz],hm=n=>n==="right"?"left":"right",um={hand:[.00585,.7687,.5315,.368],fore:[.015,.45665,.26475,.1075],upper:[.0263,.5763,.273,.153],trunk:[.43015,.43185,.35375,.181],head:[.0681,.5935,.35675,.315],thigh:[.1447,.38535],shin:[.0457,.44375],foot:[.0133,.42145]},Yv=Object.entries(um).reduce((n,[t,e])=>n+e[0]*(["trunk","head"].includes(t)?1:2),0);function hd(n,t){let e=n[n.striking],i=n[hm(n.striking)],s=[];function r(o,a,c,l){let[h,u,f,m]=um[o],g=h*t/Yv,x=fd(ih(a,c,u));if(!l){s.push({com:x,mass:g});return}let p=ne(c,a),d=Be(p),v=dd(l,d),y=g*bs(p,p)*1e-6;s.push({com:x,mass:g,basis:[v,Jn(d,v),d],trans:y*f*f,long:y*m*m})}for(let o of[e,i]){let{wrist:a,hand:c,elbow:l,shoulder:h,radialAxis:u}=o;r("hand",a,ih(a,c,.52),o===e?n.palm.v:n.freePalm.v),r("fore",l,a,u),r("upper",h,l,ne(a,l))}r("trunk",n.neck,n.hip,n.chestFront),r("head",Te(n.head,Be(ne(n.head,n.neck)),103*n.height/1800),n.neck,ne(n.nose,n.head));for(let o of[e,i])r("thigh",o.hip,o.knee),r("shin",o.knee,o.ankle),r("foot",o.heel,o.toe);return{parts:s,joints:[e.wrist,e.elbow,e.shoulder,n.hip].map(fd)}}function om(n,t,e){let i=$n(ne(t.com,n.com),1/e);if(!n.basis)return{v:i};let s=$n(n.basis.reduce((a,c,l)=>Te(a,Jn(c,t.basis[l])),nh()),.5/e),r=Be(Te(n.basis[2],t.basis[2])),o=Te($n(s,n.trans),r,(n.long-n.trans)*bs(s,r));return{v:i,H:o}}var pd=["Wrist","Elbow","Shoulder","Trunk base"],Zv=[1,2,3,8],dm=()=>({force:nh(),moment:nh(),external:null});function jv(n,t,e,i,s){let r=i/s,o=pd.map(dm),a=nh(),c=hd(n(t-i/2-r/2),e),l=hd(n(t-i/2+r/2),e),h=c.parts.map((u,f)=>om(u,l.parts[f],r));for(let u=0;u<s;u++){let f=hd(n(t-i/2+(u+1.5)*r),e),m=l.parts.map((g,x)=>om(g,f.parts[x],r));for(let[g,{com:x,mass:p}]of l.parts.entries()){let d=$n(Te(ne(m[g].v,h[g].v),lm,-r),p);for(let y=0;y<3;y++)a[y]+=d[y];if(g>=8)continue;let v=ne(m[g].H,h[g].H);for(let y=0;y<o.length;y++){if(g>=Zv[y])continue;let _=o[y],M=l.joints[y];_.force=Te(_.force,d),_.moment=Te(Te(_.moment,v),Jn(ne(x,M),d))}}l=f,h=m}return{structures:o,ground:a}}function Kv(n,t,e,i){let s=(t.frames??[]).filter(h=>h.time>=e.time&&h.time<=i.time),r=pd.map(dm),o=null,a=t.stats?.[0]?.time??(e.time+i.time)/2,c=s.some(h=>h.reaction),l=(h,u,f,m)=>{c&&(o===null||rn(u)>o)&&(a=h.time,o=rn(u));let g=n(h.time),x=g[g.striking],p=[x.wrist,x.elbow,x.shoulder,g.hip];for(let[d,v]of r.entries()){let y=Te(f,Jn(ne(qv(h),fd(p[d])),u));v.force=Te(v.force,u,m),v.moment=Te(v.moment,y,m),c&&(v.external=Kn(v.external??0,rn(y)))}};if(c)for(let[h,u]of s.entries()){if(!u.reaction)continue;let f=((s[h+1]?.time??i.time)-(s[h-1]?.time??e.time))*.5;l(u,u.reaction.slice(0,3),u.reaction.slice(3),f)}else{let h=t.stats?.[0],u=$n(Te(ne(rm(e),rm(i)),lm,i.time-e.time),t.mass),f=$n([h?.rollImpulse??0,h?.delta??0,h?.sideImpulse??0],-1);l({x:(e.x+i.x)/2,y:(e.y+i.y)/2,z:(e.z+i.z)/2,time:(e.time+i.time)/2},u,f,1)}return{peak:a,force:o,rows:r,detailed:c}}function xo(n,t){let e=n.height/1800,i=[];function s(I,L,O,T,N=e,V=e,U=e){return(X,k,J)=>Te(Te(Te(I,L,X*N),O,k*V),T,J*U)}function r(I,L,O,T){let N=Be(ne(L,I)),V=dd(O,N);return s(I,V,Jn(N,V),N,e,e,rn(ne(L,I))/T)}function o(I,L,O,T,...N){let V=0;for(let ot=1;ot<N.length;ot++)V+=rn(ne(N[ot],N[ot-1]));let U=I==="Hand"&&N.length>3?2:N.length-1,X=N[U],k=Be(ne(N[U-1],X)),J=Jn(ne(X,O),k),tt=I==="Hand"?bs(J,Be(Jn(n.palm.w,n.palm.u))):null;i.push({name:L,group:I,role:T,length:V,arm:rn(J),axisArm:tt,path:N,direction:k})}let a=Be(ne(n.chest,n.hip)),c=n.chestFront,l=n.chestLeft,h=Be(ih(ud,a,.56)),u=dd(ne(n.left.hip,n.right.hip),h),f=s(n.hip,c,l,a,e,rn(ne(n.left.shoulder,n.right.shoulder))/400,rn(ne(n.chest,n.hip))/490),m=s(n.hip,Jn(u,h),u,h,e,rn(ne(n.left.hip,n.right.hip))/190),g=n.striking==="left"?1:-1,{shoulder:x,elbow:p,wrist:d,radialAxis:v}=n[n.striking],y=Te(Be(ne(x,p)),Be(ne(d,p))),_=rn(y)<.08?c:y,M=s(x,c,l,a),S=r(p,x,_,321),E=r(d,p,_,275);for(let I of[t,hm(t)]){let L=I==="left"?1:-1,{hip:O,knee:T,ankle:N,toe:V,heel:U}=n[I],X=Te(Be(ne(T,N)),Be(ne(T,O))),k=Be(ne(V,U)),J=rn(X)<.15?k:X,tt=Be(Jn(ud,k)),ot=r(T,O,J,433),et=r(N,T,J,414),Y=s(U,k,tt,Jn(k,tt),rn(ne(V,U))/280),B=I==="left"?"Left leg":"Right leg";o(B,"Soleus and Achilles",N,"Plantar flexion",et(-25,0,235),et(-44,0,144),Y(19,0,43)),o(B,"Gastrocnemius",N,"Knee flexion and plantar flexion",ot(-20,L*15,30),et(-56,L*13,201),Y(19,0,43)),o(B,"Rectus femoris",T,"Knee extension and hip flexion",m(47,L*106,55),ot(62,0,15),et(25,0,350)),o(B,"Biceps femoris",T,"Knee flexion and hip extension",m(-45,L*81,-52),ot(-60,L*26,100),et(-2,L*26,365)),o(B,"Gluteus maximus",O,"Hip extension",m(-97,L*69,66),ot(-27,L*28,348)),o(B,"Gluteus medius",O,"Lateral pelvic control",m(-8,L*131,109),ot(-8,L*46,390)),o(B,"Tibialis anterior",N,"Lift forefoot",et(25,L*14,289),et(31,0,9),Y(151,-L*25,19)),o(B,"Adductor longus",O,"Draw thigh toward midline",m(47,L*23,-21),ot(-13,-L*24,208)),o(B,"Iliacus",O,"Flex hip",m(52,L*96,97),m(37,L*74,-9),ot(5,-L*22,381)),o(B,"Vastus lateralis",T,"Straighten knee",ot(15,L*31,355),ot(52,L*17,9),et(25,0,350)),o("Ligament",B+" \xB7 anterior cruciate",T,"Resist anterior tibial motion",ot(-12,L*12,16),et(16,0,397)),o("Ligament",B+" \xB7 posterior cruciate",T,"Resist posterior tibial motion",ot(10,-L*9,21),et(-17,0,395))}let R=ih(n.hip,n.chest,.25);o("Trunk","External oblique",R,"Turn away from striking side",f(35,g*138,288),m(93,g*63,34)),o("Trunk","Opposite internal oblique",R,"Assist the same turn",m(61,-g*130,49),f(102,-g*54,255)),o("Trunk","Multifidus",R,"Segmental control",m(-70,g*46,65),f(-76,g*11,174)),o("Trunk","Erector spinae",R,"Control forward lean",m(-80,g*34,69),f(-82,g*48,356)),o("Shoulder","Pectoralis major",x,"Bring arm across chest",f(94,g*15,400),f(125,g*118,435),S(17,-g*9,251)),o("Shoulder","Latissimus dorsi",x,"Arm adduction and extension",f(-71,g*35,177),f(-94,g*148,321),S(0,-g*14,262)),o("Shoulder","Anterior deltoid",x,"Lift arm forward",f(57,g*115,456),M(29,g*14,0),S(12,g*21,174)),o("Scapula","Serratus anterior",x,"Slide scapula around ribs",f(71,g*122,287),f(-20,g*149,360),M(-72,-g*95,-95)),o("Scapula","Lower trapezius",x,"Support upward scapular rotation",f(-67,0,207),M(-61,-g*103,-8)),o("Cuff","Supraspinatus",x,"Assist elevation and centering",M(-70,-g*92,14),M(-50,-g*18,31),S(6,g*16,304)),o("Cuff","Infraspinatus",x,"External rotation",M(-77,-g*97,-46),S(-20,g*19,307)),o("Cuff","Teres minor",x,"External rotation",M(-62,-g*56,-52),S(-18,g*20,292)),o("Cuff","Subscapularis",x,"Internal rotation",M(-28,-g*109,-44),S(21,-g*7,311)),o("Arm","Long head of triceps",p,"Elbow extension",M(-20,-g*12,-22),S(-52,0,143),E(-24,-g*8,258)),o("Arm","Long head of biceps",p,"Elbow flexion and supination",M(14,-g*20,9),S(46,-g*13,160),E(16,g*11,227));let w=Te(d,v,14*e);o("Arm","Brachioradialis",p,"Control elbow flexion",S(8,g*21,66),E(31,g*33,182),w),o("Arm","Pronator teres",p,"Rotate radius over ulna",S(5,-g*22,6),Te(E(17,0,119),v,17*e)),o("Arm","Supinator",p,"Rotate palm outward",S(4,g*25,6),Te(E(-11,0,198),v,14*e));let b=I=>Te(d,n.palm.w,I*e),C=s($n(n.palm.center,1e3),n.palm.u,n.palm.v,n.palm.w,1,1,1);o("Hand","Wrist flexor line",d,"Palmward bend",S(8,-g*29,8),b(-15),C(0,20,2)),o("Hand","Wrist extensor line",d,"Back-of-hand bend",S(7,g*29,29),b(14),C(0,15,37));for(let I of["index","middle","ring","little"]){let O=(n.palm.bones??zn).filter(T=>T.part===I&&[0,3,6,8].includes(T.station)).map(T=>{let N=T.r*.86;return C(T.x-N*(T.m?.[2]??0),T.y-N*(T.m?.[5]??0),T.z-N*(T.m?.[8]??1))});if(O.length===4){let T=I[0].toUpperCase()+I.slice(1)+" flexor";o("Hand",T,d,"Close finger around ball",E(19,0,169),b(-12),C(-10,0,1),...O)}}return o("Ligament","Anterior longitudinal",R,"Limit extension",m(-16,0,58),f(-47,0,230),f(-31,0,465)),o("Ligament","Supraspinous",R,"Limit flexion",m(-79,0,69),f(-107,0,251),f(-91,0,465)),o("Ligament","Inferior glenohumeral",x,"Support shoulder capsule",M(-3,-g*21,-17),S(-3,-g*21,281)),o("Ligament","Ulnar collateral",p,"Limit valgus motion",S(3,-g*34,9),E(8,-g*22,235)),i}var Jv=[10,55,130,350];function $v(n,t,e,i,s){let r=0,o=0,a=0,c=0,l=0,h=["Pelvis","Thorax","Upper arm","Forearm","Hand"].map(g=>({name:g,ms:0,speed:0})),u=g=>{let x=g[g.striking];return[ne(g.left.hip,g.right.hip),g.chestLeft,ne(x.elbow,x.shoulder),ne(x.wrist,x.elbow),ne(x.hand,x.wrist)]},f;for(let g=-200;g<=Kn(25,Math.ceil((e.time-t.time)*1e3));g+=5){let x=n(t.time+g*.001),p=x[x.striking],d=u(x);g<=0&&(c=Kn(c,x[i].kneeAngle)),r=Kn(r,am(x.rotation-x.pelvicRotation)),a=Kn(a,sm(ne(x.hip,x.chest),d[2])),g>=0&&t.time+g*.001<=e.time&&(o=Kn(o,x.wristBend),l=Kn(l,x.reachError,x.left.legError,x.right.legError)),f&&g-2.5<=(e.time-t.time)*1e3&&d.forEach((v,y)=>{let _=sm(v,f[y])/.005;_>h[y].speed&&Object.assign(h[y],{ms:g-2.5,speed:_})}),f=d}for(let g of[n(e.time),n((t.time+e.time)/2)])o=Kn(o,g.wristBend),l=Kn(l,g.reachError,g.left.legError,g.right.legError);let m=[["Wrist bend",o,65],["Torso turn",r,50],["Arm elevation",a,160]].map(([g,x,p])=>({name:g,angle:x,reference:p*s,ratio:x/(p*s)})).sort((g,x)=>x.ratio-g.ratio);return{timing:h,kneeDeg:c,wristDeg:o,turnDeg:r,elevation:a,reachMm:l,range:m[0].ratio,ranges:m}}function md(n,t,e,i={}){let{mass:s=75,flex:r=1,strength:o=1}=i,a=i.steps??20;if(!Number.isInteger(a)||a<4||a>400)throw RangeError("Use 4 to 400 integration steps.");if(![s,r,o].every(tt=>Number.isFinite(tt)&&tt>0))throw RangeError("Use positive body inputs.");let c=t?.strikeStart,l=t?.handExit,h=[];if(!c||!l||!(l.time>c.time))return{valid:!1,joints:[],paths:[],timing:[],force:null,range:null,demand:null,warnings:["A complete hand contact is required to calculate loads."]};let u=new Map,f=tt=>(u.has(tt)||u.set(tt,e.at(tt)),u.get(tt)),{peak:m,force:g,rows:x,detailed:p}=Kv(f,t,c,l),d=f(m),v=d.planted??(d.left.toe[0]>d.right.toe[0]?"left":"right"),y=v==="both"?d.striking:v,_=l.time-c.time,M=Kn(.05,_+.005),S=(c.time+l.time)/2,{structures:E,ground:R}=jv(f,S,s,M,a),w=$v(f,c,l,y,r),b=xo(d,y),C=xo(f(c.time-.12),y),I=xo(f(m-.0025),y),L=xo(f(m+.0025),y);b.forEach((tt,ot)=>{tt.change=tt.length-C[ot].length,tt.rate=(L[ot].length-I[ot].length)/.005});let O=E.map((tt,ot)=>{let et=$n(ne(tt.force,x[ot].force),1/M),Y=$n(ne(tt.moment,x[ot].moment),1/M),B=rn(Y),H=Jv[ot]*o;return{name:pd[ot],force:rn(et),moment:B,external:x[ot].external,ratio:B/H,reference:H,forceVector:et,momentVector:Y}});O[0].flexion=bs(O[0].momentVector,Be(Jn(d.palm.w,d.palm.u)));let T=O.at(-1),N=Be(ne(d.chest,d.hip)),V=bs(T.forceVector,N),U={axial:V,shear:rn(Te(T.forceVector,N,-V)),twist:bs(T.momentVector,N)},X=$n(ne(R,x[0].force),1/M);w.reachMm>2&&h.push("The rig cannot reach this stroke. The ball still follows the requested hand path."),p||h.push("No contact force trace. Using the change in ball momentum."),w.range>1&&h.push("This motion exceeds the selected range reference.");let k=cm(X[0],X[1]),J=X[2]>0?k/X[2]:null;return J>1&&h.push("This pose needs more horizontal than vertical ground force. Check foot grip and braking."),X[2]<0&&h.push("The prescribed motion would require a downward ground reaction."),{...w,valid:w.reachMm<=2&&X[2]>=0,force:g,detailed:p,peakMs:(m-c.time)*1e3,contactMs:_*1e3,windowMs:M*1e3,joints:O,paths:b,spine:U,warnings:h,demand:Kn(...O.map(tt=>tt.ratio)),ground:{vertical:X[2],horizontal:k,traction:J,bw:X[2]/(s*9.81),lead:v,leg:y,vector:X},impulse:x[0].force}}function fm(n,t,e){let i=new Se;i.visible=!1,n.add(i);let s=document.createElement("button");s.className="pathBadge",s.hidden=!0,s.onclick=e,s.title="Exit path view",t.append(s);let r=[],o=new z(0,1,0),a=new vi(1,1,1,10),c=new $r(1,1,12),l=new ui(1,12,8),h=new Re({color:6290912,depthTest:!1,depthWrite:!1,transparent:!0}),u=new Re({color:16763467,depthTest:!1,depthWrite:!1,transparent:!0}),f=new Re({color:404541,depthTest:!1,depthWrite:!1,transparent:!0}),m=null,g=0,x;function p(y,_,M){let S=r[g];return S||(S=new re(y,_),i.add(S),r.push(S)),g++,S.visible=!0,S.geometry=y,S.material=_,S.renderOrder=M,S}function d(y){if(!m)return;let _=xo(y,y.planted==="both"?y.striking:y.planted||y.striking).find(w=>w.group===m.group&&w.name===m.name);if(!_){i.visible=!1;return}i.visible=!0,g=0;let M=_.path.map(w=>new z(...w)),S=new Nn().setFromPoints(M),E=Math.max(405,S.getSize(new z).length()*1.75);x={center:S.getCenter(new z),h:E};let R=E/515;for(let w=1;w<M.length;w++){let b=M[w-1],C=M[w],I=C.clone().sub(b),L=I.length();if(!(L<1e-6)){I.normalize();for(let[O,T,N]of[[4.5,f,501],[2.5,h,502]]){let V=p(a,T,N);V.position.copy(b).lerp(C,.5),V.quaternion.setFromUnitVectors(o,I),V.scale.set(R*O,L,R*O)}}}for(let w of[0,M.length-1]){let b=M[w],C=M[w?w-1:1],I=p(l,u,503);I.position.copy(b),I.scale.setScalar(5*R);let L=Math.min(b.distanceTo(C)*.32,22*R),O=p(c,u,504);O.position.copy(b).lerp(C,.31),O.quaternion.setFromUnitVectors(o,C.clone().sub(b).normalize()),O.scale.set(.39*L,L,.39*L)}r.slice(g).forEach(w=>w.visible=!1),s.textContent=_.name+" \xB7 "+Math.round(_.length)+" mm  \xD7"}function v(y,_){m=y,s.hidden=!y,i.visible=!!y,x=null,y&&d(_)}return{update:d,select:v,get focus(){return x}}}var sh={P:{id:"P07",radius:498.2,addonX:.551,clampMass:.1512491,clampX:.4827584,clampY:-.0104751,clampZ:.1379024},T:{id:"T03",radius:484.2,addonX:.537,clampMass:.133,clampX:.48126,clampY:0,clampZ:.12344}};function rh({host:n,withLip:t}){let e=sh[n],i=2.6+(t?.17+e.clampMass:0),s=t?(.17*e.addonX+e.clampMass*e.clampX)/i:0;return{mass:i,x:s}}var pm={type:"change"},xd={type:"start"},gm={type:"end"},oh=new ds,mm=new En,Qv=Math.cos(70*sn.DEG2RAD),Xe=new z,Rn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gd=1e-6,ah=class extends Ta{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Cn,this._lastTargetPosition=new z,this._quat=new Cn().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ro,this._sphericalDelta=new ro,this._scale=1,this._panOffset=new z,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new z,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eM.bind(this),this._onPointerDown=tM.bind(this),this._onPointerUp=nM.bind(this),this._onContextMenu=lM.bind(this),this._onMouseWheel=rM.bind(this),this._onKeyDown=oM.bind(this),this._onTouchStart=aM.bind(this),this._onTouchMove=cM.bind(this),this._onMouseDown=iM.bind(this),this._onMouseMove=sM.bind(this),this._interceptControlDown=hM.bind(this),this._interceptControlUp=uM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pm),this.update(),this.state=ge.NONE}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xe.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(oh.origin.copy(this.object.position),oh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oh.direction))<Qv?this.object.lookAt(this.target):(mm.setFromNormalAndCoplanarPoint(this.object.up,this.target),oh.intersectPlane(mm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gd||this._lastTargetPosition.distanceToSquared(this.target)>gd?(this.dispatchEvent(pm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function tM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function eM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function nM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gm),this.state=ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function iM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case _s.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case _s.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(xd)}function sM(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function rM(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(xd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gm))}function oM(n){this.enabled!==!1&&this._handleKeyDown(n)}function aM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(xd)}function cM(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function lM(n){this.enabled!==!1&&n.preventDefault()}function hM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var pi=(...n)=>new z(...n),dM=pi(1,0,0),fM=pi(0,0,1),ch=15785142,xm=15914428,wi=3322816,ir=16032583,_m=14968151;function ym(n){let t=[],e=n==="ligament",i=n==="muscle",s=n==="neural",r=(T,N,V,U)=>(X,k,J)=>J.set(N,V,U).applyMatrix4(X[T].matrix),o=(T,N,V=0)=>(U,X,k)=>{let J=X[N===1?"left":"right"];k.set(...J[T]),V&&k.addScaledVector(pi(...J.radialAxis),V*X.height/1800)},a=(T,N,V,U,X,k=null,J=null,tt=0)=>{t.push({name:T,color:new Ut(N),radius:V,a:U,b:X,c:k,channel:J,side:tt})},c=(...T)=>r("trunk0",...T),l=(...T)=>r("pelvis0",...T);e&&(a("Anterior longitudinal ligament",wi,5,l(-16,0,58),c(-31,0,465),c(-77,0,245)),a("Supraspinous ligament",ir,4,l(-79,0,69),c(-91,0,465),c(-161,0,263)));for(let T of[-1,1]){let N=t.length,V=(...Y)=>r("upper"+T,...Y),U=(...Y)=>r("fore"+T,...Y),X=(...Y)=>r("thigh"+T,...Y),k=(...Y)=>r("shin"+T,...Y),J=(...Y)=>r("foot"+T,...Y),tt=(...Y)=>r("scapula"+T,...Y),ot=o("wrist",T,14),et=o("wrist",T,-9);if(a("Radius",ch,8,ot,U(4,T*13,262),U(13,T*13,134)),a("Ulna",ch,8,et,U(-9,-T*10,276),U(-7,-T*5,129)),a("Clavicle",ch,9,c(74,T*8,450),tt(3,0,25),c(56,T*108,481)),a("Scapular spine",ch,8,tt(-65,-T*121,-11),tt(5,0,28),tt(-60,-T*42,16)),e){let Y=(...B)=>a(...B);Y("Acromioclavicular",ir,5,c(34,T*153,475),tt(7,0,32)),Y("Coracohumeral",wi,6,tt(26,-T*42,16),V(16,T*18,302)),Y("Inferior glenohumeral",wi,5,tt(-3,-T*21,-17),V(-3,-T*21,281)),Y("Ulnar collateral",ir,5,V(3,-T*34,9),U(8,-T*22,235)),Y("Radial collateral",wi,5,V(1,T*33,9),U(6,T*25,242)),Y("Annular ligament of radius",wi,3,U(-4,T*7,247),U(14,T*9,248),U(1,T*44,248)),Y("Iliofemoral",ir,7,l(36,T*113,42),X(19,T*40,375)),Y("Pubofemoral",wi,5,l(53,T*60,-29),X(6,T*8,371)),Y("Ischiofemoral",wi,6,l(-28,T*82,-31),X(-20,T*29,383)),Y("Anterior cruciate",_m,6,X(-12,T*12,16),k(16,0,397)),Y("Posterior cruciate",_m,6,X(10,-T*9,21),k(-17,0,395)),Y("Tibial collateral",ir,6,X(0,-T*39,16),k(-4,-T*34,354)),Y("Fibular collateral",ir,5,X(0,T*40,18),k(-6,T*30,366)),Y("Patellar ligament",xm,8,X(42,0,-2),k(25,0,350)),Y("Anterior talofibular",wi,4,k(-2,T*27,0),J(102,T*19,50)),Y("Calcaneofibular",ir,5,k(-4,T*29,2),J(43,T*23,28)),Y("Deltoid ligament",wi,6,k(0,-T*26,5),J(91,-T*26,33)),Y("Long plantar",wi,4,J(45,0,12),J(174,0,19))}if(i){let Y=(B,H,j,nt,K,it)=>a(B,15500126,j,nt,K,it,H,T);Y("Pectoralis major","shoulder",24,c(94,T*15,400),V(17,-T*9,251),c(140,T*118,435)),Y("Latissimus dorsi","shoulder",22,c(-71,T*35,177),V(0,-T*14,262),c(-132,T*148,321)),Y("Supraspinatus","shoulder",12,tt(-70,-T*92,14),V(6,T*16,304),tt(-50,-T*18,31)),Y("Long head of biceps","elbow",17,tt(14,-T*20,9),U(16,T*11,227),V(79,-T*13,160)),Y("Long head of triceps","elbow",19,tt(-20,-T*12,-22),U(-24,-T*8,258),V(-74,0,143)),Y("Brachioradialis","elbow",13,V(8,T*21,66),ot,U(31,T*51,182)),Y("Pronator teres","wrist",12,V(5,-T*22,6),U(21,T*19,119),U(52,-T*4,192)),Y("Gluteus medius","hips",30,l(-8,T*131,109),X(-8,T*46,390),l(-33,T*173,46)),Y("Rectus femoris","legs",28,l(47,T*106,55),X(44,0,7),X(125,-T*8,237)),Y("Biceps femoris","legs",23,l(-45,T*81,-52),k(-2,T*26,365),X(-117,T*45,164)),Y("Gastrocnemius","legs",26,X(-20,T*15,30),k(-36,0,107),k(-91,T*13,301)),a("Achilles tendon",xm,8,k(-44,0,144),J(19,0,43),k(-39,0,45))}s&&(a("Brachial plexus",7207150,4,c(-45,T*28,475),V(0,0,318),tt(5,-T*52,-8),"arm",T),a("Sciatic nerve",7207150,5,l(-32,T*48,53),X(-24,0,219),X(-45,T*6,394),"lower",T));for(let Y=N;Y<t.length;Y++)t[Y].side=T}let h=10,u=8,f=(h+1)*u,m=new Qt,g=[],x=new we(new Float32Array(t.length*f*3),3),p=new we(new Float32Array(x.array.length),3);for(let T=0;T<t.length;T++)for(let N=0;N<h;N++)for(let V=0;V<u;V++){let U=T*f+N*u,X=U+V,k=U+(V+1)%u;g.push(X,k,X+u,k,k+u,X+u)}m.setAttribute("position",x),m.setAttribute("color",p),m.setIndex(g);let d=new He({side:Ie,roughness:.73,vertexColors:!0}),v=new re(m,d);v.frustumCulled=!1,v.name="Anatomical paths",v.userData.trianglesPerPath=h*u*2,v.userData.structures=t.map(T=>({name:T.name,side:T.side}));let y=pi(),_=pi(),M=pi(),S=pi(),E=pi(),R=pi(),w=pi(),b=pi(),C=new Ut,I=new Ut(16760165),L=new Ut(10368326);function O(T,N){let V=N.activation??{},U=N.command??{},X=N.striking==="left"?1:-1;for(let k=0;k<t.length;k++){let{color:J,radius:tt,a:ot,b:et,c:Y,channel:B,side:H}=t[k];ot(T,N,y),et(T,N,_),Y?Y(T,N,M):M.copy(y).lerp(_,.5);let nt=H!==X&&["arm","shoulder","elbow","wrist"].includes(B)?0:s?B==="arm"?Math.max(U.shoulder,U.wrist,U.elbow):Math.max(U.legs,U.hips):V[B]??0;for(let K=0;K<=h;K++){let it=K/h,Et=1-it,D=Math.sin(it*Math.PI),pt=tt*N.height/1800*(B&&i?.19+.81*D**.75:1);S.copy(y).multiplyScalar(Et*Et).addScaledVector(M,2*it*Et).addScaledVector(_,it*it),E.subVectors(M,y).multiplyScalar(Et).addScaledVector(b.subVectors(_,M),it).normalize(),K?R.addScaledVector(E,-E.dot(R)).normalize():R.crossVectors(E,Math.abs(E.z)>.86?dM:fM).normalize(),w.crossVectors(E,R),C.copy(J),B&&i&&K>0&&K<h?C.copy(L).lerp(I,nt):B&&s&&C.lerp(I,nt);for(let lt=0;lt<u;lt++){let xt=2*Math.PI*lt/u,yt=k*f+K*u+lt;b.copy(S).addScaledVector(R,pt*Math.cos(xt)).addScaledVector(w,pt*Math.sin(xt)),x.setXYZ(yt,b.x,b.y,b.z),p.setXYZ(yt,C.r,C.g,C.b)}}}x.needsUpdate=p.needsUpdate=!0,m.computeVertexNormals()}return{mesh:v,update:O}}var{sin:Jt,cos:xe,abs:za,PI:vn,min:vo,max:Vn,sqrt:yd}=Math,Oa=2*vn,pe=(...n)=>new z(...n),Mm=pe(0,1,0),Na=pe(0,0,1),Mn=12154192,Fa=11626057,_d=2235165,Ba=1087886,ws=5822407,Zi=1520970,hh=1059133,Ss=16773071,pM=16760404,Ue=16048057,Ye=16773074,_o=5885898,qe=[-1,1],lh=n=>new Ut(n),mM=(n,t)=>n.dot(t);function yo(n,t){let e=n.clone().addScaledVector(t,-mM(n,t));return e.lengthSq()<1e-6?yo(za(t.z)<.9?Na:Mm,t):e.normalize()}function gM(){let n=[],t=[],e=[],i=new Ut;function s(h,u,f,m,g=!0){let x=n.length/3,p=g?u:u+1,d=typeof f=="function";d||i.set(f);for(let v=0;v<=h;v++)for(let y=0;y<p;y++){let _=v/h,M=y/u*Oa,S=m(_,M,v,y);if(n.push(...S),d&&i.set(f(_,M,S,v,y)),t.push(i.r,i.g,i.b),v&&(g||y<u)){let E=x+v*p+y,R=x+v*p+(y+1)%p;e.push(E-p,R-p,E,E,R-p,R)}}}function r(h,u,f=20,m,g=2){s((h.length-1)*g,f,u,(x,p)=>{let d=vo(h.length-2,Math.floor(x*(h.length-1))),v=x*(h.length-1)-d;function y(M){let S=h[d][M]||0,E=h[d+1][M]||0;if(!M||g===1)return S+v*(E-S);let R=h[Vn(0,d-1)][M]||0,w=h[vo(h.length-1,d+2)][M]||0;return S+.5*v*(E-R+v*(2*R-5*S+4*E-w+v*(3*(S-E)+w-R)))}let _=[y(3)+Vn(.08,y(1))*xe(p),y(4)+Vn(.08,y(2))*Jt(p),y(0)];return m?m(_,p,x):_})}function o(h,u,f,m=12,g=8,x=0){let p=xe(x),d=Jt(x);s(g,m,f,(v,y)=>{let _=vn*(v-.5)*.9999,M=u[0]*xe(_)*xe(y),S=u[1]*xe(_)*Jt(y),E=u[2]*Jt(_);return[h[0]+M*p+E*d,h[1]+S,h[2]+E*p-M*d]})}function a(h,u,f,m=7,g=h.length*2){let x=new Hi(h.map(y=>pe(...y))),{normals:p,binormals:d}=x.computeFrenetFrames(g,!1),v;s(g,m,f,(y,_,M,S)=>{S||(v=x.getPointAt(y));let E=typeof u=="function"?u(y):u;return v.clone().addScaledVector(p[M],E*xe(_)).addScaledVector(d[M],E*Jt(_)).toArray()})}function c(h,u,f,m,g,x=0,p=0){a(Array.from({length:21},(d,v)=>[x+u*xe(Oa*v/20),p+f*Jt(Oa*v/20),h]),m,g,6,32)}function l(){let h=new Qt;return h.setAttribute("position",new zt(n,3)),h.setAttribute("color",new zt(t,3)),h.setIndex(e),h.computeVertexNormals(),h}return{grid:s,loft:r,oval:o,tube:a,ring:c,finish:l}}function xM(n){let{oval:t,loft:e,tube:i,grid:s}=n;e([[-111,1,1,47],[-108,20,26,48],[-99,42,44,35],[-84,55,55,26],[-65,76,62,7],[-49,85,65,-2],[-29,91,72,-5],[-15,92,73,-5],[-3,88,72,-6],[14,93,72,-6],[37,92,74,-7],[62,84,72,-10],[85,67,57,-12],[100,39,38,-14],[106,1,1,-14]],(r,o,a)=>a[2]<-85?Fa:Mn,56,([r,o,a],c)=>(xe(c)>0&&(r+=6*Jt(c)**2*xe(c)*Math.exp(-(((a+36)/50)**2)),r-=6*Math.exp(-(((za(o)-30)/17)**2+((a+5)/11)**2))),[r,o,a]),3),e([[-40,.5,1,85],[-36,8,13,88],[-31,11,11,90],[-26,12,10,92],[-15,8,8,88],[5,5,7,84],[14,1,6,82]],Mn,16);for(let r of qe)t([91,r*11,-34],[6,6,4],Fa),t([95,r*8,-36],[3.7,3,1.6],6501415),t([-9,r*72,-22],[14,9,26],Mn,14,10,.16),t([-6,r*79,-22],[9,4,16],Fa),i([[0,r*81,-36],[-6,r*82,-23],[1,r*79,-15]],1.8,Mn),t([70,r*30,-5],[6.4,14,5.6],14996413,16,8),t([75,r*29,-5],[2.4,5,5.6],4533793),t([77,r*29,-5],[1.1,3.2,3.8],1448478),t([78,r*28,-3],[.72,1,1],Ye,6,4),i([[79,r*16,-7],[76,r*28,.3],[70,r*37,-1],[65,r*45,-6]],1.55,_d),i([[79,r*16,-7],[76,r*29,-10],[68,r*40,-8],[65,r*45,-6]],1.35,Fa),i([[86,r*12,8],[83,r*23,11],[78,r*35,14],[69,r*47,10],[61,r*52,7]],o=>.9+3.3*Jt(vn*o)**.6,_d,8,15);i([[78,-23,-60],[82,-10,-57],[83,0,-58],[82,10,-57],[78,23,-60]],r=>1+2*Jt(vn*r),9520430),i([[78,-22,-60],[83,0,-64],[78,22,-60]],r=>.4+3*Jt(vn*r),12744538),i([[79,-22,-60],[85,0,-60],[79,22,-60]],1.15,5385513),s(23,64,(r,o)=>r<.12?3943205:_d,(r,o)=>{let a=-4+49*xe(o)+5*xe(2*o),c=a+(126-a)*Jt(vn*.5*r),l=yd(Vn(1e-5,1-Vn(0,(c-31)/95)**2))*(1+.012*Jt(17*o+r*3)*Jt(vn*r));return[-9+(101+vo(0,c*.26))*xe(o)*l,(80+vo(0,c*.13))*Jt(o)*l,c]});for(let r=0;r<79;r++){let o=r*2.4,a=.46+1.08*r/79;t([-10+91*xe(o)*xe(a),73*Jt(o)*xe(a),30+87*Jt(a)],[15,12,13],[2760476,3154718,2432540][r%3],8,5,.45)}e([[20,102,82,-8],[23,103,83,-8],[35,103,83,-8],[42,103,83,-8],[45,101,82,-8]],r=>r<.28?ws:Zi,40,([r,o,a],c)=>[r,o,a+9*xe(c)])}function _M({loft:n,ring:t,tube:e,oval:i}){n([[6,64,94,0],[40,75,112,-4],[64,84,125,-4],[83,100,144,-2],[102,108,149,-1],[135,103,143,-5],[176,100,139,-6],[212,102,146,-6],[240,111,152,-9],[292,119,163,-10],[348,124,178,-10],[390,125,186,-6],[428,120,190,-4],[469,106,191,-7],[492,89,179,-8],[509,74,132,-9],[521,63,84,-6],[523,1,1,-6]],(s,r,[o,a,c])=>{let l=za(Jt(r));return l>.94?Zi:l>.89?ws:c<55?881518:xe(r)>.1?Ba:819833},44,([s,r,o],a)=>{let c=(1.8*Jt(11*a+o*.008)+2.7*Jt(4*a-o*.023))*Vn(0,1-o/360);return[s+c*xe(a),r+c*Jt(a),o]}),t(515,71,104,5,Zi,-5),t(518,69,100,2.8,ws,-5);for(let s of qe)i([-6,s*155,462],[72,62,63],Ba,20,12),e([[79,s*88,466],[54,s*144,466],[4,s*185,455],[-54,s*150,466],[-87,s*94,466]],3.4,681311);for(let s=0;s<3;s++)e([[116-3*s,39+s*10,360],[116-3*s,47+s*10,376+5*s]],3.1,Ss)}function yM({loft:n,ring:t,tube:e}){n([[-92,50,75,0],[-72,99,149,-9],[-40,121,168,-15],[3,125,175,-15],[48,118,169,-8],[81,105,153,0],[85,1,1]],Zi,28),n([[51,118,168,-9],[57,117,168,-8],[80,110,160],[88,109,159],[90,1,1]],i=>i<.2?3367276:hh,28),t(83,111,161,2.5,4819600);for(let i of qe)e([[112,0,71],[112,i*12,72],[117,i*11,58],[114,i*8,30]],2.1,Ss)}function vM({loft:n,ring:t,oval:e},i){e([0,0,3],[40,41,38],Mn,20,10),n([[-38,1,1],[-27,28,26],[-9,41,41],[23,42,43,-4],[70,48,45,0],[136,55,51,3],[175,55,50,2],[221,54,51,-2],[248,50,47,0,i*4],[280,8,8]],Mn,20),n([[214,55,53,-2],[217,58,56,-2],[236,59,58,0,i*2],[253,63,61,0,i*4],[290,69,67,0,i*3],[322,67,69,0,-i*6],[349,58,57,0,-i*12],[371,36,35,0,-i*14],[382,1,1,0,-i*14]],(s,r,o)=>o[2]<231?Zi:Ba,24),t(220,58,57,2.5,Ss,-2)}function MM({loft:n,ring:t,tube:e},i){n([[-12,19,26],[-3,24,30],[16,24,30],[50,26,31],[112,32,36,2],[164,41,42,4],[211,45,44,5],[242,44,41,3],[273,37,38,0],[299,23,29],[309,1,1]],Mn),n([[8,25,31],[12,26,32],[32,27,33],[43,27,33]],2310996),t(39,27,33,1.5,ws);for(let s of[-8,1])e([[26,s,15],[27,s+2,24],[25,s+4,34]],1.8,s<0?ws:Ss);e([[4,30*i,47],[6,32*i,87],[11,34*i,131]],1.15,Fa)}function bM({loft:n,ring:t},e){n([[-42,1,1],[-31,43,39],[-7,54,49,4],[38,55,55,2],[91,60,59,-2],[155,76,72,2],[240,84,80],[329,92,83],[420,86,77]],Mn,22),n([[183,84,80,0,e*5],[188,92,90,-1,e*5],[210,91,89,-2,e*5],[244,96,87,-4,e*5],[301,99,92,-8],[371,110,94,-10],[430,106,89,-8],[464,86,70,-7],[476,1,1]],(i,s,r)=>Jt(s)*e>.86?Jt(s)*e>.98?ws:hh:r[2]<201?hh:Zi,26),t(189,92,90,2.4,ws,-1,e*5)}function SM({loft:n,ring:t},e){n([[57,1,1,-5],[89,28,24,-6],[112,31,28,-7],[144,37,34,-8],[217,49,45,-14],[269,58,51,-15],[311,57,50,-11],[358,48,46,-4],[397,47,46,1],[421,43,43],[449,1,1]],Mn,20,([i,s,r],o)=>[i+4*Vn(0,xe(o))**5,s+e*3*Jt(vn*r/410),r]),n([[-12,38,36],[27,38,35],[60,35,32,-5],[95,37,35,-7],[101,38,36,-7],[113,38,36,-7]],Ss);for(let i of[88,100])t(i,38,36,3,i===88?Ba:Zi,-7)}function wM({grid:n,tube:t,oval:e}){let i=[[0,3,52,28],[6,24,88,18],[27,38,98,9],[61,42,105,6],[91,43,102,7],[123,43,84,8],[151,46,67,5],[187,52,56,4],[222,53,51,5],[248,46,48,8],[266,32,44,14],[277,14,35,20],[280,1,31,27]],s=r=>Math.sign(r)*za(r)**.68;n(i.length-1,24,(r,o)=>Jt(o)>.2&&r<.55?Zi:Ba,(r,o,a)=>{let[c,l,h,u]=i[a];return[c,l*s(xe(o)),u+(h-u)*(.5+.5*s(Jt(o)))]});for(let[r,o,a]of[[2,16,Ss],[0,6,hh]])n(i.length-1,20,a,(c,l,h)=>{let[u,f]=i[h],m=c>.76?15*((c-.76)/.24)**2:0;return[u,(f+2)*s(xe(l)),r+m+o*(.5+.5*s(Jt(l)))]});e([72,0,90],[47,44,18],Zi,16);for(let r of qe){t([[37,38*r,86],[56,43*r,95],[83,43*r,96],[108,40*r,87]],4,ws),t([[39,39*r,34],[73,43*r,27],[116,45*r,44],[160,48*r,31],[201,49*r,37]],o=>2+5*Jt(vn*o),Ss,6,18),t([[86,44*r,25],[117,46*r,35],[141,47*r,30]],3,pM,6,10);for(let o=0;o<5;o++){let a=113+o*16,c=89-o*7;t([[a,r*24,c-5],[a+8,0,c],[a+16,-r*24,c-11]],2.7,Ss,6,5)}}}function TM({loft:n,tube:t,oval:e},i,s){s||n([[-23,1,1],[-14,18,20],[2,23,28],[29,25,38],[69,20,43],[89,15,40],[100,12,31],[104,1,1]],Mn,16);for(let o=0;o<4;o++){let a=i*(o-1.5)*20,c=[74,85,80,62][o],l=[88,94,91,83][o],h=s?4:[9.9,10.2,9.5,8.3][o],u=[[0,a,l],[6,a*1.18,l+c*.43],[17,a*1.28,l+c*.75],[32,a*1.31,l+c*.9]];s&&t([[0,.35*a,10],u[0]],4.6,Ye),t(u,f=>h*(1-.3*f),s?Ue:Mn,9,9);for(let f of s?[0,1,2,3]:[3])e(u[f],[h*.75,h*.76,h*.82],s?Ye:Mn,8,5)}let r=[[5,-16*i,16],[14,-38*i,41],[30,-56*i,62],[48,-62*i,78]];if(t(r,o=>(s?6:15)*(1-.43*o),s?Ye:Mn,10,10),e(r.at(-1),s?[5,5,5]:[9,9,10],s?Ue:Mn),s)for(let o of qe)e([0,o*10,7],[9,10,12],Ye)}function Ua(n,t,e,i,s=[0,0,0]){let r=pe(...t),o=pe(...e),a=r.clone().lerp(o,.5).add(pe(...s));n.tube([t,a.toArray(),e],c=>i*(.75+.22*Jt(vn*c)+.88*za(2*c-1)**6),Ue,10,14);for(let c of[t,e])n.oval(c,[1.46*i,1.7*i,1.48*i],Ye,10,6)}function EM({loft:n,oval:t,tube:e}){n([[-65,1,1,25],[-57,58,40,19],[-38,81,58,1],[-12,91,67,-5],[9,95,70,-6],[46,92,72,-8],[75,79,66,-10],[96,56,51,-13],[104,1,1,-13]],Ue,26);for(let i of qe)t([72,31*i,-7],[11,18,20],4205354,14,10),t([53,48*i,-31],[17,13,10],Ye),e([[-4,55*i,-31],[7,52*i,-72],[41,42*i,-87],[68,20*i,-92],[72,0,-92]],9,Ue,9,12),e([[80,9*i,12],[78,32*i,17],[67,50*i,9]],5,Ye);t([82,0,-32],[7,9,13],5520178);for(let i=-4;i<=4;i++)for(let s of[-70,-59])t([78-.94*i*i,i*7,s],[6,4.1,6],Ye,7,5)}function AM({tube:n,oval:t}){let e=i=>-48-26*Jt(vn*(i-100)/450);n(Array.from({length:17},(i,s)=>[e(56+27*s),0,56+27*s]),9,Ye,8);for(let i=0;i<17;i++){let s=56+27*i,r=e(s),o=20-5*i/16;t([r,0,s],[o,1.12*o,11],Ue,10,6),t([r,0,s+12],[o*.85,o,3.7],8825510,9,4),n([[r+1,0,s],[r-20,0,s],[r-34,0,s-9]],6,Ue,6,4),n([[r-7,-28,s],[r-3,0,s],[r-7,28,s]],5,Ue,6,4)}n([[84,0,303],[87,0,364],[72,0,447]],i=>8+6*i,Ue,10,9);for(let i of qe)for(let s=0;s<12;s++){let r=460-s*18,o=Jt((s+1)*vn/15),a=75+74*o,c=[e(r),i*15,r],l=[81,i*10,446-s*18],h=[c,[-87,i*a*.53,r+5],[-44,i*a*.93,r-14],[4,i*a,r-34],[56,i*a*.68,r-51]];s<7?h.push(l):s<10?h.push([77,i*39,304-8*(s-7)]):h.pop(),n(h,6.1-.14*s,Ue,7,16)}}function CM({loft:n,tube:t,oval:e}){n([[-51,6,6,-53],[8,32,49,-52],[66,22,39,-48],[77,11,10,-43]],Ue,12);for(let i of qe)n([[-35,8,16,2,i*94],[2,44,35,0,i*92],[35,68,26,-12,105*i],[76,73,23,-18,117*i],[113,52,15,-29,121*i],[124,8,6,-29,121*i]],Ue,17),t([[-66,0,45],[-70,i*57,45],[-38,i*87,6],[-8,i*94,-62],[39,i*55,-55],[70,i*10,-30],[47,i*50,-8],[7,i*90,0]],12,Ye,9,22),e([0,92*i,0],[29,25,27],_o)}function RM(n){n.tube([[32,0,29],[72,0,59],[100,0,39]],18,Ue),n.oval([40,0,34],[36,29,28],Ye),n.oval([69,0,63],[26,27,23],Ue);for(let t=-2;t<=2;t++)n.oval([100,t*12,37],[19,8,17],Ue,9,6),n.tube([[105,t*12,40],[153,t*17,33],[204,t*19,22]],6.8,Ue),n.oval([204,t*19,22],[11,9,9],Ye),n.tube([[204,t*19,22],[231,t*19,17],[263-4*t*t,t*18,15]],6,Ue),n.oval([231,t*19,17],[8,7,7],Ye,8,5),n.oval([263-4*t*t,t*18,15],[8,7,7],Ye,8,5)}function Qn(n,t,e,i,s=[0,0,0]){let r=pe(...t),o=pe(...e),a=pe(...s),c=o.clone().sub(r).normalize(),l=yo(a.lengthSq()?a:Mm,c),h=pe().crossVectors(c,l);n.grid(12,14,(u,f)=>u<.07||u>.93?16767933:Jt(7*f+.77*u)>.15?14323838:16761505,(u,f)=>{let m=Jt(vn*u)**.71,g=i*(.09+.91*m);return r.clone().lerp(o,u).addScaledVector(a,m).addScaledVector(l,g*.74*xe(f)).addScaledVector(h,g*Jt(f)).toArray()})}function PM(n){for(let t of qe){for(let e=0;e<4;e++){let i=33+e*64;Qn(n,[64,35*t,i],[76,36*t,i+65],34,[10,0,0])}for(let e=0;e<3;e++)Qn(n,[39-e*24,88*t,22],[61-e*26,112*t,272-e*18],27,[18,8*t,0]),Qn(n,[-72,(24+20*e)*t,67],[-38,(61+42*e)*t,434],34,[-35,0,0]);for(let e=0;e<4;e++)Qn(n,[86,16*t,302+41*e],[44,t*149,416+5*e],36,[24,0,0]);Qn(n,[-39,t*64,110],[-8,t*134,282],32,[0,20*t,0]),Qn(n,[-43,t*17,518],[-35,t*165,451],28,[-29,0,4])}}function vm(n,t,e){let i=(s,r,o,a)=>Qn(n,s,r,o,a);if(t==="shoulder")for(let s of[-1,1])i([12*s,e*8,226],[7*s,-8*e,341],49,[6*s,e*26,0]);if(t==="upper"&&(i([12,-8,39],[9,8,270],35,[26,0,0]),i([-11,0,8],[-17,0,289],37,[-23,0,0]),i([2,e*13,17],[2,e*19,180],21,[10,e*11,0])),t==="fore")for(let s=0;s<6;s++){let r=Oa*s/6,o=xe(r),a=Jt(r);i([o*15,a*18,2],[o*21,a*25,263],17,[o*14,a*14,-10])}if(t==="thigh"){for(let s=0;s<6;s++){let r=Oa*s/6,o=xe(r),a=Jt(r);i([22*o,25*a,18],[29*o,e*10+32*a,408],38+6*o,[o*18,a*18,0])}i([43,-e*31,56],[35,54*e,399],16,[22,0,0])}if(t==="shin"){for(let s of qe)i([-33,0,69],[-16,s*18,402],28,[-27,s*8,0]),i([17,13*s,1],[9,s*20,373],18,[6,14*s,0]);n.tube([[-30,0,-45],[-30,0,30],[-40,0,102]],9,Ye)}}var vd={trunk:490,pelvis:1,neck:162,head:1,upper:321,fore:275,hand:1,thigh:433,shin:414,foot:280},IM={trunk:"core",pelvis:"hips",upper:"shoulder",fore:"elbow",hand:"wrist",thigh:"legs",shin:"legs",foot:"legs",neck:"shoulder"},kn=16777215;function LM(n){let t=new Se,e={},i=[],s=n==="player",r=n==="neural",o=n==="muscle"||r;function a(p,d,v,y="surface",_=IM[p],M=d){if(y==="nerve"&&!r)return;let S=p+d,E=e[S]??=new Se;E.parent||(E.name=S,t.add(E));let R=gM();v(R,d);let w=y==="nerve",b=w?new Re({vertexColors:!0,transparent:!0,opacity:.84,depthTest:!1,depthWrite:!1}):new He({vertexColors:!0,roughness:.7,side:Ie});w&&b.color.set(6682597),r?w?i.push([b,_,!0,M]):b.color.set(y==="tissue"?2249060:5011586):y==="tissue"&&i.push([b,_,!1,d]),n==="ligament"&&(b.transparent=!0,b.opacity=.36,b.depthWrite=!1);let C=new re(R.finish(),b);C.name=S+" "+y,C.userData.region={key:p,side:d,type:y},w&&(C.renderOrder=8),E.add(C)}if(a("head",0,s?xM:EM),r&&a("head",0,p=>{for(let d of qe){for(let v=0;v<5;v++){let y=77-v*7,_=d*(7+v*11),M=Array.from({length:15},(S,E)=>{let R=vn*E/14;return[-8+y*xe(R),_+3*Jt(6*R),17+(y-8)*Jt(R)+4*Jt(R*8)]});p.tube(M,2.2,kn,6,25)}p.tube([[0,0,0],[-11,d*6,9],[20,d*19,49],[23,d*8,84]],4,kn)}},"nerve","central"),a("trunk",0,s?_M:AM),a("pelvis",0,s?yM:CM),a("neck",0,p=>{if(s)p.loft([[-43,3,3],[-21,73,78],[19,57,62],[69,48,56],[111,51,57],[164,12,12]],Mn,22);else{p.tube([[0,0,0],[0,0,119]],8,Ue);for(let d=0;d<7;d++)p.oval([0,0,9+18*d],[15,17,8],Ue,10,6)}}),o){a("trunk",0,PM,"tissue"),a("pelvis",0,p=>{for(let d of qe)Qn(p,[-46,79*d,-61],[-36,72*d,108],69,[-48,d*23,0])},"tissue"),a("neck",0,p=>{for(let d of qe)Qn(p,[37,14*d,1],[-12,35*d,104],21,[10,12*d,0])},"tissue"),a("trunk",0,p=>{p.tube([[0,0,0],[-52,0,62],[-78,0,328],[-48,0,490]],4.9,kn)},"nerve","central");for(let p of qe)a("trunk",0,d=>{d.tube([[-52,0,467],[-38,p*77,457],[0,p*200,490]],4,kn)},"nerve","arm",p);a("trunk",0,p=>{for(let d of qe)for(let v of[129,190,251])p.tube([[-67,0,v],[-66,d*58,v-16],[-18,d*120,v-35]],2.7,kn)},"nerve","core"),a("pelvis",0,p=>{for(let d of qe)p.tube([[0,0,0],[-24,52*d,-3],[0,95*d,0]],4,kn)},"nerve","lower"),a("neck",0,p=>p.tube([[0,0,0],[-7,0,91],[0,0,162]],4.7,kn),"nerve","central")}for(let p of qe)if(a("hand",p,d=>TM(d,p,!s)),a("foot",p,s?wM:RM),s)a("upper",p,vM),a("fore",p,MM),a("thigh",p,bM),a("shin",p,SM);else if(a("scapula",p,d=>{d.oval([-62,-p*89,-57],[14,51,69],Ue,12,9,.22),d.tube([[-71,-p*103,-18],[-49,-p*52,-4],[-24,-p*18,3]],12,Ue),d.oval([0,0,0],[28,27,28],_o)}),a("upper",p,d=>{Ua(d,[0,0,10],[0,0,311],14,[-6,-4*p,0]),d.oval([0,0,0],[19,27,18],_o),d.oval([0,0,318],[26,26,26],Ye)}),a("fore",p,d=>{d.oval([0,11*p,263],[13,12,13],Ye),d.oval([0,0,0],[13,22,12],_o)}),a("thigh",p,d=>{Ua(d,[0,0,23],[0,p*32,397],19,[11,5*p,0]),Ua(d,[0,p*32,397],[0,0,430],16),d.oval([0,0,0],[32,38,26],_o),d.oval([35,0,0],[14,21,24],Ye)}),a("shin",p,d=>{Ua(d,[0,0,2],[0,-9*p,389],18,[6,-6*p,9]),Ua(d,[-5,p*23,0],[-5,p*23,369],8,[-4,6*p,0]),d.oval([0,0,0],[20,25,14],_o)}),o){a("upper",p,d=>vm(d,"shoulder",p),"tissue","shoulder");for(let d of["upper","fore","thigh","shin"]){a(d,p,_=>vm(_,d,p),"tissue",d==="upper"?"elbow":d==="fore"?"wrist":"legs");let v=vd[d];a(d,p,_=>{_.tube([[0,0,0],[-13,p*10,.36*v],[-16,p*7,.78*v],[0,0,v]],3.9,kn)},"nerve",d==="upper"?"arm":d==="fore"?"distalArm":"legs"),a(d,p,_=>{_.tube([[-9,5*p,.56*v],[0,p*21,.41*v],[10,p*32,.29*v]],1.75,kn),_.oval([0,0,0],[5,5,5],kn)},"nerve")}a("fore",p,d=>Qn(d,[8,p*9,-2],[2,p*15,201],14,[12,9*p,0]),"tissue","wrist"),a("hand",p,d=>{Qn(d,[2,0,10],[27,-42*p,57],16,[10,-5*p,0]),Qn(d,[3,9*p,7],[7,26*p,80],13,[9,6*p,0])},"tissue","wrist"),r&&(a("hand",p,d=>{d.tube([[0,0,0],[1,0,53]],3,kn);for(let v of[-27,-8,8,27])d.tube([[1,0,49],[1,v,89],[12,v*1.3,137]],1.7,kn)},"nerve","wrist"),a("foot",p,d=>d.tube([[75,0,75],[93,0,34],[181,0,23],[233,0,22]],2.6,kn),"nerve","legs"))}let c=s?null:ym(n);c&&t.add(c.mesh);function l(p){let d=p.geometry,v=d.attributes.position,y=d.attributes.normal;return p.frustumCulled=!1,{position:v,normal:y,base:v.array.slice(),normals:y.array.slice()}}let h=e.trunk0.children.map(l),u=s?qe.map(p=>l(e["fore"+p].children[0])):[];function f(p,d){if(!s)return;let{position:v,normal:y,base:_,normals:M}=u[p<0?0:1],S=p*d*vn/180;for(let E=0;E<_.length;E+=3){let R=_[E],w=_[E+1],b=_[E+2],C=Vn(0,vo(1,(b-42)/225)),I=S*(1-C*C*(3-2*C)),L=xe(I),O=Jt(I),T=M[E],N=M[E+1],V=M[E+2]+S*6*C*(1-C)*(R*N-w*T)/225,U=1/(yd(T*T+N*N+V*V)||1);v.setXYZ(E/3,R*L-w*O,R*O+w*L,b),y.setXYZ(E/3,(T*L-N*O)*U,(T*O+N*L)*U,V*U)}v.needsUpdate=y.needsUpdate=!0}function m(p){let d=p.spineTwist||0,v=p.spineBow||0;for(let{position:y,normal:_,base:M,normals:S}of h){for(let E=0;E<M.length;E+=3){let R=M[E+2],w=Vn(0,vo(1,R/490)),b=1-w,C=d*b*b,I=xe(C),L=Jt(C),O=-4*v*(1-2*w),T=1/yd(1+O*O),N=I*M[E]-L*M[E+1],V=L*M[E]+I*M[E+1],U=I*S[E]-L*S[E+1],X=L*S[E]+I*S[E+1],k=S[E+2];y.setXYZ(E/3,N*T-1960*v*w*b,V,R-N*O*T),_.setXYZ(E/3,(U+k*O)*T,X,(k-U*O)*T)}y.needsUpdate=_.needsUpdate=!0}}let g=lh(10370372),x=lh(16750637);return{root:t,frames:e,paths:c,bendTrunk:m,twistSleeve:f,tints:i,cold:g,hot:x,rest:lh(4770508),active:lh(16766305)}}function bm(){let n=new Se,t=new Map;return n.name="Athlete",n.applyPose=(e,i="player")=>{if(!t.has(i)){let U=LM(i);t.set(i,U),n.add(U.root)}for(let[U,X]of t)X.root.visible=U===i;let{frames:s,paths:r,bendTrunk:o,twistSleeve:a,tints:c,cold:l,hot:h,rest:u,active:f}=t.get(i),m=e.height/1800,g=pe(...e.hip),x=pe(...e.head),p=pe(...e.nose),d=pe(...e.neck),v=pe(...e.left.shoulder).sub(pe(...e.right.shoulder)),y=pe(...e.left.hip).sub(pe(...e.right.hip)),_=pe(...e.chest),M=_.clone().sub(g).normalize(),S=yo(e.chestLeft?pe(...e.chestLeft):v,M),E=pe().crossVectors(S,M).normalize();function R(U,X,k,J,tt,ot,et=m,Y=m,B=m){let H=s[U+X];return H.position.copy(k),H.quaternion.setFromRotationMatrix(new he().makeBasis(J,tt,ot)),H.scale.set(B,Y,et),H}function w(U,X,k,J,tt,ot=m){let et=J.clone().sub(k),Y=et.length();Y<.01?et.copy(Na):et.divideScalar(Y);let B=yo(tt,et),H=pe().crossVectors(et,B);return R(U,X,k,B,H,et,vd[U]===1?m:Y/vd[U],ot)}w("trunk",0,g,_,E,v.length()/400),o(e);let b=pe().lerpVectors(Na,M,.56).normalize(),C=yo(y,b);R("pelvis",0,g,pe().crossVectors(C,b),C,b,m,y.length()/190);let I=i==="player"?pe().lerpVectors(_,d,.19):_.clone().addScaledVector(E,-48*m);w("neck",0,I,x,E);let L=p.sub(x).normalize();L.lengthSq()<.9&&L.copy(E);let O=yo(S,L);R("head",0,x,L,O,pe().crossVectors(L,O));for(let U of qe){let X=U===1?"left":"right",k=e[X],[J,tt,ot,et,Y,B,H,j,nt]=["shoulder","elbow","wrist","hand","hip","knee","ankle","toe","heel"].map(yt=>pe(...k[yt])),K=j.clone().sub(nt),it=K.length();K.normalize();let Et=pe().crossVectors(Na,K).normalize();R("foot",U,nt,K,Et,pe().crossVectors(K,Et),m,m,it/280);let D=B.clone().sub(H).normalize().add(B.clone().sub(Y).normalize());D.length()<.15&&D.copy(K),w("thigh",U,B,Y,D),w("shin",U,H,B,D);let pt=J.clone().sub(tt).normalize().add(ot.clone().sub(tt).normalize());pt.length()<.08&&pt.copy(E),r&&R("scapula",U,J,E,S,M),w("upper",U,tt,J,pt),w("fore",U,ot,tt,pt);let lt=e.striking===X;a(U,lt&&e.forearmRotation||0);let xt=lt&&e.palm?.w?pe(...e.palm.w).negate():lt?E:Na;w("hand",U,ot,et,xt).visible=e.showHand!==!1}if(r){for(let U of Object.values(s))U.updateMatrix();r.update(s,e)}let T=e.command??{},N=e.striking==="left"?1:-1,V={...T,central:Vn(0,...Object.values(T)),lower:Vn(T.hips||0,T.legs||0),arm:Vn(T.shoulder||0,T.elbow||0,T.wrist||0),distalArm:Vn(T.elbow||0,T.wrist||0)};for(let[U,X,k,J]of c){let tt=J&&J!==N&&["arm","distalArm","shoulder","elbow","wrist"].includes(X),ot=k?V[X]:e.activation?.[X],et=tt?0:sn.clamp(ot??0,0,1);k?(U.opacity=.42+.56*et,U.color.copy(u).lerp(f,et)):U.color.copy(l).lerp(h,et)}return n},n}var{abs:or,sqrt:Md,min:Ti,max:on,floor:rr,exp:wm,cos:DM,sin:UM,PI:NM}=Math,Hn=(...n)=>new z(...n),ze=1.65,Mo=-197.4,bo=-64.4,Ts=-17.1,Gn=205,ka=98,uh=75,Es=Gn*ka,dh=(n,t,e)=>n+Gn*t+Es*e,Ke=n=>wm(-n*n),mi=n=>Ti(1,on(0,n)),So=(n,t,e)=>n+(t-n)*e;function FM(n,t,e){let i=on(0,e-or(n-t));return Ti(n,t)-i*i/(4*e)}var sr=[[-195,-7,40,20,92,2.1],[-150,-4,37,13,78,2.08],[-110,-2,33,8.2,64,2.05],[-80,-1,30,5.8,51,2.12],[-60,-1,29.5,4.6,41,2.26],[-49,-1,30.5,3,36,2.37],[-37,0,32,1,32,2.5],[-21,1,35,.35,30,2.87],[-3,1.8,38,0,28.6,3.1],[17,.5,40.8,-.15,27.9,3.35],[29,.4,40,-.1,26.8,3],[37,1.7,37,.7,24,2.65],[43,3,33,2,21,2.5],[49,4,23,5,17,2.25],[52,5,13,7,13,2]];function Tm(n){let t=0;for(;t<sr.length-2&&n>sr[t+1][0];)t++;let e=sr[t],i=sr[t+1],s=sr[on(0,t-1)],r=sr[Ti(sr.length-1,t+2)],o=i[0]-e[0],a=mi((n-e[0])/o),c=a*a*(3-2*a);return e.map((l,h)=>So(l,i[h],c)+o*a*(1-a)*((1-a)*(i[h]-s[h])/(i[0]-s[0])-a*(r[h]-e[h])/(r[0]-e[0])))}function OM(n){let t=new Float32Array(Gn*ka*uh).fill(100);for(let i=1;i<Gn-1;i++){let s=Mo+ze*i;if(s<-185||s>57)continue;let[,r,o,a,c,l]=Tm(s);for(let h=1;h<ka-1;h++){let u=bo+ze*h,f=(u-r)/o;if(or(f)>1.32)continue;let m=c;for(let[v,y]of Object.entries(Si)){if(v==="thumb")continue;let[_,M]=y[0];m+=1.25*Ke((u-M*(.73+s/125))/3.9)*Ke((s+1)/43)+3.2*Ke((s-_)/8)*Ke((u-M)/7.5)}let g=a+.13*Ke((s+11)/18)*Ke((u+3)/12)-.54*Ke((s+11)/23)*Ke((u+24)/10),x=(m-g)/2,p=(m+g)/2,d=or(f)**l;for(let v=on(1,rr((g-Ts-12)/ze));v<Ti(uh-1,(m-Ts+12)/ze);v++){let y=Ts+v*ze,_=x*((d+or((y-p)/x)**l)**(1/l)-1),M=n?-72:-183,S=n?on(0,(-s-59)/4)**2:on(0,(-s-132)/11);t[dh(i,h,v)]=on(_+S,M-s,s-51)}}}function e(i,s){let r=new Map;for(let o=1;o<i.length;o++){let[a,c,l,h]=i[o-1],[u,f,m,g]=i[o],x=u-a,p=f-c,d=m-l,v=1/(x*x+p*p+d*d),y=on(h,g)+s;for(let _=on(1,rr((Ti(l,m)-Ts-y)/ze));_<Ti(uh-1,(on(l,m)-Ts+y)/ze);_++){let M=Ts+_*ze-l;for(let S=on(1,rr((Ti(c,f)-bo-y)/ze));S<Ti(ka-1,(on(c,f)-bo+y)/ze);S++){let E=bo+S*ze-c;for(let R=on(1,rr((Ti(a,u)-Mo-y)/ze));R<Ti(Gn-1,(on(a,u)-Mo+y)/ze);R++){let w=Mo+R*ze-a,b=mi((w*x+E*p+M*d)*v),C=Md((w-b*x)**2+(E-b*p)**2+(M-b*d)**2)-So(h,g,b),I=dh(R,S,_);C<s&&C<(r.get(I)??100)&&r.set(I,C)}}}}for(let[o,a]of r)t[o]=FM(t[o],a,s)}e([[-36,18,14.8,12.5],[-23,23,13.6,13.3],[-8,26,12,13],[4,29,11.25,11.6],[15,28,11.8,10.7]],3.1),e([[-27,-18,13.7,12],[-9,-26,12.1,12.1],[8,-28,11.65,11.6],[15,-27,11.6,11]],3.25),e([[-10,33,14,11],[4,44,14,8.5],[20,36,14,7]],8);for(let i of Object.values(Si))e(i,3.55);return t}function BM(n){let t=new Int32Array(n.length),e=[],i=[],s=[1,Gn,Es],r=[0,1,Gn,Gn+1,Es,Es+1,Es+Gn,Es+Gn+1];for(let a=0;a<uh-1;a++)for(let c=0;c<ka-1;c++)for(let l=0;l<Gn-1;l++){let h=dh(l,c,a),u=n[h]<0,f=!1;for(let v=1;v<8;v++)if(n[h+r[v]]<0!==u){f=!0;break}if(!f)continue;let m=0,g=0,x=0,p=0;for(let v=0;v<7;v++){let y=h+r[v],_=n[y];for(let M=0;M<3;M++){if(v&1<<M)continue;let S=n[y+s[M]];if(_<0==S<0)continue;let E=_/(_-S);m+=(v&1)+(M===0?E:0),g+=(v>>1&1)+(M===1?E:0),x+=(v>>2&1)+(M===2?E:0),p++}}let d=t[h]=e.length/3;e.push(Mo+ze*(l+m/p),bo+ze*(c+g/p),Ts+ze*(a+x/p));for(let v=0;v<3;v++){if(n[h+s[v]]<0===u)continue;let y=s[(v+1)%3],_=s[(v+2)%3],M=t[h-y],S=t[h-y-_],E=t[h-_];u?i.push(d,M,S,d,S,E):i.push(d,E,S,d,S,M)}}let o=new Qt;return o.setAttribute("position",new zt(e,3)),o.setIndex(i),o.computeVertexNormals(),o}function zM(n){let t=[],e=n.attributes.position,i=n.attributes.normal,s=new Ut(12154192),r=new Ut(13597532),o=new Ut(14982518),a=s.clone(),c=Object.values(Si).map(l=>[0,4,6,8].map(h=>l[h]));for(let l=0;l<e.count;l++){let h=e.getX(l),u=e.getY(l),f=e.getZ(l),m=i.getZ(l),g=mi(-m+.15)*mi((h+84)/56),x=0,p=0;if(h>-40){for(let d of c)for(let v=0;v<d.length;v++){let[y,_,M,S]=d[v],E=h-y,R=u-_,w=f-M;if(or(E)>21||or(R)>17)continue;let b=Md(E*E+R*R+w*w);if(x=on(x,Ke(b/(1.55*S))),v>0&&v<3){let[C,I,L]=d[v-1],O=y-C,T=_-I,N=M-L,V=(E*O+R*T+w*N)/Md(O*O+T*T+N*N);p+=.13*Ke((b-S)/2.8)*(Ke(V/1.1)+.6*Ke((V+2.8)/1.2))}}p+=.08*g*(Ke((h-19+u*.15-.005*u*u)/1.4)*Ke((u+12)/26)+Ke((u-11-.46*h-.012*h*h)/1.45)*Ke((h+6)/25))}h<-40&&(p+=.06*g*(Ke((h+54+.015*u*u)/1.4)+Ke((h+59+.015*u*u)/1.5))),a.copy(s).lerp(r,x*.75).lerp(o,g*.8).multiplyScalar(1-p),t.push(a.r,a.g,a.b)}n.setAttribute("color",new zt(t,3))}function kM(n,t,e){let i=Hn(...t.at(-1).slice(0,3)),s=t.at(-1)[3],r=i.clone().sub(Hn(...t.at(-3).slice(0,3))).normalize(),o=n==="thumb"?Hn(-.52,.88,.44):Hn(0,0,1),a=Hn().crossVectors(o,r).normalize(),c=Hn().crossVectors(r,a),l=[],h=[],u=[],f=18,m=new Ut(14850948),g=new Ut(16307124),x=m.clone();function p(v){let y=(v.x-Mo)/ze,_=(v.y-bo)/ze,M=(v.z-Ts)/ze,S=rr(y),E=rr(_),R=rr(M),w=dh(S,E,R),b=C=>So(e[w+C],e[w+C+1],y-S);return So(So(b(0),b(Gn),_-E),So(b(Es),b(Es+Gn),_-E),M-R)}for(let v=0;v<=f;v++)for(let y=0;y<=f;y++){let _=2*v/f-1,M=2*y/f-1,S=_*(1-.21*M**4),E=M*(1-.15*_**4),R=i.clone().addScaledVector(r,s*(.8*S-.33)).addScaledVector(a,s*.615*E),w=0,b=2*s;for(let I=0;I<10;I++){let L=(w+b)/2;p(R.clone().addScaledVector(c,L))<0?w=L:b=L}R.addScaledVector(c,w+.12+.16*(1-E*E)),l.push(...R.toArray()),x.copy(m).lerp(g,mi(10*(_-.78))+.31*mi(9*(-S-.78))),u.push(x.r,x.g,x.b);let C=v*(f+1)+y;v*y&&h.push(C-f-2,C-1,C,C-f-2,C,C-f-1)}let d=new Qt;return d.setAttribute("position",new zt(l,3)),d.setAttribute("color",new zt(u,3)),d.setIndex(h),d.computeVertexNormals(),d}function VM(){let n=[],t=[],e=[],s=new Ut(2310996),r=new Ut(4426123),o=s.clone(),a=[[-194,1],[-192,2.5],[-190,2.4],[-184,2.4],[-164,2.35],[-144,2.3],[-124,2.3],[-123,2.6],[-120,2.6],[-119,2.2],[-113,2.25],[-111,2.5],[-110,2],[-110,0],[-111,-4]];for(let l=0;l<a.length;l++){let[h,u]=a[l],[,f,m,g,x,p]=Tm(h);for(let d=0;d<96;d++){let v=2*NM*d/96,y=u+.19*(d%2),_=E=>Math.sign(E)*or(E)**(2/p);n.push(h,f+(m+y)*_(DM(v)),(x+g)/2+((x-g)/2+y)*_(UM(v))),o.copy(h===-123||h===-120?r:s).multiplyScalar(1+.045*(d%2)),e.push(o.r,o.g,o.b);let M=l*96+d,S=l*96+(d+1)%96;l&&t.push(M-96,S-96,M,M,S-96,S)}}for(let l=1;l<95;l++)t.push(0,l+1,l);let c=new Qt;return c.setAttribute("position",new zt(n,3)),c.setAttribute("color",new zt(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function HM(n){let t=n.attributes.position,e=[],i=new Array(4),s=new Array(4),r={};for(let[o,a]of Object.entries(Si)){let c=a[0][1];r[o]=[{id:fh("palm",c>11?2:c<-11?0:1)},...[0,4,6].map(l=>{let[h,u,f,m]=a[l],g=a[l+1],x=a[on(0,l-1)],p=g[0]-x[0],d=g[1]-x[1],v=g[2]-x[2],y=.5/(m*Math.hypot(p,d,v));return{a:h,b:u,c:f,kx:p*y,ky:d*y,kz:v*y,id:fh(o,l)}})]}for(let o=0;o<t.count;o++){let x=function(p,d){if(!(d<=0)){for(let v=2;v<g.length;v+=2)if(g[v]===p){g[v+1]+=d;return}g.push(p,d)}},a=t.getX(o),c=t.getY(o),l=t.getZ(o);if(a<-52)continue;s.fill(1/0);for(let p=0;p<zn.length;p++){let d=zn[p],v=(a-d.x)**2+(c-d.y)**2+(l-d.z)**2-d.r*d.r;if(v>=s[3])continue;let y=3;for(;y&&v<s[y-1];y--)s[y]=s[y-1],i[y]=i[y-1];s[y]=v,i[y]=p}let h=mi((a+52)/24),u=mi((84-on(a,c))/28),f=s[0],m=0;for(let p=0;p<4;p++){let d=zn[i[p]].part===zn[i[0]].part;m+=s[p]=wm((f-s[p])/(56+80*u))*(d?1:u)}let g=[3*o,1-h];for(let p=0;p<4;p++)if(s[p]){let d=i[p],v=r[zn[d].part],y=h*s[p]/m;if(!v){x(d,y);continue}for(let _=1;_<v.length&&y>0;_++){let{a:M,b:S,c:E,kx:R,ky:w,kz:b}=v[_],C=mi(.5+(a-M)*R+(c-S)*w+(l-E)*b),I=y*C*C*(3-2*C);x(v[_-1].id,y-I),y=I}x(v[3].id,y)}e.push(g)}return e}function GM(n,t,e,i){let s=n.attributes.position,r=s.array,o=t.attributes.position.array;if(!i)r.set(o);else for(let a of e){let c=a[0],l=o[c],h=o[c+1],u=o[c+2],f=a[1]*l,m=a[1]*h,g=a[1]*u;for(let x=2;x<a.length;x+=2){let p=i[a[x]].m,d=a[x+1];f+=d*(p[0]*l+p[1]*h+p[2]*u+p[9]),m+=d*(p[3]*l+p[4]*h+p[5]*u+p[10]),g+=d*(p[6]*l+p[7]*h+p[8]*u+p[11])}r[c]=f,r[c+1]=m,r[c+2]=g}s.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}var fh=(n,t)=>zn.findIndex(e=>e.part===n&&e.station===t),WM=[-59,0,23];function XM(){let n=new Se,t={},e=[],i=[];n.name="Hand anatomy";function s(b,C=-1){let I={rest:Hn(...b),point:Hn(...b),index:C};return e.push(I),I}let r=(b,C,I,L,O,T=O,N=0)=>{(t[b]??=[]).push({label:C,a:I,b:L,width:O,depth:T,extra:N})},o=(b,C,I,L)=>r(b,C,I,I,L,L,L);function a(b,C,I,L){for(let O=1;O<I.length;O++)r(b,C,I[O-1],I[O],L,L,L*.9)}let c={};for(let[b,C,I,L,O]of[["Scaphoid",-49,14,20,8],["Lunate",-51,0,19,7],["Triquetrum",-50,-13,18,6],["Pisiform",-48,-17,10,4],["Trapezium",-35,21,16,7],["Trapezoid",-34,10,16,5.7],["Capitate",-34,-1,18,8.3],["Hamate",-35,-15,16,7.5]]){let T=s([C,I,L]);c[b]=T,o("bone",b,T,O)}let l=s(WM);for(let[b,C,I]of[["Radiocarpal",l,c.Scaphoid],["Ulnocarpal",l,c.Triquetrum],["Scapholunate",c.Scaphoid,c.Lunate],["Lunotriquetral",c.Lunate,c.Triquetrum],["Transverse carpal",s([-42,20,9]),s([-43,-18,9])]])r("ligament",b,C,I,2.5,1,2);let h=s([-31,5,10]),u=s([-32,-19,9]);a("nerve","Median nerve",[s([-62,6,16]),s([-42,5,12]),h],1.55),a("nerve","Ulnar nerve",[s([-61,-18,14]),s([-44,-21,9]),u],1.38),a("nerve","Recurrent thenar branch",[h,s([-22,17,8]),s([-26,25,12])],1.2),a("nerve","Deep ulnar branch",[u,s([-23,-12,14]),s([-15,5,18]),s([-3,18,13])],1.24);let f={};for(let[b,C]of Object.entries(Si)){let I=b==="thumb",L=[0,4,6,8].map(K=>fh(b,K)),[O,T]=C[0],N=C[8],V=Math.hypot(N[0]-O,N[1]-T),U=(N[0]-O)/V,X=(N[1]-T)/V,k=(K,it,Et,D,pt=L[K])=>{let lt=C[[0,4,6,8][K]];return s([lt[0]+it*U-Et*X,lt[1]+it*X+Et*U,lt[2]+D],pt)},J=L.map((K,it)=>k(it,it===3?1.8:0,0,0));f[b]=J;let tt=s([-26,T*.6,16]),ot=I?["Metacarpal","Proximal phalanx","Distal phalanx"]:["Proximal phalanx","Middle phalanx","Distal phalanx"],et=I?["CMC","MCP","IP"]:["MCP","PIP","DIP"],Y=C[0][3]/11;I||(r("bone",b+" metacarpal",tt,J[0],4.4*Y,5*Y,2.5),o("joint",b+" CMC",tt,5*Y));let B=[s([-44,I?12:T*.27,12])],H=[s([-47,T*.7,28])],j=[b==="little"?u:h],nt=[T<0?u:h];I||(j.push(s([0,(T+7)*.8,6])),nt.push(s([0,(T-7)*.8,6])));for(let K=0;K<3;K++){let it=[5.8,4.9,4][K]*Y,Et=K?L[K-1]:fh("palm",T>11?2:T<-11?0:1),D=b+" "+et[K];if(r("bone",b+" "+ot[K],J[K],J[K+1],it*.68,it*.75,2),o("joint",D,J[K],it),I&&K===0)r("ligament","Thumb CMC dorsoradial",s([-32,25,21]),k(0,5,4,4),1.7,1.3,1.3),r("ligament","Thumb CMC anterior oblique",s([-34,21,10]),k(0,6,-3,-5),1.7,1.3,1.3);else for(let pt of[-1,1]){let lt=it*pt*.96;r("ligament",D+(pt>0?" radial":" ulnar")+" collateral",k(K,-5,lt,1.4,Et),k(K,5,lt,-1.8),1.18,1.36,1.5)}(!I||K>0)&&r("plate",D+" volar plate",k(K,-4,0,-it,Et),k(K,5,0,-it),it*.69,1.2,1.5),B.push(k(K,0,0,-it-1.4)),H.push(k(K,0,0,it+1.2)),j.push(k(K,0,it*.95,-2.4)),nt.push(k(K,0,-it*.95,-2.4))}if(o("joint",b+" distal tuft",J[3],2.8*Y),B.push(k(3,-6,0,-3.4)),H.push(k(3,-6,0,3.4)),j.push(k(3,-1,2,-2.4)),nt.push(k(3,-1,-2,-2.4)),a("tendon",I?"Flexor pollicis longus":b+" deep flexor",B,1.55),a("tendon",I?"Extensor pollicis longus":b+" extensor",H,1.03),a("sensory",b+" radial digital branch",j,.86),a("sensory",b+" ulnar digital branch",nt,.86),!I){for(let K of[-1,1])a("tendon",b+" superficial flexor",[B[0],k(0,8,K*2.5,-6),k(1,-3,K*3,-5,L[0]),k(1,7,K*3,-3)],.94);r("muscle",b+" lumbrical",s([-14,T*.6+3,8]),k(0,8,6,-3),2.55,3.1)}}let{thumb:m,index:g,middle:x,ring:p,little:d}=f;r("muscle","Thenar mound",s([-38,18,11]),m[1],8,6),r("muscle","Adductor pollicis",s([8,5,11]),m[1],5.9,4),r("muscle","Hypothenar mound",c.Pisiform,d[0],7.1,5);for(let[b,C]of[[m,g],[g,x],[x,p],[p,d]]){let I=b[0].rest.clone().lerp(C[0].rest,.5);r("muscle","Dorsal interosseous",s([-23,I.y*.53,16]),s([24,I.y,14],C[0].index),5,4.3)}let v=new ui(1,10,7),y=new Ut(11028806),_=new Ut(16753757);for(let[b,C]of Object.entries({bone:16048057,joint:16773074,ligament:5953223,plate:4234393,tendon:16045485,muscle:13066576,nerve:6682597,sensory:9030127})){let I=t[b],L=b==="nerve"||b==="sensory",O=L?new Re({color:C,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}):new He({color:C,roughness:.64}),T=new ca(v,O,I.length);T.name="Hand "+(b==="muscle"?"muscles":b),T.userData.landmarks=I.map(N=>N.label),T.frustumCulled=!1,L&&(T.renderOrder=9),n.add(T),i.push({k:b,color:C,mesh:T,list:I})}let M=new Ve,S=Hn(0,0,1),E=Hn(),R=new Ut(16766305),w;return n.update=(b,C,I,L)=>{let O=w!==b;if(w=b,O)for(let{point:T,rest:N,index:V}of e){let U=b?.[V]?.m;U?T.set(U[0]*N.x+U[1]*N.y+U[2]*N.z+U[9],U[3]*N.x+U[4]*N.y+U[5]*N.z+U[10],U[6]*N.x+U[7]*N.y+U[8]*N.z+U[11]):T.copy(N)}for(let{k:T,color:N,mesh:V,list:U}of i){let X=C==="neural",k=C==="muscle",J=C==="ligament",tt=T==="ligament"||T==="plate",ot=T==="muscle"||T==="tendon";V.visible=T==="nerve"||T==="sensory"?X:tt?J:ot?k||X:!0;let et=V.material.color;if(T==="nerve"?et.set(4770508).lerp(R,mi(L)):X&&T!=="sensory"?et.set(3695735):J&&!tt?et.set(7177613):T==="muscle"?et.copy(y).lerp(_,mi(I)):et.set(N),!!O){for(let Y=0;Y<U.length;Y++){let{a:B,b:H,width:j,depth:nt,extra:K}=U[Y];M.position.lerpVectors(B.point,H.point,.5),E.subVectors(H.point,B.point);let it=E.length();it>1e-5?M.quaternion.setFromUnitVectors(S,E.divideScalar(it)):M.quaternion.identity(),M.scale.set(j,nt,it/2+K),M.updateMatrix(),V.setMatrixAt(Y,M.matrix)}V.instanceMatrix.needsUpdate=!0}}},n}var Sm=new Map;function qM(n,t){if(n===t)return!0;if(!n||!t||n.length!==t.length)return!1;for(let e=0;e<n.length;e++){let i=n[e].m,s=t[e].m;if(i!==s){for(let r=0;r<i.length;r++)if(i[r]!==s[r])return!1}}return!0}function ph({wristOnly:n=!1}={}){let t=Sm.get(n);if(!t){let h=function(m,g,x){let p=new re(g,new He({vertexColors:!0,roughness:x}));p.name=m,p.castShadow=p.receiveShadow=!0,l.add(p)},l=new Se;l.name="Striking hand";let u=OM(n),f=BM(u);zM(f),h("Skin",f,.67);for(let[m,g]of Object.entries(Si))h(m+" nail",kM(m,g,u),.4);n||h("Cuff",VM(),.9),t={root:l},Sm.set(n,t)}let e=new Se,i=t.root.clone(),s=i.getObjectByName("Skin");e.name="Articulated hand",e.add(i);let r=s.geometry;s.geometry=r.clone();let o=Object.keys(Si).map(l=>[e.getObjectByName(l+" nail"),zn.findIndex(h=>h.part===l&&h.station===8)]),a=null,c;return e.applyPose=(l,h="player",u=0,f=0)=>{let{center:m,u:g,v:x,w:p,sign:d=1,bones:v=null}=l;if(e.scale.y=d,e.quaternion.setFromRotationMatrix(new he().makeBasis(Hn(...g),Hn(...x).multiplyScalar(d),Hn(...p))),e.position.set(...m).multiplyScalar(1e3),i.visible=h==="player",!i.visible){c||(c=XM(),e.add(c)),c.visible=!0,c.update(v,h,u,f);return}if(c&&(c.visible=!1),!qM(a,v)){a=v,t.weights??=HM(r),GM(s.geometry,r,t.weights,v);for(let[y,_]of o){if(y.matrixAutoUpdate=!1,!v)y.matrix.identity();else{let M=v[_].m;y.matrix.set(M[0],M[1],M[2],M[9],M[3],M[4],M[5],M[10],M[6],M[7],M[8],M[11],0,0,0,1)}y.matrixWorldNeedsUpdate=!0}}},e}var Wn={P:{name:"Premier Spike Big Ball",diameter:108,inches:"4.25",pitch:2.5,pipRadius:1,relief:.28,link:"https://www.premierspike.com/products/ps-big-balls"},T:{name:"Spikeball Atlas",diameter:105.156,inches:"4.14",pitch:2.5,pipRadius:.8,relief:.22,link:"https://www.spikeball.com/products/atlas-ball-2-pack"}},ar=n=>n.ballId==="P"||n.ballId==="T"?n.ballId:n.host,ji=n=>n.diameter??Wn[ar(n)].diameter;function mh(n,t=Wn[n].diameter){let{PI:e,round:i,sin:s,sqrt:r,max:o}=Math,a=2*e,{pitch:c}=Wn[n],l=t/2,h=2*i(e*l/(r(3)*c));return Array.from({length:h+1},(u,f)=>{let m=e*f/h,g=i(a*l*s(m)/c);return f===h/2&&(g=4*i(g/4)),{i:f,a:m,n:o(1,g),odd:f-h/2&1}})}var Va=457.2/16,Ha=1.25;var hr=Math.PI,_h=hr*2,{sin:To,cos:gh,round:Em,max:Ga,min:lr}=Math,cr=new Map,YM=n=>n?"#ffe014":"#f8fafc";function xh(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function Am(n,t){let e=n==="T",i=xh(1024,1024),s=t?"#bcecff":YM(e),r=t?"#256296":e?"#111114":"#0970e4";i.fillStyle=s,i.fillRect(0,0,1024,1024),i.translate(512,512),i.scale(5.12,5.12);let o=(a,c)=>{i.fillStyle=c,i.fill(new Path2D(a))};if(e)o("M-4 -92 C-44 -92 -76 -63 -75 -13 C-74 9 -44 69 -82 44 C-61 85 -14 92 21 66 C48 46 77 -1 77 46 C101 7 82 -37 48 -55 C27 -67 -49 -59 -4 -92Z",r),o("M-56 -34 L-9 -43 C17 -47 40 -28 43 -2 L35 0 L43 6 C40 28 20 44 -2 44 C-26 44 -43 26 -44 3 L-36 3 L-44 -4 L-41 -17 Z",s),o("M-30 -26 L-5 -30 Q16 -32 28 -15 L-1 -12 L29 9 Q18 31 -3 32 Q-20 32 -29 17 L0 16 L-31 -6 L-25 -18 L-32 -25Z",r);else{i.strokeStyle=r,i.lineWidth=4.6;for(let a=0;a<12;a++)i.beginPath(),i.arc(0,0,72.8,a*hr/6+.054,(a+1)*hr/6-.054),i.stroke();o("M0 -32 C10 -32 18 -48 33 -48 Q48 -48 48 -33 C48 -19 32 -10 32 0 C32 10 48 18 48 33 Q48 48 33 48 C19 48 9 32 0 32 C-9 32 -19 48 -33 48 Q-48 48 -48 33 C-48 19 -32 10 -32 0 C-32 -10 -48 -19 -48 -33 Q-48 -48 -33 -48 C-18 -48 -10 -32 0 -32 Z",r),i.transform(1,0,-.176,1,0,0),o("M-21 -25 H6 Q14 -25 14 -17 Q14 -9 6 -9 H-14 V0 H-21 V-14 H5 Q8 -14 8 -17 Q8 -20 5 -20 H-17 Q-20 -20 -21 -25Z",s),o("M25 -3 Q23 2 18 2 H3 Q0 2 0 5 Q0 8 3 8 H17 Q23 8 23 13 H2 Q-6 13 -6 5 Q-6 -3 2 -3Z M-7 18 H25 Q23 24 17 24 H-7Z",s)}return i.getImageData(0,0,1024,1024).data}function bd(n,t=!1){let e=new Gs(n);return t&&(e.colorSpace=_n),e.wrapS=Vr,e.anisotropy=4,e}function ZM(n,t){let s=mh(n,t),r=s.length-1,{pipRadius:o,relief:a}=Wn[n],c=t/2,l=Am(n,!1),h=Am(n,!0),u=[xh(2048,1024),xh(2048,1024),xh(2048,1024)],f=u.map(v=>v.createImageData(2048,1024)),[m,g,x]=f.map(v=>v.data),d=Array.from({length:2048},(v,y)=>_h*((y+.5)/2048-.5)).map(To);for(let v=0;v<1024;v++){let y=(v+.5)/1024,_=hr*y,M=To(_),S=gh(_),E=s[Em(y*r)],R=c*M*_h/E.n,w=c*(E.a-_),b=1024*lr(1023,Ga(0,Math.floor((1-S)*512)));for(let C=0;C<2048;C++){let I=(C+.5)/2048-.5,L=I*E.n-E.odd/2,O=(L-Em(L))*R,T=(O*O+w*w)/(o*o),N=T<1?3*a*Math.sqrt(1-T)/(o*o):0,V=O*N,U=w*N,X=127.5/Math.sqrt(1+V*V+U*U),k=(C+v*2048)*4;x[k]=128+V*X,x[k+1]=128+U*X,x[k+2]=128+X,x[k+3]=255;let J=Math.abs(I)>.25?0:4*(b+lr(1023,Ga(0,Math.floor((1+d[C]*M)*512))));for(let tt=0;tt<3;tt++)m[k+tt]=l[J+tt],g[k+tt]=h[J+tt];m[k+3]=g[k+3]=255}}return u.forEach((v,y)=>v.putImageData(f[y],0,0)),{ink:bd(u[0].canvas,!0),ghost:bd(u[1].canvas,!0),normal:bd(u[2].canvas)}}var wo=(...n)=>new z(...n),jM=new ui(1,120,64).rotateX(hr/2).rotateZ(-hr/2);function KM(n){let{diameter:t,pipRadius:e,relief:i}=Wn[n],s=t/2,r=mh(n),o=[],a=[],c=[];for(let _ of r){_.start=o.length;for(let M=0;M<_.n;M++){let S=_h*(M+_.odd*.5)/_.n;o.push(wo(To(_.a)*To(S),-To(_.a)*gh(S),gh(_.a))),a.push([])}}for(let _=1;_<r.length;_++){let M=r[_-1],S=r[_],E=0,R=0;for(;E<M.n||R<S.n;){let w=M.start+E%M.n,b=S.start+R%S.n,C=(E+.5+M.odd*.5)/M.n,I=(R+.5+S.odd*.5)/S.n,L=E<M.n&&(R===S.n||C<I)?M.start+ ++E%M.n:S.start+ ++R%S.n;L!==w&&L!==b&&c.push([w,b,L])}}let l=[],h=[],u=[],f=[],m=new Map,g=(_,M,S=_)=>(l.push(_.x*M,_.y*M,_.z*M),h.push(S.x,S.y,S.z),u.push(.5+Math.atan2(_.x,-_.y)/_h,.5+Math.asin(lr(1,Ga(-1,_.z)))/hr),l.length/3-1);function x(_,M,S){let E=lr(u[_*2],u[M*2],u[S*2]);if(Ga(u[_*2],u[M*2],u[S*2])-E<.5){f.push(_,M,S);return}for(let w of[_,M,S]){if(u[w*2]>.5){f.push(w);continue}m.has(w)||(m.set(w,l.length/3),l.push(l[w*3],l[w*3+1],l[w*3+2]),h.push(h[w*3],h[w*3+1],h[w*3+2]),u.push(u[w*2]+1,u[w*2+1])),f.push(m.get(w))}}let p=1-i/s,d=new Set;function v(_){let M=_.reduce((E,R)=>E.add(o[R]),wo()).normalize(),S={dir:M,id:g(M,p)};for(let E of _)a[E].push(S)}for(let _ of c){v(_);for(let M=0;M<3;M++){let S=_[M],E=_[(M+1)%3],R=lr(S,E)*o.length+Ga(S,E);d.has(R)||(v([S,E]),d.add(R))}}for(let _=0;_<o.length;_++){let M=o[_],S=g(M,1),E=a[_],R=wo().crossVectors(Math.abs(M.z)>.98?wo(0,1,0):wo(0,0,1),M).normalize(),w=wo().crossVectors(M,R),b=({dir:I})=>Math.atan2(w.dot(I),R.dot(I));E.sort((I,L)=>b(I)-b(L));let C=E.map(({dir:I,id:L})=>{let O=I.dot(M),T=I.clone().addScaledVector(M,-O).normalize(),N=lr(e,s*Math.acos(lr(O,1))*.985),V=[S];for(let U of[.44,.78,1]){let X=N*U/s,k=(1-U*U)**1.5,J=M.clone().multiplyScalar(gh(X)).addScaledVector(T,To(X)),tt=3*i*U*Math.sqrt(1-U*U)/N,ot=J.clone().addScaledVector(T,tt).normalize();V.push(g(J,p+k*i/s,ot))}return V.push(L),V});for(let I=0;I<C.length;I++){let L=C[I],O=C[(I+1)%C.length];x(S,L[1],O[1]);for(let T=1;T<L.length-1;T++)x(L[T],L[T+1],O[T+1]),x(L[T],O[T+1],O[T])}}let y=new Qt;return y.setAttribute("position",new zt(l,3)),y.setAttribute("normal",new zt(h,3)),y.setAttribute("uv",new zt(u,2)),y.setIndex(f),y.userData.pips=o.length,y}function Cm(n,t=!1,e=!1,i=!1,s=Wn[n].diameter){let r=n+s;if(!cr.has(r)){if(cr.size>=4){let l=cr.keys().next().value,h=cr.get(l);for(let u of[h.ink,h.ghost,h.normal])u.dispose();cr.delete(l)}cr.set(r,ZM(n,s))}let o=cr.get(r);e&&!o.skin&&(o.skin=KM(n));let a=new He({map:t?o.ghost:o.ink,normalMap:e||i?null:o.normal,roughness:.54,transparent:t,opacity:t?.63:1,depthWrite:!t}),c=new re(e?o.skin:jM,a);return c.name=Wn[n].name,c.renderOrder=t?6:1,c}var Rm={reference:{name:"Reference braid",stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},nylon:{name:"Nylon braid",stretch:16,dashpot:.035,damping:36,friction:.12,contactK:1200,massRatio:1},polyester:{name:"Firm polyester braid",stretch:24,dashpot:.03,damping:30,friction:.11,contactK:1450,massRatio:1.2},elastic:{name:"Elastic core",stretch:10,dashpot:.045,damping:48,friction:.16,contactK:870,massRatio:.95}},JM={netRadius:[425,457.2],netCount:[23,39],cordDiameter:[1.5,3.5]};function Sd(n,t,e){let i=n[t]??e,[s,r]=JM[t];if(!Number.isFinite(i)||i<s||i>r)throw RangeError(t+" must be between "+s+" and "+r);return i}function $M(n={}){let t=n.netMaterial??"reference";if(!Object.hasOwn(Rm,t))throw RangeError("Unknown net material");let e=Rm[t],i=Sd(n,"netRadius",457.2),s=Sd(n,"netCount",31),r=Sd(n,"cordDiameter",2*Ha);if(!Number.isInteger(s)||s%2!==1)throw RangeError("Choose an odd cord count");let o=(s-1)/2,a=i/(o+1),c=r/(2*Ha),l=c*c,h=a/Va;return{material:t,name:e.name,count:s,half:o,radius:i*.001,pitch:a*.001,cordRadius:r*5e-4,tension:n.tension??2.3,stretch:e.stretch*l,nodeMass:105e-6*e.massRatio*l*h,dashpot:e.dashpot*l/h,damping:e.damping,friction:e.friction,contactK:e.contactK*c,contactWidth:.0057+(r-2*Ha)*5e-4,bridge:(457.2-i)*.001}}function Wa(n={}){let t=$M(n),{half:e,pitch:i}=t,s=[],r=new Map,o=[],a=[],c=(l,h,u)=>{let f=l+","+h;return r.has(f)||r.set(f,s.push([l*i,h*i,u?1:0])-1),r.get(f)};for(let l of[!1,!0])for(let h=-e;h<=e;h++){let u=Math.sqrt((e+1)**2-h*h),f=[],m=(g,x)=>l?c(h,g,x):c(g,h,x);f.push(m(-u,!0));for(let g=1-Math.ceil(u);g<u;g++)f.push(m(g,!1));f.push(m(u,!0));for(let g=1;g<f.length;g++){let x=s[f[g-1]],p=s[f[g]];o.push([f[g-1],f[g],Math.hypot(p[0]-x[0],p[1]-x[1])])}a.push(f)}return{points:s,runs:a,edges:new Float64Array(o.flat()),spec:t}}var Xa=new z;function ti(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xa.copy(t),Xa[i]=0,Xa.normalize();let l=.5*o/(o+a),h=1-Xa.angleTo(n)/c;return Math.sign(Xa[e])===1?h*l:a/(o+a)+l+l*(1-h)}var yh=class n extends fs{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,g=u.length/6,x=new z,p=.5/o;for(let d=0,v=0;d<u.length;d+=3,v+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/g)){case 0:x.set(1,0,0),m[v+0]=ti(x,l,"z","y",r,i),m[v+1]=1-ti(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),m[v+0]=1-ti(x,l,"z","y",r,i),m[v+1]=1-ti(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),m[v+0]=1-ti(x,l,"x","z",r,t),m[v+1]=ti(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),m[v+0]=1-ti(x,l,"x","z",r,t),m[v+1]=1-ti(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),m[v+0]=1-ti(x,l,"x","y",r,t),m[v+1]=1-ti(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),m[v+0]=ti(x,l,"x","y",r,t),m[v+1]=1-ti(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function vh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Qt,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Pm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);let g=Pm(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new we(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ki={R:457.2,height:203.2,P:{width:46,depth:54,outer:[[0,-49],[.00932601,-48.6947573,.03726924,-48.39065328],[5.13059056,-6.90887998],[7.72635445,-1.97514434,12.93965882,0],[16.81390606,-1.02000418,19.68360512,-3.81554124],[45.2858365,-46.42480963],[45.81815227,-47.66380812,46,-49],[44.53553391,-52.53553391,41,-54],[5,-54],[1.46446609,-52.53553391,0,-49]],socket:[[8,-45],[8,-24],[9.17157288,-21.17157288,12,-20],[26,-20],[28.82842712,-21.17157288,30,-24],[30,-45],[28.82842712,-47.82842712,26,-49],[12,-49],[9.17157288,-47.82842712,8,-45]]},T:{width:44,depth:74,outer:[[0,-71],[13,-4],[18,0,23,-4],[44,-71],[43.12,-73.12,41,-74],[3,-74],[.88,-73.12,0,-71]],socket:[[6,-66],[16,-13],[18.25,-11.25,20.5,-13],[37,-66],[36.41,-67.41,35,-68],[8,-68],[6.59,-67.41,6,-66]]}};function Mh(n){let t=([i,s])=>new _t(i+Ki.R,s),e=[t(n[0])];for(let i of n.slice(1)){if(i.length===2){e.push(t(i));continue}let s=e.at(-1),r=t(i).sub(s),o=t(i.slice(2)).sub(s),a=2*r.cross(o),c=r.lengthSq(),l=o.lengthSq(),h=new _t((c*o.y-l*r.y)/a,(l*r.x-c*o.x)/a),u=h.clone().negate(),f=u.angleTo(o.clone().sub(h))*Math.sign(a),m=Math.ceil(Math.abs(f)/.1);for(let g=1;g<=m;g++)e.push(u.clone().rotateAround(new _t,f*g/m).add(h).add(s))}return e}function Im(n,t,e,{socket:i=!0}={}){let s=Mh(Ki[n].outer),r=[s];i&&r.push(Mh(Ki[n].socket).reverse());let o=new to(s);i&&o.holes.push(new Xs(r[1]));let a=[];function c(l){let h=l.index?l.toNonIndexed():l;h.deleteAttribute("uv"),a.push(h)}for(let l of r){let h=new ya([...l].reverse(),Math.max(24,Math.ceil(75*(e-t))),Math.PI/2-e,e-t);c(h.rotateX(Math.PI/2))}for(let[l,h]of[[t,!0],[e,!1]]){let u=new va(o);if(!h){let f=u.index.array;for(let m=0;m<f.length;m+=3)[f[m],f[m+1]]=[f[m+1],f[m]];u.computeVertexNormals()}c(u.rotateX(Math.PI/2).rotateZ(l))}return vh(a)}var ur=Ki.R,Ao=Ki.height,bn=2*Math.PI,Ji=bn/5,bh=2107183,qa=1383460,Lm=2304820,As=(n,t,e,i)=>new yh(n,t,e,1,i),Dm=(n,t,e)=>new z(n*Math.cos(t),n*Math.sin(t),e),Eo=n=>Math.sign(n)*Math.pow(Math.abs(n),.42);function wd(n,t,e,i=!0){let s=[],r=[];for(let a=0;a<=n;a++)for(let c=0;c<t;c++){if(s.push(...e(a/n,bn*c/t)),!a)continue;let l=a*t+c,h=a*t+(c+1)%t;r.push(l-t,h-t,l,l,h-t,h)}if(i){let a=n*t;for(let c=1;c<t-1;c++)r.push(0,c+1,c,a,a+c,a+c+1)}let o=new Qt;return o.setAttribute("position",new zt(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function tb(n,t){n(As(36,86,9,3),15133679,479,0,t-2),n(As(31,78,12,4),qa,479,0,t-10),n(As(25,60,11,3),bh,477,0,t-20);let e=wd(48,16,(i,s)=>{let r=bn-.77-(bn-1.54)*i,o=53+(9+2*Math.cos(r))*Eo(Math.cos(s)),a=(9+2*Math.cos(r))*(1+Eo(Math.sin(s)));return[445+o*Math.cos(r),o*Math.sin(r),a]},!1);n(e,bh);for(let i of[-1,1]){let s=wd(24,20,(r,o)=>{let a=1-r,c=a**5,l=479+5*c-9*Math.sin(Math.PI*r),h=i*(27+6*a+9*c),u=11.5+5*c+1.5*r,f=15.5+5*c;return[l+f*Eo(Math.cos(o)),h+u*Eo(Math.sin(o)),(t-9)*r]});n(s,bh);for(let[r,o,a]of[[31,492.5,35],[90,486.5,29]])n(new vi(3.1,3.1,2.2,12).rotateZ(Math.PI/2),659220,o,i*a,r)}}function eb(n,t){let e=wd(19,64,(i,s)=>{let r=1-i,o=89+21*r,a=478+(19+6*r)*Eo(Math.cos(s)),c=o/478*Eo(Math.sin(s));return[a*Math.cos(c),a*Math.sin(c),i*(t-1.4)]});n(e,bh),n(As(30,102,7,2.5),qa,478,0,t-1),n(As(5.5,22,11,2.1),988187,495,0,t-6),n(As(5.5,7,12,1.8),4015697,499,0,t-1.3);for(let i of[-1,1])n(new vi(4.5,4.5,2.5,14),qa,474,i*86,t-8)}var Um=Ao-1.65;function nb(n,t,e,i){let{width:s,depth:r,outer:o}=Ki[n],a=Ao-r,c=1e3*t.spec.cordRadius,l=ur+s,h=t.points.filter(S=>S[2]).map(([S,E])=>Math.atan2(E,S)).sort((S,E)=>S-E),u=bn/h.length,f=Mh(o),m=f.reduce((S,E,R)=>E.y>f[S].y?R:S,0),g=f.reduce((S,E,R)=>E.x>f[S].x?R:S,0),x=[[1e3*t.spec.radius,Um,0,0],[ur+6,Ao+c+.1,0,1]];for(let S=m;S<=g;S++){let E=f[S],R=f[S+1],w=f[S-1],b=E.clone().sub(w).normalize().add(R.clone().sub(E).normalize()).normalize(),C=c+(n==="P"?.5:.23);x.push([E.x-b.y*C,Ao+E.y+b.x*C,-b.y,b.x])}let p=e.map(S=>(S+bn)%bn).sort((S,E)=>S-E);function d(S){let E=(S%bn+bn)%bn,R=p.findIndex(I=>I>E),w=R===0?p.at(-1)-bn:R===-1?p.at(-1):p[R-1],b=R===-1?p[0]+bn:p[R],C=Math.sin(Math.PI*(E-w)/(b-w))**2;return Dm(l+c+.75*C,E,a-2.4-.048*l*(b-w)*C)}let v=p.flatMap((S,E)=>{let R=p[E+1]??p[0]+bn;return Array.from({length:10},(w,b)=>d(S+(R-S)*b/10))}),y=new Hi(v,!0);i(new io(y,v.length*2,c,6,!0),Lm);let _=[0];for(let S=1;S<x.length;S++)_.push(_.at(-1)+Math.hypot(x[S][0]-x[S-1][0],x[S][1]-x[S-1][1]));let M=h.reduce((S,E,R)=>S+E-R*u,0)/h.length;for(let[S,E]of h.entries()){let R=S%2?1:-1,w=C=>E+Math.min(1,C/40)*(M+S*u-E)+R*.83*C/(ur+22),b=x.map(([C,I,L,O],T)=>{let N=_[T],V=.33*c*(1+R*Math.cos(N*2*Math.PI/(u*ur)));return Dm(C+L*V,w(N),I+O*V)});b.push(d(w(_.at(-1)+5))),i(new io(new Hi(b),24,c,6),Lm)}return{hookCount:p.length,wrapCount:h.length}}function Td(n,t={}){let e=n?"T":"P",i=[],{width:s,depth:r}=Ki[e],o=n?16763920:15791100,a=Ao-r;function c(x,p){let d=x.index?x.toNonIndexed():x;d.deleteAttribute("uv");let v=new Ut(p),y=new Float32Array(d.attributes.position.count*3);for(let _=0;_<y.length;_+=3)v.toArray(y,_);d.setAttribute("color",new we(y,3)),i.push(d)}let l=80/(ur+18),h=[];function u(x,p){h.push(x),c(As(7,n?10:9,11,1.5).translate(ur+s-3.5,0,a-2).rotateZ(x),p),c(As(4.5,n?10:9,3.2,1.2).translate(ur+s+1,0,a-6.2).rotateZ(x),p)}let f=(x,p,d)=>c(Im(e,x,p,{socket:!1}).translate(0,0,Ao),d);for(let x=0;x<5;x++){let p=(x+(n?0:.25))*Ji,d=p+(n?Ji/2:0),v=(M,S,E=0,R=0,w=0)=>c(M.translate(E,R,w).rotateZ(d),S);if(n)f(p-Ji/2+l,p+Ji/2-l,o),f(d-l,d+l,qa),eb(v,a);else{f(p-Ji/2+.0015,p+Ji/2-.0015,o);let M=p+Ji/2;f(M-.0015,M+.0015,10398649),tb(v,a)}n&&u(d,qa);let y=n?5:12,_=n?(Ji-2*l-.078)/4:Ji/12;for(let M=0;M<y;M++){let S=p+_*(M-(y-1)/2);u(S,o)}}let m=nb(e,Wa(t),h,c),g=new re(vh(i),new He({color:16777215,vertexColors:!0,roughness:.55,metalness:.04}));return g.castShadow=g.receiveShadow=!0,g.name=n?"TITAN reference":"Premier reference",g.userData.netFit=m,g}function Ed(n={}){let{spec:t,points:e,runs:i}=Wa(n),s=6,r=1e3*t.cordRadius,o=[],a=[],c=t.radius*1e3;for(let[_,M]of i.entries()){let S=_>=t.count,E=S?1:0;for(let[R,w]of M.entries()){let b=M[Math.max(0,R-1)],C=M[Math.min(M.length-1,R+1)],[I,L,O]=e[w],T=_%t.count-t.half+R-(M.length-1)/2,N=O?0:(S?-1:1)*(T%2?-1:1)*r*.8,V=o.length*s;if(o.push({id:w,a:b,b:C,x:I*1e3,y:L*1e3,z:Um+N,vertical:S,span:1e3*(e[C][E]-e[b][E])}),R)for(let U=0;U<s;U++){let X=V+U,k=V+(U+1)%s;a.push(X-s,k-s,X,k-s,k,X)}}}let l=new Qt,h=new Float32Array(3*o.length*s),u=h.slice(),f=Array.from({length:s},(_,M)=>[Math.cos(bn*M/s),Math.sin(bn*M/s)]);l.setAttribute("position",new we(h,3).setUsage(Kl)),l.setAttribute("normal",new we(u,3).setUsage(Kl)),l.setIndex(a);let m=new re(l,new He({color:2635072,roughness:.48,metalness:.04,emissive:527634}));m.name="Woven net",m.receiveShadow=!0,m.frustumCulled=!1;function g(_){let M=_.net;if(M.length!==e.length)throw RangeError("Net frame does not match the selected weave");let S=0;for(let{id:E,a:R,b:w,x:b,y:C,z:I,vertical:L,span:O}of o){let T=(M[w]-M[R])/O,N=1/Math.sqrt(1+T*T);for(let[V,U]of f){let X=-U*T*N,k=L?-V:X,J=L?X:V,tt=U*N;u[S]=k,h[S++]=b+r*k,u[S]=J,h[S++]=C+r*J,u[S]=tt,h[S++]=I+M[E]+r*tt}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0}let x={net:new Float32Array(e.length)},p=0,d,v;function y(_,M,S){if(S=Math.max(0,S),S===p&&(S===0||_===d&&M===v))return;d=_,v=M,p=S;let E=Math.max(1,Math.min(110,c-Math.hypot(_,M)));for(let[R,[w,b,C]]of e.entries()){let I=(1e3*w-_)**2+(1e3*b-M)**2,L=sn.clamp((c-1e3*Math.hypot(w,b))/E,0,1);x.net[R]=C?0:-S*Math.exp(-I/(2*130**2))*L*L*(3-2*L)}g(x)}return g(x),{mesh:m,updateFrame:g,update:y}}var ib=n=>["RestT","PadT","StrapT"].includes(n);function Ad(n,t,e){return ib(n)||/^(Frame|RootNut)/.test(n)?!1:n.startsWith("Carrier")?n==="Carrier"+t:n.startsWith(t==="T"?"Premier":"Titan")?!1:n.endsWith("Frame")||["Lock","Liner"].includes(n)?e==="pin":n.endsWith("Frame_M4")||["Knob","IndexInsert","IndexBolt"].includes(n)?e==="screw":!0}async function Nm(){let n=async s=>{let r=await fetch(s);if(!r.ok)throw Error("Unable to load "+s);return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json()},[t,e,i]=await Promise.all(["solids.bin","titan.bin","premier.bin"].map(n));if(!i.CarrierP||!i.PremierJaw)throw Error("Missing Premier parts");return{...t,...e,...i}}var Sh={P:[[.4572,-.049],[.457209326,-.048694757],[.457237269,-.048390653],[.462330591,-.00690888],[.462459434,-.00616036],[.462659853,-.005427751],[.46292998,-.004717882],[.463267297,-.004037367],[.463668661,-.003392549],[.464130331,-.002789437],[.464648005,-.002233652],[.465216858,-.001730373],[.465831589,-.001284292],[.466486468,-899564e-9],[.467175394,-579775e-9],[.467891945,-327906e-9],[.468629443,-146304e-9],[.469381016,-36661e-9],[.470139659,0],[.470875105,-34449e-9],[.47160411,-137494e-9],[.472320292,-308232e-9],[.473017377,-545169e-9],[.473689262,-84623e-8],[.474330064,-.001208778],[.474934169,-.001629638],[.47549629,-.002105126],[.476011502,-.002631076],[.476475294,-.003202884],[.476883605,-.003815541],[.502485837,-.04642481],[.502700327,-.046821226],[.502878248,-.047235347],[.503018152,-.047663808],[.503118904,-.048103127],[.503179685,-.048549734],[.5032,-.049],[.503175924,-.049490086],[.503103926,-.049975452],[.502984702,-.050451423],[.502819398,-.050913417],[.502609606,-.051356984],[.502357348,-.051777851],[.502065052,-.052171966],[.501735534,-.052535534],[.501371966,-.052865052],[.500977851,-.053157348],[.500556984,-.053409606],[.500113417,-.053619398],[.499651423,-.053784702],[.499175452,-.053903926],[.498690086,-.053975924],[.4982,-.054],[.4622,-.054],[.461709914,-.053975924],[.461224548,-.053903926],[.460748577,-.053784702],[.460286583,-.053619398],[.459843016,-.053409606],[.459422149,-.053157348],[.459028034,-.052865052],[.458664466,-.052535534],[.458334948,-.052171966],[.458042652,-.051777851],[.457790394,-.051356984],[.457580602,-.050913417],[.457415298,-.050451423],[.457296074,-.049975452],[.457224076,-.049490086],[.4572,-.049]],T:[[.4572,-.071],[.4702,-.004],[.4703372,-.0035066],[.470523,-.0030294],[.4707555,-.0025732],[.4710323,-.0021424],[.4713508,-.0017413],[.4717077,-.0013741],[.4720994,-.0010443],[.4725222,-7552e-7],[.4729716,-5098e-7],[.4734433,-3105e-7],[.4739325,-1592e-7],[.4744344,-575e-7],[.474944,-64e-7],[.475456,-64e-7],[.4759656,-575e-7],[.4764675,-1592e-7],[.4769567,-3105e-7],[.4774284,-5098e-7],[.4778778,-7552e-7],[.4783006,-.0010443],[.4786923,-.0013741],[.4790492,-.0017413],[.4793677,-.0021424],[.4796445,-.0025732],[.479877,-.0030294],[.4800628,-.0035066],[.4802,-.004],[.5012,-.071],[.5011851,-.0712939],[.5011416,-.071585],[.5010698,-.0718704],[.5009704,-.0721473],[.5008444,-.0724133],[.500693,-.0726656],[.5005177,-.072902],[.50032,-.07312],[.500102,-.0733177],[.4998656,-.073493],[.4996133,-.0736444],[.4993473,-.0737704],[.4990704,-.0738698],[.498785,-.0739416],[.4984939,-.0739851],[.4982,-.074],[.4602,-.074],[.4599061,-.0739851],[.459615,-.0739416],[.4593296,-.0738698],[.4590527,-.0737704],[.4587867,-.0736444],[.4585344,-.073493],[.458298,-.0733177],[.45808,-.07312],[.4578823,-.072902],[.457707,-.0726656],[.4575556,-.0724133],[.4574296,-.0721473],[.4573302,-.0718704],[.4572584,-.071585],[.4572149,-.0712939],[.4572,-.071]]};var{PI:Fm,cos:qT,sin:YT,max:ZT,min:jT,acos:KT,atan2:JT,ceil:$T,floor:QT,round:tE,sqrt:eE,abs:nE}=Math;function sb(n){let[t,e]=n.reduce((r,o)=>r[1]>o[1]?r:o),i=0,s=0;for(let[r,o]of n){let a=e-o;i+=a*((r-t)**2+a*a),s+=2*a*a}return s?1e3*i/s:1/0}var rb=sb(Sh.P.filter(n=>n[1]>-.043)),sE=2*Fm;var ob=30/Fm;var{PI:wh,cos:Ei,sin:Ai,sqrt:hE,hypot:uE}=Math;var dE=Va*.001;function Ya(n,t){let e=n.pitch*wh/180,i=n.roll*wh/180,s=(n.yaw||0)*wh/180,r=n.hand==="L"?-1:1,o=n.body||0,a=n.twist||0,c=n.touch||"palm",l=(n.curl||0)*wh/180,h=n.flick||0,u=c!=="palm"||l||h,f=u?go(c,l,h):zn,m=[-Ai(s),Ei(s),0],g=[Ai(e)*Ei(s),Ai(e)*Ai(s),Ei(e)],x=[Ei(e)*Ei(s),Ei(e)*Ai(s),-Ai(e)],p=x.map(T=>-T),d=T=>[g.map((N,V)=>N*Ei(T)+m[V]*Ai(T)),g.map((N,V)=>-N*Ai(T)+m[V]*Ei(T))],[v,y]=d(i),_=[n.start/1e3,(n.lateral||0)/1e3,n.height/1e3],[M,S,E]=u?im(c,f,1e3*t,n.pad):[n.pad,0,1e3*t],R=n.intercept?.map(T=>T*.001)??_,w=R.map((T,N)=>T-x[N]*(u?E/1e3:t)-v[N]*M/1e3-y[N]*S/1e3),b=x.map((T,N)=>n.speed*T+n.brush*g[N]+(n.side||0)*m[N]),C=.013;function I(T,N){let[V,U]=a?d(i+a*T):[v,y],X=Ei(o*T),k=Ai(o*T),J=([Et,D,pt])=>[X*Et-k*D,r*(k*Et+X*D),pt],tt=J(V),ot=J(U),et=J(p),Y=h?go(c,l+h*T,h*N):f,B=(Et,D,pt,lt)=>tt[Et]*D+ot[Et]*pt+et[Et]*lt,H=(Et,D)=>B(Et,D[0],D[1],D[2]),j=-.014,nt=.038,K=Y.map(Et=>{let{x:D,y:pt,z:lt,vel:xt,omega:yt}=Et,$t=[B(0,D,pt,lt)*.001,B(1,D,pt,lt)*.001,B(2,D,pt,lt)*.001,.001*Et.r,Et.part];return u&&(j=Math.min(j,.001*(Et.z-Et.r)),nt=Math.max(nt,.001*(Et.z+Et.r)),h&&$t.push(H(0,xt)*.001,H(1,xt)*.001,H(2,xt)*.001,H(0,yt)*r,H(1,yt)*r,H(2,yt)*r)),$t}),it=et.map(Et=>r*Et*a*N);return it[2]+=r*o*N,{u:tt,v:ot,w:et,pads:K,omega:it,sign:r,minW:j,maxW:nt,bones:u?Y:null}}let L=I(0,1);function O(T){let N=T-C,V=Math.max(0,N-.009),U=Math.min(V/.021,1),X=N-(V-.021*U*(1-.5*U)),k=Math.min(1,Math.max(0,(N-.03)/.073)),J=k*k*(3-2*k),tt=w.map((Y,B)=>Y+X*b[B]+J*[-.19,.06,.18][B]),ot=b.map((Y,B)=>Y*(1-U)+6*k*(1-k)/.073*[-.19,.06,.18][B]);if(o){let Y=o*X,B=Ei(Y),H=Ai(Y),j=o*(1-U),nt=tt[0]-w[0]+.14,K=tt[1]-w[1]-.35,it=B*nt-H*K,Et=H*nt+B*K,[D,pt]=ot;tt[0]=w[0]-.14+it,tt[1]=w[1]+.35+Et,ot[0]=B*D-H*pt-j*Et,ot[1]=H*D+B*pt+j*it}if(r<0&&(tt[1]=2*R[1]-tt[1],ot[1]*=-1),n.carrier)for(let Y=0;Y<3;Y++)tt[Y]+=X*n.carrier[Y],ot[Y]+=(1-U)*n.carrier[Y];let et=a||o||h?I(X,1-U):L;return{center:tt,velocity:ot,...et}}return{pose:O,...L,ball:_}}var $i=(...n)=>new z(...n),{PI:Cd,cos:cb,sin:lb,min:Po,max:Ro,asin:hb,atan2:ub,sqrt:db}=Math,dr=(n,t,e)=>{let i=new re(t,e);return n.add(i),i},Om=(n,t)=>new He({color:n,roughness:.58,...t}),Co=(n,t,e,i=3)=>n.setAttribute(t,new we(e,i)),fb=2*Cd;async function Bm(n,t=Nm()){let e=await t,i=new Se,s=new Se,r=new Se;n.add(s),s.position.z=203.2,s.add(i,r),i.position.set(17,0,-13),r.position.set(61,0,-51);let o={Frame:2375256,Deck:1161900,Rocker:5337485,Dial:16737321,Lock:16759084,CarrierP:1388616,PremierJaw:2648202,PremierPads:2410684,PremierFrame:2244187,CarrierT:1522006,TitanJaw:2648202,TitanPads:2410684,TitanFrame:2244187,Liner:16556840},a={};for(let[c,[l,h]]of Object.entries(e)){if(!["P","T"].some(m=>Ad(c,m,"pin")))continue;let u=/^Deck|^Rocker/.test(c)?i:/^Dial|^Drive/.test(c)?r:s,f=new Qt;f.setAttribute("position",new zt(l,3)),f.setIndex(h),f.computeVertexNormals(),u!==s&&f.translate(-u.position.x,0,-u.position.z),a[c]=dr(u,f,Om(o[c]??10992326,{side:Ie})),a[c].name=c}return(c,l,h)=>{s.position.x=sh[c.host].radius,s.visible=c.withLip;let u=[12,17,22,27,32].includes(c.angle);for(let[m,g]of Object.entries(a)){g.visible=Ad(m,c.host,"pin")&&(u||!/^(Dial|Drive|Rocker|Lock|Index|Knob|Liner)/.test(m));let x=h||m.startsWith("Deck");g.material.transparent!==x&&(g.material.needsUpdate=!0),g.material.transparent=x,g.material.opacity=h?.24:x?.55:1,g.material.depthWrite=!x}let f=(c.angle-12)*Cd/180;i.rotation.y=-f,i.position.z=-13+1e3*l.lipZ,r.rotation.y=u?-f-Math.asin((-44.4+44*lb(f)+38*cb(f))/9.5):0}}function zm(n){let t,e,i,s,r,o,a,c,l,h,u,f,m,g,x,p,d,v,y=new En,_=new Re({vertexColors:!0,side:Ie}),M=new Re({color:1397633,opacity:.58,transparent:!0,depthWrite:!1}),S=new Fn({transparent:!0,side:Ie,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec3 color;
     varying vec3 mapped;
     void main(){mapped=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 mapped;
     void main(){
       float strength=max(max(mapped.r,mapped.g),mapped.b);
       gl_FragColor=vec4(mapped,smoothstep(.0,.10,strength)*.96);
       #include <colorspace_fragment>
     }`}),E=[601953,35526,4186820,16768610,16739125,16070496].map(L=>new Ut(L)),R=new Re({color:16760153,side:Ie}),w=Om(2647675,{side:nn,clippingPlanes:[y],roughness:.76});function b(L){if(c===ar(L.q)&&l===ji(L.q))return;if(e){for(let ot of[e,s,r,o,i])n.remove(ot),ot.geometry.dispose();a.dispose()}c=ar(L.q),l=ji(L.q);let{units:O,faces:T}=L;a=Cm(c,!1,!1,!1,l).material,t=new Qt,h=[],p=[];let N=[],V=new Map,U=Array.from(O);function X(ot,et){let Y=Po(ot,et)*1e4+Ro(ot,et);if(!V.has(Y)){let B=$i().fromArray(O,ot*3).add($i().fromArray(O,et*3)).normalize();V.set(Y,U.length/3),U.push(B.x,B.y,B.z),p.push([ot,et])}return V.get(Y)}let k=(ot,et,Y)=>{let B=[ot,et,Y],H=B.map(j=>ub(U[j*3],-U[j*3+1])/fb+.5);if(Ro(...H)-Po(...H)>.5)for(let j=0;j<3;j++)H[j]<.5&&H[j]++;for(let j=0;j<3;j++){let nt=B[j],K=U[3*nt+2],it=Math.abs(K)>.999999?(H[(j+1)%3]+H[(j+2)%3])*.5:H[j];N.push(it,.5+hb(K)/Cd),h.push(nt)}};for(let ot=0;ot<T.length;ot+=3){let et=T[ot],Y=T[ot+1],B=T[ot+2],H=X(et,Y),j=X(Y,B),nt=X(et,B);k(et,H,nt),k(Y,j,H),k(B,nt,j),k(H,j,nt)}d=Float32Array.from(U),u=new Float32Array(h.length*3),f=u.slice(),m=u.slice(),g=u.slice(),Co(t,"position",u),Co(t,"normal",f),Co(t,"color",m),Co(t,"uv",Float32Array.from(N),2),e=dr(n,t,a),i=dr(n,t,S),i.renderOrder=9,i.frustumCulled=!1;let J=new Qt;Co(J,"position",g),J.setAttribute("normal",t.attributes.normal),s=dr(n,J,w);let tt=new Qt;x=new Float32Array(18*h.length/3),Co(tt,"position",x),o=dr(n,tt,R),r=dr(n,new ui(l/2,54,36),new Re({color:7661551,wireframe:!0,transparent:!0,opacity:.072,depthWrite:!1}));for(let ot of[e,s,o])ot.frustumCulled=!1;a.userData.detail=a.normalMap}function C(L,O){if(!v)return;let T=L.getWorldDirection($i());y.setFromNormalAndCoplanarPoint(T,O);let N=0,V=Array.from({length:4},()=>$i());for(let X=0;X<u.length;X+=9){let k=0;for(let J=0;J<9;J+=3){let tt=X+J,ot=X+(J+3)%9,et=T.x*u[tt]+T.y*u[tt+1]+T.z*u[tt+2]+y.constant,Y=T.x*u[ot]+T.y*u[ot+1]+T.z*u[ot+2]+y.constant;if(et<0!=Y<0){for(let[B,H]of[[0,u],[2,g]]){let j=et/(et-Y);for(let nt=0;nt<3;nt++)V[k+B].setComponent(nt,H[tt+nt]*(1-j)+H[ot+nt]*j)}k++}}if(k===2)for(let J of[0,1,2,2,1,3])V[J].toArray(x,N),N+=3}let U=o.geometry;U.setDrawRange(0,N/3),U.attributes.position.needsUpdate=!0}function I(L,O,T,N){b(L),v=T==="section";let V=T==="press"||T==="stress",U=T==="clear";s.visible=o.visible=v,r.visible=U||v,r.position.copy(N),e.material=T==="press"?M:V?_:a,i.visible=T==="press",a.clippingPlanes=v?[y]:[],a.transparent=U,a.opacity=U?.39:1,a.depthWrite=!U,a.side=U?Ie:ci;let X=L.q.pips?a.userData.detail:null;(a.normalMap!==X||a.userData.mode!==T)&&(a.needsUpdate=!0),a.normalMap=X,a.userData.mode=T;let k=new Float32Array(d.length),J=k.slice(),tt=new Float32Array(d.length/3),{faces:ot}=L;k.set(O.xyz),V&&tt.set(O[T]);for(let H=0;H<ot.length;H+=3){let j=ot[H]*3,nt=ot[H+1]*3,K=ot[H+2]*3,it=k[nt]-k[j],Et=k[nt+1]-k[j+1],D=k[nt+2]-k[j+2],pt=k[K]-k[j],lt=k[K+1]-k[j+1],xt=k[K+2]-k[j+2];for(let yt of[j,nt,K])J[yt]+=Et*xt-D*lt,J[yt+1]+=D*pt-it*xt,J[yt+2]+=it*lt-Et*pt}for(let H=0;H<O.xyz.length;H+=3){let j=Math.hypot(J[H],J[H+1],J[H+2])||1;for(let nt=H;nt<H+3;nt++)J[nt]/=j}let et=O.xyz.length/3;for(let[H,j]of p){let nt=3*H,K=3*j,it=3*et,Et=0,D=0;for(let pt=0;pt<3;pt++){let lt=k[K+pt]-k[nt+pt];Et+=lt*J[nt+pt],D+=lt*J[K+pt]}for(let pt=0;pt<3;pt++)J[it+pt]=(J[nt+pt]+J[K+pt])*.5,k[it+pt]=(k[nt+pt]+k[K+pt])*.5+(J[K+pt]*D-J[nt+pt]*Et)*.125;tt[et++]=(tt[H]+tt[j])*.5}let Y=0,B=new Ut;for(let H of h){let j=3*H;if(V){let nt=Po(4.999,5*db(Ro(0,tt[H])/(T==="press"?Ro(.01,L.peakPress):Ro(.001,L.peakStress))));T==="press"&&tt[H]<.01?B.setRGB(0,0,0):B.copy(E[Math.floor(nt)]).lerp(E[Math.floor(nt)+1],nt%1),B.toArray(m,Y)}for(let nt=0;nt<3;nt++,Y++)u[Y]=k[j+nt],f[Y]=J[j+nt],v&&(g[Y]=u[Y]-L.q.wall*f[Y])}for(let H of["position","normal","color"])t.attributes[H].needsUpdate=!0;v&&(s.geometry.attributes.position.needsUpdate=!0)}return{update:I,section:C,clip:y}}var pb=n=>sn.smoothstep(n,0,1),mb=n=>$i(n.x,n.y,n.z).multiplyScalar(1e3);function gb(n,t){let{path:e,time:i}=n.flight,s=sn.clamp(t-n.endState.time,0,i),r=.0025,o=Po(e.length-2,Math.floor(s/r)),a=o===e.length-2?i-o*r:r;return $i(...e[o]).lerp($i(...e[o+1]),a>0?(s-o*r)/a:1).multiplyScalar(1e3)}function km(n,t){let e=n.frames.at(-1),i=mb(e),{wx:s,wy:r,wz:o}=n.endState,a=Po(t,n.endState.time+n.flight.time),c=gb(n,a),l=$i(s,r,o),h=l.length()*(a-e.time),u=new Cn().setFromAxisAngle(l.normalize(),h),f=ji(n.q)/2,m=pb((a-n.endState.time)/.01),g=new Float32Array(e.xyz.length),x=$i();for(let p=0;p<g.length;p+=3)x.fromArray(e.xyz,p).sub(i).applyQuaternion(u),x.setLength(sn.lerp(x.length(),f,m)).add(c).toArray(g,p);return{...e,xyz:g,time:a,x:c.x*.001,y:c.y*.001,z:c.z*.001,wx:s,wy:r,wz:o}}function Vm(n){let t=document.createElement("canvas");t.width=t.height=96;let e=t.getContext("2d"),i=e.createRadialGradient(48,48,0,48,48,48);i.addColorStop(0,"#020d18"),i.addColorStop(.38,"#020d1877"),i.addColorStop(1,"#020d1800"),e.fillStyle=i,e.fillRect(0,0,96,96);let s=dr(n,new Gi(1,1),new Re({map:new Gs(t),depthWrite:!1,transparent:!0}));return(r,o,a)=>{if(s.visible=o!=null&&!!r.flight&&o>=r.endState.time,!s.visible)return;let c=Ro(0,a.z-ji(r.q)/2);s.position.set(a.x,a.y,.6),s.scale.setScalar(150+Po(170,c*.37)),s.material.opacity=.82/(1+c/145)}}var ke=(...n)=>new z(...n),Rd=n=>ke(n.x,n.y,n.z).multiplyScalar(1e3);function xb(n,t,e){if(e<0){let r=n.frames[0],{pos:o}=t.at(e),a=ke(...o).sub(Rd(r)).toArray();return{...r,x:o[0]*.001,y:o[1]*.001,z:o[2]*.001,time:e,xyz:r.xyz.map((c,l)=>c+a[l%3])}}if(n.flight&&e>=n.endState.time)return km(n,e);let i=0,s=n.frames.length-1;for(;s>i+1;){let r=i+s>>1;n.frames[r].time<e?i=r:s=r}return e-n.frames[i].time<n.frames[s].time-e?n.frames[i]:n.frames[s]}async function Hm(n,t=!1){let e=new Zr,i=new Da({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(2,devicePixelRatio)),n.prepend(i.domElement);let s=new xs(-1,1,1,-1,1,7e4);s.up.set(0,0,1),s.position.set(1500,-9200,2e3);let r=new ah(s,i.domElement);r.enablePan=!1,r.minZoom=.48,r.maxZoom=6;let o=new Zs(16773855,2.15),a=new Zs(11198463,1.65);o.position.set(3,-5,6),a.position.set(-2,3,4);let c=bm(),l=ph({wristOnly:!0}),h=ph({wristOnly:!0}),u=new Se;e.add(new so(16777215,9351105,1.48),o,a,c,l,h,u);let f=zm(e),m=await Bm(u),g=Vm(e),x=new oo(22e3,88,5870993,6396051);x.rotation.x=Math.PI/2,x.material.transparent=!0,x.material.opacity=.13,x.material.depthWrite=!1,e.add(x);let p;if(t){x.material.opacity=.062;let et=new re(new Gi(35e3,35e3),new He({color:1654861,roughness:.91}));et.position.z=-3,e.add(et);let Y=new re(new Ws(2585,160),new Re({color:2580592,transparent:!0,opacity:.26,depthWrite:!1}));Y.position.z=-1,e.add(Y),o.position.set(-2,-3,5),a.position.set(2,3,3),p=new re(new Ws(1,40),new Re({color:398881,transparent:!0,opacity:.25,depthWrite:!1})),p.scale.set(390,225,1),e.add(p)}let d=(et,Y,B,H)=>{let j=new re(new no(et-Y,et,320),new Re({color:B,transparent:!0,opacity:H,side:Ie,depthWrite:!1}));return j.position.z=1,e.add(j),j},v=d(2600,24,9558213,.5),y=d(1e3,19,9694690,.65);d(8500,28,6593455,.52);let _=d(58,11,16756079,.95);d(460,460,268067,.34);let M=[0,1].map(()=>d(160,160,2836,.44)),S=new Se;e.add(S);function E(et,Y,B=!1){let H=B?new Ma({color:Y,dashSize:28,gapSize:14,transparent:!0,opacity:.8}):new ps({color:Y,transparent:!0,opacity:.9}),j=new Jr(new Qt().setFromPoints(et),H);B&&j.computeLineDistances(),S.add(j)}let R,w,b,C=ke(),I=0,L="court",O=!1,T,N=1;function V(et,Y){let B=et.q;if(R=et,N=B.hand==="L"?-1:1,w)for(let j of[w.mesh,b])u.remove(j),j.geometry.dispose(),j.material.dispose();w=Ed(B),b=Td(B.host==="T",B),u.add(w.mesh,b);for(let j of S.children)j.geometry.dispose(),j.material.dispose();S.clear(),E(Y.path.map(j=>ke(...j.pos)),16760690),E(et.frames.map(Rd),9499616,!0),et.flight&&E(et.flight.path.map(j=>ke(...j).multiplyScalar(1e3)),9365470,!0),_.position.set(B.aim,B.across,209);let H=B.distance<1e3;v.material.opacity=H?.12:.56,y.material.opacity=H?.62:.23}let U=fm(e,n,()=>J(t?"serve":"body"));function X(et){U.select(et,T),J("path")}function k(){if(O||!R)return;O=!0;let et=n.clientWidth,Y=n.clientHeight,B=et/Y,H=R.q.distance<1e3,j=ke(H?-585:-1300,100,735),nt=Math.max(2220,(H?3e3:4420)/B);if(L==="path"&&U.focus)j.copy(U.focus.center),nt=U.focus.h*Math.max(1,1/B);else if(L==="fingers"){j.copy(C);let K=R.q.serveKind==="reverse"?-1:1;j.x-=29,j.z+=K*17,nt=Math.max(246,343/B)}else if(L==="rim")j.copy(C),j.lerp(ke(466,0,202),.27),nt=Math.max(257,436/B);else if(L==="net")j.copy(C).lerp(ke(126,0,225),.39),nt=Math.max(529,887/B);else if(L==="serve"){let K=sn.smoothstep(I,.02,.26),it=1-sn.smoothstep(I,-.185,.11);j.set(-1430-900*it+135*K,0,827-85*K);let Et=sn.lerp(4400,2160,it);nt=Math.max(2110,Et/B)}else L==="hand"?(j.copy(C),nt=Math.max(395,630/B)):L==="body"?(j.copy(ke(...T.hip)),j.x+=210,j.z=T.height*(H?.32:.44),nt=Math.max(T.height*(H?.93:1.25),2020/B)):L==="above"&&(j.z=280,nt=Math.max(2420,(H?3e3:4410)/B));if(R.flight&&(L==="court"||L==="above"||L==="serve")){let K=sn.smoothstep(I,R.endState.time,R.endState.time+Math.min(.32,R.flight.time*.55));j.lerp(ke(0,0,L==="serve"?920:210).lerp(C,L==="serve"?.48:.6),K),nt=sn.lerp(nt,Math.max(2200,C.z*1.46+650,C.length()*1.6/B+1e3,Math.hypot(C.x,C.y)*1.32),K)}s.position.add(j.clone().sub(r.target)),r.target.copy(j),Object.assign(s,{left:-B*nt/2,right:B*nt/2,top:nt/2,bottom:-nt/2}),s.updateProjectionMatrix(),r.update(),i.render(e,s),O=!1}function J(et){et!=="path"&&U.select(null),L=et;let Y=R?.q.serveKind==="reverse"?-1:1,B=et==="rim"?ke(.28,-N,.225):et==="net"?ke(.56,-N,.62):et==="fingers"?ke(Y<0?-.85:-.23,-N,.19):et==="serve"?ke(.34,-N,.26):et==="above"?ke(.001,-.025,1):et==="body"?ke(.66,-N,.18):et==="hand"?ke(.55,-N,.44):ke(.13,-N,.24);s.zoom=1,s.position.copy(r.target).addScaledVector(B.normalize(),2e4),k()}r.addEventListener("change",k),new ResizeObserver(()=>{i.setSize(n.clientWidth,n.clientHeight,!1),k()}).observe(n);function tt(et,Y,B,H,j,nt=!1){if(et!==R){let D=(et.q.hand==="L"?-1:1)!==N;L==="path"&&J(t?"serve":"body"),V(et,Y.feed),D&&(s.position.y=2*r.target.y-s.position.y)}I=B,T=Y.at(B),U.update(T);let K=xb(et,Y.feed,B),it=et.q;C=Rd(K),T.showHand=!1,c.applyPose(T,H),l.applyPose(T.palm,H,T.activation.wrist,T.command.wrist),h.applyPose(T.freePalm,H,0,0),p&&p.position.set(T.hip[0],T.hip[1],1),[T.left,T.right].forEach(({toe:D,heel:pt},lt)=>{let xt=M[lt];xt.scale.y=.39,xt.rotation.z=Math.atan2(D[1]-pt[1],D[0]-pt[0]),xt.position.copy(ke(...D).lerp(ke(...pt),.5)),xt.material.opacity=.43/(1+xt.position.z/55),xt.position.z=1});let Et=1e3*rh(it).x;return u.rotation.y=K.tilt,u.position.set(1e3*K.X-139*K.tilt,0,1e3*K.H+Et*K.tilt),w.updateFrame(K),m(it,K,!1),S.visible=_.visible=j,f.update(et,K,nt&&B>=0&&B<et.endState.time?"press":"skin",C),g(et,B,C),k(),T}function ot(et,Y){let B=i.domElement.getBoundingClientRect(),H=new wa,j=[];H.setFromCamera(new _t(2*(et-B.left)/B.width-1,1-2*(Y-B.top)/B.height),s);for(let A of[c,l,h])A.traverseVisible(Z=>{Z.isMesh&&(Z.isInstancedMesh?Z.computeBoundingSphere():Z.geometry.computeBoundingSphere(),j.push(Z))});let nt=H.intersectObjects(j,!1),K=nt.find(A=>!A.object.material.depthTest||!A.object.material.transparent)??nt[0];if(!K)return"";let{object:it,faceIndex:Et,instanceId:D}=K,{structures:pt,trianglesPerPath:lt,landmarks:xt,region:yt}=it.userData,$t=(A,Z)=>(Z===1?"Left \xB7 ":Z===-1?"Right \xB7 ":"")+A;if(pt){let A=pt[Math.floor(Et/lt)];return $t(A.name,A.side)}if(xt){let A=it;for(;A.parent&&A.parent!==e;)A=A.parent;let Z=T.striking==="left"?1:-1;return $t(xt[D],A===l?Z:-Z)}if(!yt)return"";let{key:Ct,side:It,type:ie}=yt;return $t(ie==="surface"?{head:"Skull",neck:"Cervical spine",trunk:"Spine and rib cage",pelvis:"Pelvis",scapula:"Scapula",upper:"Humerus and joint ends",fore:"Forearm joints",thigh:"Femur and knee",shin:"Tibia and fibula",foot:"Foot bones",hand:"Hand bones"}[Ct]:{head:"Cranial",neck:"Neck",trunk:"Trunk",pelvis:"Hip",scapula:"Shoulder",upper:"Upper arm",fore:"Forearm",thigh:"Thigh",shin:"Lower leg",foot:"Foot",hand:"Hand"}[Ct]+(ie==="nerve"?" nerve paths":" muscles"),It)}return{draw:tt,reset:J,identify:ot,focusPath:X}}var{abs:DE,max:UE,sqrt:NE}=Math;var yb=Math.PI,YE=yb/180,Gm=(n=0,t=0,e=0)=>[n,t,e];var ZE=Gm(),jE=Gm(0,0,1);var{min:yA,max:vA,abs:MA,sqrt:bA,PI:bb,round:SA,exp:Wm}=Math;var Sb={pvc:{name:"Flexible PVC",rho:1220,E:2.1,loss:.21,mu:.52,temp:.014},rubber:{name:"Soft rubber",rho:1040,E:1.35,loss:.13,mu:.74,temp:.007},tpe:{name:"Firm TPE",rho:1120,E:3.5,loss:.26,mu:.61,temp:.011}},wb={petg:{name:"PETG HF",E:2050,grip:.34,temp:.005},asa:{name:"ASA",E:1920,grip:.31,temp:.004},pa:{name:"Dry CoPA nylon",E:2510,grip:.26,temp:.006},tpu:{name:"TPU 95A on PETG",E:2050,grip:.61,temp:.005}};function fr(n="P",t=n){if(!Object.hasOwn(Wn,t))throw Error("Unknown ball model");return{host:n,...t===n?{}:{ballId:t},cd:.47,magnus:.5,compound:"pvc",wall:t==="T"?2.03:1.92,pressure:2.75,temperature:20,angle:17,lip:"petg",grip:1,tension:2.3,speed:4.3,brush:1.5,pitch:13,pad:12,roll:125,start:80,height:329,withLip:!0,pips:!0,base:"hard",...Sb.pvc}}function Io(n){let t=ji(n)*5e-4,e=.001*n.wall,i=t-e,s=n.rho*4*bb/3*(t**3-i**3)+.002,r=n.E*1e6*Wm(-n.temp*(n.temperature-20)),o=n.pressure*1e3,a=wb[n.lip],c=a.E*Wm(-a.temp*(n.temperature-20));return{R:t,inner:i,mass:s,E:r,p0:o,Ep:c,t:e}}var wA=Wa();var Xm={cut:{name:"Cut",tip:"Sweep across and up. The ball curves in flight and twists into the net.",speed:7,brush:4,side:-4,twist:32,roll:125,pitch:23,yaw:9,aim:342},reverse:{name:"Reverse cut",tip:"Sweep back the other way and brush under the ball to reverse the twist.",speed:7,brush:-1,side:4,twist:-32,roll:-55,pitch:10,yaw:-8,aim:350},drop:{name:"Drop",tip:"Ease off the swing and aim closer to the middle for a short return.",speed:4,brush:-.5,side:-.2,twist:0,roll:125,pitch:18,yaw:0,aim:265,height:650,pad:12},top:{name:"Topspin",tip:"Brush up the back of the ball. Forward rotation bends its flight down.",speed:6,brush:6,side:0,twist:0,roll:180,pitch:28,yaw:0,aim:325},side:{name:"Sidespin",tip:"Brush sideways with a small wrist turn. Aim for a nearly vertical spin axis.",speed:6,brush:.1,side:-6,twist:18,roll:0,pitch:15,yaw:13,aim:380},flat:{name:"Flat hit",tip:"Push straight through with no deliberate brush. The hand shape can still add a little spin.",speed:6,brush:0,side:0,twist:0,roll:0,pitch:17,yaw:0,aim:355}};function Za(n,t=fr()){let{name:e,tip:i,...s}=Xm[n],r={...t,start:0,lateral:0,pad:0,height:790,...s,netLoss:t.netLoss??4.3,hand:t.hand??"R",touch:t.touch??"palm",curl:t.curl??0,flick:t.flick??0,body:t.body??0,netMaterial:t.netMaterial??(t.host==="P"?"nylon":"reference"),netCount:t.netCount??31,netRadius:t.netRadius??457.2,cordDiameter:t.cordDiameter??2.5,diameter:ji(t),across:t.across??0};return t.placement&&Object.assign(r,{height:t.height,aim:t.aim}),r}function Th(n){let t=30/Math.PI;return n&&{top:t*n.wy,side:t*n.wz,twist:t*n.wx,total:t*Math.hypot(n.wx,n.wy,n.wz)}}var{min:Pd,max:jm,hypot:Id,PI:Eb,abs:UA,sqrt:NA}=Math,an=.013,Cs=(n,t,e=1)=>n.map((i,s)=>i+t[s]*e),Ab=(n,t)=>Cs(n,t,-1),qm=(n,t)=>n.map(e=>e*t),Cb=n=>Id(...n),Ym=(n,t=0,e=1)=>jm(t,Pd(e,n)),Zm=(n,t,e)=>Cs(n,Ab(t,n),e),Km={low:{name:"Low toss",apex:8,contact:78,reach:39,turn:84,power:71,brush:98,aim:-21},high:{name:"High toss",apex:64,contact:105,reach:39,turn:65,power:71,brush:82,aim:-21},roll:{name:"Dooley-inspired roll",apex:23,contact:83,reach:37,turn:94,power:66,brush:95,aim:-18},rally:{name:"Low rally",apex:8,contact:31,reach:61,turn:48,power:59,brush:66,aim:14}};function Ld(n="low"){let{name:t,...e}=Km[n];return{style:n,host:"P",shot:"cut",hand:"R",touch:"palm",phase:"down",height:180,delay:20,snap:0,angle:17,lip:!0,across:0,travel:20,...e}}function pr(n,t){let{R:e,mass:i}=Io(t),s=.5*1.225*Eb*e*e*t.cd/i,r=n.hand==="L"?-1:1,o=n.style==="rally",a=[-(o?1030:2630)+n.reach*10,0,n.contact*10],c=n.travel*.01,l=n.apex*.01,h=n.phase==="up"?l*.88:Pd(.045,l*.55);function u(x,p,d,v){let y=[],_=d*.001,M=x,S=0,E=0,R=0,w=0;for(let b=0;b<1500;b++){v&&y.push({t:w,x:E,z:R,u:M,w:S});let C=s*Id(M,S),I=M-.5*_*C*M,L=S-.5*_*(C*S+9.81),O=s*Id(I,L),T=R+_*L<=-p?Ym((-p-R)/(_*L)):1;if(E+=_*T*I,R+=_*T*L,M-=_*T*O*I,S-=_*T*(9.81+O*L),w+=_*T,T<1)break}return v&&y.push({t:w,x:E,z:R,u:M,w:S}),{t:w,x:E,samples:y}}let f,m;if(o){let x=[-1.1,0,-1.05],p=[],d=a.slice(),v=x.slice();for(let y=0;y<=175;y++){p.push({t:an-y*.001,pos:d,vel:v});let _=Cs(qm(v,-s*Cb(v)),[0,0,-9.81]);d=Cs(Cs(d,v,-1),_,5e-4),v=Cs(v,_,-.001)}f=p.reverse()}else{let x=n.phase==="down"?1:-1,p=0,d=25;for(let M=0;M<23;M++){let S=(p+d)/2;u(S,l-h,x).x-u(S,l,-1).x<c?p=S:d=S}if(d>8)throw Error("Try less horizontal travel for a rising strike, or a higher toss.");let v=u(d,l,-1,!0),y=u(d,l-h,x,!0),_=v.samples.reverse().filter(M=>M.t<Pd(0,y.t)-1e-8);x>0?_.push(...y.samples):_.push(y.samples.at(-1)),m=an-y.t,f=_.map(M=>({t:M.t+m,pos:Cs(a,[.8*(M.x-y.x),-.6*r*(M.x-y.x),M.z+l-h],1e3),vel:[.8*M.u,-.6*r*M.u,M.w]}))}function g(x){if(x<f[0].t&&!o){let M=f[0],S=jm(-.09,x-M.t);return{pos:Cs(M.pos,M.vel,1e3*S*(1+S/.18)),vel:qm(M.vel,1+S/.09)}}let p=0,d=f.length-1;for(;d-p>1;){let M=p+d>>1;f[M].t<=x?p=M:d=M}let v=f[p],y=f[d],_=Ym((x-v.t)/(y.t-v.t));return{pos:Zm(v.pos,y.pos,_),vel:Zm(v.vel,y.vel,_)}}return{at:g,path:f,center:a,apexTime:m,start:f[0].t,release:f[0].pos}}var Dd={cut:{speed:7,brush:4,side:-4,twist:32,roll:110,body:2.5,curl:5,flick:5,pad:22},reverse:{speed:7,brush:1,side:4,twist:-32,roll:-60,body:2.5,curl:5,flick:5,pad:22},drop:{speed:3,brush:0,side:-.2,twist:0,roll:120,body:1,curl:0,flick:0,pad:0},push:{speed:6,brush:-1,side:-1,twist:2,roll:108,body:1.5,curl:2,flick:1,pad:2},dooley:{speed:6.5,brush:5.5,side:-4,twist:38,roll:145,body:3,curl:6,flick:7,pad:22}},Rb={cut:{P:{R:[8.23294,15.263951],L:[8.231881,15.25928]},T:{R:[8.282747,15.442739],L:[8.282336,15.442784]}},reverse:{P:{R:[-3.05115,-11.79475],L:[-3.037267,-11.797666]},T:{R:[-2.827054,-12.862132],L:[-2.833942,-12.847724]}},drop:{P:{R:[-17.625287,3.402464],L:[-17.625492,3.40277]},T:{R:[-17.301336,3.195882],L:[-17.299655,3.196088]}},push:{P:{R:[3.068297,3.695913],L:[3.068233,3.694979]},T:{R:[2.860919,3.509069],L:[2.86062,3.508539]}},dooley:{P:{R:[19.667914,13.953144],L:[19.666481,13.950833]},T:{R:[20.211625,14.577868],L:[20.209354,14.589955]}}},Pb={cut:3.2,reverse:3.6,drop:3.3,push:4.5,dooley:3},Ib={cut:{P:{R:[4.724958,23.338971],L:[4.715909,23.332578]},T:{R:[5.331192,23.500583],L:[5.331206,23.500973]}},reverse:{P:{R:[-12.320955,-17.021939],L:[-12.320726,-17.019476]},T:{R:[-11.799647,-17.96622],L:[-11.799601,-17.965277]}},drop:{P:{R:[-16.292291,3.449991],L:[-16.292303,3.450541]},T:{R:[-15.939816,3.13922],L:[-15.937837,3.139007]}},push:{P:{R:[-2.760682,3.565176],L:[-2.760679,3.565431]},T:{R:[-2.735879,3.441524],L:[-2.736524,3.441]}},dooley:{P:{R:[13.182309,23.013085],L:[13.178123,23.037966]},T:{R:[15.141319,23.324533],L:[15.149388,23.328114]}}};function Lo(n="cut",t="P",e=t,i="R",s=17,r={}){if(!Object.hasOwn(Dd,n))throw Error("Choose cut, reverse, drop, push or dooley.");let o=n==="dooley",a=n==="push",c=r.clean??(a||o),l=a?"flat":o?"cut":n;return{...Ld(o?"roll":"low"),serveKind:n,shot:l,clean:c,host:t,ballId:e||t,hand:i,angle:s,lip:r.withLip!==!1,touch:"palm",apex:12,contact:85,reach:35,travel:20,phase:"down",aim:c?10:n==="drop"?-10:36,across:0,...o?{stance:"same"}:{},...a?{turn:60,power:54,brush:18}:{},...n==="drop"?{turn:34,power:31,brush:4}:{}}}function Jm(n="cut",t="P",e=t,i="R",s=17,r={}){let o=Lo(n,t,e,i,s,r),a=Za(o.shot,fr(t,o.ballId)),c=pr(o,a),{pos:l,vel:h}=c.at(0),[u,f]=(o.clean?Ib:Rb)[n][o.ballId][i],m=o.clean?Pb[n]:Dd[n].speed;return{...a,...Dd[n],speed:m,pitch:u,yaw:f,serveKind:n,hand:i,touch:o.touch,angle:s,withLip:o.lip,height:l[2],start:l[0],lateral:l[1],intercept:c.center,incoming:h,distance:-c.center[0],offset:0,placement:"target",aim:o.aim*10,across:o.across*10}}var Ci=[["push","Forward speed","speed",.75,1.25],["sweep","Side brush","side",-4,4],["rise","Upward brush","brush",-4,4],["snap","Wrist turn","twist",-32,32],["flex","Finger curl speed","flick",-7,5]];function $m(n,t={}){let e={...n};for(let[i,,s,r,o]of Ci){let a=t[i];Number.isFinite(a)&&a>=r&&a<=o&&(e[s]=i==="push"?e[s]*a:e[s]+a)}return e}var{min:Do,max:Ee,abs:ts,sqrt:Ud,cos:Xn,sin:qn,hypot:Lb,atan2:Qm,acos:Ja,asin:Db,PI:ja}=Math,Pe=ja/180,$e=(n,t=0,e=1)=>Ee(t,Do(e,n)),Gt=(n,t,e=1)=>n.map((i,s)=>i+t[s]*e),Je=(n,t)=>Gt(n,t,-1),Ne=(n,t)=>n.map(e=>e*t),Qi=(n,t,e)=>Gt(n,Je(t,n),e),Nd=n=>Lb(...n),Ze=(n,t=[1,0,0])=>Nd(n)>1e-9?Ne(n,1/Nd(n)):t,ei=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Rs=([n,t,e],[i,s,r])=>[t*r-e*s,e*i-n*r,n*s-t*i],Fd=(n,t)=>Gt(n,t,-ei(n,t)),Od=[0,0,1],Ub=[0,1,0],ln=(n,t,e)=>{let i=$e((n-t)/(e-t));return i*i*(3-2*i)},cn=(n,t,e,i,s)=>ln(n,t,e)-ln(n,i,s);function Uo(n,t,e){return Gt(Gt(Ne(n,Xn(e)),Rs(t,n),qn(e)),t,ei(t,n)*(1-Xn(e)))}function Ps(n,t){let e=Fd(n,t);return Ze(e,Ze(Fd(ts(t[2])>.8?Ub:Od,t)))}function Ka(n,t,e,i,s,r){let o=Je(t,n),a=Ze(o),c=Nd(o),l=$e(c,Ud(i*i+s*s+2*i*s*Xn(r*Pe)),i+s-.01),h=(i*i-s*s+l*l)/(2*l),u=Ps(e,a);return{end:Gt(n,a,l),mid:Gt(Gt(n,a,h),u,Ud(Ee(0,i*i-h*h))),error:ts(c-l),angle:Ja($e((l*l-i*i-s*s)/(2*i*s),-1,1))/Pe}}function Eh(n,t,e,i,s,r,o,a){let c=Ze(Je(s,i)),l=Ps(Je(r,i),c),h=Rs(c,l),u=a;if(!u){let g=Ja($e(ei(c,n),-1,1)),x=Ze(Rs(n,c),Ps(e,n)),p=Uo(t,x,g);u={bend:g,twist:Qm(ei(p,h),ei(p,l)),x:ei(x,l),y:ei(x,h)}}let f=u.twist*(1-.76*o),m=Uo(l,c,f);if(a){let g=Ze(Gt(Ne(l,u.x),h,u.y)),x=p=>Uo(p,g,-u.bend*(1-.86*o));n=x(c),t=x(m),e=Rs(n,t)}return{u:n,v:t,w:e,radialAxis:m,grip:u,forearmRotation:f/Pe,wristBend:Ja($e(ei(n,c),-1,1))/Pe,wristFlexion:Qm(ei(e,c),ei(n,c))/Pe,wristDeviation:Db($e(ei(t,c),-1,1))/Pe}}function Nb(n,t,e,i,s,r,o){let a=e===-1,c=cn(i,-.157,.057,.135,.37),l=ln(i,-.355,-.17),h,u,f;r==="same"?(h=a?[-19,-282,0]:[-378+312*o,251-105*o,142*qn(ja*o)],u=a?-13+7*c:28-23*c-22*o,f=a?0:29*c+13*qn(ja*o)):r==="square"?(h=[-92,e*263,0],u=e*13+5*c,f=a?8*c:0):r==="power"?(h=a?[-514,-163,0]:[-22,163,0],u=a?-65+34*c:-3+4*c,f=a?31*c:0):r==="rp"?(h=a?[-202,-218,0]:[-33,218,0],u=a?-23+19*c:9,f=a?16*c:0):r==="classic"?(h=a?[-437,-246,0]:[-181+165*l,95+163*l,37*qn(ja*l)],u=a?-37+17*c:12-9*l,f=a?22*c:5*(1-l)):(h=[a?-302:-32,212+e*(s?254:207),0],u=a?-20:9,f=0);let m=u*Pe,g=f*Pe,x=[Xn(m),qn(m),0],p=Gt([-n,0,0],h,t),d=Gt(Ne(x,Xn(g)),Od,-qn(g)),v=Gt(Ne(Od,Xn(g)),x,qn(g)),y=Gt(p,d,-280*t);return{ankle:Gt(Gt(y,d,72*t),v,75*t),heel:y,toe:p,axis:d,grounded:p[2]<.001}}function Fb(n,t,e){let{upper:i,fore:s}=t,r=n[2],o=Ze(Je(r.goal,r.shoulder)),a=Ps([-.72,-1,-.5],o),c=1/0,l=a;for(let h=-180;h<180;h+=4){let u=Uo(a,o,h*Pe),f=0,m;for(let{goal:g,shoulder:x,u:p,v:d,w:v,weight:y}of n){let{mid:_,end:M,angle:S}=Ka(x,g,u,i,s,150),E=Eh(p,d,v,_,M,x,0),[R,w,b]=Ne(Je(_,x),329/i);if(e&&(f+=e*y*((Ee(0,_[0]-g[0]+25)/21)**2+(Ee(0,b+50)/23)**2)),f+=y*((Ee(0,E.wristBend-55)/12)**2+(Ee(0,ts(E.wristDeviation)-21)/8)**2+(Ee(0,ts(E.forearmRotation)-85)/12)**2+(Ee(0,w+5)/55)**2+(Ee(0,b-5)/50)**2+(Ee(0,-10-R)/125)**2+(Ee(0,S-95)/20)**2+(Ee(0,15-S)/10)**2+(m==null?0:(Ee(0,ts(E.forearmRotation-m)-26)/7)**2)),f>c)break;m=E.forearmRotation}f<c&&(c=f,l=u)}return l}function t0(n,t,e){if(t<=n[0][0])return n[0][1];for(let i=1;i<n.length;i++){let[s,r]=n[i];if(t>s)continue;let[o,a]=n[i-1],c=s-o,l=$e((t-o)/c),[h,u]=n[i-2]??[o,a],[f,m]=n[i+1]??[s,r],g=i===1?t>0?Ne(e,c):[0,0,0]:Ne(Je(r,u),c/(s-h)),x=i===n.length-1?t<0?Ne(e,c):[0,0,0]:Ne(Je(m,a),c/(f-o)),p=Qi(a,r,l*l*(3-2*l));return Ze(Gt(Gt(p,g,l*(1-l)**2),x,l*l*(l-1)))}return n.at(-1)[1]}function Ob(n,t,e,i,s){let r=(x,p,d)=>[x,Ze(p),Ze(d)],o=i==="reverse",a=i==="drop",c=[e.t,e.upper,e.fore],l=i==="push"?t<0?[r(-.47,[.13,-.41,-.9],[.89,.32,.24]),r(-.28,[-.23,-.51,-.84],[.82,.18,.53]),r(-.116,[.2,-.64,-.78],[.83,.51,.19]),r(-.049,[.67,-.5,-.54],[.39,.85,-.41]),c]:[c,r(.093,[.89,.04,-.47],[.97,.31,-.22]),r(.199,[.78,.24,-.58],[.98,.25,.14]),r(.38,[.4,-.11,-.86],[.9,.37,.1]),r(.62,[.18,-.23,-.978],[.53,.14,-.86])]:i==="dooley"?t<0?[r(-.47,[.29,-.44,-.82],[.91,.36,.11]),r(-.276,[-.19,-.92,-.21],[.87,.26,.49]),r(-.168,[.21,-.91,.24],[.82,.53,.17]),r(-.092,[.56,-.84,.08],[.69,.65,.39]),r(-.042,[.79,-.56,-.21],[.11,.95,-.29]),c]:[c,r(.081,[.96,.32,-.36],[.48,.81,-.47]),r(.177,[.42,.86,-.29],[-.26,.94,.41]),r(.272,[.16,.99,-.03],[-.82,.28,.54]),r(.414,[.56,.31,-.71],[.67,.66,-.15]),r(.62,[.18,-.23,-.978],[.53,.14,-.86])]:t<0?[r(-.47,[.33,-.37,-.92],[.87,.39,.24]),r(-.295,[-.18,-.95,-.26],[.57,-.1,.87]),r(-.165,[.35,-.94,.15],[.74,.55,.57]),r(-.112,[.7,-.72,-.06],o?[.68,-.2,.79]:[.24,.52,.84]),r(-.064,o?[.42,-.45,-.85]:[.87,-.43,-.25],o?[.56,-.74,.22]:[-.19,.53,.87]),r(-.032,o?[.23,-.25,-.95]:[.95,-.22,-.26],o?[.52,-.85,.07]:[-.4,.86,-.28]),c]:[c,r(.075,o?[.89,.17,-.45]:[.8,.53,-.32],o?[.91,.34,-.17]:[.25,.91,a?-.38:-.21]),r(.154,a||o?[.76,.68,-.39]:[.16,.94,-.3],a?[.33,.91,-.36]:o?[.22,.95,.11]:[-.58,.61,.68]),r(.251,a?[.65,.42,-.57]:o?[.53,.76,-.29]:[.16,.98,.045],a?[.55,.82,-.04]:o?[-.21,.78,.7]:[-.65,.27,.85]),r(.402,[.53,.22,-.85],[.83,.49,-.27]),r(.62,[.18,-.23,-.978],[.53,.14,-.86])],h=t0(l.map(([x,p])=>[x,p]),t,e.dU),u=t0(l.map(([x,,p])=>[x,p]),t,e.dF),f=$e(Ja($e(ei(h,u),-1,1))/Pe,5,150),m=Gt(n,h,s.upper),g=Gt(Ne(h,Xn(f*Pe)),Ps(u,h),qn(f*Pe));return{mid:m,end:Gt(m,g,s.fore),angle:f,error:0}}function e0(n,t,{feed:e,hand:i,hit:s,drive:r,R:o}){let a=n.height/180,c=n.hand==="R"?1:-1,l=n.style==="rally",h=t.serveKind??n.serveKind??n.shot,u=!l&&(n.style==="roll"||h==="dooley"),f=Number.isFinite(n.netTime)?Ee(.16,n.netTime+.016):.65,m=!l&&(u||["cut","reverse","drop","push"].includes(h)),g=l?"rally":u?"same":["square","power","same","rp"].includes(n.stance)?n.stance:m?"classic":"neutral",x=g==="same",p=g==="square",d=g==="power",v=g==="rp",y=h==="reverse",_=h==="drop",M=h==="push",S=$e((n.contact-85)/20,-1,1),R=!m&&!l&&t.roll>110&&t.roll<145?$e((107-n.contact)/20,.35,1):0,w=l?1030:2630+112*a*R,b=c===1?"right":"left",C=it=>[it[0],c*it[1],it[2]],I=it=>Ne(it,a),L=Number.isFinite(n.armSpan)?$e(n.armSpan,n.height*.95,n.height*1.05):n.height,O=a+(L-n.height)*5/606,T=Ee(0,(n.height-L)*5),N=(n.height-180)*10,V={upper:329*O,fore:277*O,thigh:445*a,shin:434*a},U=m?_?.04:.036:.058,X=i.pose(0),k=i.pose(U),J=it=>C(i.pose(it).u),tt=Ze(Gt(J(s-.009),J(s+.009))),ot=m?((y?515:_?-87:-108)+(x?178:p?42:v?15:0)+(u?39:0))*a:70*a*R+(t.roll<0?145:t.roll>55?l?-265:-182:0)*a,et=(l?118:u?55:t.roll<60?124:85)*a*$e((1080-n.contact*10)/290,.35,1),Y,B,H,j,nt;function K(it,Et=!1){let D=it-s,pt=cn(D,-.38,-.17,-.15,.06),lt=cn(D,-.185,m?.062:.013,.091,.34),xt=cn(D,-.153,.021,.103,.36),{activation:yt,command:$t}=r(n,it),Ct=t.body*.215,It=ln(D,.162,.53),ie=cn(D,.064,.224,.265,.53),ue=cn(D,-.46,-.226,-.171,.018),F=ln(D,-.232,.076),A=m?((x?-10+34*F-5*ue-16*It:p?-5+13*F-8*ue-8*It:v?-14+25*F-5*ue-11*It:d?-43+56*F-6*ue-29*It:-28+43*F-13*It)+(_||M?4:p?7:14)*ie)*Pe:Ct*.68*(ln(D,-.252,.091)-.683-.24*It),Z=t.serveKind?_?64:M?51:u?87:74:$e(44+t.body*10,40,83),rt=m?(-47+Z*ln(D,-.144,.168)-21*It+(_||M?6:22)*ie+(x?13+14*It-12*ue:p?14*(1-ie)-6*ue:d?-14*ue-4:v?7*(1-ie)-5*ue:0)+(M?9*(1-ie):0))*Pe:Ct*(ln(D,-.183,.144)-.593-.36*It)-10*Pe*R*(1-It),at=1-ln(it,e.start,e.start+.155),st=m?(22+(14-8*S+(y?5:0))*lt+8*pt+(y?8:4)*at-5*It-17*ie)*Pe:((l?61:28)+(l?13:9)*lt+4*pt+$e((l?310:930)-n.contact*10,-220,240)*.052-(l?12:8)*It)*Pe,Ft=cn(D,-.222,.096,.134,.407),gt=m?-(y?.23:u?.29:x?.21:.135)*(x?Ft:xt)+(u?.105*ie:0)-(y?(x?.27:p?.076:v?.042:0)*at:0):-.083*lt+.045*It,Rt=[qn(st),qn(gt)*Xn(st),Xn(gt)*Xn(st)],Nt=[0,Xn(gt),-qn(gt)],mt=Rs(Nt,Rt),St=Uo(Nt,Rt,rt),Vt=Rs(St,Rt),At=m?cn(D,-.277,.12,.14,.52):cn(D,-.247,.018,.095,.52),vt=(m?cn(D,-.009,.14,.195,.53):cn(D,-.102,.076,.155,.53))*n.power/100,Wt=cn(D,-.38,-.17,-.053,.149),G=cn(D,-.314,.138,.165,.52),ft=u?ln(it,f,f+.279):0,ut=m?Gt([-w,0,0],I([-435+129*At+84*It+(32+26*S+(y?14:0))*lt,-52+99*(x?G:At)-9*It-(y?94:0)*at,818-27*Wt-((y?31:19)-51*S)*lt+24*vt+19*It-((y?29:-8)+$e(-S)*110)*at])):Gt([-w,0,0],I([-348+136*At,195+54*At,(l?608:818)-51*pt+32*vt+(l?116:20)*It])),Pt=x?[-10+(y?12:u?-34:-33)*At,64-233*G-(y?120*at:0),-8*Wt+16*vt-(y?52*at:0)]:p?[47-(y?56:93)*At,41-86*At,-16*Wt-10*lt-(y?46*at:0)]:v?[16-(y?20:38)*At,23-42*At,-5*pt+3*vt-(y?18*at:0)]:d?[-55+50*At,-17+22*At,-39*Wt+6*vt-18*at]:null;if(Pt)for(let Fe=0;Fe<3;Fe++)ut[Fe]+=a*Pt[Fe];m&&(ut[0]+=T*lt*.8,ut[2]-=T*(1.12*at+.37*lt)+(y?a*52*lt:0),ut[2]-=N*(N>0?.53*at+.37*lt:(u?.32:.19)*lt),u&&(ut[0]+=a*64*ft,ut[1]-=a*(103*qn(ja*ft)+56*ft))),ut[1]+=ot,m||(ut[2]-=et*(.35+.65*lt));let dt=[-1,1].map(Fe=>Nb(w,a,Fe,D,l,g,ft)),ct=[-qn(A),Xn(A),0];for(let[Fe,Qe]of dt.entries()){for(let ko of[Qe.ankle,Qe.heel,Qe.toe])ko[1]+=ot;let Us=Je(Gt(ut,ct,(2*Fe-1)*94*a),Qe.ankle),br=V.thigh**2+V.shin**2+2*V.thigh*V.shin*Xn(10*Pe),Sr=Qe.ankle[2]+Ud(Ee(0,br-Us[0]**2-Us[1]**2)),wr=Ee(0,12-ts(ut[2]-Sr));ut[2]=Do(ut[2],Sr)-wr*wr/48}let Lt=Gt(ut,Rt,501*a),Xt=Gt(Lt,Rt,61*a),de=Gt(Xt,Ze(Gt(Rt,[.4,0,.86])),126*a),le=Ze(Je(C(e.at(Do(it,s)).pos),de)),ni=Ze(Qi([1,-.18,-.34],le,.51*(1-ln(D,.02,.16)))),Yn=Gt(de,ni,102*a),In={hip:ut,chest:Lt,neck:Xt,head:de,nose:Yn,activation:yt,command:$t,height:n.height*10,striking:b,stance:g,armSpan:L,planted:p?"both":x?b:c===1?"left":"right",showHand:!1,lean:Ja($e(Rt[2],-1,1))/Pe,rotation:c*rt/Pe,pelvicRotation:c*A/Pe,bank:c*gt/Pe,spineBow:$e(st/.92)*.038,spineTwist:c*(A-rt),chestFront:C(Vt),chestLeft:Ne(C(St),c)},Li=it<0?.022*Math.tanh(it/.022):Do(U,it),ii=it===0?X:it>=U?k:i.pose(Li),[Ls,vr,Di]=[ii.u,ii.v,ii.w].map(C),zo=Gt(Ne(Ls,-59),Di,23),Ds=cn(it,-.143,0,.058,.301),Mr=1-cn(it,-.12,0,U,.196);for(let Fe of[-1,1]){let Qe=Fe===-1,Us=Gt(ut,ct,Fe*94*a),{ankle:br,heel:Sr,toe:wr,axis:ko,grounded:P}=dt[Qe?0:1],q=Ka(br,Us,Gt(ko,[.28,Fe*.14,0]),V.shin,V.thigh,148),$=Qe?-15+43*xt:20-41*xt,Q=Qe?-7*pt+12*ln(D,0,.144):7*xt-(m?74*at:0),W=Gt(Gt(Gt(Lt,St,Fe*a*191),Vt,a*$),Rt,a*Q),ht,bt;if(Qe&&m){if(ht=Gt(Ne(C(ii.center),1e3),zo),Et)return{goal:ht,shoulder:W,u:Ls,v:vr,w:Di};bt=Y}else if(Qe){let ve=Gt(Ne(C(ii.center),1e3),zo),hn=Gt(W,I([114,-284,101])),De=Gt(W,I([316,303,18])),Ln=Gt(W,I([235,-105,-423])),Me=Qi(hn,Qi(De,Ln,ln(D,.26,.582)),ln(D,-.06,.044));ht=Qi(Me,ve,Ds);let un=Ze(Je(ht,W)),dn=Ps([-.78,-1.34,-.45+.53*cn(it,-.42,-.21,-.112,-.042)],un),tn=Fd(Ne(tt,-1),un);if(bt=Gt(dn,tn,.93*Ds),!Y){let en=1/0;for(let ns=-180;ns<180;ns+=4){let xi=Uo(dn,un,ns*Pe),{mid:Zd,end:T0,angle:E0}=Ka(W,ht,xi,V.upper,V.fore,150),Bh=Eh(Ls,vr,Di,Zd,T0,W,0),[A0,C0,jd]=Je(Zd,W).map(R0=>R0/a),Kd=(Ee(0,Bh.wristBend-55)/13)**2+(Ee(0,ts(Bh.wristDeviation)-20)/(6+R))**2+(Ee(0,ts(Bh.forearmRotation)-80)/9)**2+(Ee(0,C0+20)/50)**2+(Ee(0,jd-50)/70)**2+R*(((jd+132)/45)**2+((A0-240)/40)**2)+.4*(E0/130)**2+.35*(ns/120)**2;Kd<en&&(en=Kd,Y=xi)}}bt=Qi(dn,Y,cn(it,-.121,-.025,.035,.183))}else{let ve=Gt(C(e.at(Do(it,e.start)).pos),[-91,48,-o*1e3-35]),hn=m?Gt(W,I([52-157*lt-96*ie,238+123*xt-94*ie,-195-98*It+136*ie+(u?226*xt:0)])):Gt(W,I([64-218*lt,328+91*xt,-147-73*It])),De=Ee(0,it-e.start),Ln=Gt(ve,C(e.path[0].vel),1e3*De*Math.exp(-De/.04));ht=l?hn:Qi(Ln,hn,ln(De,0,Do(.207,-e.start+.005))),bt=[-.82,.94,-.88]}let Dt=Qe&&m&&(it<0||it>U),Tt=Dt?Ob(W,it,it<0?j:nt,u?"dooley":h,V):Ka(W,ht,bt,V.upper,V.fore,150),Bt=Tt.end,Ht=Tt.mid,Ot=Ze(Je(Bt,Ht)),jt=l?1:ln(it-e.start,0,.14),oe=Ze(Qi([.88,-.42,.16],Ot,jt)),_e=Ps(Qi([0,0,-1],[-.7,.3,-.4],jt),oe),fe=it<0?B:it>U?H:null;if(Dt){let ve=it<0?j:nt,hn=it-ve.t,De=hn*Ee(0,1-ts(hn)/.009)**2;fe=Object.fromEntries(Object.keys(fe).map(Ln=>[Ln,fe[Ln]+De*ve.dGrip[Ln]]))}let te=Qe?Eh(Ls,vr,Di,Ht,Bt,W,Mr,fe):{u:oe,w:_e,v:Rs(oe,_e),radialAxis:Ps(Rs(oe,_e),Ot)},kt=Gt(Ne(te.u,-59),te.w,23),ye={center:Ne(C(Je(Bt,kt)),.001),u:C(te.u),v:C(te.v),w:C(te.w),sign:-Fe*c};if(Qe){it===0&&(B=te.grip),it===U&&(H=te.grip),In.palm={...ii,...ye},!ii.bones&&Mr>0&&(In.palm.bones=go("palm",Mr*.29,0)),In.reachError=Tt.error;for(let ve of["wristBend","wristFlexion","wristDeviation","forearmRotation"])In[ve]=te[ve]}else In.freePalm={...ye,bones:go("palm",.33-.2*jt,0)},In.tossError=Tt.error;let se={shoulder:W,elbow:Ht,wrist:Bt,hand:Gt(Bt,te.u,179),hip:Us,knee:q.mid,ankle:br,toe:wr,heel:Sr,radialAxis:te.radialAxis};In[Qe?b:c===1?"left":"right"]={...Object.fromEntries(Object.entries(se).map(([ve,hn])=>[ve,C(hn)])),kneeAngle:q.angle,elbowAngle:Tt.angle,legError:q.error,grounded:P}}for(let Fe of["hip","chest","neck","head","nose"])In[Fe]=C(In[Fe]);return In}if(m){let it=u?1-ln(t.roll,125,145):Number(M||g!=="classic");Y=Fb([0,.008,s,.018,.023,.028,U].map((pt,lt)=>({...K(pt,!0),weight:[.25,.52,1,.95,.82,.68,.25][lt]})),V,it);let Et=pt=>{let{shoulder:lt,elbow:xt,wrist:yt}=K(pt)[b],{u:$t,v:Ct,w:It}=K(pt,!0),ie=Eh($t,Ct,It,C(xt),C(yt),C(lt),0).grip;return{t:pt,upper:Ze(C(Je(xt,lt))),fore:Ze(C(Je(yt,xt))),grip:ie}},D=pt=>{let lt=pt===0?1e-4:-1e-4,xt=Et(pt),yt=Et(pt+lt);return{...xt,dU:Ne(Je(yt.upper,xt.upper),1/lt),dF:Ne(Je(yt.fore,xt.fore),1/lt),dGrip:Object.fromEntries(Object.keys(xt.grip).map($t=>[$t,(yt.grip[$t]-xt.grip[$t])/lt]))}};j=D(0),nt=D(U)}else K(s),K(0),K(U);return{feed:e,at:K}}var{abs:JA,min:s0,max:$a,hypot:zb,sqrt:r0,exp:n0}=Math,Ah=(n,t)=>n.map((e,i)=>e-t[i]),kb=(n,t)=>n.map(e=>e*t),Vb=n=>zb(...n),Hb=(n,t=0,e=1)=>$a(t,s0(e,n)),Gb=[["legs","Knee extensors",-225,-54],["hips","Hip extensors",-173,-34],["core","Obliques",-131,-17],["shoulder","Shoulder rotators",-98,-8],["elbow","Elbow extensors",-78,0],["wrist","Wrist & fingers",-56,3]];function Qa(n,t){let e=(t-an)*1e3,i={},s={};for(let[r,,o,a]of Gb){let c=r==="wrist"?n.snap:0,l=o+c,h=a+c,u=e-n.delay,f={wrist:n.brush,core:n.turn,hips:(n.turn+n.power)/2}[r]??n.power;s[r]=e>=l&&e<h?f/100:0,i[r]=f/100*(1-n0(-$a(0,s0(u,h)-l)/10))*n0(-$a(0,u-h)/40)}return{command:s,activation:i}}function i0(n){let t=Qa(n,an).activation,e=Qa(n,an-.072).activation;return{arm:(.18*e.legs+.17*e.hips+.37*t.shoulder+.28*t.elbow)*r0(n.height/180),hand:.8*t.wrist+.2*t.elbow,wrist:t.wrist,body:t.core}}function Wb(n){let t=[n.serveKind,n.host,n.ballId||n.host,n.hand,n.angle,{withLip:n.lip,clean:n.clean}],e=$m(Jm(...t),n.variation),i=Lo(...t),s=i0(i),r=i0(n),{center:o,at:a}=pr(n,e),{pos:c,vel:l}=a(0),h=m=>r[m]/s[m],u={...e,speed:e.speed*h("arm"),body:e.body*h("body"),brush:e.brush*h("hand"),side:e.side*h("hand"),twist:e.twist*h("wrist"),flick:e.flick*h("wrist"),height:c[2],start:c[0],lateral:c[1],intercept:o,incoming:l,distance:-o[0],aim:n.aim*10,across:n.across*10},f=i.stance||(n.serveKind==="dooley"?"same":"classic");if(n.stance&&n.stance!==f||n.height!==180||n.armSpan&&n.armSpan!==n.height){let m=function(v){let y=tc(v,u),_=M=>{let S=y.at(M);return S[S.striking].shoulder};return kb(Ah(_(an+.005),_(an-.005)),.1)},g=m(n),x=m({...n,stance:f,height:180,armSpan:180}),p=Hb((n.armSpan||n.height)/n.height,.95,1.05),d=Ah(Ya(u,Io(u).R).pose(an).velocity,x);u.carrier=Ah(g,x).map((v,y)=>v+d[y]*(p-1)*1800/(2*606))}return u}function o0(n){if(!n.serveKind)return!0;let t=Lo(n.serveKind,n.host,n.ballId||n.host,n.hand,n.angle,{clean:n.clean});return n.aim!==t.aim||n.across!==0||!!n.retarget}function a0(n){if(n.serveKind)return Wb(n);let t=Za(n.shot,fr(n.host,n.ballId??n.host)),e=Qa(n,an).activation,i=Qa(n,an-.072).activation,s=n.height/180,r=n.style==="rally",o=n.style==="roll",a=(.18*i.legs+.17*i.hips+.37*e.shoulder+.28*e.elbow)*r0(s),c=.8*e.wrist+.2*e.elbow,l=pr(n,t),{pos:h,vel:u}=l.at(0);return{...t,hand:n.hand,touch:n.touch,curl:n.touch==="palm"?0:9,flick:n.touch==="palm"?0:6*e.wrist,body:e.core*(o?4.7:3.4),speed:t.speed*a*1.29,brush:t.brush*c*1.16,side:t.side*c*1.16,twist:t.twist*e.wrist*1.05,roll:r?{cut:98,top:65,drop:65}[n.shot]??t.roll:t.roll,height:h[2],start:h[0],lateral:h[1],intercept:l.center,incoming:u,distance:-l.center[0],offset:0,placement:"target",aim:n.aim*10,across:n.across*10,withLip:n.lip,angle:n.angle}}function tc(n,t,e){let i=Io(t).R;return e0(e?{...n,netTime:e}:n,t,{feed:pr(n,t),hand:Ya(t,i),hit:an,drive:Qa,R:i})}function Bd(n,t){let e=tc(n,t.q,t.entry?.time),i=t.strikeStart,s=t.handExit,r=e.at(e.feed.start),o=e.at(i?.time??an),a=n.style==="rally"?0:r.tossError,c=0;for(let u=0;u<=10;u++){let f=e.at((i?.time??an)+u*((s?.time??an)-(i?.time??an))/10);a=$a(a,f.left.legError,f.right.legError,f.reachError),c=$a(c,f.wristBend)}let l=i?Vb(Ah([i.x*1e3,i.y*1e3,i.z*1e3],e.feed.release)):0,h=[];return a>2&&h.push("Reach is short by "+Math.ceil(a/10)+" cm. Move contact closer or adjust its height. The ball solve assumes the requested hand path."),c>90&&h.push("The hand bends over 90\xB0 from the forearm. Try changing height or spin."),n.style!=="rally"&&l<100&&h.push("Less than 10 cm from toss to strike. Add toss travel."),t.entry||h.push("No net contact. Try a higher strike or move the aim toward center."),t.flight||h.push("No clean flight to landing was resolved."),t.handClear!=null&&t.handClear<0&&h.push("Hand passes below the net plane. Raise contact."),{contact:o,error:a,bend:c,distance:l,warnings:h,valid:!h.length}}var ec={cut:"Cut",reverse:"Reverse cut",drop:"Drop",push:"Push",dooley:"Dooley roll"},gr={classic:"Opposite step",square:"Square \xB7 either hand",rp:"RP \xB7 staggered",power:"Power",same:"Same side"},Ri={height:["Height",150,205,180," cm"],spanDelta:["Arm span vs. height",-7,7,0," cm"],mass:["Body mass",45,120,75," kg"],mobility:["Motion range",80,120,100,"%"],capacity:["Moment capacity",80,120,100,"%"]},mr={push:1,sweep:0,rise:0,snap:0,flex:0},No=n=>n==="dooley"?"same":"classic",nc=n=>["dooley","push"].includes(n)?"net":"edge",zd=n=>({mass:n.mass??75,flex:(n.mobility??100)/100,strength:(n.capacity??100)/100});function c0(n){return Object.fromEntries(Object.entries(Ri).map(([t,[,e,i,s]])=>{let r=Number(n.get(t));return[t,n.has(t)&&Number.isInteger(r)&&r>=e&&r<=i?r:s]}))}function Xb(n,t){for(let[e,[,,,i]]of Object.entries(Ri))n[e]=t[e]??i;return n.armSpan=n.height+n.spanDelta,n}function qb(n){return!!n.clean&&(n.stance!==No(n.serveKind)||n.height!==180||n.spanDelta!==0||Ci.some(([t])=>(n.variation?.[t]??mr[t])!==mr[t]))}function kd(n){let{set:t,hand:e,serve:i,angle:s,ballId:r,lipOn:o}=n,a=(n.target??nc(i))==="net",c=Xb(Lo(i,t,r||t,e,s,{withLip:o,clean:a}),n);return c.clean=a,c.stance=i==="dooley"?"same":n.stance||No(i),c.across=n.across||0,c.variation=Object.fromEntries(Ci.map(([l])=>[l,n[l]??mr[l]])),c.retarget=qb(c),{s:c,q:a0(c),aim:o0(c)}}function l0(n){return n.planted==="both"?n[n.striking]:n[n.planted||(n.striking==="right"?"left":"right")]}function Vd(n){let t=n.entry,e=n.endState;if(!t||!e||!n.flight)return{};let i=180/Math.PI,s=(r,o)=>Math.atan2(o,r)*i;return{turn:s(t.vx*e.vx+t.vy*e.vy,t.vx*e.vy-t.vy*e.vx),pitch:s(Math.hypot(e.vx,e.vy),e.vz),lateral:n.flight.y,range:n.flight.range,peak:n.flight.apex,speed:Math.hypot(e.vx,e.vy,e.vz)}}var gi=n=>document.getElementById(n),Le=(n,t=0)=>Number.isFinite(n)?n.toFixed(t):"\u2014",Ch=(n,t=0)=>(n>0?"+":"")+Le(n,t);function Hd(n,t,e,i,s,r,o){let a=document.createElement("label");a.className="slider bioRange",a.innerHTML="<span>"+e+'<output id="number-'+t+'" for="'+t+'"></output></span><input type="range" id="'+t+'" min="'+i+'" max="'+s+'" step="1">',gi(n).append(a);let c=gi(t);c.oninput=()=>gi("number-"+t).textContent=c.value+r,c.onchange=()=>o(t,+c.value)}function u0(n,t=!0){let e=Object.entries(Ri).filter(([i])=>t||i!=="height");for(let[i,[s,r,o,,a]]of e)Hd("bodyInputs",i,s,r,o,a,n);return gi("stance").replaceChildren(...Object.entries(gr).map(([i,s])=>new Option(s,i))),gi("stance").onchange=()=>n("stance",gi("stance").value),i=>{for(let[r,[,,,o]]of e)gi(r).value=i[r]??o,gi(r).oninput();let s=i.serve==="dooley"||i.style==="roll"||i.serveKind==="dooley";gi("stance").disabled=s,gi("stance").value=s?"same":i.stance||"classic"}}function h0(n,t){return'<div class="bioTable"><table><thead><tr>'+n.map(e=>'<th scope="col">'+e+"</th>").join("")+"</tr></thead><tbody>"+t.map(([e,...i])=>'<tr><th scope="row">'+e+"</th>"+i.map(s=>"<td>"+s+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>"}var Pi=n=>Le(n)+"\xB0",Yb={cut:"The upper palm meets the ball first. The hand sweeps up and across, rolling the contact toward the index and middle fingers.",reverse:"The elbow takes a lower path. The palm turns the other way and the ring and little fingers finish the reverse brush.",dooley:"The hitting side steps forward. The trunk bends toward that hip and the hand wraps up the side of the ball. Compare the landing with the incoming angle.",drop:"The toss stays familiar. A shorter forward stroke and less sideways sweep let the ball fall sooner.",push:"The forearm carries the palm through the center of the ball. Less tangential motion keeps the spin down."};function d0(n,t,e,i,s){let r=gi("bodyReport"),o=new Set(Array.from(r.querySelectorAll("details[open]"),b=>b.dataset.section));r.replaceChildren();let a=(b,C)=>{let I=document.createElement("details");return I.open=o.has(b),I.dataset.section=b,I.innerHTML="<summary>"+b+"</summary>"+C,r.append(I),I},c=e.at(t.strikeStart.time),l=c[c.striking],h=md(n,t,e,zd(n)),u=Vd(t);if(!h.joints.length){r.textContent=h.warnings.join(" ");return}let f=Bd(n,t),m=c.planted==="both"?"Both feet set":(c.planted==="right"?"Right":"Left")+" foot forward",g=[...new Set([...f.warnings,...h.warnings])];h.demand>1&&g.push("The estimated joint moment exceeds the selected reference."),(t.stats[2].peak||t.stats[3].peak)&&g.push("This shot reaches the frame or lip. Try the net target for a serve comparison."),r.innerHTML='<p class="bioTitle">'+m+" \xB7 "+c.striking+" hand</p><p>"+(Yb[n.serveKind]||"Track the striking shoulder from preparation to follow-through.")+'</p><div class="bioStages"></div><p class="bioStep"></p>'+(g.length?'<p class="bioWarning"></p>':""),g.length&&(r.querySelector(".bioWarning").textContent=g.join(" "));let x=t.strikeStart.time+h.peakMs*.001,p=[["Load",t.strikeStart.time-.12,"The support ankle, knee and hip share the bend. The soleus controls the shin while the quadriceps and gluteals help control the descent."],["Turn",t.strikeStart.time-.048,"The pelvis turns under the ribs. The obliques transmit the turn while the back extensors control forward lean. Watch the shoulder blade travel with the arm."],["Brush",x,"The rotator cuff helps center the shoulder as the forearm rotates. The palm angle sets the direction of the push. Sliding and sticking at the pads change spin."],["Finish",t.handExit.time+.105,"After release the hand cannot add any more spin. Watch the trunk and elbow absorb the motion as the arm crosses or folds."]];function d(b,C){let[,I,L]=p[b],O=e.at(I);r.querySelectorAll(".bioStages button").forEach((T,N)=>T.setAttribute("aria-pressed",String(b===N))),r.querySelector(".bioStep").textContent=L+" Knee "+Pi(l0(O).kneeAngle)+" \xB7 elbow "+Pi(O[O.striking].elbowAngle)+" \xB7 wrist "+Pi(O.wristBend)+".",C&&i(I)}p.forEach(([b],C)=>{let I=document.createElement("button");I.textContent=b,I.onclick=()=>d(C,!0),r.querySelector(".bioStages").append(I)}),d(2,!1),a("From the feet to the fingers","<p>At first contact the trunk leans "+Pi(c.lean)+" forward and "+Pi(Math.abs(c.bank))+" sideways. The elbow bends "+Pi(l.elbowAngle)+". The palm faces "+Pi(Math.abs(t.q.yaw))+" across the court and "+Pi(Math.abs(t.q.pitch))+(t.q.pitch<0?" up":" down")+".</p><p>Largest pelvis-to-ribs turn "+Pi(h.turnDeg)+" \xB7 maximum wrist bend during contact "+Pi(h.wristDeg)+".</p>"+h0(["Segment","Peak rate","From touch"],h.timing.map(b=>[b.name,Le(b.speed)+"\xB0/s",Ch(b.ms,1)+" ms"]))+"<p>Rates follow each segment\u2019s direction. They omit rotation around its own axis. Negative times come before first touch. Fast changes near the contact animation can exaggerate these estimates.</p>"+(t.flight&&t.entry?"<p>The ball leaves the set "+Le(u.pitch,1)+"\xB0 above horizontal. Its heading changes "+Ch(u.turn,1)+"\xB0 from entry. It lands "+Le(Math.abs(u.lateral),2)+" m "+(u.lateral<0?"right":"left")+" of the centerline from the server\u2019s view.</p>":"")),a("Joint forces, ground and spine","<p>Ball on hand peaked at "+Le(h.force)+" N over a "+Le(h.contactMs,1)+" ms contact. The table shows net joint reactions and moments averaged as vectors over "+Le(h.windowMs)+" ms. These estimates include the moving segments and the ball.</p>"+h0(["Joint","Net force","Net moment"],h.joints.map(b=>[b.name,Le(b.force)+" N",Le(b.moment,1)+" N\xB7m"]))+"<p>Combined ground reaction for both feet is "+Le(h.ground.vertical)+" N upward and "+Le(h.ground.horizontal)+" N horizontally. The implied horizontal-to-vertical ratio is "+(h.ground.vertical>0?Le(h.ground.horizontal/h.ground.vertical,2):"unresolved")+". Large ratios can indicate unrealistic braking or slip.</p><p>At the trunk base, the net axial component is "+Le(Math.abs(h.spine.axial))+" N, shear "+Le(h.spine.shear)+" N and twist "+Le(Math.abs(h.spine.twist),1)+" N\xB7m. The discs, facet joints, ligaments and co-contracting muscles share that load. Individual disc pressures remain unknown.</p><p>Estimated motion demand is "+Le(h.range*100)+"% of your range reference. The largest moment uses "+Le(h.demand*100)+"% of the selected reference. These ratios help compare poses only.</p>");let v=a("Muscle paths and stabilizers",'<p>Choose a region and tap a path to trace it on the player. Arrows point inward along the line of pull. Scrub to see the length change. The figures below show how each path lengthens (+) or shortens (\u2212) from 120 ms before touch to peak contact. A lengthening muscle can still be active. Tendons and ligaments are included as geometric paths.</p><select aria-label="Region"></select><div class="pathReport"></div>'),y=v.querySelector("select"),_=[...new Set(h.paths.map(b=>b.group))];y.replaceChildren(..._.map(b=>new Option(b,b))),y.value=_.includes("Hand")?"Hand":_[0],y.onchange=()=>{v.querySelector(".pathReport").innerHTML=h.paths.filter(C=>C.group===y.value).map(C=>'<button type="button" class="pathLink"><strong>'+C.name+" \u2197</strong> \xB7 "+C.role+"<br>"+Le(C.length)+" mm path \xB7 "+Ch(C.change,1)+" mm change \xB7 "+Ch(C.rate)+" mm/s</button>").join("")+"<p>Anchor-to-anchor geometry cannot measure fiber tension, tendon strain or ligament forces.</p>";let b=h.paths.filter(C=>C.group===y.value);v.querySelectorAll("button.pathLink").forEach((C,I)=>C.onclick=()=>{i(x),s(b[I])})},y.onchange();let M=h.joints[0].flexion,S=h.paths.filter(b=>b.axisArm!=null&&b.name.startsWith("Wrist")),E=S.find(b=>b.axisArm*M>0),R=S.find(b=>b.axisArm*M<0);if(E&&R&&Math.min(Math.abs(E.axisArm),Math.abs(R.axisArm))>1){let b=a("Why internal forces vary","<p>Two illustrative wrist tendons balance the same "+Le(Math.abs(M),2)+' N\xB7m net moment. Move the opposing force to see how much the other side must pull, even with the same shot.</p><label>Opposing pull <input aria-label="Opposing pull in newtons" type="range" min="0" max="120" step="5" value="25"></label><label>Assumed muscle cross-section <input aria-label="Muscle cross-section in square centimeters" type="range" min="3" max="20" value="10"></label><p class="example"></p><p>This example keeps the lever arms fixed at contact. Muscle size changes the average force per unit area in this example. The video cannot identify either tendon force or a player\u2019s strength.</p>'),[C,I]=b.querySelectorAll("input");C.oninput=I.oninput=()=>{let L=(Math.abs(M)*1e3+C.value*Math.abs(R.axisArm))/Math.abs(E.axisArm);b.querySelector(".example").textContent=R.name+" "+C.value+" N \xB7 "+E.name+" "+Le(L)+" N. Across "+I.value+" cm\xB2, that is "+Le(L/I.value,1)+" N/cm\xB2."},C.oninput()}let w=document.createElement("p");w.innerHTML='Estimates from an animated rig. These values cannot establish injury risk or individual muscle forces. <a href="https://github.com/GraysonWills/roundnet-rim-lab/blob/main/LOADS.md">Methods and limits \u2197</a>',r.append(w)}function f0(n){let t=n.serve,e=n.hand==="L"?-1:1,i=t==="reverse"?-1:1,s={...n,...mr,target:"net",across:0},o=(t==="dooley"?["same"]:["classic","square","rp","power","same"]).map(h=>({...s,stance:h,trial:"Standard"})),a=t==="drop"?[{push:.95},{sweep:-.5},{rise:-.5}]:t==="push"?[{push:1.05},{rise:.5},{flex:2}]:[{sweep:-.5*i},{snap:4*i},{rise:.5,flex:1}],c=e*i,l=t==="dooley"?"same":t==="push"?"power":t==="drop"?"square":"classic";for(let[h,u]of a.entries())o.push({...s,stance:l,...u,trial:Object.keys(u).map(f=>({push:"Pace",sweep:"Sweep",rise:"Lift",snap:"Turn",flex:"Curl"})[f]).join(" + ")});for(let h of t==="dooley"?[-12,-6,6,12]:[-9,9])o.push({...s,stance:l,across:h*c,trial:"Aim "+(h*c>0?"+":"")+h*c+" cm"});if(t==="drop")o.push({...s,stance:"square",push:.9,rise:-.5,trial:"Soft + low"},{...s,stance:"classic",push:.9,trial:"Soft"});else if(t==="push")o.push({...s,stance:"rp",push:1.05,sweep:.5,trial:"Pace + sweep"},{...s,stance:"square",push:1.05,trial:"Pace"});else for(let h of t==="dooley"?["same"]:["classic","power","rp"])o.push({...s,stance:h,across:-6*c,sweep:-.5*i,trial:"Sweep + aim"},{...s,stance:h,across:-6*c,snap:3*i,trial:"Turn + aim"});return o}function p0(n,t="balance"){function e(i){return t==="turn"?Math.abs(i.exit.turn):t==="effort"?-Math.max(i.load,i.rangeRatio):t==="pace"?i.exit.speed:t==="short"?-i.exit.range:i.score}return n.filter(i=>Number.isFinite(i.result.score)&&!i.result.reasons.length).sort((i,s)=>e(s.result)-e(i.result)||i.index-s.index)}var Is=n=>document.getElementById(n),Rh=n=>Is("searchStatus").textContent=n,m0=n=>(n>0?"+":"")+n.toFixed(1),Zb="https://github.com/GraysonWills/roundnet-rim-lab/blob/main/COMPARISONS.md";function g0(n){let t=Is("compare"),e=Is("trialResults"),i=0,s=[],r,o,a=Is("rankBy");a.onchange=Is("respectRefs").onchange=()=>{r&&f(r)};function c(g,x){let p=x?.sets?.[g[0].set+(g[0].ballId||g[0].set)+g[0].hand+"-"+g[0].serve];if(!(x?.version!=="d4b0d1b4a24dbde6"||g.length!==p?.length))return p.every(({c:d,index:v})=>{let y=g[v];return y&&Object.keys(d).every(_=>d[_]===(_==="ballId"?y.ballId||y.set:y[_]))})?p.map((d,v)=>({...d,c:g[v]})):null}function l(){i++,s.forEach(g=>g.terminate()),s=[],t.textContent="Compare swings"}function h(){l(),r=null,e.replaceChildren(),Rh("")}function u(g,x){x||(h(),a.value="balance"),Is("goalCopy").textContent=g.serve==="drop"?"Look for a short, low landing with a clean net contact.":g.serve==="push"?"Look for a direct return with pace, a low peak and little spin.":"Look for spin in the intended direction, more turn off the net and a low return. "+(g.serve==="dooley"?"Keep the same-side plant and vary the brush and aim.":"Compare five stances and small changes to the brush and aim."),r&&f(r)}function f({rows:g}){let x=p0(g,a.value),p=Is("respectRefs").checked?x.filter(({result:_})=>Math.max(_.load,_.rangeRatio)<=1):x,d=p[0],v=p.concat(g.filter(_=>_.result.reasons.length));if(Rh(p.length+" of "+g.length+" matched. "+(d?"Select any match to replay.":"No match for these settings.")),e.replaceChildren(),d){let{c:_,result:M}=d,S=document.createElement("p");if(S.textContent=ec[_.serve]+" \xB7 "+gr[_.stance]+". This trial uses "+Math.round(M.lean)+"\xB0 of forward lean and "+Math.round(M.elbow)+"\xB0 of elbow bend. The return turns "+m0(M.exit.turn)+"\xB0 and lands "+M.exit.range.toFixed(2)+" m from center.",e.append(S),M.load>1||M.rangeRatio>1){let E=document.createElement("p");E.className="costFlag",E.textContent="This trial exceeds the "+(M.load>1&&M.rangeRatio>1?"movement and moment":M.load>1?"moment":"movement")+" reference. It may be unrealistic for this player.",e.append(E)}}for(let _ of v){let{result:M,c:S}=_,E=document.createElement("button");E.className="trial",E.setAttribute("aria-pressed",String(r.active===_.index));let R=document.createElement("b");R.textContent=gr[S.stance]+" \xB7 "+S.trial,E.append(R);let w=document.createElement("span");if(w.textContent=M.reasons.length?M.reasons.join(" \xB7 "):Math.round(M.spin)+" rpm \xB7 "+m0(M.exit.turn)+"\xB0 turn \xB7 "+M.exit.peak.toFixed(2)+" m peak \xB7 "+M.exit.range.toFixed(2)+" m out",E.append(w),!M.reasons.length){let b=document.createElement("span");b.textContent=Math.round(M.load*100)+"% moment \xB7 "+Math.round(M.rangeRatio*100)+"% range \xB7 "+M.exit.speed.toFixed(1)+" m/s out",E.append(b)}E.disabled=!!M.reasons.length,E.onclick=()=>{r.active=_.index;let{trial:b,...C}=S;n(C,!0),Is("serveScene").scrollIntoView({block:"center",behavior:"instant"})},e.append(E)}let y=document.createElement("a");y.href=Zb,y.textContent="Ranking and limits \u2197",e.append(y)}async function m(g){if(s.length||t.textContent==="Stop comparison"){h();return}h();let x=i,p=f0(g),d=[],v=0;t.textContent="Stop comparison";let y=()=>Rh("Testing "+ec[g.serve].toLowerCase()+" \xB7 "+d.length+" of "+p.length);if(y(),g.hand==="R"&&g.angle===17&&g.lipOn)try{o??=fetch("comparisons.json?v=d4b0d1b4a24dbde6",{signal:AbortSignal.timeout(3500)}).then(S=>S.json());let M=c(p,await o);if(x!==i)return;if(M){l(),r={rows:M},f(r);return}}catch{o=null}if(x!==i)return;function _(M){if(x!==i||v>=p.length)return;let S=v++,E=p[S];M.onmessage=({data:R})=>{x===i&&(d.push({c:E,index:S,result:R}),y(),d.length===p.length?(l(),d.sort((w,b)=>w.index-b.index),r={rows:d},f(r)):_(M))},M.onerror=()=>{x===i&&(l(),Rh("The comparison could not load. Reload this page and try again."))},M.postMessage(E)}for(let M=0;M<(navigator.hardwareConcurrency>=4?2:1);M++){let S=new Worker("compare-worker.js",{type:"module"});s.push(S),_(S)}}return{sync:u,start:m}}function x0(n){let{stance:t,...e}=n;return e.ballId=ar(n),JSON.stringify(Object.keys(e).sort().map(i=>[i,e[i]]))}var Ph=class extends Map{constructor(t){super(),this.limit=t}get(t){let e=super.get(t);return this.has(t)&&this.set(t,e),e}set(t,e){return this.delete(t),super.set(t,e),this.size>this.limit&&this.delete(this.keys().next().value),this}};var{links:jb}=Jd("rim"),Mt=n=>document.getElementById(n),xr=n=>Array.from(document.querySelectorAll(n)),wn=new URLSearchParams(location.search),_0=matchMedia("(prefers-reduced-motion: reduce)"),b0={...ec,cut:"Cut serve",drop:"Drop serve",push:"Push serve"},Lh=[12,17,22,27,32],ic=Number(wn.get("angle")??17),ee={serve:Object.hasOwn(b0,wn.get("serve"))?wn.get("serve"):"cut",set:wn.get("set")==="T"?"T":"P",ballId:["T","P"].includes(wn.get("ballId"))?wn.get("ballId"):"",hand:wn.get("hand")==="L"?"L":"R",angle:Lh.includes(ic)||Number.isInteger(ic)&&ic>=0&&ic<=17?ic:17,lipOn:wn.get("lipOn")!=="0"},_r=mr,y0=wn.get("stance"),v0=wn.get("target");Object.assign(ee,c0(wn),{stance:ee.serve!=="dooley"&&Object.hasOwn(gr,y0)?y0:No(ee.serve),target:["edge","net"].includes(v0)?v0:nc(ee.serve),across:Math.min(14,Math.max(-14,Math.round(Number(wn.get("across"))||0)))});wn.get("study")==="1"&&(Mt("mechanics").open=!0);Object.keys(Ri).some(n=>ee[n]!==Ri[n][3])&&(Mt("profilePanel").open=!0);var Kb=u0((n,t)=>Pn({[n]:t}));Hd("aimAcross","across","Aim across",-14,14," cm",(n,t)=>Pn({across:t}));ee.across&&(Mt("refineServe").open=!0);var S0=g0(Pn);Mt("compare").onclick=()=>S0.start({...ee});Mt("target").onchange=()=>Pn({target:Mt("target").value,across:0});var Dh=(n,t)=>xr("[data-"+n+"]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset[n]===String(t)))),Gd=n=>(Math.round(n)>0?"+":"")+Math.round(n),Wd=new Ph(4),Fo=Mt("serveScene"),Oo,ce,Nh,Sn,gn=[],Ii=0,sc=0,Ih,Xd=0,qd,Uh,M0,Jb=(n,t,e)=>Math.max(t,Math.min(e,n));function Fh(){return kd(ee)}function Yd(){let n=new URL(location.href);n.search="",n.searchParams.set("serve",ee.serve);for(let[t,e]of Object.entries(ee))e===""||_r[t]===e||e===!0||Ri[t]?.[3]===e||t==="across"&&!e||t==="stance"&&e===No(ee.serve)||t==="target"&&e===nc(ee.serve)||n.searchParams.set(t,e===!1?0:e);return Mt("mechanics").open&&n.searchParams.set("study","1"),n}function $b(){let{set:n,ballId:t,hand:e,serve:i,angle:s,lipOn:r}=ee,o={set:n,...t?{ballId:t}:{}},a="./?"+new URLSearchParams({...o,angle:s});Mt("modelTab").href=a+"#model",Mt("flightTab").href=a+"#flight";let c=new URLSearchParams({stance:ee.stance,clean:+(ee.target==="net"),across:ee.across,host:n,...t?{ballId:t}:{},hand:e,serve:i,angle:s,lip:+r});for(let[l]of Ci)ee[l]!==_r[l]&&c.set("motion_"+l,ee[l]);for(let l in Ri)ee[l]!==Ri[l][3]&&c.set(l,ee[l]);jb.lab.href=$d(ee),Mt("bodyServe").href="motion.html?"+c,Mt("editServe").href="studio.html?"+new URLSearchParams({...o,hand:e,shot:i==="push"?"flat":i==="dooley"?"cut":i,angle:r?s:"bare"}),history.replaceState(null,"",Yd())}function Qb(){let{set:n,ballId:t,hand:e,serve:i,angle:s,lipOn:r}=ee;Kb(ee),Mt("across").value=ee.across,Mt("across").oninput(),Mt("target").options[0].textContent=i==="drop"?"Short drop":"Rim test",Mt("target").value=ee.target,Mt("equip").value=n,Mt("sphere").value=t,Mt("hasRamp").checked=r,Mt("sphere").options[0].textContent="Match \xB7 "+(n==="P"?"Big Ball":"Atlas"),Mt("stops").hidden=!r,Mt("quietWrist").disabled=Fh().q.twist===0,Mt("stops").innerHTML=(Lh.includes(s)?Lh:[s,...Lh]).map(c=>'<button data-stop="'+c+'">'+c+"\xB0</button>").join(""),Dh("kind",i),Dh("stop",s),Dh("side",e);let o=e==="R"?"right":"left",a=e==="R"?"left":"right";Mt("cue").textContent=i==="cut"?"Lead with the elbow. Brush up and toward your "+o+" as the ball rolls from the upper palm to the fingers.":i==="reverse"?"Turn the hand over. Brush toward your "+a+" and let the ball roll off the ring and little fingers.":i==="push"?"Carry the palm through the center of the ball. Keep the turn small and compare the exit speed with a drop.":i==="dooley"?"Set the "+o+" foot forward and swing with the "+o+" hand. Lean over that hip and brush up and around the ball.":"Use the same toss. Soften the forward push, keep the wrist quiet and aim toward the near half of the net.";for(let[c]of Ci)Mt(c).value=ee[c],w0(c);$b()}function w0(n){let t=+Mt(n).value,[,,e]=Ci.find(s=>s[0]===n),i=n==="push"?t:Fh().q[e]-ee[n]+t;Mt("read-"+n).textContent=n==="push"?Math.round(t*100)+"%":(i>0?"+":"")+Number(i.toFixed(2))+(n==="snap"||n==="flex"?" rad/s":" m/s"),Mt(n).setAttribute("aria-valuetext",Mt("read-"+n).textContent)}for(let[n,t,e,i,s]of Ci){let r=document.createElement("label");r.innerHTML="<span>"+t+'<output id="read-'+n+'"></output></span><input type="range" id="'+n+'" min="'+i+'" max="'+s+'" step="'+(n==="push"?.05:n==="snap"?1:.25)+'">',Mt("serveSliders").append(r);let o=Number(wn.get(n));ee[n]=wn.has(n)&&Number.isFinite(o)&&o>=i&&o<=s?o:_r[n],ee[n]!==_r[n]&&(Mt("refineServe").open=!0),Mt(n).oninput=()=>w0(n),Mt(n).onchange=()=>Pn({[n]:+Mt(n).value})}function t2(){let n=Th(ce.handExit),t=Object.entries(ce.parts||{}).sort(([,o],[,a])=>a.impulse-o.impulse),e=t.filter(([o])=>["index","middle","ring","little","thumb"].includes(o)),i=o=>Math.round(100*o/ce.stats[0].impulse),s=[["Off the hand",ce.handExit.speed.toFixed(1)+" m/s"],["Spin",Math.round(n.total)+" rpm"],["Finger share",i(e.reduce((o,[,a])=>o+a.impulse,0))+"%"],["Lip contact",ce.stats[3].peak?"Yes":ce.q.withLip?"No":"Off"]];Mt("releaseReadings").innerHTML=s.map(([o,a])=>"<div><small>"+o+"</small><strong>"+a+"</strong></div>").join("");let r=(o,a)=>'<tr><th scope="row">'+o+"</th><td>"+a+"</td></tr>";Mt("contactReadings").innerHTML="<table>"+r("Forward spin",Gd(n.top)+" rpm")+r("Sidespin",Gd(n.side)+" rpm")+r("Twist",Gd(n.twist)+" rpm")+t.map(([o,a])=>r(o,i(a.impulse)+"%")).join("")+"</table>"}function e2(){let[n,t,e,i]=ce.stats,s=ce.endState.time+(ce.flight?.time||0),r=e.peak?e:i,o=[{id:"serve",label:b0[ee.serve]+" \xB7 7 ft",from:Math.min(-.56,Nh.feed.start-.19),to:s,speed:1}];r.peak&&o.push({id:"rim",label:e.peak?"Rim contact":"Lip contact",from:Math.max(0,r.start-.011),to:Math.min(s,Math.max(e.end||0,i.end||0)+.014),speed:.02}),t.peak&&o.push({id:"net",label:"Across the net",from:Math.max(0,t.start-.048),to:Math.min(s,(ce.latest?.time||t.end)+.03),speed:.1}),o.push({id:"fingers",label:"Hand contact",from:Math.max(0,n.start-.009),to:Math.min(ce.endState.time,ce.handExit.time+.008),speed:.0125});for(let a of xr("[data-chapter]"))a.disabled=!o.some(c=>c.id===a.dataset.chapter),a.title=a.disabled?"No "+a.dataset.chapter+" contact on this serve":"";return o}function Bo(n){let{from:t,to:e,id:i}=Sn,s=n??t+Ii*(e-t);Oo.draw(ce,Nh,s,Mt("layer").value,Mt("trace").checked,Mt("pressureMap").checked),Mt("clipTime").value=Math.round(Ii*1e4),Mt("clipTime").setAttribute("aria-valuetext",Sn.label+" "+Math.round((s-ce.strikeStart.time)*1e3)+" ms from first touch"),i==="rim"&&(Mt("moment").textContent=ce.stats[3].peak&&s>=ce.stats[3].start?"Lip contact":Sn.label)}function yr(n,t=0){Sn=n,Ii=t,Dh("chapter",n.id),Fo.dataset.shot=n.id,Mt("moment").textContent=n.label,Mt("scale").textContent=n.speed===1?"Real time":"1/"+Math.round(1/n.speed)+"\xD7",Mt("sceneInfo").hidden=Mt("layer").value==="player",Mt("sceneInfo").textContent="Tap a structure to identify it",Bo(),Oo.reset(n.id)}function es(){cancelAnimationFrame(sc),sc=0,Mt("toggleFilm").textContent="\u25B6",Mt("toggleFilm").setAttribute("aria-label","Play sequence")}function Oh(){if(!ce)return;es(),Sn===gn.at(-1)&&Ii>=1&&yr(gn[0]),Mt("toggleFilm").textContent="\u2161",Mt("toggleFilm").setAttribute("aria-label","Pause sequence"),Ih=performance.now();function n(t){let e=Math.max(0,t-Ih)/1e3;if(Ih=t,!document.hidden)if(Ii>=1){let i=gn[gn.indexOf(Sn)+1];if(!i){es();return}yr(i),Ih=performance.now()}else{let i=Ii;Ii=Math.min(1,Ii+e*Sn.speed/(Sn.to-Sn.from));let s=(ce.stats[0].time-Sn.from)/(Sn.to-Sn.from);Bo(Sn.id==="serve"&&i<s&&Ii>=s?ce.stats[0].time:void 0)}sc=requestAnimationFrame(n)}sc=requestAnimationFrame(n)}async function n2(n,t){let e=n.host+(n.ballId||n.host);if(!(n.serveKind!=="cut"||n.hand!=="R"||!n.withLip||n.angle!==17||!Yt[e]||!("DecompressionStream"in window)||Ci.some(([i])=>ee[i]!==_r[i])))try{let i=await fetch("serves/"+e+".bin?v="+Yt[e],{signal:AbortSignal.any([t,AbortSignal.timeout(4500)])});if(i.ok)return await i.arrayBuffer()}catch{}}async function i2(n,t,e){let i=(e?"aim:":"fixed:")+x0(n);if(Wd.has(i))return Wd.get(i);let s=new Worker("serve-worker.js?v=3d4c316e418bafee",{type:"module"});try{let r=await new Promise((o,a)=>{t.addEventListener("abort",()=>a(new Error("Superseded")),{once:!0}),s.onmessage=({data:c})=>c.error?a(new Error(c.error)):o(c.r),s.onerror=()=>a(new Error("The serve could not load. Please refresh.")),(e||ee.target==="net"||n.carrier?Promise.resolve():n2(n,t)).then(c=>{t.aborted||s.postMessage({q:n,bytes:c,aim:e},c?[c]:[])})});return Wd.set(i,r),r}finally{s.terminate()}}async function Pn(n={},t=!1){let e=++Xd;qd?.abort(),qd=new AbortController,es(),Object.assign(ee,n),Qb(),S0.sync(ee,t),Mt("serveBusy").hidden=!1,Mt("serveBusy").textContent=ce?"Calculating contact\u2026":"Getting the serve ready\u2026",ce=null,Mt("serveStats").hidden=!0;for(let i of xr(".filmControls button,.filmControls input,.filmControls select"))i.disabled=!0;try{let{s:i,q:s,aim:r}=Fh();M0??=Hm(Fo,!0);let[o,a]=await Promise.all([M0,i2(s,qd.signal,r)]);if(e!==Xd)return;Oo=o,ce=a,Nh=tc(i,ce.q,ce.entry?.time);for(let c of xr(".filmControls button,.filmControls input,.filmControls select"))c.disabled=!1;gn=e2(),t2(),Mt("serveStats").hidden=!1,yr(gn[0],_0.matches?(ce.stats[0].time-gn[0].from)/(gn[0].to-gn[0].from):0),d0(i,ce,Nh,c=>{es();let l=gn[0];yr(l,Jb((c-l.from)/(l.to-l.from),0,1)),Bo(c),Fo.scrollIntoView({block:"center",behavior:"instant"})},c=>Oo.focusPath(c)),Mt("serveBusy").hidden=!0,_0.matches||Oh()}catch(i){e===Xd&&(Mt("serveBusy").textContent=i.message,console.error(i))}}Mt("toggleFilm").onclick=()=>sc?es():Oh();Mt("restartFilm").onclick=()=>{ce&&(yr(gn[0]),Oh())};Mt("clipTime").oninput=()=>{es(),Ii=+Mt("clipTime").value/1e4,Bo()};for(let n of xr("[data-chapter]"))n.onclick=()=>{yr(gn.find(t=>t.id===n.dataset.chapter)),Oh()};Mt("homeView").onclick=()=>{ce&&Oo.reset(Sn.id)};Mt("pressureMap").onchange=Mt("trace").onchange=()=>{ce&&Bo()};Mt("layer").onchange=()=>{ce&&(es(),Sn.id!=="serve"?yr(gn[0],(ce.stats[0].time-gn[0].from)/(gn[0].to-gn[0].from)):Bo(),Mt("sceneInfo").hidden=Mt("layer").value==="player",Mt("sceneInfo").textContent="Tap a structure to identify it")};Fo.addEventListener("pointerdown",n=>{n.target.tagName!=="CANVAS"||!ce||(es(),Uh=n.isPrimary?[n.clientX,n.clientY]:null)});Fo.addEventListener("pointerup",n=>{if(!Uh||!ce||Mt("layer").value==="player")return;let[t,e]=Uh;Uh=null,!(Math.hypot(n.clientX-t,n.clientY-e)>5)&&(Mt("sceneInfo").textContent=Oo.identify(t,e)||"Tap a structure to identify it")});Fo.addEventListener("wheel",es,{passive:!0});for(let n of xr("[data-kind]"))n.onclick=()=>{let t=n.dataset.kind;Pn({..._r,serve:t,target:nc(t),across:0,stance:t==="dooley"||ee.serve==="dooley"?No(t):ee.stance})};for(let n of xr("[data-side]"))n.onclick=()=>Pn({hand:n.dataset.side});Mt("stops").onclick=n=>{n.target.dataset.stop&&Pn({angle:+n.target.dataset.stop})};Mt("equip").onchange=n=>Pn({set:n.target.value});Mt("sphere").onchange=n=>Pn({ballId:n.target.value});Mt("hasRamp").onchange=n=>Pn({lipOn:n.target.checked});Mt("quietWrist").onclick=()=>Pn({snap:-(Fh().q.twist-ee.snap)});Mt("defaultServe").onclick=()=>Pn({..._r,across:0});Mt("shareServe").onclick=async()=>{try{await navigator.clipboard.writeText(Yd().href),Mt("shareServe").textContent="Copied \u2713",setTimeout(()=>Mt("shareServe").textContent="Copy serve link \u2197",1600)}catch{window.prompt("Copy this serve link",Yd().href)}};Pn();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/*
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
