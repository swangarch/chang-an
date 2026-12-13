(()=>{var Ai={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xu=0,jl=1,yu=2;var Gs=1,_u=2,Vn=3,Tn=0,ke=1,Ge=2,li=0,Vi=1,Vr=2,Ql=3,tc=4,vu=5,Mi=100,bu=101,wu=102,Mu=103,Su=104,Tu=200,Eu=201,Au=202,Ru=203,Na=204,Fa=205,Cu=206,Iu=207,Pu=208,Lu=209,Du=210,Uu=211,Nu=212,Fu=213,Ou=214,to=0,eo=1,no=2,Hi=3,io=4,ro=5,so=6,ao=7,ec=0,Bu=1,zu=2,ci=0,ku=1,Vu=2,Hu=3,Gu=4,Wu=5,Xu=6,oo=7,Vl="attached",qu="detached",nc=300,ji=301,Qi=302,Hr=303,lo=304,Ws=306,Un=1e3,Ln=1001,Rr=1002,Be=1003,co=1004;var tr=1005;var Ae=1006,Gr=1007;var An=1008;var Rn=1009,ic=1010,rc=1011,Wr=1012,ho=1013,Ci=1014,xn=1015,Ii=1016,uo=1017,fo=1018,Xr=1020,sc=35902,ac=35899,oc=1021,lc=1022,Ke=1023,Cr=1026,qr=1027,po=1028,mo=1029,cc=1030,go=1031;var xo=1033,Xs=33776,qs=33777,Ys=33778,Zs=33779,yo=35840,_o=35841,vo=35842,bo=35843,wo=36196,Mo=37492,So=37496,To=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Lo=37815,Do=37816,Uo=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Vo=36495,Ho=36283,Go=36284,Wo=36285,Xo=36286;var Gi=2300,Wi=2301,Ua=2302,Hl=2400,Gl=2401,Wl=2402,Yu=2500;var hc=0,Ks=1,Yr=2,Zu=3200,Ku=3201;var uc=0,Ju=1,hi="",_e="srgb",Re="srgb-linear",ms="linear",te="srgb";var ki=7680;var Xl=519,$u=512,ju=513,Qu=514,fc=515,tf=516,ef=517,nf=518,rf=519,Oa=35044;var dc="300 es",Mn=2e3,gs=2001;var Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,ds=Math.PI/180,Xi=180/Math.PI;function Sn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function kt(i,t,e){return Math.max(t,Math.min(e,i))}function pc(i,t){return(i%t+t)%t}function qd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Yd(i,t,e){return i!==t?(e-i)/(t-i):0}function ps(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return ps(i,t,1-Math.exp(-e*n))}function Kd(i,t=1){return t-Math.abs(pc(i,t*2)-t)}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qd(i,t){return i+Math.random()*(t-i)}function tp(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&(Nh=i);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*ds}function ip(i){return i*Xi}function rp(i){return(i&i-1)===0&&i!==0}function sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),h=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be={DEG2RAD:ds,RAD2DEG:Xi,generateUUID:Sn,clamp:kt,euclideanModulo:pc,mapLinear:qd,inverseLerp:Yd,lerp:ps,damp:Zd,pingpong:Kd,smoothstep:Jd,smootherstep:$d,randInt:jd,randFloat:Qd,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:rp,ceilPowerOfTwo:sp,floorPowerOfTwo:ap,setQuaternionFromProperEuler:op,normalize:Qt,denormalize:wn},Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-o,p=l*f+c*d+u*g+h*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),T=Math.atan2(E,p*S);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E}let y=o*S;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-o){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),h=2*(s*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new I,Fh=new Ze,Ot=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],S=r[1],v=r[4],y=r[7],E=r[2],T=r[5],R=r[8];return s[0]=a*x+o*S+l*E,s[3]=a*m+o*v+l*T,s[6]=a*p+o*y+l*R,s[1]=c*x+u*S+h*E,s[4]=c*m+u*v+h*T,s[7]=c*p+u*y+h*R,s[2]=f*x+d*S+g*E,s[5]=f*m+d*v+g*T,s[8]=f*p+d*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,g=e*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(r*c-u*n)*x,t[2]=(o*n-r*a)*x,t[3]=f*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ml.makeScale(t,e)),this}rotate(t){return this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ml=new Ot;function mc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){let i=Ir("canvas");return i.style.display="block",i}var Oh={};function Pr(i){i in Oh||(Oh[i]=!0,console.warn(i))}function af(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Bh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===te&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Re]:{primaries:t,whitePoint:n,transfer:ms,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),i}var Yt=lp();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Ir("canvas")),dr.width=t.width,dr.height=t.height;let r=dr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,Lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gl(r[a].image)):s.push(gl(r[a]))}else s=gl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,xl=new I,Se=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,r=Ln,s=Ae,a=An,o=Ke,l=Rn,c=i.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Sn(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=nc;Se.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,E=(p+1)/2,T=(u+f)/4,R=(h+x)/4,L=(g+m)/4;return v>y&&v>E?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=T/n,s=R/n):y>E?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=L/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=L/s),this.set(n,r,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new Se(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xs=class extends Se{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Se{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(s,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),ua.subVectors(this.max,ss),pr.subVectors(t.a,ss),mr.subVectors(t.b,ss),gr.subVectors(t.c,ss),gi.subVectors(mr,pr),xi.subVectors(gr,mr),Fi.subVectors(pr,gr);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return!yl(e,pr,mr,gr,ua)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,pr,mr,gr,ua))?!1:(fa.crossVectors(gi,xi),e=[fa.x,fa.y,fa.z],yl(e,pr,mr,gr,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,ha=new ze,pr=new I,mr=new I,gr=new I,gi=new I,xi=new I,Fi=new I,ss=new I,ua=new I,fa=new I,Oi=new I;function yl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Oi.fromArray(i,s);let o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var up=new ze,as=new I,_l=new I,Fe=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(as,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(_l)),this.expandByPoint(as.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yn=new I,vl=new I,da=new I,yi=new I,bl=new I,pa=new I,wl=new I,ti=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){vl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(vl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=yi.dot(this.direction),l=-yi.dot(da),c=yi.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vl).addScaledVector(da,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,r,s){bl.subVectors(e,t),pa.subVectors(n,t),wl.crossVectors(bl,pa);let a=this.direction.dot(wl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,t);let l=o*this.direction.dot(pa.crossVectors(yi,pa));if(l<0)return null;let c=o*this.direction.dot(bl.cross(yi));if(c<0||l+c>a)return null;let u=-o*yi.dot(wl);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class i{constructor(t,e,n,r,s,a,o,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,h,f,d,g,x,m)}set(t,e,n,r,s,a,o,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/xr.setFromMatrixColumn(t,0).length(),s=1/xr.setFromMatrixColumn(t,1).length(),a=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){let r=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),_i.crossVectors(n,on),_i.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),_i.crossVectors(n,on)),_i.normalize(),ma.crossVectors(on,_i),r[0]=_i.x,r[4]=ma.x,r[8]=on.x,r[1]=_i.y,r[5]=ma.y,r[9]=on.y,r[2]=_i.z,r[6]=ma.z,r[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],v=n[7],y=n[11],E=n[15],T=r[0],R=r[4],L=r[8],w=r[12],M=r[1],P=r[5],F=r[9],B=r[13],G=r[2],X=r[6],V=r[10],$=r[14],H=r[3],nt=r[7],lt=r[11],gt=r[15];return s[0]=a*T+o*M+l*G+c*H,s[4]=a*R+o*P+l*X+c*nt,s[8]=a*L+o*F+l*V+c*lt,s[12]=a*w+o*B+l*$+c*gt,s[1]=u*T+h*M+f*G+d*H,s[5]=u*R+h*P+f*X+d*nt,s[9]=u*L+h*F+f*V+d*lt,s[13]=u*w+h*B+f*$+d*gt,s[2]=g*T+x*M+m*G+p*H,s[6]=g*R+x*P+m*X+p*nt,s[10]=g*L+x*F+m*V+p*lt,s[14]=g*w+x*B+m*$+p*gt,s[3]=S*T+v*M+y*G+E*H,s[7]=S*R+v*P+y*X+E*nt,s[11]=S*L+v*F+y*V+E*lt,s[15]=S*w+v*B+y*$+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*h-r*c*h-s*o*f+n*c*f+r*o*d-n*l*d)+x*(+e*l*d-e*c*f+s*a*f-r*a*d+r*c*u-s*l*u)+m*(+e*c*h-e*o*d-s*a*h+n*a*d+s*o*u-n*c*u)+p*(-r*o*u-e*l*h+e*o*f+r*a*h-n*a*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=h*m*c-x*f*c+x*l*d-o*m*d-h*l*p+o*f*p,v=g*f*c-u*m*c-g*l*d+a*m*d+u*l*p-a*f*p,y=u*x*c-g*h*c+g*o*d-a*x*d-u*o*p+a*h*p,E=g*h*l-u*x*l-g*o*f+a*x*f+u*o*m-a*h*m,T=e*S+n*v+r*y+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=S*R,t[1]=(x*f*s-h*m*s-x*r*d+n*m*d+h*r*p-n*f*p)*R,t[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*p+n*l*p)*R,t[3]=(h*l*s-o*f*s-h*r*c+n*f*c+o*r*d-n*l*d)*R,t[4]=v*R,t[5]=(u*m*s-g*f*s+g*r*d-e*m*d-u*r*p+e*f*p)*R,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*p-e*l*p)*R,t[7]=(a*f*s-u*l*s+u*r*c-e*f*c-a*r*d+e*l*d)*R,t[8]=y*R,t[9]=(g*h*s-u*x*s-g*n*d+e*x*d+u*n*p-e*h*p)*R,t[10]=(a*x*s-g*o*s+g*n*c-e*x*c-a*n*p+e*o*p)*R,t[11]=(u*o*s-a*h*s-u*n*c+e*h*c+a*n*d-e*o*d)*R,t[12]=E*R,t[13]=(u*x*r-g*h*r+g*n*f-e*x*f-u*n*m+e*h*m)*R,t[14]=(g*o*r-a*x*r-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*h*r-u*o*r+u*n*l-e*h*l-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,g=s*h,x=a*u,m=a*h,p=o*h,S=l*c,v=l*u,y=l*h,E=n.x,T=n.y,R=n.z;return r[0]=(1-(x+p))*E,r[1]=(d+y)*E,r[2]=(g-v)*E,r[3]=0,r[4]=(d-y)*T,r[5]=(1-(f+p))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(g+v)*R,r[9]=(m-S)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=xr.set(r[0],r[1],r[2]).length(),a=xr.set(r[4],r[5],r[6]).length(),o=xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],vn.copy(this);let c=1/s,u=1/a,h=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Mn,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Mn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===gs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Mn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Mn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===gs)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new I,vn=new Rt,fp=new I(0,0,0),dp=new I(1,1,1),_i=new I,ma=new I,on=new I,kh=new Rt,Vh=new Ze,En=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,Hh=new I,yr=new Ze,Zn=new Rt,ga=new I,os=new I,mp=new I,gp=new Ze,Gh=new I(1,0,0),Wh=new I(0,1,0),Xh=new I(0,0,1),qh={type:"added"},xp={type:"removed"},_r={type:"childadded",child:null},Ml={type:"childremoved",child:null},he=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new En,n=new Ze,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ot}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(os,ga,this.up):Zn.lookAt(ga,os,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(Zn),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};he.DEFAULT_UP=new I(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new I,Kn=new I,Sl=new I,Jn=new I,vr=new I,br=new I,Yh=new I,Tl=new I,El=new I,Al=new I,Rl=new Kt,Cl=new Kt,Il=new Kt,wi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),bn.subVectors(t,e),r.cross(bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){bn.subVectors(r,e),Kn.subVectors(n,e),Sl.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Kn),l=bn.dot(Sl),c=Kn.dot(Kn),u=Kn.dot(Sl),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Rl.setScalar(0),Cl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Rl,s.x),a.addScaledVector(Cl,s.y),a.addScaledVector(Il,s.z),a}static isFrontFacing(t,e,n,r){return bn.subVectors(n,e),Kn.subVectors(t,e),bn.cross(Kn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),bn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;vr.subVectors(r,n),br.subVectors(s,n),Tl.subVectors(t,n);let l=vr.dot(Tl),c=br.dot(Tl);if(l<=0&&c<=0)return e.copy(n);El.subVectors(t,r);let u=vr.dot(El),h=br.dot(El);if(u>=0&&h<=u)return e.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(vr,a);Al.subVectors(t,s);let d=vr.dot(Al),g=br.dot(Al);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(br,o);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Yh.subVectors(s,r),o=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(Yh,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(vr,a).addScaledVector(br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Yt.workingColorSpace){if(t=pc(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Pl(a,s,t+1/3),this.g=Pl(a,s,t),this.b=Pl(a,s,t-1/3)}return Yt.colorSpaceToWorking(this,r),this}setStyle(t,e=_e){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Yt.workingToColorSpace(He.copy(this),t),Math.round(kt(He.r*255,0,255))*65536+Math.round(kt(He.g*255,0,255))*256+Math.round(kt(He.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(He.copy(this),e);let n=He.r,r=He.g,s=He.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=_e){Yt.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,r=He.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(xa);let n=ps(vi.h,xa.h,e),r=ps(vi.s,xa.s,e),s=ps(vi.l,xa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new pt;pt.NAMES=of;var yp=0,tn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Vi,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ce=class extends tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jn=_p();function _p(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function vp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=kt(i,-65504,65504),jn.floatView[0]=i;let t=jn.uint32View[0],e=t>>23&511;return jn.baseTable[e]+((t&8388607)>>jn.shiftTable[e])}function bp(i){let t=i>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[t]+(i&1023)]+jn.exponentTable[t],jn.floatView[0]}var _s=class{static toHalfFloat(t){return vp(t)}static fromHalfFloat(t){return bp(t)}},we=new I,ya=new Et,wp=0,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}};var vs=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bs=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=0,pn=new Rt,Ll=new he,wr=new I,ln=new ze,ls=new ze,Ue=new I,ve=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?bs:vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(ln.min,ls.min),ln.expandByPoint(Ue),Ue.addVectors(ln.max,ls.max),ln.expandByPoint(Ue)):(ln.expandByPoint(ls.min),ln.expandByPoint(ls.max))}ln.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ue.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ue));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ue.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(t,c),Ue.add(wr)),r=Math.max(r,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let c=new I,u=new I,h=new I,f=new Et,d=new Et,g=new Et,x=new I,m=new I;function p(L,w,M){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,L),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[L].add(x),o[w].add(x),o[M].add(x),l[L].add(m),l[w].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){let M=S[L],P=M.start,F=M.count;for(let B=P,G=P+F;B<G;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new I,y=new I,E=new I,T=new I;function R(L){E.fromBufferAttribute(r,L),T.copy(E);let w=o[L];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(T,w);let P=y.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,P)}for(let L=0,w=S.length;L<w;++L){let M=S[L],P=M.start,F=M.count;for(let B=P,G=P+F;B<G;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new oe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new Rt,Bi=new ti,_a=new Fe,Kh=new I,va=new I,ba=new I,wa=new I,Dl=new I,Ma=new I,Jh=new I,Sa=new I,ue=class extends he{constructor(t=new ve,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ma.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Dl.fromBufferAttribute(h,t),a?Ma.addScaledVector(Dl,u):Ma.addScaledVector(Dl.sub(e),u))}e.add(Ma)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),Bi.copy(t.ray).recast(t.near),!(_a.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(_a,Kh)===null||Bi.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Zh.copy(s).invert(),Bi.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,E=v;y<E;y+=3){let T=o.getX(y),R=o.getX(y+1),L=o.getX(y+2);r=Ta(this,p,t,n,c,u,h,T,R,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);r=Ta(this,a,t,n,c,u,h,S,v,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,E=v;y<E;y+=3){let T=y,R=y+1,L=y+2;r=Ta(this,p,t,n,c,u,h,T,R,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,v=m+1,y=m+2;r=Ta(this,a,t,n,c,u,h,S,v,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Sp(i,t,e,n,r,s,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Tn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function Ta(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,va),i.getVertexPosition(l,ba),i.getVertexPosition(c,wa);let u=Sp(i,t,e,n,va,ba,wa,Jh);if(u){let h=new I;wi.getBarycoord(Jh,va,ba,wa,h),r&&(u.uv=wi.getInterpolatedAttribute(r,o,l,c,h,new Et)),s&&(u.uv1=wi.getInterpolatedAttribute(s,o,l,c,h,new Et)),a&&(u.normal=wi.getInterpolatedAttribute(a,o,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};wi.getNormal(va,ba,wa,f.normal),u.face=f,u.barycoord=h}return u}var Dr=class i extends ve{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(h,2));function g(x,m,p,S,v,y,E,T,R,L,w){let M=y/R,P=E/L,F=y/2,B=E/2,G=T/2,X=R+1,V=L+1,$=0,H=0,nt=new I;for(let lt=0;lt<V;lt++){let gt=lt*P-B;for(let Dt=0;Dt<X;Dt++){let Ht=Dt*M-F;nt[x]=Ht*S,nt[m]=gt*v,nt[p]=G,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=T>0?1:-1,u.push(nt.x,nt.y,nt.z),h.push(Dt/R),h.push(1-lt/L),$+=1}}for(let lt=0;lt<L;lt++)for(let gt=0;gt<R;gt++){let Dt=f+gt+X*lt,Ht=f+gt+X*(lt+1),Jt=f+(gt+1)+X*(lt+1),Xt=f+(gt+1)+X*lt;l.push(Dt,Ht,Xt),l.push(Ht,Jt,Xt),H+=6}o.addGroup(d,H,w),d+=H,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let r in n)t[r]=n[r]}return t}function Tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var lf={clone:er,merge:We},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ws=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new I,$h=new Et,jh=new Et,Me=class extends ws{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,jh),e.subVectors(jh,$h)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mr=-90,Sr=1,Va=class extends he{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Me(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let s=new Me(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let a=new Me(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new Me(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new Me(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new Me(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ms=class extends Se{constructor(t=[],e=ji,n,r,s,a,o,l,c,u){super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ha=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ms(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Dr(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:li});s.uniforms.tEquirect.value=e;let a=new ue(r,s),o=e.minFilter;return e.minFilter===An&&(e.minFilter=Ae),new Va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Ne=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ss=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ts=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new I,Fr=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Qh=new I,tu=new Kt,eu=new Kt,Cp=new I,nu=new Rt,Ea=new I,Ul=new Fe,iu=new Rt,Nl=new ti,Es=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vl,this.bindMatrix=new Rt,this.bindMatrixInverse=new Rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ze),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(r),t.ray.intersectsSphere(Ul)!==!1&&(iu.copy(r).invert(),Nl.copy(t.ray).applyMatrix4(iu),!(this.boundingBox!==null&&Nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Nl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Kt,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,r=this.geometry;tu.fromBufferAttribute(r.attributes.skinIndex,t),eu.fromBufferAttribute(r.attributes.skinWeight,t),Qh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let a=eu.getComponent(s);if(a!==0){let o=tu.getComponent(s);nu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Cp.copy(Qh).applyMatrix4(nu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Or=class extends he{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Se{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Be,u=Be,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ru=new Rt,Ip=new Rt,As=class i{constructor(t=[],e=[]){this.uuid=Sn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Rt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Rt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:Ip;ru.multiplyMatrices(o,e[s]),ru.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ei(e,t,t,Ke,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){let s=t.bones[n],a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Or),this.bones.push(a),this.boneInverses.push(new Rt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let a=e[r];t.bones.push(a.uuid);let o=n[r];t.boneInverses.push(o.toArray())}return t}},Si=class extends oe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Rt,su=new Rt,Aa=[],au=new ze,Pp=new Rt,cs=new ue,hs=new Fe,gn=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),au.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),hs.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),su.multiplyMatrices(n,Tr),cs.matrixWorld=su,cs.raycast(t,Aa);for(let a=0,o=Aa.length;a<o;a++){let l=Aa[a];l.instanceId=s,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(r*this.count),r,this.count,po,xn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fl=new I,Lp=new I,Dp=new Ot,mn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Fl.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),r=this.coplanarPoint(Fl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Fe,Up=new Et(.5,.5),Ra=new I,Ti=class{constructor(t=new mn,e=new mn,n=new mn,r=new mn,s=new mn,a=new mn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],S=s[12],v=s[13],y=s[14],E=s[15];if(r[0].setComponents(c-a,d-u,p-g,E-S).normalize(),r[1].setComponents(c+a,d+u,p+g,E+S).normalize(),r[2].setComponents(c+o,d+h,p+x,E+v).normalize(),r[3].setComponents(c-o,d-h,p-x,E-v).normalize(),n)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,d-f,p-m,E-y).normalize();else if(r[4].setComponents(c-l,d-f,p-m,E-y).normalize(),e===Mn)r[5].setComponents(c+l,d+f,p+m,E+y).normalize();else if(e===gs)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=Up.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ra.x=r.normal.x>0?t.max.x:t.min.x,Ra.y=r.normal.y>0?t.max.y:t.min.y,Ra.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class extends tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new I,Wa=new I,ou=new Rt,us=new ti,Ca=new Fe,Ol=new I,lu=new I,qi=class extends he{constructor(t=new ve,e=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ga.fromBufferAttribute(e,r-1),Wa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ga.distanceTo(Wa);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Ca.radius+=s,t.ray.intersectsSphere(Ca)===!1)return;ou.copy(r).invert(),us.copy(t.ray).applyMatrix4(ou);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),S=u.getX(x+1),v=Ia(this,t,us,l,p,S,x);v&&e.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=Ia(this,t,us,l,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=Ia(this,t,us,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Ia(this,t,us,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ia(i,t,e,n,r,s,a){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,r),Wa.fromBufferAttribute(o,s),e.distanceSqToSegment(Ga,Wa,Ol,lu)>n)return;Ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ol);if(!(c<t.near||c>t.far))return{distance:c,point:lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cu=new I,hu=new I,Rs=class extends qi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)cu.fromBufferAttribute(e,r),hu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+cu.distanceTo(hu);t.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cs=class extends qi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ei=class extends tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new Rt,ql=new ti,Pa=new Fe,La=new I,Yi=class extends he{constructor(t=new ve,e=new Ei){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=s,t.ray.intersectsSphere(Pa)===!1)return;uu.copy(r).invert(),ql.copy(t.ray).applyMatrix4(uu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);La.fromBufferAttribute(h,m),fu(La,m,l,r,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,x=d;g<x;g++)La.fromBufferAttribute(h,g),fu(La,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function fu(i,t,e,n,r,s,a){let o=ql.distanceSqToPoint(i);if(o<e){let l=new I;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Is=class extends Se{constructor(t,e,n=Ci,r,s,a,o=Be,l=Be,c,u=Cr,h=1){if(u!==Cr&&u!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ps=class extends Se{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ls=class i extends ve{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function S(){let y=new I,E=new I,T=0,R=(e-t)/n;for(let L=0;L<=s;L++){let w=[],M=L/s,P=M*(e-t)+t;for(let F=0;F<=r;F++){let B=F/r,G=B*l+o,X=Math.sin(G),V=Math.cos(G);E.x=P*X,E.y=-M*n+m,E.z=P*V,h.push(E.x,E.y,E.z),y.set(X,R,V).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-M),w.push(g++)}x.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){let M=x[w][L],P=x[w+1][L],F=x[w+1][L+1],B=x[w][L+1];(t>0||w!==0)&&(u.push(M,P,B),T+=3),(e>0||w!==s-1)&&(u.push(P,F,B),T+=3)}c.addGroup(p,T,0),p+=T}function v(y){let E=g,T=new Et,R=new I,L=0,w=y===!0?t:e,M=y===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=r;F++){let G=F/r*l+o,X=Math.cos(G),V=Math.sin(G);R.x=w*V,R.y=m*M,R.z=w*X,h.push(R.x,R.y,R.z),f.push(0,M,0),T.x=X*.5+.5,T.y=V*.5*M+.5,d.push(T.x,T.y),g++}for(let F=0;F<r;F++){let B=E+F,G=P+F;y===!0?u.push(G,G+1,B):u.push(G+1,G,B),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ni=class i extends ve{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let S=p*f-a;for(let v=0;v<c;v++){let y=v*h-s;g.push(y,-S,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let v=S+c*p,y=S+c*(p+1),E=S+1+c*(p+1),T=S+1+c*p;d.push(v,y,T),d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ds=class i extends ve{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let T=E/e;h.x=-t*Math.cos(r+T*s)*Math.sin(a+v*o),h.y=t*Math.cos(a+v*o),h.z=t*Math.sin(r+T*s)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let v=u[p][S+1],y=u[p][S],E=u[p+1][S],T=u[p+1][S+1];(p!==0||a>0)&&d.push(v,y,T),(p!==n-1||l<Math.PI)&&d.push(y,E,T)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class extends tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},en=class extends ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xa=class extends tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Da(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fp(i){function t(r,s){return i[r]-i[s]}let e=i.length,n=new Array(e);for(let r=0;r!==e;++r)n[r]=r;return n.sort(t),n}function du(i,t,e){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=e[s]*t;for(let l=0;l!==t;++l)r[a++]=i[o+l]}return r}function cf(i,t,e,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=i[r++];while(s!==void 0)}var ri=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends ri{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gl:s=t,o=2*e-n;break;case Wl:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gl:a=t,l=2*n-e;break;case Wl:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let E=0;E!==o;++E)s[E]=p*a[u+E]+S*a[c+E]+v*a[l+E]+y*a[h+E];return s}},Za=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(r-e),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},Ka=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gi:e=this.InterpolantFactoryMethodDiscrete;break;case Wi:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gi;case this.InterpolantFactoryMethodLinear:return Wi;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Np(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ua,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Wi;var si=class extends nn{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Gi;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}};Us.prototype.ValueTypeName="color";var On=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}};On.prototype.ValueTypeName="number";var Ja=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ze.slerpFlat(s,0,a,c-o,a,c,l);return s}},Bn=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends nn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Gi;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends nn{constructor(t,e,n,r){super(t,e,n,r)}};zn.prototype.ValueTypeName="vector";var Ns=class{constructor(t="",e=-1,n=[],r=Yu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=r,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,r=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Bp(n[a]).scale(r));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,r={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(nn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(t,e,n,r){let s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Fp(l);l=du(l,1,u),c=du(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new On(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let r=t;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===e)return n[r];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];cf(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},r=[],s=t.name||"default",a=t.fps||30,o=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}r.push(new On(".morphTargetInfluence["+x+"]",m,p))}l=d.length*a}else{let d=".bones["+e[h].name+"]";n(zn,d+".position",f,"pos",r),n(Bn,d+".quaternion",f,"rot",r),n(zn,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let t=this.tracks,e=0;for(let n=0,r=t.length;n!==r;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Op(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return On;case"vector":case"vector2":case"vector3":case"vector4":return zn;case"color":return Us;case"quaternion":return Bn;case"bool":case"boolean":return si;case"string":return ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Op(i.type);if(i.times===void 0){let e=[],n=[];cf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var Dn={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$a=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hf=new $a,kn=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n={},Yl=class extends Error{constructor(t,e){super(t),this.response=e}},zr=class extends kn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Dn.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if($n[t]!==void 0){$n[t].push({onLoad:e,onProgress:n,onError:r});return}$n[t]=[],$n[t].push({onLoad:e,onProgress:n,onError:r});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$n[t],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){S();function S(){h.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,R=u.length;T<R;T++){let L=u[T];L.onProgress&&L.onProgress(E)}p.enqueue(y),S()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Yl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Dn.add(`file:${t}`,c);let u=$n[t];delete $n[t];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=$n[t];if(u===void 0)throw this.manager.itemError(t),c;delete $n[t];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,ja=class extends kn{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Dn.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let h=Er.get(a);h===void 0&&(h=[],Er.set(a,h)),h.push({onLoad:e,onError:r})}return a}let o=Ir("img");function l(){u(),e&&e(this);let h=Er.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Er.delete(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),Dn.remove(`image:${t}`);let f=Er.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}Er.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dn.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Fs=class extends kn{constructor(t){super(t)}load(t,e,n,r){let s=new Se,a=new ja(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Zi=class extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Os=class extends Zi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bl=new Rt,pu=new I,mu=new I,Bs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zl=class extends Bs{constructor(){super(new Me(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Xi*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},zs=class extends Zi{constructor(t,e,n=0,r=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Zl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},gu=new Rt,fs=new I,zl=new I,Kl=class extends Bs{constructor(){super(new Me(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(fs),zl.copy(n.position),zl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zl),n.updateMatrixWorld(),r.makeTranslation(-fs.x,-fs.y,-fs.z),gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,n.coordinateSystem,n.reversedDepth)}},Ki=class extends Zi{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Kl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ji=class extends ws{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jl=class extends Bs{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var kl=new WeakMap,ks=class extends kn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Dn.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{if(kl.has(a)===!0)r&&r(kl.get(a)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Dn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){r&&r(c),kl.set(l,c),Dn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Dn.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qa=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Vs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var xc="\\[\\]\\.:\\/",zp=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",kp="[^"+xc.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",yc),Hp=/(WCOD+)?/.source.replace("WCOD",kp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),Xp=new RegExp("^"+Vp+Hp+Gp+Wp+"$"),qp=["material","materials","bones","map"],$l=class{constructor(t,e,n){let r=n||re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};re.Composite=$l;re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};re.prototype.GetterByBindingType=[re.prototype._getValue_direct,re.prototype._getValue_array,re.prototype._getValue_arrayElement,re.prototype._getValue_toArray];re.prototype.SetterByBindingTypeAndVersioning=[[re.prototype._setValue_direct,re.prototype._setValue_direct_setNeedsUpdate,re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[re.prototype._setValue_array,re.prototype._setValue_array_setNeedsUpdate,re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[re.prototype._setValue_arrayElement,re.prototype._setValue_arrayElement_setNeedsUpdate,re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[re.prototype._setValue_fromArray,re.prototype._setValue_fromArray_setNeedsUpdate,re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M5=new Float32Array(1);var kr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hs=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function _c(i,t,e,n){let r=Yp(n);switch(e){case oc:return i*t;case po:return i*t/r.components*r.byteLength;case mo:return i*t/r.components*r.byteLength;case cc:return i*t*2/r.components*r.byteLength;case go:return i*t*2/r.components*r.byteLength;case lc:return i*t*3/r.components*r.byteLength;case Ke:return i*t*4/r.components*r.byteLength;case xo:return i*t*4/r.components*r.byteLength;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case bo:return Math.max(i,16)*Math.max(t,8)/4;case yo:case vo:return Math.max(i,8)*Math.max(t,8)/2;case wo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case ko:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ho:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case Rn:case ic:return{byteLength:1,components:1};case Wr:case rc:case Ii:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case Ci:case ho:case xn:return{byteLength:4,components:1};case sc:case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uf(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Kp(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,Z0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:r0,batching_vertex:s0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:y0,common:_0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:M0,emissivemap_fragment:S0,emissivemap_pars_fragment:T0,colorspace_fragment:E0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:I0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:U0,fog_fragment:N0,fog_pars_fragment:F0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:k0,lights_pars_begin:V0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:K0,lights_fragment_maps:J0,lights_fragment_end:$0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:e1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:r1,map_particle_pars_fragment:s1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:o1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:w1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:T1,project_vertex:E1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:U1,skinbase_vertex:N1,skinning_pars_vertex:F1,skinning_vertex:O1,skinnormal_vertex:B1,specularmap_fragment:z1,specularmap_pars_fragment:k1,tonemapping_fragment:V1,tonemapping_pars_fragment:H1,transmission_fragment:G1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:Z1,background_vert:K1,background_frag:J1,backgroundCube_vert:$1,backgroundCube_frag:j1,cube_vert:Q1,cube_frag:tm,depth_vert:em,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:rm,equirect_vert:sm,equirect_frag:am,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:fm,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:ym,meshphysical_vert:_m,meshphysical_frag:vm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Mm,points_frag:Sm,shadow_vert:Tm,shadow_frag:Em,sprite_vert:Am,sprite_frag:Rm},st={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Hn={basic:{uniforms:We([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:We([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new pt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:We([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:We([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:We([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new pt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:We([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:We([st.points,st.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:We([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:We([st.common,st.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:We([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:We([st.sprite,st.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:We([st.common,st.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:We([st.lights,st.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Hn.physical={uniforms:We([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var qo={r:0,b:0,g:0},nr=new En,Cm=new Rt;function Im(i,t,e,n,r,s,a){let o=new pt(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,E=g(v);E===null?p(o,l):E&&E.isColor&&(p(E,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===Ws)?(u===void 0&&(u=new ue(new Dr(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:er(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),nr.copy(y.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(nr)),u.material.toneMapped=Yt.getTransfer(E.colorSpace)!==te,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ue(new ni(2,2),new cn({name:"BackgroundMaterial",uniforms:er(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(E.colorSpace)!==te,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(qo,gc(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,y,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:S}}function Pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(M,P,F,B,G){let X=!1,V=h(B,F,P);s!==V&&(s=V,c(s.object)),X=d(M,B,F,G),X&&g(M,B,F,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(M,P,F,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,P,F){let B=F.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let X=G[P.id];X===void 0&&(X={},G[P.id]=X);let V=X[B];return V===void 0&&(V=f(l()),X[B]=V),V}function f(M){let P=[],F=[],B=[];for(let G=0;G<e;G++)P[G]=0,F[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,P,F,B){let G=s.attributes,X=P.attributes,V=0,$=F.getAttributes();for(let H in $)if($[H].location>=0){let lt=G[H],gt=X[H];if(gt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),lt===void 0||lt.attribute!==gt||gt&&lt.data!==gt.data)return!0;V++}return s.attributesNum!==V||s.index!==B}function g(M,P,F,B){let G={},X=P.attributes,V=0,$=F.getAttributes();for(let H in $)if($[H].location>=0){let lt=X[H];lt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));let gt={};gt.attribute=lt,lt&&lt.data&&(gt.data=lt.data),G[H]=gt,V++}s.attributes=G,s.attributesNum=V,s.index=B}function x(){let M=s.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let F=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;F[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),G[M]!==P&&(i.vertexAttribDivisor(M,P),G[M]=P)}function S(){let M=s.newAttributes,P=s.enabledAttributes;for(let F=0,B=P.length;F<B;F++)P[F]!==M[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(M,P,F,B,G,X,V){V===!0?i.vertexAttribIPointer(M,P,F,G,X):i.vertexAttribPointer(M,P,F,B,G,X)}function y(M,P,F,B){x();let G=B.attributes,X=F.getAttributes(),V=P.defaultAttributeValues;for(let $ in X){let H=X[$];if(H.location>=0){let nt=G[$];if(nt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){let lt=nt.normalized,gt=nt.itemSize,Dt=t.get(nt);if(Dt===void 0)continue;let Ht=Dt.buffer,Jt=Dt.type,Xt=Dt.bytesPerElement,Y=Jt===i.INT||Jt===i.UNSIGNED_INT||nt.gpuType===ho;if(nt.isInterleavedBufferAttribute){let K=nt.data,ut=K.stride,Ct=nt.offset;if(K.isInstancedInterleavedBuffer){for(let vt=0;vt<H.locationSize;vt++)p(H.location+vt,K.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<H.locationSize;vt++)m(H.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let vt=0;vt<H.locationSize;vt++)v(H.location+vt,gt/H.locationSize,Jt,lt,ut*Xt,(Ct+gt/H.locationSize*vt)*Xt,Y)}else{if(nt.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,nt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let K=0;K<H.locationSize;K++)v(H.location+K,gt/H.locationSize,Jt,lt,gt*Xt,gt/H.locationSize*K*Xt,Y)}}else if(V!==void 0){let lt=V[$];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(H.location,lt);break;case 3:i.vertexAttrib3fv(H.location,lt);break;case 4:i.vertexAttrib4fv(H.location,lt);break;default:i.vertexAttrib1fv(H.location,lt)}}}}S()}function E(){L();for(let M in n){let P=n[M];for(let F in P){let B=P[F];for(let G in B)u(B[G].object),delete B[G];delete P[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let F in P){let B=P[F];for(let G in B)u(B[G].object),delete B[G];delete P[F]}delete n[M.id]}function R(M){for(let P in n){let F=n[P];if(F[M.id]===void 0)continue;let B=F[M.id];for(let G in B)u(B[G].object),delete B[G];delete F[M.id]}}function L(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Lm(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dm(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Ke&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==xn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:T}}function Um(i){let t=this,e=null,n=0,r=!1,s=!1,a=new mn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let S=s?0:n,v=S*4,y=p.clippingState||null;l.value=y,y=u(g,f,v,d);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(h[v]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Nm(i){let t=new WeakMap;function e(a,o){return o===Hr?a.mapping=ji:o===lo&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hr||o===lo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ha(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Kr=4,uf=[.125,.215,.35,.446,.526,.582],sr=20,vc=new Ji,ff=new pt,bc=null,wc=0,Mc=0,Sc=!1,rr=(1+Math.sqrt(5))/2,Zr=1/rr,df=[new I(-rr,Zr,0),new I(rr,Zr,0),new I(-Zr,0,rr),new I(Zr,0,rr),new I(0,rr,-Zr),new I(0,rr,Zr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Fm=new I,Ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Fm}=s;bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bc,wc,Mc),this._renderer.xr.enabled=Sc,t.scissorTest=!1,Yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ae,minFilter:Ae,generateMipmaps:!1,type:Ii,format:Ke,colorSpace:Re,depthBuffer:!1},r=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Om(s)),this._blurMaterial=Bm(s,t,e)}return r}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,r,s){let l=new Me(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ff),h.toneMapping=ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Ce({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new ue(new Dr,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(ff),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));let E=this._cubeSize;Yo(r,y*E,v>2?E:0,E,E),h.setRenderTarget(r),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ji||t.mapping===Qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;Yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=df[(r-s-1)%df.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ue(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*sr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):sr;m>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);let p=[],S=0;for(let R=0;R<sr;++R){let L=R/x,w=Math.exp(-L*L/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[r],E=3*y*(r>v-Kr?r-v+Kr:0),T=4*(this._cubeSize-y);Yo(e,E,T,3*y,2*y),l.setRenderTarget(e),l.render(h,vc)}};function Om(i){let t=[],e=[],n=[],r=i,s=i-Kr+1+uf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Kr?l=uf[a-i+Kr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,L=T>2?0:-1,w=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];S.set(w,x*g*T),v.set(f,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let E=new ve;E.setAttribute("position",new oe(S,x)),E.setAttribute("uv",new oe(v,m)),E.setAttribute("faceIndex",new oe(y,p)),t.push(E),r>Kr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Bm(i,t,e){let n=new Float32Array(sr),r=new I(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function mf(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function gf(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function zm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hr||l===lo,u=l===ji||l===Qi;if(c||u){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ko(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new Ko(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vm(i,t,e,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let v=0,y=S.length;v<y;v+=3){let E=S[v+0],T=S[v+1],R=S[v+2];f.push(E,T,T,R,R,E)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let E=v+0,T=v+1,R=v+2;f.push(E,T,T,R,R,E)}}else return;let m=new(mc(f)?bs:vs)(f,1);m.version=x;let p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Hm(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Wm(i,t,e){let n=new WeakMap,r=new Kt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*h),R=new xs(T,y,E,h);R.type=xn,R.needsUpdate=!0;let L=v*4;for(let M=0;M<h;M++){let P=m[M],F=p[M],B=S[M],G=y*E*4*M;for(let X=0;X<P.count;X++){let V=X*L;d===!0&&(r.fromBufferAttribute(P,X),T[G+V+0]=r.x,T[G+V+1]=r.y,T[G+V+2]=r.z,T[G+V+3]=0),g===!0&&(r.fromBufferAttribute(F,X),T[G+V+4]=r.x,T[G+V+5]=r.y,T[G+V+6]=r.z,T[G+V+7]=0),x===!0&&(r.fromBufferAttribute(B,X),T[G+V+8]=r.x,T[G+V+9]=r.y,T[G+V+10]=r.z,T[G+V+11]=B.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new Et(y,E)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Xm(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var Nf=new Se,xf=new Is(1,1),Ff=new xs,Of=new ka,Bf=new Ms,yf=[],_f=[],vf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=yf[r];if(s===void 0&&(s=new Float32Array(r),yf[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),Pe(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),Pe(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Pe(e,n)}}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function og(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(xf.compareFunction=fc,s=xf):s=Nf,e.setTexture2D(t||s,r)}function lg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Of,r)}function cg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Bf,r)}function hg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Ff,r)}function ug(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return Km;case 35674:return Jm;case 35675:return $m;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return rg;case 36295:return sg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function fg(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xg(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _g(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function wg(i,t){i.uniform4iv(this.addr,t)}function Mg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function Tg(i,t){i.uniform3uiv(this.addr,t)}function Eg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){let n=this.cache,r=t.length,s=$o(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Nf,s[a])}function Rg(i,t,e){let n=this.cache,r=t.length,s=$o(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Of,s[a])}function Cg(i,t,e){let n=this.cache,r=t.length,s=$o(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Bf,s[a])}function Ig(i,t,e){let n=this.cache,r=t.length,s=$o(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Ff,s[a])}function Pg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Mg;case 36294:return Sg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}var Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function Lg(i,t,e){let n=i.name,r=n.length;for(Tc.lastIndex=0;;){let s=Tc.exec(n),a=Tc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Mf(e,c===void 0?new Ec(o,i,t):new Ac(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Rc(o),Mf(e,h)),e=h}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Lg(s,a,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dg=37297,Ug=0;function Ng(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tf=new Ot;function Fg(i){Yt._getMatrix(Tf,Yt.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ms:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Ng(i.getShaderSource(t),o)}else return s}function Og(i,t){let e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bg(i,t){let e;switch(t){case ku:e="Linear";break;case Vu:e="Reinhard";break;case Hu:e="Cineon";break;case Gu:e="ACESFilmic";break;case Xu:e="AgX";break;case oo:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new I;function zg(){Yt.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Js(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(Gg,Xg)}var Wg=new Map;function Xg(i,t){let e=Nt[t];if(e===void 0){let n=Wg.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(i){return i.replace(qg,Yg)}function Yg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function If(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gs?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Kg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function $g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function jg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Zg(e),c=Kg(e),u=Jg(e),h=$g(e),f=jg(e),d=kg(e),g=Vg(s),x=r.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(m=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Nt.tonemapping_pars_fragment:"",e.toneMapping!==ci?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=Cc(a),a=Af(a,e),a=Rf(a,e),o=Cc(o),o=Af(o,e),o=Rf(o,e),a=Cf(a),o=Cf(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+a,y=S+p+o,E=Sf(r,r.VERTEX_SHADER,v),T=Sf(r,r.FRAGMENT_SHADER,y);r.attachShader(x,E),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(P){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(E)||"",G=r.getShaderInfoLog(T)||"",X=F.trim(),V=B.trim(),$=G.trim(),H=!0,nt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,T);else{let lt=Ef(r,E,"vertex"),gt=Ef(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+lt+`
`+gt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||$==="")&&(nt=!1);nt&&(P.diagnostics={runnable:H,programLog:X,vertexShader:{log:V,prefix:m},fragmentShader:{log:$,prefix:p}})}r.deleteShader(E),r.deleteShader(T),L=new Jr(r,x),w=Hg(r,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,Dg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var t3=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=t3++,this.code=t,this.usedTimes=0}};function e3(i,t,e,n,r,s,a){let o=new ys,l=new Ic,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,F,B){let G=F.fog,X=B.geometry,V=w.isMeshStandardMaterial?F.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),H=$&&$.mapping===Ws?$.image.height:null,nt=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=lt!==void 0?lt.length:0,Dt=0;X.morphAttributes.position!==void 0&&(Dt=1),X.morphAttributes.normal!==void 0&&(Dt=2),X.morphAttributes.color!==void 0&&(Dt=3);let Ht,Jt,Xt,Y;if(nt){let jt=Hn[nt];Ht=jt.vertexShader,Jt=jt.fragmentShader}else Ht=w.vertexShader,Jt=w.fragmentShader,l.update(w),Xt=l.getVertexShaderID(w),Y=l.getFragmentShaderID(w);let K=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ct=B.isInstancedMesh===!0,vt=B.isBatchedMesh===!0,Gt=!!w.map,Te=!!w.matcap,C=!!$,le=!!w.aoMap,Ft=!!w.lightMap,Pt=!!w.bumpMap,xt=!!w.normalMap,ce=!!w.displacementMap,yt=!!w.emissiveMap,zt=!!w.metalnessMap,De=!!w.roughnessMap,ye=w.anisotropy>0,A=w.clearcoat>0,_=w.dispersion>0,O=w.iridescence>0,q=w.sheen>0,J=w.transmission>0,W=ye&&!!w.anisotropyMap,Mt=A&&!!w.clearcoatMap,it=A&&!!w.clearcoatNormalMap,_t=A&&!!w.clearcoatRoughnessMap,bt=O&&!!w.iridescenceMap,tt=O&&!!w.iridescenceThicknessMap,ct=q&&!!w.sheenColorMap,It=q&&!!w.sheenRoughnessMap,wt=!!w.specularMap,at=!!w.specularColorMap,Bt=!!w.specularIntensityMap,D=J&&!!w.transmissionMap,et=J&&!!w.thicknessMap,rt=!!w.gradientMap,ft=!!w.alphaMap,j=w.alphaTest>0,Z=!!w.alphaHash,mt=!!w.extensions,Ut=ci;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let se={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:Ht,fragmentShader:Jt,defines:w.defines,customVertexShaderID:Xt,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:vt,batchingColor:vt&&B._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&B.instanceColor!==null,instancingMorph:Ct&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Re,alphaToCoverage:!!w.alphaToCoverage,map:Gt,matcap:Te,envMap:C,envMapMode:C&&$.mapping,envMapCubeUVHeight:H,aoMap:le,lightMap:Ft,bumpMap:Pt,normalMap:xt,displacementMap:f&&ce,emissiveMap:yt,normalMapObjectSpace:xt&&w.normalMapType===Ju,normalMapTangentSpace:xt&&w.normalMapType===uc,metalnessMap:zt,roughnessMap:De,anisotropy:ye,anisotropyMap:W,clearcoat:A,clearcoatMap:Mt,clearcoatNormalMap:it,clearcoatRoughnessMap:_t,dispersion:_,iridescence:O,iridescenceMap:bt,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:ct,sheenRoughnessMap:It,specularMap:wt,specularColorMap:at,specularIntensityMap:Bt,transmission:J,transmissionMap:D,thicknessMap:et,gradientMap:rt,opaque:w.transparent===!1&&w.blending===Vi&&w.alphaToCoverage===!1,alphaMap:ft,alphaTest:j,alphaHash:Z,combine:w.combine,mapUv:Gt&&x(w.map.channel),aoMapUv:le&&x(w.aoMap.channel),lightMapUv:Ft&&x(w.lightMap.channel),bumpMapUv:Pt&&x(w.bumpMap.channel),normalMapUv:xt&&x(w.normalMap.channel),displacementMapUv:ce&&x(w.displacementMap.channel),emissiveMapUv:yt&&x(w.emissiveMap.channel),metalnessMapUv:zt&&x(w.metalnessMap.channel),roughnessMapUv:De&&x(w.roughnessMap.channel),anisotropyMapUv:W&&x(w.anisotropyMap.channel),clearcoatMapUv:Mt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(w.sheenRoughnessMap.channel),specularMapUv:wt&&x(w.specularMap.channel),specularColorMapUv:at&&x(w.specularColorMap.channel),specularIntensityMapUv:Bt&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:et&&x(w.thicknessMap.channel),alphaMapUv:ft&&x(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xt||ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Gt||ft),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Gt&&w.map.isVideoTexture===!0&&Yt.getTransfer(w.map.colorSpace)===te,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(w.emissiveMap.colorSpace)===te,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ge,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:mt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&w.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(S(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let M=g[w.type],P;if(M){let F=Hn[M];P=lf.clone(F.uniforms)}else P=w.uniforms;return P}function E(w,M){let P;for(let F=0,B=u.length;F<B;F++){let G=u[F];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Qg(i,M,w,s),u.push(P)),P}function T(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function R(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:L}}function n3(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function i3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(h,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function o(h,f,d,g,x,m){let p=a(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(h,f,d,g,x,m){let p=a(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||i3),n.length>1&&n.sort(f||Pf),r.length>1&&r.sort(f||Pf)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function r3(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Lf,i.set(n,[a])):r>=s.length?(a=new Lf,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function s3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new pt};break;case"SpotLight":e={position:new I,direction:new I,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function a3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o3=0;function l3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c3(i){let t=new s3,e=a3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let r=new I,s=new Rt,a=new Rt;function o(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,v=0,y=0,E=0,T=0,R=0;c.sort(l3);for(let w=0,M=c.length;w<M;w++){let P=c[w],F=P.color,B=P.intensity,G=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*B,h+=F.g*B,f+=F.b*B;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],B);R++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,H=e.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=V,d++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(F).multiplyScalar(B),V.distance=G,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;let $=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,$.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,y++}x++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(F).multiplyScalar(B),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let $=P.shadow,H=e.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(B),V.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==v||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=v,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=R,n.version=o3++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Df(i){let t=new c3(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function h3(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Df(i),t.set(r,[o])):s>=a.length?(o=new Df(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var u3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f3=`uniform sampler2D shadow_pass;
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
}`;function d3(i,t,e){let n=new Ti,r=new Et,s=new Et,a=new Kt,o=new Xa({depthPacking:Ku}),l=new qa,c={},u=e.maxTextureSize,h={[Tn]:ke,[ke]:Tn,[Ge]:Ge},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:u3,fragmentShader:f3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let p=this.type;this.render=function(T,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(li),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let X=0,V=T.length;X<V;X++){let $=T[X],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let nt=H.getFrameExtents();if(r.multiply(nt),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,H.mapSize.y=s.y)),H.map===null||B===!0||G===!0){let gt=this.type!==Vn?{minFilter:Be,magFilter:Be}:{};H.map!==null&&H.map.dispose(),H.map=new Fn(r.x,r.y,gt),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let lt=H.getViewportCount();for(let gt=0;gt<lt;gt++){let Dt=H.getViewport(gt);a.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),F.viewport(a),H.updateMatrices($,gt),n=H.getFrustum(),y(R,L,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===Vn&&S(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,P)};function S(T,R){let L=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,L,d,x,null)}function v(T,R,L,w){let M=null,P=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=M.uuid,B=R.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let X=G[B];X===void 0&&(X=M.clone(),G[B]=X,R.addEventListener("dispose",E)),M=X}if(M.visible=R.visible,M.wireframe=R.wireframe,w===Vn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=L}return M}function y(T,R,L,w,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let B=t.update(T),G=T.material;if(Array.isArray(G)){let X=B.groups;for(let V=0,$=X.length;V<$;V++){let H=X[V],nt=G[H.materialIndex];if(nt&&nt.visible){let lt=v(T,nt,w,M);T.onBeforeShadow(i,T,R,L,B,lt,H),i.renderBufferDirect(L,null,B,lt,T,H),T.onAfterShadow(i,T,R,L,B,lt,H)}}}else if(G.visible){let X=v(T,G,w,M);T.onBeforeShadow(i,T,R,L,B,X,null),i.renderBufferDirect(L,null,B,X,T,null),T.onAfterShadow(i,T,R,L,B,X,null)}}let F=T.children;for(let B=0,G=F.length;B<G;B++)y(F[B],R,L,w,M)}function E(T){T.target.removeEventListener("dispose",E);for(let L in c){let w=c[L],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var p3={[to]:eo,[no]:so,[io]:ao,[Hi]:ro,[eo]:to,[so]:no,[ao]:io,[ro]:Hi};function m3(i,t){function e(){let D=!1,et=new Kt,rt=null,ft=new Kt(0,0,0,0);return{setMask:function(j){rt!==j&&!D&&(i.colorMask(j,j,j,j),rt=j)},setLocked:function(j){D=j},setClear:function(j,Z,mt,Ut,se){se===!0&&(j*=Ut,Z*=Ut,mt*=Ut),et.set(j,Z,mt,Ut),ft.equals(et)===!1&&(i.clearColor(j,Z,mt,Ut),ft.copy(et))},reset:function(){D=!1,rt=null,ft.set(-1,0,0,0)}}}function n(){let D=!1,et=!1,rt=null,ft=null,j=null;return{setReversed:function(Z){if(et!==Z){let mt=t.get("EXT_clip_control");Z?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),et=Z;let Ut=j;j=null,this.setClear(Ut)}},getReversed:function(){return et},setTest:function(Z){Z?K(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Z){rt!==Z&&!D&&(i.depthMask(Z),rt=Z)},setFunc:function(Z){if(et&&(Z=p3[Z]),ft!==Z){switch(Z){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Z}},setLocked:function(Z){D=Z},setClear:function(Z){j!==Z&&(et&&(Z=1-Z),i.clearDepth(Z),j=Z)},reset:function(){D=!1,rt=null,ft=null,j=null,et=!1}}}function r(){let D=!1,et=null,rt=null,ft=null,j=null,Z=null,mt=null,Ut=null,se=null;return{setTest:function(jt){D||(jt?K(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(jt){et!==jt&&!D&&(i.stencilMask(jt),et=jt)},setFunc:function(jt,Xn,Pn){(rt!==jt||ft!==Xn||j!==Pn)&&(i.stencilFunc(jt,Xn,Pn),rt=jt,ft=Xn,j=Pn)},setOp:function(jt,Xn,Pn){(Z!==jt||mt!==Xn||Ut!==Pn)&&(i.stencilOp(jt,Xn,Pn),Z=jt,mt=Xn,Ut=Pn)},setLocked:function(jt){D=jt},setClear:function(jt){se!==jt&&(i.clearStencil(jt),se=jt)},reset:function(){D=!1,et=null,rt=null,ft=null,j=null,Z=null,mt=null,Ut=null,se=null}}}let s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,E=null,T=null,R=new pt(0,0,0),L=0,w=!1,M=null,P=null,F=null,B=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=$>=2);let nt=null,lt={},gt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Ht=new Kt().fromArray(gt),Jt=new Kt().fromArray(Dt);function Xt(D,et,rt,ft){let j=new Uint8Array(4),Z=i.createTexture();i.bindTexture(D,Z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<rt;mt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(et+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return Z}let Y={};Y[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Hi),Pt(!1),xt(jl),K(i.CULL_FACE),le(li);function K(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ut(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ct(D,et){return h[D]!==et?(i.bindFramebuffer(D,et),h[D]=et,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=et),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=et),!0):!1}function vt(D,et){let rt=d,ft=!1;if(D){rt=f.get(et),rt===void 0&&(rt=[],f.set(et,rt));let j=D.textures;if(rt.length!==j.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,mt=j.length;Z<mt;Z++)rt[Z]=i.COLOR_ATTACHMENT0+Z;rt.length=j.length,ft=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(rt)}function Gt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Te={[Mi]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};Te[Mu]=i.MIN,Te[Su]=i.MAX;let C={[Tu]:i.ZERO,[Eu]:i.ONE,[Au]:i.SRC_COLOR,[Na]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function le(D,et,rt,ft,j,Z,mt,Ut,se,jt){if(D===li){x===!0&&(ut(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),D!==vu){if(D!==m||jt!==w){if((p!==Mi||y!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,y=Mi),jt)switch(D){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vr:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,E=null,T=null,R.set(0,0,0),L=0,m=D,w=jt}return}j=j||et,Z=Z||rt,mt=mt||ft,(et!==p||j!==y)&&(i.blendEquationSeparate(Te[et],Te[j]),p=et,y=j),(rt!==S||ft!==v||Z!==E||mt!==T)&&(i.blendFuncSeparate(C[rt],C[ft],C[Z],C[mt]),S=rt,v=ft,E=Z,T=mt),(Ut.equals(R)===!1||se!==L)&&(i.blendColor(Ut.r,Ut.g,Ut.b,se),R.copy(Ut),L=se),m=D,w=!1}function Ft(D,et){D.side===Ge?ut(i.CULL_FACE):K(i.CULL_FACE);let rt=D.side===ke;et&&(rt=!rt),Pt(rt),D.blending===Vi&&D.transparent===!1?le(li):le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let ft=D.stencilWrite;o.setTest(ft),ft&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function xt(D){D!==xu?(K(i.CULL_FACE),D!==P&&(D===jl?i.cullFace(i.BACK):D===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),P=D}function ce(D){D!==F&&(V&&i.lineWidth(D),F=D)}function yt(D,et,rt){D?(K(i.POLYGON_OFFSET_FILL),(B!==et||G!==rt)&&(i.polygonOffset(et,rt),B=et,G=rt)):ut(i.POLYGON_OFFSET_FILL)}function zt(D){D?K(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function De(D){D===void 0&&(D=i.TEXTURE0+X-1),nt!==D&&(i.activeTexture(D),nt=D)}function ye(D,et,rt){rt===void 0&&(nt===null?rt=i.TEXTURE0+X-1:rt=nt);let ft=lt[rt];ft===void 0&&(ft={type:void 0,texture:void 0},lt[rt]=ft),(ft.type!==D||ft.texture!==et)&&(nt!==rt&&(i.activeTexture(rt),nt=rt),i.bindTexture(D,et||Y[D]),ft.type=D,ft.texture=et)}function A(){let D=lt[nt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(D){Ht.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ht.copy(D))}function It(D){Jt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Jt.copy(D))}function wt(D,et){let rt=c.get(et);rt===void 0&&(rt=new WeakMap,c.set(et,rt));let ft=rt.get(D);ft===void 0&&(ft=i.getUniformBlockIndex(et,D.name),rt.set(D,ft))}function at(D,et){let ft=c.get(et).get(D);l.get(et)!==ft&&(i.uniformBlockBinding(et,ft,D.__bindingPointIndex),l.set(et,ft))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,lt={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,E=null,T=null,R=new pt(0,0,0),L=0,w=!1,M=null,P=null,F=null,B=null,G=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:ut,bindFramebuffer:Ct,drawBuffers:vt,useProgram:Gt,setBlending:le,setMaterial:Ft,setFlipSided:Pt,setCullFace:xt,setLineWidth:ce,setPolygonOffset:yt,setScissorTest:zt,activeTexture:De,bindTexture:ye,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:bt,texImage3D:tt,updateUBOMapping:wt,uniformBlockBinding:at,texStorage2D:it,texStorage3D:_t,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:W,compressedTexSubImage3D:Mt,scissor:ct,viewport:It,reset:Bt}}function g3(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return d?new OffscreenCanvas(A,_):Ir("canvas")}function x(A,_,O){let q=1,J=ye(A);if((J.width>O||J.height>O)&&(q=O/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(q*J.width),Mt=Math.floor(q*J.height);h===void 0&&(h=g(W,Mt));let it=_?g(W,Mt):h;return it.width=W,it.height=Mt,it.getContext("2d").drawImage(A,0,0,W,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+Mt+")."),it}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,_,O,q,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=_;if(_===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),_===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),_===i.RGBA){let Mt=J?ms:Yt.getTransfer(q);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=Mt===te?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(A,_){let O;return A?_===null||_===Ci||_===Xr?O=i.DEPTH24_STENCIL8:_===xn?O=i.DEPTH32F_STENCIL8:_===Wr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ci||_===Xr?O=i.DEPTH_COMPONENT24:_===xn?O=i.DEPTH_COMPONENT32F:_===Wr&&(O=i.DEPTH_COMPONENT16),O}function E(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Be&&A.minFilter!==Ae?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function T(A){let _=A.target;_.removeEventListener("dispose",T),L(_),_.isVideoTexture&&u.delete(_)}function R(A){let _=A.target;_.removeEventListener("dispose",R),M(_)}function L(A){let _=n.get(A);if(_.__webglInit===void 0)return;let O=A.source,q=f.get(O);if(q){let J=q[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(A),Object.keys(q).length===0&&f.delete(O)}n.remove(A)}function w(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let O=A.source,q=f.get(O);delete q[_.__cacheKey],a.memory.textures--}function M(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let J=0;J<_.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[q][J]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=A.textures;for(let q=0,J=O.length;q<J;q++){let W=n.get(O[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(A)}let P=0;function F(){P=0}function B(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function G(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function X(A,_){let O=n.get(A);if(A.isVideoTexture&&zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,A,_);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function V(A,_){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Y(O,A,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function $(A,_){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Y(O,A,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function H(A,_){let O=n.get(A);if(A.version>0&&O.__version!==A.version){K(O,A,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let nt={[Un]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Rr]:i.MIRRORED_REPEAT},lt={[Be]:i.NEAREST,[co]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Ae]:i.LINEAR,[Gr]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},gt={[$u]:i.NEVER,[rf]:i.ALWAYS,[ju]:i.LESS,[fc]:i.LEQUAL,[Qu]:i.EQUAL,[nf]:i.GEQUAL,[tf]:i.GREATER,[ef]:i.NOTEQUAL};function Dt(A,_){if(_.type===xn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ae||_.magFilter===Gr||_.magFilter===tr||_.magFilter===An||_.minFilter===Ae||_.minFilter===Gr||_.minFilter===tr||_.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,nt[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,nt[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,nt[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,lt[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,lt[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,gt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Be||_.minFilter!==tr&&_.minFilter!==An||_.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ht(A,_){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",T));let q=_.source,J=f.get(q);J===void 0&&(J={},f.set(q,J));let W=G(_);if(W!==A.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[W].usedTimes++;let Mt=J[A.__cacheKey];Mt!==void 0&&(J[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(_)),A.__cacheKey=W,A.__webglTexture=J[W].texture}return O}function Jt(A,_,O){return Math.floor(Math.floor(A/O)/_)}function Xt(A,_,O,q){let W=A.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,q,_.data);else{W.sort((tt,ct)=>tt.start-ct.start);let Mt=0;for(let tt=1;tt<W.length;tt++){let ct=W[Mt],It=W[tt],wt=ct.start+ct.count,at=Jt(It.start,_.width,4),Bt=Jt(ct.start,_.width,4);It.start<=wt+1&&at===Bt&&Jt(It.start+It.count-1,_.width,4)===at?ct.count=Math.max(ct.count,It.start+It.count-ct.start):(++Mt,W[Mt]=It)}W.length=Mt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),_t=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let tt=0,ct=W.length;tt<ct;tt++){let It=W[tt],wt=Math.floor(It.start/4),at=Math.ceil(It.count/4),Bt=wt%_.width,D=Math.floor(wt/_.width),et=at,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Bt,D,et,rt,O,q,_.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Y(A,_,O){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);let J=Ht(A,_),W=_.source;e.bindTexture(q,A.__webglTexture,i.TEXTURE0+O);let Mt=n.get(W);if(W.version!==Mt.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let it=Yt.getPrimaries(Yt.workingColorSpace),_t=_.colorSpace===hi?null:Yt.getPrimaries(_.colorSpace),bt=_.colorSpace===hi||it===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let tt=x(_.image,!1,r.maxTextureSize);tt=De(_,tt);let ct=s.convert(_.format,_.colorSpace),It=s.convert(_.type),wt=v(_.internalFormat,ct,It,_.colorSpace,_.isVideoTexture);Dt(q,_);let at,Bt=_.mipmaps,D=_.isVideoTexture!==!0,et=Mt.__version===void 0||J===!0,rt=W.dataReady,ft=E(_,tt);if(_.isDepthTexture)wt=y(_.format===qr,_.type),et&&(D?e.texStorage2D(i.TEXTURE_2D,1,wt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,wt,tt.width,tt.height,0,ct,It,null));else if(_.isDataTexture)if(Bt.length>0){D&&et&&e.texStorage2D(i.TEXTURE_2D,ft,wt,Bt[0].width,Bt[0].height);for(let j=0,Z=Bt.length;j<Z;j++)at=Bt[j],D?rt&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,at.width,at.height,ct,It,at.data):e.texImage2D(i.TEXTURE_2D,j,wt,at.width,at.height,0,ct,It,at.data);_.generateMipmaps=!1}else D?(et&&e.texStorage2D(i.TEXTURE_2D,ft,wt,tt.width,tt.height),rt&&Xt(_,tt,ct,It)):e.texImage2D(i.TEXTURE_2D,0,wt,tt.width,tt.height,0,ct,It,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,wt,Bt[0].width,Bt[0].height,tt.depth);for(let j=0,Z=Bt.length;j<Z;j++)if(at=Bt[j],_.format!==Ke)if(ct!==null)if(D){if(rt)if(_.layerUpdates.size>0){let mt=_c(at.width,at.height,_.format,_.type);for(let Ut of _.layerUpdates){let se=at.data.subarray(Ut*mt/at.data.BYTES_PER_ELEMENT,(Ut+1)*mt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ut,at.width,at.height,1,ct,se)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,at.width,at.height,tt.depth,ct,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,wt,at.width,at.height,tt.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,at.width,at.height,tt.depth,ct,It,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,wt,at.width,at.height,tt.depth,0,ct,It,at.data)}else{D&&et&&e.texStorage2D(i.TEXTURE_2D,ft,wt,Bt[0].width,Bt[0].height);for(let j=0,Z=Bt.length;j<Z;j++)at=Bt[j],_.format!==Ke?ct!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,at.width,at.height,ct,at.data):e.compressedTexImage2D(i.TEXTURE_2D,j,wt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?rt&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,at.width,at.height,ct,It,at.data):e.texImage2D(i.TEXTURE_2D,j,wt,at.width,at.height,0,ct,It,at.data)}else if(_.isDataArrayTexture)if(D){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,wt,tt.width,tt.height,tt.depth),rt)if(_.layerUpdates.size>0){let j=_c(tt.width,tt.height,_.format,_.type);for(let Z of _.layerUpdates){let mt=tt.data.subarray(Z*j/tt.data.BYTES_PER_ELEMENT,(Z+1)*j/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,ct,It,mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ct,It,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,tt.width,tt.height,tt.depth,0,ct,It,tt.data);else if(_.isData3DTexture)D?(et&&e.texStorage3D(i.TEXTURE_3D,ft,wt,tt.width,tt.height,tt.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ct,It,tt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,tt.width,tt.height,tt.depth,0,ct,It,tt.data);else if(_.isFramebufferTexture){if(et)if(D)e.texStorage2D(i.TEXTURE_2D,ft,wt,tt.width,tt.height);else{let j=tt.width,Z=tt.height;for(let mt=0;mt<ft;mt++)e.texImage2D(i.TEXTURE_2D,mt,wt,j,Z,0,ct,It,null),j>>=1,Z>>=1}}else if(Bt.length>0){if(D&&et){let j=ye(Bt[0]);e.texStorage2D(i.TEXTURE_2D,ft,wt,j.width,j.height)}for(let j=0,Z=Bt.length;j<Z;j++)at=Bt[j],D?rt&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,ct,It,at):e.texImage2D(i.TEXTURE_2D,j,wt,ct,It,at);_.generateMipmaps=!1}else if(D){if(et){let j=ye(tt);e.texStorage2D(i.TEXTURE_2D,ft,wt,j.width,j.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,It,tt)}else e.texImage2D(i.TEXTURE_2D,0,wt,ct,It,tt);m(_)&&p(q),Mt.__version=W.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function K(A,_,O){if(_.image.length!==6)return;let q=Ht(A,_),J=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let W=n.get(J);if(J.version!==W.__version||q===!0){e.activeTexture(i.TEXTURE0+O);let Mt=Yt.getPrimaries(Yt.workingColorSpace),it=_.colorSpace===hi?null:Yt.getPrimaries(_.colorSpace),_t=_.colorSpace===hi||Mt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let bt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,ct=[];for(let Z=0;Z<6;Z++)!bt&&!tt?ct[Z]=x(_.image[Z],!0,r.maxCubemapSize):ct[Z]=tt?_.image[Z].image:_.image[Z],ct[Z]=De(_,ct[Z]);let It=ct[0],wt=s.convert(_.format,_.colorSpace),at=s.convert(_.type),Bt=v(_.internalFormat,wt,at,_.colorSpace),D=_.isVideoTexture!==!0,et=W.__version===void 0||q===!0,rt=J.dataReady,ft=E(_,It);Dt(i.TEXTURE_CUBE_MAP,_);let j;if(bt){D&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Bt,It.width,It.height);for(let Z=0;Z<6;Z++){j=ct[Z].mipmaps;for(let mt=0;mt<j.length;mt++){let Ut=j[mt];_.format!==Ke?wt!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,0,0,Ut.width,Ut.height,wt,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,Bt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,0,0,Ut.width,Ut.height,wt,at,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,Bt,Ut.width,Ut.height,0,wt,at,Ut.data)}}}else{if(j=_.mipmaps,D&&et){j.length>0&&ft++;let Z=ye(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Bt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ct[Z].width,ct[Z].height,wt,at,ct[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,ct[Z].width,ct[Z].height,0,wt,at,ct[Z].data);for(let mt=0;mt<j.length;mt++){let se=j[mt].image[Z].image;D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,0,0,se.width,se.height,wt,at,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,Bt,se.width,se.height,0,wt,at,se.data)}}else{D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,wt,at,ct[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,wt,at,ct[Z]);for(let mt=0;mt<j.length;mt++){let Ut=j[mt];D?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,0,0,wt,at,Ut.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,Bt,wt,at,Ut.image[Z])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),W.__version=J.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ut(A,_,O,q,J,W){let Mt=s.convert(O.format,O.colorSpace),it=s.convert(O.type),_t=v(O.internalFormat,Mt,it,O.colorSpace),bt=n.get(_),tt=n.get(O);if(tt.__renderTarget=_,!bt.__hasExternalTextures){let ct=Math.max(1,_.width>>W),It=Math.max(1,_.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,W,_t,ct,It,_.depth,0,Mt,it,null):e.texImage2D(J,W,_t,ct,It,0,Mt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,tt.__webglTexture,0,ce(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,tt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(A,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let q=_.depthTexture,J=q&&q.isDepthTexture?q.type:null,W=y(_.stencilBuffer,J),Mt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=ce(_);yt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,W,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,W,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,W,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{let q=_.textures;for(let J=0;J<q.length;J++){let W=q[J],Mt=s.convert(W.format,W.colorSpace),it=s.convert(W.type),_t=v(W.internalFormat,Mt,it,W.colorSpace),bt=ce(_);O&&yt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,_t,_.width,_.height):yt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,_t,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,_t,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let J=q.__webglTexture,W=ce(_);if(_.depthTexture.format===Cr)yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===qr)yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Gt(A){let _=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=q}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?vt(_.__webglFramebuffer[0],A):vt(_.__webglFramebuffer,A)}else if(O){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),Ct(_.__webglDepthbuffer[q],A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ct(_.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(A,_,O){let q=n.get(A);_!==void 0&&ut(q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Gt(A)}function C(A){let _=A.texture,O=n.get(A),q=n.get(_);A.addEventListener("dispose",R);let J=A.textures,W=A.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let it=0;it<6;it++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[it]=[];for(let _t=0;_t<_.mipmaps.length;_t++)O.__webglFramebuffer[it][_t]=i.createFramebuffer()}else O.__webglFramebuffer[it]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let it=0;it<_.mipmaps.length;it++)O.__webglFramebuffer[it]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let it=0,_t=J.length;it<_t;it++){let bt=n.get(J[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&yt(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let it=0;it<J.length;it++){let _t=J[it];O.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[it]);let bt=s.convert(_t.format,_t.colorSpace),tt=s.convert(_t.type),ct=v(_t.internalFormat,bt,tt,_t.colorSpace,A.isXRRenderTarget===!0),It=ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,O.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,_);for(let it=0;it<6;it++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)ut(O.__webglFramebuffer[it][_t],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t);else ut(O.__webglFramebuffer[it],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let it=0,_t=J.length;it<_t;it++){let bt=J[it],tt=n.get(bt),ct=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,tt.__webglTexture),Dt(ct,bt),ut(O.__webglFramebuffer,A,bt,i.COLOR_ATTACHMENT0+it,ct,0),m(bt)&&p(ct)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),Dt(it,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)ut(O.__webglFramebuffer[_t],A,_,i.COLOR_ATTACHMENT0,it,_t);else ut(O.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,it,0);m(_)&&p(it),e.unbindTexture()}A.depthBuffer&&Gt(A)}function le(A){let _=A.textures;for(let O=0,q=_.length;O<q;O++){let J=_[O];if(m(J)){let W=S(A),Mt=n.get(J).__webglTexture;e.bindTexture(W,Mt),p(W),e.unbindTexture()}}}let Ft=[],Pt=[];function xt(A){if(A.samples>0){if(yt(A)===!1){let _=A.textures,O=A.width,q=A.height,J=i.COLOR_BUFFER_BIT,W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),it=_.length>1;if(it)for(let bt=0;bt<_.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let _t=A.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let bt=0;bt<_.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[bt]);let tt=n.get(_[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,J,i.NEAREST),l===!0&&(Ft.length=0,Pt.length=0,Ft.push(i.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ft.push(W),Pt.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<_.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[bt]);let tt=n.get(_[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ce(A){return Math.min(r.maxSamples,A.samples)}function yt(A){let _=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function zt(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function De(A,_){let O=A.colorSpace,q=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Re&&O!==hi&&(Yt.getTransfer(O)===te?(q!==Ke||J!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Te,this.setupRenderTarget=C,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=yt}function x3(i,t){function e(n,r=hi){let s,a=Yt.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===rc)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===lc)return i.RGB;if(n===Ke)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===cc)return i.RG;if(n===go)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Xs||n===qs||n===Ys||n===Zs)if(a===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===_o||n===vo||n===bo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Mo||n===So)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wo||n===Mo)return a===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===So)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===To)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Vo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===zo)return a===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Go||n===Wo||n===Xo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_3=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ps(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:y3,fragmentShader:_3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends Nn{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Lc,p={},S=e.getContextAttributes(),v=null,y=null,E=[],T=[],R=new Et,L=null,w=new Me;w.viewport=new Kt;let M=new Me;M.viewport=new Kt;let P=[w,M],F=new Qa,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=E[Y];return K===void 0&&(K=new Ur,E[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=E[Y];return K===void 0&&(K=new Ur,E[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=E[Y];return K===void 0&&(K=new Ur,E[Y]=K),K.getHandSpace()};function X(Y){let K=T.indexOf(Y.inputSource);if(K===-1)return;let ut=E[K];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,c||a),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<E.length;Y++){let K=T[Y];K!==null&&(T[Y]=null,E[Y].disconnect(K))}B=null,G=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),d=null,f=null,h=null,r=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",V),r.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Ct=null,vt=null;S.depth&&(vt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=S.stencil?qr:Cr,Ct=S.stencil?Xr:Ci);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Gt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Fn(f.textureWidth,f.textureHeight,{format:Ke,type:Rn,depthTexture:new Is(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ut),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Fn(d.framebufferWidth,d.framebufferHeight,{format:Ke,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Xt.setContext(r),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let K=0;K<Y.removed.length;K++){let ut=Y.removed[K],Ct=T.indexOf(ut);Ct>=0&&(T[Ct]=null,E[Ct].disconnect(ut))}for(let K=0;K<Y.added.length;K++){let ut=Y.added[K],Ct=T.indexOf(ut);if(Ct===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=T.length){T.push(ut),Ct=Gt;break}else if(T[Gt]===null){T[Gt]=ut,Ct=Gt;break}if(Ct===-1)break}let vt=E[Ct];vt&&vt.connect(ut)}}let H=new I,nt=new I;function lt(Y,K,ut){H.setFromMatrixPosition(K.matrixWorld),nt.setFromMatrixPosition(ut.matrixWorld);let Ct=H.distanceTo(nt),vt=K.projectionMatrix.elements,Gt=ut.projectionMatrix.elements,Te=vt[14]/(vt[10]-1),C=vt[14]/(vt[10]+1),le=(vt[9]+1)/vt[5],Ft=(vt[9]-1)/vt[5],Pt=(vt[8]-1)/vt[0],xt=(Gt[8]+1)/Gt[0],ce=Te*Pt,yt=Te*xt,zt=Ct/(-Pt+xt),De=zt*-Pt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(De),Y.translateZ(zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ye=Te+zt,A=C+zt,_=ce-De,O=yt+(Ct-De),q=le*C/A*ye,J=Ft*C/A*ye;Y.projectionMatrix.makePerspective(_,O,q,J,ye,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function gt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,ut=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),F.near=M.near=w.near=K,F.far=M.far=w.far=ut,(B!==F.near||G!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,G=F.far),F.layers.mask=Y.layers.mask|6,w.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Ct=Y.parent,vt=F.cameras;gt(F,Ct);for(let Gt=0;Gt<vt.length;Gt++)gt(vt[Gt],Ct);vt.length===2?lt(F,w,M):F.projectionMatrix.copy(w.projectionMatrix),Dt(Y,F,Ct)};function Dt(Y,K,ut){ut===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let Ht=null;function Jt(Y,K){if(u=K.getViewerPose(c||a),g=K,u!==null){let ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ct=!1;ut.length!==F.cameras.length&&(F.cameras.length=0,Ct=!0);for(let C=0;C<ut.length;C++){let le=ut[C],Ft=null;if(d!==null)Ft=d.getViewport(le);else{let xt=h.getViewSubImage(f,le);Ft=xt.viewport,C===0&&(t.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(y))}let Pt=P[C];Pt===void 0&&(Pt=new Me,Pt.layers.enable(C),Pt.viewport=new Kt,P[C]=Pt),Pt.matrix.fromArray(le.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(le.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),C===0&&(F.matrix.copy(Pt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ct===!0&&F.cameras.push(Pt)}let vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let C=h.getDepthInformation(ut[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let C=0;C<ut.length;C++){let le=ut[C].camera;if(le){let Ft=p[le];Ft||(Ft=new Ps,p[le]=Ft);let Pt=h.getCameraImage(le);Ft.sourceTexture=Pt}}}}for(let ut=0;ut<E.length;ut++){let Ct=T[ut],vt=E[ut];Ct!==null&&vt!==void 0&&vt.update(Ct,K,c||a)}Ht&&Ht(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Xt=new Uf;Xt.setAnimationLoop(Jt),this.setAnimationLoop=function(Y){Ht=Y},this.dispose=function(){}}},ir=new En,v3=new Rt;function b3(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,ir.copy(y),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),m.envMapRotation.value.setFromMatrix4(v3.makeRotationFromEuler(ir)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function w3(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let y=v.program;n.uniformBlockBinding(S,y)}function c(S,v){let y=r[S.id];y===void 0&&(g(S),y=u(S),r[S.id]=y,S.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(S,E);let T=t.render.frame;s[S.id]!==T&&(f(S),s[S.id]=T)}function u(S){let v=h();S.__bindingPointIndex=v;let y=i.createBuffer(),E=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=r[S.id],y=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=y.length;T<R;T++){let L=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,M=L.length;w<M;w++){let P=L[w];if(d(P,T,w,E)===!0){let F=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],G=0;for(let X=0;X<B.length;X++){let V=B[X],$=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+G,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,v,y,E){let T=S.value,R=v+"_"+y;if(E[R]===void 0)return typeof T=="number"||typeof T=="boolean"?E[R]=T:E[R]=T.clone(),!0;{let L=E[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return E[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(S){let v=S.uniforms,y=0,E=16;for(let R=0,L=v.length;R<L;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,P=w.length;M<P;M++){let F=w[M],B=Array.isArray(F.value)?F.value:[F.value];for(let G=0,X=B.length;G<X;G++){let V=B[G],$=x(V),H=y%E,nt=H%$.boundary,lt=H+nt;y+=nt,lt!==0&&E-lt<$.storage&&(y+=E-lt),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=$.storage}}}let T=y%E;return T>0&&(y+=E-T),S.__size=y,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Jo=class{constructor(t={}){let{canvas:e=sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=_e;let T=0,R=0,L=null,w=-1,M=null,P=new Kt,F=new Kt,B=null,G=new pt(0),X=0,V=e.width,$=e.height,H=1,nt=null,lt=null,gt=new Kt(0,0,V,$),Dt=new Kt(0,0,V,$),Ht=!1,Jt=new Ti,Xt=!1,Y=!1,K=new Rt,ut=new I,Ct=new Kt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Te(){return L===null?H:1}let C=n;function le(b,U){return e.getContext(b,U)}try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",j,!1),C===null){let U="webgl2";if(C=le(U,b),C===null)throw le(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ft,Pt,xt,ce,yt,zt,De,ye,A,_,O,q,J,W,Mt,it,_t,bt,tt,ct,It,wt,at,Bt;function D(){Ft=new km(C),Ft.init(),wt=new x3(C,Ft),Pt=new Dm(C,Ft,t,wt),xt=new m3(C,Ft),Pt.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),ce=new Gm(C),yt=new n3,zt=new g3(C,Ft,xt,yt,Pt,wt,ce),De=new Nm(y),ye=new zm(y),A=new Kp(C),at=new Pm(C,A),_=new Vm(C,A,ce,at),O=new Xm(C,_,A,ce),tt=new Wm(C,Pt,zt),it=new Um(yt),q=new e3(y,De,ye,Ft,Pt,at,it),J=new b3(y,yt),W=new r3,Mt=new h3(Ft),bt=new Im(y,De,ye,xt,O,d,l),_t=new d3(y,O,Pt),Bt=new w3(C,ce,Pt,xt),ct=new Lm(C,Ft,ce),It=new Hm(C,Ft,ce),ce.programs=q.programs,y.capabilities=Pt,y.extensions=Ft,y.properties=yt,y.renderLists=W,y.shadowMap=_t,y.state=xt,y.info=ce}D();let et=new Dc(y,C);this.xr=et,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=Ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(V,$,!1))},this.getSize=function(b){return b.set(V,$)},this.setSize=function(b,U,z=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,$=U,e.width=Math.floor(b*H),e.height=Math.floor(U*H),z===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(V*H,$*H).floor()},this.setDrawingBufferSize=function(b,U,z){V=b,$=U,H=z,e.width=Math.floor(b*z),e.height=Math.floor(U*z),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,U,z,k){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,U,z,k),xt.viewport(P.copy(gt).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Dt)},this.setScissor=function(b,U,z,k){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,U,z,k),xt.scissor(F.copy(Dt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(b){xt.setScissorTest(Ht=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){lt=b},this.getClearColor=function(b){return b.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,z=!0){let k=0;if(b){let N=!1;if(L!==null){let Q=L.texture.format;N=Q===xo||Q===go||Q===mo}if(N){let Q=L.texture.type,ot=Q===Rn||Q===Ci||Q===Wr||Q===Xr||Q===uo||Q===fo,dt=bt.getClearColor(),ht=bt.getClearAlpha(),At=dt.r,Lt=dt.g,St=dt.b;ot?(g[0]=At,g[1]=Lt,g[2]=St,g[3]=ht,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=At,x[1]=Lt,x[2]=St,x[3]=ht,C.clearBufferiv(C.COLOR,0,x))}else k|=C.COLOR_BUFFER_BIT}U&&(k|=C.DEPTH_BUFFER_BIT),z&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",j,!1),bt.dispose(),W.dispose(),Mt.dispose(),yt.dispose(),De.dispose(),ye.dispose(),O.dispose(),at.dispose(),Bt.dispose(),q.dispose(),et.dispose(),et.removeEventListener("sessionstart",Pn),et.removeEventListener("sessionend",Ch),Ui.stop()};function rt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=ce.autoReset,U=_t.enabled,z=_t.autoUpdate,k=_t.needsUpdate,N=_t.type;D(),ce.autoReset=b,_t.enabled=U,_t.autoUpdate=z,_t.needsUpdate=k,_t.type=N}function j(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Z(b){let U=b.target;U.removeEventListener("dispose",Z),mt(U)}function mt(b){Ut(b),yt.remove(b)}function Ut(b){let U=yt.get(b).programs;U!==void 0&&(U.forEach(function(z){q.releaseProgram(z)}),b.isShaderMaterial&&q.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,z,k,N,Q){U===null&&(U=vt);let ot=N.isMesh&&N.matrixWorld.determinant()<0,dt=kd(b,U,z,k,N);xt.setMaterial(k,ot);let ht=z.index,At=1;if(k.wireframe===!0){if(ht=_.getWireframeAttribute(z),ht===void 0)return;At=2}let Lt=z.drawRange,St=z.attributes.position,qt=Lt.start*At,ee=(Lt.start+Lt.count)*At;Q!==null&&(qt=Math.max(qt,Q.start*At),ee=Math.min(ee,(Q.start+Q.count)*At)),ht!==null?(qt=Math.max(qt,0),ee=Math.min(ee,ht.count)):St!=null&&(qt=Math.max(qt,0),ee=Math.min(ee,St.count));let xe=ee-qt;if(xe<0||xe===1/0)return;at.setup(N,k,dt,z,ht);let ae,ie=ct;if(ht!==null&&(ae=A.get(ht),ie=It,ie.setIndex(ae)),N.isMesh)k.wireframe===!0?(xt.setLineWidth(k.wireframeLinewidth*Te()),ie.setMode(C.LINES)):ie.setMode(C.TRIANGLES);else if(N.isLine){let Tt=k.linewidth;Tt===void 0&&(Tt=1),xt.setLineWidth(Tt*Te()),N.isLineSegments?ie.setMode(C.LINES):N.isLineLoop?ie.setMode(C.LINE_LOOP):ie.setMode(C.LINE_STRIP)}else N.isPoints?ie.setMode(C.POINTS):N.isSprite&&ie.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Tt=N._multiDrawStarts,pe=N._multiDrawCounts,Zt=N._multiDrawCount,sn=ht?A.get(ht).bytesPerElement:1,fr=yt.get(k).currentProgram.getUniforms();for(let an=0;an<Zt;an++)fr.setValue(C,"_gl_DrawID",an),ie.render(Tt[an]/sn,pe[an])}else if(N.isInstancedMesh)ie.renderInstances(qt,xe,N.count);else if(z.isInstancedBufferGeometry){let Tt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,pe=Math.min(z.instanceCount,Tt);ie.renderInstances(qt,xe,pe)}else ie.render(qt,xe)};function se(b,U,z){b.transparent===!0&&b.side===Ge&&b.forceSinglePass===!1?(b.side=ke,b.needsUpdate=!0,ca(b,U,z),b.side=Tn,b.needsUpdate=!0,ca(b,U,z),b.side=Ge):ca(b,U,z)}this.compile=function(b,U,z=null){z===null&&(z=b),p=Mt.get(z),p.init(U),v.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==z&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let k=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Q=N.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){let dt=Q[ot];se(dt,z,N),k.add(dt)}else se(Q,z,N),k.add(Q)}),p=v.pop(),k},this.compileAsync=function(b,U,z=null){let k=this.compile(b,U,z);return new Promise(N=>{function Q(){if(k.forEach(function(ot){yt.get(ot).currentProgram.isReady()&&k.delete(ot)}),k.size===0){N(b);return}setTimeout(Q,10)}Ft.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let jt=null;function Xn(b){jt&&jt(b)}function Pn(){Ui.stop()}function Ch(){Ui.start()}let Ui=new Uf;Ui.setAnimationLoop(Xn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(b){jt=b,et.setAnimationLoop(b),b===null?Ui.stop():Ui.start()},et.addEventListener("sessionstart",Pn),et.addEventListener("sessionend",Ch),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(U),U=et.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,U,L),p=Mt.get(b,v.length),p.init(U),v.push(p),K.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Jt.setFromProjectionMatrix(K,Mn,U.reversedDepth),Y=this.localClippingEnabled,Xt=it.init(this.clippingPlanes,Y),m=W.get(b,S.length),m.init(),S.push(m),et.enabled===!0&&et.isPresenting===!0){let Q=y.xr.getDepthSensingMesh();Q!==null&&fl(Q,U,-1/0,y.sortObjects)}fl(b,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(nt,lt),Gt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Gt&&bt.addToRenderList(m,b),this.info.render.frame++,Xt===!0&&it.beginShadows();let z=p.state.shadowsArray;_t.render(z,b,U),Xt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let Q=U.cameras;if(N.length>0)for(let ot=0,dt=Q.length;ot<dt;ot++){let ht=Q[ot];Ph(k,N,b,ht)}Gt&&bt.render(b);for(let ot=0,dt=Q.length;ot<dt;ot++){let ht=Q[ot];Ih(m,b,ht,ht.viewport)}}else N.length>0&&Ph(k,N,b,U),Gt&&bt.render(b),Ih(m,b,U);L!==null&&R===0&&(zt.updateMultisampleRenderTarget(L),zt.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(y,b,U),at.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Xt===!0&&it.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function fl(b,U,z,k){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Jt.intersectsSprite(b)){k&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(K);let ot=O.update(b),dt=b.material;dt.visible&&m.push(b,ot,dt,z,Ct.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Jt.intersectsObject(b))){let ot=O.update(b),dt=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Ct.copy(ot.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(K)),Array.isArray(dt)){let ht=ot.groups;for(let At=0,Lt=ht.length;At<Lt;At++){let St=ht[At],qt=dt[St.materialIndex];qt&&qt.visible&&m.push(b,ot,qt,z,Ct.z,St)}}else dt.visible&&m.push(b,ot,dt,z,Ct.z,null)}}let Q=b.children;for(let ot=0,dt=Q.length;ot<dt;ot++)fl(Q[ot],U,z,k)}function Ih(b,U,z,k){let N=b.opaque,Q=b.transmissive,ot=b.transparent;p.setupLightsView(z),Xt===!0&&it.setGlobalState(y.clippingPlanes,z),k&&xt.viewport(P.copy(k)),N.length>0&&la(N,U,z),Q.length>0&&la(Q,U,z),ot.length>0&&la(ot,U,z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ph(b,U,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Fn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Ii:Rn,minFilter:An,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let Q=p.state.transmissionRenderTarget[k.id],ot=k.viewport||P;Q.setSize(ot.z*y.transmissionResolutionScale,ot.w*y.transmissionResolutionScale);let dt=y.getRenderTarget(),ht=y.getActiveCubeFace(),At=y.getActiveMipmapLevel();y.setRenderTarget(Q),y.getClearColor(G),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Gt&&bt.render(z);let Lt=y.toneMapping;y.toneMapping=ci;let St=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),Xt===!0&&it.setGlobalState(y.clippingPlanes,k),la(b,z,k),zt.updateMultisampleRenderTarget(Q),zt.updateRenderTargetMipmap(Q),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ee=0,xe=U.length;ee<xe;ee++){let ae=U[ee],ie=ae.object,Tt=ae.geometry,pe=ae.material,Zt=ae.group;if(pe.side===Ge&&ie.layers.test(k.layers)){let sn=pe.side;pe.side=ke,pe.needsUpdate=!0,Lh(ie,z,k,Tt,pe,Zt),pe.side=sn,pe.needsUpdate=!0,qt=!0}}qt===!0&&(zt.updateMultisampleRenderTarget(Q),zt.updateRenderTargetMipmap(Q))}y.setRenderTarget(dt,ht,At),y.setClearColor(G,X),St!==void 0&&(k.viewport=St),y.toneMapping=Lt}function la(b,U,z){let k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,Q=b.length;N<Q;N++){let ot=b[N],dt=ot.object,ht=ot.geometry,At=ot.group,Lt=ot.material;Lt.allowOverride===!0&&k!==null&&(Lt=k),dt.layers.test(z.layers)&&Lh(dt,U,z,ht,Lt,At)}}function Lh(b,U,z,k,N,Q){b.onBeforeRender(y,U,z,k,N,Q),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(y,U,z,k,b,Q),N.transparent===!0&&N.side===Ge&&N.forceSinglePass===!1?(N.side=ke,N.needsUpdate=!0,y.renderBufferDirect(z,U,k,N,b,Q),N.side=Tn,N.needsUpdate=!0,y.renderBufferDirect(z,U,k,N,b,Q),N.side=Ge):y.renderBufferDirect(z,U,k,N,b,Q),b.onAfterRender(y,U,z,k,N,Q)}function ca(b,U,z){U.isScene!==!0&&(U=vt);let k=yt.get(b),N=p.state.lights,Q=p.state.shadowsArray,ot=N.state.version,dt=q.getParameters(b,N.state,Q,U,z),ht=q.getProgramCacheKey(dt),At=k.programs;k.environment=b.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(b.isMeshStandardMaterial?ye:De).get(b.envMap||k.environment),k.envMapRotation=k.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",Z),At=new Map,k.programs=At);let Lt=At.get(ht);if(Lt!==void 0){if(k.currentProgram===Lt&&k.lightsStateVersion===ot)return Uh(b,dt),Lt}else dt.uniforms=q.getUniforms(b),b.onBeforeCompile(dt,y),Lt=q.acquireProgram(dt,ht),At.set(ht,Lt),k.uniforms=dt.uniforms;let St=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(St.clippingPlanes=it.uniform),Uh(b,dt),k.needsLights=Hd(b),k.lightsStateVersion=ot,k.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Lt,k.uniformsList=null,Lt}function Dh(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Jr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Uh(b,U){let z=yt.get(b);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function kd(b,U,z,k,N){U.isScene!==!0&&(U=vt),zt.resetTextureUnits();let Q=U.fog,ot=k.isMeshStandardMaterial?U.environment:null,dt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Re,ht=(k.isMeshStandardMaterial?ye:De).get(k.envMap||ot),At=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Lt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),St=!!z.morphAttributes.position,qt=!!z.morphAttributes.normal,ee=!!z.morphAttributes.color,xe=ci;k.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xe=y.toneMapping);let ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ie=ae!==void 0?ae.length:0,Tt=yt.get(k),pe=p.state.lights;if(Xt===!0&&(Y===!0||b!==M)){let qe=b===M&&k.id===w;it.setState(k,b,qe)}let Zt=!1;k.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==pe.state.version||Tt.outputColorSpace!==dt||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==ht||k.fog===!0&&Tt.fog!==Q||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==At||Tt.vertexTangents!==Lt||Tt.morphTargets!==St||Tt.morphNormals!==qt||Tt.morphColors!==ee||Tt.toneMapping!==xe||Tt.morphTargetsCount!==ie)&&(Zt=!0):(Zt=!0,Tt.__version=k.version);let sn=Tt.currentProgram;Zt===!0&&(sn=ca(k,U,N));let fr=!1,an=!1,rs=!1,me=sn.getUniforms(),fn=Tt.uniforms;if(xt.useProgram(sn.program)&&(fr=!0,an=!0,rs=!0),k.id!==w&&(w=k.id,an=!0),fr||M!==b){xt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),me.setValue(C,"projectionMatrix",b.projectionMatrix),me.setValue(C,"viewMatrix",b.matrixWorldInverse);let Qe=me.map.cameraPosition;Qe!==void 0&&Qe.setValue(C,ut.setFromMatrixPosition(b.matrixWorld)),Pt.logarithmicDepthBuffer&&me.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&me.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,an=!0,rs=!0)}if(N.isSkinnedMesh){me.setOptional(C,N,"bindMatrix"),me.setOptional(C,N,"bindMatrixInverse");let qe=N.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),me.setValue(C,"boneTexture",qe.boneTexture,zt))}N.isBatchedMesh&&(me.setOptional(C,N,"batchingTexture"),me.setValue(C,"batchingTexture",N._matricesTexture,zt),me.setOptional(C,N,"batchingIdTexture"),me.setValue(C,"batchingIdTexture",N._indirectTexture,zt),me.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&me.setValue(C,"batchingColorTexture",N._colorsTexture,zt));let dn=z.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&tt.update(N,z,sn),(an||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,me.setValue(C,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(fn.envMap.value=ht,fn.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),an&&(me.setValue(C,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&Vd(fn,rs),Q&&k.fog===!0&&J.refreshFogUniforms(fn,Q),J.refreshMaterialUniforms(fn,k,H,$,p.state.transmissionRenderTarget[b.id]),Jr.upload(C,Dh(Tt),fn,zt)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Jr.upload(C,Dh(Tt),fn,zt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&me.setValue(C,"center",N.center),me.setValue(C,"modelViewMatrix",N.modelViewMatrix),me.setValue(C,"normalMatrix",N.normalMatrix),me.setValue(C,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let qe=k.uniformsGroups;for(let Qe=0,dl=qe.length;Qe<dl;Qe++){let Ni=qe[Qe];Bt.update(Ni,sn),Bt.bind(Ni,sn)}}return sn}function Vd(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Hd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,U,z){let k=yt.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),yt.get(b.texture).__webglTexture=U,yt.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let z=yt.get(b);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let Gd=C.createFramebuffer();this.setRenderTarget=function(b,U=0,z=0){L=b,T=U,R=z;let k=!0,N=null,Q=!1,ot=!1;if(b){let ht=yt.get(b);if(ht.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(ht.__webglFramebuffer===void 0)zt.setupRenderTarget(b);else if(ht.__hasExternalTextures)zt.rebindTextures(b,yt.get(b.texture).__webglTexture,yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let St=b.depthTexture;if(ht.__boundDepthTexture!==St){if(St!==null&&yt.has(St)&&(b.width!==St.image.width||b.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(b)}}let At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ot=!0);let Lt=yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?N=Lt[U][z]:N=Lt[U],Q=!0):b.samples>0&&zt.useMultisampledRTT(b)===!1?N=yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[z]:N=Lt,P.copy(b.viewport),F.copy(b.scissor),B=b.scissorTest}else P.copy(gt).multiplyScalar(H).floor(),F.copy(Dt).multiplyScalar(H).floor(),B=Ht;if(z!==0&&(N=Gd),xt.bindFramebuffer(C.FRAMEBUFFER,N)&&k&&xt.drawBuffers(b,N),xt.viewport(P),xt.scissor(F),xt.setScissorTest(B),Q){let ht=yt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,z)}else if(ot){let ht=U;for(let At=0;At<b.textures.length;At++){let Lt=yt.get(b.textures[At]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+At,Lt.__webglTexture,z,ht)}}else if(b!==null&&z!==0){let ht=yt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ht.__webglTexture,z)}w=-1},this.readRenderTargetPixels=function(b,U,z,k,N,Q,ot,dt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ot!==void 0&&(ht=ht[ot]),ht){xt.bindFramebuffer(C.FRAMEBUFFER,ht);try{let At=b.textures[dt],Lt=At.format,St=At.type;if(!Pt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-k&&z>=0&&z<=b.height-N&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+dt),C.readPixels(U,z,k,N,wt.convert(Lt),wt.convert(St),Q))}finally{let At=L!==null?yt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(C.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,U,z,k,N,Q,ot,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ot!==void 0&&(ht=ht[ot]),ht)if(U>=0&&U<=b.width-k&&z>=0&&z<=b.height-N){xt.bindFramebuffer(C.FRAMEBUFFER,ht);let At=b.textures[dt],Lt=At.format,St=At.type;if(!Pt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qt),C.bufferData(C.PIXEL_PACK_BUFFER,Q.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+dt),C.readPixels(U,z,k,N,wt.convert(Lt),wt.convert(St),0);let ee=L!==null?yt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(C.FRAMEBUFFER,ee);let xe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await af(C,xe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Q),C.deleteBuffer(qt),C.deleteSync(xe),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,z=0){let k=Math.pow(2,-z),N=Math.floor(b.image.width*k),Q=Math.floor(b.image.height*k),ot=U!==null?U.x:0,dt=U!==null?U.y:0;zt.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,ot,dt,N,Q),xt.unbindTexture()};let Wd=C.createFramebuffer(),Xd=C.createFramebuffer();this.copyTextureToTexture=function(b,U,z=null,k=null,N=0,Q=null){Q===null&&(N!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=N,N=0):Q=0);let ot,dt,ht,At,Lt,St,qt,ee,xe,ae=b.isCompressedTexture?b.mipmaps[Q]:b.image;if(z!==null)ot=z.max.x-z.min.x,dt=z.max.y-z.min.y,ht=z.isBox3?z.max.z-z.min.z:1,At=z.min.x,Lt=z.min.y,St=z.isBox3?z.min.z:0;else{let dn=Math.pow(2,-N);ot=Math.floor(ae.width*dn),dt=Math.floor(ae.height*dn),b.isDataArrayTexture?ht=ae.depth:b.isData3DTexture?ht=Math.floor(ae.depth*dn):ht=1,At=0,Lt=0,St=0}k!==null?(qt=k.x,ee=k.y,xe=k.z):(qt=0,ee=0,xe=0);let ie=wt.convert(U.format),Tt=wt.convert(U.type),pe;U.isData3DTexture?(zt.setTexture3D(U,0),pe=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),pe=C.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),pe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let Zt=C.getParameter(C.UNPACK_ROW_LENGTH),sn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),fr=C.getParameter(C.UNPACK_SKIP_PIXELS),an=C.getParameter(C.UNPACK_SKIP_ROWS),rs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ae.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,At),C.pixelStorei(C.UNPACK_SKIP_ROWS,Lt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,St);let me=b.isDataArrayTexture||b.isData3DTexture,fn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let dn=yt.get(b),qe=yt.get(U),Qe=yt.get(dn.__renderTarget),dl=yt.get(qe.__renderTarget);xt.bindFramebuffer(C.READ_FRAMEBUFFER,Qe.__webglFramebuffer),xt.bindFramebuffer(C.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let Ni=0;Ni<ht;Ni++)me&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(b).__webglTexture,N,St+Ni),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,Q,xe+Ni)),C.blitFramebuffer(At,Lt,ot,dt,qt,ee,ot,dt,C.DEPTH_BUFFER_BIT,C.NEAREST);xt.bindFramebuffer(C.READ_FRAMEBUFFER,null),xt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||yt.has(b)){let dn=yt.get(b),qe=yt.get(U);xt.bindFramebuffer(C.READ_FRAMEBUFFER,Wd),xt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Xd);for(let Qe=0;Qe<ht;Qe++)me?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,dn.__webglTexture,N,St+Qe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,dn.__webglTexture,N),fn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.__webglTexture,Q,xe+Qe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qe.__webglTexture,Q),N!==0?C.blitFramebuffer(At,Lt,ot,dt,qt,ee,ot,dt,C.COLOR_BUFFER_BIT,C.NEAREST):fn?C.copyTexSubImage3D(pe,Q,qt,ee,xe+Qe,At,Lt,ot,dt):C.copyTexSubImage2D(pe,Q,qt,ee,At,Lt,ot,dt);xt.bindFramebuffer(C.READ_FRAMEBUFFER,null),xt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else fn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(pe,Q,qt,ee,xe,ot,dt,ht,ie,Tt,ae.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(pe,Q,qt,ee,xe,ot,dt,ht,ie,ae.data):C.texSubImage3D(pe,Q,qt,ee,xe,ot,dt,ht,ie,Tt,ae):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Q,qt,ee,ot,dt,ie,Tt,ae.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Q,qt,ee,ae.width,ae.height,ie,ae.data):C.texSubImage2D(C.TEXTURE_2D,Q,qt,ee,ot,dt,ie,Tt,ae);C.pixelStorei(C.UNPACK_ROW_LENGTH,Zt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,sn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,fr),C.pixelStorei(C.UNPACK_SKIP_ROWS,an),C.pixelStorei(C.UNPACK_SKIP_IMAGES,rs),Q===0&&U.generateMipmaps&&C.generateMipmap(pe),xt.unbindTexture()},this.initRenderTarget=function(b){yt.get(b).__webglFramebuffer===void 0&&zt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?zt.setTextureCube(b,0):b.isData3DTexture?zt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?zt.setTexture2DArray(b,0):zt.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){T=0,R=0,L=null,xt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};async function zf(i){let t=new DataView(i);if(t.getUint32(0,!0)!==1179937895||t.getUint32(8,!0)!==i.byteLength)throw Error("Incomplete scene");let e=t.getUint32(12,!0),n=e+28,r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,e))),s=new Ne,a=new Map,o=[];for(let h of r.textures){let f=r.images[h.source],d=r.bufferViews[f.bufferView],g=new Blob([new Uint8Array(i,n+d.byteOffset,d.byteLength)],{type:f.mimeType}),x;try{x=await createImageBitmap(g,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{let p=URL.createObjectURL(g);try{x=new Image,x.src=p,await x.decode()}finally{URL.revokeObjectURL(p)}}let m=new Se(x);m.flipY=!1,m.wrapS=m.wrapT=Un,m.needsUpdate=!0,o.push(m)}let l=new Map;function c(h,f){let d=2*h+Number(f);if(l.has(d))return l.get(d);let g=r.materials[h],x=g.pbrMetallicRoughness||{},m=new ii({vertexColors:!0,flatShading:!f,side:Ge,roughness:x.roughnessFactor??1});return m.userData=g.extras||{},x.baseColorTexture&&(m.map=o[x.baseColorTexture.index],m.map.colorSpace=_e),g.normalTexture&&(m.normalMap=o[g.normalTexture.index],m.normalScale.setScalar(g.normalTexture.scale??1)),g.occlusionTexture&&(m.aoMap=o[g.occlusionTexture.index],m.aoMap.channel=g.occlusionTexture.texCoord??0),l.set(d,m),m}function u(h){let f=r.accessors[h],d=r.bufferViews[f.bufferView],g={5120:Int8Array,5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[f.componentType],x={VEC2:2,VEC3:3,VEC4:4,SCALAR:1}[f.type];if(d.byteStride||!g||!x)throw Error("Invalid mobile layout");return new oe(new g(i,n+(d.byteOffset||0)+(f.byteOffset||0),x*f.count),x,!!f.normalized)}for(let h of r.scenes[0].nodes){let f=r.nodes[h],d=new Ne;d.name=f.name,d.userData=f.extras||{},f.matrix&&d.applyMatrix4(new Rt().fromArray(f.matrix)),f.translation&&d.position.fromArray(f.translation),f.rotation&&d.quaternion.fromArray(f.rotation),f.scale&&d.scale.fromArray(f.scale);for(let g of f.children){let x=r.nodes[g],m=r.meshes[x.mesh].primitives[0],p=a.get(x.mesh);if(!p){p=new ve,p.setAttribute("position",u(m.attributes.POSITION)),p.setAttribute("color",u(m.attributes.COLOR_0));for(let[y,E]of[["NORMAL","normal"],["TEXCOORD_0","uv"],["TEXCOORD_1","uv1"]])m.attributes[y]!=null&&p.setAttribute(E,u(m.attributes[y]));p.setIndex(u(m.indices));let v=r.accessors[m.attributes.POSITION];p.boundingBox=new ze(new I(...v.min),new I(...v.max)),p.boundingSphere=p.boundingBox.getBoundingSphere(new Fe),a.set(x.mesh,p)}let S=new ue(p,c(m.material,!!p.attributes.normal));S.name=x.name,d.add(S)}s.add(d)}return{scene:s}}function kf(i){let t=new URLSearchParams(i.location.search).get("mobile");if(t==="1"||t==="0")return t==="1";let e=i.navigator;return/Android|iPhone|iPad|iPod|Mobile/i.test(e.userAgent)||e.maxTouchPoints>1&&(/Mac/.test(e.platform)||i.matchMedia("(pointer:coarse)").matches)}function Vf(){let i=document.querySelector("#music");if(!i?.dataset?.track)return;let t=new Audio;t.loop=!0,t.preload="none",t.volume=.55;let e="daming-music",n=document.querySelector("#score"),r={pozhen:["\u7834\u9635\u884C","\u7834\u9663\u884C","Breaking the Ranks"],taiye:["\u592A\u6DB2\u6E05\u6CE2","\u592A\u6DB2\u6E05\u6CE2","Ripples on Taiye"],chunyou:["\u66F2\u6C5F\u6625\u6E38","\u66F2\u6C5F\u6625\u904A","Spring at Qujiang"]};if(n){try{let d=localStorage.getItem("daming-score");Object.hasOwn(r,d)&&(n.value=d)}catch{}i.dataset.track="assets/audio/"+n.value+".mp3",n.onchange=()=>{++o,t.pause(),i.dataset.track="assets/audio/"+n.value+".mp3",t.src=i.dataset.track;try{localStorage.setItem("daming-score",n.value)}catch{}s?h(!0):c()}}let s=!0,a="waiting",o=0;try{s=localStorage.getItem(e)!=="off"}catch{}let l={"zh-CN":["\u266A \u97F3\u4E50\u5F00","\u266A \u97F3\u4E50\u5173","\u25B7 \u64AD\u653E\u97F3\u4E50","\u21BB \u91CD\u8BD5\u97F3\u4E50","\u7834\u9635\u884C"],"zh-Hant":["\u266A \u97F3\u6A02\u958B","\u266A \u97F3\u6A02\u95DC","\u25B7 \u64AD\u653E\u97F3\u6A02","\u21BB \u91CD\u8A66\u97F3\u6A02","\u7834\u9663\u884C"],en:["\u266A Music on","\u266A Music off","\u25B7 Play music","\u21BB Retry music","Breaking the Ranks"]};function c(){let d=l[document.documentElement.lang]||l["zh-CN"],g=s?a==="blocked"?2:a==="error"?3:0:1;i.textContent=d[g];let x=document.documentElement.lang,m=x==="en"?2:x==="zh-Hant"?1:0;if(n){for(let p of n.options)p.textContent=r[p.value][m];n.setAttribute("aria-label",["\u9009\u62E9\u5510\u98CE\u4E50\u66F2","\u9078\u64C7\u5510\u98A8\u6A02\u66F2","Choose Tang-inspired music"][m])}i.title=n?r[n.value][m]:d[4],i.setAttribute("aria-pressed",String(s&&g===0))}function u(d){s=d;try{localStorage.setItem(e,d?"on":"off")}catch{}d?h():(++o,t.pause(),a="off",c())}async function h(d=!1){if(!s)return;let g=++o;try{if((!t.src||t.error)&&(t.src=i.dataset.track),d&&(t.currentTime=0),a="waiting",c(),await t.play(),g!==o)return;a="playing"}catch(x){if(g!==o)return;a=x.name==="NotAllowedError"?"blocked":"error"}c()}i.onclick=()=>u(!s||a==="blocked"||a==="error");function f(d){!s||!t.paused||i.contains(d.target)||n?.contains(d.target)||d.target===document.querySelector("#tour")||d.type==="keydown"&&(d.repeat||d.metaKey||d.ctrlKey||d.altKey)||(a==="blocked"||a==="waiting"||a==="playing")&&h()}for(let d of["pointerdown","touchend","keydown","click"])document.addEventListener(d,f,{capture:!0,passive:!0});return new MutationObserver(c).observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}),s?h():c(),{restart:()=>h(!0)}}var Hf='<path fill="#eee3c7" stroke="#75543e" stroke-width="9" d="M-700 0V-2256H435L396 -1050H700V0Z"/><rect x="-646" y="-182" width="184" height="158" fill="#d7c6a5"/><rect x="-646" y="-372" width="184" height="158" fill="#d7c6a5"/><rect x="-646" y="-584" width="184" height="158" fill="#d7c6a5"/><rect x="-390" y="-198" width="126" height="150" fill="#d7c6a5"/><rect x="-390" y="-409" width="126" height="150" fill="#d7c6a5"/><rect x="-273" y="-591.5" width="112" height="89" fill="#d7c6a5"/><rect x="-393" y="-593" width="96" height="98" fill="#d7c6a5"/><rect x="-273" y="-758" width="114" height="130" fill="#d7c6a5"/><rect x="-272" y="-895" width="112" height="102" fill="#d7c6a5"/><rect x="-272" y="-1037" width="114" height="80" fill="#d7c6a5"/><rect x="-404.5" y="-753" width="97" height="104" fill="#d7c6a5"/><rect x="-653" y="-754" width="188" height="106" fill="#d7c6a5"/><rect x="-404.5" y="-899" width="97" height="104" fill="#d7c6a5"/><rect x="-653" y="-900" width="188" height="106" fill="#d7c6a5"/><rect x="-404.5" y="-1032" width="97" height="84" fill="#d7c6a5"/><rect x="-653" y="-1031" width="188" height="82" fill="#d7c6a5"/><rect x="-280" y="-1174.5" width="118" height="123" fill="#d7c6a5"/><rect x="-383.5" y="-1180.5" width="89" height="109" fill="#d7c6a5"/><rect x="462" y="-182" width="184" height="158" fill="#d7c6a5"/><rect x="462" y="-372" width="184" height="158" fill="#d7c6a5"/><rect x="462" y="-584" width="184" height="158" fill="#d7c6a5"/><rect x="264" y="-198" width="126" height="150" fill="#d7c6a5"/><rect x="264" y="-409" width="126" height="150" fill="#d7c6a5"/><rect x="161" y="-591.5" width="112" height="89" fill="#d7c6a5"/><rect x="297" y="-593" width="96" height="98" fill="#d7c6a5"/><rect x="159" y="-758" width="114" height="130" fill="#d7c6a5"/><rect x="160" y="-895" width="112" height="102" fill="#d7c6a5"/><rect x="158" y="-1037" width="114" height="80" fill="#d7c6a5"/><rect x="307.5" y="-753" width="97" height="104" fill="#d7c6a5"/><rect x="465" y="-754" width="188" height="106" fill="#d7c6a5"/><rect x="307.5" y="-899" width="97" height="104" fill="#d7c6a5"/><rect x="465" y="-900" width="188" height="106" fill="#d7c6a5"/><rect x="307.5" y="-1032" width="97" height="84" fill="#d7c6a5"/><rect x="465" y="-1031" width="188" height="82" fill="#d7c6a5"/><rect x="162" y="-1174.5" width="118" height="123" fill="#d7c6a5"/><rect x="294.5" y="-1180.5" width="89" height="109" fill="#d7c6a5"/><rect x="-673" y="-1223" width="108" height="136" fill="#d7c6a5"/><rect x="-526" y="-1214" width="122" height="118" fill="#d7c6a5"/><rect x="-673" y="-1392" width="108" height="136" fill="#d7c6a5"/><rect x="-673" y="-1571" width="108" height="136" fill="#d7c6a5"/><rect x="-526" y="-1562" width="122" height="118" fill="#d7c6a5"/><rect x="-673" y="-1744" width="108" height="136" fill="#d7c6a5"/><rect x="-526" y="-1735" width="122" height="118" fill="#d7c6a5"/><rect x="311" y="-1428" width="60" height="92" fill="#d7c6a5"/><rect x="311" y="-1560" width="60" height="92" fill="#d7c6a5"/><rect x="311" y="-1677" width="60" height="92" fill="#d7c6a5"/><rect x="-665" y="-1878" width="114" height="124" fill="#d7c6a5"/><rect x="-519" y="-1878" width="130" height="124" fill="#d7c6a5"/><rect x="-351" y="-1878" width="130" height="124" fill="#d7c6a5"/><rect x="-182" y="-1878" width="130" height="124" fill="#d7c6a5"/><rect x="40" y="-1878" width="130" height="124" fill="#d7c6a5"/><rect x="214" y="-1878" width="130" height="124" fill="#d7c6a5"/><rect x="-671" y="-2042" width="114" height="124" fill="#d7c6a5"/><rect x="-531" y="-2042" width="130" height="124" fill="#d7c6a5"/><rect x="-367" y="-2042" width="130" height="124" fill="#d7c6a5"/><rect x="-189" y="-2042" width="130" height="124" fill="#d7c6a5"/><rect x="47" y="-2042" width="130" height="124" fill="#d7c6a5"/><rect x="222" y="-2042" width="130" height="124" fill="#d7c6a5"/><rect x="-672" y="-2209" width="160" height="124" fill="#d7c6a5"/><rect x="-458" y="-2209" width="160" height="124" fill="#d7c6a5"/><rect x="-259" y="-2209" width="160" height="124" fill="#d7c6a5"/><rect x="58" y="-2209" width="160" height="124" fill="#d7c6a5"/><rect x="254" y="-2209" width="118" height="124" fill="#d7c6a5"/><rect x="-17.5" y="-606" width="35" height="606" fill="#d8b576"/><ellipse cx="-5" cy="-1460" rx="296" ry="235" fill="#709e95"/><ellipse cx="-35" cy="-1475" rx="74" ry="63" fill="#b5b882"/><rect x="-561" y="-30" width="14" height="6" fill="#6a655b"/><rect x="-561" y="-220" width="14" height="6" fill="#6a655b"/><rect x="-561" y="-432" width="14" height="6" fill="#6a655b"/><rect x="-334" y="-54" width="14" height="6" fill="#6a655b"/><rect x="-334" y="-265" width="14" height="6" fill="#6a655b"/><rect x="-224" y="-508.5" width="14" height="6" fill="#6a655b"/><rect x="-352" y="-501" width="14" height="6" fill="#6a655b"/><rect x="-223" y="-634" width="14" height="6" fill="#6a655b"/><rect x="-223" y="-799" width="14" height="6" fill="#6a655b"/><rect x="-222" y="-963" width="14" height="6" fill="#6a655b"/><rect x="-363" y="-655" width="14" height="6" fill="#6a655b"/><rect x="-566" y="-654" width="14" height="6" fill="#6a655b"/><rect x="-363" y="-801" width="14" height="6" fill="#6a655b"/><rect x="-566" y="-800" width="14" height="6" fill="#6a655b"/><rect x="-363" y="-954" width="14" height="6" fill="#6a655b"/><rect x="-566" y="-955" width="14" height="6" fill="#6a655b"/><rect x="-228" y="-1057.5" width="14" height="6" fill="#6a655b"/><rect x="-346" y="-1077.5" width="14" height="6" fill="#6a655b"/><rect x="547" y="-30" width="14" height="6" fill="#6a655b"/><rect x="547" y="-220" width="14" height="6" fill="#6a655b"/><rect x="547" y="-432" width="14" height="6" fill="#6a655b"/><rect x="320" y="-54" width="14" height="6" fill="#6a655b"/><rect x="320" y="-265" width="14" height="6" fill="#6a655b"/><rect x="210" y="-508.5" width="14" height="6" fill="#6a655b"/><rect x="338" y="-501" width="14" height="6" fill="#6a655b"/><rect x="209" y="-634" width="14" height="6" fill="#6a655b"/><rect x="209" y="-799" width="14" height="6" fill="#6a655b"/><rect x="208" y="-963" width="14" height="6" fill="#6a655b"/><rect x="349" y="-655" width="14" height="6" fill="#6a655b"/><rect x="552" y="-654" width="14" height="6" fill="#6a655b"/><rect x="349" y="-801" width="14" height="6" fill="#6a655b"/><rect x="552" y="-800" width="14" height="6" fill="#6a655b"/><rect x="349" y="-954" width="14" height="6" fill="#6a655b"/><rect x="552" y="-955" width="14" height="6" fill="#6a655b"/><rect x="214" y="-1057.5" width="14" height="6" fill="#6a655b"/><rect x="332" y="-1077.5" width="14" height="6" fill="#6a655b"/><rect x="-7" y="-1060" width="14" height="6" fill="#6a655b"/><rect x="-626" y="-1093" width="14" height="6" fill="#6a655b"/><rect x="-472" y="-1102" width="14" height="6" fill="#6a655b"/><rect x="-626" y="-1262" width="14" height="6" fill="#6a655b"/><rect x="-626" y="-1441" width="14" height="6" fill="#6a655b"/><rect x="-472" y="-1450" width="14" height="6" fill="#6a655b"/><rect x="-626" y="-1614" width="14" height="6" fill="#6a655b"/><rect x="-472" y="-1623" width="14" height="6" fill="#6a655b"/><rect x="334" y="-1342" width="14" height="6" fill="#6a655b"/><rect x="334" y="-1474" width="14" height="6" fill="#6a655b"/><rect x="334" y="-1591" width="14" height="6" fill="#6a655b"/><rect x="-615" y="-1760" width="14" height="6" fill="#6a655b"/><rect x="-461" y="-1760" width="14" height="6" fill="#6a655b"/><rect x="-293" y="-1760" width="14" height="6" fill="#6a655b"/><rect x="-124" y="-1760" width="14" height="6" fill="#6a655b"/><rect x="98" y="-1760" width="14" height="6" fill="#6a655b"/><rect x="272" y="-1760" width="14" height="6" fill="#6a655b"/><rect x="-621" y="-1924" width="14" height="6" fill="#6a655b"/><rect x="-473" y="-1924" width="14" height="6" fill="#6a655b"/><rect x="-309" y="-1924" width="14" height="6" fill="#6a655b"/><rect x="-131" y="-1924" width="14" height="6" fill="#6a655b"/><rect x="105" y="-1924" width="14" height="6" fill="#6a655b"/><rect x="280" y="-1924" width="14" height="6" fill="#6a655b"/><rect x="-599" y="-2091" width="14" height="6" fill="#6a655b"/><rect x="-385" y="-2091" width="14" height="6" fill="#6a655b"/><rect x="-186" y="-2091" width="14" height="6" fill="#6a655b"/><rect x="131" y="-2091" width="14" height="6" fill="#6a655b"/><rect x="306" y="-2091" width="14" height="6" fill="#6a655b"/><rect x="-7" y="-2107" width="14" height="6" fill="#6a655b"/><rect x="-566.5" y="-172" width="25" height="12" fill="#6a655b"/><rect x="-339.5" y="-188" width="25" height="12" fill="#6a655b"/><rect x="-357.5" y="-583" width="25" height="12" fill="#6a655b"/><rect x="-228.5" y="-748" width="25" height="12" fill="#6a655b"/><rect x="-227.5" y="-1027" width="25" height="12" fill="#6a655b"/><rect x="-368.5" y="-889" width="25" height="12" fill="#6a655b"/><rect x="-368.5" y="-1022" width="25" height="12" fill="#6a655b"/><rect x="-351.5" y="-1170.5" width="25" height="12" fill="#6a655b"/><rect x="-67.5" y="-1159" width="25" height="12" fill="#6a655b"/><rect x="541.5" y="-172" width="25" height="12" fill="#6a655b"/><rect x="314.5" y="-188" width="25" height="12" fill="#6a655b"/><rect x="332.5" y="-583" width="25" height="12" fill="#6a655b"/><rect x="203.5" y="-748" width="25" height="12" fill="#6a655b"/><rect x="202.5" y="-1027" width="25" height="12" fill="#6a655b"/><rect x="343.5" y="-889" width="25" height="12" fill="#6a655b"/><rect x="343.5" y="-1022" width="25" height="12" fill="#6a655b"/><rect x="326.5" y="-1170.5" width="25" height="12" fill="#6a655b"/><rect x="42.5" y="-1159" width="25" height="12" fill="#6a655b"/><rect x="-631.5" y="-1213" width="25" height="12" fill="#6a655b"/><rect x="-631.5" y="-1382" width="25" height="12" fill="#6a655b"/><rect x="-631.5" y="-1561" width="25" height="12" fill="#6a655b"/><rect x="-466.5" y="-1868" width="25" height="12" fill="#6a655b"/><rect x="-129.5" y="-1868" width="25" height="12" fill="#6a655b"/><rect x="266.5" y="-1868" width="25" height="12" fill="#6a655b"/><rect x="-478.5" y="-2032" width="25" height="12" fill="#6a655b"/><rect x="-136.5" y="-2032" width="25" height="12" fill="#6a655b"/><rect x="274.5" y="-2032" width="25" height="12" fill="#6a655b"/><rect x="-390.5" y="-2199" width="25" height="12" fill="#6a655b"/><rect x="125.5" y="-2199" width="25" height="12" fill="#6a655b"/><rect x="-637.5" y="-130" width="5" height="26" fill="#6a655b"/><rect x="-637.5" y="-90" width="5" height="26" fill="#6a655b"/><rect x="-475.5" y="-130" width="5" height="26" fill="#6a655b"/><rect x="-475.5" y="-90" width="5" height="26" fill="#6a655b"/><rect x="-637.5" y="-532" width="5" height="26" fill="#6a655b"/><rect x="-637.5" y="-492" width="5" height="26" fill="#6a655b"/><rect x="-475.5" y="-532" width="5" height="26" fill="#6a655b"/><rect x="-475.5" y="-492" width="5" height="26" fill="#6a655b"/><rect x="-381.5" y="-150" width="5" height="26" fill="#6a655b"/><rect x="-381.5" y="-110" width="5" height="26" fill="#6a655b"/><rect x="-277.5" y="-150" width="5" height="26" fill="#6a655b"/><rect x="-277.5" y="-110" width="5" height="26" fill="#6a655b"/><rect x="-264.5" y="-555" width="5" height="26" fill="#6a655b"/><rect x="-174.5" y="-555" width="5" height="26" fill="#6a655b"/><rect x="-123.5" y="-764" width="5" height="26" fill="#6a655b"/><rect x="-264.5" y="-720" width="5" height="26" fill="#6a655b"/><rect x="-264.5" y="-680" width="5" height="26" fill="#6a655b"/><rect x="-172.5" y="-720" width="5" height="26" fill="#6a655b"/><rect x="-172.5" y="-680" width="5" height="26" fill="#6a655b"/><rect x="-396" y="-855" width="5" height="26" fill="#6a655b"/><rect x="-321" y="-855" width="5" height="26" fill="#6a655b"/><rect x="-644.5" y="-855" width="5" height="26" fill="#6a655b"/><rect x="-478.5" y="-855" width="5" height="26" fill="#6a655b"/><rect x="-375" y="-1134" width="5" height="26" fill="#6a655b"/><rect x="-308" y="-1134" width="5" height="26" fill="#6a655b"/><rect x="-90.5" y="-1164" width="5" height="26" fill="#6a655b"/><rect x="-75" y="-1041.5" width="26" height="5" fill="#6a655b"/><rect x="470.5" y="-130" width="5" height="26" fill="#6a655b"/><rect x="470.5" y="-90" width="5" height="26" fill="#6a655b"/><rect x="632.5" y="-130" width="5" height="26" fill="#6a655b"/><rect x="632.5" y="-90" width="5" height="26" fill="#6a655b"/><rect x="470.5" y="-532" width="5" height="26" fill="#6a655b"/><rect x="470.5" y="-492" width="5" height="26" fill="#6a655b"/><rect x="632.5" y="-532" width="5" height="26" fill="#6a655b"/><rect x="632.5" y="-492" width="5" height="26" fill="#6a655b"/><rect x="272.5" y="-150" width="5" height="26" fill="#6a655b"/><rect x="272.5" y="-110" width="5" height="26" fill="#6a655b"/><rect x="376.5" y="-150" width="5" height="26" fill="#6a655b"/><rect x="376.5" y="-110" width="5" height="26" fill="#6a655b"/><rect x="169.5" y="-555" width="5" height="26" fill="#6a655b"/><rect x="259.5" y="-555" width="5" height="26" fill="#6a655b"/><rect x="118.5" y="-764" width="5" height="26" fill="#6a655b"/><rect x="167.5" y="-720" width="5" height="26" fill="#6a655b"/><rect x="167.5" y="-680" width="5" height="26" fill="#6a655b"/><rect x="259.5" y="-720" width="5" height="26" fill="#6a655b"/><rect x="259.5" y="-680" width="5" height="26" fill="#6a655b"/><rect x="316" y="-855" width="5" height="26" fill="#6a655b"/><rect x="391" y="-855" width="5" height="26" fill="#6a655b"/><rect x="473.5" y="-855" width="5" height="26" fill="#6a655b"/><rect x="639.5" y="-855" width="5" height="26" fill="#6a655b"/><rect x="303" y="-1134" width="5" height="26" fill="#6a655b"/><rect x="370" y="-1134" width="5" height="26" fill="#6a655b"/><rect x="85.5" y="-1164" width="5" height="26" fill="#6a655b"/><rect x="49" y="-1041.5" width="26" height="5" fill="#6a655b"/><rect x="-43.5" y="-1117" width="5" height="26" fill="#6a655b"/><rect x="38.5" y="-1117" width="5" height="26" fill="#6a655b"/><rect x="-664.5" y="-1351" width="5" height="26" fill="#6a655b"/><rect x="-664.5" y="-1311" width="5" height="26" fill="#6a655b"/><rect x="-578.5" y="-1351" width="5" height="26" fill="#6a655b"/><rect x="-578.5" y="-1311" width="5" height="26" fill="#6a655b"/><rect x="-510.5" y="-1843" width="5" height="26" fill="#6a655b"/><rect x="-510.5" y="-1803" width="5" height="26" fill="#6a655b"/><rect x="-402.5" y="-1843" width="5" height="26" fill="#6a655b"/><rect x="-402.5" y="-1803" width="5" height="26" fill="#6a655b"/><rect x="222.5" y="-1843" width="5" height="26" fill="#6a655b"/><rect x="222.5" y="-1803" width="5" height="26" fill="#6a655b"/><rect x="330.5" y="-1843" width="5" height="26" fill="#6a655b"/><rect x="330.5" y="-1803" width="5" height="26" fill="#6a655b"/><rect x="-180.5" y="-2007" width="5" height="26" fill="#6a655b"/><rect x="-180.5" y="-1967" width="5" height="26" fill="#6a655b"/><rect x="-72.5" y="-2007" width="5" height="26" fill="#6a655b"/><rect x="-72.5" y="-1967" width="5" height="26" fill="#6a655b"/><rect x="-449.5" y="-2174" width="5" height="26" fill="#6a655b"/><rect x="-449.5" y="-2134" width="5" height="26" fill="#6a655b"/><rect x="-311.5" y="-2174" width="5" height="26" fill="#6a655b"/><rect x="-311.5" y="-2134" width="5" height="26" fill="#6a655b"/><rect x="-637" y="-169.5" width="10" height="7" fill="#6a655b"/><rect x="-637" y="-39.5" width="10" height="7" fill="#6a655b"/><rect x="-481" y="-169.5" width="10" height="7" fill="#6a655b"/><rect x="-481" y="-39.5" width="10" height="7" fill="#6a655b"/><rect x="-637" y="-359.5" width="10" height="7" fill="#6a655b"/><rect x="-481" y="-359.5" width="10" height="7" fill="#6a655b"/><rect x="-637" y="-441.5" width="10" height="7" fill="#6a655b"/><rect x="-481" y="-441.5" width="10" height="7" fill="#6a655b"/><rect x="-381" y="-185.5" width="10" height="7" fill="#6a655b"/><rect x="-381" y="-63.5" width="10" height="7" fill="#6a655b"/><rect x="-283" y="-185.5" width="10" height="7" fill="#6a655b"/><rect x="-283" y="-63.5" width="10" height="7" fill="#6a655b"/><rect x="-381" y="-396.5" width="10" height="7" fill="#6a655b"/><rect x="-381" y="-274.5" width="10" height="7" fill="#6a655b"/><rect x="-283" y="-396.5" width="10" height="7" fill="#6a655b"/><rect x="-283" y="-274.5" width="10" height="7" fill="#6a655b"/><rect x="-264" y="-579" width="10" height="7" fill="#6a655b"/><rect x="-180" y="-579" width="10" height="7" fill="#6a655b"/><rect x="-264" y="-745.5" width="10" height="7" fill="#6a655b"/><rect x="-264" y="-643.5" width="10" height="7" fill="#6a655b"/><rect x="-178" y="-745.5" width="10" height="7" fill="#6a655b"/><rect x="-178" y="-643.5" width="10" height="7" fill="#6a655b"/><rect x="-263" y="-808.5" width="10" height="7" fill="#6a655b"/><rect x="-179" y="-808.5" width="10" height="7" fill="#6a655b"/><rect x="-263" y="-1024.5" width="10" height="7" fill="#6a655b"/><rect x="-177" y="-1024.5" width="10" height="7" fill="#6a655b"/><rect x="-644" y="-663.5" width="10" height="7" fill="#6a655b"/><rect x="-484" y="-663.5" width="10" height="7" fill="#6a655b"/><rect x="-644" y="-809.5" width="10" height="7" fill="#6a655b"/><rect x="-484" y="-809.5" width="10" height="7" fill="#6a655b"/><rect x="-644" y="-1018.5" width="10" height="7" fill="#6a655b"/><rect x="-484" y="-1018.5" width="10" height="7" fill="#6a655b"/><rect x="-27.5" y="-2203" width="7" height="10" fill="#6a655b"/><rect x="-27.5" y="-2164" width="7" height="10" fill="#6a655b"/><rect x="-27.5" y="-2125" width="7" height="10" fill="#6a655b"/><rect x="-27.5" y="-2015" width="7" height="10" fill="#6a655b"/><rect x="-27.5" y="-1975" width="7" height="10" fill="#6a655b"/><rect x="-27.5" y="-1855" width="7" height="10" fill="#6a655b"/><rect x="-27.5" y="-1815" width="7" height="10" fill="#6a655b"/><rect x="471" y="-169.5" width="10" height="7" fill="#6a655b"/><rect x="471" y="-39.5" width="10" height="7" fill="#6a655b"/><rect x="627" y="-169.5" width="10" height="7" fill="#6a655b"/><rect x="627" y="-39.5" width="10" height="7" fill="#6a655b"/><rect x="471" y="-359.5" width="10" height="7" fill="#6a655b"/><rect x="627" y="-359.5" width="10" height="7" fill="#6a655b"/><rect x="471" y="-441.5" width="10" height="7" fill="#6a655b"/><rect x="627" y="-441.5" width="10" height="7" fill="#6a655b"/><rect x="273" y="-185.5" width="10" height="7" fill="#6a655b"/><rect x="273" y="-63.5" width="10" height="7" fill="#6a655b"/><rect x="371" y="-185.5" width="10" height="7" fill="#6a655b"/><rect x="371" y="-63.5" width="10" height="7" fill="#6a655b"/><rect x="273" y="-396.5" width="10" height="7" fill="#6a655b"/><rect x="273" y="-274.5" width="10" height="7" fill="#6a655b"/><rect x="371" y="-396.5" width="10" height="7" fill="#6a655b"/><rect x="371" y="-274.5" width="10" height="7" fill="#6a655b"/><rect x="170" y="-579" width="10" height="7" fill="#6a655b"/><rect x="254" y="-579" width="10" height="7" fill="#6a655b"/><rect x="168" y="-745.5" width="10" height="7" fill="#6a655b"/><rect x="168" y="-643.5" width="10" height="7" fill="#6a655b"/><rect x="254" y="-745.5" width="10" height="7" fill="#6a655b"/><rect x="254" y="-643.5" width="10" height="7" fill="#6a655b"/><rect x="169" y="-808.5" width="10" height="7" fill="#6a655b"/><rect x="253" y="-808.5" width="10" height="7" fill="#6a655b"/><rect x="167" y="-1024.5" width="10" height="7" fill="#6a655b"/><rect x="253" y="-1024.5" width="10" height="7" fill="#6a655b"/><rect x="474" y="-663.5" width="10" height="7" fill="#6a655b"/><rect x="634" y="-663.5" width="10" height="7" fill="#6a655b"/><rect x="474" y="-809.5" width="10" height="7" fill="#6a655b"/><rect x="634" y="-809.5" width="10" height="7" fill="#6a655b"/><rect x="474" y="-1018.5" width="10" height="7" fill="#6a655b"/><rect x="634" y="-1018.5" width="10" height="7" fill="#6a655b"/><rect x="20.5" y="-2203" width="7" height="10" fill="#6a655b"/><rect x="20.5" y="-2164" width="7" height="10" fill="#6a655b"/><rect x="20.5" y="-2125" width="7" height="10" fill="#6a655b"/><rect x="20.5" y="-2015" width="7" height="10" fill="#6a655b"/><rect x="20.5" y="-1975" width="7" height="10" fill="#6a655b"/><rect x="20.5" y="-1855" width="7" height="10" fill="#6a655b"/><rect x="20.5" y="-1815" width="7" height="10" fill="#6a655b"/><rect x="-71" y="-1089.5" width="10" height="7" fill="#6a655b"/><rect x="-71" y="-1127.5" width="10" height="7" fill="#6a655b"/><rect x="61" y="-1089.5" width="10" height="7" fill="#6a655b"/><rect x="61" y="-1127.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1210.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1102.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1210.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1102.5" width="10" height="7" fill="#6a655b"/><rect x="-517" y="-1201.5" width="10" height="7" fill="#6a655b"/><rect x="-423" y="-1201.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1379.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1271.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1379.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1271.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1558.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1558.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1731.5" width="10" height="7" fill="#6a655b"/><rect x="-664" y="-1623.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1731.5" width="10" height="7" fill="#6a655b"/><rect x="-584" y="-1623.5" width="10" height="7" fill="#6a655b"/><rect x="-656" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="-656" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="-570" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="-570" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="-510" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="-510" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="-408" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="-408" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="-173" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="-173" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="-71" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="-71" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="49" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="49" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="151" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="151" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="223" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="223" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="325" y="-1865.5" width="10" height="7" fill="#6a655b"/><rect x="325" y="-1769.5" width="10" height="7" fill="#6a655b"/><rect x="-522" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="-522" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="-420" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="-420" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="-358" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="-358" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="-256" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="-256" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="-180" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="-180" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="-78" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="-78" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="231" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="231" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="333" y="-2029.5" width="10" height="7" fill="#6a655b"/><rect x="333" y="-1933.5" width="10" height="7" fill="#6a655b"/><rect x="-663" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="-663" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="-531" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="-531" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="-449" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="-449" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="-317" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="-317" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="67" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="67" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="199" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="199" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="263" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="263" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="353" y="-2196.5" width="10" height="7" fill="#6a655b"/><rect x="353" y="-2100.5" width="10" height="7" fill="#6a655b"/><rect x="-578.5" y="-90" width="9" height="16" fill="#6a655b"/><rect x="-538.5" y="-90" width="9" height="16" fill="#6a655b"/><rect x="-640" y="-572.5" width="16" height="9" fill="#6a655b"/><rect x="-578.5" y="-492" width="9" height="16" fill="#6a655b"/><rect x="-484" y="-572.5" width="16" height="9" fill="#6a655b"/><rect x="-538.5" y="-492" width="9" height="16" fill="#6a655b"/><rect x="-351.5" y="-110" width="9" height="16" fill="#6a655b"/><rect x="-311.5" y="-110" width="9" height="16" fill="#6a655b"/><rect x="-351.5" y="-321" width="9" height="16" fill="#6a655b"/><rect x="-311.5" y="-321" width="9" height="16" fill="#6a655b"/><rect x="-386.5" y="-547" width="9" height="16" fill="#6a655b"/><rect x="-312.5" y="-547" width="9" height="16" fill="#6a655b"/><rect x="-240.5" y="-680" width="9" height="16" fill="#6a655b"/><rect x="-200.5" y="-680" width="9" height="16" fill="#6a655b"/><rect x="-266" y="-883.5" width="16" height="9" fill="#6a655b"/><rect x="-182" y="-883.5" width="16" height="9" fill="#6a655b"/><rect x="-265.5" y="-1000" width="9" height="16" fill="#6a655b"/><rect x="-173.5" y="-1000" width="9" height="16" fill="#6a655b"/><rect x="-364" y="-741.5" width="16" height="9" fill="#6a655b"/><rect x="-647" y="-742.5" width="16" height="9" fill="#6a655b"/><rect x="-487" y="-742.5" width="16" height="9" fill="#6a655b"/><rect x="-647" y="-888.5" width="16" height="9" fill="#6a655b"/><rect x="-487" y="-888.5" width="16" height="9" fill="#6a655b"/><rect x="-398" y="-993" width="9" height="16" fill="#6a655b"/><rect x="-323" y="-993" width="9" height="16" fill="#6a655b"/><rect x="-273.5" y="-1135" width="9" height="16" fill="#6a655b"/><rect x="-273.5" y="-1095" width="9" height="16" fill="#6a655b"/><rect x="-274" y="-1163" width="16" height="9" fill="#6a655b"/><rect x="-177.5" y="-1135" width="9" height="16" fill="#6a655b"/><rect x="-177.5" y="-1095" width="9" height="16" fill="#6a655b"/><rect x="-184" y="-1163" width="16" height="9" fill="#6a655b"/><rect x="-116.5" y="-986" width="9" height="16" fill="#6a655b"/><rect x="529.5" y="-90" width="9" height="16" fill="#6a655b"/><rect x="569.5" y="-90" width="9" height="16" fill="#6a655b"/><rect x="468" y="-572.5" width="16" height="9" fill="#6a655b"/><rect x="529.5" y="-492" width="9" height="16" fill="#6a655b"/><rect x="624" y="-572.5" width="16" height="9" fill="#6a655b"/><rect x="569.5" y="-492" width="9" height="16" fill="#6a655b"/><rect x="302.5" y="-110" width="9" height="16" fill="#6a655b"/><rect x="342.5" y="-110" width="9" height="16" fill="#6a655b"/><rect x="302.5" y="-321" width="9" height="16" fill="#6a655b"/><rect x="342.5" y="-321" width="9" height="16" fill="#6a655b"/><rect x="303.5" y="-547" width="9" height="16" fill="#6a655b"/><rect x="377.5" y="-547" width="9" height="16" fill="#6a655b"/><rect x="191.5" y="-680" width="9" height="16" fill="#6a655b"/><rect x="231.5" y="-680" width="9" height="16" fill="#6a655b"/><rect x="166" y="-883.5" width="16" height="9" fill="#6a655b"/><rect x="250" y="-883.5" width="16" height="9" fill="#6a655b"/><rect x="164.5" y="-1000" width="9" height="16" fill="#6a655b"/><rect x="256.5" y="-1000" width="9" height="16" fill="#6a655b"/><rect x="348" y="-741.5" width="16" height="9" fill="#6a655b"/><rect x="471" y="-742.5" width="16" height="9" fill="#6a655b"/><rect x="631" y="-742.5" width="16" height="9" fill="#6a655b"/><rect x="471" y="-888.5" width="16" height="9" fill="#6a655b"/><rect x="631" y="-888.5" width="16" height="9" fill="#6a655b"/><rect x="314" y="-993" width="9" height="16" fill="#6a655b"/><rect x="389" y="-993" width="9" height="16" fill="#6a655b"/><rect x="168.5" y="-1135" width="9" height="16" fill="#6a655b"/><rect x="168.5" y="-1095" width="9" height="16" fill="#6a655b"/><rect x="168" y="-1163" width="16" height="9" fill="#6a655b"/><rect x="264.5" y="-1135" width="9" height="16" fill="#6a655b"/><rect x="264.5" y="-1095" width="9" height="16" fill="#6a655b"/><rect x="258" y="-1163" width="16" height="9" fill="#6a655b"/><rect x="107.5" y="-986" width="9" height="16" fill="#6a655b"/><rect x="-92.5" y="-746" width="9" height="16" fill="#6a655b"/><rect x="83.5" y="-746" width="9" height="16" fill="#6a655b"/><rect x="-643.5" y="-1142" width="9" height="16" fill="#6a655b"/><rect x="-603.5" y="-1142" width="9" height="16" fill="#6a655b"/><rect x="-473" y="-1202.5" width="16" height="9" fill="#6a655b"/><rect x="-519.5" y="-1158" width="9" height="16" fill="#6a655b"/><rect x="-419.5" y="-1158" width="9" height="16" fill="#6a655b"/><rect x="-643.5" y="-1311" width="9" height="16" fill="#6a655b"/><rect x="-603.5" y="-1311" width="9" height="16" fill="#6a655b"/><rect x="-666.5" y="-1525" width="9" height="16" fill="#6a655b"/><rect x="-666.5" y="-1485" width="9" height="16" fill="#6a655b"/><rect x="-580.5" y="-1525" width="9" height="16" fill="#6a655b"/><rect x="-580.5" y="-1485" width="9" height="16" fill="#6a655b"/><rect x="-519.5" y="-1506" width="9" height="16" fill="#6a655b"/><rect x="-520" y="-1550.5" width="16" height="9" fill="#6a655b"/><rect x="-419.5" y="-1506" width="9" height="16" fill="#6a655b"/><rect x="-426" y="-1550.5" width="16" height="9" fill="#6a655b"/><rect x="-643.5" y="-1663" width="9" height="16" fill="#6a655b"/><rect x="-603.5" y="-1663" width="9" height="16" fill="#6a655b"/><rect x="-519.5" y="-1679" width="9" height="16" fill="#6a655b"/><rect x="-520" y="-1723.5" width="16" height="9" fill="#6a655b"/><rect x="-419.5" y="-1679" width="9" height="16" fill="#6a655b"/><rect x="-426" y="-1723.5" width="16" height="9" fill="#6a655b"/><rect x="333" y="-1416.5" width="16" height="9" fill="#6a655b"/><rect x="317.5" y="-1385" width="9" height="16" fill="#6a655b"/><rect x="355.5" y="-1385" width="9" height="16" fill="#6a655b"/><rect x="333" y="-1548.5" width="16" height="9" fill="#6a655b"/><rect x="317.5" y="-1517" width="9" height="16" fill="#6a655b"/><rect x="355.5" y="-1517" width="9" height="16" fill="#6a655b"/><rect x="333" y="-1665.5" width="16" height="9" fill="#6a655b"/><rect x="317.5" y="-1634" width="9" height="16" fill="#6a655b"/><rect x="355.5" y="-1634" width="9" height="16" fill="#6a655b"/><rect x="-632.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="-592.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="-478.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="-438.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="-344.5" y="-1838" width="9" height="16" fill="#6a655b"/><rect x="-344.5" y="-1798" width="9" height="16" fill="#6a655b"/><rect x="-345" y="-1866.5" width="16" height="9" fill="#6a655b"/><rect x="-236.5" y="-1838" width="9" height="16" fill="#6a655b"/><rect x="-236.5" y="-1798" width="9" height="16" fill="#6a655b"/><rect x="-243" y="-1866.5" width="16" height="9" fill="#6a655b"/><rect x="-141.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="-101.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="80.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="120.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="254.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="294.5" y="-1803" width="9" height="16" fill="#6a655b"/><rect x="-664.5" y="-2002" width="9" height="16" fill="#6a655b"/><rect x="-664.5" y="-1962" width="9" height="16" fill="#6a655b"/><rect x="-665" y="-2030.5" width="16" height="9" fill="#6a655b"/><rect x="-572.5" y="-2002" width="9" height="16" fill="#6a655b"/><rect x="-572.5" y="-1962" width="9" height="16" fill="#6a655b"/><rect x="-579" y="-2030.5" width="16" height="9" fill="#6a655b"/><rect x="-490.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="-450.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="-326.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="-286.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="-148.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="-108.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="53.5" y="-2002" width="9" height="16" fill="#6a655b"/><rect x="53.5" y="-1962" width="9" height="16" fill="#6a655b"/><rect x="53" y="-2030.5" width="16" height="9" fill="#6a655b"/><rect x="161.5" y="-2002" width="9" height="16" fill="#6a655b"/><rect x="161.5" y="-1962" width="9" height="16" fill="#6a655b"/><rect x="155" y="-2030.5" width="16" height="9" fill="#6a655b"/><rect x="262.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="302.5" y="-1967" width="9" height="16" fill="#6a655b"/><rect x="-616.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="-576.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="-402.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="-362.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="-252.5" y="-2169" width="9" height="16" fill="#6a655b"/><rect x="-252.5" y="-2129" width="9" height="16" fill="#6a655b"/><rect x="-253" y="-2197.5" width="16" height="9" fill="#6a655b"/><rect x="-114.5" y="-2169" width="9" height="16" fill="#6a655b"/><rect x="-114.5" y="-2129" width="9" height="16" fill="#6a655b"/><rect x="-121" y="-2197.5" width="16" height="9" fill="#6a655b"/><rect x="113.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="153.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="288.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="328.5" y="-2134" width="9" height="16" fill="#6a655b"/><rect x="-617" y="-45.5" width="36" height="5" fill="#6a655b"/><rect x="-527" y="-45.5" width="36" height="5" fill="#6a655b"/><rect x="-617" y="-235.5" width="36" height="5" fill="#6a655b"/><rect x="-527" y="-235.5" width="36" height="5" fill="#6a655b"/><rect x="-617" y="-447.5" width="36" height="5" fill="#6a655b"/><rect x="-527" y="-447.5" width="36" height="5" fill="#6a655b"/><rect x="-114.5" y="-568" width="5" height="36" fill="#6a655b"/><rect x="-111.5" y="-136" width="5" height="36" fill="#6a655b"/><rect x="-111.5" y="-304" width="5" height="36" fill="#6a655b"/><rect x="-111.5" y="-434" width="5" height="36" fill="#6a655b"/><rect x="-124.5" y="-680" width="5" height="36" fill="#6a655b"/><rect x="-124.5" y="-720" width="5" height="36" fill="#6a655b"/><rect x="-622" y="-669.5" width="36" height="5" fill="#6a655b"/><rect x="-532" y="-669.5" width="36" height="5" fill="#6a655b"/><rect x="-622" y="-815.5" width="36" height="5" fill="#6a655b"/><rect x="-532" y="-815.5" width="36" height="5" fill="#6a655b"/><rect x="-622" y="-970.5" width="36" height="5" fill="#6a655b"/><rect x="-532" y="-970.5" width="36" height="5" fill="#6a655b"/><rect x="-92.5" y="-1113" width="5" height="36" fill="#6a655b"/><rect x="-280" y="-1700.5" width="36" height="5" fill="#6a655b"/><rect x="-123" y="-2240.5" width="36" height="5" fill="#6a655b"/><rect x="-216" y="-2242.5" width="36" height="5" fill="#6a655b"/><rect x="-315" y="-2242.5" width="36" height="5" fill="#6a655b"/><rect x="491" y="-45.5" width="36" height="5" fill="#6a655b"/><rect x="581" y="-45.5" width="36" height="5" fill="#6a655b"/><rect x="491" y="-235.5" width="36" height="5" fill="#6a655b"/><rect x="581" y="-235.5" width="36" height="5" fill="#6a655b"/><rect x="491" y="-447.5" width="36" height="5" fill="#6a655b"/><rect x="581" y="-447.5" width="36" height="5" fill="#6a655b"/><rect x="109.5" y="-568" width="5" height="36" fill="#6a655b"/><rect x="106.5" y="-136" width="5" height="36" fill="#6a655b"/><rect x="106.5" y="-304" width="5" height="36" fill="#6a655b"/><rect x="106.5" y="-434" width="5" height="36" fill="#6a655b"/><rect x="119.5" y="-680" width="5" height="36" fill="#6a655b"/><rect x="119.5" y="-720" width="5" height="36" fill="#6a655b"/><rect x="496" y="-669.5" width="36" height="5" fill="#6a655b"/><rect x="586" y="-669.5" width="36" height="5" fill="#6a655b"/><rect x="496" y="-815.5" width="36" height="5" fill="#6a655b"/><rect x="586" y="-815.5" width="36" height="5" fill="#6a655b"/><rect x="496" y="-970.5" width="36" height="5" fill="#6a655b"/><rect x="586" y="-970.5" width="36" height="5" fill="#6a655b"/><rect x="87.5" y="-1113" width="5" height="36" fill="#6a655b"/><rect x="244" y="-1700.5" width="36" height="5" fill="#6a655b"/><rect x="87" y="-2240.5" width="36" height="5" fill="#6a655b"/><rect x="180" y="-2242.5" width="36" height="5" fill="#6a655b"/><rect x="279" y="-2242.5" width="36" height="5" fill="#6a655b"/><rect x="-110" y="-1066.5" width="36" height="5" fill="#6a655b"/><rect x="-70" y="-1183.5" width="36" height="5" fill="#6a655b"/><rect x="74" y="-1066.5" width="36" height="5" fill="#6a655b"/><rect x="34" y="-1183.5" width="36" height="5" fill="#6a655b"/><rect x="-489.5" y="-1302" width="5" height="36" fill="#6a655b"/><rect x="-338.5" y="-1302" width="5" height="36" fill="#6a655b"/><rect x="-338.5" y="-1343" width="5" height="36" fill="#6a655b"/><rect x="-338.5" y="-1384" width="5" height="36" fill="#6a655b"/><rect x="-338.5" y="-1425" width="5" height="36" fill="#6a655b"/><rect x="-499.5" y="-1358" width="5" height="36" fill="#6a655b"/><rect x="-499.5" y="-1408" width="5" height="36" fill="#6a655b"/><rect x="-428" y="-1436.5" width="36" height="5" fill="#6a655b"/><rect x="-438" y="-1252.5" width="36" height="5" fill="#6a655b"/><rect x="-569" y="-361.5" width="30" height="11" fill="#6a655b"/><rect x="-640.5" y="-322" width="11" height="30" fill="#6a655b"/><rect x="-640.5" y="-282" width="11" height="30" fill="#6a655b"/><rect x="-478.5" y="-322" width="11" height="30" fill="#6a655b"/><rect x="-478.5" y="-282" width="11" height="30" fill="#6a655b"/><rect x="-606.5" y="-333" width="11" height="30" fill="#6a655b"/><rect x="-512.5" y="-333" width="11" height="30" fill="#6a655b"/><rect x="-342" y="-398.5" width="30" height="11" fill="#6a655b"/><rect x="-384.5" y="-363" width="11" height="30" fill="#6a655b"/><rect x="-384.5" y="-323" width="11" height="30" fill="#6a655b"/><rect x="-280.5" y="-363" width="11" height="30" fill="#6a655b"/><rect x="-280.5" y="-323" width="11" height="30" fill="#6a655b"/><rect x="-574" y="-1020.5" width="30" height="11" fill="#6a655b"/><rect x="-647.5" y="-1000" width="11" height="30" fill="#6a655b"/><rect x="-481.5" y="-1000" width="11" height="30" fill="#6a655b"/><rect x="539" y="-361.5" width="30" height="11" fill="#6a655b"/><rect x="467.5" y="-322" width="11" height="30" fill="#6a655b"/><rect x="467.5" y="-282" width="11" height="30" fill="#6a655b"/><rect x="629.5" y="-322" width="11" height="30" fill="#6a655b"/><rect x="629.5" y="-282" width="11" height="30" fill="#6a655b"/><rect x="501.5" y="-333" width="11" height="30" fill="#6a655b"/><rect x="595.5" y="-333" width="11" height="30" fill="#6a655b"/><rect x="312" y="-398.5" width="30" height="11" fill="#6a655b"/><rect x="269.5" y="-363" width="11" height="30" fill="#6a655b"/><rect x="269.5" y="-323" width="11" height="30" fill="#6a655b"/><rect x="373.5" y="-363" width="11" height="30" fill="#6a655b"/><rect x="373.5" y="-323" width="11" height="30" fill="#6a655b"/><rect x="544" y="-1020.5" width="30" height="11" fill="#6a655b"/><rect x="470.5" y="-1000" width="11" height="30" fill="#6a655b"/><rect x="636.5" y="-1000" width="11" height="30" fill="#6a655b"/><rect x="-634" y="-1733.5" width="30" height="11" fill="#6a655b"/><rect x="-667.5" y="-1705" width="11" height="30" fill="#6a655b"/><rect x="-667.5" y="-1665" width="11" height="30" fill="#6a655b"/><rect x="-581.5" y="-1705" width="11" height="30" fill="#6a655b"/><rect x="-581.5" y="-1665" width="11" height="30" fill="#6a655b"/><rect x="-623" y="-1867.5" width="30" height="11" fill="#6a655b"/><rect x="-659.5" y="-1845" width="11" height="30" fill="#6a655b"/><rect x="-659.5" y="-1805" width="11" height="30" fill="#6a655b"/><rect x="-567.5" y="-1845" width="11" height="30" fill="#6a655b"/><rect x="-567.5" y="-1805" width="11" height="30" fill="#6a655b"/><rect x="90" y="-1867.5" width="30" height="11" fill="#6a655b"/><rect x="45.5" y="-1845" width="11" height="30" fill="#6a655b"/><rect x="45.5" y="-1805" width="11" height="30" fill="#6a655b"/><rect x="153.5" y="-1845" width="11" height="30" fill="#6a655b"/><rect x="153.5" y="-1805" width="11" height="30" fill="#6a655b"/><rect x="-317" y="-2031.5" width="30" height="11" fill="#6a655b"/><rect x="-361.5" y="-2009" width="11" height="30" fill="#6a655b"/><rect x="-361.5" y="-1969" width="11" height="30" fill="#6a655b"/><rect x="-253.5" y="-2009" width="11" height="30" fill="#6a655b"/><rect x="-253.5" y="-1969" width="11" height="30" fill="#6a655b"/><rect x="-607" y="-2198.5" width="30" height="11" fill="#6a655b"/><rect x="-666.5" y="-2176" width="11" height="30" fill="#6a655b"/><rect x="-666.5" y="-2136" width="11" height="30" fill="#6a655b"/><rect x="-528.5" y="-2176" width="11" height="30" fill="#6a655b"/><rect x="-528.5" y="-2136" width="11" height="30" fill="#6a655b"/><rect x="298" y="-2198.5" width="30" height="11" fill="#6a655b"/><rect x="259.5" y="-2176" width="11" height="30" fill="#6a655b"/><rect x="259.5" y="-2136" width="11" height="30" fill="#6a655b"/><rect x="355.5" y="-2176" width="11" height="30" fill="#6a655b"/><rect x="355.5" y="-2136" width="11" height="30" fill="#6a655b"/><rect x="-638" y="-231" width="12" height="10" fill="#6a655b"/><rect x="-579" y="-278" width="10" height="12" fill="#6a655b"/><rect x="-482" y="-231" width="12" height="10" fill="#6a655b"/><rect x="-539" y="-278" width="10" height="12" fill="#6a655b"/><rect x="-272" y="-1068.5" width="12" height="10" fill="#6a655b"/><rect x="-246" y="-1098" width="10" height="12" fill="#6a655b"/><rect x="-182" y="-1068.5" width="12" height="10" fill="#6a655b"/><rect x="-206" y="-1098" width="10" height="12" fill="#6a655b"/><rect x="-242" y="-1245" width="12" height="10" fill="#6a655b"/><rect x="-224" y="-1690" width="12" height="10" fill="#6a655b"/><rect x="470" y="-231" width="12" height="10" fill="#6a655b"/><rect x="529" y="-278" width="10" height="12" fill="#6a655b"/><rect x="626" y="-231" width="12" height="10" fill="#6a655b"/><rect x="569" y="-278" width="10" height="12" fill="#6a655b"/><rect x="170" y="-1068.5" width="12" height="10" fill="#6a655b"/><rect x="196" y="-1098" width="10" height="12" fill="#6a655b"/><rect x="260" y="-1068.5" width="12" height="10" fill="#6a655b"/><rect x="236" y="-1098" width="10" height="12" fill="#6a655b"/><rect x="230" y="-1245" width="12" height="10" fill="#6a655b"/><rect x="212" y="-1690" width="12" height="10" fill="#6a655b"/><rect x="-6" y="-1173" width="12" height="10" fill="#6a655b"/><rect x="-518" y="-1113" width="12" height="10" fill="#6a655b"/><rect x="-490" y="-1140" width="10" height="12" fill="#6a655b"/><rect x="-424" y="-1113" width="12" height="10" fill="#6a655b"/><rect x="-450" y="-1140" width="10" height="12" fill="#6a655b"/><rect x="-665" y="-1452" width="12" height="10" fill="#6a655b"/><rect x="-644" y="-1488" width="10" height="12" fill="#6a655b"/><rect x="-585" y="-1452" width="12" height="10" fill="#6a655b"/><rect x="-604" y="-1488" width="10" height="12" fill="#6a655b"/><rect x="-518" y="-1461" width="12" height="10" fill="#6a655b"/><rect x="-490" y="-1488" width="10" height="12" fill="#6a655b"/><rect x="-424" y="-1461" width="12" height="10" fill="#6a655b"/><rect x="-450" y="-1488" width="10" height="12" fill="#6a655b"/><rect x="-518" y="-1634" width="12" height="10" fill="#6a655b"/><rect x="-490" y="-1661" width="10" height="12" fill="#6a655b"/><rect x="-424" y="-1634" width="12" height="10" fill="#6a655b"/><rect x="-450" y="-1661" width="10" height="12" fill="#6a655b"/><rect x="-343" y="-1771" width="12" height="10" fill="#6a655b"/><rect x="-311" y="-1801" width="10" height="12" fill="#6a655b"/><rect x="-241" y="-1771" width="12" height="10" fill="#6a655b"/><rect x="-271" y="-1801" width="10" height="12" fill="#6a655b"/><rect x="-663" y="-1935" width="12" height="10" fill="#6a655b"/><rect x="-639" y="-1965" width="10" height="12" fill="#6a655b"/><rect x="-577" y="-1935" width="12" height="10" fill="#6a655b"/><rect x="-599" y="-1965" width="10" height="12" fill="#6a655b"/><rect x="55" y="-1935" width="12" height="10" fill="#6a655b"/><rect x="87" y="-1965" width="10" height="12" fill="#6a655b"/><rect x="157" y="-1935" width="12" height="10" fill="#6a655b"/><rect x="127" y="-1965" width="10" height="12" fill="#6a655b"/><rect x="-251" y="-2102" width="12" height="10" fill="#6a655b"/><rect x="-204" y="-2132" width="10" height="12" fill="#6a655b"/><rect x="-119" y="-2102" width="12" height="10" fill="#6a655b"/><rect x="-164" y="-2132" width="10" height="12" fill="#6a655b"/><rect x="-572" y="-576" width="36" height="16" fill="#6a655b"/><rect x="-234" y="-887" width="36" height="16" fill="#6a655b"/><rect x="-577" y="-746" width="36" height="16" fill="#6a655b"/><rect x="-577" y="-892" width="36" height="16" fill="#6a655b"/><rect x="-239" y="-1166.5" width="36" height="16" fill="#6a655b"/><rect x="536" y="-576" width="36" height="16" fill="#6a655b"/><rect x="198" y="-887" width="36" height="16" fill="#6a655b"/><rect x="541" y="-746" width="36" height="16" fill="#6a655b"/><rect x="541" y="-892" width="36" height="16" fill="#6a655b"/><rect x="203" y="-1166.5" width="36" height="16" fill="#6a655b"/><rect x="-18" y="-1111" width="36" height="16" fill="#6a655b"/><rect x="-483" y="-1554" width="36" height="16" fill="#6a655b"/><rect x="-483" y="-1727" width="36" height="16" fill="#6a655b"/><rect x="-304" y="-1870" width="36" height="16" fill="#6a655b"/><rect x="-632" y="-2034" width="36" height="16" fill="#6a655b"/><rect x="94" y="-2034" width="36" height="16" fill="#6a655b"/><rect x="-197" y="-2201" width="36" height="16" fill="#6a655b"/><rect x="-241" y="-580.5" width="48" height="10" fill="#6a655b"/><rect x="193" y="-580.5" width="48" height="10" fill="#6a655b"/><rect x="-459.5" y="-47" width="17" height="12" fill="#6a655b"/><rect x="-681.5" y="-32" width="17" height="12" fill="#6a655b"/><rect x="-114.5" y="-1026" width="17" height="12" fill="#6a655b"/><rect x="-321.5" y="-1293" width="17" height="12" fill="#6a655b"/><rect x="-77.5" y="-2244" width="17" height="12" fill="#6a655b"/><rect x="-34.5" y="-1726" width="17" height="12" fill="#6a655b"/><rect x="-34.5" y="-1881" width="17" height="12" fill="#6a655b"/><rect x="-34.5" y="-2056" width="17" height="12" fill="#6a655b"/><rect x="442.5" y="-47" width="17" height="12" fill="#6a655b"/><rect x="664.5" y="-32" width="17" height="12" fill="#6a655b"/><rect x="97.5" y="-1026" width="17" height="12" fill="#6a655b"/><rect x="304.5" y="-1293" width="17" height="12" fill="#6a655b"/><rect x="60.5" y="-2244" width="17" height="12" fill="#6a655b"/><rect x="17.5" y="-1726" width="17" height="12" fill="#6a655b"/><rect x="17.5" y="-1881" width="17" height="12" fill="#6a655b"/><rect x="17.5" y="-2056" width="17" height="12" fill="#6a655b"/><rect x="299.5" y="-1584" width="17" height="12" fill="#6a655b"/><rect x="-294.5" y="-1835" width="17" height="12" fill="#6a655b"/><rect x="-622.5" y="-1999" width="17" height="12" fill="#6a655b"/><rect x="103.5" y="-1999" width="17" height="12" fill="#6a655b"/><rect x="-265.5" y="-849.5" width="9" height="21" fill="#6a655b"/><rect x="-175.5" y="-849.5" width="9" height="21" fill="#6a655b"/><rect x="-398" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="-323" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="-646.5" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="-480.5" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="-608.5" y="-711.5" width="9" height="21" fill="#6a655b"/><rect x="-518.5" y="-711.5" width="9" height="21" fill="#6a655b"/><rect x="-608.5" y="-857.5" width="9" height="21" fill="#6a655b"/><rect x="-518.5" y="-857.5" width="9" height="21" fill="#6a655b"/><rect x="-38.5" y="-2249.5" width="9" height="21" fill="#6a655b"/><rect x="166.5" y="-849.5" width="9" height="21" fill="#6a655b"/><rect x="256.5" y="-849.5" width="9" height="21" fill="#6a655b"/><rect x="314" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="389" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="471.5" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="637.5" y="-706.5" width="9" height="21" fill="#6a655b"/><rect x="509.5" y="-711.5" width="9" height="21" fill="#6a655b"/><rect x="599.5" y="-711.5" width="9" height="21" fill="#6a655b"/><rect x="509.5" y="-857.5" width="9" height="21" fill="#6a655b"/><rect x="599.5" y="-857.5" width="9" height="21" fill="#6a655b"/><rect x="29.5" y="-2249.5" width="9" height="21" fill="#6a655b"/><rect x="-91.5" y="-699.5" width="9" height="21" fill="#6a655b"/><rect x="82.5" y="-699.5" width="9" height="21" fill="#6a655b"/><rect x="-666.5" y="-1179.5" width="9" height="21" fill="#6a655b"/><rect x="-666.5" y="-1139.5" width="9" height="21" fill="#6a655b"/><rect x="-580.5" y="-1179.5" width="9" height="21" fill="#6a655b"/><rect x="-580.5" y="-1139.5" width="9" height="21" fill="#6a655b"/><rect x="-175.5" y="-1840.5" width="9" height="21" fill="#6a655b"/><rect x="-175.5" y="-1800.5" width="9" height="21" fill="#6a655b"/><rect x="-67.5" y="-1840.5" width="9" height="21" fill="#6a655b"/><rect x="-67.5" y="-1800.5" width="9" height="21" fill="#6a655b"/><rect x="-524.5" y="-2004.5" width="9" height="21" fill="#6a655b"/><rect x="-524.5" y="-1964.5" width="9" height="21" fill="#6a655b"/><rect x="-416.5" y="-2004.5" width="9" height="21" fill="#6a655b"/><rect x="-416.5" y="-1964.5" width="9" height="21" fill="#6a655b"/><rect x="228.5" y="-2004.5" width="9" height="21" fill="#6a655b"/><rect x="228.5" y="-1964.5" width="9" height="21" fill="#6a655b"/><rect x="336.5" y="-2004.5" width="9" height="21" fill="#6a655b"/><rect x="336.5" y="-1964.5" width="9" height="21" fill="#6a655b"/><rect x="64.5" y="-2171.5" width="9" height="21" fill="#6a655b"/><rect x="64.5" y="-2131.5" width="9" height="21" fill="#6a655b"/><rect x="202.5" y="-2171.5" width="9" height="21" fill="#6a655b"/><rect x="202.5" y="-2131.5" width="9" height="21" fill="#6a655b"/><rect x="-697.5" y="-614" width="1395" height="8" fill="#b9936e"/><rect x="-697.5" y="-914" width="1395" height="8" fill="#b9936e"/><rect x="-25.5" y="-691.5" width="9" height="65" fill="#ae805e"/><rect x="16.5" y="-691.5" width="9" height="65" fill="#ae805e"/><rect x="-42.5" y="-16" width="85" height="32" fill="#933022"/><rect x="-50" y="-633" width="100" height="46" fill="#933022"/><rect x="-22.5" y="-789.5" width="45" height="19" fill="#933022"/><rect x="-39" y="-931" width="78" height="42" fill="#933022"/><rect x="-21.5" y="-953.5" width="43" height="17" fill="#933022"/><rect x="-28.5" y="-1017.5" width="57" height="25" fill="#933022"/><rect x="-449.5" y="-1415" width="79" height="130" fill="#933022"/><rect x="-49" y="-1485.5" width="28" height="21" fill="#933022"/><rect x="-25" y="-2266.5" width="50" height="21" fill="#933022"/><rect x="-111" y="-565" width="40" height="22" fill="#933022"/><rect x="71" y="-565" width="40" height="22" fill="#933022"/>';var Nc=[[0,-2256,23,"\u7384\u6B66\u95E8","Xuanwu Gate"],[-146,-1845,22,"\u5317\u82D1","North gardens"],[-410,-1350,8,"\u9E9F\u5FB7\u6BBF","Linde Hall"],[52,-1460,9,"\u592A\u6DB2\u6C60","Taiye Pool"],[110,-1130,21,"\u6C60\u5357\u5ECA\u9662","South lakeside"],[-32,-1005,7,"\u7D2B\u5BB8\u6BBF","Zichen Hall"],[216,-844,20,"\u5B98\u7F72","Ministries"],[-36,-894,6,"\u5BA3\u653F\u6BBF","Xuanzheng Hall"],[68,-663,17,"\u6BBF\u5317\u53CC\u95E8","North portals"],[-116,-643,18,"\u5C4F\u540E\u5ECA","Screen passage"],[-123,-511,0,"\u542B\u5143\u6BBF","Hanyuan Hall"],[226,-523,19,"\u4E1C\u897F\u671D\u5802","Audience courts"],[0,0,5,"\u4E39\u51E4\u95E8","Danfeng Gate"]];function Gf(i,t){let e=document.documentElement.lang==="en",n=(r,s)=>'<button data-go="'+s+'"><b>'+(s+1)+"</b>"+r[e?4:3]+"</button>";i.innerHTML='<div class="topline"><strong>'+(e?"Daming Palace \xB7 Map":"\u5927\u660E\u5BAB \xB7 \u5BAB\u82D1\u5BFC\u89C8")+'</strong><button id="leaveMap">\xD7</button></div><div class="mapbody"><svg viewBox="-744 -2310 1488 2370">'+Hf+Nc.map(([r,s],a)=>'<g data-go="'+a+'" transform="translate('+r+" "+s+')"><circle r="50"/><text y="19">'+(a+1)+"</text></g>").join("")+'</svg><div class="links">'+Nc.map(n).join("")+"</div></div><small>"+(e?"North is up. This schematic includes conjectural courtyards.":"\u5317\u5411\u4E0A \xB7 \u636E\u6A21\u578B\u7ED8\u5236\uFF0C\u9662\u754C\u4E0E\u9644\u5C5E\u5EFA\u7B51\u542B\u63A8\u6F14\u3002")+"</small>",i.querySelector("#leaveMap").onclick=()=>i.close();for(let r of i.querySelectorAll("[data-go]"))r.onclick=()=>{i.close(),t(Nc[+r.dataset.go][2])};i.showModal()}function Wf(i){let t=new Map;for(let a of i.children){let o=a.userData.precinct;o&&(a.visible=!1,t.has(o)||t.set(o,[]),t.get(o).push(a))}let e=[];for(let[a,o]of t){let l=o[0].children.map(c=>{let u=new gn(c.geometry,c.material,o.length);return u.name=c.name,u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,u.userData.detail=/^(陈设|椽架|铺作)/.test(c.name),i.add(u),u});e.push({sites:o,pieces:l,r:a==="long"?32:27})}let n=new Ti,r=new Rt,s=new Fe;return a=>{a.updateMatrixWorld(),n.setFromProjectionMatrix(r.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(let{sites:o,pieces:l,r:c}of e){for(let u of l)u.count=0;for(let u of o){if(s.center.copy(u.position),s.center.y=6,s.radius=c+32,!n.intersectsSphere(s))continue;let h=a.position.distanceToSquared(s.center)>380*380;for(let f of l)(!h||!f.userData.detail)&&f.setMatrixAt(f.count++,u.matrixWorld)}for(let u of l)u.instanceMatrix.needsUpdate=!0}}}function Fc(i,t,e,n){if(t>7.93||e<-1.97||e>3.1||Math.abs(i)>30)return!1;let r=n*Math.PI/2,s=Math.cos(r),a=Math.sin(r),o=Math.round(i/12.5)*12.5;for(let l of[-1,1]){let c=(o+l*3.86-i)*l,u=2.475-e,h=be.clamp(s*c+a*u,0,3.84);if((c-h*s)**2+(u-h*a)**2<.49**2)return!0}return!1}function Xf(i,t,e=0){let n=i.children.filter(f=>/^GateLeaf[0-9]$/.test(f.name));if(n.length!==10)throw Error("Missing gate pivots");let r=e,s=!1,a=0,o={fraction:0,update:h,replay:u};function l(){o.fraction=be.smoothstep(e,0,1);for(let f of n)f.rotation.y=(Number(f.name.slice(-1))%2?-1:1)*Math.PI*.5*o.fraction,f.traverse(d=>{d.matrixWorldAutoUpdate=!0}),f.updateMatrix(),f.updateMatrixWorld(!0);t.setAttribute("aria-pressed",String(!!r))}function c(){t.textContent=s?"\u8BF7\u8BA9\u5F00\u95E8\u6247 \xB7 M":r?"\u5173\u57CE\u95E8 \xB7 M":"\u5F00\u57CE\u95E8 \xB7 M"}function u(){e=0,r=1,a=.55,s=!1,l(),c()}function h(f,d){if(a>0){let x=Math.min(a,f);if(a-=x,f-=x,!f)return!1}if(e===r)return!1;let g=e;for(let x=0;x<10;x++){let m=r?Math.min(1,e+f/24):Math.max(0,e-f/24);if(d&&Fc(d.x,d.y,d.z,be.smoothstep(m,0,1))){s||(s=!0,c());break}s&&(s=!1,c()),e=m}return g===e?!1:(l(),!0)}return t.disabled=!1,t.onclick=()=>{a=0,r=1-r,s=!1,c(),t.setAttribute("aria-pressed",String(!!r))},c(),l(),o}function qf(i){let t=m=>document.getElementById(m),e=t("timeline"),n=t("showTime"),r=t("timeText"),s=t("hours"),a=t("playTime"),o=t("night"),l=855,c=!1,u=855,h=1260,f=0;function d(){c=!1,a.textContent="\u25B7 \u64AD\u653E",a.setAttribute("aria-pressed","false")}function g(m,p=!0){l=(Math.round(m)+1440)%1440;let S=l>=1080||l<360;p&&(S?h=l:u=l),s.value=l;let v=String(Math.floor(l/60)).padStart(2,"0")+":"+String(l%60).padStart(2,"0");r.textContent=v,s.setAttribute("aria-valuetext",v),o.textContent=S?"\u2600 \u65E5\u666F \xB7 N":"\u263E \u591C\u666F \xB7 N",o.setAttribute("aria-pressed",String(S)),document.body.classList.toggle("night",S),i(l)}function x(m){d(),g(m)}o.onclick=()=>x(l>=1080||l<360?u:h),n.onclick=()=>{e.hidden=!e.hidden,n.setAttribute("aria-expanded",String(!e.hidden)),n.classList.toggle("on",!e.hidden),e.hidden&&d()},t("closeTime").onclick=n.onclick,t("timeBack").onclick=()=>x(l-15),t("timeForward").onclick=()=>x(l+15),s.oninput=()=>x(+s.value);for(let m of document.querySelectorAll("[data-hour]"))m.onclick=()=>x(+m.dataset.hour);return a.onclick=()=>{if(c)return d();f=0,c=!0,a.textContent="\u2161 \u6682\u505C",a.setAttribute("aria-pressed","true")},{choose:x,button:n,update(m){if(c&&(f+=m,f>=.16)){let p=Math.floor(f*12);f-=p/12,g(l+p,!1)}}}}var Oc=new I(-.68,1,.57).normalize();function Zf(i=1024){let t=i/2,e=new Uint16Array(i*t*4),{sin:n,cos:r,pow:s,PI:a}=Math,o=(d,g,x)=>d+(g-d)*x,l=[.125,.3,.56],c=[.86,.87,.85],u=[.33,.266,.195],h=Uint16Array.from({length:32768},(d,g)=>_s.toHalfFloat(g/2048));for(let d=0;d<t;d++){let g=((d+.5)/t-.5)*a,x=n(g),m=r(g),p=x>0?1-Math.exp(-3.6*x):1-Math.exp(9*x),S=x>0?l:u;for(let v=0;v<i;v++){let y=((v+.5)/i-.5)*2*a,E=Math.min(1,Math.max(0,m*r(y)*Oc.x+x*Oc.y+m*n(y)*Oc.z)),T=.18*s(E,9)+.74*s(E,160)+11*s(E,18e3),R=(d*i+v)*4;for(let L=0;L<3;L++)e[R+L]=h[Math.round(2048*(o(c[L],S[L],p)+T*(1-.12*L)))];e[R+3]=h[2048]}}let f=new ei(e,i,t,Ke,Ii);return f.mapping=Hr,f.minFilter=f.magFilter=Ae,f.colorSpace=Re,f.needsUpdate=!0,f}var Yf={earth:[0,0],path:[0,0],grass:[0,0],stone:[0,0],plaster:[0,0],dan:[0,0],paver:[10,10],lotus:[6,6],block:[6,9]},M3=String.raw`
vec2 palaceOffset(vec2 corner){
 vec3 h=fract(corner.xyx*vec3(.1031,.1030,.0973));
 h+=dot(h,h.yzx+33.33);
 vec2 j=fract((h.xx+h.yz)*h.zy);
 #if PALACE_COLS > 0
 vec2 grid=vec2(float(PALACE_COLS),float(PALACE_ROWS));
 j=floor(j*grid)/grid;
 #endif
 return j;
}
vec4 palaceSurface(sampler2D sourceMap,vec2 uv){
 vec2 gx=dFdx(uv),gy=dFdy(uv);
 vec2 q=vec2(uv.x*1.81-uv.y*.73,uv.y*1.93);
 vec2 cell=floor(q),p=fract(q);
 float side=step(1.0,p.x+p.y);
 vec2 c=cell+vec2(side);
 vec2 b=mix(p,1.0-p,side);
 vec3 weights=max(vec3(1.0-b.x-b.y,b.x,b.y),vec3(0.0));
 weights=weights*weights;
 weights/=dot(weights,vec3(1.0));
 float dir=1.0-2.0*side;
 return textureGrad(sourceMap,uv+palaceOffset(c),gx,gy)*weights.x
       +textureGrad(sourceMap,uv+palaceOffset(c+vec2(dir,0.0)),gx,gy)*weights.y
       +textureGrad(sourceMap,uv+palaceOffset(c+vec2(0.0,dir)),gx,gy)*weights.z;
}
`;function Kf(i,t){let e=i.userData.surface;if(!i.map||(i.map.anisotropy=t,i.normalMap&&(i.normalMap.anisotropy=Math.min(t,4)),!Object.hasOwn(Yf,e)))return;let[n,r]=Yf[e];i.defines={...i.defines,PALACE_COLS:n,PALACE_ROWS:r},i.customProgramCacheKey=()=>"palace-v10-"+n+"-"+r,i.onBeforeCompile=s=>{let a=Nt.map_fragment.replace("texture2D( map, vMapUv )","palaceSurface( map, vMapUv )"),o=Nt.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv )","palaceSurface( normalMap, vNormalMapUv )");s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",a).replace("#include <normal_fragment_maps>",o).replace("void main() {",M3+`
void main() {`)}}function jo(i){let t=i.name;return/^(屋面|正脊|脊饰|廊顶)/.test(t)?3:/^(椽架|直棂窗|围护|正殿·格井)/.test(t)?2:/^(梁架|廊架·平梁|平座)/.test(t)?1:0}var js=[["\u542B\u5143\u6BBF\u77F3\u9636",30.4,-576,4.5,0],["\u4E1C\u9F99\u5C3E\u9053",88,-504,0,0],["\u897F\u9F99\u5C3E\u9053",-88,-504,0,0],["\u4E39\u5880",21,-590,9,0],["\u98DE\u5ECA",43,-610,9.16,Math.PI/2],["\u4E39\u51E4\u95E8",0,30,0,0],["\u5BA3\u653F\u6BBF",0,-874,0,0],["\u7D2B\u5BB8\u6BBF",0,-976,0,0],["\u9E9F\u5FB7\u6BBF",-394.1,-1275,0,0],["\u592A\u6DB2\u6C60\u6865",-35,-1192,0,0],["\u542B\u5143\u6BBF\u4E1C\u5C71\u5899",33,-597,10.5,.62,.01],["\u9F99\u5C3E\u9053\u83B2\u82B1\u7816",88,-515,.32,0,-.18],["\u5FA1\u9053\u571F\u9762",2,-420,.065,.16,-.1],["\u9E9F\u5FB7\u6BBF\u5357\u5ECA",-387,-1296,2.5,.55,.055],["\u542B\u5143\u6BBF\u5357\u95E8",0,-597,10.5,0,.09],["\u6BBF\u5317\u4E1C\u6162\u9053",4*58.21/11,-697,.1,Math.PI],["\u6BBF\u5317\u897F\u6162\u9053",-4*58.21/11,-697,.1,Math.PI],["\u5317\u95E8\u5185\u5ECA",19.2,-616.8,10.5,Math.PI/2],["\u4E1C\u671D\u5802",217,-518,.07,0],["\u95E8\u4E0B\u7701\u5EAD\u9662",216,-805,.07,0],["\u4E2D\u4E66\u7701\u5EAD\u9662",-216,-805,.07,0],["\u6C60\u5357\u5ECA\u9662",0,-1071,.04,0],["\u5317\u82D1\u5BAB\u8857",0,-1904,.04,0],["\u7384\u6B66\u95E8",0,-2232,.05,0]],$s=.235,S3=1.79,Pi=3,Bc=(i,t)=>i*16384+t;function T3(i,t,e,n,r){if(i.max<=n||i.min>=r||t<i.x0||t>i.x1||e<i.z0||e>i.z1)return!1;let s=i.p,a,o,l,c;function u(f,d,g,x){let m=g-f,p=x-d,S=Math.min(1,Math.max(0,((t-f)*m+(e-d)*p)/(m*m+p*p||1)));return(f+S*m-t)**2+(d+S*p-e)**2<$s**2}for(let f=0;f<3;f++){let d=s[f],g=s[(f+1)%3];if(d.y>g.y&&([d,g]=[g,d]),d.y>=r||g.y<=n)continue;let x=g.x-d.x,m=g.z-d.z,p=g.y-d.y,S=d.y<n?(n-d.y)/p:0,v=g.y>r?(r-d.y)/p:1,y=d.x+S*x,E=d.z+S*m,T=d.x+v*x,R=d.z+v*m;if(u(y,E,T,R))return!0;if(S>0){if(a!==void 0&&u(a,o,y,E))return!0;a=y,o=E}if(v<1){if(l!==void 0&&u(l,c,T,R))return!0;l=T,c=R}}let h=zc(i,t,e);return h>n&&h<r}function zc(i,t,e){if(!i.inv)return-1/0;let n=i.p[0],r=t-n.x,s=e-n.z,a=(r*i.cz-s*i.cx)*i.inv,o=(s*i.bx-r*i.bz)*i.inv;return a<-1e-6||o<-1e-6||a+o>1.000001?-1/0:n.y+i.by*a+i.cy*o}function Jf(i,t={fraction:1},e=!1){let n=new Map,r=[];i.updateMatrixWorld(!0);let s=1/0,a=1/0,o=new ze;function l(d,g){Math.abs(d-s)<9&&Math.abs(g-a)<9||(s=d,a=g,n.clear(),r.length=0,i.traverse(x=>{if(!x.isMesh||x.isInstancedMesh||jo(x)>2||/^(椽架|梁架|铺作|正殿·格井)/.test(x.name))return;let m=x.parent.name;if(/池光|游舟|^GateLeaf/.test(m)||e&&(x.geometry.boundingBox||x.geometry.computeBoundingBox(),o.copy(x.geometry.boundingBox).applyMatrix4(x.matrixWorld),o.max.x<s-12||o.min.x>s+12||o.max.z<a-12||o.min.z>a+12))return;let p=/春林|苑林|山石|花径|仪仗/.test(m),{index:S,attributes:{position:v}}=x.geometry,y=new I,E=new I,T=new I;for(let R=0;R<(S?.count??v.count);R+=3){if(y.fromBufferAttribute(v,S?S.getX(R):R).applyMatrix4(x.matrixWorld),E.fromBufferAttribute(v,S?S.getX(R+1):R+1).applyMatrix4(x.matrixWorld),T.fromBufferAttribute(v,S?S.getX(R+2):R+2).applyMatrix4(x.matrixWorld),e&&(Math.max(y.x,E.x,T.x)<s-12||Math.min(y.x,E.x,T.x)>s+12||Math.max(y.z,E.z,T.z)<a-12||Math.min(y.z,E.z,T.z)>a+12))continue;let L=Math.min(y.y,E.y,T.y),w=Math.max(y.y,E.y,T.y);if(x.parent.userData.precinct&&L>3.1||L>13.5||w<-.22||p&&!(L<.25&&(w>1.85||w<.26)))continue;let M=E.x-y.x,P=E.y-y.y,F=E.z-y.z,B=T.x-y.x,G=T.y-y.y,X=T.z-y.z,V=M*X-F*B,$={p:[y.clone(),E.clone(),T.clone()],min:L,max:w,bx:M,by:P,bz:F,cx:B,cy:G,cz:X,inv:Math.abs(V)>1e-10?1/V:0,floor:Math.abs(V)>1e-10&&Math.hypot(P*X-F*G,M*G-P*B)<Math.abs(V)*.85,x0:Math.min(y.x,E.x,T.x)-$s,x1:Math.max(y.x,E.x,T.x)+$s,z0:Math.min(y.z,E.z,T.z)-$s,z1:Math.max(y.z,E.z,T.z)+$s},H=Math.floor($.x0/Pi),nt=Math.floor($.x1/Pi),lt=Math.floor($.z0/Pi),gt=Math.floor($.z1/Pi);if((nt-H+1)*(gt-lt+1)>1400){r.push($);continue}for(let Dt=H;Dt<=nt;Dt++)for(let Ht=lt;Ht<=gt;Ht++){let Jt=Bc(Dt,Ht);n.has(Jt)||n.set(Jt,[]),n.get(Jt).push($)}}}))}e||l(0,0);let c=[];function u(d,g,x,m=!0){if(e&&m&&l(d,g),Fc(d,x,g,t.fraction))return null;let S=Math.abs(Math.abs(d)-25)<3.46&&Math.abs(g-2.475)<.5||Math.abs(d+35)<3.1&&g<-1194&&g>-1202?.55:.38,v=-1/0,y=n.get(Bc(Math.floor(d/Pi),Math.floor(g/Pi)))||c;for(let E of[r,y])for(let T of E){if(!T.floor||T.min>x+S||T.max<x-S||T.max<=v||d<T.x0||d>T.x1||g<T.z0||g>T.z1)continue;let R=zc(T,d,g);R<=x+S&&R>v&&(v=R)}if(v<x-S){if(m)for(let[E,T]of[[.11,0],[0,.11]]){let R=u(d+E,g+T,x,!1);if(R!==null&&Math.abs(R-x)<.04){let L=u(d-E,g-T,x,!1);if(L!==null&&Math.abs(L-R)<.04){v=(L+R)/2;break}}}if(v<x-S)return null}if(Math.abs(g+480)<2.51&&Math.abs(d)<417&&v<.2)return null;if(g<-1190&&v<.08){let E=(d+5)/296,T=(g+1460)/235,R=Math.atan2(T,E);if(Math.hypot(E,T)<1+.09*Math.sin(5*R)+.045*Math.cos(9*R))return null}for(let E of[r,y])for(let T of E)if(T3(T,d,g,v+S,v+S3))return null;return v}function h(d,g,x){let m=Math.max(1,Math.ceil(Math.hypot(g,x)/.055));g/=m,x/=m;function p(S,v){let y=u(d.x+S,d.z+v,d.y);return y===null?!1:(d.set(d.x+S,y,d.z+v),!0)}for(let S=0;S<m;S++)!p(g,x)&&g&&x&&(Math.abs(g)>Math.abs(x)?p(g,0)||p(0,x):p(0,x)||p(g,0))}function f(d,g,x){e&&l(d,g);let m=-1/0,p=n.get(Bc(Math.floor(d/Pi),Math.floor(g/Pi)))||c;for(let S of[r,p])for(let v of S){if(!v.floor||v.max<=m||v.min>x)continue;let y=zc(v,d,g);y<=x&&y>m&&(m=y)}return!Number.isFinite(m)||m>x-1.25||m>10.6?null:u(d,g,m)}return{support:u,move:h,landing:f}}var jf=[];function Qf(i){if(!/上台石阶|副阶双踏道|北阶|阁台|宣政殿台|紫宸殿台|麟德殿南阶|麟德殿上阶/.test(i.parent.name))return;let{position:t,normal:e,color:n}=i.geometry.attributes,r=i.geometry.index;if(!r||!n)return;let s=new I,a=new I,o=new Set;for(let c=0;c<r.count;c+=3){let u=[0,1,2].map(f=>r.getX(c+f)),h=f=>{let d=u.map(g=>t[f](g));return Math.max(...d)-Math.min(...d)};if(!(h("getX")<5.85||h("getZ")>.81||h("getY")>.17)&&!u.some(f=>n.getX(f)<.28||n.getX(f)>.65))for(let f of u)o.add(f)}if(!o.size)return;let l=Array.from(o,c=>(s.add(a.fromBufferAttribute(t,c)),[c,new I().fromBufferAttribute(e,c),new pt().fromBufferAttribute(n,c)]));i.localToWorld(s.multiplyScalar(1/l.length)),jf.push({center:s,verts:l,n:e,c:n,prev:-1})}var E3=new pt(11969934),A3=new I(0,1,.21).normalize(),$f=new I,Qo=new pt;function td(i){for(let t of jf){let e=be.smoothstep(i.distanceTo(t.center),55,138)*.9;if(!(Math.abs(e-t.prev)<.015)){t.prev=e;for(let[n,r,s]of t.verts)$f.copy(r).lerp(A3,e).normalize(),Qo.copy(s).lerp(E3,e),t.n.setXYZ(n,...$f),t.c.setXYZ(n,Qo.r,Qo.g,Qo.b);t.n.needsUpdate=t.c.needsUpdate=!0}}}var kc=[["\u4E39\u51E4\u95E8",5,[3,5.9,54],[3,5.9,54],[0,6.9,8],[0,6.9,8]],["\u5FA1\u9053",6,[0,5,-236],[0,10,-420],[0,16,-592],[0,22,-592]],["\u542B\u5143\u6BBF",7,[-69,48,-404],[62,33,-444],[0,12,-578],[0,13,-583]],["\u9F99\u5C3E\u9053",5,[96,42,-485],[62,29,-543],[58,1,-546],[24,12,-598]],["\u4E39\u5880",5,[52,21.8,-592],[23,19.7,-574],[28,19.9,-607],[16,18.9,-601]],["\u7FD4\u9E3E\u9601",6,[122,26,-512],[86,18,-520],[91,14,-554],[90,15,-554]],["\u6BBF\u5317\u53CC\u95E8",7,[-53,22,-682],[21,13,-664],[-12,16,-621],[21,13,-624]],["\u5C4F\u540E\u5ECA",5,[20,12.18,-616.8],[10,12.18,-616.8],[6,12.45,-615.98],[-5,12.45,-616.2]],["\u4E1C\u897F\u671D\u5802",6,[327,85,-398],[252,56,-470],[196,5,-545],[203,7,-564]],["\u5B98\u7F72",6,[312,94,-717],[238,57,-770],[203,4,-839],[209,6,-864]],["\u5BA3\u653F\u6BBF",5,[42,20,-802],[7,10,-854],[0,9,-906],[0,10,-906]],["\u9E9F\u5FB7\u6BBF",5,[-362,49,-1232],[-277,63,-1336],[-410,10,-1345],[-410,9,-1350]],["\u4E1C\u4EAD",5,[-348,18,-1304],[-341,15,-1336],[-371,9,-1350],[-367,10,-1359]],["\u6C60\u5357\u5ECA\u9662",6,[155,92,-1042],[75,55,-1070],[9,4,-1124],[0,6,-1150]],["\u5317\u82D1",6,[75,96,-1675],[22,68,-1745],[-104,4,-1814],[-107,5,-1847]],["\u7384\u6B66\u95E8",5,[66,47,-2145],[18,26,-2179],[0,8,-2256],[0,10,-2256]],["\u592A\u6DB2\u6C60",7,[15,10,-1286],[87,50,-1382],[-29,7,-1418],[-35,6,-1475]]],Vc=kc.reduce((i,t)=>i+t[1],0);function ed(i){for(let[t,e,n,r,s,a]of kc){if(i<=e||t===kc.at(-1)[0]){let o=Math.min(1,i/e),l=o-.055*Math.sin(o*2*Math.PI),c=(u,h)=>new I(...u).lerp(new I(...h),l);return[c(n,r),c(s,a),t]}i-=e}}var nd={type:"change"},Gc={type:"start"},rd={type:"end"},tl=new ti,id=new mn,R3=Math.cos(70*be.DEG2RAD),Le=new I,rn=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hc=1e-6,el=class extends Hs{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ai.ROTATE,MIDDLE:Ai.DOLLY,RIGHT:Ai.PAN},this.touches={ONE:Ri.ROTATE,TWO:Ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Ze,this._lastTargetPosition=new I,this._quat=new Ze().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new I,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new I,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I3.bind(this),this._onPointerDown=C3.bind(this),this._onPointerUp=P3.bind(this),this._onContextMenu=B3.bind(this),this._onMouseWheel=U3.bind(this),this._onKeyDown=N3.bind(this),this._onTouchStart=F3.bind(this),this._onTouchMove=O3.bind(this),this._onMouseDown=L3.bind(this),this._onMouseMove=D3.bind(this),this._interceptControlDown=z3.bind(this),this._interceptControlUp=k3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nd),this.update(),this.state=ne.NONE}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),r<-Math.PI?r+=rn:r>Math.PI&&(r-=rn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Le.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(tl.origin.copy(this.object.position),tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tl.direction))<R3?this.object.lookAt(this.target):(id.setFromNormalAndCoplanarPoint(this.object.up,this.target),tl.intersectPlane(id,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Hc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hc||this._lastTargetPosition.distanceToSquared(this.target)>Hc?(this.dispatchEvent(nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Le.copy(r).sub(this.target);let s=Le.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function C3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function I3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function P3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rd),this.state=ne.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function L3(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ne.DOLLY;break;case Ai.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}break;case Ai.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Gc)}function D3(i){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function U3(i){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(i.preventDefault(),this.dispatchEvent(Gc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rd))}function N3(i){this.enabled!==!1&&this._handleKeyDown(i)}function F3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ri.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ne.TOUCH_ROTATE;break;case Ri.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case Ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ne.TOUCH_DOLLY_PAN;break;case Ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Gc)}function O3(i){switch(this._trackPointer(i),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ne.NONE}}function B3(i){this.enabled!==!1&&i.preventDefault()}function z3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hn=Uint8Array,jr=Uint16Array,V3=Int32Array,sd=new hn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ad=new hn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),H3=new hn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),od=function(i,t){for(var e=new jr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new V3(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},ld=od(sd,2),cd=ld.b,G3=ld.r;cd[28]=258,G3[258]=28;var hd=od(ad,0),W3=hd.b,Ux=hd.r,qc=new jr(32768);for($t=0;$t<32768;++$t)fi=($t&43690)>>1|($t&21845)<<1,fi=(fi&52428)>>2|(fi&13107)<<2,fi=(fi&61680)>>4|(fi&3855)<<4,qc[$t]=((fi&65280)>>8|(fi&255)<<8)>>1;var fi,$t,Qs=(function(i,t,e){for(var n=i.length,r=0,s=new jr(t);r<n;++r)i[r]&&++s[i[r]-1];var a=new jr(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new jr(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=t-i[r],h=a[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[qc[h]>>l]=c}else for(o=new jr(n),r=0;r<n;++r)i[r]&&(o[r]=qc[a[i[r]-1]++]>>15-i[r]);return o}),ta=new hn(288);for($t=0;$t<144;++$t)ta[$t]=8;var $t;for($t=144;$t<256;++$t)ta[$t]=9;var $t;for($t=256;$t<280;++$t)ta[$t]=7;var $t;for($t=280;$t<288;++$t)ta[$t]=8;var $t,ud=new hn(32);for($t=0;$t<32;++$t)ud[$t]=5;var $t;var X3=Qs(ta,9,1);var q3=Qs(ud,5,1),Wc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Cn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Xc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Y3=function(i){return(i+7)/8|0},Z3=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new hn(i.subarray(t,e))};var K3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],In=function(i,t,e){var n=new Error(t||K3[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,In),!e)throw n;return n},J3=function(i,t,e,n){var r=i.length,s=n?n.length:0;if(!r||t.f&&!t.l)return e||new hn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new hn(r*3));var c=function(Gt){var Te=e.length;if(Gt>Te){var C=new hn(Math.max(Te*2,Gt));C.set(e),e=C}},u=t.f||0,h=t.p||0,f=t.b||0,d=t.l,g=t.d,x=t.m,m=t.n,p=r*8;do{if(!d){u=Cn(i,h,1);var S=Cn(i,h+1,3);if(h+=3,S)if(S==1)d=X3,g=q3,x=9,m=5;else if(S==2){var T=Cn(i,h,31)+257,R=Cn(i,h+10,15)+4,L=T+Cn(i,h+5,31)+1;h+=14;for(var w=new hn(L),M=new hn(19),P=0;P<R;++P)M[H3[P]]=Cn(i,h+P*3,7);h+=R*3;for(var F=Wc(M),B=(1<<F)-1,G=Qs(M,F,1),P=0;P<L;){var X=G[Cn(i,h,B)];h+=X&15;var v=X>>4;if(v<16)w[P++]=v;else{var V=0,$=0;for(v==16?($=3+Cn(i,h,3),h+=2,V=w[P-1]):v==17?($=3+Cn(i,h,7),h+=3):v==18&&($=11+Cn(i,h,127),h+=7);$--;)w[P++]=V}}var H=w.subarray(0,T),nt=w.subarray(T);x=Wc(H),m=Wc(nt),d=Qs(H,x,1),g=Qs(nt,m,1)}else In(1);else{var v=Y3(h)+4,y=i[v-4]|i[v-3]<<8,E=v+y;if(E>r){l&&In(0);break}o&&c(f+y),e.set(i.subarray(v,E),f),t.b=f+=y,t.p=h=E*8,t.f=u;continue}if(h>p){l&&In(0);break}}o&&c(f+131072);for(var lt=(1<<x)-1,gt=(1<<m)-1,Dt=h;;Dt=h){var V=d[Xc(i,h)&lt],Ht=V>>4;if(h+=V&15,h>p){l&&In(0);break}if(V||In(2),Ht<256)e[f++]=Ht;else if(Ht==256){Dt=h,d=null;break}else{var Jt=Ht-254;if(Ht>264){var P=Ht-257,Xt=sd[P];Jt=Cn(i,h,(1<<Xt)-1)+cd[P],h+=Xt}var Y=g[Xc(i,h)&gt],K=Y>>4;Y||In(3),h+=Y&15;var nt=W3[K];if(K>3){var Xt=ad[K];nt+=Xc(i,h)&(1<<Xt)-1,h+=Xt}if(h>p){l&&In(0);break}o&&c(f+131072);var ut=f+Jt;if(f<nt){var Ct=s-nt,vt=Math.min(nt,ut);for(Ct+f<0&&In(3);f<vt;++f)e[f]=n[Ct+f]}for(;f<ut;++f)e[f]=e[f-nt]}}t.l=d,t.p=Dt,t.b=f,t.f=u,d&&(u=1,t.m=x,t.d=g,t.n=m)}while(!u);return f!=e.length&&a?Z3(e,0,f):e.subarray(0,f)};var $3=new hn(0);var j3=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&In(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Q3=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function ea(i,t){var e=j3(i);return e+8>i.length&&In(6,"invalid gzip data"),J3(i.subarray(e,-8),{i:2},t&&t.out||new hn(Q3(i)),t&&t.dictionary)}var t5=typeof TextDecoder<"u"&&new TextDecoder,e5=0;try{t5.decode($3,{stream:!0}),e5=1}catch{}function Yc(i,t){if(t===hc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Yr||t===Ks){let e=i.getIndex();if(e===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,r=[];if(t===Yr)for(let a=1;a<=n;a++)r.push(e.getX(0)),r.push(e.getX(a)),r.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(e.getX(a)),r.push(e.getX(a+1)),r.push(e.getX(a+2))):(r.push(e.getX(a+2)),r.push(e.getX(a+1)),r.push(e.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var nl=class extends kn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new th(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new hh(e)}),this.register(function(e){return new uh(e)}),this.register(function(e){return new fh(e)}),this.register(function(e){return new ih(e)}),this.register(function(e){return new rh(e)}),this.register(function(e){return new sh(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new oh(e)}),this.register(function(e){return new nh(e)}),this.register(function(e){return new ch(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new dh(e)}),this.register(function(e){return new ph(e)})}load(t,e,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=oi.extractUrlBase(t);a=oi.resolveURL(c,this.path)}else a=oi.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){r?r(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new zr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(u){e(u),s.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,r){let s,a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===gd){try{a[Wt.KHR_BINARY_GLTF]=new mh(t)}catch(h){r&&r(h);return}s=JSON.parse(a[Wt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wh(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Wt.KHR_MATERIALS_UNLIT:a[h]=new jc;break;case Wt.KHR_DRACO_MESH_COMPRESSION:a[h]=new gh(s,this.dracoLoader);break;case Wt.KHR_TEXTURE_TRANSFORM:a[h]=new xh;break;case Wt.KHR_MESH_QUANTIZATION:a[h]=new yh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(t,e){let n=this;return new Promise(function(r,s){n.parse(t,e,r,s)})}};function n5(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var Wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$c=class{constructor(t){this.parser=t,this.name=Wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,r=e.length;n<r;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,r=e.cache.get(n);if(r)return r;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,u=new pt(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Re);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $i(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ki(u),c.distance=h;break;case"spot":c=new zs(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),r=Promise.resolve(c),e.cache.add(n,r),r}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}},jc=class{constructor(){this.name=Wt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ce}extendParams(t,e,n){let r=[];t.color=new pt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Re),t.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(t,"map",s.baseColorTexture,_e))}return Promise.all(r)}},Qc=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},th=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Et(o,o)}return Promise.all(s)}},eh=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},nh=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},ih=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new pt(0,0,0),e.sheenRoughness=0,e.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Re)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,_e)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},rh=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},sh=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return e.attenuationColor=new pt().setRGB(o[0],o[1],o[2],Re),Promise.all(s)}},ah=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let r=this.parser.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},oh=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return e.specularColor=new pt().setRGB(o[0],o[1],o[2],Re),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,_e)),Promise.all(s)}},lh=class{constructor(t){this.parser=t,this.name=Wt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}},ch=class{constructor(t){this.parser=t,this.name=Wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,r=n.json.materials[t];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},hh=class{constructor(t){this.parser=t,this.name=Wt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,r=n.textures[t];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}},uh=class{constructor(t){this.parser=t,this.name=Wt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,r=n.json,s=r.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},fh=class{constructor(t){this.parser=t,this.name=Wt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,r=n.json,s=r.textures[t];if(!s.extensions||!s.extensions[e])return null;let a=s.extensions[e],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},dh=class{constructor(t){this.name=Wt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},ph=class{constructor(t){this.name=Wt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=e.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==yn.TRIANGLES&&c.mode!==yn.TRIANGLE_STRIP&&c.mode!==yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Rt,m=new I,p=new Ze,S=new I(1,1,1),v=new gn(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&S.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(m,p,S));for(let y in l)if(y==="_COLOR_0"){let E=l[y];v.instanceColor=new Si(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);he.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},gd="glTF",na=12,fd={JSON:1313821514,BIN:5130562},mh=class{constructor(t){this.name=Wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,na),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==gd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-na,s=new DataView(t,na),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===fd.JSON){let c=new Uint8Array(t,na+a,o);this.content=n.decode(c)}else if(l===fd.BIN){let c=na+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Wt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,r=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=vh[u]||u.toLowerCase();o[h]=a[u]}for(let u in t.attributes){let h=vh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[t.attributes[u]],d=Qr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},o,c,Re,f)})})}},xh=class{constructor(){this.name=Wt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},yh=class{constructor(){this.name=Wt.KHR_MESH_QUANTIZATION}},il=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r*3+r;for(let a=0;a!==r;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-e,h=(n-e)/u,f=h*h,d=f*h,g=t*c,x=g-c,m=-2*d+3*f,p=d-f,S=1-m,v=p-f+h;for(let y=0;y!==o;y++){let E=a[x+y+o],T=a[x+y+l]*u,R=a[g+y+o],L=a[g+y]*u;s[y]=S*E+v*T+m*R+p*L}return s}},i5=new Ze,_h=class extends il{interpolate_(t,e,n,r){let s=super.interpolate_(t,e,n,r);return i5.fromArray(s).normalize().toArray(s),s}},yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dd={9728:Be,9729:Ae,9984:co,9985:Gr,9986:tr,9987:An},pd={33071:Ln,33648:Rr,10497:Un},Zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r5={CUBICSPLINE:void 0,LINEAR:Wi,STEP:Gi},Kc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function s5(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Tn})),i.DefaultMaterial}function ar(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Gn(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function a5(i,t,e){let n=!1,r=!1,s=!1;for(let c=0,u=t.length;c<u;c++){let h=t[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=t.length;c<u;c++){let h=t[c];if(n){let f=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(r){let f=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function o5(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,r=e.length;n<r;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l5(i){let t,e=i.extensions&&i.extensions[Wt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Jc(e.attributes):t=i.indices+":"+Jc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)t+=":"+Jc(i.targets[n]);return t}function Jc(i){let t="",e=Object.keys(i).sort();for(let n=0,r=e.length;n<r;n++)t+=e[n]+":"+i[e[n]]+";";return t}function bh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c5(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h5=new Rt,wh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new n5,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Fs(this.options.manager):this.textureLoader=new ks(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return ar(s,o,r),Gn(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=e.length;r<s;r++){let a=e[r].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let r=0,s=t.length;r<s;r++){let a=t[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+t.uses[e]++,r}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let r=t(e[n]);if(r)return r}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let r=0;r<e.length;r++){let s=t(e[r]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,r=this.cache.get(n);if(!r){switch(t){case"scene":r=this.loadScene(e);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":r=this.loadAccessor(e);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":r=this.loadBuffer(e);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":r=this.loadSkin(e);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":r=this.loadCamera(e);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!r)throw new Error("Unknown type: "+t);break}this.cache.add(n,r)}return r}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,r=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(r.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Wt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(oi.resolveURL(e.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let r=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(t){let e=this,n=this.json,r=this.json.accessors[t];if(r.bufferView===void 0&&r.sparse===void 0){let a=Zc[r.type],o=Qr[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new oe(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Zc[r.type],c=Qr[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=e.cache.get(S);v||(x=new c(o,p*d,r.count*d/u),v=new Nr(x,d/u),e.cache.add(S,v)),m=new Fr(v,l,f%d/u,g)}else o===null?x=new c(r.count*l):x=new c(o,f,r.count*l),m=new oe(x,l,g);if(r.sparse!==void 0){let p=Zc.SCALAR,S=Qr[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,E=new S(a[1],v,r.sparse.count*p),T=new c(a[2],y,r.sparse.count*l);o!==null&&(m=new oe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,L=E.length;R<L;R++){let w=E[R];if(m.setX(w,T[R*l]),l>=2&&m.setY(w,T[R*l+1]),l>=3&&m.setZ(w,T[R*l+2]),l>=4&&m.setW(w,T[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){let r=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return u.magFilter=dd[f.magFilter]||Ae,u.minFilter=dd[f.minFilter]||An,u.wrapS=pd[f.wrapS]||Un,u.wrapT=pd[f.wrapT]||Un,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Be&&u.minFilter!==Ae,r.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,r=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());let a=r.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let m=new Se(x);m.needsUpdate=!0,f(m)}),e.load(oi.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Gn(h,a),h.userData.mimeType=a.mimeType||c5(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[t]=u,u}assignTexture(t,e,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Wt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Wt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Wt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,r=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ei,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Br,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return ii}loadMaterial(t){let e=this,n=this.json,r=this.extensions,s=n.materials[t],a,o={},l=s.extensions||{},c=[];if(l[Wt.KHR_MATERIALS_UNLIT]){let h=r[Wt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,e))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new pt(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Re),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",h.baseColorTexture,_e)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Ge);let u=s.alphaMode||Kc.OPAQUE;if(u===Kc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Kc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ce&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Et(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Ce&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ce){let h=s.emissiveFactor;o.emissive=new pt().setRGB(h[0],h[1],h[2],Re)}return s.emissiveTexture!==void 0&&a!==Ce&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,_e)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Gn(h,s),e.associations.set(h,{materials:t}),s.extensions&&ar(r,h,s),h})}createUniqueName(t){let e=re.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return md(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],u=l5(c),h=r[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Wt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=md(new ve,c,e),r[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,r=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?s5(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=a[d],p,S=c[d];if(m.mode===yn.TRIANGLES||m.mode===yn.TRIANGLE_STRIP||m.mode===yn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Es(x,S):new ue(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===yn.TRIANGLE_STRIP?p.geometry=Yc(p.geometry,Ks):m.mode===yn.TRIANGLE_FAN&&(p.geometry=Yc(p.geometry,Yr));else if(m.mode===yn.LINES)p=new Rs(x,S);else if(m.mode===yn.LINE_STRIP)p=new qi(x,S);else if(m.mode===yn.LINE_LOOP)p=new Cs(x,S);else if(m.mode===yn.POINTS)p=new Yi(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&o5(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Gn(p,s),m.extensions&&ar(r,p,m),e.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)e.associations.set(h[d],{meshes:t,primitives:d});if(h.length===1)return s.extensions&&ar(r,h[0],s),h[0];let f=new Ne;s.extensions&&ar(r,f,s),e.associations.set(f,{meshes:t});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Me(be.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(e=new Ji(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Gn(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let r=0,s=e.joints.length;r<s;r++)n.push(this._loadNodeShallow(e.joints[r]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Rt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new As(o,l)})}loadAnimation(t){let e=this.json,n=this,r=e.animations[t],s=r.name?r.name:"animation_"+t,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],g=r.samplers[d.sampler],x=d.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,S=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let v=0,y=f.length;v<y;v++){let E=f[v],T=d[v],R=g[v],L=x[v],w=m[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let M=n._createAnimationTracks(E,T,R,L,w);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}let S=new Ns(s,void 0,p);return Gn(S,r),S})}createNodeMesh(t){let e=this.json,n=this,r=e.nodes[t];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(t){let e=this.json,n=this,r=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,h5)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,r=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Or:c.length>1?u=new Ne:c.length===1?u=c[0]:u=new he,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Gn(u,s),s.extensions&&ar(n,u,s),s.matrix!==void 0){let h=new Rt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],r=this,s=new Ne;n.name&&(s.name=r.createUniqueName(n.name)),Gn(s,n),n.extensions&&ar(e,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof tn||f instanceof Se)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(t,e,n,r,s){let a=[],o=t.name?t.name:t.uuid,l=[];Li[s.path]===Li.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Li[s.path]){case Li.weights:c=On;break;case Li.rotation:c=Bn;break;case Li.translation:case Li.scale:c=zn;break;default:n.itemSize===1?c=On:c=zn;break}let u=r.interpolation!==void 0?r5[r.interpolation]:Wi,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Li[s.path],e.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=bh(e.constructor),r=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)r[s]=e[s]*n;e=r}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let r=this instanceof Bn?_h:il;return new r(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function u5(i,t,e){let n=t.attributes,r=new ze;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let u=bh(Qr[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=e.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=bh(Qr[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Fe;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function md(i,t,e){let n=t.attributes,r=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=vh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});r.push(a)}return Yt.workingColorSpace!==Re&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),Gn(i,t),u5(i,t,e),Promise.all(r).then(function(){return t.targets!==void 0?a5(i,t.targets,e):i})}async function f5(i,t,e,n){for(let r=0;;r++){let o=function(){clearTimeout(a),a=setTimeout(()=>s.abort(),2e4)},s=new AbortController,a,l=()=>s.abort();n.addEventListener("abort",l);try{o();let c=await fetch(i,{signal:s.signal,cache:r?"reload":"default"});if(!c.ok)throw Error("HTTP "+c.status);let u=c.body.getReader(),h=new Uint8Array(t),f=0;for(;;){let{value:d,done:g}=await u.read();if(g)break;o(),h.set(d,f),f+=d.length,e(f)}if(f!==t)throw Error("Incomplete file");return h}catch(c){if(s.abort(),r===2||n.aborted)throw c;e(0)}finally{clearTimeout(a),n.removeEventListener("abort",l)}}}async function d5(i,t,e,n){let r=new AbortController,s=t.map(()=>0),a=[],o=t.reduce((f,d)=>f+d,0),l=0,c=0;function u(){if(c>=i.length)return;let f=c++;a.push(f5(i[f],t[f],d=>{l+=d-s[f],s[f]=d,n(l,o)},r.signal).catch(d=>({error:d})))}u(),window.city.phone||(u(),u());let h=new ReadableStream({async pull(f){let d=await a.shift();if(d.error)throw d.error;f.enqueue(d),u(),a.length||f.close()}});try{if(typeof DecompressionStream!="function")return ea(new Uint8Array(await new Response(h).arrayBuffer())).buffer;let f=h.pipeThrough(new DecompressionStream("gzip")).getReader(),d=new Uint8Array(e),g=0;for(;;){let{value:x,done:m}=await f.read();if(m)break;d.set(x,g),g+=x.byteLength}if(g!==e)throw Error("GLB length");return d.buffer}finally{r.abort()}}async function rl(i,t=()=>{}){let e=window.modelParts;window.modelParts=null;let n;if(!e&&window.sceneFiles&&window.city)n=await d5(window.sceneFiles,window.city.sizes,window.city.length,t);else{let r=e?new Response(new Blob(e)):await fetch("scene.bin");if(!r.ok)throw Error("\u6A21\u578B\u8BFB\u53D6\u5931\u8D25 "+r.status);i.textContent="\u89E3\u538B\u5BAB\u57CE\u4E0E\u6750\u8D28\u2026",n=typeof DecompressionStream=="function"?await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():ea(new Uint8Array(await r.arrayBuffer())).buffer}return i.textContent="\u8F7D\u5165\u5EFA\u7B51\u6784\u4EF6\u2026",t(),window.city?.phone?zf(n):new nl().parseAsync(n,"")}function p5(i){let t=ea(i),e=t.indexOf(10),n=JSON.parse(new TextDecoder().decode(t.subarray(0,e))),r=new DataView(t.buffer,t.byteOffset,t.byteLength),s=new Ne,a=new Ce({vertexColors:!0,side:Ge}),o=e+1;for(let[c,u]of n){let h=new Float32Array(c*9),f=new Uint8Array(c*9);for(let x=0;x<h.length;x+=9,o+=21)for(let m=0;m<9;m++){let p=m%3,S=r.getInt16(o+2*m,!0);m>=3&&(S=S+r.getInt16(o+2*p,!0)<<16>>16),h[x+m]=S/(p===1?32:16)-(p===2?1100:0),f[x+m]=t[o+18+p]}let d=new ve;d.setAttribute("position",new oe(h,3)),d.setAttribute("color",new oe(f,3,!0));let g=u?new gn(d,a,u.length):new ue(d,a);u?.forEach((x,m)=>g.setMatrixAt(m,new Rt().fromArray(x))),s.add(g)}if(o!==t.length)throw Error("Preview length");let l=new ue(new ni(9e3,9e3),new Ce({color:13217415}));return l.rotation.x=-Math.PI/2,l.position.y=-.3,s.add(l),s}async function xd(i,t,e,n){let r=document.createElement("div"),s=document.createElement("span"),a=document.createElement("progress"),o=document.createElement("button");r.style.cssText="position:fixed;z-index:5;left:50%;bottom:16%;transform:translateX(-50%);background:#142724e8;color:#fff4db;max-width:92vw;width:max-content;text-align:center;padding:10px 16px;border-radius:8px;font:13px/1.6 system-ui",a.style.cssText="display:block;width:100%;height:5px;margin:6px auto 0;accent-color:#eac48b",o.style.marginLeft="10px",r.append(s,o,a),document.body.append(r),t.style.visibility="hidden";let l,c=(g,x)=>document.documentElement.lang==="en"?x:g;function u(g,x){o.style.display="inline-block",a.style.display="none",o.textContent=c(g,x),o.onclick=h}async function h(){o.style.display="none",a.style.display="block",a.value=0,s.textContent=c("\u6B63\u5728\u8FDE\u63A5\u5BAB\u57CE\u2026","Connecting\u2026");let g=-1;try{let x=await rl(t,(m,p)=>{if(!p){s.textContent=c("\u6B63\u5728\u7EC4\u88C5\u5EFA\u7B51\u4E0E\u6750\u8D28\u2026","Preparing buildings and materials\u2026"),a.removeAttribute("value");return}let S=Math.floor(m*100/p);S!==g&&(g=S,a.value=m/p,s.textContent=(l?c("\u53EF\u62D6\u52A8\u9884\u89C8 \xB7 ","Drag to explore \xB7 "):"")+c("\u5B8C\u6574\u5BAB\u57CE ","Full city ")+S+"% \xB7 "+(m/1e6).toFixed(1)+" / "+Math.round(p/1e6)+" MB")});e(x),l&&(i.remove(l),l.children.forEach(m=>{m.dispose?.(),m.geometry.dispose(),m.material.dispose()}),l=null),t.style.visibility="",r.remove()}catch(x){console.error(x),s.textContent=c("\u5B8C\u6574\u573A\u666F\u52A0\u8F7D\u5931\u8D25","Full scene unavailable"),u("\u91CD\u8BD5","Retry")}}if(s.textContent=c("\u6B63\u5728\u8F7D\u5165\u4E09\u7EF4\u9884\u89C8\u2026","Loading 3D preview\u2026"),o.style.display="none",window.city.phone&&new URLSearchParams(location.search).get("lite")!=="1")return h();let f=new AbortController,d=setTimeout(()=>f.abort(),2e4);try{let g=await fetch(window.city.preview,{signal:f.signal});if(!g.ok)throw Error("Preview "+g.status);l=p5(new Uint8Array(await g.arrayBuffer())),i.add(l),n()}catch(g){console.warn(g)}finally{clearTimeout(d)}l&&new URLSearchParams(location.search).get("lite")==="1"?(s.textContent=c("\u8F7B\u91CF\u9884\u89C8 \xB7 \u62D6\u52A8\u65CB\u8F6C\uFF0C\u7F29\u653E\u67E5\u770B","Preview \xB7 Drag and zoom"),u("\u8FDB\u5165\u6F2B\u6E38","Enter palace")):h()}var yd=[[-17.9873,11.2838,-635.93,-1],[-17.9873,9.1502,-649.97,-1],[-17.9873,7.0166,-664.01,-1],[-17.9873,4.883,-678.05,-1],[-17.9873,3.1939,-689.165,-1],[-24.3473,11.2838,-635.93,-1],[-24.3473,9.1502,-649.97,-1],[-24.3473,7.0166,-664.01,-1],[-24.3473,4.883,-678.05,-1],[-24.3473,3.1939,-689.165,-1],[24.3473,11.2838,-635.93,-1],[24.3473,9.1502,-649.97,-1],[24.3473,7.0166,-664.01,-1],[24.3473,4.883,-678.05,-1],[24.3473,3.1939,-689.165,-1],[17.9873,11.2838,-635.93,-1],[17.9873,9.1502,-649.97,-1],[17.9873,7.0166,-664.01,-1],[17.9873,4.883,-678.05,-1],[17.9873,3.1939,-689.165,-1],[-23.3573,14.48,-622.1,1.26],[-18.9773,14.48,-622.1,1.26],[18.9773,14.48,-622.1,1.26],[23.3573,14.48,-622.1,1.26],[-21.1673,14.77,-616.98,1.33],[-10.5836,14.77,-616.98,1.33],[0,14.77,-616.98,1.33],[10.5836,14.77,-616.98,1.33],[21.1673,14.77,-616.98,1.33],[-10.5836,14.57,-622.18,1.16],[0,14.57,-622.18,1.16],[10.5836,14.57,-622.18,1.16],[-21.1673,20.68,-601.72,1.26],[-10.5836,20.68,-601.72,1.26],[0,20.68,-601.72,1.26],[10.5836,20.68,-601.72,1.26],[21.1673,20.68,-601.72,1.26],[-28.02,13.78,-617.09,1.42],[-27.78,20.68,-617.09,1.26],[-28.02,13.78,-612.425,1.42],[-27.78,20.68,-612.425,1.26],[-28.02,13.78,-607.575,1.42],[-27.78,20.68,-607.575,1.26],[-28.02,13.78,-602.725,1.42],[-27.78,20.68,-602.725,1.26],[28.02,13.78,-617.09,1.42],[27.78,20.68,-617.09,1.26],[28.02,13.78,-612.425,1.42],[27.78,20.68,-612.425,1.26],[28.02,13.78,-607.575,1.42],[27.78,20.68,-607.575,1.26],[28.02,13.78,-602.725,1.42],[27.78,20.68,-602.725,1.26],[-87.8,11.914,-607.396,1.034],[-80.2,11.914,-607.396,1.034],[-89.5947,17.5505,-610,1.6372],[-84,17.5505,-610,1.6372],[-78.4053,17.5505,-610,1.6372],[-87.8667,17.019,-554,1.552],[-84,17.019,-554,1.552],[-80.1333,17.019,-554,1.552],[-89.2,18.3,-559,.95],[-84,18.3,-559,.95],[-78.8,18.3,-559,.95],[-89.2,18.3,-549,.95],[-84,18.3,-549,.95],[-78.8,18.3,-549,.95],[-97.175,14.4616,-554,1.1328],[-97.175,15.14,-558.225,.95],[-97.175,15.14,-549.775,.95],[-104.675,12.5676,-554,.9408],[-104.675,12.97,-557.5,.95],[-104.675,12.97,-550.5,.95],[-76.8,16.11,-546.14,.64],[-80.4,16.11,-546.14,.64],[-84,16.11,-546.14,.64],[-87.6,16.11,-546.14,.64],[-91.2,16.11,-546.14,.64],[-94.75,15.185,-546.14,.64],[-97.7125,14.26,-546.14,.64],[-100.1375,14.26,-546.14,.64],[-102.925,13.475,-546.14,.64],[-106.25,12.69,-546.14,.64],[80.2,11.914,-607.396,1.034],[87.8,11.914,-607.396,1.034],[78.4053,17.5505,-610,1.6372],[84,17.5505,-610,1.6372],[89.5947,17.5505,-610,1.6372],[80.1333,17.019,-554,1.552],[84,17.019,-554,1.552],[87.8667,17.019,-554,1.552],[78.8,18.3,-559,.95],[84,18.3,-559,.95],[89.2,18.3,-559,.95],[78.8,18.3,-549,.95],[84,18.3,-549,.95],[89.2,18.3,-549,.95],[97.175,14.4616,-554,1.1328],[97.175,15.14,-558.225,.95],[97.175,15.14,-549.775,.95],[104.675,12.5676,-554,.9408],[104.675,12.97,-557.5,.95],[104.675,12.97,-550.5,.95],[76.8,16.11,-546.14,.64],[80.4,16.11,-546.14,.64],[84,16.11,-546.14,.64],[87.6,16.11,-546.14,.64],[91.2,16.11,-546.14,.64],[94.75,15.185,-546.14,.64],[97.7125,14.26,-546.14,.64],[100.1375,14.26,-546.14,.64],[102.925,13.475,-546.14,.64],[106.25,12.69,-546.14,.64],[-28.12,6.96,15.675,1],[-21.88,6.96,15.675,1],[-28.12,6.96,5.775,1],[-21.88,6.96,5.775,1],[-28.12,6.96,-10.725,1],[-21.88,6.96,-10.725,1],[-15.62,6.96,15.675,1],[-9.38,6.96,15.675,1],[-15.62,6.96,5.775,1],[-9.38,6.96,5.775,1],[-15.62,6.96,-10.725,1],[-9.38,6.96,-10.725,1],[-3.12,6.96,15.675,1],[3.12,6.96,15.675,1],[-3.12,6.96,5.775,1],[3.12,6.96,5.775,1],[-3.12,6.96,-10.725,1],[3.12,6.96,-10.725,1],[9.38,6.96,15.675,1],[15.62,6.96,15.675,1],[9.38,6.96,5.775,1],[15.62,6.96,5.775,1],[9.38,6.96,-10.725,1],[15.62,6.96,-10.725,1],[21.88,6.96,15.675,1],[28.12,6.96,15.675,1],[21.88,6.96,5.775,1],[28.12,6.96,5.775,1],[21.88,6.96,-10.725,1],[28.12,6.96,-10.725,1],[-3.8,15.62,4.7817,1.54],[3.8,15.62,4.7817,1.54],[-20.9262,24.0148,0,2.4384],[-15.6947,24.0148,0,2.4384],[-10.4631,24.0148,0,2.4384],[-5.2316,24.0148,0,2.4384],[0,24.0148,0,2.4384],[5.2316,24.0148,0,2.4384],[10.4631,24.0148,0,2.4384],[15.6947,24.0148,0,2.4384],[20.9262,24.0148,0,2.4384],[-440.06,4.415,-5.4,.94],[-440.06,4.415,5.4,.94],[-435.94,4.415,-5.4,.94],[-435.94,4.415,5.4,.94],[-432.06,4.415,-5.4,.94],[-432.06,4.415,5.4,.94],[-427.94,4.415,-5.4,.94],[-427.94,4.415,5.4,.94],[-424.06,4.415,-5.4,.94],[-424.06,4.415,5.4,.94],[-419.94,4.415,-5.4,.94],[-419.94,4.415,5.4,.94],[-440.06,4.415,-615.4,.94],[-440.06,4.415,-604.6,.94],[-435.94,4.415,-615.4,.94],[-435.94,4.415,-604.6,.94],[-432.06,4.415,-615.4,.94],[-432.06,4.415,-604.6,.94],[-427.94,4.415,-615.4,.94],[-427.94,4.415,-604.6,.94],[-424.06,4.415,-615.4,.94],[-424.06,4.415,-604.6,.94],[-419.94,4.415,-615.4,.94],[-419.94,4.415,-604.6,.94],[-440.06,4.415,-915.4,.94],[-440.06,4.415,-904.6,.94],[-435.94,4.415,-915.4,.94],[-435.94,4.415,-904.6,.94],[-432.06,4.415,-915.4,.94],[-432.06,4.415,-904.6,.94],[-427.94,4.415,-915.4,.94],[-427.94,4.415,-904.6,.94],[-424.06,4.415,-915.4,.94],[-424.06,4.415,-904.6,.94],[-419.94,4.415,-915.4,.94],[-419.94,4.415,-904.6,.94],[-142.06,4.415,-848.4,.94],[-142.06,4.415,-837.6,.94],[-137.94,4.415,-848.4,.94],[-137.94,4.415,-837.6,.94],[-134.06,4.415,-848.4,.94],[-134.06,4.415,-837.6,.94],[-129.94,4.415,-848.4,.94],[-129.94,4.415,-837.6,.94],[-126.06,4.415,-848.4,.94],[-126.06,4.415,-837.6,.94],[-121.94,4.415,-848.4,.94],[-121.94,4.415,-837.6,.94],[419.94,4.415,-5.4,.94],[419.94,4.415,5.4,.94],[424.06,4.415,-5.4,.94],[424.06,4.415,5.4,.94],[427.94,4.415,-5.4,.94],[427.94,4.415,5.4,.94],[432.06,4.415,-5.4,.94],[432.06,4.415,5.4,.94],[435.94,4.415,-5.4,.94],[435.94,4.415,5.4,.94],[440.06,4.415,-5.4,.94],[440.06,4.415,5.4,.94],[419.94,4.415,-615.4,.94],[419.94,4.415,-604.6,.94],[424.06,4.415,-615.4,.94],[424.06,4.415,-604.6,.94],[427.94,4.415,-615.4,.94],[427.94,4.415,-604.6,.94],[432.06,4.415,-615.4,.94],[432.06,4.415,-604.6,.94],[435.94,4.415,-615.4,.94],[435.94,4.415,-604.6,.94],[440.06,4.415,-615.4,.94],[440.06,4.415,-604.6,.94],[419.94,4.415,-915.4,.94],[419.94,4.415,-904.6,.94],[424.06,4.415,-915.4,.94],[424.06,4.415,-904.6,.94],[427.94,4.415,-915.4,.94],[427.94,4.415,-904.6,.94],[432.06,4.415,-915.4,.94],[432.06,4.415,-904.6,.94],[435.94,4.415,-915.4,.94],[435.94,4.415,-904.6,.94],[440.06,4.415,-915.4,.94],[440.06,4.415,-904.6,.94],[121.94,4.415,-848.4,.94],[121.94,4.415,-837.6,.94],[126.06,4.415,-848.4,.94],[126.06,4.415,-837.6,.94],[129.94,4.415,-848.4,.94],[129.94,4.415,-837.6,.94],[134.06,4.415,-848.4,.94],[134.06,4.415,-837.6,.94],[137.94,4.415,-848.4,.94],[137.94,4.415,-837.6,.94],[142.06,4.415,-848.4,.94],[142.06,4.415,-837.6,.94],[-10.06,4.415,-2261.4,.94],[-10.06,4.415,-2250.6,.94],[-5.94,4.415,-2261.4,.94],[-5.94,4.415,-2250.6,.94],[-2.06,4.415,-2261.4,.94],[-2.06,4.415,-2250.6,.94],[2.06,4.415,-2261.4,.94],[2.06,4.415,-2250.6,.94],[5.94,4.415,-2261.4,.94],[5.94,4.415,-2250.6,.94],[10.06,4.415,-2261.4,.94],[10.06,4.415,-2250.6,.94],[-10.06,4.415,-785.4,.94],[-10.06,4.415,-774.6,.94],[-5.94,4.415,-785.4,.94],[-5.94,4.415,-774.6,.94],[-2.06,4.415,-785.4,.94],[-2.06,4.415,-774.6,.94],[2.06,4.415,-785.4,.94],[2.06,4.415,-774.6,.94],[5.94,4.415,-785.4,.94],[5.94,4.415,-774.6,.94],[10.06,4.415,-785.4,.94],[10.06,4.415,-774.6,.94],[-10.06,4.415,-950.4,.94],[-10.06,4.415,-939.6,.94],[-5.94,4.415,-950.4,.94],[-5.94,4.415,-939.6,.94],[-2.06,4.415,-950.4,.94],[-2.06,4.415,-939.6,.94],[2.06,4.415,-950.4,.94],[2.06,4.415,-939.6,.94],[5.94,4.415,-950.4,.94],[5.94,4.415,-939.6,.94],[10.06,4.415,-950.4,.94],[10.06,4.415,-939.6,.94],[-429.5556,15.8622,-1345.6,1.7376],[-424.6667,15.8622,-1345.6,1.7376],[-419.7778,15.8622,-1345.6,1.7376],[-414.8889,15.8622,-1345.6,1.7376],[-410,15.8622,-1345.6,1.7376],[-405.1111,15.8622,-1345.6,1.7376],[-400.2222,15.8622,-1345.6,1.7376],[-395.3333,15.8622,-1345.6,1.7376],[-390.4444,15.8622,-1345.6,1.7376],[-462.025,7.8532,-1366.656,.9592],[-454.425,7.8532,-1366.656,.9592],[-463.825,13.082,-1368,1.5188],[-458.225,13.082,-1368,1.5188],[-452.625,13.082,-1368,1.5188],[-365.575,7.8532,-1366.656,.9592],[-357.975,7.8532,-1366.656,.9592],[-367.375,13.082,-1368,1.5188],[-361.775,13.082,-1368,1.5188],[-356.175,13.082,-1368,1.5188],[-38.8,6.36,-1471.43,1.1],[-31.2,6.36,-1471.43,1.1],[-41.9333,12.3563,-1475,1.7417],[-35,12.3563,-1475,1.7417],[-28.0667,12.3563,-1475,1.7417],[-561.4,2.93,-36,-1],[-561.4,2.93,-154,-1],[-546.6,2.93,-36,-1],[-546.6,2.93,-154,-1],[-561.4,2.93,-226,-1],[-561.4,2.93,-344,-1],[-546.6,2.93,-226,-1],[-546.6,2.93,-344,-1],[-561.4,2.93,-438,-1],[-561.4,2.93,-556,-1],[-546.6,2.93,-438,-1],[-546.6,2.93,-556,-1],[-334.4,2.93,-60,-1],[-334.4,2.93,-170,-1],[-319.6,2.93,-60,-1],[-319.6,2.93,-170,-1],[-334.4,2.93,-271,-1],[-334.4,2.93,-381,-1],[-319.6,2.93,-271,-1],[-319.6,2.93,-381,-1],[-224.4,2.93,-514.5,-1],[-224.4,2.93,-563.5,-1],[-209.6,2.93,-514.5,-1],[-209.6,2.93,-563.5,-1],[-352.4,2.93,-507,-1],[-352.4,2.93,-565,-1],[-337.6,2.93,-507,-1],[-337.6,2.93,-565,-1],[-223.4,2.93,-640,-1],[-223.4,2.93,-730,-1],[-208.6,2.93,-640,-1],[-208.6,2.93,-730,-1],[-223.4,2.93,-805,-1],[-223.4,2.93,-867,-1],[-208.6,2.93,-805,-1],[-208.6,2.93,-867,-1],[-222.4,2.93,-969,-1],[-222.4,2.93,-1009,-1],[-207.6,2.93,-969,-1],[-207.6,2.93,-1009,-1],[-363.4,2.93,-661,-1],[-363.4,2.93,-725,-1],[-348.6,2.93,-661,-1],[-348.6,2.93,-725,-1],[-566.4,2.93,-660,-1],[-566.4,2.93,-726,-1],[-551.6,2.93,-660,-1],[-551.6,2.93,-726,-1],[-363.4,2.93,-807,-1],[-363.4,2.93,-871,-1],[-348.6,2.93,-807,-1],[-348.6,2.93,-871,-1],[-566.4,2.93,-806,-1],[-566.4,2.93,-872,-1],[-551.6,2.93,-806,-1],[-551.6,2.93,-872,-1],[-363.4,2.93,-960,-1],[-363.4,2.93,-1004,-1],[-348.6,2.93,-960,-1],[-348.6,2.93,-1004,-1],[-566.4,2.93,-961,-1],[-566.4,2.93,-1003,-1],[-551.6,2.93,-961,-1],[-551.6,2.93,-1003,-1],[-228.4,2.93,-1063.5,-1],[-228.4,2.93,-1146.5,-1],[-213.6,2.93,-1063.5,-1],[-213.6,2.93,-1146.5,-1],[-346.4,2.93,-1083.5,-1],[-346.4,2.93,-1152.5,-1],[-331.6,2.93,-1083.5,-1],[-331.6,2.93,-1152.5,-1],[-10.4,3.41,-2241,-1],[-10.4,3.41,-2201,-1],[-10.4,3.41,-2181,-1],[-10.4,3.41,-2161,-1],[-10.4,3.41,-2141,-1],[-10.4,3.41,-2121,-1],[-10.4,3.41,-2101,-1],[-10.4,3.41,-2081,-1],[-10.4,3.41,-2041,-1],[-10.4,3.41,-2021,-1],[-10.4,3.41,-2001,-1],[-10.4,3.41,-1981,-1],[-10.4,3.41,-1961,-1],[-10.4,3.41,-1941,-1],[-10.4,3.41,-1921,-1],[-10.4,3.41,-1881,-1],[-10.4,3.41,-1861,-1],[-10.4,3.41,-1841,-1],[-10.4,3.41,-1821,-1],[-10.4,3.41,-1801,-1],[-10.4,3.41,-1781,-1],[-10.4,3.41,-1761,-1],[546.6,2.93,-36,-1],[546.6,2.93,-154,-1],[561.4,2.93,-36,-1],[561.4,2.93,-154,-1],[546.6,2.93,-226,-1],[546.6,2.93,-344,-1],[561.4,2.93,-226,-1],[561.4,2.93,-344,-1],[546.6,2.93,-438,-1],[546.6,2.93,-556,-1],[561.4,2.93,-438,-1],[561.4,2.93,-556,-1],[319.6,2.93,-60,-1],[319.6,2.93,-170,-1],[334.4,2.93,-60,-1],[334.4,2.93,-170,-1],[319.6,2.93,-271,-1],[319.6,2.93,-381,-1],[334.4,2.93,-271,-1],[334.4,2.93,-381,-1],[209.6,2.93,-514.5,-1],[209.6,2.93,-563.5,-1],[224.4,2.93,-514.5,-1],[224.4,2.93,-563.5,-1],[337.6,2.93,-507,-1],[337.6,2.93,-565,-1],[352.4,2.93,-507,-1],[352.4,2.93,-565,-1],[208.6,2.93,-640,-1],[208.6,2.93,-730,-1],[223.4,2.93,-640,-1],[223.4,2.93,-730,-1],[208.6,2.93,-805,-1],[208.6,2.93,-867,-1],[223.4,2.93,-805,-1],[223.4,2.93,-867,-1],[207.6,2.93,-969,-1],[207.6,2.93,-1009,-1],[222.4,2.93,-969,-1],[222.4,2.93,-1009,-1],[348.6,2.93,-661,-1],[348.6,2.93,-725,-1],[363.4,2.93,-661,-1],[363.4,2.93,-725,-1],[551.6,2.93,-660,-1],[551.6,2.93,-726,-1],[566.4,2.93,-660,-1],[566.4,2.93,-726,-1],[348.6,2.93,-807,-1],[348.6,2.93,-871,-1],[363.4,2.93,-807,-1],[363.4,2.93,-871,-1],[551.6,2.93,-806,-1],[551.6,2.93,-872,-1],[566.4,2.93,-806,-1],[566.4,2.93,-872,-1],[348.6,2.93,-960,-1],[348.6,2.93,-1004,-1],[363.4,2.93,-960,-1],[363.4,2.93,-1004,-1],[551.6,2.93,-961,-1],[551.6,2.93,-1003,-1],[566.4,2.93,-961,-1],[566.4,2.93,-1003,-1],[213.6,2.93,-1063.5,-1],[213.6,2.93,-1146.5,-1],[228.4,2.93,-1063.5,-1],[228.4,2.93,-1146.5,-1],[331.6,2.93,-1083.5,-1],[331.6,2.93,-1152.5,-1],[346.4,2.93,-1083.5,-1],[346.4,2.93,-1152.5,-1],[10.4,3.41,-2241,-1],[10.4,3.41,-2201,-1],[10.4,3.41,-2181,-1],[10.4,3.41,-2161,-1],[10.4,3.41,-2141,-1],[10.4,3.41,-2121,-1],[10.4,3.41,-2101,-1],[10.4,3.41,-2081,-1],[10.4,3.41,-2041,-1],[10.4,3.41,-2021,-1],[10.4,3.41,-2001,-1],[10.4,3.41,-1981,-1],[10.4,3.41,-1961,-1],[10.4,3.41,-1941,-1],[10.4,3.41,-1921,-1],[10.4,3.41,-1881,-1],[10.4,3.41,-1861,-1],[10.4,3.41,-1841,-1],[10.4,3.41,-1821,-1],[10.4,3.41,-1801,-1],[10.4,3.41,-1781,-1],[10.4,3.41,-1761,-1],[-626.4,2.93,-1099,-1],[-626.4,2.93,-1195,-1],[-611.6,2.93,-1099,-1],[-611.6,2.93,-1195,-1],[-472.4,2.93,-1108,-1],[-472.4,2.93,-1186,-1],[-457.6,2.93,-1108,-1],[-457.6,2.93,-1186,-1],[-626.4,2.93,-1268,-1],[-626.4,2.93,-1364,-1],[-611.6,2.93,-1268,-1],[-611.6,2.93,-1364,-1],[-626.4,2.93,-1447,-1],[-626.4,2.93,-1543,-1],[-611.6,2.93,-1447,-1],[-611.6,2.93,-1543,-1],[-472.4,2.93,-1456,-1],[-472.4,2.93,-1534,-1],[-457.6,2.93,-1456,-1],[-457.6,2.93,-1534,-1],[-626.4,2.93,-1620,-1],[-626.4,2.93,-1696,-1],[-611.6,2.93,-1620,-1],[-611.6,2.93,-1696,-1],[-472.4,2.93,-1629,-1],[-472.4,2.93,-1707,-1],[-457.6,2.93,-1629,-1],[-457.6,2.93,-1707,-1],[333.6,2.93,-1348,-1],[333.6,2.93,-1400,-1],[348.4,2.93,-1348,-1],[348.4,2.93,-1400,-1],[333.6,2.93,-1480,-1],[333.6,2.93,-1532,-1],[348.4,2.93,-1480,-1],[348.4,2.93,-1532,-1],[333.6,2.93,-1597,-1],[333.6,2.93,-1649,-1],[348.4,2.93,-1597,-1],[348.4,2.93,-1649,-1],[-615.4,2.93,-1766,-1],[-615.4,2.93,-1850,-1],[-600.6,2.93,-1766,-1],[-600.6,2.93,-1850,-1],[-461.4,2.93,-1766,-1],[-461.4,2.93,-1850,-1],[-446.6,2.93,-1766,-1],[-446.6,2.93,-1850,-1],[-293.4,2.93,-1766,-1],[-293.4,2.93,-1850,-1],[-278.6,2.93,-1766,-1],[-278.6,2.93,-1850,-1],[-124.4,2.93,-1766,-1],[-124.4,2.93,-1850,-1],[-109.6,2.93,-1766,-1],[-109.6,2.93,-1850,-1],[97.6,2.93,-1766,-1],[97.6,2.93,-1850,-1],[112.4,2.93,-1766,-1],[112.4,2.93,-1850,-1],[271.6,2.93,-1766,-1],[271.6,2.93,-1850,-1],[286.4,2.93,-1766,-1],[286.4,2.93,-1850,-1],[-621.4,2.93,-1930,-1],[-621.4,2.93,-2014,-1],[-606.6,2.93,-1930,-1],[-606.6,2.93,-2014,-1],[-473.4,2.93,-1930,-1],[-473.4,2.93,-2014,-1],[-458.6,2.93,-1930,-1],[-458.6,2.93,-2014,-1],[-309.4,2.93,-1930,-1],[-309.4,2.93,-2014,-1],[-294.6,2.93,-1930,-1],[-294.6,2.93,-2014,-1],[-131.4,2.93,-1930,-1],[-131.4,2.93,-2014,-1],[-116.6,2.93,-1930,-1],[-116.6,2.93,-2014,-1],[104.6,2.93,-1930,-1],[104.6,2.93,-2014,-1],[119.4,2.93,-1930,-1],[119.4,2.93,-2014,-1],[279.6,2.93,-1930,-1],[279.6,2.93,-2014,-1],[294.4,2.93,-1930,-1],[294.4,2.93,-2014,-1],[-599.4,2.93,-2097,-1],[-599.4,2.93,-2181,-1],[-584.6,2.93,-2097,-1],[-584.6,2.93,-2181,-1],[-385.4,2.93,-2097,-1],[-385.4,2.93,-2181,-1],[-370.6,2.93,-2097,-1],[-370.6,2.93,-2181,-1],[-186.4,2.93,-2097,-1],[-186.4,2.93,-2181,-1],[-171.6,2.93,-2097,-1],[-171.6,2.93,-2181,-1],[130.6,2.93,-2097,-1],[130.6,2.93,-2181,-1],[145.4,2.93,-2097,-1],[145.4,2.93,-2181,-1],[305.6,2.93,-2097,-1],[305.6,2.93,-2181,-1],[320.4,2.93,-2097,-1],[320.4,2.93,-2181,-1],[-558.6667,2.95,-24,.87],[-549.3333,2.95,-24,.87],[-558.6667,2.95,-214,.87],[-549.3333,2.95,-214,.87],[-558.6667,2.95,-426,.87],[-549.3333,2.95,-426,.87],[-331.6667,2.95,-48,.87],[-322.3333,2.95,-48,.87],[-331.6667,2.95,-259,.87],[-322.3333,2.95,-259,.87],[-221.6667,2.95,-502.5,.87],[-212.3333,2.95,-502.5,.87],[-349.6667,2.95,-495,.87],[-340.3333,2.95,-495,.87],[-220.6667,2.95,-628,.87],[-211.3333,2.95,-628,.87],[-220.6667,2.95,-793,.87],[-211.3333,2.95,-793,.87],[-219.6667,2.95,-957,.87],[-210.3333,2.95,-957,.87],[-360.6667,2.95,-649,.87],[-351.3333,2.95,-649,.87],[-563.6667,2.95,-648,.87],[-554.3333,2.95,-648,.87],[-360.6667,2.95,-795,.87],[-351.3333,2.95,-795,.87],[-563.6667,2.95,-794,.87],[-554.3333,2.95,-794,.87],[-360.6667,2.95,-948,.87],[-351.3333,2.95,-948,.87],[-563.6667,2.95,-949,.87],[-554.3333,2.95,-949,.87],[-225.6667,2.95,-1051.5,.87],[-216.3333,2.95,-1051.5,.87],[-343.6667,2.95,-1071.5,.87],[-334.3333,2.95,-1071.5,.87],[549.3333,2.95,-24,.87],[558.6667,2.95,-24,.87],[549.3333,2.95,-214,.87],[558.6667,2.95,-214,.87],[549.3333,2.95,-426,.87],[558.6667,2.95,-426,.87],[322.3333,2.95,-48,.87],[331.6667,2.95,-48,.87],[322.3333,2.95,-259,.87],[331.6667,2.95,-259,.87],[212.3333,2.95,-502.5,.87],[221.6667,2.95,-502.5,.87],[340.3333,2.95,-495,.87],[349.6667,2.95,-495,.87],[211.3333,2.95,-628,.87],[220.6667,2.95,-628,.87],[211.3333,2.95,-793,.87],[220.6667,2.95,-793,.87],[210.3333,2.95,-957,.87],[219.6667,2.95,-957,.87],[351.3333,2.95,-649,.87],[360.6667,2.95,-649,.87],[554.3333,2.95,-648,.87],[563.6667,2.95,-648,.87],[351.3333,2.95,-795,.87],[360.6667,2.95,-795,.87],[554.3333,2.95,-794,.87],[563.6667,2.95,-794,.87],[351.3333,2.95,-948,.87],[360.6667,2.95,-948,.87],[554.3333,2.95,-949,.87],[563.6667,2.95,-949,.87],[216.3333,2.95,-1051.5,.87],[225.6667,2.95,-1051.5,.87],[334.3333,2.95,-1071.5,.87],[343.6667,2.95,-1071.5,.87],[-4.6667,2.95,-1054,.87],[4.6667,2.95,-1054,.87],[-623.6667,2.95,-1087,.87],[-614.3333,2.95,-1087,.87],[-469.6667,2.95,-1096,.87],[-460.3333,2.95,-1096,.87],[-623.6667,2.95,-1256,.87],[-614.3333,2.95,-1256,.87],[-623.6667,2.95,-1435,.87],[-614.3333,2.95,-1435,.87],[-469.6667,2.95,-1444,.87],[-460.3333,2.95,-1444,.87],[-623.6667,2.95,-1608,.87],[-614.3333,2.95,-1608,.87],[-469.6667,2.95,-1617,.87],[-460.3333,2.95,-1617,.87],[336.3333,2.95,-1336,.87],[345.6667,2.95,-1336,.87],[336.3333,2.95,-1468,.87],[345.6667,2.95,-1468,.87],[336.3333,2.95,-1585,.87],[345.6667,2.95,-1585,.87],[-612.6667,2.95,-1754,.87],[-603.3333,2.95,-1754,.87],[-458.6667,2.95,-1754,.87],[-449.3333,2.95,-1754,.87],[-290.6667,2.95,-1754,.87],[-281.3333,2.95,-1754,.87],[-121.6667,2.95,-1754,.87],[-112.3333,2.95,-1754,.87],[100.3333,2.95,-1754,.87],[109.6667,2.95,-1754,.87],[274.3333,2.95,-1754,.87],[283.6667,2.95,-1754,.87],[-618.6667,2.95,-1918,.87],[-609.3333,2.95,-1918,.87],[-470.6667,2.95,-1918,.87],[-461.3333,2.95,-1918,.87],[-306.6667,2.95,-1918,.87],[-297.3333,2.95,-1918,.87],[-128.6667,2.95,-1918,.87],[-119.3333,2.95,-1918,.87],[107.3333,2.95,-1918,.87],[116.6667,2.95,-1918,.87],[282.3333,2.95,-1918,.87],[291.6667,2.95,-1918,.87],[-596.6667,2.95,-2085,.87],[-587.3333,2.95,-2085,.87],[-382.6667,2.95,-2085,.87],[-373.3333,2.95,-2085,.87],[-183.6667,2.95,-2085,.87],[-174.3333,2.95,-2085,.87],[133.3333,2.95,-2085,.87],[142.6667,2.95,-2085,.87],[308.3333,2.95,-2085,.87],[317.6667,2.95,-2085,.87],[-4.6667,2.95,-2101,.87],[4.6667,2.95,-2101,.87],[-559,4.07,-160,.87],[-549,4.07,-160,.87],[-332,4.07,-176,.87],[-322,4.07,-176,.87],[-350,4.07,-571,.87],[-340,4.07,-571,.87],[-221,4.07,-736,.87],[-211,4.07,-736,.87],[-220,4.07,-1015,.87],[-210,4.07,-1015,.87],[-361,4.07,-877,.87],[-351,4.07,-877,.87],[-361,4.07,-1010,.87],[-351,4.07,-1010,.87],[-344,4.07,-1158.5,.87],[-334,4.07,-1158.5,.87],[-60,4.07,-1147,.87],[-50,4.07,-1147,.87],[549,4.07,-160,.87],[559,4.07,-160,.87],[322,4.07,-176,.87],[332,4.07,-176,.87],[340,4.07,-571,.87],[350,4.07,-571,.87],[211,4.07,-736,.87],[221,4.07,-736,.87],[210,4.07,-1015,.87],[220,4.07,-1015,.87],[351,4.07,-877,.87],[361,4.07,-877,.87],[351,4.07,-1010,.87],[361,4.07,-1010,.87],[334,4.07,-1158.5,.87],[344,4.07,-1158.5,.87],[50,4.07,-1147,.87],[60,4.07,-1147,.87],[-624,4.07,-1201,.87],[-614,4.07,-1201,.87],[-624,4.07,-1370,.87],[-614,4.07,-1370,.87],[-624,4.07,-1549,.87],[-614,4.07,-1549,.87],[-459,4.07,-1856,.87],[-449,4.07,-1856,.87],[-122,4.07,-1856,.87],[-112,4.07,-1856,.87],[274,4.07,-1856,.87],[284,4.07,-1856,.87],[-471,4.07,-2020,.87],[-461,4.07,-2020,.87],[-129,4.07,-2020,.87],[-119,4.07,-2020,.87],[282,4.07,-2020,.87],[292,4.07,-2020,.87],[-383,4.07,-2187,.87],[-373,4.07,-2187,.87],[133,4.07,-2187,.87],[143,4.07,-2187,.87],[-632.5,2.51,-111.4286,.87],[-632.5,2.51,-122.5714,.87],[-632.5,2.51,-71.4286,.87],[-632.5,2.51,-82.5714,.87],[-475.5,2.51,-122.5714,.87],[-475.5,2.51,-111.4286,.87],[-475.5,2.51,-82.5714,.87],[-475.5,2.51,-71.4286,.87],[-632.5,2.51,-513.4286,.87],[-632.5,2.51,-524.5714,.87],[-632.5,2.51,-473.4286,.87],[-632.5,2.51,-484.5714,.87],[-475.5,2.51,-524.5714,.87],[-475.5,2.51,-513.4286,.87],[-475.5,2.51,-484.5714,.87],[-475.5,2.51,-473.4286,.87],[-376.5,2.51,-131.4286,.87],[-376.5,2.51,-142.5714,.87],[-376.5,2.51,-91.4286,.87],[-376.5,2.51,-102.5714,.87],[-277.5,2.51,-142.5714,.87],[-277.5,2.51,-131.4286,.87],[-277.5,2.51,-102.5714,.87],[-277.5,2.51,-91.4286,.87],[-259.5,2.51,-536.4286,.87],[-259.5,2.51,-547.5714,.87],[-174.5,2.51,-547.5714,.87],[-174.5,2.51,-536.4286,.87],[-118.5,2.51,-745.4286,.87],[-118.5,2.51,-756.5714,.87],[-259.5,2.51,-701.4286,.87],[-259.5,2.51,-712.5714,.87],[-259.5,2.51,-661.4286,.87],[-259.5,2.51,-672.5714,.87],[-172.5,2.51,-712.5714,.87],[-172.5,2.51,-701.4286,.87],[-172.5,2.51,-672.5714,.87],[-172.5,2.51,-661.4286,.87],[-391,2.51,-836.4286,.87],[-391,2.51,-847.5714,.87],[-321,2.51,-847.5714,.87],[-321,2.51,-836.4286,.87],[-639.5,2.51,-836.4286,.87],[-639.5,2.51,-847.5714,.87],[-478.5,2.51,-847.5714,.87],[-478.5,2.51,-836.4286,.87],[-370,2.51,-1115.4286,.87],[-370,2.51,-1126.5714,.87],[-308,2.51,-1126.5714,.87],[-308,2.51,-1115.4286,.87],[-85.5,2.51,-1145.4286,.87],[-85.5,2.51,-1156.5714,.87],[-67.5714,2.51,-1036.5,.87],[-56.4286,2.51,-1036.5,.87],[475.5,2.51,-111.4286,.87],[475.5,2.51,-122.5714,.87],[475.5,2.51,-71.4286,.87],[475.5,2.51,-82.5714,.87],[632.5,2.51,-122.5714,.87],[632.5,2.51,-111.4286,.87],[632.5,2.51,-82.5714,.87],[632.5,2.51,-71.4286,.87],[475.5,2.51,-513.4286,.87],[475.5,2.51,-524.5714,.87],[475.5,2.51,-473.4286,.87],[475.5,2.51,-484.5714,.87],[632.5,2.51,-524.5714,.87],[632.5,2.51,-513.4286,.87],[632.5,2.51,-484.5714,.87],[632.5,2.51,-473.4286,.87],[277.5,2.51,-131.4286,.87],[277.5,2.51,-142.5714,.87],[277.5,2.51,-91.4286,.87],[277.5,2.51,-102.5714,.87],[376.5,2.51,-142.5714,.87],[376.5,2.51,-131.4286,.87],[376.5,2.51,-102.5714,.87],[376.5,2.51,-91.4286,.87],[174.5,2.51,-536.4286,.87],[174.5,2.51,-547.5714,.87],[259.5,2.51,-547.5714,.87],[259.5,2.51,-536.4286,.87],[123.5,2.51,-745.4286,.87],[123.5,2.51,-756.5714,.87],[172.5,2.51,-701.4286,.87],[172.5,2.51,-712.5714,.87],[172.5,2.51,-661.4286,.87],[172.5,2.51,-672.5714,.87],[259.5,2.51,-712.5714,.87],[259.5,2.51,-701.4286,.87],[259.5,2.51,-672.5714,.87],[259.5,2.51,-661.4286,.87],[321,2.51,-836.4286,.87],[321,2.51,-847.5714,.87],[391,2.51,-847.5714,.87],[391,2.51,-836.4286,.87],[478.5,2.51,-836.4286,.87],[478.5,2.51,-847.5714,.87],[639.5,2.51,-847.5714,.87],[639.5,2.51,-836.4286,.87],[308,2.51,-1115.4286,.87],[308,2.51,-1126.5714,.87],[370,2.51,-1126.5714,.87],[370,2.51,-1115.4286,.87],[90.5,2.51,-1145.4286,.87],[90.5,2.51,-1156.5714,.87],[56.4286,2.51,-1036.5,.87],[67.5714,2.51,-1036.5,.87],[-38.5,2.51,-1098.4286,.87],[-38.5,2.51,-1109.5714,.87],[43.5,2.51,-1098.4286,.87],[43.5,2.51,-1109.5714,.87],[-659.5,2.51,-1332.4286,.87],[-659.5,2.51,-1343.5714,.87],[-659.5,2.51,-1292.4286,.87],[-659.5,2.51,-1303.5714,.87],[-578.5,2.51,-1343.5714,.87],[-578.5,2.51,-1332.4286,.87],[-578.5,2.51,-1303.5714,.87],[-578.5,2.51,-1292.4286,.87],[-505.5,2.51,-1824.4286,.87],[-505.5,2.51,-1835.5714,.87],[-505.5,2.51,-1784.4286,.87],[-505.5,2.51,-1795.5714,.87],[-402.5,2.51,-1835.5714,.87],[-402.5,2.51,-1824.4286,.87],[-402.5,2.51,-1795.5714,.87],[-402.5,2.51,-1784.4286,.87],[227.5,2.51,-1824.4286,.87],[227.5,2.51,-1835.5714,.87],[227.5,2.51,-1784.4286,.87],[227.5,2.51,-1795.5714,.87],[330.5,2.51,-1835.5714,.87],[330.5,2.51,-1824.4286,.87],[330.5,2.51,-1795.5714,.87],[330.5,2.51,-1784.4286,.87],[-175.5,2.51,-1988.4286,.87],[-175.5,2.51,-1999.5714,.87],[-175.5,2.51,-1948.4286,.87],[-175.5,2.51,-1959.5714,.87],[-72.5,2.51,-1999.5714,.87],[-72.5,2.51,-1988.4286,.87],[-72.5,2.51,-1959.5714,.87],[-72.5,2.51,-1948.4286,.87],[-444.5,2.51,-2155.4286,.87],[-444.5,2.51,-2166.5714,.87],[-444.5,2.51,-2115.4286,.87],[-444.5,2.51,-2126.5714,.87],[-311.5,2.51,-2166.5714,.87],[-311.5,2.51,-2155.4286,.87],[-311.5,2.51,-2126.5714,.87],[-311.5,2.51,-2115.4286,.87],[-635.3333,3.2,-162.5,.87],[-628.6667,3.2,-162.5,.87],[-628.6667,3.2,-39.5,.87],[-635.3333,3.2,-39.5,.87],[-479.3333,3.2,-162.5,.87],[-472.6667,3.2,-162.5,.87],[-472.6667,3.2,-39.5,.87],[-479.3333,3.2,-39.5,.87],[-635.3333,3.2,-352.5,.87],[-628.6667,3.2,-352.5,.87],[-479.3333,3.2,-352.5,.87],[-472.6667,3.2,-352.5,.87],[-628.6667,3.2,-441.5,.87],[-635.3333,3.2,-441.5,.87],[-472.6667,3.2,-441.5,.87],[-479.3333,3.2,-441.5,.87],[-379.3333,3.2,-178.5,.87],[-372.6667,3.2,-178.5,.87],[-372.6667,3.2,-63.5,.87],[-379.3333,3.2,-63.5,.87],[-281.3333,3.2,-178.5,.87],[-274.6667,3.2,-178.5,.87],[-274.6667,3.2,-63.5,.87],[-281.3333,3.2,-63.5,.87],[-379.3333,3.2,-389.5,.87],[-372.6667,3.2,-389.5,.87],[-372.6667,3.2,-274.5,.87],[-379.3333,3.2,-274.5,.87],[-281.3333,3.2,-389.5,.87],[-274.6667,3.2,-389.5,.87],[-274.6667,3.2,-274.5,.87],[-281.3333,3.2,-274.5,.87],[-262.3333,3.2,-572,.87],[-255.6667,3.2,-572,.87],[-178.3333,3.2,-572,.87],[-171.6667,3.2,-572,.87],[-262.3333,3.2,-738.5,.87],[-255.6667,3.2,-738.5,.87],[-255.6667,3.2,-643.5,.87],[-262.3333,3.2,-643.5,.87],[-176.3333,3.2,-738.5,.87],[-169.6667,3.2,-738.5,.87],[-169.6667,3.2,-643.5,.87],[-176.3333,3.2,-643.5,.87],[-254.6667,3.2,-808.5,.87],[-261.3333,3.2,-808.5,.87],[-170.6667,3.2,-808.5,.87],[-177.3333,3.2,-808.5,.87],[-261.3333,3.2,-1017.5,.87],[-254.6667,3.2,-1017.5,.87],[-175.3333,3.2,-1017.5,.87],[-168.6667,3.2,-1017.5,.87],[-635.6667,3.2,-663.5,.87],[-642.3333,3.2,-663.5,.87],[-475.6667,3.2,-663.5,.87],[-482.3333,3.2,-663.5,.87],[-635.6667,3.2,-809.5,.87],[-642.3333,3.2,-809.5,.87],[-475.6667,3.2,-809.5,.87],[-482.3333,3.2,-809.5,.87],[-642.3333,3.2,-1011.5,.87],[-635.6667,3.2,-1011.5,.87],[-482.3333,3.2,-1011.5,.87],[-475.6667,3.2,-1011.5,.87],[-20.5,3.2,-2194.6667,.87],[-20.5,3.2,-2201.3333,.87],[-20.5,3.2,-2155.6667,.87],[-20.5,3.2,-2162.3333,.87],[-20.5,3.2,-2116.6667,.87],[-20.5,3.2,-2123.3333,.87],[-20.5,3.2,-2006.6667,.87],[-20.5,3.2,-2013.3333,.87],[-20.5,3.2,-1966.6667,.87],[-20.5,3.2,-1973.3333,.87],[-20.5,3.2,-1846.6667,.87],[-20.5,3.2,-1853.3333,.87],[-20.5,3.2,-1806.6667,.87],[-20.5,3.2,-1813.3333,.87],[472.6667,3.2,-162.5,.87],[479.3333,3.2,-162.5,.87],[479.3333,3.2,-39.5,.87],[472.6667,3.2,-39.5,.87],[628.6667,3.2,-162.5,.87],[635.3333,3.2,-162.5,.87],[635.3333,3.2,-39.5,.87],[628.6667,3.2,-39.5,.87],[472.6667,3.2,-352.5,.87],[479.3333,3.2,-352.5,.87],[628.6667,3.2,-352.5,.87],[635.3333,3.2,-352.5,.87],[479.3333,3.2,-441.5,.87],[472.6667,3.2,-441.5,.87],[635.3333,3.2,-441.5,.87],[628.6667,3.2,-441.5,.87],[274.6667,3.2,-178.5,.87],[281.3333,3.2,-178.5,.87],[281.3333,3.2,-63.5,.87],[274.6667,3.2,-63.5,.87],[372.6667,3.2,-178.5,.87],[379.3333,3.2,-178.5,.87],[379.3333,3.2,-63.5,.87],[372.6667,3.2,-63.5,.87],[274.6667,3.2,-389.5,.87],[281.3333,3.2,-389.5,.87],[281.3333,3.2,-274.5,.87],[274.6667,3.2,-274.5,.87],[372.6667,3.2,-389.5,.87],[379.3333,3.2,-389.5,.87],[379.3333,3.2,-274.5,.87],[372.6667,3.2,-274.5,.87],[171.6667,3.2,-572,.87],[178.3333,3.2,-572,.87],[255.6667,3.2,-572,.87],[262.3333,3.2,-572,.87],[169.6667,3.2,-738.5,.87],[176.3333,3.2,-738.5,.87],[176.3333,3.2,-643.5,.87],[169.6667,3.2,-643.5,.87],[255.6667,3.2,-738.5,.87],[262.3333,3.2,-738.5,.87],[262.3333,3.2,-643.5,.87],[255.6667,3.2,-643.5,.87],[177.3333,3.2,-808.5,.87],[170.6667,3.2,-808.5,.87],[261.3333,3.2,-808.5,.87],[254.6667,3.2,-808.5,.87],[168.6667,3.2,-1017.5,.87],[175.3333,3.2,-1017.5,.87],[254.6667,3.2,-1017.5,.87],[261.3333,3.2,-1017.5,.87],[482.3333,3.2,-663.5,.87],[475.6667,3.2,-663.5,.87],[642.3333,3.2,-663.5,.87],[635.6667,3.2,-663.5,.87],[482.3333,3.2,-809.5,.87],[475.6667,3.2,-809.5,.87],[642.3333,3.2,-809.5,.87],[635.6667,3.2,-809.5,.87],[475.6667,3.2,-1011.5,.87],[482.3333,3.2,-1011.5,.87],[635.6667,3.2,-1011.5,.87],[642.3333,3.2,-1011.5,.87],[20.5,3.2,-2201.3333,.87],[20.5,3.2,-2194.6667,.87],[20.5,3.2,-2162.3333,.87],[20.5,3.2,-2155.6667,.87],[20.5,3.2,-2123.3333,.87],[20.5,3.2,-2116.6667,.87],[20.5,3.2,-2013.3333,.87],[20.5,3.2,-2006.6667,.87],[20.5,3.2,-1973.3333,.87],[20.5,3.2,-1966.6667,.87],[20.5,3.2,-1853.3333,.87],[20.5,3.2,-1846.6667,.87],[20.5,3.2,-1813.3333,.87],[20.5,3.2,-1806.6667,.87],[-69.3333,3.2,-1082.5,.87],[-62.6667,3.2,-1082.5,.87],[-69.3333,3.2,-1120.5,.87],[-62.6667,3.2,-1120.5,.87],[62.6667,3.2,-1082.5,.87],[69.3333,3.2,-1082.5,.87],[62.6667,3.2,-1120.5,.87],[69.3333,3.2,-1120.5,.87],[-662.3333,3.2,-1203.5,.87],[-655.6667,3.2,-1203.5,.87],[-655.6667,3.2,-1102.5,.87],[-662.3333,3.2,-1102.5,.87],[-582.3333,3.2,-1203.5,.87],[-575.6667,3.2,-1203.5,.87],[-575.6667,3.2,-1102.5,.87],[-582.3333,3.2,-1102.5,.87],[-515.3333,3.2,-1194.5,.87],[-508.6667,3.2,-1194.5,.87],[-421.3333,3.2,-1194.5,.87],[-414.6667,3.2,-1194.5,.87],[-662.3333,3.2,-1372.5,.87],[-655.6667,3.2,-1372.5,.87],[-655.6667,3.2,-1271.5,.87],[-662.3333,3.2,-1271.5,.87],[-582.3333,3.2,-1372.5,.87],[-575.6667,3.2,-1372.5,.87],[-575.6667,3.2,-1271.5,.87],[-582.3333,3.2,-1271.5,.87],[-662.3333,3.2,-1551.5,.87],[-655.6667,3.2,-1551.5,.87],[-582.3333,3.2,-1551.5,.87],[-575.6667,3.2,-1551.5,.87],[-662.3333,3.2,-1704.5,.87],[-655.6667,3.2,-1704.5,.87],[-655.6667,3.2,-1623.5,.87],[-662.3333,3.2,-1623.5,.87],[-582.3333,3.2,-1704.5,.87],[-575.6667,3.2,-1704.5,.87],[-575.6667,3.2,-1623.5,.87],[-582.3333,3.2,-1623.5,.87],[-654.3333,3.2,-1858.5,.87],[-647.6667,3.2,-1858.5,.87],[-647.6667,3.2,-1769.5,.87],[-654.3333,3.2,-1769.5,.87],[-568.3333,3.2,-1858.5,.87],[-561.6667,3.2,-1858.5,.87],[-561.6667,3.2,-1769.5,.87],[-568.3333,3.2,-1769.5,.87],[-508.3333,3.2,-1858.5,.87],[-501.6667,3.2,-1858.5,.87],[-501.6667,3.2,-1769.5,.87],[-508.3333,3.2,-1769.5,.87],[-406.3333,3.2,-1858.5,.87],[-399.6667,3.2,-1858.5,.87],[-399.6667,3.2,-1769.5,.87],[-406.3333,3.2,-1769.5,.87],[-171.3333,3.2,-1858.5,.87],[-164.6667,3.2,-1858.5,.87],[-164.6667,3.2,-1769.5,.87],[-171.3333,3.2,-1769.5,.87],[-69.3333,3.2,-1858.5,.87],[-62.6667,3.2,-1858.5,.87],[-62.6667,3.2,-1769.5,.87],[-69.3333,3.2,-1769.5,.87],[50.6667,3.2,-1858.5,.87],[57.3333,3.2,-1858.5,.87],[57.3333,3.2,-1769.5,.87],[50.6667,3.2,-1769.5,.87],[152.6667,3.2,-1858.5,.87],[159.3333,3.2,-1858.5,.87],[159.3333,3.2,-1769.5,.87],[152.6667,3.2,-1769.5,.87],[224.6667,3.2,-1858.5,.87],[231.3333,3.2,-1858.5,.87],[231.3333,3.2,-1769.5,.87],[224.6667,3.2,-1769.5,.87],[326.6667,3.2,-1858.5,.87],[333.3333,3.2,-1858.5,.87],[333.3333,3.2,-1769.5,.87],[326.6667,3.2,-1769.5,.87],[-520.3333,3.2,-2022.5,.87],[-513.6667,3.2,-2022.5,.87],[-513.6667,3.2,-1933.5,.87],[-520.3333,3.2,-1933.5,.87],[-418.3333,3.2,-2022.5,.87],[-411.6667,3.2,-2022.5,.87],[-411.6667,3.2,-1933.5,.87],[-418.3333,3.2,-1933.5,.87],[-356.3333,3.2,-2022.5,.87],[-349.6667,3.2,-2022.5,.87],[-349.6667,3.2,-1933.5,.87],[-356.3333,3.2,-1933.5,.87],[-254.3333,3.2,-2022.5,.87],[-247.6667,3.2,-2022.5,.87],[-247.6667,3.2,-1933.5,.87],[-254.3333,3.2,-1933.5,.87],[-178.3333,3.2,-2022.5,.87],[-171.6667,3.2,-2022.5,.87],[-171.6667,3.2,-1933.5,.87],[-178.3333,3.2,-1933.5,.87],[-76.3333,3.2,-2022.5,.87],[-69.6667,3.2,-2022.5,.87],[-69.6667,3.2,-1933.5,.87],[-76.3333,3.2,-1933.5,.87],[232.6667,3.2,-2022.5,.87],[239.3333,3.2,-2022.5,.87],[239.3333,3.2,-1933.5,.87],[232.6667,3.2,-1933.5,.87],[334.6667,3.2,-2022.5,.87],[341.3333,3.2,-2022.5,.87],[341.3333,3.2,-1933.5,.87],[334.6667,3.2,-1933.5,.87],[-661.3333,3.2,-2189.5,.87],[-654.6667,3.2,-2189.5,.87],[-654.6667,3.2,-2100.5,.87],[-661.3333,3.2,-2100.5,.87],[-529.3333,3.2,-2189.5,.87],[-522.6667,3.2,-2189.5,.87],[-522.6667,3.2,-2100.5,.87],[-529.3333,3.2,-2100.5,.87],[-447.3333,3.2,-2189.5,.87],[-440.6667,3.2,-2189.5,.87],[-440.6667,3.2,-2100.5,.87],[-447.3333,3.2,-2100.5,.87],[-315.3333,3.2,-2189.5,.87],[-308.6667,3.2,-2189.5,.87],[-308.6667,3.2,-2100.5,.87],[-315.3333,3.2,-2100.5,.87],[68.6667,3.2,-2189.5,.87],[75.3333,3.2,-2189.5,.87],[75.3333,3.2,-2100.5,.87],[68.6667,3.2,-2100.5,.87],[200.6667,3.2,-2189.5,.87],[207.3333,3.2,-2189.5,.87],[207.3333,3.2,-2100.5,.87],[200.6667,3.2,-2100.5,.87],[264.6667,3.2,-2189.5,.87],[271.3333,3.2,-2189.5,.87],[271.3333,3.2,-2100.5,.87],[264.6667,3.2,-2100.5,.87],[354.6667,3.2,-2189.5,.87],[361.3333,3.2,-2189.5,.87],[361.3333,3.2,-2100.5,.87],[354.6667,3.2,-2100.5,.87],[-569.5,3.48,-76.6667,.87],[-569.5,3.48,-87.3333,.87],[-538.5,3.48,-87.3333,.87],[-538.5,3.48,-76.6667,.87],[-637.3333,3.48,-563.5,.87],[-626.6667,3.48,-563.5,.87],[-569.5,3.48,-478.6667,.87],[-569.5,3.48,-489.3333,.87],[-481.3333,3.48,-563.5,.87],[-470.6667,3.48,-563.5,.87],[-538.5,3.48,-489.3333,.87],[-538.5,3.48,-478.6667,.87],[-342.5,3.48,-96.6667,.87],[-342.5,3.48,-107.3333,.87],[-311.5,3.48,-107.3333,.87],[-311.5,3.48,-96.6667,.87],[-342.5,3.48,-307.6667,.87],[-342.5,3.48,-318.3333,.87],[-311.5,3.48,-318.3333,.87],[-311.5,3.48,-307.6667,.87],[-377.5,3.48,-533.6667,.87],[-377.5,3.48,-544.3333,.87],[-312.5,3.48,-544.3333,.87],[-312.5,3.48,-533.6667,.87],[-231.5,3.48,-666.6667,.87],[-231.5,3.48,-677.3333,.87],[-200.5,3.48,-677.3333,.87],[-200.5,3.48,-666.6667,.87],[-263.3333,3.48,-874.5,.87],[-252.6667,3.48,-874.5,.87],[-179.3333,3.48,-874.5,.87],[-168.6667,3.48,-874.5,.87],[-256.5,3.48,-986.6667,.87],[-256.5,3.48,-997.3333,.87],[-173.5,3.48,-997.3333,.87],[-173.5,3.48,-986.6667,.87],[-361.3333,3.48,-732.5,.87],[-350.6667,3.48,-732.5,.87],[-644.3333,3.48,-733.5,.87],[-633.6667,3.48,-733.5,.87],[-484.3333,3.48,-733.5,.87],[-473.6667,3.48,-733.5,.87],[-644.3333,3.48,-879.5,.87],[-633.6667,3.48,-879.5,.87],[-484.3333,3.48,-879.5,.87],[-473.6667,3.48,-879.5,.87],[-389,3.48,-979.6667,.87],[-389,3.48,-990.3333,.87],[-323,3.48,-990.3333,.87],[-323,3.48,-979.6667,.87],[-264.5,3.48,-1121.6667,.87],[-264.5,3.48,-1132.3333,.87],[-264.5,3.48,-1081.6667,.87],[-264.5,3.48,-1092.3333,.87],[-271.3333,3.48,-1154,.87],[-260.6667,3.48,-1154,.87],[-177.5,3.48,-1132.3333,.87],[-177.5,3.48,-1121.6667,.87],[-177.5,3.48,-1092.3333,.87],[-177.5,3.48,-1081.6667,.87],[-181.3333,3.48,-1154,.87],[-170.6667,3.48,-1154,.87],[-107.5,3.48,-972.6667,.87],[-107.5,3.48,-983.3333,.87],[538.5,3.48,-76.6667,.87],[538.5,3.48,-87.3333,.87],[569.5,3.48,-87.3333,.87],[569.5,3.48,-76.6667,.87],[470.6667,3.48,-563.5,.87],[481.3333,3.48,-563.5,.87],[538.5,3.48,-478.6667,.87],[538.5,3.48,-489.3333,.87],[626.6667,3.48,-563.5,.87],[637.3333,3.48,-563.5,.87],[569.5,3.48,-489.3333,.87],[569.5,3.48,-478.6667,.87],[311.5,3.48,-96.6667,.87],[311.5,3.48,-107.3333,.87],[342.5,3.48,-107.3333,.87],[342.5,3.48,-96.6667,.87],[311.5,3.48,-307.6667,.87],[311.5,3.48,-318.3333,.87],[342.5,3.48,-318.3333,.87],[342.5,3.48,-307.6667,.87],[312.5,3.48,-533.6667,.87],[312.5,3.48,-544.3333,.87],[377.5,3.48,-544.3333,.87],[377.5,3.48,-533.6667,.87],[200.5,3.48,-666.6667,.87],[200.5,3.48,-677.3333,.87],[231.5,3.48,-677.3333,.87],[231.5,3.48,-666.6667,.87],[168.6667,3.48,-874.5,.87],[179.3333,3.48,-874.5,.87],[252.6667,3.48,-874.5,.87],[263.3333,3.48,-874.5,.87],[173.5,3.48,-986.6667,.87],[173.5,3.48,-997.3333,.87],[256.5,3.48,-997.3333,.87],[256.5,3.48,-986.6667,.87],[350.6667,3.48,-732.5,.87],[361.3333,3.48,-732.5,.87],[473.6667,3.48,-733.5,.87],[484.3333,3.48,-733.5,.87],[633.6667,3.48,-733.5,.87],[644.3333,3.48,-733.5,.87],[473.6667,3.48,-879.5,.87],[484.3333,3.48,-879.5,.87],[633.6667,3.48,-879.5,.87],[644.3333,3.48,-879.5,.87],[323,3.48,-979.6667,.87],[323,3.48,-990.3333,.87],[389,3.48,-990.3333,.87],[389,3.48,-979.6667,.87],[177.5,3.48,-1121.6667,.87],[177.5,3.48,-1132.3333,.87],[177.5,3.48,-1081.6667,.87],[177.5,3.48,-1092.3333,.87],[170.6667,3.48,-1154,.87],[181.3333,3.48,-1154,.87],[264.5,3.48,-1132.3333,.87],[264.5,3.48,-1121.6667,.87],[264.5,3.48,-1092.3333,.87],[264.5,3.48,-1081.6667,.87],[260.6667,3.48,-1154,.87],[271.3333,3.48,-1154,.87],[107.5,3.48,-983.3333,.87],[107.5,3.48,-972.6667,.87],[-83.5,3.48,-732.6667,.87],[-83.5,3.48,-743.3333,.87],[83.5,3.48,-743.3333,.87],[83.5,3.48,-732.6667,.87],[-634.5,3.48,-1128.6667,.87],[-634.5,3.48,-1139.3333,.87],[-603.5,3.48,-1139.3333,.87],[-603.5,3.48,-1128.6667,.87],[-470.3333,3.48,-1193.5,.87],[-459.6667,3.48,-1193.5,.87],[-510.5,3.48,-1144.6667,.87],[-510.5,3.48,-1155.3333,.87],[-419.5,3.48,-1155.3333,.87],[-419.5,3.48,-1144.6667,.87],[-634.5,3.48,-1297.6667,.87],[-634.5,3.48,-1308.3333,.87],[-603.5,3.48,-1308.3333,.87],[-603.5,3.48,-1297.6667,.87],[-657.5,3.48,-1511.6667,.87],[-657.5,3.48,-1522.3333,.87],[-657.5,3.48,-1471.6667,.87],[-657.5,3.48,-1482.3333,.87],[-580.5,3.48,-1522.3333,.87],[-580.5,3.48,-1511.6667,.87],[-580.5,3.48,-1482.3333,.87],[-580.5,3.48,-1471.6667,.87],[-510.5,3.48,-1492.6667,.87],[-510.5,3.48,-1503.3333,.87],[-517.3333,3.48,-1541.5,.87],[-506.6667,3.48,-1541.5,.87],[-419.5,3.48,-1503.3333,.87],[-419.5,3.48,-1492.6667,.87],[-423.3333,3.48,-1541.5,.87],[-412.6667,3.48,-1541.5,.87],[-634.5,3.48,-1639.6667,.87],[-634.5,3.48,-1650.3333,.87],[-603.5,3.48,-1650.3333,.87],[-603.5,3.48,-1639.6667,.87],[-510.5,3.48,-1665.6667,.87],[-510.5,3.48,-1676.3333,.87],[-517.3333,3.48,-1714.5,.87],[-506.6667,3.48,-1714.5,.87],[-419.5,3.48,-1676.3333,.87],[-419.5,3.48,-1665.6667,.87],[-423.3333,3.48,-1714.5,.87],[-412.6667,3.48,-1714.5,.87],[335.6667,3.48,-1407.5,.87],[346.3333,3.48,-1407.5,.87],[326.5,3.48,-1371.6667,.87],[326.5,3.48,-1382.3333,.87],[355.5,3.48,-1382.3333,.87],[355.5,3.48,-1371.6667,.87],[335.6667,3.48,-1539.5,.87],[346.3333,3.48,-1539.5,.87],[326.5,3.48,-1503.6667,.87],[326.5,3.48,-1514.3333,.87],[355.5,3.48,-1514.3333,.87],[355.5,3.48,-1503.6667,.87],[335.6667,3.48,-1656.5,.87],[346.3333,3.48,-1656.5,.87],[326.5,3.48,-1620.6667,.87],[326.5,3.48,-1631.3333,.87],[355.5,3.48,-1631.3333,.87],[355.5,3.48,-1620.6667,.87],[-623.5,3.48,-1789.6667,.87],[-623.5,3.48,-1800.3333,.87],[-592.5,3.48,-1800.3333,.87],[-592.5,3.48,-1789.6667,.87],[-469.5,3.48,-1789.6667,.87],[-469.5,3.48,-1800.3333,.87],[-438.5,3.48,-1800.3333,.87],[-438.5,3.48,-1789.6667,.87],[-335.5,3.48,-1824.6667,.87],[-335.5,3.48,-1835.3333,.87],[-335.5,3.48,-1784.6667,.87],[-335.5,3.48,-1795.3333,.87],[-342.3333,3.48,-1857.5,.87],[-331.6667,3.48,-1857.5,.87],[-236.5,3.48,-1835.3333,.87],[-236.5,3.48,-1824.6667,.87],[-236.5,3.48,-1795.3333,.87],[-236.5,3.48,-1784.6667,.87],[-240.3333,3.48,-1857.5,.87],[-229.6667,3.48,-1857.5,.87],[-132.5,3.48,-1789.6667,.87],[-132.5,3.48,-1800.3333,.87],[-101.5,3.48,-1800.3333,.87],[-101.5,3.48,-1789.6667,.87],[89.5,3.48,-1789.6667,.87],[89.5,3.48,-1800.3333,.87],[120.5,3.48,-1800.3333,.87],[120.5,3.48,-1789.6667,.87],[263.5,3.48,-1789.6667,.87],[263.5,3.48,-1800.3333,.87],[294.5,3.48,-1800.3333,.87],[294.5,3.48,-1789.6667,.87],[-655.5,3.48,-1988.6667,.87],[-655.5,3.48,-1999.3333,.87],[-655.5,3.48,-1948.6667,.87],[-655.5,3.48,-1959.3333,.87],[-662.3333,3.48,-2021.5,.87],[-651.6667,3.48,-2021.5,.87],[-572.5,3.48,-1999.3333,.87],[-572.5,3.48,-1988.6667,.87],[-572.5,3.48,-1959.3333,.87],[-572.5,3.48,-1948.6667,.87],[-576.3333,3.48,-2021.5,.87],[-565.6667,3.48,-2021.5,.87],[-481.5,3.48,-1953.6667,.87],[-481.5,3.48,-1964.3333,.87],[-450.5,3.48,-1964.3333,.87],[-450.5,3.48,-1953.6667,.87],[-317.5,3.48,-1953.6667,.87],[-317.5,3.48,-1964.3333,.87],[-286.5,3.48,-1964.3333,.87],[-286.5,3.48,-1953.6667,.87],[-139.5,3.48,-1953.6667,.87],[-139.5,3.48,-1964.3333,.87],[-108.5,3.48,-1964.3333,.87],[-108.5,3.48,-1953.6667,.87],[62.5,3.48,-1988.6667,.87],[62.5,3.48,-1999.3333,.87],[62.5,3.48,-1948.6667,.87],[62.5,3.48,-1959.3333,.87],[55.6667,3.48,-2021.5,.87],[66.3333,3.48,-2021.5,.87],[161.5,3.48,-1999.3333,.87],[161.5,3.48,-1988.6667,.87],[161.5,3.48,-1959.3333,.87],[161.5,3.48,-1948.6667,.87],[157.6667,3.48,-2021.5,.87],[168.3333,3.48,-2021.5,.87],[271.5,3.48,-1953.6667,.87],[271.5,3.48,-1964.3333,.87],[302.5,3.48,-1964.3333,.87],[302.5,3.48,-1953.6667,.87],[-607.5,3.48,-2120.6667,.87],[-607.5,3.48,-2131.3333,.87],[-576.5,3.48,-2131.3333,.87],[-576.5,3.48,-2120.6667,.87],[-393.5,3.48,-2120.6667,.87],[-393.5,3.48,-2131.3333,.87],[-362.5,3.48,-2131.3333,.87],[-362.5,3.48,-2120.6667,.87],[-243.5,3.48,-2155.6667,.87],[-243.5,3.48,-2166.3333,.87],[-243.5,3.48,-2115.6667,.87],[-243.5,3.48,-2126.3333,.87],[-250.3333,3.48,-2188.5,.87],[-239.6667,3.48,-2188.5,.87],[-114.5,3.48,-2166.3333,.87],[-114.5,3.48,-2155.6667,.87],[-114.5,3.48,-2126.3333,.87],[-114.5,3.48,-2115.6667,.87],[-118.3333,3.48,-2188.5,.87],[-107.6667,3.48,-2188.5,.87],[122.5,3.48,-2120.6667,.87],[122.5,3.48,-2131.3333,.87],[153.5,3.48,-2131.3333,.87],[153.5,3.48,-2120.6667,.87],[297.5,3.48,-2120.6667,.87],[297.5,3.48,-2131.3333,.87],[328.5,3.48,-2131.3333,.87],[328.5,3.48,-2120.6667,.87],[-605,2.51,-40.5,.87],[-593,2.51,-40.5,.87],[-515,2.51,-40.5,.87],[-503,2.51,-40.5,.87],[-605,2.51,-230.5,.87],[-593,2.51,-230.5,.87],[-515,2.51,-230.5,.87],[-503,2.51,-230.5,.87],[-605,2.51,-442.5,.87],[-593,2.51,-442.5,.87],[-515,2.51,-442.5,.87],[-503,2.51,-442.5,.87],[-109.5,2.51,-544,.87],[-109.5,2.51,-556,.87],[-106.5,2.51,-112,.87],[-106.5,2.51,-124,.87],[-106.5,2.51,-280,.87],[-106.5,2.51,-292,.87],[-106.5,2.51,-410,.87],[-106.5,2.51,-422,.87],[-119.5,2.51,-656,.87],[-119.5,2.51,-668,.87],[-119.5,2.51,-696,.87],[-119.5,2.51,-708,.87],[-610,2.51,-664.5,.87],[-598,2.51,-664.5,.87],[-520,2.51,-664.5,.87],[-508,2.51,-664.5,.87],[-610,2.51,-810.5,.87],[-598,2.51,-810.5,.87],[-520,2.51,-810.5,.87],[-508,2.51,-810.5,.87],[-610,2.51,-965.5,.87],[-598,2.51,-965.5,.87],[-520,2.51,-965.5,.87],[-508,2.51,-965.5,.87],[-87.5,2.51,-1089,.87],[-87.5,2.51,-1101,.87],[-268,2.51,-1695.5,.87],[-256,2.51,-1695.5,.87],[-111,2.51,-2235.5,.87],[-99,2.51,-2235.5,.87],[-204,2.51,-2237.5,.87],[-192,2.51,-2237.5,.87],[-303,2.51,-2237.5,.87],[-291,2.51,-2237.5,.87],[503,2.51,-40.5,.87],[515,2.51,-40.5,.87],[593,2.51,-40.5,.87],[605,2.51,-40.5,.87],[503,2.51,-230.5,.87],[515,2.51,-230.5,.87],[593,2.51,-230.5,.87],[605,2.51,-230.5,.87],[503,2.51,-442.5,.87],[515,2.51,-442.5,.87],[593,2.51,-442.5,.87],[605,2.51,-442.5,.87],[114.5,2.51,-544,.87],[114.5,2.51,-556,.87],[111.5,2.51,-112,.87],[111.5,2.51,-124,.87],[111.5,2.51,-280,.87],[111.5,2.51,-292,.87],[111.5,2.51,-410,.87],[111.5,2.51,-422,.87],[124.5,2.51,-656,.87],[124.5,2.51,-668,.87],[124.5,2.51,-696,.87],[124.5,2.51,-708,.87],[508,2.51,-664.5,.87],[520,2.51,-664.5,.87],[598,2.51,-664.5,.87],[610,2.51,-664.5,.87],[508,2.51,-810.5,.87],[520,2.51,-810.5,.87],[598,2.51,-810.5,.87],[610,2.51,-810.5,.87],[508,2.51,-965.5,.87],[520,2.51,-965.5,.87],[598,2.51,-965.5,.87],[610,2.51,-965.5,.87],[92.5,2.51,-1089,.87],[92.5,2.51,-1101,.87],[256,2.51,-1695.5,.87],[268,2.51,-1695.5,.87],[99,2.51,-2235.5,.87],[111,2.51,-2235.5,.87],[192,2.51,-2237.5,.87],[204,2.51,-2237.5,.87],[291,2.51,-2237.5,.87],[303,2.51,-2237.5,.87],[-98,2.51,-1061.5,.87],[-86,2.51,-1061.5,.87],[-58,2.51,-1178.5,.87],[-46,2.51,-1178.5,.87],[86,2.51,-1061.5,.87],[98,2.51,-1061.5,.87],[46,2.51,-1178.5,.87],[58,2.51,-1178.5,.87],[-484.5,2.51,-1278,.87],[-484.5,2.51,-1290,.87],[-333.5,2.51,-1278,.87],[-333.5,2.51,-1290,.87],[-333.5,2.51,-1319,.87],[-333.5,2.51,-1331,.87],[-333.5,2.51,-1360,.87],[-333.5,2.51,-1372,.87],[-333.5,2.51,-1401,.87],[-333.5,2.51,-1413,.87],[-494.5,2.51,-1334,.87],[-494.5,2.51,-1346,.87],[-494.5,2.51,-1384,.87],[-494.5,2.51,-1396,.87],[-416,2.51,-1431.5,.87],[-404,2.51,-1431.5,.87],[-426,2.51,-1247.5,.87],[-414,2.51,-1247.5,.87],[-628,3.5,-231,.87],[-636,3.5,-231,.87],[-569,3.5,-268,.87],[-569,3.5,-276,.87],[-472,3.5,-231,.87],[-480,3.5,-231,.87],[-539,3.5,-276,.87],[-539,3.5,-268,.87],[-262,3.5,-1068.5,.87],[-270,3.5,-1068.5,.87],[-236,3.5,-1088,.87],[-236,3.5,-1096,.87],[-172,3.5,-1068.5,.87],[-180,3.5,-1068.5,.87],[-206,3.5,-1096,.87],[-206,3.5,-1088,.87],[-240,3.5,-1235,.87],[-232,3.5,-1235,.87],[-222,3.5,-1680,.87],[-214,3.5,-1680,.87],[480,3.5,-231,.87],[472,3.5,-231,.87],[539,3.5,-268,.87],[539,3.5,-276,.87],[636,3.5,-231,.87],[628,3.5,-231,.87],[569,3.5,-276,.87],[569,3.5,-268,.87],[180,3.5,-1068.5,.87],[172,3.5,-1068.5,.87],[206,3.5,-1088,.87],[206,3.5,-1096,.87],[270,3.5,-1068.5,.87],[262,3.5,-1068.5,.87],[236,3.5,-1096,.87],[236,3.5,-1088,.87],[232,3.5,-1235,.87],[240,3.5,-1235,.87],[214,3.5,-1680,.87],[222,3.5,-1680,.87],[-4,3.5,-1163,.87],[4,3.5,-1163,.87],[-508,3.5,-1113,.87],[-516,3.5,-1113,.87],[-480,3.5,-1130,.87],[-480,3.5,-1138,.87],[-414,3.5,-1113,.87],[-422,3.5,-1113,.87],[-450,3.5,-1138,.87],[-450,3.5,-1130,.87],[-655,3.5,-1452,.87],[-663,3.5,-1452,.87],[-634,3.5,-1478,.87],[-634,3.5,-1486,.87],[-575,3.5,-1452,.87],[-583,3.5,-1452,.87],[-604,3.5,-1486,.87],[-604,3.5,-1478,.87],[-508,3.5,-1461,.87],[-516,3.5,-1461,.87],[-480,3.5,-1478,.87],[-480,3.5,-1486,.87],[-414,3.5,-1461,.87],[-422,3.5,-1461,.87],[-450,3.5,-1486,.87],[-450,3.5,-1478,.87],[-508,3.5,-1634,.87],[-516,3.5,-1634,.87],[-480,3.5,-1651,.87],[-480,3.5,-1659,.87],[-414,3.5,-1634,.87],[-422,3.5,-1634,.87],[-450,3.5,-1659,.87],[-450,3.5,-1651,.87],[-333,3.5,-1771,.87],[-341,3.5,-1771,.87],[-301,3.5,-1791,.87],[-301,3.5,-1799,.87],[-231,3.5,-1771,.87],[-239,3.5,-1771,.87],[-271,3.5,-1799,.87],[-271,3.5,-1791,.87],[-653,3.5,-1935,.87],[-661,3.5,-1935,.87],[-629,3.5,-1955,.87],[-629,3.5,-1963,.87],[-567,3.5,-1935,.87],[-575,3.5,-1935,.87],[-599,3.5,-1963,.87],[-599,3.5,-1955,.87],[65,3.5,-1935,.87],[57,3.5,-1935,.87],[97,3.5,-1955,.87],[97,3.5,-1963,.87],[167,3.5,-1935,.87],[159,3.5,-1935,.87],[127,3.5,-1963,.87],[127,3.5,-1955,.87],[-241,3.5,-2102,.87],[-249,3.5,-2102,.87],[-194,3.5,-2122,.87],[-194,3.5,-2130,.87],[-109,3.5,-2102,.87],[-117,3.5,-2102,.87],[-164,3.5,-2130,.87],[-164,3.5,-2122,.87],[-559.1429,5.6,-576,.87],[-548.8571,5.6,-576,.87],[-561.7143,5.6,-560,.87],[-546.2857,5.6,-560,.87],[-221.1429,5.6,-887,.87],[-210.8571,5.6,-887,.87],[-223.7143,5.6,-871,.87],[-208.2857,5.6,-871,.87],[-564.1429,5.6,-746,.87],[-553.8571,5.6,-746,.87],[-566.7143,5.6,-730,.87],[-551.2857,5.6,-730,.87],[-564.1429,5.6,-892,.87],[-553.8571,5.6,-892,.87],[-566.7143,5.6,-876,.87],[-551.2857,5.6,-876,.87],[-226.1429,5.6,-1166.5,.87],[-215.8571,5.6,-1166.5,.87],[-228.7143,5.6,-1150.5,.87],[-213.2857,5.6,-1150.5,.87],[548.8571,5.6,-576,.87],[559.1429,5.6,-576,.87],[546.2857,5.6,-560,.87],[561.7143,5.6,-560,.87],[210.8571,5.6,-887,.87],[221.1429,5.6,-887,.87],[208.2857,5.6,-871,.87],[223.7143,5.6,-871,.87],[553.8571,5.6,-746,.87],[564.1429,5.6,-746,.87],[551.2857,5.6,-730,.87],[566.7143,5.6,-730,.87],[553.8571,5.6,-892,.87],[564.1429,5.6,-892,.87],[551.2857,5.6,-876,.87],[566.7143,5.6,-876,.87],[215.8571,5.6,-1166.5,.87],[226.1429,5.6,-1166.5,.87],[213.2857,5.6,-1150.5,.87],[228.7143,5.6,-1150.5,.87],[-5.1429,5.6,-1111,.87],[5.1429,5.6,-1111,.87],[-7.7143,5.6,-1095,.87],[7.7143,5.6,-1095,.87],[-470.1429,5.6,-1554,.87],[-459.8571,5.6,-1554,.87],[-472.7143,5.6,-1538,.87],[-457.2857,5.6,-1538,.87],[-470.1429,5.6,-1727,.87],[-459.8571,5.6,-1727,.87],[-472.7143,5.6,-1711,.87],[-457.2857,5.6,-1711,.87],[-291.1429,5.6,-1870,.87],[-280.8571,5.6,-1870,.87],[-293.7143,5.6,-1854,.87],[-278.2857,5.6,-1854,.87],[-619.1429,5.6,-2034,.87],[-608.8571,5.6,-2034,.87],[-621.7143,5.6,-2018,.87],[-606.2857,5.6,-2018,.87],[106.8571,5.6,-2034,.87],[117.1429,5.6,-2034,.87],[104.2857,5.6,-2018,.87],[119.7143,5.6,-2018,.87],[-184.1429,5.6,-2201,.87],[-173.8571,5.6,-2201,.87],[-186.7143,5.6,-2185,.87],[-171.2857,5.6,-2185,.87],[-223.5455,3.66,-570.5,.87],[-210.4545,3.66,-570.5,.87],[210.4545,3.66,-570.5,.87],[223.5455,3.66,-570.5,.87],[-456.6667,4.61,-47,.87],[-445.3333,4.61,-47,.87],[-456.6667,4.61,-35,.87],[-445.3333,4.61,-35,.87],[-455.6667,12.36,-45.5,.87],[-446.3333,12.36,-45.5,.87],[-455.6667,12.36,-36.5,.87],[-446.3333,12.36,-36.5,.87],[-678.6667,4.61,-32,.87],[-667.3333,4.61,-32,.87],[-678.6667,4.61,-20,.87],[-667.3333,4.61,-20,.87],[-677.6667,12.36,-30.5,.87],[-668.3333,12.36,-30.5,.87],[-677.6667,12.36,-21.5,.87],[-668.3333,12.36,-21.5,.87],[-111.6667,4.61,-1026,.87],[-100.3333,4.61,-1026,.87],[-111.6667,4.61,-1014,.87],[-100.3333,4.61,-1014,.87],[-110.6667,12.36,-1024.5,.87],[-101.3333,12.36,-1024.5,.87],[-110.6667,12.36,-1015.5,.87],[-101.3333,12.36,-1015.5,.87],[-318.6667,4.61,-1293,.87],[-307.3333,4.61,-1293,.87],[-318.6667,4.61,-1281,.87],[-307.3333,4.61,-1281,.87],[-317.6667,12.36,-1291.5,.87],[-308.3333,12.36,-1291.5,.87],[-317.6667,12.36,-1282.5,.87],[-308.3333,12.36,-1282.5,.87],[-74.6667,4.61,-2244,.87],[-63.3333,4.61,-2244,.87],[-74.6667,4.61,-2232,.87],[-63.3333,4.61,-2232,.87],[-73.6667,12.36,-2242.5,.87],[-64.3333,12.36,-2242.5,.87],[-73.6667,12.36,-2233.5,.87],[-64.3333,12.36,-2233.5,.87],[-31.6667,4.61,-1726,.87],[-20.3333,4.61,-1726,.87],[-31.6667,4.61,-1714,.87],[-20.3333,4.61,-1714,.87],[-30.6667,12.36,-1724.5,.87],[-21.3333,12.36,-1724.5,.87],[-30.6667,12.36,-1715.5,.87],[-21.3333,12.36,-1715.5,.87],[-31.6667,4.61,-1881,.87],[-20.3333,4.61,-1881,.87],[-31.6667,4.61,-1869,.87],[-20.3333,4.61,-1869,.87],[-30.6667,12.36,-1879.5,.87],[-21.3333,12.36,-1879.5,.87],[-30.6667,12.36,-1870.5,.87],[-21.3333,12.36,-1870.5,.87],[-31.6667,4.61,-2056,.87],[-20.3333,4.61,-2056,.87],[-31.6667,4.61,-2044,.87],[-20.3333,4.61,-2044,.87],[-30.6667,12.36,-2054.5,.87],[-21.3333,12.36,-2054.5,.87],[-30.6667,12.36,-2045.5,.87],[-21.3333,12.36,-2045.5,.87],[445.3333,4.61,-47,.87],[456.6667,4.61,-47,.87],[445.3333,4.61,-35,.87],[456.6667,4.61,-35,.87],[446.3333,12.36,-45.5,.87],[455.6667,12.36,-45.5,.87],[446.3333,12.36,-36.5,.87],[455.6667,12.36,-36.5,.87],[667.3333,4.61,-32,.87],[678.6667,4.61,-32,.87],[667.3333,4.61,-20,.87],[678.6667,4.61,-20,.87],[668.3333,12.36,-30.5,.87],[677.6667,12.36,-30.5,.87],[668.3333,12.36,-21.5,.87],[677.6667,12.36,-21.5,.87],[100.3333,4.61,-1026,.87],[111.6667,4.61,-1026,.87],[100.3333,4.61,-1014,.87],[111.6667,4.61,-1014,.87],[101.3333,12.36,-1024.5,.87],[110.6667,12.36,-1024.5,.87],[101.3333,12.36,-1015.5,.87],[110.6667,12.36,-1015.5,.87],[307.3333,4.61,-1293,.87],[318.6667,4.61,-1293,.87],[307.3333,4.61,-1281,.87],[318.6667,4.61,-1281,.87],[308.3333,12.36,-1291.5,.87],[317.6667,12.36,-1291.5,.87],[308.3333,12.36,-1282.5,.87],[317.6667,12.36,-1282.5,.87],[63.3333,4.61,-2244,.87],[74.6667,4.61,-2244,.87],[63.3333,4.61,-2232,.87],[74.6667,4.61,-2232,.87],[64.3333,12.36,-2242.5,.87],[73.6667,12.36,-2242.5,.87],[64.3333,12.36,-2233.5,.87],[73.6667,12.36,-2233.5,.87],[20.3333,4.61,-1726,.87],[31.6667,4.61,-1726,.87],[20.3333,4.61,-1714,.87],[31.6667,4.61,-1714,.87],[21.3333,12.36,-1724.5,.87],[30.6667,12.36,-1724.5,.87],[21.3333,12.36,-1715.5,.87],[30.6667,12.36,-1715.5,.87],[20.3333,4.61,-1881,.87],[31.6667,4.61,-1881,.87],[20.3333,4.61,-1869,.87],[31.6667,4.61,-1869,.87],[21.3333,12.36,-1879.5,.87],[30.6667,12.36,-1879.5,.87],[21.3333,12.36,-1870.5,.87],[30.6667,12.36,-1870.5,.87],[20.3333,4.61,-2056,.87],[31.6667,4.61,-2056,.87],[20.3333,4.61,-2044,.87],[31.6667,4.61,-2044,.87],[21.3333,12.36,-2054.5,.87],[30.6667,12.36,-2054.5,.87],[21.3333,12.36,-2045.5,.87],[30.6667,12.36,-2045.5,.87],[302.3333,4.61,-1584,.87],[313.6667,4.61,-1584,.87],[302.3333,4.61,-1572,.87],[313.6667,4.61,-1572,.87],[303.3333,12.36,-1582.5,.87],[312.6667,12.36,-1582.5,.87],[303.3333,12.36,-1573.5,.87],[312.6667,12.36,-1573.5,.87],[-265.6667,4.61,-1835,.87],[-254.3333,4.61,-1835,.87],[-265.6667,4.61,-1823,.87],[-254.3333,4.61,-1823,.87],[-264.6667,12.36,-1833.5,.87],[-255.3333,12.36,-1833.5,.87],[-264.6667,12.36,-1824.5,.87],[-255.3333,12.36,-1824.5,.87],[-593.6667,4.61,-1999,.87],[-582.3333,4.61,-1999,.87],[-593.6667,4.61,-1987,.87],[-582.3333,4.61,-1987,.87],[-592.6667,12.36,-1997.5,.87],[-583.3333,12.36,-1997.5,.87],[-592.6667,12.36,-1988.5,.87],[-583.3333,12.36,-1988.5,.87],[132.3333,4.61,-1999,.87],[143.6667,4.61,-1999,.87],[132.3333,4.61,-1987,.87],[143.6667,4.61,-1987,.87],[133.3333,12.36,-1997.5,.87],[142.6667,12.36,-1997.5,.87],[133.3333,12.36,-1988.5,.87],[142.6667,12.36,-1988.5,.87],[-256.5,3.33,-834.8,.87],[-256.5,3.33,-843.2,.87],[-175.5,3.33,-843.2,.87],[-175.5,3.33,-834.8,.87],[-389,3.33,-691.8,.87],[-389,3.33,-700.2,.87],[-323,3.33,-700.2,.87],[-323,3.33,-691.8,.87],[-637.5,3.33,-691.8,.87],[-637.5,3.33,-700.2,.87],[-480.5,3.33,-700.2,.87],[-480.5,3.33,-691.8,.87],[-599.5,3.33,-696.8,.87],[-599.5,3.33,-705.2,.87],[-509.5,3.33,-696.8,.87],[-509.5,3.33,-705.2,.87],[-599.5,3.33,-842.8,.87],[-599.5,3.33,-851.2,.87],[-509.5,3.33,-842.8,.87],[-509.5,3.33,-851.2,.87],[-29.5,3.33,-2234.8,.87],[-29.5,3.33,-2243.2,.87],[175.5,3.33,-834.8,.87],[175.5,3.33,-843.2,.87],[256.5,3.33,-843.2,.87],[256.5,3.33,-834.8,.87],[323,3.33,-691.8,.87],[323,3.33,-700.2,.87],[389,3.33,-700.2,.87],[389,3.33,-691.8,.87],[480.5,3.33,-691.8,.87],[480.5,3.33,-700.2,.87],[637.5,3.33,-700.2,.87],[637.5,3.33,-691.8,.87],[518.5,3.33,-696.8,.87],[518.5,3.33,-705.2,.87],[608.5,3.33,-696.8,.87],[608.5,3.33,-705.2,.87],[518.5,3.33,-842.8,.87],[518.5,3.33,-851.2,.87],[608.5,3.33,-842.8,.87],[608.5,3.33,-851.2,.87],[29.5,3.33,-2243.2,.87],[29.5,3.33,-2234.8,.87],[-82.5,3.33,-684.8,.87],[-82.5,3.33,-693.2,.87],[82.5,3.33,-693.2,.87],[82.5,3.33,-684.8,.87],[-657.5,3.33,-1164.8,.87],[-657.5,3.33,-1173.2,.87],[-657.5,3.33,-1124.8,.87],[-657.5,3.33,-1133.2,.87],[-580.5,3.33,-1173.2,.87],[-580.5,3.33,-1164.8,.87],[-580.5,3.33,-1133.2,.87],[-580.5,3.33,-1124.8,.87],[-166.5,3.33,-1825.8,.87],[-166.5,3.33,-1834.2,.87],[-166.5,3.33,-1785.8,.87],[-166.5,3.33,-1794.2,.87],[-67.5,3.33,-1834.2,.87],[-67.5,3.33,-1825.8,.87],[-67.5,3.33,-1794.2,.87],[-67.5,3.33,-1785.8,.87],[-515.5,3.33,-1989.8,.87],[-515.5,3.33,-1998.2,.87],[-515.5,3.33,-1949.8,.87],[-515.5,3.33,-1958.2,.87],[-416.5,3.33,-1998.2,.87],[-416.5,3.33,-1989.8,.87],[-416.5,3.33,-1958.2,.87],[-416.5,3.33,-1949.8,.87],[237.5,3.33,-1989.8,.87],[237.5,3.33,-1998.2,.87],[237.5,3.33,-1949.8,.87],[237.5,3.33,-1958.2,.87],[336.5,3.33,-1998.2,.87],[336.5,3.33,-1989.8,.87],[336.5,3.33,-1958.2,.87],[336.5,3.33,-1949.8,.87],[73.5,3.33,-2156.8,.87],[73.5,3.33,-2165.2,.87],[73.5,3.33,-2116.8,.87],[73.5,3.33,-2125.2,.87],[202.5,3.33,-2165.2,.87],[202.5,3.33,-2156.8,.87],[202.5,3.33,-2125.2,.87],[202.5,3.33,-2116.8,.87],[1.6835,1.69,-1319.1358,.53],[14.3165,1.69,-1312.8642,.53],[3.7986,2.48,-1315.8534,.62],[10.4232,2.48,-1312.5647,.62],[5.5768,2.48,-1319.4353,.62],[12.2014,2.48,-1316.1466,.62],[-13.9386,1.69,-1332.5678,.53],[-22.0614,1.69,-1325.4322,.53],[-16.8623,2.48,-1332.0754,.62],[-21.1963,2.48,-1328.268,.62],[-14.8037,2.48,-1329.732,.62],[-19.1377,2.48,-1325.9246,.62],[34.2541,1.69,-1345.9748,.53],[41.7459,1.69,-1334.0252,.53],[34.3416,2.48,-1342.071,.62],[38.2702,2.48,-1335.8047,.62],[37.7298,2.48,-1344.1953,.62],[41.6584,2.48,-1337.929,.62],[-1.4675,1.69,-1364.3364,.53],[13.4675,1.69,-1367.6636,.53],[2.5713,2.48,-1363.0237,.62],[10.3679,2.48,-1364.7607,.62],[1.6321,2.48,-1367.2393,.62],[9.4287,2.48,-1368.9763,.62],[-15.1408,1.69,-1394.3077,.53],[-8.8592,1.69,-1385.6923,.53],[-14.9216,2.48,-1391.3938,.62],[-11.5665,2.48,-1386.7921,.62],[-12.4335,2.48,-1393.2079,.62],[-9.0784,2.48,-1388.6062,.62],[71.0763,1.69,-1390.1263,.53],[58.9237,1.69,-1379.8737,.53],[66.7216,2.48,-1389.3824,.62],[60.3903,2.48,-1384.041,.62],[69.6097,2.48,-1385.959,.62],[63.2784,2.48,-1380.6176,.62],[102.8252,1.69,-1410.5892,.53],[91.1748,1.69,-1409.4108,.53],[99.9215,2.48,-1411.9836,.62],[93.7404,2.48,-1411.3585,.62],[100.2596,2.48,-1408.6415,.62],[94.0785,2.48,-1408.0164,.62],[52.5525,1.69,-1430.4412,.53],[55.4475,1.69,-1419.5588,.53],[51.6648,2.48,-1427.4783,.62],[53.2049,2.48,-1421.6889,.62],[54.7951,2.48,-1428.3111,.62],[56.3352,2.48,-1422.5217,.62],[105.7152,1.69,-1453.1988,.53],[118.2848,1.69,-1446.8012,.53],[107.7973,2.48,-1449.8954,.62],[114.3887,2.48,-1446.5406,.62],[109.6113,2.48,-1453.4594,.62],[116.2027,2.48,-1450.1046,.62],[77.3808,1.69,-1475.2259,.53],[66.6192,1.69,-1464.7741,.53],[73.3353,2.48,-1474.2514,.62],[67.7114,2.48,-1468.7894,.62],[76.2886,2.48,-1471.2106,.62],[70.6647,2.48,-1465.7486,.62],[134.7537,1.69,-1498.5824,.53],[143.2463,1.69,-1491.4176,.53],[135.7073,2.48,-1495.685,.62],[140.2297,2.48,-1491.8697,.62],[137.7703,2.48,-1498.1303,.62],[142.2927,2.48,-1494.315,.62],[76.0728,1.69,-1513.8269,.53],[87.9272,1.69,-1514.1731,.53],[78.9077,2.48,-1512.2094,.62],[85.1916,2.48,-1512.3929,.62],[78.8084,2.48,-1515.6071,.62],[85.0923,2.48,-1515.7906,.62],[-72.795,1.69,-1296.8864,.53],[-59.205,1.69,-1293.1136,.53],[-70.0981,2.48,-1294.0626,.62],[-62.9716,2.48,-1292.0842,.62],[-69.0284,2.48,-1297.9158,.62],[-61.9019,2.48,-1295.9374,.62],[-94.1455,1.69,-1317.8964,.53],[-101.8545,1.69,-1310.1036,.53],[-97.0684,2.48,-1317.1878,.62],[-101.1775,2.48,-1313.034,.62],[-94.8225,2.48,-1314.966,.62],[-98.9316,2.48,-1310.8122,.62],[-73.5005,1.69,-1350.081,.53],[-58.4995,1.69,-1349.919,.53],[-69.9425,2.48,-1347.923,.62],[-62.1032,2.48,-1347.8383,.62],[-69.8968,2.48,-1352.1617,.62],[-62.0575,2.48,-1352.077,.62],[-112.5413,1.69,-1380.1533,.53],[-103.4587,1.69,-1371.8467,.53],[-111.5889,2.48,-1376.8978,.62],[-106.7861,2.48,-1372.5054,.62],[-109.2139,2.48,-1379.4946,.62],[-104.4111,2.48,-1375.1022,.62],[-78.6402,1.69,-1395.7051,.53],[-89.3598,1.69,-1394.2949,.53],[-81.3436,2.48,-1396.9225,.62],[-87.0632,2.48,-1396.1701,.62],[-80.9368,2.48,-1393.8299,.62],[-86.6564,2.48,-1393.0775,.62],[-150.1557,1.69,-1403.4636,.53],[-135.8443,1.69,-1396.5364,.53],[-147.7037,2.48,-1399.7888,.62],[-140.2477,2.48,-1396.1798,.62],[-145.7523,2.48,-1403.8202,.62],[-138.2963,2.48,-1400.2112,.62],[-147.4877,1.69,-1463.4711,.53],[-158.5123,1.69,-1460.5289,.53],[-150.4929,2.48,-1464.366,.62],[-156.3526,2.48,-1462.8023,.62],[-149.6474,2.48,-1461.1977,.62],[-155.5071,2.48,-1459.634,.62],[-196.8135,1.69,-1442.8184,.53],[-183.1865,1.69,-1439.1816,.53],[-194.0885,2.48,-1440.0216,.62],[-186.9426,2.48,-1438.1146,.62],[-193.0574,2.48,-1443.8854,.62],[-185.9115,2.48,-1441.9784,.62],[-167.4181,1.69,-1502.6245,.53],[-162.5819,1.69,-1489.3755,.53],[-168.1463,2.48,-1498.7882,.62],[-165.6102,2.48,-1491.8406,.62],[-164.3898,2.48,-1500.1594,.62],[-161.8537,2.48,-1493.2118,.62],[-123.5497,1.69,-1537.6851,.53],[-114.4503,1.69,-1530.3149,.53],[-122.471,2.48,-1534.65,.62],[-117.6433,2.48,-1530.7397,.62],[-120.3567,2.48,-1537.2603,.62],[-115.529,2.48,-1533.35,.62],[-76.476,1.69,-1579.3836,.53],[-87.524,1.69,-1570.6164,.53],[-80.3462,2.48,-1578.865,.62],[-86.1397,2.48,-1574.2675,.62],[-77.8603,2.48,-1575.7325,.62],[-83.6538,2.48,-1571.135,.62],[-31.4549,1.69,-1585.8294,.53],[-16.5451,1.69,-1584.1706,.53],[-28.1302,2.48,-1583.3269,.62],[-20.3385,2.48,-1582.4601,.62],[-27.6615,2.48,-1587.5399,.62],[-19.8698,2.48,-1586.6731,.62],[25.2731,1.69,-1569.4891,.53],[18.7269,1.69,-1560.5109,.53],[22.4504,2.48,-1568.3329,.62],[18.9646,2.48,-1563.5519,.62],[25.0354,2.48,-1566.4481,.62],[21.5496,2.48,-1561.6671,.62],[100.5924,1.69,-1571.4302,.53],[107.4076,1.69,-1556.5698,.53],[100.1371,2.48,-1566.907,.62],[103.6827,2.48,-1559.1759,.62],[104.3173,2.48,-1568.8241,.62],[107.8629,2.48,-1561.093,.62],[-1.8631,1.69,-1269.4261,.53],[-12.1369,1.69,-1266.5739,.53],[-4.6682,2.48,-1270.2452,.62],[-10.1555,2.48,-1268.7218,.62],[-3.8445,2.48,-1267.2782,.62],[-9.3318,2.48,-1265.7548,.62],[56.6557,1.69,-1291.601,.53],[67.3443,1.69,-1282.399,.53],[57.8929,2.48,-1287.8974,.62],[63.498,2.48,-1283.072,.62],[60.502,2.48,-1290.928,.62],[66.1071,2.48,-1286.1026,.62],[125.0553,1.69,-1339.854,.53],[126.9447,1.69,-1328.146,.53],[123.8213,2.48,-1336.8324,.62],[124.8229,2.48,-1330.6261,.62],[127.1771,2.48,-1337.3739,.62],[128.1787,2.48,-1331.1676,.62],[149.4841,1.69,-1388.0865,.53],[164.5159,1.69,-1383.9135,.53],[152.4921,2.48,-1384.9688,.62],[160.3312,2.48,-1382.7926,.62],[153.6688,2.48,-1389.2074,.62],[161.5079,2.48,-1387.0312,.62],[-150.3441,1.69,-1343.3916,.53],[-139.6559,1.69,-1338.6084,.53],[-148.5214,2.48,-1340.7358,.62],[-142.8508,2.48,-1338.198,.62],[-147.1492,2.48,-1343.802,.62],[-141.4786,2.48,-1341.2642,.62],[94.0524,1.69,-1319.4617,.53],[87.9476,1.69,-1310.5383,.53],[91.3415,2.48,-1318.2613,.62],[88.0841,2.48,-1313.5,.62],[93.9159,2.48,-1316.5,.62],[90.6585,2.48,-1311.7387,.62],[-12,12.03,-591,-1],[-24,12.03,-591,-1],[-17,7.53,-583,-1],[-37,7.53,-576,-1],[-21,3.03,-501,-1],[-21,3.03,-511,-1],[-21,3.03,-521,-1],[-21,3.03,-531,-1],[-21,3.03,-541,-1],[-21,3.03,-551,-1],[-21,3.03,-561,-1],[-16,3.03,-28,-1],[-16,3.03,-56,-1],[-16,3.03,-84,-1],[-16,3.03,-112,-1],[-16,3.03,-140,-1],[-16,3.03,-168,-1],[-16,3.03,-196,-1],[-16,3.03,-224,-1],[-16,3.03,-252,-1],[-16,3.03,-280,-1],[-16,3.03,-308,-1],[-16,3.03,-336,-1],[-16,3.03,-364,-1],[-16,3.03,-392,-1],[-16,3.03,-420,-1],[-16,3.03,-448,-1],[-22,3.03,-845,-1],[-22,3.03,-855,-1],[-22,3.03,-865,-1],[-22,3.03,-875,-1],[-22,3.03,-885,-1],[12,12.03,-591,-1],[24,12.03,-591,-1],[17,7.53,-583,-1],[37,7.53,-576,-1],[21,3.03,-501,-1],[21,3.03,-511,-1],[21,3.03,-521,-1],[21,3.03,-531,-1],[21,3.03,-541,-1],[21,3.03,-551,-1],[21,3.03,-561,-1],[16,3.03,-28,-1],[16,3.03,-56,-1],[16,3.03,-84,-1],[16,3.03,-112,-1],[16,3.03,-140,-1],[16,3.03,-168,-1],[16,3.03,-196,-1],[16,3.03,-224,-1],[16,3.03,-252,-1],[16,3.03,-280,-1],[16,3.03,-308,-1],[16,3.03,-336,-1],[16,3.03,-364,-1],[16,3.03,-392,-1],[16,3.03,-420,-1],[16,3.03,-448,-1],[22,3.03,-845,-1],[22,3.03,-855,-1],[22,3.03,-865,-1],[22,3.03,-875,-1],[22,3.03,-885,-1],[-76.54,4.27,-1461.11,1.12],[-73,4.27,-1461.11,1.12],[-69.46,4.27,-1461.11,1.12],[-76.54,4.27,-1452.89,1.12],[-73,4.27,-1452.89,1.12],[-69.46,4.27,-1452.89,1.12],[-54,3.6,-1466,-2],[-54,3.6,-1472,-2],[-54,3.6,-1478,-2],[-54,3.6,-1484,-2],[-.54,4.27,-1461.11,1.12],[3,4.27,-1461.11,1.12],[6.54,4.27,-1461.11,1.12],[-.54,4.27,-1452.89,1.12],[3,4.27,-1452.89,1.12],[6.54,4.27,-1452.89,1.12],[-16,3.6,-1466,-2],[-16,3.6,-1472,-2],[-16,3.6,-1478,-2],[-16,3.6,-1484,-2],[-40.22,2.53,-1420,-1],[-40.22,2.53,-1425.37,-1],[-40.22,2.53,-1430.74,-1],[-40.22,2.53,-1436.11,-1],[-40.22,2.53,-1441.48,-1],[-40.22,2.53,-1446.85,-1],[-40.22,2.53,-1452.22,-1],[-29.78,2.53,-1420,-1],[-29.78,2.53,-1425.37,-1],[-29.78,2.53,-1430.74,-1],[-29.78,2.53,-1436.11,-1],[-29.78,2.53,-1441.48,-1],[-29.78,2.53,-1446.85,-1],[-29.78,2.53,-1452.22,-1]];function _d(i){let e=((i%1440+1440)%1440/60-6)*Math.PI/12,n=Math.sin(e),r=new I(Math.cos(e),n*.87,n*.52).normalize(),s=r.clone().negate(),a=be.smoothstep(n,-.12,.28),o=Math.exp(-((n-.055)**2)/.029),l=1-be.smoothstep(n,-.11,.115),c=n>=0?r:s;return{sun:r,moon:s,day:a,twilight:o,lamps:l,elevation:n,key:c}}function vd(){let i={starDir:{value:new I},day:{value:1},dusk:{value:0}},t=new ue(new Ds(3800,48,32),new cn({uniforms:i,side:ke,depthWrite:!1,depthTest:!1,vertexShader:`
  varying vec3 skyRay;
  void main(){
   skyRay=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`
  varying vec3 skyRay;
  uniform vec3 starDir;
  uniform float day,dusk;
  float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
  }
  void main(){
   vec3 ray=normalize(skyRay);
   float h=max(ray.y,0.);
   float a=clamp(dot(ray,starDir),-1.,1.);
   float r=1.-a;
   float m=1.+a;
   float glow=exp(-r*3.);
   vec3 horizon=mix(vec3(.042,.077,.148),vec3(.83,.88,.92),day);
   horizon=mix(horizon,vec3(1.,.345,.116),dusk*(.23+.72*glow));
   vec3 zenith=mix(vec3(.004,.012,.046),vec3(.118,.295,.58),day);
   vec3 c=mix(zenith,horizon,exp(-3.65*h));
   c+=vec3(1.,.83,.56)*(.23*pow(max(a,0.),10.)+.65*exp(-r*170.)+8.*(1.-smoothstep(.000056,.000088,r)));
   float moon=1.-smoothstep(.000088,.000127,m);
   c+=vec3(.73,.84,1.)*(moon*3.4+.22*exp(-m*390.)+.05*exp(-m*28.))*(1.-day);
   vec2 st=vec2(atan(ray.z,ray.x),asin(clamp(ray.y,-1.,1.)))*112.;
   float seed=hash(floor(st));
   float spark=1.-smoothstep(.016,.14,length(fract(st)-.5));
   c+=spark*step(.977,seed)*(.23+.35*hash(floor(st)+17.5))*(1.-day)*smoothstep(.04,.3,h);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));return t.frustumCulled=!1,t.renderOrder=-1e4,{mesh:t,set(e){i.day.value=e.day,i.dusk.value=e.twilight,i.starDir.value.copy(e.sun)}}}function m5(){let i=yd.slice();function t(e,n,r,s,a,o){for(let l=0;l<a;l++)i.push([e+s*((l+.5)/a-.5),n-o,r,o])}t(0,15.46,-595.89,58.21,11,1.36);for(let e of[-1,1]){t(e*84,14.58,-603.8,20.98,5,1.05),t(e*55.55,12.16,-608,31,8,.84);for(let n=0;n<8;n++)i.push([e*86,11.32,-599.4+n*4.85,.84])}t(0,10.65,-895,65,11,1.6),t(0,9.65,-993,49,9,1.6),t(0,17.92,11.04,59.25,11,1.45),t(-410,6.14,-1302.2,63.32,14,.9),t(-410,8.17,-1309.65,47.7,9,1.3);for(let e of[-1,1])t(e*99,3.54,-1196,184.32,40,.87);for(let e of[-1,1])for(let n of[-1,1])for(let r=0;r<=4;r++){let s=r/4;i.push([e*30.4+n*2.8,10.79-4.5*s,-588.6+7.9*s,-1])}for(let e of[-1,1])for(let n of[-1,1]){for(let r=0;r<4;r++)i.push([88*e+n*3.86,1.66+(r*6+1)*4.47/93.5,-510-r*6,-2]);for(let r=0;r<5;r++)i.push([e*(83-r*6.8),1.66+(21+r*6.8)*4.47/93.5,-533+n*3.86,-2])}return i}function g5(){let i=new Ne,t=m5(),e=new Rt,n=new Ce({color:8928024}),r=new Ce({color:new pt(3.8,1.6,.38)});function s(v,y,E,T,R,L=t){let w=new gn(new Ls(v,y,1,8),R,L.length);L.forEach(([M,P,F,B],G)=>{let X=E||(B<0?.14:B-.35);w.setMatrixAt(G,e.makeScale(1,X,1).setPosition(M,P+(E?T:B<0?-.41:.35+X/2),F))}),i.add(w)}let a=v=>Math.abs(v[2])<16&&v[1]<9;s(.24,.24,.58,0,r,t.filter(v=>!a(v))),s(.24,.24,.58,0,new Ce({color:new pt(3.9,1.81,.41)}),t.filter(a)),s(.125,.286,.11,.345,n),s(.27,.15,.105,-.342,n),s(.018,.018,0,0,n),s(.037,.024,.195,-.475,n);let o=new Uint8Array(4096*4);for(let v=0;v<64;v++)for(let y=0;y<64;y++){let E=((y-31.5)**2+(v-31.5)**2)/1024;o.set([255,154,53,Math.round(135*Math.exp(-6*E))],(v*64+y)*4)}let l=new ei(o,64,64);l.magFilter=Ae,l.needsUpdate=!0;let c=new ve().setFromPoints(t.map(v=>new I(...v))),u=new Yi(c,new Ei({map:l,size:4.7,transparent:!0,blending:Vr,depthWrite:!1}));i.add(u);let h=t.filter(([v,y,E])=>E<-1210&&y<3&&v>-220&&v<220&&E>-1620),f=new gn(new ni(1,1).rotateX(-Math.PI/2),new Ce({map:l,transparent:!0,blending:Vr,depthWrite:!1}),h.length*9);h.forEach(([v,y,E],T)=>{for(let R=0;R<9;R++){let L=T*9+R,w=1.6+.6*Math.sin(13*L);f.setMatrixAt(L,e.makeScale(w,1,.21+.16*Math.cos(L)).setPosition(v+.32*Math.cos(L*2.7),.074,E+(R-4)*.36))}}),i.add(f);let d=t.map(([v,y,E])=>new I(v,y-.25,E)),g=Array.from({length:4},()=>new Ki(16754259,0,10.5,2));i.add(...g);let x=new I(1/0,0,0),m=0;function p(v){f.visible=v>.001,f.material.opacity=.86*v,m=v,u.material.opacity=v,u.visible=v>.001;for(let y of g)y.visible=u.visible;r.color.setRGB(.59+v*3.21,.31+1.29*v,.11+.27*v),x.x=1/0}function S(v){if(!(!u.visible||!i.visible||v.distanceToSquared(x)<.04)){x.copy(v);for(let y of d)y.dist=y.distanceToSquared(v);d.sort((y,E)=>y.dist-E.dist),g.forEach((y,E)=>{let T=d[E];y.position.copy(T),y.intensity=m*(T.y<11&&Math.abs(T.z+585)<6?6:15)*(1-be.smoothstep(T.dist,400,1600))*Math.min(1,(d[4].dist-T.dist)/20)})}}return{root:i,update:S,set:p}}var x5=`
varying vec3 palacePoint;
uniform float lanternPower;
float eaveGlow(vec3 rel,float stepX,float halfCount){
 rel.x-=clamp(floor(rel.x/stepX+.5),-halfCount,halfCount)*stepX;
 float t=max(0.,1.-dot(rel,rel)*.016);
 return t*t;
}
`;function bd(i,t,e,n,r){let s=vd(),a=g5(),o=new Set,l={value:0},c=new I,u=new pt(16756075);i.add(s.mesh,a.root),i.background=null;let h=3;function f(g){if(g.userData.surface==="silk"){o.add(g),g.customProgramCacheKey=()=>"silk-light",g.onBeforeCompile=p=>{p.vertexShader=`varying vec3 silkWorld;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 
#ifdef USE_INSTANCING
 silkWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
 silkWorld=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
`),p.fragmentShader=`varying vec3 silkWorld;
`+p.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float ripple=.5+.5*cos(silkWorld.x*1.17+silkWorld.z*.93);
      float shade=.69+.23*ripple+.08*cos(silkWorld.y*1.36);
      totalEmissiveRadiance*=vec3(shade,shade*shade,shade*shade);
    `)};return}let x=g.onBeforeCompile,m=g.customProgramCacheKey();g.customProgramCacheKey=()=>m+"-eavelight",g.onBeforeCompile=function(p,S){x.call(this,p,S),p.uniforms.lanternPower=l,p.vertexShader=`varying vec3 palacePoint;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 
#ifdef USE_INSTANCING
 palacePoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
 palacePoint=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
`),p.fragmentShader=p.fragmentShader.replace("void main() {",x5+`
void main() {`).replace("#include <opaque_fragment>",`
   bool portalGlow=abs(palacePoint.x)<26. && abs(palacePoint.z)<18. && palacePoint.y<9.;
   if(lanternPower>.001||portalGlow){
    vec3 loc=palacePoint;
    float f=0.;
    if(abs(loc.z+596.)<12. && abs(loc.x)<38.){
      f=eaveGlow(loc-vec3(0.,14.1,-595.89),5.292,5.)+.72*eaveGlow(loc-vec3(0.,20.68,-601.72),10.584,2.);
    }else if(abs(abs(loc.x)-84.)<17.){
      loc.x=abs(loc.x)-84.;
      f=eaveGlow(loc-vec3(0.,18.3,-549.),5.2,1.)+eaveGlow(loc-vec3(0.,13.53,-603.8),4.196,2.);
    }else if(loc.x< -370.){
      f=eaveGlow(loc-vec3(-410.,6.87,-1309.65),5.3,4.)+eaveGlow(loc-vec3(-407.74,5.24,-1302.2),4.52,6.);
    }else if(abs(loc.x)<45.){
      f=eaveGlow(loc-vec3(0.,9.05,-895.),5.91,5.)+eaveGlow(loc-vec3(0.,8.05,-993.),5.44,4.)+eaveGlow(loc-vec3(0.,16.47,11.04),5.39,5.);
    }
    vec3 w=vec3(abs(palacePoint.x),palacePoint.yz);
    if(abs(w.x-30.4)<8. && abs(w.z+585.)<11.){
      float i=clamp(floor((w.z+588.6)/1.975+.5),0.,4.);
      vec3 d=vec3(abs(w.x-30.4)-2.8,w.y-10.79+i*1.125,w.z+588.6-i*1.975);
      f+=.68*exp(-dot(d,d)*.095);
    }
    if(abs(w.z+608.)<9.)f+=.62*eaveGlow(w-vec3(57.4875,11.32,-608.),3.875,4.);
    if(abs(w.x-86.)<9.)f+=.6*eaveGlow(w.zyx-vec3(-580.,11.32,86.),4.85,4.);
    if(abs(w.z+1196.)<9.)f+=.47*eaveGlow(w-vec3(101.304,2.67,-1196.),4.608,20.);
    if(abs(w.z+604.)<13. && w.x<15.){
      vec3 aisle=w-vec3(5.3,12.9,-604.);
      f+=.51*exp(-dot(aisle,aisle)*.029);
    }
    if(w.x<29. && w.z> -571. && w.z< -15.){
     bool south=w.z> -480.;
     float stepZ=south?28.:10.;
     float index=clamp(floor((w.z+(south?28.:501.))/stepZ+.5),south?-15.:-6.,0.);
     vec3 path=w-vec3(south?16.:21.,3.03,-(south?28.:501.)+index*stepZ);
     f+=1.28*exp(-dot(path,path)*.066);
    }
    if(abs(w.x-84.)<12. && abs(w.z+554.)<10.){
     vec3 upper=w-vec3(84.,18.3,-554.);
     f+=1.58*exp(-dot(upper,upper)*.054);
     vec3 lower=w-vec3(84.,17.,-549.);
     f+=.68*exp(-dot(lower,lower)*.047);
    }
    if(w.x<26.&&abs(w.z)<18.){
     float gate=min(20.,floor(w.x/10.+.5)*10.);
     vec3 nearLamp=vec3(abs(w.x-gate)-2.7,w.y-6.96,w.z-(w.z>9.?15.45:w.z> -3.85?3.:-10.7));
     f+=1.3*exp(-dot(nearLamp,nearLamp)*.047);
    }
    outgoingLight+=(portalGlow?max(.85,lanternPower):lanternPower)*diffuseColor.rgb*vec3(.61,.241,.064)*f;
   }
   #include <opaque_fragment>`)}}function d(g){let x=_d(g),{day:m,lamps:p,twilight:S}=x;s.set(x),c.copy(x.key),l.value=p,i.environment=e,i.environmentIntensity=.046+.55*m,i.environmentRotation.y=(g-855)*Math.PI/720,i.fog.color.setHex(2372688).lerp(new pt(15330282),m).lerp(u,S*.31),t.toneMappingExposure=1.28-.22*m,n.color.setHex(9614847).lerp(new pt(15857407),m),n.groundColor.setHex(10979456).lerp(new pt(16770764),m),n.intensity=.34+.62*m,r.color.setHex(11717631).lerp(new pt(16773081),m).lerp(u,S*.82),r.intensity=(.6+1.34*m)*be.smoothstep(Math.abs(x.elevation),0,.28);for(let v of o)v.emissive.setHex(p?16755797:0),v.emissiveIntensity=1.15*p;a.set(p),a.root.visible=h>=2}return{set:d,register:f,direction:c,update(g){s.mesh.position.copy(g),a.update(g)},stage(g){h=g,a.root.visible=h>=2}}}var ur=!!window.city?.mobile&&kf(window);ur&&(window.sceneFiles=window.city.mobile.files,window.city={...window.city.mobile,preview:window.city.preview,phone:!0});var y5=Vf(),Sd;function Td(i,t){let e=document.createElement("div");e.style.cssText="position:fixed;inset:40% 10% auto;z-index:20;background:#142724;color:#fff4db;text-align:center;padding:20px;border-radius:8px",e.textContent=document.documentElement.lang==="en"?t:i,document.body.append(e)}function _5(){try{return new Jo({antialias:!0,logarithmicDepthBuffer:!0})}catch(i){throw Td("\u65E0\u6CD5\u542F\u52A8 WebGL 2\u3002\u8BF7\u5F00\u542F\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u6362\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002","WebGL 2 unavailable. Enable graphics acceleration or try a WebGL 2 browser."),i}}var Ed=I,un=new Ts,Vt=new Me(49,1,.45,7200),ge=_5(),Di=document.querySelector("#status"),ol=document.querySelector("#tour");document.body.append(ge.domElement);window.city&&ge.domElement.addEventListener("webglcontextlost",()=>{let i=new URL(location.href);i.searchParams.set("lite","1"),Td("\u56FE\u5F62\u6E32\u67D3\u4E2D\u65AD\uFF0C\u70B9\u51FB\u4EE5\u8F7B\u91CF\u6A21\u5F0F\u91CD\u65B0\u6253\u5F00\u3002","Graphics interrupted. Click to reopen the lightweight preview.");let t=document.body.lastElementChild;t.style.cursor="pointer",t.onclick=()=>location.assign(i)});function Sh(){return Math.min(devicePixelRatio,1.7,ur?Math.sqrt(15e5/Math.max(1,innerWidth*innerHeight)):1/0)}ge.setPixelRatio(Sh());ge.toneMapping=oo;ge.toneMappingExposure=1.06;ge.shadowMap.enabled=!0;ge.shadowMap.type=Gs;ge.shadowMap.autoUpdate=!1;var de=new el(Vt,ge.domElement);de.maxPolarAngle=Math.PI*.65;de.maxDistance=3e3;var Ad=Zf(ur?512:1024);un.background=un.environment=Ad;un.environmentIntensity=.6;un.backgroundIntensity=1.04;un.fog=new Ss(15330282,.00118);var Rd=new Os(15857407,16770764,.96);un.add(Rd);var $e=new $i(16773081,1.94);$e.castShadow=!0;var wd=Math.min(ur?2048:4096,ge.capabilities?.maxTextureSize??4096);$e.shadow.mapSize.set(wd,wd);$e.shadow.radius=1.65;$e.shadow.bias=-45e-6;un.add($e,$e.target);var es=bd(un,ge,Ad,Rd,$e),Cd=document.querySelector("#night"),Id=175,di=qf(i=>{es.set(i),cr($e.target.position,Id),je=!0});es.set(855);var ia=[["\u542B\u5143\u6BBF",34,51,-401,0,11,-584],["\u4E39\u5880",11,13,-579,0,17,-603],["\u6728\u67B6",42,52,-560,0,23,-610],["\u9E31\u5C3E",25,36,-604,21.6,35.8,-610],["\u98DE\u5ECA",107,23,-585,83,13,-601],["\u4E39\u51E4\u95E8",3,5.5,47,0,6.1,8],["\u5BA3\u653F\u6BBF",39,17,-818,0,9,-910],["\u7D2B\u5BB8\u6BBF",26,13,-959,0,8,-1005],["\u9E9F\u5FB7\u6BBF",-295,74,-1204,-410,12,-1350],["\u592A\u6DB2\u6C60",175,108,-1160,-35,0,-1475],["\u9F99\u5C3E\u9053",76,73,-494,58,2,-548],["\u4E1C\u4EAD",-346,17,-1310,-367,10,-1358],["\u67F1\u5934",5.7,23.5,-592,2.646,24,-598.5],["\u8F6C\u89D2",36,24,-594,30.7,24,-598.8],["\u5357\u7ACB\u9762",2,12.5,-570,0,14.8,-601],["\u4E09\u51FA\u9619",116,24,-516,91,13.8,-554],["\u9AD8\u7A97",12,20.55,-576,2,20.75,-600],["\u6BBF\u5317\u53CC\u95E8",0,20,-680,0,16,-620],["\u5C4F\u540E\u5ECA",20.5,12.16,-616.8,-19,12.25,-616.8],["\u4E1C\u897F\u671D\u5802",305,98,-416,212,5,-540],["\u5B98\u7F72",302,100,-740,205,6,-836],["\u6C60\u5357\u5ECA\u9662",145,96,-1039,0,5,-1120],["\u5317\u82D1",124,137,-1656,-98,7,-1850],["\u7384\u6B66\u95E8",66,47,-2145,0,8,-2256],["\u5168\u5BAB",50,2270,380,-80,0,-1100]],lr,aa=document.querySelector("#stage");function cl(i){es.stage(i),aa.value=String(i),lr&&(lr.traverse(t=>{t.isMesh&&(t.visible=jo(t)<=i)}),ge.shadowMap.needsUpdate=!0,je=!0)}aa.onchange=()=>cl(+aa.value);var je=!0,Je=!1,oa=!1,ra=0,Xe=new Set;function cr(i,t){Id=t,$e.shadow.normalBias=Math.min(.12,.014+t*24e-5),$e.target.position.copy(i),$e.position.copy(i).add(es.direction.clone().multiplyScalar(t*2.15)),Object.assign($e.shadow.camera,{left:-t,right:t,top:t,bottom:-t,far:5*t}),$e.shadow.camera.updateProjectionMatrix(),ge.shadowMap.needsUpdate=!0}function ns(){oa=!1,ol.textContent="\u25B7 \u5DE1\u6E38"}var Th=document.querySelector("#walk"),mi=document.querySelector("#origin"),pi=new Ed,Pd=1.64,ll=ge.domElement,hl,sl,Oe=!1,is=0,Wn=null,sa=0,ul=document.querySelector("#fly"),or=document.querySelector("#speed"),v5=document.querySelector("#speedValue"),hr={walk:{min:.5,max:50,step:.05,base:1.55,label:"\u6B65\u884C"},fly:{min:1,max:100,step:1,base:9,label:"\u98DE\u884C"}};for(let[i,t]of Object.entries(hr)){t.value=t.base;try{let e=Number(localStorage.getItem("daming.speed."+i));e>=t.min&&e<=t.max&&(t.value=e)}catch{}}var Ld="\u62D6\u52A8\u73AF\u7ED5\u3000\xB7\u3000F \u98DE\u884C\u3000\xB7\u3000G \u6B65\u884C\u3000\xB7\u3000H \u9690\u85CF\u754C\u9762",Eh=()=>Oe?"walk":"fly";function Dd(){let i=hr[Eh()];or.min=i.min,or.max=i.max,or.step=i.step,or.value=i.value,or.setAttribute("aria-label",i.label+"\u901F\u5EA6\uFF0C\u7C73\u6BCF\u79D2"),v5.textContent=Number(i.value.toFixed(2))+" \u7C73/\u79D2"}function Ud(i){let t=Eh(),e=hr[t];e.value=be.clamp(Math.round(i/e.step)*e.step,e.min,e.max),Dd();try{localStorage.setItem("daming.speed."+t,String(e.value))}catch{}}or.oninput=()=>Ud(+or.value);document.querySelector("#defaultSpeed").onclick=()=>Ud(hr[Eh()].base);js.forEach(([i],t)=>mi.add(new Option(i,t)));function Ah(i){Oe=i==="walk",Je=i==="fly",Wn=null,Xe.clear(),sa=0,de.enabled=!Oe&&!Je,document.body.classList.toggle("walking",Oe),document.body.classList.toggle("flying",Je);for(let[t,e]of[[Th,Oe],[ul,Je]])t.classList.toggle("on",e),t.setAttribute("aria-pressed",String(e));Vt.near=Oe||Je?.045:.45,Vt.fov=Oe?68:49,Vt.updateProjectionMatrix(),Oe||Je?(ns(),Vt.rotation.reorder("YXZ"),Dd(),Di.textContent=Oe?"WASD \u884C\u8D70\u3000\xB7\u3000\u62D6\u52A8\u8F6C\u5934\u3000\xB7\u3000Shift \u52A0\u901F\u3000\xB7\u3000R \u56DE\u8D77\u70B9\u3000\xB7\u3000Esc \u9000\u51FA":"WASD \u98DE\u884C\u3000\xB7\u3000Q \u964D E \u5347\u3000\xB7\u3000\u62D6\u52A8\u8F6C\u5934\u3000\xB7\u3000Shift \u52A0\u901F\u3000\xB7\u3000Esc \u9000\u51FA"):Di.textContent=Ld,je=!0}function ts(i,t=!1){if(!lr)return;sl??=Jf(lr,hl,ur);let[,e,n,r,s,a=.075]=js[i],o=!1;if(t){let c=Vt.position,u=sl.landing(c.x,c.z,c.y);u!==null&&(e=c.x,n=c.z,r=u,s=Vt.rotation.y,a=Vt.rotation.x,o=!0)}let l=sl.support(e,n,r);if(l===null){Di.textContent="\u8BE5\u4F4D\u7F6E\u6682\u4E0D\u80FD\u843D\u811A\uFF0C\u8BF7\u5207\u6362\u6B65\u884C\u8D77\u70B9";return}cl(3),Ah("walk"),mi.value=i,pi.set(e,l,n),Vt.position.set(e,l+Pd,n),Vt.rotation.set(a,s,0,"YXZ"),un.fog.density=.00118,cr(pi,46),t&&!o&&(Di.textContent="\u5F53\u524D\u4F4D\u7F6E\u65E0\u6CD5\u843D\u811A\uFF0C\u5DF2\u56DE\u5230"+js[i][0]+"\u3000\xB7\u3000WASD \u884C\u8D70")}var Nd=()=>({1:3,4:4,5:5,6:6,7:7,8:8,9:9,10:1,11:8,14:14,15:1,16:14,17:15,18:17,19:18,20:19,21:21,22:22,23:23})[is]??0;function Fd(){Oe?fe(is):ts(Je?+mi.value:Nd(),Je)}function Rh(){lr&&(Oe||(mi.value=Nd()),Ah("fly"))}ul.onclick=()=>Je?fe(is):Rh();Th.onclick=Fd;document.querySelector("#exitMode").onclick=()=>fe(is);mi.onchange=()=>{ts(+mi.value),mi.blur()};document.querySelector("#resetWalk").onclick=()=>ts(+mi.value);for(let i of document.querySelectorAll("#pad button"))i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),Xe.add(i.dataset.key)},i.onlostpointercapture=()=>Xe.delete(i.dataset.key);function b5(i){let t=(o,l)=>Number(Xe.has(o))-Number(Xe.has(l)),e=t("w","s"),n=t("d","a"),r=Math.hypot(e,n);if(r){let o=Math.min(hr.walk.max,hr.walk.value*(Xe.has("shift")?2.65:1));sa=Math.min(sa+i*Math.max(10,o*3),o);let l=sa*i/r,c=Math.sin(Vt.rotation.y),u=Math.cos(Vt.rotation.y);sl.move(pi,(n*u-e*c)*l,(-e*u-n*c)*l),Vt.position.x=pi.x,Vt.position.z=pi.z,je=!0,pi.distanceTo($e.target.position)>23&&cr(pi,46)}else sa=0;let s=pi.y+Pd,a=s-Vt.position.y;Math.abs(a)>1e-4&&(Vt.position.y=s-be.clamp(a*Math.exp(-i*14),-.21,.21),je=!0)}var Od=new Map([["#court",[20,230,18,-790,216,2,-835]],["#terrace",[1,41,20,-538,0,6,-589]],["#eaves",[14,0,23.61,-595.5,2.646,25.44,-597.13]],["#ren",[14,0,15.48,-591.4,0,16.51,-595.89]],["#ang",[14,.04,23.48,-596.18,2.646,24.125,-596.603]],["#ren-upper",[14,0,22.15,-595.1,0,23.45,-600.3]],["#que-ren",[15,84,18.75,-544,84,19.8,-549]],["#gallery-ren",[9,101.304,3.54,-1192.5,101.304,4.125,-1196]]]);function Bd(i){let t=Od.get(i);fe(t[0]),Vt.position.fromArray(t,1),de.target.fromArray(t,4),de.update(),cr(de.target,32)}function fe(i){Ah("orbit"),is=i,ns(),cl(i===2?1:3),document.querySelectorAll("nav button").forEach((t,e)=>t.classList.toggle("on",i===e)),Vt.position.fromArray(ia[i],1),de.target.fromArray(ia[i],4),un.fog.density=i===ia.length-1?17e-5:.00118,cr(de.target,i===ia.length-1?1500:[1,2,3,4,12,13,14,15,16].includes(i)?48:175),de.update(),je=!0}ia.forEach(([i],t)=>{let e=document.createElement("button");e.viewName=i,e.textContent=i,e.onclick=()=>fe(t),document.querySelector("nav").append(e)});onresize=()=>{ur&&ge.getPixelRatio()!==Sh()&&ge.setPixelRatio(Sh()),Vt.aspect=innerWidth/innerHeight,Vt.updateProjectionMatrix(),ge.setSize(innerWidth,innerHeight),je=!0};onresize();fe(0);function Md({scene:i}){i.updateMatrixWorld(!0);let t=new Set,e=Math.min(8,ge.capabilities?.getMaxAnisotropy()??1);i.traverse(r=>{if(r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,!r.isMesh)return;r.castShadow=r.receiveShadow=!0;let s=r.material;t.has(s)||(Kf(s,e),t.add(s),es.register(s)),ur||Qf(r)}),Sd=Wf(i);let n=document.querySelector("#plan");if(n.disabled=!1,n.onclick=()=>{oa&&ns(),Gf(document.querySelector("#mapView"),fe)},hl=Xf(i,document.querySelector("#gate"),0),Cd.disabled=di.button.disabled=!1,di.choose(855),lr=i,aa.disabled=!1,cl(+aa.value),ol.disabled=!1,un.add(i),ge.shadowMap.needsUpdate=!0,je=!0,ul.disabled=Th.disabled=!1,Di.textContent=Ld,location.hash==="#walk")ts(0);else if(/^#walk-\d+$/.test(location.hash)){let r=Number(location.hash.slice(6));ts(js[r]?r:0)}else location.hash==="#fly"?Rh():location.hash==="#night"?(fe(14),di.choose(1260),di.button.onclick()):location.hash==="#facade"?fe(14):location.hash==="#high"?(fe(16),di.choose(1160)):location.hash==="#gate"?(fe(5),di.choose(1160)):location.hash==="#lake"?(fe(9),Vt.position.set(26,12,-1284),de.target.set(-10,4,-1380),de.update(),di.choose(1200)):location.hash==="#penglai"?(fe(9),Vt.position.set(42,35,-1402),de.target.set(-35,5,-1465),de.update()):location.hash==="#garden"?(fe(9),Vt.position.set(-37.88,1.83,-1421),de.target.set(-35,5,-1469),de.update()):location.hash==="#linde"?(fe(8),Vt.position.set(-393,1.69,-1275),de.target.set(-407,9,-1340),de.update()):location.hash==="#rear"?fe(17):Od.has(location.hash)?Bd(location.hash):location.hash==="#lintel"?(fe(14),Vt.position.set(0,15.4,-588),de.target.set(0,15.4,-596),de.update()):location.hash==="#north-window"?(fe(17),Vt.position.set(-5.29,12.37,-623.65),de.target.set(-5.29,13.43,-620),de.update()):location.hash==="#offices"?fe(20):location.hash==="#north"?fe(22):location.hash==="#all"?fe(24):location.hash==="#tower"&&fe(15)}window.city?xd(un,Di,Md,()=>je=!0):rl(Di).then(Md).catch(i=>{Di.textContent="\u8F7D\u5165\u5931\u8D25\u3000"+i.message,console.error(i)});de.addEventListener("change",()=>je=!0);var al="";ol.onclick=()=>{if(oa)return ns();fe(5),hl.replay(),ge.shadowMap.needsUpdate=!0,oa=!0,ra=0,al="",ol.textContent="\u2161 \u505C\u6B62",y5?.restart()};onkeydown=i=>{if(i.target?.tagName==="SELECT"||!lr||document.querySelector("#info").open||document.querySelector("#mapView").open||i.metaKey||i.ctrlKey||i.altKey)return;let t=i.key.toLowerCase();if(t==="m"&&!i.repeat){document.querySelector("#gate").onclick();return}if(t==="t"&&!i.repeat){di.button.onclick();return}if(t==="n"&&!i.repeat){Cd.onclick();return}if(t==="g"&&!i.repeat){Fd();return}if(t==="f"&&!i.repeat){ul.onclick();return}if((Oe||Je)&&t==="escape"){fe(is);return}if(Oe&&t==="r"&&!i.repeat){ts(+mi.value);return}t==="h"&&!i.repeat&&document.querySelectorAll("nav,header,footer,#status,#walkbar,#pad,#modes,#timeline").forEach(e=>e.style.visibility=e.style.visibility==="hidden"?"":"hidden"),["a","s","d","w","q","e","shift"].includes(t)&&(!Oe&&!Je&&t!=="shift"&&Rh(),Xe.add(t),i.shiftKey&&Xe.add("shift"))};onkeyup=i=>Xe.delete(i.key.toLowerCase());onblur=()=>Xe.clear();ll.addEventListener("pointerdown",i=>{ns(),(Oe||Je)&&!Wn&&(ll.setPointerCapture(i.pointerId),Wn={id:i.pointerId,x:i.clientX,y:i.clientY})});ll.addEventListener("lostpointercapture",i=>{Wn?.id===i.pointerId&&(Wn=null)});ll.addEventListener("pointermove",i=>{!(Oe||Je)||Wn?.id!==i.pointerId||(Vt.rotation.y-=(i.clientX-Wn.x)*.004,Vt.rotation.x=be.clamp(Vt.rotation.x-(i.clientY-Wn.y)*.004,-1.55,1.55),Wn.x=i.clientX,Wn.y=i.clientY,je=!0)});document.querySelector("#info").addEventListener("close",()=>Xe.clear());var Mh=new Ed,zd=document.querySelector("#info");for(let i of document.querySelectorAll("[data-frame]"))i.onclick=()=>{zd.close(),Bd(i.dataset.frame)};var w5=new Vs;ge.setAnimationLoop(()=>{let i=Math.min(.1,w5.getDelta());if(di.update(i),hl?.update(i,Oe?pi:null)&&(ge.shadowMap.needsUpdate=!0,je=!0),oa){ra=Math.min(Vc,ra+i);let[t,e,n]=ed(ra);n!==al&&(al=n,cr(e,260),document.querySelectorAll("nav button").forEach(r=>r.classList.toggle("on",r.viewName===al))),Vt.position.copy(t),de.target.copy(e),de.update(),ra>=Vc&&ns()}if(zd.open&&Xe.clear(),Oe&&b5(i),Je&&Xe.size){let t=(e,n)=>Number(Xe.has(e))-Number(Xe.has(n));Mh.set(t("d","a"),0,t("s","w")).applyQuaternion(Vt.quaternion),Mh.y+=t("e","q"),Vt.position.addScaledVector(Mh.normalize(),i*hr.fly.value*(Xe.has("shift")?3:1)),Vt.position.y=Math.max(1.46,Vt.position.y),je=!0}je&&(Je&&Vt.position.distanceTo($e.target.position)>135&&cr(Vt.position,210),Sd?.(Vt),es.update(Vt.position),td(Vt.position),ge.render(un,Vt),je=!1)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
