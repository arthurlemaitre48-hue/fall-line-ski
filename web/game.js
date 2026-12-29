(()=>{var Ep=0,zu=1,Cp=2;var sd=1,Ih=2,Si=3,Gi=0,hn=1,Ae=2,li=0,Xs=1,ro=2,ku=3,Bu=4,Lh=5,Ti=100,Rp=101,Pp=102,Ip=103,Lp=104,Dh=200,Dp=201,Up=202,Np=203,Hr=204,Js=205,Fp=206,zp=207,kp=208,Bp=209,Op=210,Vp=211,Hp=212,Gp=213,Wp=214,lc=0,cc=1,hc=2,Ks=3,uc=4,fc=5,dc=6,pc=7,rd=0,qp=1,Xp=2,ci=0,Yp=1,$p=2,Zp=3,Jp=4,Kp=5,Qp=6,jp=7,Ou="attached",t0="detached",ad=300,Qs=301,js=302,mc=303,gc=304,Bo=306,Wi=1e3,ai=1001,xc=1002,Pn=1003,e0=1004;var Ta=1005;var xn=1006,wl=1007;var oi=1008;var Ci=1009,od=1010,ld=1011,Gr=1012,Uh=1013,Ri=1014,ti=1015,Dn=1016,Nh=1017,Fh=1018,tr=1020,cd=35902,hd=1021,ud=1022,vn=1023,fd=1024,dd=1025,Ys=1026,er=1027,zh=1028,kh=1029,pd=1030,Bh=1031;var Oh=1033,to=33776,eo=33777,no=33778,io=33779,vc=35840,yc=35841,_c=35842,Mc=35843,bc=36196,Sc=37492,wc=37496,Tc=37808,Ac=37809,Ec=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,zc=37820,kc=37821,so=36492,Bc=36494,Oc=36495,md=36283,Vc=36284,Hc=36285,Gc=36286;var ao=2300,Wc=2301,Tl=2302,Vu=2400,Hu=2401,Gu=2402;var n0=3200,Oo=3201;var gd=0,i0=1,jn="",nn="srgb",$i="srgb-linear",Vo="linear",Ee="srgb";var Ps=7680;var Wu=519,s0=512,r0=513,a0=514,xd=515,o0=516,l0=517,c0=518,h0=519,qu=35044,Ho=35048;var Wr="300 es",Ai=2e3,oo=2001,qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,lo=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function u0(i,t){return(i%t+t)%t}function El(i,t,e){return(1-e)*i+e*t}function Cr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var st=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],y=s[1],M=s[4],_=s[7],T=s[2],w=s[5],E=s[8];return r[0]=a*g+o*y+l*T,r[3]=a*x+o*M+l*w,r[6]=a*p+o*_+l*E,r[1]=c*g+h*y+u*T,r[4]=c*x+h*M+u*w,r[7]=c*p+h*_+u*E,r[2]=f*g+d*y+m*T,r[5]=f*x+d*M+m*w,r[8]=f*p+d*_+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new se;function vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){let i=qr("canvas");return i.style.display="block",i}var Xu={};function zr(i){i in Xu||(Xu[i]=!0,console.warn(i))}function d0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function p0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function m0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yu=[.64,.33,.3,.6,.15,.06],$u=[.2126,.7152,.0722],Zu=[.3127,.329],Ju=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[$i]:{primaries:Yu,whitePoint:Zu,transfer:Vo,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:$u,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Yu,whitePoint:Zu,transfer:Ee,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:$u,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var Is,qc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=qr("canvas")),Is.width=t.width,Is.height=t.height;let n=Is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,fn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=xn,a=oi,o=vn,l=Ci,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ur(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=ad;fn.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,T=(p+1)/2,w=(h+f)/4,E=(u+g)/4,P=(m+x)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-o,p=l*f+c*d+h*m+u*g,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),w=Math.atan2(T,p*y);x=Math.sin(x*w)/T,o=Math.sin(o*w)/T}let _=o*y;if(l=l*x+f*_,c=c*x+d*_,h=h*x+m*_,u=u*x+g*_,x===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new L,Qu=new xe,hi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Ea.subVectors(this.max,Rr),Ls.subVectors(t.a,Rr),Ds.subVectors(t.b,Rr),Us.subVectors(t.c,Rr),zi.subVectors(Ds,Ls),ki.subVectors(Us,Ds),rs.subVectors(Ls,Us);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-rs.z,rs.y,zi.z,0,-zi.x,ki.z,0,-ki.x,rs.z,0,-rs.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-rs.y,rs.x,0];return!Il(e,Ls,Ds,Us,Ea)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,Ls,Ds,Us,Ea))?!1:(Ca.crossVectors(zi,ki),e=[Ca.x,Ca.y,Ca.z],Il(e,Ls,Ds,Us,Ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,Aa=new hi,Ls=new L,Ds=new L,Us=new L,zi=new L,ki=new L,rs=new L,Rr=new L,Ea=new L,Ca=new L,as=new L;function Il(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var v0=new hi,Pr=new L,Ll=new L,In=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Ll)),this.expandByPoint(Pr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new L,Dl=new L,Ra=new L,Bi=new L,Ul=new L,Pa=new L,Nl=new L,nr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dl.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Bi.dot(this.direction),l=-Bi.dot(Ra),c=Bi.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dl).addScaledVector(Ra,f),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){Ul.subVectors(e,t),Pa.subVectors(n,t),Nl.crossVectors(Ul,Pa);let a=this.direction.dot(Nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);let l=o*this.direction.dot(Pa.crossVectors(Bi,Pa));if(l<0)return null;let c=o*this.direction.dot(Ul.cross(Bi));if(c<0||l+c>a)return null;let h=-o*Bi.dot(Nl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,g,x)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,_0)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Oi.crossVectors(n,Cn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Oi.crossVectors(n,Cn)),Oi.normalize(),Ia.crossVectors(Cn,Oi),s[0]=Oi.x,s[4]=Ia.x,s[8]=Cn.x,s[1]=Oi.y,s[5]=Ia.y,s[9]=Cn.y,s[2]=Oi.z,s[6]=Ia.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],y=n[3],M=n[7],_=n[11],T=n[15],w=s[0],E=s[4],P=s[8],b=s[12],S=s[1],C=s[5],U=s[9],D=s[13],N=s[2],H=s[6],V=s[10],K=s[14],z=s[3],Q=s[7],rt=s[11],gt=s[15];return r[0]=a*w+o*S+l*N+c*z,r[4]=a*E+o*C+l*H+c*Q,r[8]=a*P+o*U+l*V+c*rt,r[12]=a*b+o*D+l*K+c*gt,r[1]=h*w+u*S+f*N+d*z,r[5]=h*E+u*C+f*H+d*Q,r[9]=h*P+u*U+f*V+d*rt,r[13]=h*b+u*D+f*K+d*gt,r[2]=m*w+g*S+x*N+p*z,r[6]=m*E+g*C+x*H+p*Q,r[10]=m*P+g*U+x*V+p*rt,r[14]=m*b+g*D+x*K+p*gt,r[3]=y*w+M*S+_*N+T*z,r[7]=y*E+M*C+_*H+T*Q,r[11]=y*P+M*U+_*V+T*rt,r[15]=y*b+M*D+_*K+T*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+g*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+x*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],y=u*x*c-g*f*c+g*l*d-o*x*d-u*l*p+o*f*p,M=m*f*c-h*x*c-m*l*d+a*x*d+h*l*p-a*f*p,_=h*g*c-m*u*c+m*o*d-a*g*d-h*o*p+a*u*p,T=m*u*l-h*g*l-m*o*f+a*g*f+h*o*x-a*u*x,w=e*y+n*M+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*p-n*f*p)*E,t[2]=(o*x*r-g*l*r+g*s*c-n*x*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=M*E,t[5]=(h*x*r-m*f*r+m*s*d-e*x*d-h*s*p+e*f*p)*E,t[6]=(m*l*r-a*x*r-m*s*c+e*x*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=_*E,t[9]=(m*u*r-h*g*r-m*n*d+e*g*d+h*n*p-e*u*p)*E,t[10]=(a*g*r-m*o*r+m*n*c-e*g*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=T*E,t[13]=(h*g*s-m*u*s+m*n*f-e*g*f-h*n*x+e*u*x)*E,t[14]=(m*o*s-a*g*s-m*n*l+e*g*l+a*n*x-e*o*x)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,g=a*h,x=a*u,p=o*u,y=l*c,M=l*h,_=l*u,T=n.x,w=n.y,E=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+_)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(m+M)*E,s[9]=(x-y)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let c=1/r,h=1/a,u=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ai){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(o===Ai)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===oo)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ai){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,m,g;if(o===Ai)m=(a+r)*u,g=-2*u;else if(o===oo)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new L,Kn=new qt,y0=new L(0,0,0),_0=new L(1,1,1),Oi=new L,Ia=new L,Cn=new L,ju=new qt,tf=new xe,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,ef=new L,Fs=new xe,_i=new qt,La=new L,Ir=new L,b0=new L,S0=new xe,nf=new L(1,0,0),sf=new L(0,1,0),rf=new L(0,0,1),af={type:"added"},w0={type:"removed"},zs={type:"childadded",child:null},Fl={type:"childremoved",child:null},$e=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new yn,n=new xe,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new se}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(sf,t)}rotateZ(t){return this.rotateOnAxis(rf,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(sf,t)}translateZ(t){return this.translateOnAxis(rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?La.copy(t):La.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ir,La,this.up):_i.lookAt(La,Ir,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(_i),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new L(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new L,Mi=new L,zl=new L,bi=new L,ks=new L,Bs=new L,of=new L,kl=new L,Bl=new L,Ol=new L,Vl=new ye,Hl=new ye,Gl=new ye,fs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Mi.subVectors(n,e),zl.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Mi),l=Qn.dot(zl),c=Mi.dot(Mi),h=Mi.dot(zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Vl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Mi.subVectors(t,e),Qn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Bs.subVectors(r,n),kl.subVectors(t,n);let l=ks.dot(kl),c=Bs.dot(kl);if(l<=0&&c<=0)return e.copy(n);Bl.subVectors(t,s);let h=ks.dot(Bl),u=Bs.dot(Bl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ks,a);Ol.subVectors(t,r);let d=ks.dot(Ol),m=Bs.dot(Ol);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Bs,o);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return of.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(of,o);let p=1/(x+g+f);return a=g*p,o=f*p,e.copy(n).addScaledVector(ks,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=u0(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return me.fromWorkingColorSpace(cn.copy(this),t),Math.round(sn(cn.r*255,0,255))*65536+Math.round(sn(cn.g*255,0,255))*256+Math.round(sn(cn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=nn){me.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Da);let n=El(Vi.h,Da.h,e),s=El(Vi.s,Da.s,e),r=El(Vi.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ut;Ut.NAMES=yd;var T0=0,Pi=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ur(),this.name="",this.blending=Xs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Js,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Js&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hn=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new L,Ua=new st,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qu&&(t.usage=this.usage),t}};var fo=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},A0=0,Vn=new qt,ql=new $e,Os=new L,Rn=new hi,Lr=new hi,je=new L,ue=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?po:fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Rn.min,Lr.min),Rn.expandByPoint(je),je.addVectors(Rn.max,Lr.max),Rn.expandByPoint(je)):(Rn.expandByPoint(Lr.min),Rn.expandByPoint(Lr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)je.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),je.add(Os)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,f=new st,d=new st,m=new st,g=new L,x=new L;function p(P,b,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),o[P].add(g),o[b].add(g),o[S].add(g),l[P].add(x),l[b].add(x),l[S].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,b=y.length;P<b;++P){let S=y[P],C=S.start,U=S.count;for(let D=C,N=C+U;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new L,_=new L,T=new L,w=new L;function E(P){T.fromBufferAttribute(s,P),w.copy(T);let b=o[P];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(w,b);let C=_.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,C)}for(let P=0,b=y.length;P<b;++P){let S=y[P],C=S.start,U=S.count;for(let D=C,N=C+U;D<N;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new _e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lf=new qt,os=new nr,Na=new In,cf=new L,Fa=new L,za=new L,ka=new L,Xl=new L,Ba=new L,hf=new L,Oa=new L,le=class extends $e{constructor(t=new ue,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xl.fromBufferAttribute(u,t),a?Ba.addScaledVector(Xl,h):Ba.addScaledVector(Xl.sub(e),h))}e.add(Ba)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Na.containsPoint(os.origin)===!1&&(os.intersectSphere(Na,cf)===null||os.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(lf.copy(r).invert(),os.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let w=o.getX(_),E=o.getX(_+1),P=o.getX(_+2);s=Va(this,p,t,n,c,h,u,w,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let y=o.getX(x),M=o.getX(x+1),_=o.getX(x+2);s=Va(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let w=_,E=_+1,P=_+2;s=Va(this,p,t,n,c,h,u,w,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let y=x,M=x+1,_=x+2;s=Va(this,a,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function E0(i,t,e,n,s,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:i}}function Va(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Fa),i.getVertexPosition(l,za),i.getVertexPosition(c,ka);let h=E0(i,t,e,n,Fa,za,ka,hf);if(h){let u=new L;fs.getBarycoord(hf,Fa,za,ka,u),s&&(h.uv=fs.getInterpolatedAttribute(s,o,l,c,u,new st)),r&&(h.uv1=fs.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};fs.getNormal(Fa,za,ka,f.normal),h.face=f,h.barycoord=u}return h}var We=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function m(g,x,p,y,M,_,T,w,E,P,b){let S=_/E,C=T/P,U=_/2,D=T/2,N=w/2,H=E+1,V=P+1,K=0,z=0,Q=new L;for(let rt=0;rt<V;rt++){let gt=rt*C-D;for(let zt=0;zt<H;zt++){let Kt=zt*S-U;Q[g]=Kt*y,Q[x]=gt*M,Q[p]=N,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[x]=0,Q[p]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(zt/E),u.push(1-rt/P),K+=1}}for(let rt=0;rt<P;rt++)for(let gt=0;gt<E;gt++){let zt=f+gt+H*rt,Kt=f+gt+H*(rt+1),Z=f+(gt+1)+H*(rt+1),nt=f+(gt+1)+H*rt;l.push(zt,Kt,nt),l.push(Kt,Z,nt),z+=6}o.addGroup(d,z,b),d+=z,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function C0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var fr={clone:ir,merge:un},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new L,uf=new st,ff=new st,rn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vs=-90,Hs=1,$c=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new rn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let a=new rn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let o=new rn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let l=new rn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new rn(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},go=class extends fn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zc=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:li});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=xn),new $c(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=new L,I0=new L,L0=new se,wi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yl.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new In,Ha=new L,Xr=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],g=s[10],x=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,x-d,_-p).normalize(),n[1].setComponents(l+r,f+c,x+d,_+p).normalize(),n[2].setComponents(l+a,f+h,x+m,_+y).normalize(),n[3].setComponents(l-a,f-h,x-m,_-y).normalize(),n[4].setComponents(l-o,f-u,x-g,_-M).normalize(),e===Ai)n[5].setComponents(l+o,f+u,x+g,_+M).normalize();else if(e===oo)n[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Md(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function D0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ps=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let y=p*f-a;for(let M=0;M<c;M++){let _=M*u-r;m.push(_,-y,0),g.push(0,0,1),x.push(M/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let M=y+c*p,_=y+c*(p+1),T=y+1+c*(p+1),w=y+1+c*p;d.push(M,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(g,3)),this.setAttribute("uv",new Nt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Lm=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ax=`#define TOON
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
}`,ox=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:U0,alphahash_pars_fragment:N0,alphamap_fragment:F0,alphamap_pars_fragment:z0,alphatest_fragment:k0,alphatest_pars_fragment:B0,aomap_fragment:O0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:q0,bsdfs:X0,iridescence_fragment:Y0,bumpmap_pars_fragment:$0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Q0,color_fragment:j0,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Am,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:vm,fog_fragment:ym,fog_pars_fragment:_m,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:bm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:wm,lights_pars_begin:Tm,lights_toon_fragment:Em,lights_toon_pars_fragment:Cm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Um,lights_fragment_end:Nm,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Bm,map_fragment:Om,map_pars_fragment:Vm,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Xm,morphcolor_vertex:Ym,morphnormal_vertex:$m,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:Qm,normal_pars_fragment:jm,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:_g,skinning_vertex:Mg,skinnormal_vertex:bg,specularmap_fragment:Sg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Eg,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ug,backgroundCube_vert:Ng,backgroundCube_frag:Fg,cube_vert:zg,cube_frag:kg,depth_vert:Bg,depth_frag:Og,distanceRGBA_vert:Vg,distanceRGBA_frag:Hg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:qg,linedashed_frag:Xg,meshbasic_vert:Yg,meshbasic_frag:$g,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:Kg,meshmatcap_frag:Qg,meshnormal_vert:jg,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:fx},pt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ri={basic:{uniforms:un([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:un([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:un([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:un([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:un([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:un([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:un([pt.points,pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:un([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:un([pt.common,pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:un([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:un([pt.sprite,pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:un([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:un([pt.lights,pt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ri.physical={uniforms:un([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ga={r:0,b:0,g:0},cs=new yn,dx=new qt;function px(i,t,e,n,s,r,a){let o=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1,_=m(y);_===null?p(o,l):_&&_.isColor&&(p(_,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let _=m(M);_&&(_.isCubeTexture||_.mapping===Bo)?(h===void 0&&(h=new le(new We(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:ir(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cs.copy(M.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(cs)),h.material.toneMapped=me.getTransfer(_.colorSpace)!==Ee,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new le(new ps(2,2),new ze({name:"BackgroundMaterial",uniforms:ir(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=me.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(Ga,_d(i)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:x}}function mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,C,U,D,N){let H=!1,V=u(D,U,C);r!==V&&(r=V,c(r.object)),H=d(S,D,U,N),H&&m(S,D,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(S,C,U,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,C,U){let D=U.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let H=N[C.id];H===void 0&&(H={},N[C.id]=H);let V=H[D];return V===void 0&&(V=f(l()),H[D]=V),V}function f(S){let C=[],U=[],D=[];for(let N=0;N<e;N++)C[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,C,U,D){let N=r.attributes,H=C.attributes,V=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let rt=N[z],gt=H[z];if(gt===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),rt===void 0||rt.attribute!==gt||gt&&rt.data!==gt.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(S,C,U,D){let N={},H=C.attributes,V=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let rt=H[z];rt===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));let gt={};gt.attribute=rt,rt&&rt.data&&(gt.data=rt.data),N[z]=gt,V++}r.attributes=N,r.attributesNum=V,r.index=D}function g(){let S=r.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function x(S){p(S,0)}function p(S,C){let U=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;U[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),N[S]!==C&&(i.vertexAttribDivisor(S,C),N[S]=C)}function y(){let S=r.newAttributes,C=r.enabledAttributes;for(let U=0,D=C.length;U<D;U++)C[U]!==S[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function M(S,C,U,D,N,H,V){V===!0?i.vertexAttribIPointer(S,C,U,N,H):i.vertexAttribPointer(S,C,U,D,N,H)}function _(S,C,U,D){g();let N=D.attributes,H=U.getAttributes(),V=C.defaultAttributeValues;for(let K in H){let z=H[K];if(z.location>=0){let Q=N[K];if(Q===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let rt=Q.normalized,gt=Q.itemSize,zt=t.get(Q);if(zt===void 0)continue;let Kt=zt.buffer,Z=zt.type,nt=zt.bytesPerElement,At=Z===i.INT||Z===i.UNSIGNED_INT||Q.gpuType===Uh;if(Q.isInterleavedBufferAttribute){let ft=Q.data,Vt=ft.stride,dt=Q.offset;if(ft.isInstancedInterleavedBuffer){for(let _t=0;_t<z.locationSize;_t++)p(z.location+_t,ft.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let _t=0;_t<z.locationSize;_t++)x(z.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let _t=0;_t<z.locationSize;_t++)M(z.location+_t,gt/z.locationSize,Z,rt,Vt*nt,(dt+gt/z.locationSize*_t)*nt,At)}else{if(Q.isInstancedBufferAttribute){for(let ft=0;ft<z.locationSize;ft++)p(z.location+ft,Q.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ft=0;ft<z.locationSize;ft++)x(z.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let ft=0;ft<z.locationSize;ft++)M(z.location+ft,gt/z.locationSize,Z,rt,gt*nt,gt/z.locationSize*ft*nt,At)}}else if(V!==void 0){let rt=V[K];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(z.location,rt);break;case 3:i.vertexAttrib3fv(z.location,rt);break;case 4:i.vertexAttrib4fv(z.location,rt);break;default:i.vertexAttrib1fv(z.location,rt)}}}}y()}function T(){P();for(let S in n){let C=n[S];for(let U in C){let D=C[U];for(let N in D)h(D[N].object),delete D[N];delete C[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let U in C){let D=C[U];for(let N in D)h(D[N].object),delete D[N];delete C[U]}delete n[S.id]}function E(S){for(let C in n){let U=n[C];if(U[S.id]===void 0)continue;let D=U[S.id];for(let N in D)h(D[N].object),delete D[N];delete U[S.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function gx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ci&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ti&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wi,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,M=y*4,_=p.clippingState||null;l.value=_,_=h(m,f,M,d);for(let T=0;T!==M;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let M=0,_=d;M!==g;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function yx(i){let t=new WeakMap;function e(a,o){return o===mc?a.mapping=Qs:o===gc&&(a.mapping=js),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mc||o===gc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xi=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qs=4,df=[.125,.215,.35,.446,.526,.582],ds=20,$l=new Xi,pf=new Ut,Zl=null,Jl=0,Kl=0,Ql=!1,us=(1+Math.sqrt(5))/2,Gs=1/us,mf=[new L(-us,Gs,0),new L(us,Gs,0),new L(-Gs,0,us),new L(Gs,0,us),new L(0,us,-Gs),new L(0,us,Gs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,Jl,Kl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Dn,format:vn,colorSpace:$i,depthBuffer:!1},s=gf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_x(r)),this._blurMaterial=Mx(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,n,s){let o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(pf),h.toneMapping=ci,h.autoClear=!1;let d=new Hn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new le(new We,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(pf),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Wa(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qs||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Wa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,$l)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mf[(s-r-1)%mf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):ds;x>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ds}`);let p=[],y=0;for(let E=0;E<ds;++E){let P=E/g,b=Math.exp(-P*P/2);p.push(b),E===0?y+=b:E<x&&(y+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let _=this._sizeLods[s],T=3*_*(s>M-qs?s-M+qs:0),w=4*(this._cubeSize-_);Wa(e,T,w,3*_,2*_),l.setRenderTarget(e),l.render(u,$l)}};function _x(i){let t=[],e=[],n=[],s=i,r=i-qs+1+df.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-qs?l=df[a-i+qs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,y=new Float32Array(g*m*d),M=new Float32Array(x*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,P=w>2?0:-1,b=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(b,g*m*w),M.set(f,x*m*w);let S=[w,w,w,w,w,w];_.set(S,p*m*w)}let T=new ue;T.setAttribute("position",new _e(y,g)),T.setAttribute("uv",new _e(M,x)),T.setAttribute("faceIndex",new _e(_,p)),t.push(T),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gf(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mx(i,t,e){let n=new Float32Array(ds),s=new L(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function xf(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function vf(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function bx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===mc||l===gc,h=l===Qs||l===js;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new sr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new sr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Sx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let M=0,_=y.length;M<_;M+=3){let T=y[M+0],w=y[M+1],E=y[M+2];f.push(T,w,w,E,E,T)}}else if(m!==void 0){let y=m.array;g=m.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let T=M+0,w=M+1,E=M+2;f.push(T,w,w,E,E,T)}}else return;let x=new(vd(f)?po:fo)(f,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function u(f,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*g[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ax(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*T*4*u),E=new ho(w,_,T,u);E.type=ti,E.needsUpdate=!0;let P=M*4;for(let S=0;S<u;S++){let C=x[S],U=p[S],D=y[S],N=_*T*4*S;for(let H=0;H<C.count;H++){let V=H*P;d===!0&&(s.fromBufferAttribute(C,H),w[N+V+0]=s.x,w[N+V+1]=s.y,w[N+V+2]=s.z,w[N+V+3]=0),m===!0&&(s.fromBufferAttribute(U,H),w[N+V+4]=s.x,w[N+V+5]=s.y,w[N+V+6]=s.z,w[N+V+7]=0),g===!0&&(s.fromBufferAttribute(D,H),w[N+V+8]=s.x,w[N+V+9]=s.y,w[N+V+10]=s.z,w[N+V+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new st(_,T)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var rr=class extends fn{constructor(t,e,n,s,r,a,o,l,c,h=Ys){if(h!==Ys&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=Ri),n===void 0&&h===er&&(n=tr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bd=new fn,yf=new rr(1,1),Sd=new ho,wd=new Yc,Td=new go,_f=[],Mf=[],bf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),Je(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),Je(e,n)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),Je(e,n)}}function Fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yf.compareFunction=xd,r=yf):r=bd,e.setTexture2D(t||r,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Td,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function $x(i){switch(i){case 5126:return Rx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Bx;case 5125:return Ox;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(i,t){i.uniform1fv(this.addr,t)}function Jx(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function Kx(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function Qx(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function jx(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t1(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e1(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n1(i,t){i.uniform1iv(this.addr,t)}function i1(i,t){i.uniform2iv(this.addr,t)}function s1(i,t){i.uniform3iv(this.addr,t)}function r1(i,t){i.uniform4iv(this.addr,t)}function a1(i,t){i.uniform1uiv(this.addr,t)}function o1(i,t){i.uniform2uiv(this.addr,t)}function l1(i,t){i.uniform3uiv(this.addr,t)}function c1(i,t){i.uniform4uiv(this.addr,t)}function h1(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bd,r[a])}function u1(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wd,r[a])}function f1(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Td,r[a])}function d1(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function p1(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return Qx;case 35674:return jx;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p1(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function m1(i,t,e){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),a=jl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tf(e,c===void 0?new Jc(o,i,t):new Kc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Qc(o),Tf(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);m1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Af(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g1=37297,x1=0;function v1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ef=new se;function y1(i){me._getMatrix(Ef,me.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v1(i.getShaderSource(t),a)}else return s}function _1(i,t){let e=y1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M1(i,t){let e;switch(t){case Yp:e="Linear";break;case $p:e="Reinhard";break;case Zp:e="Cineon";break;case Jp:e="ACESFilmic";break;case Qp:e="AgX";break;case jp:e="Neutral";break;case Kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new L;function b1(){me.getLuminanceCoefficients(qa);let i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function w1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function kr(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(A1,C1)}var E1=new Map;function C1(i,t){let e=te[t];if(e===void 0){let n=E1.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jc(e)}var R1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(R1,P1)}function P1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function I1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ih?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function L1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case js:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function U1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rd:t="ENVMAP_BLENDING_MULTIPLY";break;case qp:t="ENVMAP_BLENDING_MIX";break;case Xp:t="ENVMAP_BLENDING_ADD";break}return t}function N1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=I1(e),c=L1(e),h=D1(e),u=U1(e),f=N1(e),d=S1(e),m=w1(r),g=s.createProgram(),x,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(x=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?te.tonemapping_pars_fragment:"",e.toneMapping!==ci?M1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,_1("linearToOutputTexel",e.outputColorSpace),b1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=jc(a),a=Rf(a,e),a=Pf(a,e),o=jc(o),o=Rf(o,e),o=Pf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Wr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+x+a,_=y+p+o,T=Af(s,s.VERTEX_SHADER,M),w=Af(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(T).trim(),N=s.getShaderInfoLog(w).trim(),H=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,w);else{let K=Cf(s,T,"vertex"),z=Cf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+K+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(V=!1);V&&(C.diagnostics={runnable:H,programLog:U,vertexShader:{log:D,prefix:x},fragmentShader:{log:N,prefix:p}})}s.deleteShader(T),s.deleteShader(w),P=new Zs(s,g),b=T1(s,g)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,g1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var z1=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=z1++,this.code=t,this.usedTimes=0}};function k1(i,t,e,n,s,r,a){let o=new uo,l=new th,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,S,C,U,D){let N=U.fog,H=D.geometry,V=b.isMeshStandardMaterial?U.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),z=K&&K.mapping===Bo?K.image.height:null,Q=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=rt!==void 0?rt.length:0,zt=0;H.morphAttributes.position!==void 0&&(zt=1),H.morphAttributes.normal!==void 0&&(zt=2),H.morphAttributes.color!==void 0&&(zt=3);let Kt,Z,nt,At;if(Q){let Te=ri[Q];Kt=Te.vertexShader,Z=Te.fragmentShader}else Kt=b.vertexShader,Z=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),At=l.getFragmentShaderID(b);let ft=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,Mt=!!b.map,ct=!!b.matcap,Zt=!!K,k=!!b.aoMap,Qe=!!b.lightMap,he=!!b.bumpMap,ce=!!b.normalMap,Xt=!!b.displacementMap,ae=!!b.emissiveMap,Dt=!!b.metalnessMap,I=!!b.roughnessMap,A=b.anisotropy>0,G=b.clearcoat>0,tt=b.dispersion>0,it=b.iridescence>0,j=b.sheen>0,Ht=b.transmission>0,xt=A&&!!b.anisotropyMap,Et=G&&!!b.clearcoatMap,pe=G&&!!b.clearcoatNormalMap,at=G&&!!b.clearcoatRoughnessMap,Rt=it&&!!b.iridescenceMap,Yt=it&&!!b.iridescenceThicknessMap,Qt=j&&!!b.sheenColorMap,Pt=j&&!!b.sheenRoughnessMap,de=!!b.specularMap,oe=!!b.specularColorMap,Ie=!!b.specularIntensityMap,F=Ht&&!!b.transmissionMap,mt=Ht&&!!b.thicknessMap,J=!!b.gradientMap,et=!!b.alphaMap,bt=b.alphaTest>0,vt=!!b.alphaHash,ne=!!b.extensions,Oe=ci;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let on={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:Z,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:At,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:$i,alphaToCoverage:!!b.alphaToCoverage,map:Mt,matcap:ct,envMap:Zt,envMapMode:Zt&&K.mapping,envMapCubeUVHeight:z,aoMap:k,lightMap:Qe,bumpMap:he,normalMap:ce,displacementMap:f&&Xt,emissiveMap:ae,normalMapObjectSpace:ce&&b.normalMapType===i0,normalMapTangentSpace:ce&&b.normalMapType===gd,metalnessMap:Dt,roughnessMap:I,anisotropy:A,anisotropyMap:xt,clearcoat:G,clearcoatMap:Et,clearcoatNormalMap:pe,clearcoatRoughnessMap:at,dispersion:tt,iridescence:it,iridescenceMap:Rt,iridescenceThicknessMap:Yt,sheen:j,sheenColorMap:Qt,sheenRoughnessMap:Pt,specularMap:de,specularColorMap:oe,specularIntensityMap:Ie,transmission:Ht,transmissionMap:F,thicknessMap:mt,gradientMap:J,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:bt,alphaHash:vt,combine:b.combine,mapUv:Mt&&g(b.map.channel),aoMapUv:k&&g(b.aoMap.channel),lightMapUv:Qe&&g(b.lightMap.channel),bumpMapUv:he&&g(b.bumpMap.channel),normalMapUv:ce&&g(b.normalMap.channel),displacementMapUv:Xt&&g(b.displacementMap.channel),emissiveMapUv:ae&&g(b.emissiveMap.channel),metalnessMapUv:Dt&&g(b.metalnessMap.channel),roughnessMapUv:I&&g(b.roughnessMap.channel),anisotropyMapUv:xt&&g(b.anisotropyMap.channel),clearcoatMapUv:Et&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(b.sheenRoughnessMap.channel),specularMapUv:de&&g(b.specularMap.channel),specularColorMapUv:oe&&g(b.specularColorMap.channel),specularIntensityMapUv:Ie&&g(b.specularIntensityMap.channel),transmissionMapUv:F&&g(b.transmissionMap.channel),thicknessMapUv:mt&&g(b.thicknessMap.channel),alphaMapUv:et&&g(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ce||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Mt||et),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Mt&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===Ee,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===Ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ae,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let S=m[b.type],C;if(S){let U=ri[S];C=fr.clone(U.uniforms)}else C=b.uniforms;return C}function T(b,S){let C;for(let U=0,D=h.length;U<D;U++){let N=h[U];if(N.cacheKey===S){C=N,++C.usedTimes;break}}return C===void 0&&(C=new F1(i,S,b,r),h.push(C)),C}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function P(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:P}}function B1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function o(u,f,d,m,g,x){let p=a(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,g,x){let p=a(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||O1),n.length>1&&n.sort(f||Df),s.length>1&&s.sort(f||Df)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function V1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Uf,i.set(n,[a])):s>=r.length?(a=new Uf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function H1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function G1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var W1=0;function q1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X1(i){let t=new H1,e=G1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new qt,a=new qt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,y=0,M=0,_=0,T=0,w=0,E=0;c.sort(q1);for(let b=0,S=c.length;b<S;b++){let C=c[b],U=C.color,D=C.intensity,N=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*D,u+=U.g*D,f+=U.b*D;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],D);E++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=V,d++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(U).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[g]=V;let K=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,K.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[g]=K.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=H,_++}g++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(U).multiplyScalar(D),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=V,x++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let K=C.shadow,z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=V,m++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(D),V.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=V,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==g||P.rectAreaLength!==x||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,P.directionalLength=d,P.pointLength=m,P.spotLength=g,P.rectAreaLength=x,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=E,n.version=W1++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(M.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Nf(i){let t=new X1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Y1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nf(i),t.set(s,[o])):r>=a.length?(o=new Nf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ar=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nh=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function J1(i,t,e){let n=new Xr,s=new st,r=new st,a=new ye,o=new ar({depthPacking:Oo}),l=new nh,c={},h=e.maxTextureSize,u={[Gi]:hn,[hn]:Gi,[Ae]:Ae},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:$1,fragmentShader:Z1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let p=this.type;this.render=function(w,E,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(li),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==Si&&this.type===Si,N=p===Si&&this.type!==Si;for(let H=0,V=w.length;H<V;H++){let K=w[H],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||D===!0||N===!0){let gt=this.type!==Si?{minFilter:Pn,magFilter:Pn}:{};z.map!==null&&z.map.dispose(),z.map=new Ge(s.x,s.y,gt),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let rt=z.getViewportCount();for(let gt=0;gt<rt;gt++){let zt=z.getViewport(gt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),U.viewport(a),z.updateMatrices(K,gt),n=z.getFrustum(),_(E,P,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===Si&&y(z,P),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(b,S,C)};function y(w,E){let P=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ge(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,P,d,g,null)}function M(w,E,P,b){let S=null,C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=S.uuid,D=E.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let H=N[D];H===void 0&&(H=S.clone(),N[D]=H,E.addEventListener("dispose",T)),S=H}if(S.visible=E.visible,S.wireframe=E.wireframe,b===Si?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=P}return S}function _(w,E,P,b,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Si)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let D=t.update(w),N=w.material;if(Array.isArray(N)){let H=D.groups;for(let V=0,K=H.length;V<K;V++){let z=H[V],Q=N[z.materialIndex];if(Q&&Q.visible){let rt=M(w,Q,b,S);w.onBeforeShadow(i,w,E,P,D,rt,z),i.renderBufferDirect(P,null,D,rt,w,z),w.onAfterShadow(i,w,E,P,D,rt,z)}}}else if(N.visible){let H=M(w,N,b,S);w.onBeforeShadow(i,w,E,P,D,H,null),i.renderBufferDirect(P,null,D,H,w,null),w.onAfterShadow(i,w,E,P,D,H,null)}}let U=w.children;for(let D=0,N=U.length;D<N;D++)_(U[D],E,P,b,S)}function T(w){w.target.removeEventListener("dispose",T);for(let P in c){let b=c[P],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var K1={[lc]:cc,[hc]:dc,[uc]:pc,[Ks]:fc,[cc]:lc,[dc]:hc,[pc]:uc,[fc]:Ks};function Q1(i,t){function e(){let F=!1,mt=new ye,J=null,et=new ye(0,0,0,0);return{setMask:function(bt){J!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){F=bt},setClear:function(bt,vt,ne,Oe,on){on===!0&&(bt*=Oe,vt*=Oe,ne*=Oe),mt.set(bt,vt,ne,Oe),et.equals(mt)===!1&&(i.clearColor(bt,vt,ne,Oe),et.copy(mt))},reset:function(){F=!1,J=null,et.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,J=null,et=null,bt=null;return{setReversed:function(vt){if(mt!==vt){let ne=t.get("EXT_clip_control");mt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let Oe=bt;bt=null,this.setClear(Oe)}mt=vt},getReversed:function(){return mt},setTest:function(vt){vt?ft(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!F&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(mt&&(vt=K1[vt]),et!==vt){switch(vt){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=vt}},setLocked:function(vt){F=vt},setClear:function(vt){bt!==vt&&(mt&&(vt=1-vt),i.clearDepth(vt),bt=vt)},reset:function(){F=!1,J=null,et=null,bt=null,mt=!1}}}function s(){let F=!1,mt=null,J=null,et=null,bt=null,vt=null,ne=null,Oe=null,on=null;return{setTest:function(Te){F||(Te?ft(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Te){mt!==Te&&!F&&(i.stencilMask(Te),mt=Te)},setFunc:function(Te,$n,gi){(J!==Te||et!==$n||bt!==gi)&&(i.stencilFunc(Te,$n,gi),J=Te,et=$n,bt=gi)},setOp:function(Te,$n,gi){(vt!==Te||ne!==$n||Oe!==gi)&&(i.stencilOp(Te,$n,gi),vt=Te,ne=$n,Oe=gi)},setLocked:function(Te){F=Te},setClear:function(Te){on!==Te&&(i.clearStencil(Te),on=Te)},reset:function(){F=!1,mt=null,J=null,et=null,bt=null,vt=null,ne=null,Oe=null,on=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,y=null,M=null,_=null,T=null,w=null,E=new Ut(0,0,0),P=0,b=!1,S=null,C=null,U=null,D=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=K>=2);let Q=null,rt={},gt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Kt=new ye().fromArray(gt),Z=new ye().fromArray(zt);function nt(F,mt,J,et){let bt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(F,vt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<J;ne++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(mt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return vt}let At={};At[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ks),he(!1),ce(zu),ft(i.CULL_FACE),k(li);function ft(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Vt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function dt(F,mt){return u[F]!==mt?(i.bindFramebuffer(F,mt),u[F]=mt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function _t(F,mt){let J=d,et=!1;if(F){J=f.get(mt),J===void 0&&(J=[],f.set(mt,J));let bt=F.textures;if(J.length!==bt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,ne=bt.length;vt<ne;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=bt.length,et=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,et=!0);et&&i.drawBuffers(J)}function Mt(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let ct={[Ti]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};ct[Ip]=i.MIN,ct[Lp]=i.MAX;let Zt={[Dh]:i.ZERO,[Dp]:i.ONE,[Up]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[Js]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function k(F,mt,J,et,bt,vt,ne,Oe,on,Te){if(F===li){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),F!==Lh){if(F!==x||Te!==b){if((p!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,_=Ti),Te)switch(F){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,M=null,T=null,w=null,E.set(0,0,0),P=0,x=F,b=Te}return}bt=bt||mt,vt=vt||J,ne=ne||et,(mt!==p||bt!==_)&&(i.blendEquationSeparate(ct[mt],ct[bt]),p=mt,_=bt),(J!==y||et!==M||vt!==T||ne!==w)&&(i.blendFuncSeparate(Zt[J],Zt[et],Zt[vt],Zt[ne]),y=J,M=et,T=vt,w=ne),(Oe.equals(E)===!1||on!==P)&&(i.blendColor(Oe.r,Oe.g,Oe.b,on),E.copy(Oe),P=on),x=F,b=!1}function Qe(F,mt){F.side===Ae?Vt(i.CULL_FACE):ft(i.CULL_FACE);let J=F.side===hn;mt&&(J=!J),he(J),F.blending===Xs&&F.transparent===!1?k(li):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;o.setTest(et),et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function ce(F){F!==Ep?(ft(i.CULL_FACE),F!==C&&(F===zu?i.cullFace(i.BACK):F===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),C=F}function Xt(F){F!==U&&(V&&i.lineWidth(F),U=F)}function ae(F,mt,J){F?(ft(i.POLYGON_OFFSET_FILL),(D!==mt||N!==J)&&(i.polygonOffset(mt,J),D=mt,N=J)):Vt(i.POLYGON_OFFSET_FILL)}function Dt(F){F?ft(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+H-1),Q!==F&&(i.activeTexture(F),Q=F)}function A(F,mt,J){J===void 0&&(Q===null?J=i.TEXTURE0+H-1:J=Q);let et=rt[J];et===void 0&&(et={type:void 0,texture:void 0},rt[J]=et),(et.type!==F||et.texture!==mt)&&(Q!==J&&(i.activeTexture(J),Q=J),i.bindTexture(F,mt||At[F]),et.type=F,et.texture=mt)}function G(){let F=rt[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(F){Kt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Kt.copy(F))}function Pt(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function de(F,mt){let J=c.get(mt);J===void 0&&(J=new WeakMap,c.set(mt,J));let et=J.get(F);et===void 0&&(et=i.getUniformBlockIndex(mt,F.name),J.set(F,et))}function oe(F,mt){let et=c.get(mt).get(F);l.get(mt)!==et&&(i.uniformBlockBinding(mt,et,F.__bindingPointIndex),l.set(mt,et))}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,rt={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,y=null,M=null,_=null,T=null,w=null,E=new Ut(0,0,0),P=0,b=!1,S=null,C=null,U=null,D=null,N=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Vt,bindFramebuffer:dt,drawBuffers:_t,useProgram:Mt,setBlending:k,setMaterial:Qe,setFlipSided:he,setCullFace:ce,setLineWidth:Xt,setPolygonOffset:ae,setScissorTest:Dt,activeTexture:I,bindTexture:A,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:Rt,texImage3D:Yt,updateUBOMapping:de,uniformBlockBinding:oe,texStorage2D:pe,texStorage3D:at,texSubImage2D:j,texSubImage3D:Ht,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Qt,viewport:Pt,reset:Ie}}function Ff(i,t,e,n){let s=j1(n);switch(e){case hd:return i*t;case fd:return i*t;case dd:return i*t*2;case zh:return i*t/s.components*s.byteLength;case kh:return i*t/s.components*s.byteLength;case pd:return i*t*2/s.components*s.byteLength;case Bh:return i*t*2/s.components*s.byteLength;case ud:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Oh:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case _c:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case so:case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case md:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j1(i){switch(i){case Ci:case od:return{byteLength:1,components:1};case Gr:case ld:case Dn:return{byteLength:2,components:1};case Nh:case Fh:return{byteLength:2,components:4};case Ri:case Uh:case ti:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function tv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):qr("canvas")}function g(I,A,G){let tt=1,it=Dt(I);if((it.width>G||it.height>G)&&(tt=G/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(tt*it.width),Ht=Math.floor(tt*it.height);u===void 0&&(u=m(j,Ht));let xt=A?m(j,Ht):u;return xt.width=j,xt.height=Ht,xt.getContext("2d").drawImage(I,0,0,j,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Ht+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function x(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,G,tt,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=A;if(A===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),A===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),A===i.RGBA){let Ht=it?Vo:me.getTransfer(tt);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Ht===Ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(I,A){let G;return I?A===null||A===Ri||A===tr?G=i.DEPTH24_STENCIL8:A===ti?G=i.DEPTH32F_STENCIL8:A===Gr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ri||A===tr?G=i.DEPTH_COMPONENT24:A===ti?G=i.DEPTH_COMPONENT32F:A===Gr&&(G=i.DEPTH_COMPONENT16),G}function T(I,A){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pn&&I.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),P(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),S(A)}function P(I){let A=n.get(I);if(A.__webglInit===void 0)return;let G=I.source,tt=f.get(G);if(tt){let it=tt[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(I),Object.keys(tt).length===0&&f.delete(G)}n.remove(I)}function b(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let G=I.source,tt=f.get(G);delete tt[A.__cacheKey],a.memory.textures--}function S(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let it=0;it<A.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=I.textures;for(let tt=0,it=G.length;tt<it;tt++){let j=n.get(G[tt]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[tt])}n.remove(I)}let C=0;function U(){C=0}function D(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function N(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){let G=n.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,I,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function V(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Z(G,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function K(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Z(G,I,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function z(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){nt(G,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Q={[Wi]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},rt={[Pn]:i.NEAREST,[e0]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},gt={[s0]:i.NEVER,[h0]:i.ALWAYS,[r0]:i.LESS,[xd]:i.LEQUAL,[a0]:i.EQUAL,[c0]:i.GEQUAL,[o0]:i.GREATER,[l0]:i.NOTEQUAL};function zt(I,A){if(A.type===ti&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===xn||A.magFilter===wl||A.magFilter===Ta||A.magFilter===oi||A.minFilter===xn||A.minFilter===wl||A.minFilter===Ta||A.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,rt[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,rt[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pn||A.minFilter!==Ta&&A.minFilter!==oi||A.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Kt(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let tt=A.source,it=f.get(tt);it===void 0&&(it={},f.set(tt,it));let j=N(A);if(j!==I.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[j].usedTimes++;let Ht=it[I.__cacheKey];Ht!==void 0&&(it[I.__cacheKey].usedTimes--,Ht.usedTimes===0&&b(A)),I.__cacheKey=j,I.__webglTexture=it[j].texture}return G}function Z(I,A,G){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);let it=Kt(I,A),j=A.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+G);let Ht=n.get(j);if(j.version!==Ht.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let xt=me.getPrimaries(me.workingColorSpace),Et=A.colorSpace===jn?null:me.getPrimaries(A.colorSpace),pe=A.colorSpace===jn||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let at=g(A.image,!1,s.maxTextureSize);at=ae(A,at);let Rt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),Qt=M(A.internalFormat,Rt,Yt,A.colorSpace,A.isVideoTexture);zt(tt,A);let Pt,de=A.mipmaps,oe=A.isVideoTexture!==!0,Ie=Ht.__version===void 0||it===!0,F=j.dataReady,mt=T(A,at);if(A.isDepthTexture)Qt=_(A.format===er,A.type),Ie&&(oe?e.texStorage2D(i.TEXTURE_2D,1,Qt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Qt,at.width,at.height,0,Rt,Yt,null));else if(A.isDataTexture)if(de.length>0){oe&&Ie&&e.texStorage2D(i.TEXTURE_2D,mt,Qt,de[0].width,de[0].height);for(let J=0,et=de.length;J<et;J++)Pt=de[J],oe?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Pt.width,Pt.height,Rt,Yt,Pt.data):e.texImage2D(i.TEXTURE_2D,J,Qt,Pt.width,Pt.height,0,Rt,Yt,Pt.data);A.generateMipmaps=!1}else oe?(Ie&&e.texStorage2D(i.TEXTURE_2D,mt,Qt,at.width,at.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Rt,Yt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,at.width,at.height,0,Rt,Yt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&Ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Qt,de[0].width,de[0].height,at.depth);for(let J=0,et=de.length;J<et;J++)if(Pt=de[J],A.format!==vn)if(Rt!==null)if(oe){if(F)if(A.layerUpdates.size>0){let bt=Ff(Pt.width,Pt.height,A.format,A.type);for(let vt of A.layerUpdates){let ne=Pt.data.subarray(vt*bt/Pt.data.BYTES_PER_ELEMENT,(vt+1)*bt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,Pt.width,Pt.height,1,Rt,ne)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Pt.width,Pt.height,at.depth,Rt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Qt,Pt.width,Pt.height,at.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Pt.width,Pt.height,at.depth,Rt,Yt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Qt,Pt.width,Pt.height,at.depth,0,Rt,Yt,Pt.data)}else{oe&&Ie&&e.texStorage2D(i.TEXTURE_2D,mt,Qt,de[0].width,de[0].height);for(let J=0,et=de.length;J<et;J++)Pt=de[J],A.format!==vn?Rt!==null?oe?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Pt.width,Pt.height,Rt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Pt.width,Pt.height,Rt,Yt,Pt.data):e.texImage2D(i.TEXTURE_2D,J,Qt,Pt.width,Pt.height,0,Rt,Yt,Pt.data)}else if(A.isDataArrayTexture)if(oe){if(Ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Qt,at.width,at.height,at.depth),F)if(A.layerUpdates.size>0){let J=Ff(at.width,at.height,A.format,A.type);for(let et of A.layerUpdates){let bt=at.data.subarray(et*J/at.data.BYTES_PER_ELEMENT,(et+1)*J/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Rt,Yt,bt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Rt,Yt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,at.width,at.height,at.depth,0,Rt,Yt,at.data);else if(A.isData3DTexture)oe?(Ie&&e.texStorage3D(i.TEXTURE_3D,mt,Qt,at.width,at.height,at.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Rt,Yt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,at.width,at.height,at.depth,0,Rt,Yt,at.data);else if(A.isFramebufferTexture){if(Ie)if(oe)e.texStorage2D(i.TEXTURE_2D,mt,Qt,at.width,at.height);else{let J=at.width,et=at.height;for(let bt=0;bt<mt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Qt,J,et,0,Rt,Yt,null),J>>=1,et>>=1}}else if(de.length>0){if(oe&&Ie){let J=Dt(de[0]);e.texStorage2D(i.TEXTURE_2D,mt,Qt,J.width,J.height)}for(let J=0,et=de.length;J<et;J++)Pt=de[J],oe?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt,Yt,Pt):e.texImage2D(i.TEXTURE_2D,J,Qt,Rt,Yt,Pt);A.generateMipmaps=!1}else if(oe){if(Ie){let J=Dt(at);e.texStorage2D(i.TEXTURE_2D,mt,Qt,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Yt,at)}else e.texImage2D(i.TEXTURE_2D,0,Qt,Rt,Yt,at);x(A)&&p(tt),Ht.__version=j.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function nt(I,A,G){if(A.image.length!==6)return;let tt=Kt(I,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let j=n.get(it);if(it.version!==j.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let Ht=me.getPrimaries(me.workingColorSpace),xt=A.colorSpace===jn?null:me.getPrimaries(A.colorSpace),Et=A.colorSpace===jn||Ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let pe=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,Rt=[];for(let et=0;et<6;et++)!pe&&!at?Rt[et]=g(A.image[et],!0,s.maxCubemapSize):Rt[et]=at?A.image[et].image:A.image[et],Rt[et]=ae(A,Rt[et]);let Yt=Rt[0],Qt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),de=M(A.internalFormat,Qt,Pt,A.colorSpace),oe=A.isVideoTexture!==!0,Ie=j.__version===void 0||tt===!0,F=it.dataReady,mt=T(A,Yt);zt(i.TEXTURE_CUBE_MAP,A);let J;if(pe){oe&&Ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,de,Yt.width,Yt.height);for(let et=0;et<6;et++){J=Rt[et].mipmaps;for(let bt=0;bt<J.length;bt++){let vt=J[bt];A.format!==vn?Qt!==null?oe?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,vt.width,vt.height,Qt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,de,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,vt.width,vt.height,Qt,Pt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,de,vt.width,vt.height,0,Qt,Pt,vt.data)}}}else{if(J=A.mipmaps,oe&&Ie){J.length>0&&mt++;let et=Dt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,de,et.width,et.height)}for(let et=0;et<6;et++)if(at){oe?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt[et].width,Rt[et].height,Qt,Pt,Rt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,de,Rt[et].width,Rt[et].height,0,Qt,Pt,Rt[et].data);for(let bt=0;bt<J.length;bt++){let ne=J[bt].image[et].image;oe?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,ne.width,ne.height,Qt,Pt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,de,ne.width,ne.height,0,Qt,Pt,ne.data)}}else{oe?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Qt,Pt,Rt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,de,Qt,Pt,Rt[et]);for(let bt=0;bt<J.length;bt++){let vt=J[bt];oe?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Qt,Pt,vt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,de,Qt,Pt,vt.image[et])}}}x(A)&&p(i.TEXTURE_CUBE_MAP),j.__version=it.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function At(I,A,G,tt,it,j){let Ht=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),Et=M(G.internalFormat,Ht,xt,G.colorSpace),pe=n.get(A),at=n.get(G);if(at.__renderTarget=A,!pe.__hasExternalTextures){let Rt=Math.max(1,A.width>>j),Yt=Math.max(1,A.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Et,Rt,Yt,A.depth,0,Ht,xt,null):e.texImage2D(it,j,Et,Rt,Yt,0,Ht,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ce(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,at.__webglTexture,0,he(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,at.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(I,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let tt=A.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,j=_(A.stencilBuffer,it),Ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=he(A);ce(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,j,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,I)}else{let tt=A.textures;for(let it=0;it<tt.length;it++){let j=tt[it],Ht=r.convert(j.format,j.colorSpace),xt=r.convert(j.type),Et=M(j.internalFormat,Ht,xt,j.colorSpace),pe=he(A);G&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Et,A.width,A.height):ce(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let it=tt.__webglTexture,j=he(A);if(A.depthTexture.format===Ys)ce(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===er)ce(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function dt(I){let A=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=tt}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Vt(A.__webglFramebuffer,I)}else if(G){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),ft(A.__webglDepthbuffer[tt],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ft(A.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,A,G){let tt=n.get(I);A!==void 0&&At(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&dt(I)}function Mt(I){let A=I.texture,G=n.get(I),tt=n.get(A);I.addEventListener("dispose",E);let it=I.textures,j=I.isWebGLCubeRenderTarget===!0,Ht=it.length>1;if(Ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Et=0;Et<A.mipmaps.length;Et++)G.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else G.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)G.__webglFramebuffer[xt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let xt=0,Et=it.length;xt<Et;xt++){let pe=n.get(it[xt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ce(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){let Et=it[xt];G.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let pe=r.convert(Et.format,Et.colorSpace),at=r.convert(Et.type),Rt=M(Et.internalFormat,pe,at,Et.colorSpace,I.isXRRenderTarget===!0),Yt=he(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Rt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)At(G.__webglFramebuffer[xt][Et],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else At(G.__webglFramebuffer[xt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);x(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let xt=0,Et=it.length;xt<Et;xt++){let pe=it[xt],at=n.get(pe);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),zt(i.TEXTURE_2D,pe),At(G.__webglFramebuffer,I,pe,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),x(pe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,tt.__webglTexture),zt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)At(G.__webglFramebuffer[Et],I,A,i.COLOR_ATTACHMENT0,xt,Et);else At(G.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,xt,0);x(A)&&p(xt),e.unbindTexture()}I.depthBuffer&&dt(I)}function ct(I){let A=I.textures;for(let G=0,tt=A.length;G<tt;G++){let it=A[G];if(x(it)){let j=y(I),Ht=n.get(it).__webglTexture;e.bindTexture(j,Ht),p(j),e.unbindTexture()}}}let Zt=[],k=[];function Qe(I){if(I.samples>0){if(ce(I)===!1){let A=I.textures,G=I.width,tt=I.height,it=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(I),xt=A.length>1;if(xt)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Et]);let pe=n.get(A[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,it,i.NEAREST),l===!0&&(Zt.length=0,k.length=0,Zt.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Zt.push(j),k.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Et]);let pe=n.get(A[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function he(I){return Math.min(s.maxSamples,I.samples)}function ce(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xt(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ae(I,A){let G=I.colorSpace,tt=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==$i&&G!==jn&&(me.getTransfer(G)===Ee?(tt!==vn||it!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=_t,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ce}function ev(i,t){function e(n,s=jn){let r,a=me.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.BYTE;if(n===ld)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Uh)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===ud)return i.RGB;if(n===vn)return i.RGBA;if(n===fd)return i.LUMINANCE;if(n===dd)return i.LUMINANCE_ALPHA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===zh)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===pd)return i.RG;if(n===Bh)return i.RG_INTEGER;if(n===Oh)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===yc||n===_c||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Sc)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===Bc||n===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===so)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===md||n===Vc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ih=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},nv={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=new sh,x=e.getContextAttributes(),p=null,y=null,M=[],_=[],T=new st,w=null,E=new rn;E.viewport=new ye;let P=new rn;P.viewport=new ye;let b=[E,P],S=new ih,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Br,M[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Br,M[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Br,M[Z]=nt),nt.getHandSpace()};function D(Z){let nt=_.indexOf(Z.inputSource);if(nt===-1)return;let At=M[nt];At!==void 0&&(At.update(Z.inputSource,Z.frame,c||a),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<M.length;Z++){let nt=_[Z];nt!==null&&(_[Z]=null,M[Z].disconnect(nt))}C=null,U=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let nt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ge(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let nt=null,At=null,ft=null;x.depth&&(ft=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=x.stencil?er:Ys,At=x.stencil?tr:Ri);let Vt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ge(f.textureWidth,f.textureHeight,{format:vn,type:Ci,depthTexture:new rr(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Z){for(let nt=0;nt<Z.removed.length;nt++){let At=Z.removed[nt],ft=_.indexOf(At);ft>=0&&(_[ft]=null,M[ft].disconnect(At))}for(let nt=0;nt<Z.added.length;nt++){let At=Z.added[nt],ft=_.indexOf(At);if(ft===-1){for(let dt=0;dt<M.length;dt++)if(dt>=_.length){_.push(At),ft=dt;break}else if(_[dt]===null){_[dt]=At,ft=dt;break}if(ft===-1)break}let Vt=M[ft];Vt&&Vt.connect(At)}}let V=new L,K=new L;function z(Z,nt,At){V.setFromMatrixPosition(nt.matrixWorld),K.setFromMatrixPosition(At.matrixWorld);let ft=V.distanceTo(K),Vt=nt.projectionMatrix.elements,dt=At.projectionMatrix.elements,_t=Vt[14]/(Vt[10]-1),Mt=Vt[14]/(Vt[10]+1),ct=(Vt[9]+1)/Vt[5],Zt=(Vt[9]-1)/Vt[5],k=(Vt[8]-1)/Vt[0],Qe=(dt[8]+1)/dt[0],he=_t*k,ce=_t*Qe,Xt=ft/(-k+Qe),ae=Xt*-k;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ae),Z.translateZ(Xt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Vt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Dt=_t+Xt,I=Mt+Xt,A=he-ae,G=ce+(ft-ae),tt=ct*Mt/I*Dt,it=Zt*Mt/I*Dt;Z.projectionMatrix.makePerspective(A,G,tt,it,Dt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,At=Z.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),S.near=P.near=E.near=nt,S.far=P.far=E.far=At,(C!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,U=S.far),E.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,S.layers.mask=E.layers.mask|P.layers.mask;let ft=Z.parent,Vt=S.cameras;Q(S,ft);for(let dt=0;dt<Vt.length;dt++)Q(Vt[dt],ft);Vt.length===2?z(S,E,P):S.projectionMatrix.copy(E.projectionMatrix),rt(Z,S,ft)};function rt(Z,nt,At){At===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=lo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let gt=null;function zt(Z,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ft=!1;At.length!==S.cameras.length&&(S.cameras.length=0,ft=!0);for(let dt=0;dt<At.length;dt++){let _t=At[dt],Mt=null;if(d!==null)Mt=d.getViewport(_t);else{let Zt=u.getViewSubImage(f,_t);Mt=Zt.viewport,dt===0&&(t.setRenderTargetTextures(y,Zt.colorTexture,f.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(y))}let ct=b[dt];ct===void 0&&(ct=new rn,ct.layers.enable(dt),ct.viewport=new ye,b[dt]=ct),ct.matrix.fromArray(_t.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(_t.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),dt===0&&(S.matrix.copy(ct.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ft===!0&&S.cameras.push(ct)}let Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){let dt=u.getDepthInformation(At[0]);dt&&dt.isValid&&dt.texture&&g.init(t,dt,s.renderState)}}for(let At=0;At<M.length;At++){let ft=_[At],Vt=M[At];ft!==null&&Vt!==void 0&&Vt.update(ft,nt,c||a)}gt&&gt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Kt=new Md;Kt.setAnimationLoop(zt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},hs=new yn,rv=new qt;function av(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,_d(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,y,M):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===hn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===hn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(x.envMap.value=M,hs.copy(_),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),x.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(hs)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,M){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=M*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let M=u();y.__bindingPointIndex=M;let _=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=_.length;w<E;w++){let P=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,S=P.length;b<S;b++){let C=P[b];if(d(C,w,b,T)===!0){let U=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],N=0;for(let H=0;H<D.length;H++){let V=D[H],K=g(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,U+N,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,_,T){let w=y.value,E=M+"_"+_;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let P=T[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return T[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function m(y){let M=y.uniforms,_=0,T=16;for(let E=0,P=M.length;E<P;E++){let b=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,C=b.length;S<C;S++){let U=b[S],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,H=D.length;N<H;N++){let V=D[N],K=g(V),z=_%T,Q=z%K.boundary,rt=z+Q;_+=Q,rt!==0&&T-rt<K.storage&&(_+=T-rt),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=K.storage}}}let w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function g(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function x(y){let M=y.target;M.removeEventListener("dispose",x);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xo=class{constructor(t={}){let{canvas:e=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=ci,this.toneMappingExposure=1;let _=this,T=!1,w=0,E=0,P=null,b=-1,S=null,C=new ye,U=new ye,D=null,N=new Ut(0),H=0,V=e.width,K=e.height,z=1,Q=null,rt=null,gt=new ye(0,0,V,K),zt=new ye(0,0,V,K),Kt=!1,Z=new Xr,nt=!1,At=!1,ft=new qt,Vt=new qt,dt=new L,_t=new ye,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Zt(){return P===null?z:1}let k=n;function Qe(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){let B="webgl2";if(k=Qe(B,R),k===null)throw Qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let he,ce,Xt,ae,Dt,I,A,G,tt,it,j,Ht,xt,Et,pe,at,Rt,Yt,Qt,Pt,de,oe,Ie,F;function mt(){he=new Sx(k),he.init(),oe=new ev(k,he),ce=new xx(k,he,t,oe),Xt=new Q1(k,he),ce.reverseDepthBuffer&&f&&Xt.buffers.depth.setReversed(!0),ae=new Ax(k),Dt=new B1,I=new tv(k,he,Xt,Dt,ce,oe,ae),A=new yx(_),G=new bx(_),tt=new D0(k),Ie=new mx(k,tt),it=new wx(k,tt,ae,Ie),j=new Cx(k,it,tt,ae),Qt=new Ex(k,ce,I),at=new vx(Dt),Ht=new k1(_,A,G,he,ce,Ie,at),xt=new av(_,Dt),Et=new V1,pe=new Y1(he),Yt=new px(_,A,G,Xt,j,d,l),Rt=new J1(_,j,ce),F=new ov(k,ae,ce,Xt),Pt=new gx(k,he,ae),de=new Tx(k,he,ae),ae.programs=Ht.programs,_.capabilities=ce,_.extensions=he,_.properties=Dt,_.renderLists=Et,_.shadowMap=Rt,_.state=Xt,_.info=ae}mt();let J=new rh(_,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(V,K,!1))},this.getSize=function(R){return R.set(V,K)},this.setSize=function(R,B,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,K=B,e.width=Math.floor(R*z),e.height=Math.floor(B*z),q===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(V*z,K*z).floor()},this.setDrawingBufferSize=function(R,B,q){V=R,K=B,z=q,e.width=Math.floor(R*q),e.height=Math.floor(B*q),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,B,q,X){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,B,q,X),Xt.viewport(C.copy(gt).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(zt)},this.setScissor=function(R,B,q,X){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,B,q,X),Xt.scissor(U.copy(zt).multiplyScalar(z).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){Xt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,B=!0,q=!0){let X=0;if(R){let O=!1;if(P!==null){let lt=P.texture.format;O=lt===Oh||lt===Bh||lt===kh}if(O){let lt=P.texture.type,yt=lt===Ci||lt===Ri||lt===Gr||lt===tr||lt===Nh||lt===Fh,kt=Yt.getClearColor(),Bt=Yt.getClearAlpha(),jt=kt.r,ie=kt.g,Ot=kt.b;yt?(m[0]=jt,m[1]=ie,m[2]=Ot,m[3]=Bt,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=jt,g[1]=ie,g[2]=Ot,g[3]=Bt,k.clearBufferiv(k.COLOR,0,g))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT),q&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Et.dispose(),pe.dispose(),Dt.dispose(),A.dispose(),G.dispose(),j.dispose(),Ie.dispose(),F.dispose(),Ht.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ru),J.removeEventListener("sessionend",Pu),ss.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=ae.autoReset,B=Rt.enabled,q=Rt.autoUpdate,X=Rt.needsUpdate,O=Rt.type;mt(),ae.autoReset=R,Rt.enabled=B,Rt.autoUpdate=q,Rt.needsUpdate=X,Rt.type=O}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let B=R.target;B.removeEventListener("dispose",ne),Oe(B)}function Oe(R){on(R),Dt.remove(R)}function on(R){let B=Dt.get(R).programs;B!==void 0&&(B.forEach(function(q){Ht.releaseProgram(q)}),R.isShaderMaterial&&Ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,q,X,O,lt){B===null&&(B=Mt);let yt=O.isMesh&&O.matrixWorld.determinant()<0,kt=wp(R,B,q,X,O);Xt.setMaterial(X,yt);let Bt=q.index,jt=1;if(X.wireframe===!0){if(Bt=it.getWireframeAttribute(q),Bt===void 0)return;jt=2}let ie=q.drawRange,Ot=q.attributes.position,ge=ie.start*jt,Le=(ie.start+ie.count)*jt;lt!==null&&(ge=Math.max(ge,lt.start*jt),Le=Math.min(Le,(lt.start+lt.count)*jt)),Bt!==null?(ge=Math.max(ge,0),Le=Math.min(Le,Bt.count)):Ot!=null&&(ge=Math.max(ge,0),Le=Math.min(Le,Ot.count));let Ne=Le-ge;if(Ne<0||Ne===1/0)return;Ie.setup(O,X,kt,q,Bt);let mn,Me=Pt;if(Bt!==null&&(mn=tt.get(Bt),Me=de,Me.setIndex(mn)),O.isMesh)X.wireframe===!0?(Xt.setLineWidth(X.wireframeLinewidth*Zt()),Me.setMode(k.LINES)):Me.setMode(k.TRIANGLES);else if(O.isLine){let Gt=X.linewidth;Gt===void 0&&(Gt=1),Xt.setLineWidth(Gt*Zt()),O.isLineSegments?Me.setMode(k.LINES):O.isLineLoop?Me.setMode(k.LINE_LOOP):Me.setMode(k.LINE_STRIP)}else O.isPoints?Me.setMode(k.POINTS):O.isSprite&&Me.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Gt=O._multiDrawStarts,xi=O._multiDrawCounts,be=O._multiDrawCount,Zn=Bt?tt.get(Bt).bytesPerElement:1,Rs=Dt.get(X).currentProgram.getUniforms();for(let En=0;En<be;En++)Rs.setValue(k,"_gl_DrawID",En),Me.render(Gt[En]/Zn,xi[En])}else if(O.isInstancedMesh)Me.renderInstances(ge,Ne,O.count);else if(q.isInstancedBufferGeometry){let Gt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xi=Math.min(q.instanceCount,Gt);Me.renderInstances(ge,Ne,xi)}else Me.render(ge,Ne)};function Te(R,B,q){R.transparent===!0&&R.side===Ae&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,wa(R,B,q),R.side=Gi,R.needsUpdate=!0,wa(R,B,q),R.side=Ae):wa(R,B,q)}this.compile=function(R,B,q=null){q===null&&(q=R),p=pe.get(q),p.init(B),M.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==q&&R.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){let kt=lt[yt];Te(kt,q,O),X.add(kt)}else Te(lt,q,O),X.add(lt)}),M.pop(),p=null,X},this.compileAsync=function(R,B,q=null){let X=this.compile(R,B,q);return new Promise(O=>{function lt(){if(X.forEach(function(yt){Dt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){O(R);return}setTimeout(lt,10)}he.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let $n=null;function gi(R){$n&&$n(R)}function Ru(){ss.stop()}function Pu(){ss.start()}let ss=new Md;ss.setAnimationLoop(gi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(R){$n=R,J.setAnimationLoop(R),R===null?ss.stop():ss.start()},J.addEventListener("sessionstart",Ru),J.addEventListener("sessionend",Pu),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,B,P),p=pe.get(R,M.length),p.init(B),M.push(p),Vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Vt),At=this.localClippingEnabled,nt=at.init(this.clippingPlanes,At),x=Et.get(R,y.length),x.init(),y.push(x),J.enabled===!0&&J.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&Sl(lt,B,-1/0,_.sortObjects)}Sl(R,B,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Q,rt),ct=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ct&&Yt.addToRenderList(x,R),this.info.render.frame++,nt===!0&&at.beginShadows();let q=p.state.shadowsArray;Rt.render(q,R,B),nt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=x.opaque,O=x.transmissive;if(p.setupLights(),B.isArrayCamera){let lt=B.cameras;if(O.length>0)for(let yt=0,kt=lt.length;yt<kt;yt++){let Bt=lt[yt];Lu(X,O,R,Bt)}ct&&Yt.render(R);for(let yt=0,kt=lt.length;yt<kt;yt++){let Bt=lt[yt];Iu(x,R,Bt,Bt.viewport)}}else O.length>0&&Lu(X,O,R,B),ct&&Yt.render(R),Iu(x,R,B);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(_,R,B),Ie.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],nt===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function Sl(R,B,q,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){X&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Vt);let yt=j.update(R),kt=R.material;kt.visible&&x.push(R,yt,kt,q,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let yt=j.update(R),kt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),_t.copy(yt.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(Vt)),Array.isArray(kt)){let Bt=yt.groups;for(let jt=0,ie=Bt.length;jt<ie;jt++){let Ot=Bt[jt],ge=kt[Ot.materialIndex];ge&&ge.visible&&x.push(R,yt,ge,q,_t.z,Ot)}}else kt.visible&&x.push(R,yt,kt,q,_t.z,null)}}let lt=R.children;for(let yt=0,kt=lt.length;yt<kt;yt++)Sl(lt[yt],B,q,X)}function Iu(R,B,q,X){let O=R.opaque,lt=R.transmissive,yt=R.transparent;p.setupLightsView(q),nt===!0&&at.setGlobalState(_.clippingPlanes,q),X&&Xt.viewport(C.copy(X)),O.length>0&&Sa(O,B,q),lt.length>0&&Sa(lt,B,q),yt.length>0&&Sa(yt,B,q),Xt.buffers.depth.setTest(!0),Xt.buffers.depth.setMask(!0),Xt.buffers.color.setMask(!0),Xt.setPolygonOffset(!1)}function Lu(R,B,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ge(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Dn:Ci,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let lt=p.state.transmissionRenderTarget[X.id],yt=X.viewport||C;lt.setSize(yt.z,yt.w);let kt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(N),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ct&&Yt.render(q);let Bt=_.toneMapping;_.toneMapping=ci;let jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&at.setGlobalState(_.clippingPlanes,X),Sa(R,q,X),I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt),he.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ot=0,ge=B.length;Ot<ge;Ot++){let Le=B[Ot],Ne=Le.object,mn=Le.geometry,Me=Le.material,Gt=Le.group;if(Me.side===Ae&&Ne.layers.test(X.layers)){let xi=Me.side;Me.side=hn,Me.needsUpdate=!0,Du(Ne,q,X,mn,Me,Gt),Me.side=xi,Me.needsUpdate=!0,ie=!0}}ie===!0&&(I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt))}_.setRenderTarget(kt),_.setClearColor(N,H),jt!==void 0&&(X.viewport=jt),_.toneMapping=Bt}function Sa(R,B,q){let X=B.isScene===!0?B.overrideMaterial:null;for(let O=0,lt=R.length;O<lt;O++){let yt=R[O],kt=yt.object,Bt=yt.geometry,jt=X===null?yt.material:X,ie=yt.group;kt.layers.test(q.layers)&&Du(kt,B,q,Bt,jt,ie)}}function Du(R,B,q,X,O,lt){R.onBeforeRender(_,B,q,X,O,lt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(_,B,q,X,R,lt),O.transparent===!0&&O.side===Ae&&O.forceSinglePass===!1?(O.side=hn,O.needsUpdate=!0,_.renderBufferDirect(q,B,X,O,R,lt),O.side=Gi,O.needsUpdate=!0,_.renderBufferDirect(q,B,X,O,R,lt),O.side=Ae):_.renderBufferDirect(q,B,X,O,R,lt),R.onAfterRender(_,B,q,X,O,lt)}function wa(R,B,q){B.isScene!==!0&&(B=Mt);let X=Dt.get(R),O=p.state.lights,lt=p.state.shadowsArray,yt=O.state.version,kt=Ht.getParameters(R,O.state,lt,B,q),Bt=Ht.getProgramCacheKey(kt),jt=X.programs;X.environment=R.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(R.isMeshStandardMaterial?G:A).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",ne),jt=new Map,X.programs=jt);let ie=jt.get(Bt);if(ie!==void 0){if(X.currentProgram===ie&&X.lightsStateVersion===yt)return Nu(R,kt),ie}else kt.uniforms=Ht.getUniforms(R),R.onBeforeCompile(kt,_),ie=Ht.acquireProgram(kt,Bt),jt.set(Bt,ie),X.uniforms=kt.uniforms;let Ot=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=at.uniform),Nu(R,kt),X.needsLights=Ap(R),X.lightsStateVersion=yt,X.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=ie,X.uniformsList=null,ie}function Uu(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Zs.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Nu(R,B){let q=Dt.get(R);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function wp(R,B,q,X,O){B.isScene!==!0&&(B=Mt),I.resetTextureUnits();let lt=B.fog,yt=X.isMeshStandardMaterial?B.environment:null,kt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$i,Bt=(X.isMeshStandardMaterial?G:A).get(X.envMap||yt),jt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ie=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!q.morphAttributes.position,ge=!!q.morphAttributes.normal,Le=!!q.morphAttributes.color,Ne=ci;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ne=_.toneMapping);let mn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=mn!==void 0?mn.length:0,Gt=Dt.get(X),xi=p.state.lights;if(nt===!0&&(At===!0||R!==S)){let On=R===S&&X.id===b;at.setState(X,R,On)}let be=!1;X.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==xi.state.version||Gt.outputColorSpace!==kt||O.isBatchedMesh&&Gt.batching===!1||!O.isBatchedMesh&&Gt.batching===!0||O.isBatchedMesh&&Gt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Gt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Gt.instancing===!1||!O.isInstancedMesh&&Gt.instancing===!0||O.isSkinnedMesh&&Gt.skinning===!1||!O.isSkinnedMesh&&Gt.skinning===!0||O.isInstancedMesh&&Gt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Gt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Gt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Gt.instancingMorph===!1&&O.morphTexture!==null||Gt.envMap!==Bt||X.fog===!0&&Gt.fog!==lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==at.numPlanes||Gt.numIntersection!==at.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==ie||Gt.morphTargets!==Ot||Gt.morphNormals!==ge||Gt.morphColors!==Le||Gt.toneMapping!==Ne||Gt.morphTargetsCount!==Me)&&(be=!0):(be=!0,Gt.__version=X.version);let Zn=Gt.currentProgram;be===!0&&(Zn=wa(X,B,O));let Rs=!1,En=!1,Ar=!1,Fe=Zn.getUniforms(),si=Gt.uniforms;if(Xt.useProgram(Zn.program)&&(Rs=!0,En=!0,Ar=!0),X.id!==b&&(b=X.id,En=!0),Rs||S!==R){Xt.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),p0(ft),m0(ft),Fe.setValue(k,"projectionMatrix",ft)):Fe.setValue(k,"projectionMatrix",R.projectionMatrix),Fe.setValue(k,"viewMatrix",R.matrixWorldInverse);let Ni=Fe.map.cameraPosition;Ni!==void 0&&Ni.setValue(k,dt.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&Fe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Fe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,En=!0,Ar=!0)}if(O.isSkinnedMesh){Fe.setOptional(k,O,"bindMatrix"),Fe.setOptional(k,O,"bindMatrixInverse");let On=O.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Fe.setValue(k,"boneTexture",On.boneTexture,I))}O.isBatchedMesh&&(Fe.setOptional(k,O,"batchingTexture"),Fe.setValue(k,"batchingTexture",O._matricesTexture,I),Fe.setOptional(k,O,"batchingIdTexture"),Fe.setValue(k,"batchingIdTexture",O._indirectTexture,I),Fe.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&Fe.setValue(k,"batchingColorTexture",O._colorsTexture,I));let Er=q.morphAttributes;if((Er.position!==void 0||Er.normal!==void 0||Er.color!==void 0)&&Qt.update(O,q,Zn),(En||Gt.receiveShadow!==O.receiveShadow)&&(Gt.receiveShadow=O.receiveShadow,Fe.setValue(k,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(si.envMap.value=Bt,si.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(si.envMapIntensity.value=B.environmentIntensity),En&&(Fe.setValue(k,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&Tp(si,Ar),lt&&X.fog===!0&&xt.refreshFogUniforms(si,lt),xt.refreshMaterialUniforms(si,X,z,K,p.state.transmissionRenderTarget[R.id]),Zs.upload(k,Uu(Gt),si,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zs.upload(k,Uu(Gt),si,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Fe.setValue(k,"center",O.center),Fe.setValue(k,"modelViewMatrix",O.modelViewMatrix),Fe.setValue(k,"normalMatrix",O.normalMatrix),Fe.setValue(k,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let On=X.uniformsGroups;for(let Ni=0,Fi=On.length;Ni<Fi;Ni++){let Fu=On[Ni];F.update(Fu,Zn),F.bind(Fu,Zn)}}return Zn}function Tp(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Ap(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,B,q){Dt.get(R.texture).__webglTexture=B,Dt.get(R.depthTexture).__webglTexture=q;let X=Dt.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){let q=Dt.get(R);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,q=0){P=R,w=B,E=q;let X=!0,O=null,lt=!1,yt=!1;if(R){let Bt=Dt.get(R);if(Bt.__useDefaultFramebuffer!==void 0)Xt.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Bt.__hasExternalTextures)I.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ot=R.depthTexture;if(Bt.__boundDepthTexture!==Ot){if(Ot!==null&&Dt.has(Ot)&&(R.width!==Ot.image.width||R.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(yt=!0);let ie=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[B])?O=ie[B][q]:O=ie[B],lt=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?O=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?O=ie[q]:O=ie,C.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else C.copy(gt).multiplyScalar(z).floor(),U.copy(zt).multiplyScalar(z).floor(),D=Kt;if(Xt.bindFramebuffer(k.FRAMEBUFFER,O)&&X&&Xt.drawBuffers(R,O),Xt.viewport(C),Xt.scissor(U),Xt.setScissorTest(D),lt){let Bt=Dt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,q)}else if(yt){let Bt=Dt.get(R.texture),jt=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.__webglTexture,q||0,jt)}b=-1},this.readRenderTargetPixels=function(R,B,q,X,O,lt,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(kt=kt[yt]),kt){Xt.bindFramebuffer(k.FRAMEBUFFER,kt);try{let Bt=R.texture,jt=Bt.format,ie=Bt.type;if(!ce.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&q>=0&&q<=R.height-O&&k.readPixels(B,q,X,O,oe.convert(jt),oe.convert(ie),lt)}finally{let Bt=P!==null?Dt.get(P).__webglFramebuffer:null;Xt.bindFramebuffer(k.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,B,q,X,O,lt,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(kt=kt[yt]),kt){let Bt=R.texture,jt=Bt.format,ie=Bt.type;if(!ce.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-X&&q>=0&&q<=R.height-O){Xt.bindFramebuffer(k.FRAMEBUFFER,kt);let Ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.bufferData(k.PIXEL_PACK_BUFFER,lt.byteLength,k.STREAM_READ),k.readPixels(B,q,X,O,oe.convert(jt),oe.convert(ie),0);let ge=P!==null?Dt.get(P).__webglFramebuffer:null;Xt.bindFramebuffer(k.FRAMEBUFFER,ge);let Le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await d0(k,Le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,lt),k.deleteBuffer(Ot),k.deleteSync(Le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,q=0){R.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);let X=Math.pow(2,-q),O=Math.floor(R.image.width*X),lt=Math.floor(R.image.height*X),yt=B!==null?B.x:0,kt=B!==null?B.y:0;I.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,yt,kt,O,lt),Xt.unbindTexture()},this.copyTextureToTexture=function(R,B,q=null,X=null,O=0){R.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],B=arguments[2],O=arguments[3]||0,q=null);let lt,yt,kt,Bt,jt,ie,Ot,ge,Le,Ne=R.isCompressedTexture?R.mipmaps[O]:R.image;q!==null?(lt=q.max.x-q.min.x,yt=q.max.y-q.min.y,kt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,jt=q.min.y,ie=q.isBox3?q.min.z:0):(lt=Ne.width,yt=Ne.height,kt=Ne.depth||1,Bt=0,jt=0,ie=0),X!==null?(Ot=X.x,ge=X.y,Le=X.z):(Ot=0,ge=0,Le=0);let mn=oe.convert(B.format),Me=oe.convert(B.type),Gt;B.isData3DTexture?(I.setTexture3D(B,0),Gt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Gt=k.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Gt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let xi=k.getParameter(k.UNPACK_ROW_LENGTH),be=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Zn=k.getParameter(k.UNPACK_SKIP_PIXELS),Rs=k.getParameter(k.UNPACK_SKIP_ROWS),En=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ne.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ne.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),k.pixelStorei(k.UNPACK_SKIP_ROWS,jt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ie);let Ar=R.isDataArrayTexture||R.isData3DTexture,Fe=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let si=Dt.get(R),Er=Dt.get(B),On=Dt.get(si.__renderTarget),Ni=Dt.get(Er.__renderTarget);Xt.bindFramebuffer(k.READ_FRAMEBUFFER,On.__webglFramebuffer),Xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Fi=0;Fi<kt;Fi++)Ar&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,O,ie+Fi),R.isDepthTexture?(Fe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(B).__webglTexture,O,Le+Fi),k.blitFramebuffer(Bt,jt,lt,yt,Ot,ge,lt,yt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Fe?k.copyTexSubImage3D(Gt,O,Ot,ge,Le+Fi,Bt,jt,lt,yt):k.copyTexSubImage2D(Gt,O,Ot,ge,Le+Fi,Bt,jt,lt,yt);Xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Fe?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Gt,O,Ot,ge,Le,lt,yt,kt,mn,Me,Ne.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,O,Ot,ge,Le,lt,yt,kt,mn,Ne.data):k.texSubImage3D(Gt,O,Ot,ge,Le,lt,yt,kt,mn,Me,Ne):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,Ot,ge,lt,yt,mn,Me,Ne.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,Ot,ge,Ne.width,Ne.height,mn,Ne.data):k.texSubImage2D(k.TEXTURE_2D,O,Ot,ge,lt,yt,mn,Me,Ne);k.pixelStorei(k.UNPACK_ROW_LENGTH,xi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Zn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Rs),k.pixelStorei(k.UNPACK_SKIP_IMAGES,En),O===0&&B.generateMipmaps&&k.generateMipmap(Gt),Xt.unbindTexture()},this.copyTextureToTexture3D=function(R,B,q=null,X=null,O=0){return R.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,R=arguments[2],B=arguments[3],O=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,q,X,O)},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Xt.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,Xt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}},vo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ms=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zf=new L,kf=new ye,Bf=new ye,lv=new L,Of=new qt,Xa=new L,tc=new In,Vf=new qt,ec=new nr,yo=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(s),t.ray.intersectsSphere(tc)!==!1&&(Vf.copy(s).invert(),ec.copy(t.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ec)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;kf.fromBufferAttribute(s.attributes.skinIndex,t),Bf.fromBufferAttribute(s.attributes.skinWeight,t),zf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Bf.getComponent(r);if(a!==0){let o=kf.getComponent(r);Of.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(lv.copy(zf).applyMatrix4(Of),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},or=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pn,h=Pn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new qt,cv=new qt,_o=class i{constructor(t=[],e=[]){this.uuid=ur(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:cv;Hf.multiplyMatrices(o,e[r]),Hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new or(e,t,t,vn,ti);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Yr),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Yi=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new qt,Gf=new qt,Ya=[],Wf=new hi,hv=new qt,Dr=new le,Ur=new In,Ln=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Wf.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Ur.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Gf.multiplyMatrices(n,Ws),Dr.matrixWorld=Gf,Dr.raycast(t,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,zh,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $r=class extends Pi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mo=new L,bo=new L,qf=new qt,Nr=new nr,$a=new In,nc=new L,Xf=new L,ah=class extends $e{constructor(t=new ue,e=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Mo.fromBufferAttribute(e,s-1),bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Mo.distanceTo(bo);t.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;qf.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),y=h.getX(g+1),M=Za(this,t,Nr,l,p,y);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=Za(this,t,Nr,l,g,x);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){let p=Za(this,t,Nr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=Za(this,t,Nr,l,m-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Za(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Mo.fromBufferAttribute(a,s),bo.fromBufferAttribute(a,r),e.distanceSqToSegment(Mo,bo,nc,Xf)>n)return;nc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nc);if(!(l<t.near||l>t.far))return{distance:l,point:Xf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Yf=new L,$f=new L,So=class extends ah{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yf.fromBufferAttribute(e,s),$f.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yf.distanceTo($f);t.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oh=class extends Pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zf=new qt,lh=new nr,Ja=new In,Ka=new L,wo=class extends $e{constructor(t=new ue,e=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;Zf.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,g=d;m<g;m++){let x=c.getX(m);Ka.fromBufferAttribute(u,x),Jf(Ka,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,g=d;m<g;m++)Ka.fromBufferAttribute(u,m),Jf(Ka,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jf(i,t,e,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<e){let l=new L;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var gs=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new qt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(sn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ch=class extends Zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qa=new L,ic=new Hh,sc=new Hh,rc=new Hh,hh=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),c=Qa);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),ic.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),sc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),rc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function uv(i,t){let e=1-i;return e*e*t}function fv(i,t){return 2*(1-i)*i*t}function dv(i,t){return i*i*t}function Or(i,t,e,n){return uv(i,t)+fv(i,e)+dv(i,n)}function pv(i,t){let e=1-i;return e*e*e*t}function mv(i,t){let e=1-i;return 3*e*e*i*t}function gv(i,t){return 3*(1-i)*i*i*t}function xv(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return pv(i,t)+mv(i,e)+gv(i,n)+xv(i,s)}var To=class extends Gn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uh=class extends Gn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Gn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends Gn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Gn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends Gn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Kf(o,l.x,c.x,h.x,u.x),Kf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Qf=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:hh,CubicBezierCurve:To,CubicBezierCurve3:uh,EllipseCurve:Zr,LineCurve:Ao,LineCurve3:fh,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:dh,SplineCurve:Co}),ph=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qf[s.type]().fromJSON(s))}return this}},mh=class extends ph{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ao(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Eo(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new To(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Zr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gh=class i extends ue{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,f=new st,d=new L,m=new L,g=new L,x=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let y=0;y<=e;y++){let M=n+y*h*s,_=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*T,a.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),o.push(f.x,f.y);let E=l[3*w+0]*_,P=l[3*w+1],b=l[3*w+0]*T;c.push(E,P,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,T=_,w=_+t.length,E=_+t.length+1,P=_+1;r.push(T,w,P),r.push(E,P,w)}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Jr=class i extends gh{constructor(t=1,e=1,n=4,s=8){let r=new mh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},lr=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wn=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function y(){let _=new L,T=new L,w=0,E=(e-t)/n;for(let P=0;P<=r;P++){let b=[],S=P/r,C=S*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,N=D*l+o,H=Math.sin(N),V=Math.cos(N);T.x=C*H,T.y=-S*n+x,T.z=C*V,u.push(T.x,T.y,T.z),_.set(H,E,V).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-S),b.push(m++)}g.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let S=g[b][P],C=g[b+1][P],U=g[b+1][P+1],D=g[b][P+1];(t>0||b!==0)&&(h.push(S,C,D),w+=3),(e>0||b!==r-1)&&(h.push(C,U,D),w+=3)}c.addGroup(p,w,0),p+=w}function M(_){let T=m,w=new st,E=new L,P=0,b=_===!0?t:e,S=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,x*S,0),f.push(0,S,0),d.push(.5,.5),m++;let C=m;for(let U=0;U<=s;U++){let N=U/s*l+o,H=Math.cos(N),V=Math.sin(N);E.x=b*V,E.y=x*S,E.z=b*H,u.push(E.x,E.y,E.z),f.push(0,S,0),w.x=H*.5+.5,w.y=V*.5*S+.5,d.push(w.x,w.y),m++}for(let U=0;U<s;U++){let D=T+U,N=C+U;_===!0?h.push(N,N+1,D):h.push(N+1,N,D),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class i extends Wn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xh=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new L,_=new L,T=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],_),d(e[w+2],T),l(M,_,T,y)}function l(y,M,_,T){let w=T+1,E=[];for(let P=0;P<=w;P++){E[P]=[];let b=y.clone().lerp(_,P/w),S=M.clone().lerp(_,P/w),C=w-P;for(let U=0;U<=C;U++)U===0&&P===w?E[P][U]=b:E[P][U]=b.clone().lerp(S,U/C)}for(let P=0;P<w;P++)for(let b=0;b<2*(w-P)-1;b++){let S=Math.floor(b/2);b%2===0?(f(E[P][S+1]),f(E[P+1][S]),f(E[P][S])):(f(E[P][S+1]),f(E[P+1][S+1]),f(E[P+1][S]))}}function c(y){let M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=x(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(_,1-T)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],T=a[y+4],w=Math.max(M,_,T),E=Math.min(M,_,T);w>.9&&E<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function m(){let y=new L,M=new L,_=new L,T=new L,w=new st,E=new st,P=new st;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),T.copy(y).add(M).add(_).divideScalar(3);let C=x(T);g(w,S+0,y,C),g(E,S+2,M,C),g(P,S+4,_,C)}}function g(y,M,_,T){T<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Po=class i extends xh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Io=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new L,m=new st;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let p=r+x/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let g=0;g<s;g++){let x=g*(n+1);for(let p=0;p<n;p++){let y=p+x,M=y,_=y+n+1,T=y+n+2,w=y+1;o.push(M,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Lo=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let y=[],M=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(w+_,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let M=h[p][y+1],_=h[p][y],T=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&d.push(M,_,w),(p!==n-1||l<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(g,3)),this.setAttribute("uv",new Nt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Do=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;a.push(g,x,y),a.push(x,p,y)}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ce=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ja(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hu:r=t,o=2*e-n;break;case Gu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hu:a=t,l=2*n-e;break;case Gu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,y=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,M=(-1-d)*x+(1.5+d)*g+.5*m,_=d*x-d*g;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+y*a[c+T]+M*a[l+T]+_*a[u+T];return r}},yh=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},_h=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Wc;var xs=class extends ei{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ao;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends ei{};Mh.prototype.ValueTypeName="color";var bh=class extends ei{};bh.prototype.ValueTypeName="number";var Sh=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Uo=class extends ei{InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ei{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ao;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends ei{};wh.prototype.ValueTypeName="vector";var jf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Th=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},yv=new Th,Kr=class{constructor(t){this.manager=t!==void 0?t:yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ah=class extends Kr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=jf.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=qr("img");function l(){h(),jf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var No=class extends Kr{constructor(t){super(t)}load(t,e,n,s){let r=new fn,a=new Ah(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qr=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ac=new qt,td=new L,ed=new L,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eh=class extends jr{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Fo=class extends Qr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},nd=new qt,Fr=new L,oc=new L,Ch=class extends jr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),oc.copy(n.position),oc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(oc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),nd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd)}},zo=class extends Qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rh=class extends jr{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hr=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ko=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=id(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=id();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function id(){return performance.now()}var Gh="\\[\\]\\.:\\/",_v=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",Mv="[^"+Gh.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Sv=/(WCOD+)?/.source.replace("WCOD",Mv),wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Av=new RegExp("^"+bv+Sv+wv+Tv+"$"),Ev=["material","materials","bones","map"],Ph=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(t){let e=Av.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ev.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ph;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cv=new Xi(-1,1,1,-1,0,1),qh=class extends ue{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},Rv=new qh,Zi=class{constructor(t){this._mesh=new le(Rv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var pr=class extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fr.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Zi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ea=class extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},qo=class extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pr(Wo),this.copyPass.material.blending=li,this.clock=new ko}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ea!==void 0&&(a instanceof ea?n=!0:a instanceof qo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yo=class extends Un{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ad={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var mr=class i extends Un{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(r,a,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ge(r,a,{type:Dn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ge(r,a,{type:Dn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Ad;this.highPassUniforms=fr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Wo;this.copyUniforms=fr.clone(h.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ro,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ut,this.oldClearAlpha=1,this.basic=new Hn,this.fsQuad=new Zi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};mr.BlurDirectionX=new st(1,0);mr.BlurDirectionY=new st(0,1);var Ii={day:{lo:-12,el:12.84,sh:[[1.2842,1.5392,2.0705],[.8113,.9603,1.3899],[.6721,.6828,.6404],[-.2731,-.199,.0051],[-.2255,-.1809,-.0402],[.4783,.4951,.4967],[.776,.8217,.7726],[-.1773,-.1618,-.1119],[.1985,.317,.4466]],hz:[.7577,1.1197,1.5497],hs:[2.7425,3.06,2.874]},gold:{lo:-8,el:2.52,sh:[[1.124,.9274,1.2076],[.7136,.6652,1.0521],[.7396,.5115,.3876],[.3728,.2769,.2885],[.1156,.1091,.1645],[.3156,.2404,.2541],[.5254,.3245,.1151],[.4556,.3201,.2516],[.1987,.0833,-.0563]],hz:[.3341,.2502,.2977],hs:[5.1621,3.161,1.6485]},night:{lo:19,el:40,sh:[[.0145,.0204,.03],[.0165,.0232,.0342],[1e-4,2e-4,3e-4],[.0019,.0028,.0045],[.0026,.0038,.0059],[3e-4,5e-4,7e-4],[-.0029,-.0042,-.0063],[4e-4,6e-4,.001],[-.0059,-.0084,-.0124]],hz:[.0135,.0186,.0272],hs:[.0135,.0186,.0272]}};var Xh=(i,t=0,e=1)=>i<t?t:i>e?e:i;var Ed={};async function Cd(){let i=new No,t=async n=>{let s=await i.loadAsync("tex/"+n);return s.wrapS=s.wrapT=Wi,s.anisotropy=8,s.colorSpace=jn,s},e=async n=>{let s=await i.loadAsync(`tex/sky_${n}.webp`);s.wrapS=Wi,s.generateMipmaps=!1,s.minFilter=xn,s.colorSpace=jn,Ed[n]=s};[Lt.uRA.value,Lt.uRB.value,Lt.uSA.value,Lt.uSW.value,Lt.uSC.value,Lt.uCo.value]=await Promise.all([...["rock_a.webp","rock_b.webp","snow_soft.webp","snow_wind.webp","snow_chop.webp","snow_cord.webp"].map(t),e("day"),e("gold"),e("night")])}var Pv=`
vec3 shE(vec3 w){vec3 n=vec3(dot(w,uSR),w.y,dot(w,uSF));return max(uSH[0]*.886227+uSH[1]*1.023328*n.y+uSH[2]*1.023328*n.z+uSH[3]*1.023328*n.x+uSH[4]*.858086*n.x*n.y+uSH[5]*.858086*n.y*n.z+uSH[6]*(.743125*n.z*n.z-.247708)+uSH[7]*.858086*n.x*n.z+uSH[8]*.429043*(n.x*n.x-n.y*n.y),vec3(0.));}
`,Iv=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
#ifdef KICK
attribute float dye;varying float vDye;
#endif
#ifdef TRACK
attribute vec2 q;varying vec2 vQ;
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
#ifdef KICK
vDye=dye;
#endif
#ifdef TRACK
vQ=q;
#endif`),i.fragmentShader=`#undef USE_ENVMAP
#undef ENVMAP_TYPE_CUBE_UV
`+i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D uMask,uNrm,uNrmF,uNoise,uRA,uRB,uSA,uSW,uSC,uCo;uniform float uS,uFS,uNight;uniform vec3 uSun,uSunCol,uSR,uSF,uGnd,uSH[9];
#ifdef KICK
varying float vDye;
#endif
#ifdef TRACK
varying vec2 vQ;
#endif
float gBake=1.,gSky=1.,gBo=0.,gAO=1.,gRock=0.;vec3 gW,gB;
${Pv}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
 vec3 toC=cameraPosition-vW;float ds=length(toC);vec2 p=vW.xz;
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 m=vec4(0.,0.,0.,1.);float conc=0.;
 #ifdef TRACK
 wn=normalize(cross(dFdx(vW),dFdy(vW)));if(wn.y<0.)wn=-wn;vec3 sx=normalize(dFdx(vW)*dFdx(vQ.x)+dFdy(vW)*dFdy(vQ.x)+vec3(1e-6));
 #endif
 #ifdef FAR
 vec4 nf=texture2D(uNrmF,p/uFS+.5);vec3 bn=vec3(nf.x*2.-1.,0.,nf.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));wn=bn;gBake=nf.y;conc=nf.a*2.-1.;
 #else
 vec2 uv=p/uS+.5;m=texture2D(uMask,uv);vec4 nq=texture2D(uNrm,uv);vec3 bn=vec3(nq.x*2.-1.,0.,nq.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));gSky=nq.a;gBo=nq.y;gBake=m.a;
 #if !defined(KICK)&&!defined(BLD)&&!defined(TRACK)
 wn=normalize(mix(wn,bn,smoothstep(30.,200.,ds)));
 #endif
 #endif
 float piste=smoothstep(.25,.6,m.r);
 #ifdef KICK
 piste=1.;m.b=0.;
 #endif
 #ifdef BLD
 piste=0.;m.b=0.;bn=wn;
 #endif
 #ifndef FAR
 conc=(m.b*2.-1.)*(1.-smoothstep(.02,.25,m.r));
 #endif
 vec4 n1=texture2D(uNoise,p*.0117);
 // settled and wind-packed snow
 vec3 sw=texture2D(uSW,p*.053+n1.xy*.02).xyz;vec2 b=(sw.xy-.5)*(.55+.75*n1.y);float cav=sw.z;
 #ifndef FAR
 vec2 q2=vec2(p.x*.7986-p.y*.6018,p.x*.6018+p.y*.7986)*.41;vec3 so=texture2D(uSA,q2).xyz;vec2 bs=so.xy-.5;bs=vec2(bs.x*.7986+bs.y*.6018,-bs.x*.6018+bs.y*.7986);float nr=1.-smoothstep(18.,90.,ds);b+=bs*.85*nr;cav=mix(cav,cav*.45+so.z*.55,nr);
 #endif
 #if !defined(FAR)&&!defined(BLD)
 // the groomer: 5.2 m passes along the hill, each one its own run of the machine
 float cx=(p.x+1.7*sin(p.y*.0171)+.6*sin(p.y*.049+1.3))/5.2,ci=floor(cx),hs=fract(sin(ci*91.7)*437.58);vec2 cu=vec2(cx,p.y*.0962);
 vec2 dX=dFdx(cu),dY=dFdy(cu);
 float wear=smoothstep(.50,.78,n1.y*.50+n1.x*.24+m.b*.85*piste+hs*.10);
 float chop=mix(smoothstep(.50,.72,n1.x*.7+n1.y*.35)*.85,wear,piste);
 #ifdef KICK
 wear=.12;chop=0.;
 #endif
 #ifdef TRACK
 wear=1.;chop=0.;
 #endif
 if(piste*(1.-wear)>.02){vec3 co=textureGrad(uCo,cu+vec2(0.,hs*7.31),dX,dY).xyz;float k=piste*(1.-wear*.92);b=mix(b*(1.-.72*k),co.xy-.5,k*.62)+(co.xy-.5)*k*.42;b.x+=(hs-.5)*.055*k;cav=mix(cav,co.z,k*.75);}
 if(chop>.02){vec2 cq=vec2(p.x*.9903+p.y*.1392,-p.x*.1392+p.y*.9903)*.151;vec3 ch=textureGrad(uSC,cq,dFdx(cq),dFdy(cq)).xyz;b=mix(b,(ch.xy-.5)*1.05+b*.35,chop);cav=mix(cav,ch.z,chop*.8);}
 #endif
 vec3 sc=vec3(.905,.925,.95)*(.80+.36*cav);float rough=.62,ice=0.;
 #ifdef KICK
 ice=smoothstep(.35,.95,vDye>0.?0.:cav*0.+n1.y)*.0;
 #endif
 // rock breaks through where it is too steep to hold snow; ledges and couloirs keep it
 float rk=0.,st=mix(wn.y,bn.y,.5);
 #if !defined(KICK)&&!defined(TRACK)
 #ifdef FAR
 float lim=.86;
 #else
 float lim=.90;
 #endif
 if(st<lim&&piste<.9){
  vec3 aw=abs(wn);float wx=smoothstep(.38,.62,aw.x/(aw.x+aw.z+1e-4));
  #ifdef BLD
  vec2 s1=vec2(.31,.31),s2=vec2(1.3,1.3);
  #else
  vec2 s1=vec2(.0078,.0088),s2=vec2(.043,.047);
  #endif
  vec2 ua=vW.zy*s1+n1.xy*.05,ub=vW.xy*s1+n1.yx*.05,va=vW.zy*s2,vb=vW.xy*s2;vec2 ax=dFdx(ua),ay=dFdy(ua),bx=dFdx(ub),by=dFdy(ub);
  vec3 A,B;if(wx>.5){A=textureGrad(uRA,ua,ax,ay).xyz;B=textureGrad(uRB,va,ax*s2/s1,ay*s2/s1).xyz;}else{A=textureGrad(uRA,ub,bx,by).xyz;B=textureGrad(uRB,vb,bx*s2/s1,by*s2/s1).xyz;}
  float fb=1.-smoothstep(500.,2600.,ds);vec2 t1=(A.xy-.5)*2.1,t2=(B.xy-.5)*1.5*(.35+.65*fb);
  vec3 rn=wx>.5?vec3(0.,t1.y+t2.y,t1.x+t2.x):vec3(t1.x+t2.x,t1.y+t2.y,0.);vec3 rw=normalize(wn+rn*.95);
  float lum=A.z*.62+B.z*.38;
  float led=(A.y-.5)*.62+(B.y-.5)*.22+(.42-A.z)*.20,hold=st+led+conc*.17+(n1.x-.5)*.14;
  #ifdef BLD
  hold=wn.y*.95-.12+led*.5;
  #endif
  rk=1.-smoothstep(.655,.715,hold);rk*=1.-smoothstep(.2,.7,piste);
  vec3 rc=mix(vec3(.030,.031,.038),vec3(.33,.295,.262),smoothstep(.08,.80,lum));rc=mix(rc,rc*vec3(1.16,.99,.82),smoothstep(.45,.75,n1.y)*.55);
  // powder dusting on rough rock
  rc=mix(rc,vec3(.62,.65,.70),smoothstep(.55,.95,hold+.12)*.30);
  sc=mix(sc*(1.-.10*smoothstep(.80,.66,hold)),rc,rk);rough=mix(rough,.88,rk);gAO=mix(1.,.45+.75*A.z,rk);
  wn=normalize(mix(normalize(wn+vec3(b.x,0.,b.y)*.8),rw,rk));b=vec2(0.);
 }
 #endif
 gRock=rk;
 #ifdef TRACK
 {float x=vQ.x*2.-1.,e=abs(x),lump=n1.z*0.+(so.z-.5);float fl=1.-smoothstep(.34,.50,e),wall=smoothstep(.34,.46,e)*smoothstep(.64,.54,e),berm=smoothstep(.56,.66,e)*smoothstep(1.,.80,e+lump*.25);
  wn=normalize(wn+sx*sign(x)*(-wall*1.25+smoothstep(.70,.95,e)*berm*.95-smoothstep(.74,.60,e)*berm*.35)+vec3(bs.x,0.,bs.y)*(.25+1.6*berm));b=vec2(0.);gAO=1.-.30*fl-.16*wall;sc=vec3(.90,.92,.95);rough=mix(.62,.42,fl);
  diffuseColor.a=clamp(vQ.y,0.,1.)*smoothstep(1.,.84,e+lump*.18)*(1.-smoothstep(90.,170.,ds));}
 #endif
 #ifdef KICK
 sc=mix(sc,vec3(.05,.20,.62),vDye*.8);
 #endif
 #ifdef SHINE
 rough=.3;b*=.5;
 #endif
 wn=normalize(wn+vec3(b.x,0.,b.y)*(1.-rk));
 diffuseColor.rgb=sc;roughnessFactor=rough;gW=wn;gB=bn;normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{
 reflectedLight.directSpecular*=1.-gRock*.7;
 vec3 alb=diffuseColor.rgb*.31831,Vd=normalize(vW-cameraPosition),sunE=uSunCol*4.;float wr=dot(gW,uSun),lit=clamp(dot(reflectedLight.directDiffuse,vec3(.4))/max(dot(alb*sunE,vec3(.4))*max(wr,.12),1e-4),0.,1.);
 // light that enters the snow leaves it again around the corner, and glows when the sun is behind it
 float sn=1.-gRock;vec3 sss=alb*sunE*gBake*sn*(vec3(1.,.80,.70)*.15*smoothstep(-.45,.25,wr)*(1.-smoothstep(.15,.6,wr))+lit*.40*pow(max(dot(Vd,uSun),0.),5.)*(1.-.6*max(wr,0.)));
 vec3 amb=shE(gW)*gSky*gAO+uGnd*(.5-.5*gW.y)*gAO+uSunCol*gBo*.9;
 reflectedLight.indirectDiffuse=alb*amb+sss;reflectedLight.indirectSpecular=vec3(0.);
}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",te.fog_pars_fragment.replace("uniform vec3 uSun;",""))},gr=i=>{let t=new Ce({roughness:.65,metalness:0});return t.defines={STANDARD:"",SNOWBAKE:1,...i},De(t,Iv)};function Rd(i){let{N:t,S:e,M:n,H:s,hd:r}=i,a=new Float32Array(t*t),o=new Float32Array(t*t),l=5,c=(f,d,m,g)=>{for(let x=0;x<t;x++){let p=0;for(let y=-l;y<=l;y++)p+=f[x*g+Xh(y,0,t-1)*m];for(let y=0;y<t;y++)d[x*g+y*m]=p/(2*l+1),p+=f[x*g+Math.min(t-1,y+l+1)*m]-f[x*g+Math.max(0,y-l)*m]}};c(s,a,1,t),c(a,o,t,1);for(let f=0;f<t*t;f++)n[f*4+2]=Xh(.5+(o[f]-s[f])*.11)*255;for(let f=0;f<t*t;f++)n[f*4]>20&&(n[f*4+2]=0);let h=e/t,u=(f,d,m,g,x,p,y)=>{for(let M=0;M<x;M+=h*.7)for(let _=-p;_<=p;_+=h*.7){let T=f+m*M+g*_,w=d+g*M-m*_,E=(T+r)/h|0,P=(w+r)/h|0;if(E<1||P<1||E>t-2||P>t-2)continue;let b=(P*t+E)*4;n[b]>20&&(n[b+2]=Math.max(n[b+2],y*255*(1-.5*Math.abs(_/p))*Math.min(1,M/8+.2,(x-M)/12)))}};for(let f of i.features)u(f.x-f.s*55,f.z-f.c*55,f.s,f.c,55,2.4,.45),u(f.x+f.s*(f.L+1),f.z+f.c*(f.L+1),f.s,f.c,f.big?46:26,f.w*.5+1,.85)}var Lv=i=>Ii[i].sh.flat(),Zo=i=>({t0:i,t1:i,tk:0,sh:Lv(i),hz:Ii[i].hz,hs:Ii[i].hs}),Pd=()=>new ze({side:hn,depthWrite:!1,uniforms:{...Lt,uT0:{value:null},uT1:{value:null},uTk:{value:0},uP0:{value:new L},uP1:{value:new L},fogColor:{value:new Ut},uDisc:{value:1},uDim:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D uT0,uT1;uniform float uTk,uDisc,uDim;uniform vec3 uP0,uP1,uSR,uSF,uSun,uSunCol,uFogSun,fogColor;
vec3 sk(sampler2D t,vec3 p,vec2 a){vec3 s=textureLod(t,vec2(a.x,clamp(1.-(1.5708-(a.y*p.z+p.y))/(1.5708-p.x),.003,.997)),0.).rgb;s*=s;return s/max(1.-s,.03);}
void main(){vec3 v=normalize(d);vec2 a=vec2(atan(dot(v,uSR),dot(v,uSF))/6.28318,asin(clamp(v.y,-1.,1.)));vec3 c=sk(uT0,uP0,a);if(uTk>.004)c=mix(c,sk(uT1,uP1,a),uTk);c*=uDim;
float s=max(dot(v,uSun),0.);c+=uSunCol*uDisc*(smoothstep(.99990,.99996,s)*14.+pow(s,1400.)*1.1);
vec3 f=mix(fogColor,uFogSun,.75*pow(s,6.));c=mix(c,f,smoothstep(.085,-.02,v.y));gl_FragColor=vec4(c,1.);}`}),na=Math.PI/180;function Id(i,t,e=1){let n=i.uniforms;for(let[a,o,l]of[[t.t0,n.uT0,n.uP0],[t.t1,n.uT1,n.uP1]]){o.value=Ed[a]||null;let c=Ii[a].el*na,h=t.el*na,u=(Math.PI/2-c)/(Math.PI/2-h);a=="night"?l.value.set(Ii[a].lo*na,(Ii[a].lo+3)*na,1-(Ii[a].lo+3)/90):l.value.set(Ii[a].lo*na,c-h*u,u)}n.uTk.value=t.tk;let s=Lt.uSun.value,r=Math.hypot(s.x,s.z)||1;Lt.uSF.value.set(s.x/r,0,s.z/r),Lt.uSR.value.set(-s.z/r,0,s.x/r);for(let a=0;a<9;a++)Lt.uSH.value[a].fromArray(t.sh,a*3).multiplyScalar(e)}var Yh={blending:Lh,blendEquation:Ti,blendSrc:Hr,blendDst:Js,blendSrcAlpha:Dh,blendDstAlpha:Js},$o=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3);let n=this.g=new hr;n.setAttribute("position",new _e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let s=r=>new Yi(r,3).setUsage(Ho);n.setAttribute("ip",s(this.p)),n.setAttribute("iv",s(this.v)),n.setAttribute("dat",s(this.d)),n.instanceCount=e,this.m=new le(n,new ze({transparent:!0,depthWrite:!1,...Yh,uniforms:{...Lt,uAmb:{value:new Ut(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:`attribute vec3 ip,iv,dat;varying vec2 u;varying vec4 k;varying vec3 c;varying vec2 r;uniform vec3 uSun,uSunCol,uAmb;uniform float uLit;
void main(){u=position.xy;float l=dat.x/max(dat.y,.01);if(dat.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
float s=dat.z,age=1.-l,pow_=step(.08,s);vec4 q=viewMatrix*vec4(ip+vec3(0.,pow_*s*.35,0.),1.);vec2 v=(viewMatrix*vec4(iv,0.)).xy;float sp=length(v);vec2 a=sp>.05?v/sp:vec2(1.,0.),b=vec2(-a.y,a.x);
float w=s<.012?.012:s<.08?s*.55:s*(.75+age*2.3);float len=s<.012?1.+sp*.9:s<.08?1.+sp*.05:1.+min(sp*.17,1.9)*(1.-age*.5);
q.xy+=(a*u.x*len+b*u.y)*w;gl_Position=projectionMatrix*q;
float h=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);r=vec2(h*7.,fract(h*57.)*7.);
vec3 e=normalize(ip-cameraPosition);float fs=pow(max(dot(e,uSun),0.),4.);c=uAmb+uSunCol*uLit*(.20+.85*fs);
k=vec4(age,s,min(l*3.,1.)*min(1.,-q.z*.7),len);}`,fragmentShader:`varying vec2 u;varying vec4 k;varying vec3 c;varying vec2 r;uniform sampler2D uNoise;
void main(){if(k.y<.012){float a=(1.-abs(u.y))*smoothstep(1.,.2,abs(u.x))*k.z;gl_FragColor=vec4(vec3(9.,3.6,.9),a);return;}
if(k.y<.08){float d=length(u*vec2(1.,1.15))+(texture2D(uNoise,u*.21+r).x-.5)*.9;float a=smoothstep(.92,.55,d);if(a<.02)discard;gl_FragColor=vec4(c*(.80+.25*u.y),a*k.z);return;}
float d=length(u);if(d>1.)discard;vec2 g=u*vec2(.16*k.w,.16)+r;vec4 n=texture2D(uNoise,g);float f=n.x*.62+texture2D(uNoise,g*3.1+.3).y*.38;
float a=smoothstep(.30+.34*k.x,.86,f*.75+(1.-d)*.62-.10)*smoothstep(1.,.35,d);a*=(1.-k.x*k.x)*k.z*.62;if(a<.004)discard;gl_FragColor=vec4(c*(.90+.22*(f-.4)),a);}`})),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m)}emit(t,e,n,s,r,a,o,l){l>.012&&l<.08&&Math.random()<.72&&(l=.1+l*2.4);let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=a,this.d[h]=o,this.d[h+1]=o,this.d[h+2]=l}update(t,e=0){let n=0;for(let s=0;s<this.n*3;s+=3){if(this.d[s]<=0)continue;n++,this.d[s]-=t;let r=this.d[s+2],a=r>.08,o=Math.exp(-(a?2.6:.5)*t);this.v[s]*=o,this.v[s+2]*=o,this.v[s+1]=this.v[s+1]*o-(r>1?-1.5:a?2.1:9.2)*t,a&&(this.v[s]+=e*.9*t),this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t}if(this.m.visible=n>0,n)for(let s of["ip","iv","dat"])this.g.attributes[s].needsUpdate=!0}sheet(t,e,n,s,r,a,o){let l=r*o*60;l=Math.min(10,Math.floor(l)+(Math.random()<l%1?1:0));let c=Xh(t.slip/6+(t.stop||0));for(let h=0;h<l;h++){let u=.75-Math.random()*1.6,f=a||(Math.random()<.5?1:-1),d=Math.random(),m=(.35+.65*d)*s*(.1+.2*c),g=Math.random()<.05+c*.07;this.emit(t.pos.x+e.x*u+n.x*f*.16,t.pos.y+.02,t.pos.z+e.z*u+n.z*f*.16,t.vel.x*(.62-.3*d)+n.x*f*m,t.vel.y*.5+.25+d*Math.min(s*(.07+.12*c),3.4),t.vel.z*(.62-.3*d)+n.z*f*m,g?.5+d*.4:.35+d*(.45+.5*c),g?.079*(.35+.6*Math.random()):.13+d*(.12+.2*c))}}};function Ld(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new ue;e.setAttribute("position",new _e(t,3));let n=new wo(e,new ze({transparent:!0,depthWrite:!1,...Yh,uniforms:{...Lt,uA:{value:1},uC:{value:new L},uCol:{value:new Ut(1,1,1)},uH:{value:800},uV:{value:new L}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.022/-m.z,1.,9.);a=smoothstep(22.,9.,-m.z)*smoothstep(.6,2.2,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.8*smoothstep(1.,.1,d));}"}));return n.frustumCulled=!1,n}var Dv=()=>{let i=gr({TRACK:1});return Object.assign(i,{transparent:!0,depthWrite:!1,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,...Yh}),i.forceSinglePass=!0,i},ia=class{constructor(t,e=5200){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[],s=new Float32Array(e*6);for(let l=0;l<e-1;l++){let c=l*2;n.push(c,c+2,c+1,c+1,c+2,c+3)}for(let l=0;l<e*2;l++)s[l*3+1]=1;let r=this.g=new ue,a=this.P=new _e(this.p,3).setUsage(Ho),o=this.A=new _e(this.a,2).setUsage(Ho);r.setAttribute("position",a),r.setAttribute("normal",new _e(s,3)),r.setAttribute("q",o),r.setIndex(n),this.m=new le(r,Dv()),this.m.frustumCulled=!1,this.m.receiveShadow=!0,this.m.renderOrder=1,t.add(this.m)}up(t,e){this.P.addUpdateRange(t*6,e*6),this.A.addUpdateRange(t*4,e*4),this.P.needsUpdate=this.A.needsUpdate=!0}push(t,e,n,s,r,a,o){let l=this.i,c=l*6,h=(l+1)%this.n,u=(l+2)%this.n;this.p.set([t+s,e+r,n+a,t-s,e-r,n-a],c),this.a.set([0,o,1,o],l*4),this.p.set(this.p.subarray(c,c+6),h*6),this.a.set([0,0,1,0],h*4),this.a[u*4+1]=this.a[u*4+3]=0,this.up(l,1),this.up(h,1),this.up(u,1),this.i=h==this.n-1?0:h}add(t,e,n,s,r,a,o,l){this.map!=Lt.uMask.value&&(this.map=Lt.uMask.value,this.reset(1));let c=this.l;o*=2.1,c&&Math.hypot(t-c[0],e-c[1],n-c[2])>2.5&&(this.push(c[0],c[1],c[2],0,0,0,0),this.push(t,e,n,0,0,0,0)),this.push(t,e,n,s*o,r*o,a*o,l),this.l=[t,e,n]}reset(t){t&&(this.a.fill(0),this.p.fill(0),this.A.clearUpdateRanges(),this.P.clearUpdateRanges(),this.A.needsUpdate=this.P.needsUpdate=!0,this.i=0,this.l=null)}};var Lt={uTime:{value:0},uSun:{value:new L(0,1,0)},uSunCol:{value:new Ut},uFogSun:{value:new Ut},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uSea:{value:new st(0,0)},uRA:{value:null},uRB:{value:null},uSA:{value:null},uSW:{value:null},uSC:{value:null},uCo:{value:null},uSH:{value:Array.from({length:9},()=>new L)},uSR:{value:new L(-1,0,0)},uSF:{value:new L(0,0,1)},uGnd:{value:new Ut},uRid:{value:new L},uWind:{value:.3}},Xn=te;Xn.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;Xn.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;Xn.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;uniform vec2 uSea;
#endif`;Xn.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float a=cameraPosition.y-uSea.x,b=a+vFogV.y,k=clamp(-min(a,b)/max(abs(a-b),.01),0.,1.);
float ff=1.-exp(-fd*fogDensity*clamp(1.-fv.y*1.2,.4,1.3)-fd*k*uSea.y);
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;Xn.lights_fragment_begin=Xn.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=shadow4(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowBias,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #ifdef SNOWBAKE
 directLight.color*=gBake;
 #endif
 #endif
`);Xn.shadowmap_pars_fragment=Xn.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float shadow4(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;vec2 q=s.xy*ms-.5,f=fract(q);q=(floor(q)+.5)/ms;vec2 e=vec2(1./ms.x,0.);
return mix(mix(step(s.z,unpackRGBAToDepth(texture2D(m,q))),step(s.z,unpackRGBAToDepth(texture2D(m,q+e.xy))),f.x),mix(step(s.z,unpackRGBAToDepth(texture2D(m,q+e.yx))),step(s.z,unpackRGBAToDepth(texture2D(m,q+e.xx))),f.x),f.y);}
#endif`);function De(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Lt),t&&t(e),i.isMeshStandardMaterial&&!i.alphaToCoverage&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var _s=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,_s[t]=i/4294967296}var dn=(i,t,e=0)=>_s[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function qn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return(_s[a|l]*(1-s)+_s[o|l]*s)*(1-r)+(_s[a|c]*(1-s)+_s[o|c]*s)*r}var Se=(i,t=0,e=1)=>i<t?t:i>e?e:i,_n=(i,t,e)=>(e=Se((e-i)/(t-i)),e*e*(3-2*e));function Dd(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*l,f=c/i*l,d=u|0,m=f|0,g=u-d,x=f-m;g=g*g*(3-2*g),x=x*x*(3-2*x);let p=(y,M)=>dn(y%l,M%l,n+o*7);s[c*i+h]+=r*((p(d,m)*(1-g)+p(d+1,m)*g)*(1-x)+(p(d,m+1)*(1-g)+p(d+1,m+1)*g)*x)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function sa(i,t,e){let n=new or(i,t,t,vn);return n.wrapS=n.wrapT=Wi,n.magFilter=xn,n.minFilter=oi,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=nn),n.needsUpdate=!0,n}var Ud=Cd;function Nd(i){i&&(Xn.shadowmap_pars_fragment=Xn.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),Xn.lights_fragment_begin=Xn.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var Fd=null;function zd(){let t=Dd(256,4,6,1),e=Dd(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);Fd=[t.map(r=>Se((r-.5)*1.9+.5)),e.map(r=>Se((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Se((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Se((e[r]-.5)*1.8+.5)*255,n[r*4+2]=_s[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,c=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,h=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Se(.5+c*.5)*255,s[r*4+1]=Se(.5+h*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}Lt.uNoise.value=sa(n,256),Lt.uBump.value=sa(s,256)}var Jo=class{constructor(t,e){this.scene=t,this.q=e,this.g=new an,t.add(this.g),this.mat=gr({}),this.kmat=gr({KICK:1}),this.kmat.side=Ae,this.fmat=gr({FAR:1}),this.bmat=gr({BLD:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,c=o+33,h=c+1;e.push(o,c,l,l,c,h)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,c=s+(r+1)%128;e.push(a,o,l,o,c,l)}this.index=new _e(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(M=>M.json()),fetch(`data/${t}.bin`).then(M=>M.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),this.clear(),this.sg=null,this.fg=null,Object.assign(this,s),Lt.uFS.value=this.FS,this.id=t;for(let M of this.routes){let _=[];this.each(M.p,8,(T,w)=>{let E=_[_.length-1];(!E||Math.hypot(T-E[0],w-E[1])>3)&&_.push([T,w])}),_.push(M.p[M.p.length-1]),M.p=_}let o=this.N,l=o*o,c=this.FN**2,h=(M,_,T,w)=>{let E=new Float32Array(_*_),P=(w-T)/65535;for(let b=0;b<_;b++){let S=0;for(let C=0;C<_;C++){let U=b*_+C;S=S+(a[M+U]|a[M+_*_+U]<<8)&65535,E[U]=T+S*P}}return E};this.H=h(0,o,this.lo,this.hi),this.F=h(2*l,this.FN,this.flo,this.fhi);let u=2*l+2*c;await this.loadFar(t),this.mp=a.slice(u,u+l),this.mf=a.slice(u+l,u+2*l),this.mg=a.slice(u+2*l,u+3*l),this.noise=Fd,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let M of this.routes)this.each(M.p,3,(_,T)=>this.mark(_,T,7));for(let M of this.b)this.mark(M[0],M[1],Math.max(M[2],M[3])*.6+3);for(let M of this.lifts)this.each(M.p,4,(_,T)=>this.mark(_,T,7));this.setupPark(e);let f=this.HS=this.H.slice();{let M=this.S/(o-1);for(let _=0;_<o;_++)for(let T=0;T<o;T++){let w=this.sculpt(T*M-this.hd,_*M-this.hd);w&&(f[_*o+T]+=w)}}let d=new Uint8Array(l*4),m=new Uint8Array(l*4),g=2*this.S/o;for(let M=0;M<o;M++)for(let _=0;_<o;_++){let T=M*o+_,w=_?T-1:T,E=_<o-1?T+1:T,P=M?T-o:T,b=M<o-1?T+o:T,S=(f[w]-f[E])/g,C=(f[P]-f[b])/g,U=1/Math.hypot(S,1,C);m[T*4]=(S*U*.5+.5)*255,m[T*4+1]=(U*.5+.5)*255,m[T*4+2]=(C*U*.5+.5)*255,m[T*4+3]=255,d[T*4]=this.mp[T],d[T*4+1]=this.clr[T]?this.mf[T]*.25:this.mf[T],d[T*4+2]=this.mg[T],d[T*4+3]=255}this.M=d,this.Qd=m;let x=sa(d,o),p=sa(m,o);x.wrapS=x.wrapT=p.wrapS=p.wrapT=ai,Lt.uMask.value?.dispose(),Lt.uNrm.value?.dispose(),Lt.uMask.value=x,Lt.uNrm.value=p,Lt.uS.value=this.S;let y=[];for(let M=0;M<l;M+=37)this.mf[M]>128&&y.push(f[M]);y.sort((M,_)=>M-_),Lt.uTreeY.value=y.length>50?y[y.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let M of this.placed||[])this.addObj(M);Rd(this),this.buildFeatures(),this.buildFar(),this.buildVillage(),this.buildLifts(),this.buildExtras(),this.cells=new Map,n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=Math.hypot(o-r,l-a),h=Math.ceil(c/e);for(let u=0;u<h;u++)n(r+(o-r)*u/h,a+(l-a)*u/h)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),c=Math.floor((e+n+this.hd)/r);for(let h=Math.max(0,l);h<=Math.min(s-1,c);h++)for(let u=Math.max(0,a);u<=Math.min(s-1,o);u++)this.clr[h*s+u]=1}samp(t,e,n){let s=this.N,r=Se((e/this.S+.5)*s-.5,0,s-1.001),a=Se((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,c=r-o,h=a-l,u=l*s+o;return((t[u]*(1-c)+t[u+1]*c)*(1-h)+(t[u+s]*(1-c)+t[u+s+1]*c)*h)/255}piste(t,e){return _n(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Se(n,1,e-2.001),s=Se(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,c=1-o,h=1-l,u=c*c*c/6,f=(3*o*o*o-6*o*o+4)/6,d=o*o*o/6,m=1-u-f-d,g=h*h*h/6,x=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,y=1-g-x-p,M=(a-1)*e+r-1,_=T=>t[T]*u+t[T+1]*f+t[T+2]*m+t[Math.min(T+3,t.length-1)]*d;return _(M)*g+_(M+e)*x+_(M+2*e)*y+_(Math.min(M+3*e,t.length-4))*p}raw(t,e){let n=this.piste(t,e),s=n*(qn(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((qn(t/23,e/23)-.5)*1.5+(qn(t/7,e/7)-.5)*.42+(qn(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}base(t,e){let n=this.raw(t,e);return this.sg?n+this.sculpt(t,e,n):n}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.7?0:t.h*Math.pow(a/t.L,1.9)*(1-_n(t.w/2,t.w/2+.7,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e,n){let s=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!s)return 0;let r=0;for(let a of s){let o=e-a.z,l=Math.abs(t-a.x);if(a.k=="jump"){if(o<=0||o>a.T+a.Ld)continue;n??=this.raw(t,e);let c=a.h*.9,h=c+a.dr*.74,u=o<a.T?Math.max(0,a.B0+c-a.dr*.26*o/a.T-n):h*(1-_n(0,a.Ld,o-a.T));u*=_n(0,.5,o),r+=u*(1-_n(a.w/2+.6,a.w/2+.8+h*1.5,l))}else if(a.k=="pipe"){if(e<a.z0-24||e>a.z1+24||l>32)continue;let c=_n(a.z0-24,a.z0,e)*(1-_n(a.z1,a.z1+24,e)),h=l<3.5?0:l<10?6.62-Math.sqrt(Math.max(0,43.8-(l-3.5)**2)):l<14.5?5.75:5.75*(1-_n(14.5,32,l));r+=h*c}else if(a.k=="dome"){let c=(o*o+l*l)/(a.r*a.r);c<1&&(r+=a.h*(1-c)*(1-c))}else if(a.k=="cone"){let c=Math.sqrt(o*o+l*l)/a.r;c<1&&(r+=a.h*Math.pow(1-c,1.55))}else if(a.k=="roller"){if(o<0||o>a.len)continue;let c=Math.sin(o/a.len*Math.PI);r+=a.h*c*c*(1-_n(a.w/2,a.w/2+3,l))}else if(a.k=="cliff"){if(o<-a.run||o>1.3)continue;r+=a.h*(o<0?_n(-a.run,-2,o):1-o/1.3)*(1-_n(a.w/2-3,a.w/2+3,l+qn(e*.2,t*.2)*2))}else if(a.k=="stairs"){if(o<-a.run||o>a.len)continue;r+=a.h*(o<0?(o+a.run)/a.run:1-o/a.len)*(1-_n(a.w/2,a.w/2+1.2,l))}}return r}setupPark(t){this.park=t;let e=new Map;this.sg=e;for(let n of t.sc){n.z??=(n.z0+n.z1)/2;let s=this.grad(n.x,n.z,20);if(n.sl=Math.max(.05,-s[1]),n.k=="jump"){let r=0,a=0;for(let o of[-3,0,3])r+=this.raw(n.x+o,n.z)/3,a+=this.raw(n.x+o,n.z+n.T)/3;n.B0=r,n.dr=Math.max(n.T*.05,r-a)}}for(let n of t.sc){let s=n.k=="pipe"?33:n.r||n.w/2+(n.h||0)*3.5+4,r=n.k=="pipe"?n.z0-25:n.z-(n.run||n.r||0)-1,a=n.k=="pipe"?n.z1+25:n.z+(n.k=="jump"?n.T+n.Ld:n.len||n.r||2)+1;for(let o=n.x-s+1024>>5;o<=n.x+s+1024>>5;o++)for(let l=r+1024>>5;l<=a+1024>>5;l++){let c=o*4096+l;e.has(c)||e.set(c,[]),e.get(c).push(n)}this.each([[n.x,r-20],[n.x,a+25]],5,(o,l)=>this.mark(o,l,(n.w||n.r||30)*.6+4))}this.pipes=t.sc.filter(n=>n.k=="pipe");for(let n of t.lifts)this.lifts.push({n:null,c:n[0],p:n[1]});for(let n of t.b||[])this.b.push([...n]),this.mark(n[0],n[1],Math.max(n[2],n[3])*.6+3);for(let n of this.lifts)this.each(n.p,4,(s,r)=>this.mark(s,r,8));this.spots=t.spots.map(n=>({n:n[0],x:n[1],z:n[2],sp:n[3],yaw:0}));for(let n of this.spots)this.each([[n.x,n.z],[n.x,n.z+60]],5,(s,r)=>this.mark(s,r,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(y,M)=>[t.x+n*y+s*M,t.z+s*y-n*M],a=(y,M=0)=>this.base(...r(y,M));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,c=a(0)+o,h=a(l)+o,u=h-c,f=[],d=y=>f.push(y);if(t.t=="kink")for(let[y,M]of[[0,0],[.35,.47],[.65,.53],[1,1]])d([y,c+u*M]);else if(t.t=="flatdown")for(let[y,M]of[[0,0],[.45,.06],[1,1]])d([y,c+u*M]);else if(t.t=="up")for(let[y,M]of[[0,0],[.38,1],[.62,1],[1,0]])d([y,c+u*y+M]);else if(t.t=="rainbow")for(let y=0;y<=20;y++)d([y/20,c+u*y/20+Math.sin(y/20*Math.PI)*(t.A||1.6)]);else{let y=t.t=="s"?20:6;for(let M=0;M<=y;M++)d([M/y,c+u*M/y])}let m=f.map(([y,M])=>{let _=t.t=="s"?Math.sin(y*6.283)*.5:0,T=r(y*l,_);return[T[0],Math.max(M,this.base(...T)+o*.6),T[1]]}),g=[0];for(let y=1;y<m.length;y++)g.push(g[y-1]+Math.hypot(...[0,1,2].map(M=>m[y][M]-m[y-1][M])));let x={type:t.t,pts:m,cum:g,len:g[g.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(x),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let p=r(l/2,0);return this.mark(p[0],p[1],l*.5+5),x}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x,z:e.z-e.R,s:0,c:1,L:e.R,w:e.w,h:e.h,big:e.h>3});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new L(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new L((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(d=>d.geometry?.dispose()));let t=this.fg=new an;this.g.add(t);let e=[],n=[],s=[],r=[];for(let d of this.features){let m=Math.ceil(d.L/.35),g=Math.ceil((d.w+1.4)/.35),x=e.length/3,p=(M,_)=>{let T=d.x+d.s*M+d.c*_,w=d.z+d.c*M-d.s*_;return[T,this.base(T,w)+this.kick(d,T,w)+.03,w]};for(let M=0;M<=m;M++)for(let _=0;_<=g;_++){let T=M/m*d.L*.9999,w=(_/g-.5)*(d.w+1.4),E=p(T,w),P=p(Math.max(0,T-.2),w),b=p(T,w+.1),S=p(T,w-.1),C=new L(E[0]-P[0],E[1]-P[1],E[2]-P[2]);T<.2&&C.set(d.s,0,d.c);let U=new L(b[0]-S[0],b[1]-S[1],b[2]-S[2]),D=C.cross(U).normalize();D.y<0&&D.negate(),(_==0||_==g||M==0)&&(E[1]-=.25),e.push(...E),n.push(D.x,D.y,D.z);let N=d.w/2-Math.abs(w);s.push(d.L>5&&(T>d.L-.35&&N>-.1||N>.1&&N<.32&&T>d.L*.55)?.75:0)}for(let M=0;M<m;M++)for(let _=0;_<g;_++){let T=x+M*(g+1)+_,w=T+1,E=T+g+1,P=E+1;r.push(T,E,w,w,E,P)}let y=e.length/3;for(let M=0;M<=g;M++){let _=(M/g-.5)*(d.w+1.4),T=p(d.L*.9999,_),w=[T[0]+d.s*.2,this.base(T[0]+d.s*.2,T[2]+d.c*.2)-.4,T[2]+d.c*.2];e.push(...T,...w),n.push(d.s,.2,d.c,d.s,.2,d.c),s.push(0,0)}for(let M=0;M<g;M++){let _=y+M*2;r.push(_,_+1,_+2,_+2,_+1,_+3)}}let a=new ue;a.setAttribute("position",new Nt(e,3)),a.setAttribute("normal",new Nt(n,3)),a.setAttribute("dye",new Nt(s,1)),a.setIndex(r);let o=new le(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.rm||(this.rm={steel:De(new Ce({color:1513757,metalness:.75,roughness:.26,side:Ae})),box:De(new Ce({color:2106411,roughness:.35,metalness:.2,side:Ae})),top:De(new Ce({color:15328470,roughness:.22,side:Ae})),skirt:De(new Ce({color:791088,roughness:.38,metalness:.1,side:Ae})),log:De(new Ce({color:5913638,roughness:.9,side:Ae})),con:De(new Ce({color:9277330,roughness:.85,side:Ae}),d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;uniform sampler2D uNoise;`).replace("#include <normal_fragment_maps>","diffuseColor.rgb*=.72+.5*texture2D(uNoise,vC.xz*.35+vC.yy*.4).x;")})}),c={},h=(d,m,g,x)=>{let p=c[d]||(c[d]={p:[],n:[],i:[]}),y=m.map((_,T)=>{let w=m[Math.max(0,T-1)],E=m[Math.min(m.length-1,T+1)],P=new L(E[0]-w[0],E[1]-w[1],E[2]-w[2]).normalize(),b=new L(0,1,0).cross(P).normalize();return[_,b,P.clone().cross(b)]}),M=(_,T)=>[0,1,2].map(w=>_[0][w]+_[1].getComponent(w)*T[0]+_[2].getComponent(w)*T[1]);for(let _=0;_<g.length;_++){let T=g[_],w=g[(_+1)%g.length],E=Math.hypot(w[0]-T[0],w[1]-T[1]),P=-(w[1]-T[1])/E,b=(w[0]-T[0])/E,S=p.p.length/3;for(let C of y)for(let U of[T,w]){p.p.push(...M(C,U));let D=g.length>6?[U[0],U[1]-g.cy]:[P,b],N=Math.hypot(...D)||1;for(let H=0;H<3;H++)p.n.push((C[1].getComponent(H)*D[0]+C[2].getComponent(H)*D[1])/N)}for(let C=0;C<y.length-1;C++){let U=S+C*2;p.i.push(U,U+2,U+1,U+1,U+2,U+3)}}if(x)for(let _ of[y[0],y[y.length-1]]){let T=p.p.length/3,w=_[1].clone().cross(_[2]);_==y[0]&&w.negate();for(let E of g)p.p.push(...M(_,E)),p.n.push(w.x,w.y,w.z);for(let E=1;E<g.length-1;E++)p.i.push(T,T+E,T+E+1)}},u=(d,m,g=12)=>{let x=Array.from({length:g},(p,y)=>[Math.sin(-y/g*6.283)*d,Math.cos(y/g*6.283)*d+m]);return x.cy=m,x},f=(d,m,g=0)=>[[-d/2,g],[d/2,g],[d/2,g-m],[-d/2,g-m]];for(let d of this.rails){let m=d.pts;if(d.type=="box"?(h("box",m,f(.62,.2,-.012),1),h("top",m,f(.52,.012,0))):d.type=="log"?h("log",m,u(.2,-.2),1):d.type=="ledge"?h("con",m,f(.85,1.6),1):(h("steel",m,u(.095,-.095,16),1),/rail|kink|flatdown|up/.test(d.type)&&h("skirt",m,[[-.045,-.12],[.045,-.12],[.13,-1.35],[-.13,-1.35]],1)),d.type!="ledge"){let g=Math.max(2,Math.round(d.len/4.5));for(let x=0;x<=g;x++){let p=this.railAt(d,Se(x/g,.03,.97)*d.len).p,y=this.base(p.x,p.z);p.y-y>.15&&h(d.type=="log"?"log":"steel",[[p.x,p.y-.08,p.z],[p.x+.001,y-.4,p.z+5e-4]],u(.055,0,9))}}}if(this.park.stairRails){for(let d of this.park.sc)if(d.k=="stairs"){let m=Math.round(d.h/.17);for(let g=0;g<m;g++){let x=(g+.5)/m*d.len,p=d.z+x,y=this.base(d.x,d.z)+(this.base(d.x,d.z+d.len)-this.base(d.x,d.z))*(g+1)/m+.1;h("con",[[d.x,y,p-d.len/m/2],[d.x,y,p+d.len/m/2]],f(d.w-1,.5),1)}}}for(let d in c){let m=new ue;m.setAttribute("position",new Nt(c[d].p,3)),m.setAttribute("normal",new Nt(c[d].n,3)),m.setIndex(c[d].i);let g=new le(m,l[d]);g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,t.add(g)}}buildFlags(){let t=[];for(let a of this.park.sc)if(a.k=="jump")for(let o of[-1,1])t.push([a.x+o*(a.w/2+.5),a.z-.3,0]),t.push([a.x+o*(a.w/2+1.6),a.z+a.T,1]);for(let a=-this.L+20;a<this.L;a+=34)for(let o of[-1,1]){let l=o*(this.hw-9);this.samp(this.mf,l,a)<.4&&t.push([l,a,2])}for(let a of this.rails){let o=a.pts[0];t.push([o[0]+1.5,o[2]-1,1])}if(!t.length||this.mp.every(a=>a<9)&&this.park.sc.length>25)return;let e=new qt,n=[16730652,1866720,15774720].map(a=>new Ut(a)),s=new Ln(new Wn(.018,.026,2.1,6).translate(0,.95,0),De(new Ce({color:13280874,roughness:.7})),t.length),r=new Ln(new ps(.55,.34,4,1).translate(.29,1.8,0),De(new Ce({color:16777215,roughness:.7,side:Ae}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*9.-uTime*8.+instanceMatrix[3].z)*.07*position.x*2.;`)}),t.length);t.forEach(([a,o,l],c)=>{e.makeTranslation(a,this.base(a,o),o),s.setMatrixAt(c,e),r.setMatrixAt(c,e),r.setColorAt(c,n[l])});for(let a of[s,r])a.castShadow=!0,a.frustumCulled=!1,this.g.add(a)}buildBoulders(){this.bl=new Map;let t=5,e=[];for(let c=0;c<t;c++){let h=new Po(1,3),u=h.attributes.position,f=new L;for(let d=0;d<u.count;d++){f.fromBufferAttribute(u,d);let m=c*9.7,x=.58+(qn(f.x*1.3+m+7,f.z*1.3+f.y*1.1+m+7)*.75+qn(f.x*3.1+m+f.y*2.3+20,f.z*3.1-f.y*1.7+20)*.3+qn(f.x*7+m+f.y*5+40,f.z*7+40)*.1)*.62,p=f.y*x*.78;f.multiplyScalar(x),u.setXYZ(d,Math.round(f.x*4+.2)/4*.35+f.x*.65,p,Math.round(f.z*4)/4*.35+f.z*.65)}h.computeVertexNormals(),e.push(h)}let n=e.map(()=>[]),s=this.id=="ridge"||this.id=="dropside",r=s?17:15,a=this.hw+(s?70:46),o=new qt,l=new xe;for(let c=-this.L+40;c<this.L+60;c+=r)for(let h=-a;h<a;h+=r){let u=Math.round(h/r)+300,f=Math.round(c/r)+300;if(dn(u,f,21)>(s?.3:.42))continue;let d=h+(dn(u,f,22)-.5)*r,m=c+(dn(u,f,23)-.5)*r;if(this.samp(this.mp,d,m)>.12||qn(d/40+9,m/40)<.38)continue;let g=this.N,x=Se((d+this.hd)/this.S*g|0,2,g-3),p=Se((m+this.hd)/this.S*g|0,2,g-3),y=0;for(let[E,P]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])y|=this.clr[(p+P)*g+x+E];if(y||this.gy&&Math.abs(d-this.gy(m))<24)continue;let M=.7+dn(u,f,24)**2.2*3,_=dn(u,f,25)*t|0,T=this.base(d,m)+M*.02;l.setFromEuler(new yn((dn(u,f,26)-.5)*.5,dn(u,f,27)*6.28,(dn(u,f,28)-.5)*.5)),n[_].push(o.compose(new L(d,T,m),l,new L(M*(1+dn(u,f,29)*.5),M,M)).clone());let w=(d+1024>>5)*4096+(m+1024>>5);this.bl.has(w)||this.bl.set(w,[]),this.bl.get(w).push([d,T,m,M*.86])}n.forEach((c,h)=>{if(!c.length)return;let u=new Ln(e[h],this.bmat,c.length);c.forEach((f,d)=>u.setMatrixAt(d,f)),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,this.g.add(u)})}hitRock(t,e,n){if(!this.bl)return null;for(let s=-1;s<2;s++)for(let r=-1;r<2;r++){let a=this.bl.get(((t+1024>>5)+s)*4096+(n+1024>>5)+r);if(a)for(let o of a){let l=o[0]-t,c=o[2]-n;if(l*l+c*c<o[3]*o[3]&&e<o[1]+o[3]*.62)return[l,c]}}return null}buildPads(){let t=[];for(let o of this.towers||[])for(let l of o[5]?[-2.55,2.55]:[0])t.push([o[0]+Math.cos(o[4])*l,o[2]-Math.sin(o[4])*l,o[5]?.3:.52]);for(let[o,l]of this.park.lamps||[])t.push([o,l,.24]);if(t.length){let o=new Wn(1,1,2.1,14).translate(0,1.05,0),l=new Ln(o,De(new Ce({color:13638164,roughness:.55})),t.length),c=new qt;t.forEach(([h,u,f],d)=>{c.makeScale(f,1,f).setPosition(h,this.base(h,u)-.15,u),l.setMatrixAt(d,c)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.g.add(l)}if(this.mp.every(o=>o<9)||this.park.sc.length&&this.id=="dropside"||this.id=="ridge")return;let e=[],n=[],s=[];for(let o of[-1,1]){let l=0,c=!1;for(let h=-this.L+30;h<this.L*.8;h+=3){let u=o*(this.hw-4+Math.sin(h*.05)*2),f=this.base(u,h),d=Math.floor((h+this.L)/90)%3==2,m=e.length/3;if(d||this.samp(this.mf,u,h)>.5){c=!1;continue}e.push(u,f-.1,h,u,f+1.25,h),n.push(l,0,l,1),l+=3,c&&s.push(m-2,m-1,m,m,m-1,m+1),c=!0}}if(!s.length)return;let r=new ue;r.setAttribute("position",new Nt(e,3)),r.setAttribute("uv",new Nt(n,2)),r.setIndex(s),r.computeVertexNormals();let a=new le(r,De(new Ce({color:15222812,roughness:.8,side:Ae,defines:{USE_UV:""}}),o=>{o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>","{vec2 q=fract(vec2(vUv.x*9.,vUv.y*11.)),w=fwidth(vec2(vUv.x*9.,vUv.y*11.));float a=max(step(q.x,.24),step(q.y,.24));a=max(a,step(.95,vUv.y));float f=clamp(max(w.x,w.y),0.,1.);if(f<.55?a<.5:fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))<.5)discard;}")}));a.frustumCulled=!1,this.g.add(a)}buildExtras(){this.gy=this.id=="ridge"?e=>34*Math.sin(e/95)+11*Math.sin(e/41+1):null,this.buildFlags(),this.buildPads(),this.buildBoulders(),this.lampP=[];let t=this.park.lamps||[];if(t.length){let e=[],n=[];for(let[o,l]of t){let c=this.base(o,l),h=this.park.stairRails?5.4:9;this.lampP.push(new L(o-Math.sign(o)*.9,c+h-.35,l));let u=-Math.sign(o)||1,f=!this.park.stairRails;if(e.push(new Wn(f?.09:.06,f?.16:.1,h+1,10).translate(o,c+h/2-.5,l)),f){e.push(new We(.1,.1,2.7).translate(o+u*.12,c+h,l),new We(.1,.1,2.7).translate(o+u*.12,c+h-.62,l));for(let d of[0,1])for(let m=0;m<4;m++){let g=new We(.16,.44,.52).rotateZ(-u*.45).translate(o+u*.3,c+h-d*.62,l-.99+m*.66);n.push(g)}e.push(new We(.5,.8,.4).translate(o,c+1.1,l))}else e.push(new We(1.3,.08,.08).translate(o+u*.55,c+h,l)),n.push(new We(.7,.12,.4).translate(o+u*.9,c+h-.08,l))}let s=o=>{let l=[],c=[],h=[];for(let f of o){let d=l.length/3;l.push(...f.attributes.position.array),c.push(...f.attributes.normal.array);for(let m of f.index.array)h.push(m+d)}let u=new ue;return u.setAttribute("position",new Nt(l,3)),u.setAttribute("normal",new Nt(c,3)),u.setIndex(h),u},r=new le(s(e),De(new Ce({color:2764081,metalness:.6,roughness:.5})));r.castShadow=!0;let a=this.lampH=new le(s(n),De(new Ce({color:8947848,emissive:16767392,emissiveIntensity:0})));for(let o of[r,a])o.frustumCulled=!1,this.g.add(o)}else this.lampH=null;if(this.lake){let[e,n,s,,r]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],a=new le(new lr(s*1.5,64).rotateX(-Math.PI/2),De(new Ce({color:401466,roughness:.07,metalness:0,envMapIntensity:1.5}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform sampler2D uBump;uniform float uTime;`).replace("#include <normal_fragment_maps>","{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}")}));a.position.set(e,r,n),this.g.add(a)}}wild(t,e){let n=Math.hypot(Math.max(Math.abs(t)-this.hw,0),Math.max(Math.abs(e)-this.L,0)*(e>0?.55:1));return this.lake&&(n=Math.min(n,Math.max(Math.hypot(t-this.lake[0],e-this.lake[1])-this.lake[2],0)*1.3)),n}async loadFar(t){let e=await fetch(`data/${t}.far`);if(!e.ok)return;let n=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=JSON.parse(new TextDecoder().decode(n.subarray(0,256))),r=(c,h,u,f)=>{let d=new Float32Array(h*h),m=new Int32Array(h*h);for(let g=0,x=0;g<h;g++)for(let p=0;p<h;p++,x++){let y=(n[c+x]|n[c+h*h+x]<<8)<<16>>16;m[x]=y+(p?m[x-1]:0)+(g?m[x-h]:0)-(p&&g?m[x-h-1]:0),d[x]=u+m[x]*f}return d};this.sea=this.H[(this.N-40)*this.N+(this.N>>1)]-35,this.F=r(256,s.n,s.lo,s.st),this.FN=s.n;let a=r(256+2*s.n*s.n,s.m,s.mlo,s.mst),o=this.N,l=this.H;for(let c=0,h=0;c<o;c++)for(let u=0;u<o;u++,h++){let f=(u/(o-1)-.5)*this.S,d=(c/(o-1)-.5)*this.S,m=_n(110,150,this.wild(f,d));m&&(l[h]+=(this.spl(a,s.m,(f/this.S+.5)*s.m-.5,(d/this.S+.5)*s.m-.5)-l[h])*m)}}farH(t,e){let n=this.FS,s=this.FN;return this.spl(this.F,s,(t/n+.5)*s-.5,(e/n+.5)*s-.5)}buildFar(){let t=Math.round(this.q.farn*.42)*2,e=Math.round(this.q.farn*.38),n=this.hd,s=this.FS/2-30;for(let c=0;c<4;c++)for(let h=0;h<2;h++){let u=t/2+1,f=new Float32Array(u*(e+1)*3),d=[];for(let g=0;g<=e;g++)for(let x=0;x<u;x++){let p=g?n*Math.pow(s/n,(g-1)/(e-1)):n-14,y=(h*(u-1)+x)/t*2-1,M=p*y,_=c==0?M:c==1?p:c==2?-M:-p,T=c==0?-p:c==1?M:c==2?p:-M,w=(g*u+x)*3;if(f[w]=_,f[w+1]=g<2?this.base(Se(_,-n,n),Se(T,-n,n))-(g?.4:22):this.farH(_,T),f[w+2]=T,g<e&&x<u-1){let E=g*u+x;d.push(E,E+1,E+u,E+1,E+u+1,E+u)}}let m=new ue;m.setAttribute("position",new _e(f,3)),m.setIndex(d),m.computeVertexNormals(),m.computeBoundingSphere(),this.g.add(new le(m,this.fmat))}let r=this.FN,a=this.F,o=this.FD=new Uint8Array(r*r*4),l=2*this.FS/r;for(let c=0;c<r;c++)for(let h=0;h<r;h++){let u=c*r+h,f=(p,y)=>a[Se(c+y,0,r-1)*r+Se(h+p,0,r-1)],d=(f(-1,0)-f(1,0))/l,m=(f(0,-1)-f(0,1))/l,g=1/Math.hypot(d,1,m),x=(f(-3,0)+f(3,0)+f(0,-3)+f(0,3))/4-a[u];o[u*4]=(d*g*.5+.5)*255,o[u*4+1]=255,o[u*4+2]=(m*g*.5+.5)*255,o[u*4+3]=Se(.5+x*.028)*255}Lt.uNrmF.value?.dispose(),Lt.uNrmF.value=sa(o,r),Lt.uNrmF.value.wrapS=Lt.uNrmF.value.wrapT=ai}farSun(t){let e=this.FN,n=this.F,s=Math.hypot(t.x,t.z)||.001,r=t.y/s*(this.FS/e),a=t.x/s,o=t.z/s,l=512,c=e/l,h=new Float32Array(l*l);for(let u=0;u<l;u++)for(let f=0;f<l;f++){let d=f*c+.5,m=u*c+.5,g=n[(m|0)*e+(d|0)]+6,x=1;for(let p=2;p<260;p*=1.16){let y=d+a*p,M=m+o*p;if(y<0||M<0||y>=e||M>=e)break;let _=g+p*r-n[(M|0)*e+(y|0)];if(_<0&&(x=Math.min(x,Se(1+_/(p*.5+8))),!x))break}h[u*l+f]=x}for(let u=0;u<e;u++)for(let f=0;f<e;f++){let d=Se(f/c-.25,0,l-1.01),m=Se(u/c-.25,0,l-1.01),g=d|0,x=m|0,p=d-g,y=m-x,M=x*l+g;this.FD[(u*e+f)*4+1]=255*((h[M]*(1-p)+h[M+1]*p)*(1-y)+(h[M+l]*(1-p)+h[M+l+1]*p)*y)}Lt.uNrmF.value.needsUpdate=!0}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let f=0;f<a;f++)for(let d=0;d<a;d++)o[f*a+d]=this.base(t.x+(d-1)*n,t.z+(f-1)*n);let l=o[a+1];for(let f=0;f<33;f++)for(let d=0;d<33;d++){let m=(f*33+d)*3,g=(f+1)*a+d+1;s[m]=d*n,s[m+1]=o[g]-l,s[m+2]=f*n;let x=o[g-1]-o[g+1],p=o[g-a]-o[g+a],y=1/Math.hypot(x,2*n,p);r[m]=x*y,r[m+1]=2*n*y,r[m+2]=p*y}let c=t.size*.05+1;this.ring.forEach((f,d)=>{let m=(1089+d)*3;for(let g=0;g<3;g++)s[m+g]=s[f*3+g],r[m+g]=r[f*3+g];s[m+1]-=c});let h=new ue;h.setAttribute("position",new _e(s,3)),h.setAttribute("normal",new _e(r,3)),h.setIndex(this.index),h.computeBoundingSphere();let u=new le(h,this.mat);u.position.set(t.x,l,t.z),u.receiveShadow=!0,u.castShadow=t.size<=64,u.updateMatrixWorld(),u.matrixAutoUpdate=!1,u.visible=!1,t.mesh=u,this.g.add(u)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let c=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],h=!0;for(let u of c)u.mesh||(h=!1,s.push([o,u]));if(h||e>1e3){for(let u of c)r(u);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,c=r/o,h=a/o,u=this.S/e,f=new Float32Array(512*512);for(let d=0;d<512;d++)for(let m=0;m<512;m++){let g=m*2+.5,x=d*2+.5,p=n[(x|0)*e+(g|0)]+1.5,y=1,M=3;for(;M<420;){let _=g+c*M,T=x+h*M;if(_<0||T<0||_>=e||T>=e)break;let w=p+M*u*l-n[(T|0)*e+(_|0)];if(w<0&&(y=Math.min(y,Se(1+w/(M*u*.035+2))),y<=0))break;M*=1.13}f[d*512+m]=y}this.sh=f,this.farSun(t),this.traceGI();for(let d=0;d<e;d++)for(let m=0;m<e;m++){let g=Se(m/2-.25,0,510.9),x=Se(d/2-.25,0,510.9),p=g|0,y=x|0,M=g-p,_=x-y,T=y*512+p;s[(d*e+m)*4+3]=255*((f[T]*(1-M)+f[T+1]*M)*(1-_)+(f[T+512]*(1-M)+f[T+513]*M)*_)}Lt.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),c=new Float32Array(t*t),h=[];for(let f=0;f<8;f++)h.push([Math.cos(f*.7854+.2),Math.sin(f*.7854+.2)]);for(let f=0;f<t;f++)for(let d=0;d<t;d++){let m=(d+.5)*a,g=(f+.5)*a,x=n[(g|0)*e+(m|0)]+1,p=0,y=0;for(let[M,_]of h){let T=0,w=0,E=0;for(let b=2.5;b<170;b*=1.55){let S=m+M*b,C=g+_*b;if(S<0||C<0||S>=e||C>=e)break;let U=(n[(C|0)*e+(S|0)]-x)/(b*o);U>T&&(T=U,w=S,E=C)}let P=T*T/(1+T*T);p+=1-P,P>0&&(y+=P*s[(E>>1)*512+(w>>1)])}l[f*t+d]=p/8,c[f*t+d]=y/8}let u=(f,d,m)=>{let g=Se(d/a-.5,0,t-1.001),x=Se(m/a-.5,0,t-1.001),p=g|0,y=x|0,M=g-p,_=x-y,T=y*t+p;return(f[T]*(1-M)+f[T+1]*M)*(1-_)+(f[T+t]*(1-M)+f[T+t+1]*M)*_};for(let f=0;f<e;f++)for(let d=0;d<e;d++){let m=(f*e+d)*4;r[m+1]=Math.min(255,u(c,d,f)*255*1.6),r[m+3]=u(l,d,f)*255}Lt.uNrm.value.needsUpdate=!0}initTrees(t){let e=()=>{let C=document.createElement("canvas");return C.width=C.height=256,C},n=e(),s=n.getContext("2d");s.lineCap="round";let r=(()=>{let C=77;return()=>(C=C*16807%2147483647)/2147483647})(),a=(C,U,D,N,H)=>{s.strokeStyle=`rgb(${18+H*26},${34+H*38},${26+H*22})`,s.lineWidth=1.7,s.beginPath(),s.moveTo(C,U),s.lineTo(C+Math.cos(D)*N,U+Math.sin(D)*N),s.stroke()},o=(C,U,D,N)=>{s.strokeStyle="#2b2118",s.lineWidth=2,s.beginPath(),s.moveTo(C,U),s.lineTo(C+Math.cos(D)*N,U+Math.sin(D)*N),s.stroke();for(let H=0;H<N;H+=1.5){let V=C+Math.cos(D)*H,K=U+Math.sin(D)*H;for(let z of[-1,1])a(V,K,D+z*(.75+r()*.4),7+r()*6,r())}};s.strokeStyle="#33261a",s.lineWidth=5,s.beginPath(),s.moveTo(128,254),s.lineTo(128,16),s.stroke();for(let C=246;C>14;C-=11)for(let U of[-1,1]){let D=Math.min(112,(C+8)*.62)*(.75+r()*.3)*(C>215?.6:1);o(128,C,-Math.PI/2+U*(.95+r()*.15),D)}s.globalCompositeOperation="source-atop";for(let C=0;C<420;C++){let U=r()*256,D=r()*256,N=4+r()*13,H=s.createRadialGradient(U,D,0,U,D,N);H.addColorStop(0,`rgba(236,243,250,${.55+r()*.4})`),H.addColorStop(1,"rgba(236,243,250,0)"),s.fillStyle=H,s.fillRect(U-N,D-N,2*N,2*N)}let l=new gs(n);l.colorSpace=nn,l.anisotropy=8;let c=[],h=[],u=[],f=[],d=[],m=(C,U,D,N,H,V,K)=>{let z=c.length/3;for(let Q of[C,U,D,N])c.push(Q.x,Q.y,Q.z);for(let Q=0;Q<4;Q++)h.push(H[Q].x,H[Q].y,H[Q].z),f.push(...K);u.push(...V),d.push(z,z+1,z+2,z+2,z+1,z+3)},g=(C,U,D)=>new L(C,U,D);for(let C=0;C<6;C++){let U=C/6*6.283,D=(C+1)/6*6.283,N=.0135;m(g(Math.cos(U)*N,-.08,Math.sin(U)*N),g(Math.cos(D)*N,-.08,Math.sin(D)*N),g(Math.cos(U)*.003,.96,Math.sin(U)*.003),g(Math.cos(D)*.003,.96,Math.sin(D)*.003),[g(Math.cos(U),0,Math.sin(U)),g(Math.cos(D),0,Math.sin(D)),g(Math.cos(U),0,Math.sin(U)),g(Math.cos(D),0,Math.sin(D))],[.49,.02,.51,.02,.49,.5,.51,.5],[.45,.33,.25])}let x=19;for(let C=0;C<x;C++){let U=C/(x-1),D=.11+U*.845+(r()-.5)*.02,N=(.185*Math.pow(1-U,.72)*(U<.12?.72:1)+.02)*(.62+r()*.62),H=Math.round(6.4-U*2+r()*1.4);for(let V=0;V<H;V++){let K=(V+r()*.5)/H*6.283+C*2.4,z=Math.cos(K),Q=Math.sin(K),rt=N*.5,gt=N*(.55-U*.62+r()*.12),zt=N*(.62+r()*.72),Kt=-Q*rt,Z=z*rt,nt=(r()-.5)*.03,At=g(z*.004,D,Q*.004),ft=g(z*zt*.55,D-gt*.35,Q*zt*.55),Vt=g(z*zt,D-gt,Q*zt),dt=g(Kt,nt,Z),_t=g(z*.4,.8,Q*.4).normalize(),Mt=g(z*.75,.6,Q*.75).normalize(),ct=.5+.5*U,Zt=[ct*.55,ct*.55,ct*.55],k=g(0,-rt*.38,0),Qe=(Dt,I)=>[Dt.clone().addScaledVector(dt,I).add(k.clone().multiplyScalar(I)),Dt.clone(),Dt.clone().addScaledVector(dt,-I).add(k.clone().multiplyScalar(I))],he=Qe(At,.8),ce=Qe(ft,1),Xt=Qe(Vt,.9),ae=c.length/3;[[he,0,_t,Zt],[ce,.5,Mt,[.85*ct+.15,.85*ct+.15,.85*ct+.15]],[Xt,1,Mt,[1.15,1.15,1.15]]].forEach(([Dt,I,A,G])=>Dt.forEach((tt,it)=>{c.push(tt.x,tt.y,tt.z),h.push(A.x,A.y,A.z),u.push(it/2,I),f.push(...G)}));for(let Dt=0;Dt<2;Dt++)for(let I=0;I<2;I++){let A=ae+Dt*3+I;d.push(A,A+3,A+1,A+1,A+3,A+4)}}}let p=new ue;p.setAttribute("position",new Nt(c,3)),p.setAttribute("normal",new Nt(h,3)),p.setAttribute("uv",new Nt(u,2)),p.setAttribute("color",new Nt(f,3)),p.setIndex(d);let y=256,M=new Ge(y,y*2,{generateMipmaps:!0,minFilter:oi}),_=new ms,T=new Hn({map:l,vertexColors:!0,alphaTest:.3,side:Ae}),w=new le(p,T);_.add(w);let E=new Xi(-.26,.26,1,-.02,.1,10);E.position.z=5;let P=t.getClearColor(new Ut),b=t.getClearAlpha();t.setClearColor(2767412,0),t.setRenderTarget(M),t.clear(),t.render(_,E),t.setRenderTarget(null),t.setClearColor(P,b),this.nearMat=De(new Ce({alphaToCoverage:!this.q.L?.ssr,map:l,vertexColors:!0,alphaTest:.38,side:Ae,roughness:.85}),C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}`).replace("#include <project_vertex>","#include <project_vertex>"),C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}").replace("#include <common>",`#include <common>
uniform float uNear;`)}),this.near=new Ln(p,this.nearMat,this.q.near),this.near.castShadow=!0,this.near.receiveShadow=!0,this.near.frustumCulled=!1,this.near.userData.keep=1,this.near.customDepthMaterial=new ar({depthPacking:Oo,map:l,alphaTest:.38,side:Ae});let S=new ps(1,1,1,1);this.pg=S,this.bbMat=De(new Ce({alphaToCoverage:!this.q.L?.ssr,map:M.texture,alphaTest:.33,roughness:.9,side:Ae}),C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;`).replace("#include <beginnormal_vertex>","vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);").replace("#include <begin_vertex>","float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;"),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;uniform float uNear;`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;`)}),this.bbD=new ar({depthPacking:Oo,map:M.texture,alphaTest:.33,side:Ae}),this.bbD.onBeforeCompile=C=>{Object.assign(C.uniforms,Lt),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;`).replace("#include <begin_vertex>","vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;")},this.nearPos=new L(1e9,0,0)}cell(t,e){let n=t*64+e,s=this.cells.get(n);if(s)return s;let r=128,a=-this.hd+t*r,o=-this.hd+e*r,l=this.q.tstep,c=Math.floor(r/l),h=[],u=-1e9,f=1e9;for(let d=0;d<c;d++)for(let m=0;m<c;m++){let g=t*c+m,x=e*c+d,p=a+(m+.15+dn(g,x,1)*.7)*l,y=o+(d+.15+dn(g,x,2)*.7)*l,M=this.samp(this.mf,p,y);if(M<.1||dn(g,x,3)>M*(.35+.75*qn(p/34,y/34)))continue;let _=this.N,T=Se((p+this.hd)/this.S*_|0,0,_-1),w=Se((y+this.hd)/this.S*_|0,0,_-1);if(this.clr[w*_+T]||this.mp[w*_+T]>60)continue;let E=this.grad(p,y);if(E[0]*E[0]+E[1]*E[1]>1.3)continue;let P=this.base(p,y),b=Se((Lt.uTreeY.value-P)/220+.35,.35,1);h.push(p,P-.15,y,(6+dn(g,x,4)**1.5*13)*b),u=Math.max(u,P),f=Math.min(f,P)}if(s={a:new Float32Array(h),n:h.length/4,mesh:null},s.n){let d=new hr;d.index=this.pg.index,d.setAttribute("position",this.pg.attributes.position),d.setAttribute("normal",this.pg.attributes.normal),d.setAttribute("uv",this.pg.attributes.uv),d.setAttribute("ins",new Yi(s.a,4)),d.instanceCount=s.n,d.boundingSphere=new In(new L(a+64,(u+f)/2+8,o+64),100+(u-f)/2);let m=new le(d,this.bbMat);m.receiveShadow=!1,m.castShadow=!0,m.customDepthMaterial=this.bbD,m.matrixAutoUpdate=!1,this.g.add(m),s.mesh=m}return this.cells.set(n,s),s}updateTrees(t){if(!this.near)return;this.near.parent||this.g.add(this.near);let e=this.q.far,n=128,s=this.S/n,r=(t.x+this.hd)/n,a=(t.z+this.hd)/n,o=Math.ceil(e/n),l=0,c=this.boot?1e9:2,h=[];for(let u=0;u<s;u++)for(let f=0;f<s;f++){let d=Math.hypot(f+.5-r,u+.5-a)*n,m=f*64+u,g=this.cells.get(m);d<e?g?g.mesh&&(g.mesh.visible=!0,g.mesh.geometry.instanceCount=d>700?Math.ceil(g.n*.6):g.n):h.push([d,f,u]):g?.mesh&&(g.mesh.visible=!1)}h.sort((u,f)=>u[0]-f[0]);for(let[,u,f]of h){if(l++>=c)break;this.cell(u,f)}if(this.nearPos.distanceTo(t)>6||l){this.nearPos.copy(t);let u=[],f=Lt.uNear.value+7;for(let M=Math.floor(a-1);M<=a+1;M++)for(let _=Math.floor(r-1);_<=r+1;_++){if(_<0||M<0||_>=s||M>=s)continue;let T=this.cells.get(_*64+M);if(T)for(let w=0;w<T.n;w++){let E=Math.hypot(T.a[w*4]-t.x,T.a[w*4+2]-t.z);E<f&&u.push([E,T.a,w*4])}}u.sort((M,_)=>M[0]-_[0]);let d=new qt,m=new xe,g=new L(0,1,0),x=new L,p=new L,y=Math.min(u.length,this.q.near);for(let M=0;M<y;M++){let[,_,T]=u[M],w=_[T+3];m.setFromAxisAngle(g,_[T]*7.3),d.compose(x.set(_[T],_[T+1],_[T+2]),m,p.set(w*1.05,w,w*1.05)),this.near.setMatrixAt(M,d)}this.near.count=y,this.near.instanceMatrix.needsUpdate=!0}}hitTree(t,e,n,s){let r=Math.floor((t+this.hd)/128),a=Math.floor((n+this.hd)/128);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.cells.get(o*64+l);if(!c||o<0||l<0)continue;let h=c.a;for(let u=0;u<h.length;u+=4){let f=h[u]-t,d=h[u+2]-n;if(f*f+d*d<s*s&&e<h[u+1]+h[u+3]*.75)return[f,d]}}return null}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),c=r*o+a*l,h=-r*l+a*o;if(Math.abs(c)<s[2]/2+.3&&Math.abs(h)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildVillage(){let t=[],e=[],n=[],s=[],r=[],a=d=>new Ut(d).toArray(),o=[7029798,8213040,4993568,9071178,13616306,12102296].map(a),l=[.93,.95,.98],c=(d,m,g,x)=>{let p=t.length/3,y=new L(...d[1]).sub(new L(...d[0])),M=new L(...d[3]).sub(new L(...d[0])),_=y.cross(M).normalize();for(let T of d)t.push(...T),e.push(_.x,_.y,_.z),n.push(...m);s.push(0,0,g,0,g,x,0,x),r.push(p,p+1,p+2,p,p+2,p+3)};if(this.b.forEach((d,m)=>{let[g,x,p,y,M,_]=d;_||(_=Math.min(p,y)>25?10:6.5);let T=Math.cos(M),w=Math.sin(M),E=(dt,_t,Mt)=>[g+dt*T-_t*w,Mt,x+dt*w+_t*T],P=1e9,b=-1e9;for(let[dt,_t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Mt=E(dt*p/2,_t*y/2,0),ct=this.base(Mt[0],Mt[2]);P=Math.min(P,ct),b=Math.max(b,ct)}let S=P-1,C=Math.max(P+_,b+2.6),U=o[Math.floor(dn(m,3)*6)],D=p/2,N=y/2,H=p>=y,V=Math.min((H?y:p)*.28,6);d.top=C+V;let K=C-S,z=E(-D,-N,S),Q=E(D,-N,S),rt=E(D,N,S),gt=E(-D,N,S),zt=dt=>[dt[0],C,dt[2]];c([Q,z,zt(z),zt(Q)],U,p,K),c([rt,Q,zt(Q),zt(rt)],U,y,K),c([gt,rt,zt(rt),zt(gt)],U,p,K),c([z,gt,zt(gt),zt(z)],U,y,K);let Kt=.9,Z=C-.25,nt=C+V,At=.45,ft=(dt,_t)=>{let Mt=(ct,Zt,k)=>E(ct,Zt,k+dt);if(H){let ct=D+Kt,Zt=N+Kt;c([Mt(ct,-Zt,Z),Mt(-ct,-Zt,Z),Mt(-ct,0,nt),Mt(ct,0,nt)],_t,0,0),c([Mt(-ct,Zt,Z),Mt(ct,Zt,Z),Mt(ct,0,nt),Mt(-ct,0,nt)],_t,0,0)}else{let ct=N+Kt,Zt=D+Kt;c([Mt(-Zt,-ct,Z),Mt(-Zt,ct,Z),Mt(0,ct,nt),Mt(0,-ct,nt)],_t,0,0),c([Mt(Zt,ct,Z),Mt(Zt,-ct,Z),Mt(0,-ct,nt),Mt(0,ct,nt)],_t,0,0)}};ft(0,[.13,.1,.08]),ft(At,l);let Vt=(dt,_t,Mt,ct)=>{c([dt,_t,Mt,Mt],ct,0,0)};if(H)for(let dt of[-1,1]){let _t=E(dt*D,-N,C),Mt=E(dt*D,N,C),ct=E(dt*D,0,nt);dt>0?Vt(Mt,_t,ct,U):Vt(_t,Mt,ct,U)}else for(let dt of[-1,1]){let _t=E(-D,dt*N,C),Mt=E(D,dt*N,C),ct=E(0,dt*N,nt);dt>0?Vt(_t,Mt,ct,U):Vt(Mt,_t,ct,U)}if(H)for(let dt of[-1,1]){let _t=E(-D-Kt,dt*(N+Kt),Z),Mt=E(D+Kt,dt*(N+Kt),Z),ct=Zt=>[Zt[0],Zt[1]+At,Zt[2]];dt>0?c([_t,Mt,ct(Mt),ct(_t)],l,0,0):c([Mt,_t,ct(_t),ct(Mt)],l,0,0)}else for(let dt of[-1,1]){let _t=E(dt*(D+Kt),-N-Kt,Z),Mt=E(dt*(D+Kt),N+Kt,Z),ct=Zt=>[Zt[0],Zt[1]+At,Zt[2]];dt>0?c([Mt,_t,ct(_t),ct(Mt)],l,0,0):c([_t,Mt,ct(Mt),ct(_t)],l,0,0)}}),!t.length)return;let h=new ue;h.setAttribute("position",new Nt(t,3)),h.setAttribute("normal",new Nt(e,3)),h.setAttribute("color",new Nt(n,3)),h.setAttribute("wuv",new Nt(s,2)),h.setIndex(r);let u=De(new Ce({vertexColors:!0,roughness:.85,side:Ae}),d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=wuv;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}`)}),f=new le(h,u);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,this.g.add(f)}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let y of this.lifts){let M=y.c||"",_=M=="cable_car",T=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(M);if(/magic|rope|zip|goods/.test(M))continue;let w=[];if(this.each(y.p,8,(D,N)=>w.push([D,N])),w.length<8)continue;let E=_?60:T?8:12,P=_?22:T?6:11,b=[];for(let D=0;D<w.length;D+=E)b.push(D);b[b.length-1]!=w.length-1&&b.push(w.length-1);let S=b.map(D=>this.base(...w[D])+P),C=[];for(let D=0;D<b.length-1;D++){let N=b[D],H=b[D+1],V=0;for(let K=N;K<=H;K++){let z=(K-N)/(H-N);V=Math.max(V,this.base(...w[K])+5-(S[D]*(1-z)+S[D+1]*z-z*(1-z)*(H-N)*.35))}S[D]+=V*.5,S[D+1]+=V*.6}for(let D=0;D<b.length-1;D++){let N=b[D],H=b[D+1];for(let V=N;V<H;V++){let K=(V-N)/(H-N);C.push(new L(w[V][0],S[D]*(1-K)+S[D+1]*K-K*(1-K)*(H-N)*.35,w[V][1]))}}if(!_){let D=C.length,N=T?3.7:3;for(let H=0;H<6;H++){let V=_n(0,6,H);for(let K of[H,D-1-H]){let z=C[K],Q=this.base(z.x,z.z)+N;z.y=Q+(z.y-Q)*V}}S[0]=this.base(...w[0])+N+.3,S[S.length-1]=this.base(...w[w.length-1])+N+.3}b.forEach((D,N)=>{let H=Math.min(D,w.length-2),V=Math.atan2(w[H+1][0]-w[H][0],w[H+1][1]-w[H][1]),K=this.base(...w[D]);t.push([w[D][0],K,w[D][1],S[N]-K,V,T])});let U=_?4:2.2;for(let D of[-1,1])for(let N=0;N<C.length-1;N++){let H=C[N],V=C[N+1],K=V.x-H.x,z=V.z-H.z,Q=Math.hypot(K,z)||1;e.push(H.x+z/Q*U*D,H.y,H.z-K/Q*U*D,V.x+z/Q*U*D,V.y,V.z-K/Q*U*D)}T?this.tl.push({path:C,wd:U,len:C.length,n:Math.floor(C.length/2.2)}):this.lf.push({path:C,wd:U,gap:_?1e4:/chair/.test(M)?3:8,cabin:!/chair/.test(M),len:C.length})}if(!t.length)return;let n=De(new Ce({color:8226188,metalness:.7,roughness:.45})),s=new Ln(new Wn(.28,.45,1,10),n,t.length*2),r=new Ln(new We(5.4,.35,.5),n,t.length),a=new qt,o=new xe,l=new L(0,1,0);t.forEach((y,M)=>{o.setFromAxisAngle(l,y[4]);for(let _ of[0,1]){let T=y[5]?_?2.55:-2.55:0,w=y[5]?.5:1;a.compose(new L(y[0]+Math.cos(y[4])*T,y[1]+y[3]/2-1+(_&&!y[5]?-500:0),y[2]-Math.sin(y[4])*T),o,new L(w,y[3]+2.4,w)),s.setMatrixAt(M*2+_,a)}a.compose(new L(y[0],y[1]+y[3]+.2,y[2]),o,new L(1,1,1)),r.setMatrixAt(M,a)});for(let y of[s,r])y.frustumCulled=!1,y.castShadow=!0,this.g.add(y);this.towers=t;let c=new ue;c.setAttribute("position",new Nt(e,3));let h=new So(c,De(new $r({color:1711392})));h.frustumCulled=!1,this.g.add(h);let u=y=>{let M=[],_=[],T=[],w=[];for(let[P,b]of y){let S=M.length/3,C=new Ut(b);M.push(...P.attributes.position.array),_.push(...P.attributes.normal.array);for(let U=0;U<P.attributes.position.count;U++)T.push(C.r,C.g,C.b);for(let U of P.index.array)w.push(U+S)}let E=new ue;return E.setAttribute("position",new Nt(M,3)),E.setAttribute("normal",new Nt(_,3)),E.setAttribute("color",new Nt(T,3)),E.setIndex(w),E},f=(y,M,_,T,w,E)=>new We(y,M,_).translate(T,w,E),d=u([[f(.08,1.9,.08,0,-.95,0),3355443],[f(1.75,.75,1.9,0,-3.35,0),12855324],[f(1.7,1,1.85,0,-2.5,0),791576],[f(1.8,.14,1.95,0,-1.95,0),15331058]]),m=u([[f(.09,1.35,.09,0,-.7,0),9080982],[f(.34,.3,.26,0,-.08,0),6120296],[f(2.5,.1,.1,0,-1.38,-.02),9080982],[f(.08,1.35,.08,-1.22,-2,-.05),9080982],[f(.08,1.35,.08,1.22,-2,-.05),9080982],[f(2.4,.1,.52,0,-2.62,.1),1447964],[f(2.4,.62,.09,0,-2.24,-.17),1447964],[f(2.5,.06,.06,0,-2.3,.42),9080982],[f(.06,.06,.62,-1.22,-2.3,.12),9080982],[f(.06,.06,.62,1.22,-2.3,.12),9080982],[f(.05,.62,.05,0,-2.66,.5),9080982],[f(1.5,.05,.05,0,-2.98,.52),9080982]]),g=De(new Ce({vertexColors:!0,roughness:.3,metalness:.2}));this.tl.length&&(this.tb=new Ln(u([[f(.05,3.6,.05,0,-1.8,0),15250432],[f(.26,.34,.26,0,-.25,0),2105893],[f(1.15,.07,.07,0,-3.6,0),2105893]]),g,this.tl.reduce((y,M)=>y+M.n*2,0)),this.tb.frustumCulled=!1,this.tb.castShadow=!0,this.g.add(this.tb));let x=0,p=0;for(let y of this.lf){let M=Math.min(70,Math.max(1,Math.floor(y.len/y.gap)));y.n=M,y.cabin?x+=M*2:p+=M*2}this.cab=new Ln(d,g,Math.max(1,x)),this.chr=new Ln(m,g,Math.max(1,p));for(let y of[this.cab,this.chr])y.frustumCulled=!1,y.castShadow=!0,this.g.add(y)}liftPos(t,e,n,s){let r=Lt.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],c=t.path[o+1],h=c.x-l.x,u=c.z-l.z,f=Math.hypot(h,u)||1,d=new L().lerpVectors(l,c,a-o);return d.x+=u/f*t.wd*n,d.z-=h/f*t.wd*n,{p:d,yaw:Math.atan2(h*n,u*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let c=this.liftPos(a,l,o,r),h=c.p.y-(r?3.6:2.55)-t.y;if(c.left<8||h>2.2||h<-2)continue;let u=Math.hypot(c.p.x-t.x,c.p.z-t.z);u<n&&(n=u,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let c=0,h=new qt,u=new xe,f=new L(0,1,0),d=new L(1,1,1),m=Lt.uTime.value*.42;for(let g of this.tl)for(let x=0;x<g.n;x++)for(let p of[-1,1]){let y=((x/g.n*(g.len-2)+m*p)%(g.len-2)+g.len-2)%(g.len-2),M=y|0,_=g.path[M],T=g.path[M+1],w=T.x-_.x,E=T.z-_.z,P=Math.hypot(w,E)||1,b=new L().lerpVectors(_,T,y-M);b.x+=E/P*g.wd*p,b.z-=w/P*g.wd*p,u.setFromAxisAngle(f,Math.atan2(w*p,E*p)),h.compose(b,u,d),this.tb.setMatrixAt(c++,h)}this.tb.instanceMatrix.needsUpdate=!0}let n=new qt,s=new xe,r=new L(0,1,0),a=new L(1,1,1),o=new L,l=Lt.uTime.value*.5;for(let c of this.lf)for(let h=0;h<c.n;h++)for(let u of[-1,1]){let f=((h/c.n*(c.len-2)+l*u)%(c.len-2)+c.len-2)%(c.len-2),d=f|0,m=c.path[d],g=c.path[d+1],x=g.x-m.x,p=g.z-m.z,y=Math.hypot(x,p)||1;o.lerpVectors(m,g,f-d),o.x+=p/y*c.wd*u,o.z-=x/y*c.wd*u,s.setFromAxisAngle(r,Math.atan2(x*u,p*u)),n.compose(o,s,a),c.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};var kd="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Bd=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=textureLod(tD,q,0.).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,Ko=class extends Un{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new Ge(4,4,{depthBuffer:!1});let n=()=>({tD:{value:null},P:{value:new qt},uR:{value:new st}});this.a=new ze({glslVersion:Wr,depthTest:!1,depthWrite:!1,defines:{AO:e.ao},uniforms:{...n(),sV:{value:new L}},vertexShader:kd,fragmentShader:Bd+`
layout(location=0) out vec4 o0;uniform vec3 sV;
void main(){float z=vz(u);vec3 p=vp(u,z);float dist=length(p),j=ign(gl_FragCoord.xy),ao=1.,cs=1.;
 if(dist<140.){vec3 n=nr(u,p);float occ=0.;for(int i=0;i<AO;i++){float f=(float(i)+fract(j*7.3+.5))/float(AO),an=float(i)*2.39996+j*6.2832,r=mix(.08,1.7,f*f)*max(1.,dist*.03);vec2 q=u+vec2(cos(an),sin(an))*min(r*P[1][1]*.5/-z,.2)*vec2(uR.y/uR.x,1.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=vp(q)-p;float d2=dot(v,v);occ+=max(dot(v,n)/sqrt(d2+1e-5)-.12,0.)/(1.+d2/(r*r)*1.6);}
  ao=mix(1.,clamp(1.-occ/float(AO)*2.1,0.,1.),1.-smoothstep(70.,140.,dist));
  if(dist<26.){float st=.022*max(1.,dist*.09),t=st*(.4+j);for(int i=0;i<8;i++){vec3 q=p+n*(.015+dist*.004)+sV*t;vec2 s=pj(q);if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float dz=vz(s)-q.z;if(dz>.015+dist*.004&&dz<.05+t*.14){cs=0.;break;}t+=st*(1.+float(i)*.35);}cs=mix(cs,1.,smoothstep(8.,24.,dist));}}
 o0=vec4(ao,cs,0.,1.);}`}),this.b=new ze({glslVersion:Wr,depthTest:!1,depthWrite:!1,uniforms:{...n(),tC:{value:null},t0:{value:null},hR:{value:new st},uK:{value:1}},vertexShader:kd,fragmentShader:Bd+`
layout(location=0) out vec4 o;uniform sampler2D tC,t0;uniform vec2 hR;uniform float uK;
void main(){vec3 c=texture(tC,u).rgb;float z=vz(u);if(z>-140.){vec2 e=1./hR;vec3 s=vec3(1e-4);for(int i=0;i<4;i++){vec2 q=u+(vec2(i&1,i>>1)*2.-1.)*e;float w=exp(-abs(vz(q)-z)/(.05-z*.025));s+=vec3(texture(t0,q).xy,1.)*w;}s/=s.z;
 float l=dot(c,vec3(.3,.6,.1));c*=mix(1.,s.y,.5*smoothstep(.12,.6,l)*uK)*mix(s.x,1.,.35*smoothstep(.4,1.2,l));}o=vec4(c,1.);}`}),this.q=new Zi(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let o of[r,a])o.tD.value=n.depthTexture,o.P.value.copy(s.projectionMatrix);a.tC.value=n.texture,r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.sV.value.copy(Lt.uSun.value).transformDirection(s.matrixWorldInverse),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.texture,this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var Ft=(i,t,e)=>new L(i,t,e),Zh=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ms=.185,ra=.095,xr=[["hips",Ft(0,.9,0),Ft(0,1.12,0),Ft(0,0,1)],["chest",Ft(0,1.12,0),Ft(0,1.46,0),Ft(0,0,1)],["head",Ft(0,1.5,0),Ft(0,1.72,0),Ft(0,0,1)]];for(let i of[1,-1])xr.push(["ua",Ft(Ms*i,1.42,0),Ft((Ms+.2)*i,1.21,0),Ft(0,0,1)],["la",Ft((Ms+.2)*i,1.21,0),Ft((Ms+.385)*i,1.025,.02),Ft(0,0,1)],["ha",Ft((Ms+.385)*i,1.025,.02),Ft((Ms+.47)*i,.94,.03),Ft(0,0,1)],["th",Ft(ra*i,.9,0),Ft((ra+.025)*i,.5,.02),Ft(0,0,1)],["sh",Ft((ra+.025)*i,.5,.02),Ft((ra+.03)*i,.1,-.01),Ft(0,0,1)]);var Hd=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new qt().makeBasis(n,s,e)},Uv=xr.map(i=>Hd(i[2].clone().sub(i[1]),i[3]).invert()),Gd={};async function Wd(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new ue,l=new Int16Array(t,s+a.p,a.nv*3),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;o.setAttribute("position",new _e(c,3)),o.setAttribute("normal",new _e(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new _e(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new _e(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new _e(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new _e(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}Gd[i]=r}))}var Qo=[1052948,3816771,9278104,15657696,7031349,12159573,8134436,13647914,15239470,15319610,5008188,2050618,2781071,2047898,5913478,14256808],oa={gear:["Skis","Snowboard"],top:["Hoodie","Knit","Tee and thermal"],pants:["Cargo","Denim","Camo","Cord"],head:["Beanie","Helmet","No hat"],eye:["Shades","Goggles","None"],skis:["Black","Stripes","Flame","Wood"]},jo=[{n:"Blackout",top:0,tc:0,ac:3,pants:1,pc:12,head:0,hc:0,eye:0,skis:0},{n:"Woodland",top:0,tc:0,ac:9,pants:2,pc:10,head:0,hc:10,eye:0,skis:0},{n:"Knitwear",top:1,tc:2,ac:3,pants:0,pc:4,head:0,hc:12,eye:2,skis:1},{n:"Skate dad",top:2,tc:1,ac:3,pants:1,pc:13,head:2,hc:4,eye:0,skis:3},{n:"Contest",top:0,tc:7,ac:0,pants:0,pc:0,head:1,hc:3,eye:1,skis:2},{n:"Lavender",top:0,tc:14,ac:3,pants:3,pc:5,head:0,hc:9,eye:0,skis:1}];function Od(i){let e=i?1.56:1.78,n=[],s=[],r=[],a=[];for(let c=0;c<=44;c++){let h=c/44,u=(h-.47)*e,f=Math.abs(h-.5)*2,d=i?.124+.026*f*f:.053+.013*f*f;d*=Math.pow(Zh(Math.min(h,1-h)/(i?.13:.075)),.5)*.96+.04;let m=Math.max(0,(h-.84)/.16),g=Math.max(0,(.16-h)/.16),x=.15*Math.pow(m,1.9)+.145*Math.pow(g,1.9)+.012*(1-f*f);for(let[p,y]of[[-1,1],[1,1],[1,-1],[-1,-1]])n.push(p*d,x+(y>0?.014:0),u),r.push(p*.5+.5,y>0?h:-1)}let o=[];for(let c=0;c<44;c++)for(let h=0;h<4;h++){let u=c*4+h,f=c*4+(h+1)%4,d=u+4,m=f+4;a.push(u,d,f,f,d,m)}let l=new ue;return l.setAttribute("position",new Nt(n,3)),l.setAttribute("uv",new Nt(r,2)),l.setIndex(a),l=l.toNonIndexed(),l.computeVertexNormals(),l}var $h=null;function Nv(){if($h)return $h;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),$h=new gs(i)}var Vd=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},aa=class{constructor(t=0,e=!1){let n=Gd[e?"rider_lo":"rider"];this.root=new an,this.bones=xr.map(()=>{let P=new Yr;return this.root.add(P),P});let s=xr.map(P=>new qt().makeTranslation(-P[1].x,-P[1].y,-P[1].z));this.uj={value:new Ut},this.up={value:new Ut},this.ua={value:new Ut},this.uf={value:0},this.us={value:new st};let r=De(new Ce({roughness:.8,envMapIntensity:.95}),P=>{Vd(".6",!0,"uniform vec3 cJ,cP,cA;uniform vec2 uSty;uniform sampler2D tBack;")(P),Object.assign(P.uniforms,{cJ:this.uj,cP:this.up,cA:this.ua,uFlap:this.uf,uSty:this.us,tBack:{value:Nv()}}),P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_maps>",`
   {vec3 p=vP;float ax=abs(p.x),along=(ax-.185)*.69-(p.y-1.42)*.724;bool arm=ax>.235&&p.y>.86&&along>.03;float w=.0017,st=0.;
   float glove=arm?smoothstep(.498,.501,along):0.,pants=arm?0.:1.-smoothstep(.716,.719,p.y);
   vec3 c=cJ,bn=vec3(0.);float rib=arm?smoothstep(.452,.456,along):1.-smoothstep(.756,.760,p.y);
   vec2 q=arm?vec2(along,atan(p.z,(ax-.185)*.724+(p.y-1.42)*.69)*.08):vec2(p.y,atan(p.x,p.z)*.2);
   if(uSty.x<.5){if(!arm&&p.z<-.03){vec2 u=vec2(.5-p.x*2.7,(p.y-.93)*2.7);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&p.y<1.30)c=mix(c,cA,texture2D(tBack,u).r*.92);}if(!arm&&p.z>0.&&p.x>.05&&p.x<.13&&p.y>1.21&&p.y<1.29)c=mix(c,cA,texture2D(tBack,vec2((p.x-.05)/.08,(p.y-1.21)/.08*.62+.38)).r*.9);if(!arm&&p.z>.10){float k=abs(p.y-.925),wd=.128-.045*smoothstep(.93,1.02,p.y);st+=smoothstep(w,0.,abs(ax-wd+.006))*step(k,.10)+smoothstep(w,0.,abs(p.y-1.022))*step(ax,wd);}if(ax<.05&&p.z>.10&&p.y>1.26&&p.y<1.45&&ax>.024&&ax<.042)c=mix(c,cA,.0);}
   else if(uSty.x<1.5){vec2 k=q*vec2(105.,105.);float v=abs(sin(k.y*3.1416+floor(k.x)*.0)),h=fract(k.x+.35*abs(sin(k.y*3.1416)));c*=.62+.50*smoothstep(.0,.55,h)*(1.-smoothstep(.75,1.,h))+.12*v;bn.xy+=vec2(cos(k.y*6.2832)*.42,(h-.5)*.7);}
   else{if(arm&&along>.215){c=cA;st+=smoothstep(w,0.,abs(along-.220));float t=sin(q.y*640.);bn.x+=t*.10;c*=.95+.05*t;}rib=arm?rib:0.;if(!arm&&p.z<-.03&&p.y<1.30&&p.y>.93){vec2 u=vec2(.5-p.x*2.7,(p.y-.93)*2.7);if(u.x>0.&&u.x<1.)c=mix(c,cA,texture2D(tBack,u).r*.85);}}
   rib*=1.-pants;if(uSty.x>.5&&uSty.x<1.5)bn*=1.-pants;if(rib>.0&&uSty.x<1.5){float t=sin(q.y*(arm?700.:640.));c*=1.-rib*.12*(1.-t);bn.x+=rib*t*.32;}
   if(!arm&&p.y>1.43&&p.z<-.06)c*=.80;st+=arm?smoothstep(w,0.,abs(along-.02)):smoothstep(w,0.,abs(ax-.200))*step(1.28,p.y);
   vec3 pc=cP;float ps=uSty.y;vec4 n1=texture2D(uNoise,p.xy*1.1+p.zz*.7),n2=texture2D(uNoise,p.xy*3.7+p.zz*2.9);
   if(ps>.5&&ps<1.5){float fade=smoothstep(.17,.02,abs(p.y-.66))*.5+smoothstep(.10,.0,abs(p.y-.50))*.55;fade*=smoothstep(-.02,.09,p.z);float tw=sin((p.x+p.y*1.1+p.z)*1500.);pc=mix(vec3(dot(pc,vec3(.33))),pc,.50)*1.05;pc=mix(pc*(.72+.36*n2.x),vec3(.56,.62,.70),fade*(.35+.4*n1.y));pc*=.93+.07*tw;float s1=smoothstep(w,0.,abs(p.z+.004)-.0022)*step(.17,ax);pc=mix(pc,vec3(.62,.36,.13),s1*step(.35,fract(p.y*150.))*.9);}
   else if(ps>1.5&&ps<2.5){float a=n1.x,b=n1.y,e=n2.x;pc=mix(cP*.75,cP*1.5+.06,smoothstep(.50,.53,a));pc=mix(pc,vec3(.13,.09,.05),smoothstep(.55,.58,b));pc=mix(pc,vec3(.018,.02,.015),smoothstep(.60,.63,e*.55+(1.-a)*.55));pc=mix(pc,vec3(.42,.38,.24),smoothstep(.66,.69,b*.5+e*.6));}
   else if(ps>2.5){float t=sin(atan(p.x-sign(p.x)*.14,p.z)*70.);pc*=.80+.22*t;if(pants>.5)bn.x+=t*.45;}
   else{st+=0.;}
   float sp=smoothstep(w,0.,abs(p.z+.004))*step(.17,ax)+smoothstep(w,0.,abs(p.y-.672))*step(.225,ax)+smoothstep(w,0.,abs(p.y-.135));
   c=mix(c,pc,pants);st=mix(st,ps>.5&&ps<1.5?0.:sp,pants);
   c=mix(c,vec3(.020),glove);c=mix(c,vec3(.10,.10,.11),glove*step(abs(along-.512),.008));
   vec4 b1=texture2D(uBump,p.xy*vec2(2.3,3.1)+p.zz*1.3),wv=texture2D(uBump,p.xy*33.+p.zz*29.);c*=.88+.20*b1.z+.07*(wv.z-.5);c*=1.-.45*clamp(st,0.,1.);
   c=mix(c,vec3(.86,.90,.95),smoothstep(.22,.09,p.y)*smoothstep(.45,.85,b1.z)*.35);
   diffuseColor.rgb=c;roughnessFactor=mix(.86,.55,glove);
   normal=normalize(normal+vec3((b1.xy-.5)*.20+(wv.xy-.5)*.22,0.)+bn*.55*(1.-glove)*smoothstep(9.,2.5,length(vViewPosition)));}`)}),a=this.body=new yo(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new _o(this.bones,s),new qt);let o={value:0},l=(P,b=.5,S=0,C=".25")=>De(new Ce({color:P,roughness:b,metalness:S}),U=>{Vd(C,!1)(U),U.uniforms.uFlap=o}),c=(P,b=.5,S=0)=>De(new Ce({color:P,roughness:b,metalness:S}));this.accent=l(16777215,.55),this.acc2=c(16777215,.35);let h=(P,b,S,C=0,U=0,D=0)=>{let N=new le(b,S);return N.position.set(C,U,D),N.castShadow=!0,N.receiveShadow=!0,P.add(N),N},u=this.head=new an;this.root.add(u);let f=l(1184534,.55),d=c(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let m=l(16742946,.05,1),g=l(723725,.08,.6);m.envMapIntensity=1.7,g.envMapIntensity=1.4,this.skin=l(12156767,.55,0,".4"),this.hair=l(3810327,.75,0,".5"),this.knit=l(2236962,.95,0,".8");let x=this.hm={};for(let[P,b]of[["face",this.skin],["hair",this.hair],["beanie",this.knit],["helmet",this.helm],["pads",f],["buff",this.buff],["strap",this.accent],["frame",f],["lens",m],["shades",g]])x[P]=h(u,n[P],b);this.flex={value:new st},this.fv=new st,this.skis=[],this.boots=[],this.skP=[],this.bdP=[];let p=document.createElement("canvas");p.width=64,p.height=1024,this.cv=p,this.skTex=new gs(p),this.skTex.colorSpace=nn,this.skTex.anisotropy=8,this.flex={value:new st},this.fv=new st;let y=De(new Ce({map:this.skTex,roughness:.5}),P=>{P.uniforms.uFx=this.flex,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uFx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}`)}),M=Od(1),_=Od(),T=this.boot=l(2303531,.34),w=l(12830925,.28,.95),E=c(12107202,.3,.9);for(let P of[1,-1]){let b=new an;this.root.add(b);let S=b.children.length;h(b,_,y),h(b,new We(.062,.016,.34),d,0,.026,-.01),h(b,new Jr(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),h(b,new We(.046,.03,.06),d,0,.04,.196),h(b,new We(.05,.026,.05),E,0,.066,.15),h(b,new Jr(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),h(b,new We(.046,.05,.058),d,0,.046,-.196),h(b,new We(.03,.018,.085),d,0,.102,-.205).rotation.x=.35;for(let U=S;U<b.children.length;U++)this.skP.push(b.children[U]);if(P>0){this.bdP.push(h(b,M,y));for(let U of[-1,1]){this.bdP.push(h(b,new We(.2,.022,.14),d,0,.036,U*.25));let D=h(b,new Do(.085,.012,6,14,Math.PI*1.15),d,.055,.12,U*.25);D.rotation.set(0,Math.PI/2,.2),this.bdP.push(D)}}let C=new an;this.root.add(C),h(C,n.shell,T),h(C,n.sole,f),h(C,n.buckle,w),this.boots.push(C),this.skis.push(b)}this.poles=[1,-1].map(()=>{let P=new an;return this.root.add(P),h(P,new Wn(.008,.005,1.12,8).translate(0,-.5,0),E),h(P,new Wn(.015,.013,.13,10),d,0,.02,0),h(P,new Wn(.043,.03,.012,14),this.acc2,0,-.97,0),P}),this.pose=null,this.setFit(t),this.hv=[Ft(0,0,0),Ft(0,0,0)]}setFit(t){this.bd=t.gear==1;for(let h of this.skP)h.visible=!this.bd;for(let h of this.bdP)h.visible=this.bd;for(let h of this.poles)h.visible=!this.bd;let e=h=>Qo[h];this.uj.value.set(e(t.tc)),this.up.value.set(e(t.pc)),this.ua.value.set(e(t.ac)),this.us.value.set(t.top,t.pants),this.knit.color.set(e(t.hc)),this.helm.color.set(e(t.hc)),this.hair.color.set(t.head==2?e(t.hc):2890256),this.accent.color.set(e(t.ac)),this.acc2.color.set(2764082),this.buff.color.set(e(t.pc)).lerp(new Ut(2236962),.4);let n=this.hm;n.beanie.visible=t.head==0,n.helmet.visible=n.pads.visible=t.head==1,n.hair.visible=t.head!=1,n.buff.visible=t.head==1,n.shades.visible=t.eye==0,n.frame.visible=n.lens.visible=n.strap.visible=t.eye==1;let s=t.head==1?1:t.head==0?.945:.86;n.strap.scale.set(s,1,s),n.strap.position.y=0;let r=this.cv.getContext("2d"),a=64,o=1024,l=(h,u,f)=>{r.fillStyle=f,r.fillRect(0,h,a,u)};l(0,o,"#0c0d0f");let c=(h,u,f=44)=>{r.save(),r.translate(47,u),r.rotate(-Math.PI/2),r.font=`900 ${f}px Fam,Arial`,r.fillStyle=h,r.fillText("FALL LINE",0,0),r.restore()};if(t.skis==0)l(0,60,"#e9e7e0"),l(o-60,60,"#e9e7e0"),c("#e9e7e0",930),r.fillStyle="#e9e7e0",r.beginPath(),r.moveTo(6,190),r.lineTo(26,120),r.lineTo(35,145),r.lineTo(42,130),r.lineTo(58,190),r.lineTo(47,190),r.lineTo(40,162),r.lineTo(33,176),r.lineTo(26,152),r.lineTo(16,190),r.fill();else if(t.skis==1){r.fillStyle="#f2f1ec";for(let h of[6,24,42])r.fillRect(h,0,10,o);l(430,190,"#0c0d0f")}else if(t.skis==2){let h=r.createLinearGradient(0,0,0,420);h.addColorStop(0,"#ffd23f"),h.addColorStop(.5,"#ff5a1f"),h.addColorStop(1,"#0c0d0f"),l(0,420,h),r.fillStyle="#0c0d0f";for(let u=0;u<7;u++)r.beginPath(),r.moveTo(u*11-6,430),r.quadraticCurveTo(u*11+3,250,u*11+1+u%2*4,120+u%3*50),r.quadraticCurveTo(u*11+7,270,u*11+9,430),r.fill();c("#ff5a1f",930)}else{l(0,o,"#b98a55"),r.strokeStyle="#7d5630",r.lineWidth=1.4;for(let h=0;h<13;h++)r.beginPath(),r.moveTo(h*5.4,0),r.bezierCurveTo(h*5.4+9,300,h*5.4-9,640,h*5.4+3,o),r.stroke();c("#2a1a0e",930)}this.skTex.needsUpdate=!0}static P(t={}){return{by:0,abs:0,c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e,n=1/60){let s=this.pose||(this.pose=JSON.parse(JSON.stringify(t))),r=this.pv||(this.pv={}),a=Math.max(1,Math.ceil(n*120)),o=n/a,l=(c,h,u,f,d)=>{let m=h.id,g=c[h.k],x=r[m]||0;for(let p=0;p<a;p++)x+=((u-g)*f*f-2*d*f*x)*o,g+=x*o;r[m]=x,c[h.k]=g};for(let c in t){let h=c=="L"||c=="R"?[15,.52]:c=="tw"||c=="head"?[13,.62]:c=="pl"||c=="pr"?[12,.45]:c=="lx"||c=="fw"||c=="hx"?[17,.72]:null;if(c=="abs"){s.abs=t.abs;continue}if(typeof t[c]=="number")s[c]===void 0&&(s[c]=t[c]),h?l(s,{k:c,id:c},t[c],...h):s[c]+=(t[c]-s[c])*e;else if(t[c].length)for(let u=0;u<t[c].length;u++)h?l(s[c],{k:u,id:c+u},t[c][u],...h):s[c][u]+=(t[c][u]-s[c][u])*e}this.apply(s)}bend(t,e,n){let s=this.flex.value,r=this.fv,a=Math.max(1,Math.ceil(n*240)),o=n/a;for(let l=0;l<a;l++)r.x+=((t-s.x)*1500-r.x*17)*o,r.y+=((e-s.y)*1500-r.y*17)*o,s.x+=r.x*o,s.y+=r.y*o;s.x=Zh(s.x,-.25,.55),s.y=Zh(s.y,-.25,.55)}kick(t,e=0){let n=this.pv;n&&(n.L1=(n.L1||0)+t,n.R1=(n.R1||0)+t,n.L2=(n.L2||0)+e,n.R2=(n.R2||0)+e,n.fw=(n.fw||0)-t*.35,n.pl1=(n.pl1||0)+t,n.pr1=(n.pr1||0)+t)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(Hd(n,s).multiply(Uv[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let c=a.clone().divideScalar(o||1),h=(n*n-s*s+o*o)/(2*o),u=Math.sqrt(Math.max(0,n*n-h*h)),f=r.clone().addScaledVector(c,-r.dot(c)).normalize();return[t.clone().addScaledVector(c,h).addScaledVector(f,u),e,f]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>Ft(0,0,0).copy(e(r)).add(xr[r][2].clone().sub(xr[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix,l=this.boots[r].matrix,c=this.bd?r?-.08:.08:0;s[13+r]=Ft(0,.17,-.05).applyMatrix4(l),s[15+r]=Ft(0,.09,.115).applyMatrix4(l),s[17+r*2]=Ft(c,.06,this.bd?.74:.86).applyMatrix4(o),s[18+r*2]=Ft(c,.05,this.bd?-.74:-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=g=>e[g].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=Ft(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),c=s(9).sub(s(10)),h=l.clone().cross(o).normalize(),u=c.clone().cross(o).normalize();this.bone(0,r,o,u),this.bone(1,a.clone().multiplyScalar(.37),o,h);let f=s(2).sub(a).normalize();this.bone(2,a,f,h);let d=f.clone().cross(h).normalize(),m=d.clone().cross(f);this.head.position.copy(a).addScaledVector(f,.012),this.head.quaternion.setFromRotationMatrix(new qt().makeBasis(d,f,m));for(let g=0;g<2;g++){let x=3+g*5,p=s(3+g),y=s(5+g),M=s(7+g),_=s(9+g),T=s(11+g),w=s(13+g),E=s(15+g),P=(z,Q)=>{let rt=z.clone().normalize(),gt=Q.clone().addScaledVector(o,1.7*rt.dot(Q));return gt.addScaledVector(rt,-gt.dot(rt))},b=y.clone().sub(p),S=M.clone().sub(y),C=T.clone().sub(_),U=w.clone().sub(T);this.bone(x,p,b,P(b,h)),this.bone(x+1,y,S,P(S,h)),this.bone(x+2,M,S,P(S,h)),this.bone(x+3,_,C,P(C,u)),this.bone(x+4,T,U,P(U,u));let D=(z,Q)=>{let rt=z.clone().normalize(),gt=Q.clone().addScaledVector(rt,-Q.dot(rt)).normalize(),zt=gt.clone().cross(rt);return new xe().setFromRotationMatrix(new qt().makeBasis(zt,gt,rt))},N=D(E.clone().sub(w).addScaledVector(T.clone().sub(w).normalize(),.05),T.clone().sub(w)),H=this.boots[g];H.quaternion.copy(N),H.position.copy(w).sub(Ft(0,.17,-.05).applyQuaternion(N));let V=this.skis[g];if(this.bd){let z=s(17).add(s(19)).multiplyScalar(.5),Q=s(18).add(s(20)).multiplyScalar(.5),rt=s(11).add(s(12)).sub(s(13)).sub(s(14));V.quaternion.copy(D(z.clone().sub(Q),rt)),V.position.copy(z).lerp(Q,.5).sub(Ft(0,.05,0).applyQuaternion(V.quaternion))}else if(t.ej[g]){let z=s(17+g*2),Q=s(18+g*2);V.quaternion.copy(D(z.clone().sub(Q),Ft(0,1,0))),V.position.copy(z).lerp(Q,.52).sub(Ft(0,.02,0).applyQuaternion(V.quaternion))}else V.position.copy(H.position),V.quaternion.copy(N);V.updateMatrix();let K=this.poles[g];K.position.copy(M).addScaledVector(S.normalize(),.07);{let z=Ft(-t.vel.x,0,-t.vel.z);z.length()<.5&&z.copy(h).negate(),z.normalize();let Q=t.w.height(e[7+g].x+z.x,e[7+g].z+z.z)+.03-e[7+g].y;z.y=Math.max(-.9,Math.min(.5,Q)),K.quaternion.slerp(new xe().setFromUnitVectors(Ft(0,-1,0),z.normalize()),.14)}}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition(Ft(0,0,0)),q:t.getWorldQuaternion(new xe)}))}blend(t,e=t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let n=this.root.quaternion.clone().invert(),s=this.root.position,r=this.bones.length+1,a=t;this.parts().forEach((o,l)=>{let c=l>=r&&l<r+2?e:a,h=this.sn[l],u=h.p.clone().sub(s).applyQuaternion(n),f=n.clone().multiply(h.q);o.position.lerpVectors(u,o.position.clone(),c),o.quaternion.copy(f.slerp(o.quaternion,c))}),t>=1&&e>=1&&(this.sn=null)}apply(t){let e=new yn,n=new xe,s=this.bd,r=new xe().setFromAxisAngle(Ft(0,1,0),s?-1.28+(t.by||0):0),a=[t.sl,t.sr];for(let m=0;m<2;m++){let g=a[m],x=this.skis[m];x.position.set(g[0],g[1],g[2]),x.rotation.set(g[3],g[4],g[5],"YXZ"),x.updateMatrix(),this.boots[m].position.copy(x.position),this.boots[m].quaternion.copy(x.quaternion)}if(s){let m=x=>(t.sl[x]+t.sr[x])/2,g=this.skis[0];g.position.set(0,Math.min(t.sl[1],t.sr[1])*.5+m(1)*.5,m(2)),g.rotation.set(m(3),m(4),m(5),"YXZ"),g.updateMatrix(),this.skis[1].position.copy(g.position),this.skis[1].quaternion.copy(g.quaternion),this.skis[1].updateMatrix();for(let x=0;x<2;x++){let p=this.boots[x];p.position.copy(Ft(0,.012,x?-.25:.25).applyMatrix4(g.matrix)),p.quaternion.copy(g.quaternion).multiply(n.setFromAxisAngle(Ft(0,1,0),x?-1.72:-1.3))}}for(let m of this.boots)m.updateMatrix();let o=Ft(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz).applyQuaternion(r),l=new xe().setFromEuler(e.set(t.fw*(s?.72:1),t.tw,t.lx*-.5,"YXZ")).premultiply(r),c=new xe().setFromEuler(e.set(t.fw*.55*(s?.72:1),t.tw*.35,t.lx*-.2,"YXZ")).premultiply(r),h=Ft(0,1,0),u=Ft(0,0,1);this.bone(0,o,h.clone().applyQuaternion(c),u.clone().applyQuaternion(c));let f=o.clone().add(Ft(0,.22,0).applyQuaternion(c));this.bone(1,f,h.clone().applyQuaternion(l),u.clone().applyQuaternion(l));let d=f.clone().add(Ft(0,.38,0).applyQuaternion(l));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head+(s?.95:0),t.lx*-.2,"YXZ")).premultiply(r),this.head.position.copy(d).add(Ft(0,.012,.012).applyQuaternion(l)),this.head.quaternion.copy(n),this.bone(2,d,h.clone().applyQuaternion(n),u.clone().applyQuaternion(n));for(let m=0;m<2;m++){let g=m?-1:1,x=3+m*5,p=f.clone().add(Ft(Ms*g,.3,0).applyQuaternion(l)),[y,M]=this.ik(p,s&&!t.abs?Ft(...m?t.R:t.L).applyQuaternion(r):Ft(...m?t.R:t.L),.29,.262,Ft(.75*g,-.6,-.55).applyQuaternion(l)),_=Ft(0,-.4,1).applyQuaternion(l);this.bone(x,p,y.clone().sub(p),_);let T=M.clone().sub(y);this.bone(x+1,y,T,_),this.bone(x+2,M,T,_),this.hv[m].copy(M);let w=o.clone().add(Ft(ra*g,0,0).applyQuaternion(c)),E=Ft(0,.17,-.05).applyMatrix4(this.boots[m].matrix),P=Ft(.18*g,.15,1).applyQuaternion(c).add(Ft(0,0,.6).applyQuaternion(this.boots[m].quaternion)),[b,S]=this.ik(w,E,.401,.36,P),C=P.clone();this.bone(x+3,w,b.clone().sub(w),C),this.bone(x+4,b,S.clone().sub(b),C);let U=this.poles[m],D=Ft(...m?t.pr:t.pl).normalize();U.position.copy(M).addScaledVector(T.normalize(),.078),U.quaternion.setFromUnitVectors(Ft(0,-1,0),D)}}};var ke=window.FallNative,tl=i=>{let t=Math.abs(i);return t<.16?0:Math.sign(i)*(t-.16)/.84},el=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(ke&&ke.pad){let e=ke.pad();if(e){let n=e.split(",").map(Number),s=n[6],r=[];for(let a=0;a<17;a++)r.push({pressed:!!(s>>a&1),value:s>>a&1});return r[6]={value:n[4],pressed:n[4]>.2},r[7]={value:n[5],pressed:n[5]>.2},{axes:n.slice(0,4),buttons:r}}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(c=>t[c])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,c=g=>e.buttons[g]?.pressed?1:0,h=g=>e.buttons[g]?.value||0,u=tl(l[0]||0),f=-tl(l[1]||0),d=tl(l[2]||0),m=-tl(l[3]||0);(Math.abs(u)+Math.abs(f)+Math.abs(d)+Math.abs(m)>.1||e.buttons.some(g=>g.pressed))&&(this.kind="pad"),(u||f)&&(a.lx=u,a.ly=f),(d||m)&&(a.rx=d,a.ry=m),a.lt=Math.max(a.lt,h(6)),a.rt=Math.max(a.rt,h(7)),a.lb|=c(4),a.rb|=c(5),a.a|=c(0),a.b|=c(1),a.x|=c(2),a.y|=c(3),a.resp|=c(3),a.start|=c(9),a.f4|=c(8),a.r3|=c(11),a.up|=c(12),a.down|=c(13),a.left|=c(14),a.right|=c(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let c=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=c&&this.prev[l]!==c?c:0,this.prev[l]=c}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,c=0;s.addEventListener("pointerdown",u=>{o==null&&(this.kind="touch",o=u.pointerId,s.setPointerCapture(o),l=u.clientX,c=u.clientY,r.style.left=l+"px",r.style.top=c+"px",r.style.opacity=1)}),s.addEventListener("pointermove",u=>{if(u.pointerId!=o)return;let f=(u.clientX-l)/54,d=(u.clientY-c)/54,m=Math.hypot(f,d);m>1&&(f/=m,d/=m),e[n+"x"]=Math.abs(f)<.12?0:f,e[n+"y"]=Math.abs(d)<.16?0:-d,a.style.transform=`translate(${f*38}px,${d*38}px)`});let h=u=>{u.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},nl=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(ke&&ke.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",ke&&ke.send?ke.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},il=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,c,h)=>{let u=e.createBufferSource();u.buffer=n,u.loop=!0,u.start(0,Math.random()*2);let f=e.createBiquadFilter();f.type=l,f.frequency.value=c,f.Q.value=h;let d=e.createGain();return d.gain.value=0,u.connect(f).connect(d).connect(this.m),{f:f.frequency,g:d.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(h,u)=>h.setTargetAtTime(u,a,.06),l=this.on?1:0,c=Math.min(t/32,1);o(this.wind.f,260+c*900),o(this.wind.g,l*(.02+c*c*.42)),o(this.gl.f,300+c*1500),o(this.gl.g,l*(e?c*.32:0)),o(this.edge.f,1700+c*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],c=(u,f,d,m,g,x=0)=>{let p=t.createOscillator(),y=t.createBiquadFilter(),M=t.createGain();p.type=u,p.frequency.value=f,p.detune.value=x,y.type="lowpass",y.frequency.setValueAtTime(g,r),y.frequency.exponentialRampToValueAtTime(Math.max(90,g*.3),r+m),M.gain.setValueAtTime(0,r),M.gain.linearRampToValueAtTime(d,r+.008),M.gain.exponentialRampToValueAtTime(8e-4,r+m),p.connect(y).connect(M).connect(this.mg),p.start(r),p.stop(r+m+.02)},h=(u,f,d,m)=>{let g=t.createBufferSource(),x=t.createBiquadFilter(),p=t.createGain();g.buffer=this.n,x.type=u,x.frequency.value=f,p.gain.setValueAtTime(d,r),p.gain.exponentialRampToValueAtTime(8e-4,r+m),g.connect(x).connect(p).connect(this.mg),g.start(r,Math.random()*2),g.stop(r+m+.02)};if(a%4==0||e>.6&&a==14){let u=t.createOscillator(),f=t.createGain();u.frequency.setValueAtTime(140,r),u.frequency.exponentialRampToValueAtTime(42,r+.11),f.gain.setValueAtTime(.95,r),f.gain.exponentialRampToValueAtTime(.001,r+.26),u.connect(f).connect(this.mg),u.start(r),u.stop(r+.28)}if((a==4||a==12)&&h("bandpass",1900,.42,.17),(a%2==0||e>.45)&&h("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&c("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let u of l)for(let f of[-7,7])c("sawtooth",n(u+24),.034,1.85,700+e*1600,f);if(e>.22){let u=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&c("square",n(u+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}ui(t){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;for(let[s,r,a]of t?[[520,.09,.1],[780,.14,.08]]:[[1250,.035,.035]]){let o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*(t?1.5:.8),n+r),l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(8e-4,n+r),o.connect(l).connect(this.m),o.start(n),o.stop(n+r+.02)}}hit(t=1,e=260){if(!this.c||!this.on||document.body.dataset.v=="menu")return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var qd=()=>new L,vr=30,Fv=vr*40,sl=class{constructor(t){this.sk=t,this.f=[],this.acc=0,this.tp=qd(),this.tq=new xe,this.keys=[]}clear(){this.f=[],this.keys=[]}rec(t,e){if(this.acc+=t,this.acc<1/vr)return;this.acc=Math.min(this.acc-1/vr,1/vr);let n=this.sk,s=n.parts(),r=new Float32Array(s.length*7);n.root.updateMatrixWorld(!0),s.forEach((a,o)=>{a.getWorldPosition(this.tp).toArray(r,o*7),a.getWorldQuaternion(this.tq).toArray(r,o*7+3)}),this.f.push({a:r,fx:[n.flex.value.x,n.flex.value.y],...e}),this.f.length>Fv&&this.f.shift()}get len(){return Math.max(0,(this.f.length-1)/vr)}show(t){let e=this.f.length;if(!e)return null;let n=Math.max(0,Math.min(e-1.001,t*vr)),s=n|0,r=n-s,a=this.f[s],o=this.f[Math.min(e-1,s+1)],l=this.sk,c=l.parts(),h=new xe,u=qd(),f=Math.hypot(a.p[0]-o.p[0],a.p[2]-o.p[2])>4;l.root.position.set(0,0,0),l.root.quaternion.identity(),c.forEach((m,g)=>{m.position.fromArray(a.a,g*7),m.quaternion.fromArray(a.a,g*7+3),f||(m.position.lerp(u.fromArray(o.a,g*7),r),m.quaternion.slerp(h.fromArray(o.a,g*7+3),r))}),l.flex.value.set(a.fx[0]+(o.fx[0]-a.fx[0])*r,a.fx[1]+(o.fx[1]-a.fx[1])*r);let d=(m,g)=>f?m.slice():m.map((x,p)=>x+(g[p]-x)*r);return{...a,p:d(a.p,o.p),v:d(a.v,o.v)}}addKey(t,e){this.keys=this.keys.filter(n=>Math.abs(n.t-t)>.15),this.keys.push({t,p:e.position.clone(),q:e.quaternion.clone(),f:e.fov}),this.keys.sort((n,s)=>n.t-s.t)}path(t,e){let n=this.keys;if(!n.length)return!1;let s=0;for(;s<n.length-1&&n[s+1].t<=t;)s++;let r=n[s],a=n[Math.min(n.length-1,s+1)],o=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+2)];if(r==a||t<=r.t)return e.position.copy(r.p),e.quaternion.copy(r.q),e.fov=r.f,!0;let c=(t-r.t)/(a.t-r.t),h=c*c,u=h*c,f=m=>.5*(2*r.p[m]+(a.p[m]-o.p[m])*c+(2*o.p[m]-5*r.p[m]+4*a.p[m]-l.p[m])*h+(3*r.p[m]-o.p[m]-3*a.p[m]+l.p[m])*u),d=h*(3-2*c);return e.position.set(f("x"),f("y"),f("z")),e.quaternion.slerpQuaternions(r.q,a.q,d),e.fov=r.f+(a.f-r.f)*d,!0}};var Jh=(i=0,t=0,e=0)=>new L(i,t,e),zv=(i,t=0,e=1)=>i<t?t:i>e?e:i;var Kh=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],Xd=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],Yd=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),kv=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],Zd=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),Jd=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],Qh=Zd,jh=Jd,Bv=[[5,0,.24],[6,0,.24],[7,0,.2],[8,0,.2],[7,2,.17],[8,2,.17],[11,1,.36],[12,1,.36],[11,2,.27],[12,2,.27],[13,14,.17],[11,12,.16],[13,0,.3],[14,0,.3],[7,8,.1],[5,1,.24],[6,1,.24]].map(i=>[i[0],i[1],i[2],9,.8]),$d={air:{ha:[.62,.62,.22],el:[.44,.54,-.02],kn:[.17,-.3,.24],ft:[.2,-.62,.02]},brace:{ha:[.2,.62,.52],el:[.34,.42,.22],kn:[.15,-.2,.34],ft:[.15,-.48,.1]},curl:{ha:[.12,.62,.3],el:[.27,.38,.24],kn:[.12,.1,.38],ft:[.12,-.22,.22]},slide:{ha:[.66,.52,.16],el:[.44,.44,.04],kn:[.22,-.34,.18],ft:[.3,-.68,.02]}},rl=class{constructor(t){this.w=t,this.k=1,this.p=Kh.map(()=>Jh()),this.o=Kh.map(()=>Jh()),this.on=!1,this.hits=[],this.pose=JSON.parse(JSON.stringify($d.air))}start(t,e,n,s,r){let a=(c,h)=>t[c].distanceTo(t[h]);if(r){let c=(h,u,f=1)=>[h,u,a(h,u),a(h,u),f];Qh=[c(17,18),c(19,20),c(17,19),c(18,20),c(17,20),c(18,19)],jh=[c(13,17),c(13,18),c(15,17,.8),c(14,19),c(14,20),c(16,19,.8),c(13,19),c(14,18)]}else Qh=Zd,jh=Jd;this.bd=r;let o=t[0];t.forEach((c,h)=>{this.p[h].copy(c);let u=c.clone().sub(o),f=e.clone().add(n.clone().cross(u));this.o[h].copy(c).addScaledVector(f,-1/120)}),this.ej=[!1,!1],this.hard=s,this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.touch=0,this.first=0,this.air=0,this.seed=Math.random()*9;let l=o;this.rails=this.w.rails.filter(c=>c.pts.some(h=>Math.abs(h[0]-l.x)<26&&Math.abs(h[2]-l.z)<34))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],c=l.x-o.x,h=l.y-o.y,u=l.z-o.z,f=Math.hypot(c,h,u)||1e-5,d=f<s?s:f>r?r:f;if(d==f)return;let m=Xd[e],g=Xd[n],x=(f-d)/f*a/(m+g);o.x+=c*x*m,o.y+=h*x*m,o.z+=u*x*m,l.x-=c*x*g,l.y-=h*x*g,l.z-=u*x*g}frame(){let t=this.p,e=t[1].clone().sub(t[0]).normalize(),n=t[9].clone().sub(t[10]);return n.addScaledVector(e,-n.dot(e)).normalize(),{u:e,s:n,f:n.clone().cross(e)}}muscles(t){let e=this.p,n=this.vel.length(),s=this.om||0,r=this.touch<=0?s>5?"curl":this.t<.12?"air":"brace":n>3.2?s>4.5?"curl":"slide":null,a=this.frame();if(r){let h=$d[r],u=1-Math.exp(-7*t);for(let f in h)for(let d=0;d<3;d++)this.pose[f][d]+=(h[f][d]-this.pose[f][d])*u}let o=(r?this.touch>0?.02:.03:.004*Math.max(0,1-this.rest))*this.k*Math.max(.25,1-this.hurt*.55);if(o<=0)return;let l=this.t*9+this.seed;for(let[h,u,f]of[["ha",7,8],["el",5,6],["kn",11,12],["ft",13,14]])for(let d=0;d<2;d++){let m=d?f:u,g=d?-1:1,x=this.pose[h],p=h=="ha"||h=="el",y=this.touch<=0&&p?Math.sin(l+(d?2.6:0))*.22:this.touch>0&&n>3?Math.sin(l*.8+d*2+(p?0:1.6))*.1:0,M=x[0]*g,_=x[1]+y,T=x[2]+(this.touch<=0&&p?Math.cos(l+(d?2.6:0))*.22:y*.6),w=e[0].clone().addScaledVector(a.s,M).addScaledVector(a.u,_).addScaledVector(a.f,T),E=w.sub(e[m]),P=E.length();P>.5&&E.multiplyScalar(.5/P),e[m].addScaledVector(E,o);let b=h=="ha"||h=="el"?1:0;e[b].addScaledVector(E,-o*.28)}let c=e[1].clone().addScaledVector(a.u,.185).addScaledVector(a.f,.05).sub(e[2]);e[2].addScaledVector(c,.05*(.35+.65*this.k))}spine(){let t=this.p,e=this.frame(),n=t[3].clone().sub(t[4]);n.addScaledVector(e.u,-n.dot(e.u));let s=n.dot(e.s),r=n.dot(e.f),a=Math.atan2(r,s),o=.62;if(Math.abs(a)>o){let h=(Math.abs(a)-o)*Math.sign(a)*.35,u=.185;for(let[f,d]of[[3,1],[4,-1]]){let m=e.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.f,Math.sin(a)),g=m.clone().applyAxisAngle(e.u,h).sub(m);t[f].addScaledVector(g,d*u)}for(let[f,d]of[[9,1],[10,-1]])t[f].addScaledVector(e.f,d*h*.05)}let l=t[11].clone().add(t[12]).multiplyScalar(.5).sub(t[0]),c=l.dot(e.f);if(c<-.1){let h=(-.1-c)*.35;t[11].addScaledVector(e.f,h),t[12].addScaledVector(e.f,h),t[0].addScaledVector(e.f,-h*.5)}}step(t,e){this.t+=t;let n=this.p,s=this.o;this.hits.length=0;let r=this.up0||Jh(0,1,0);for(let l=0;l<n.length;l++){let c=n[l],h=s[l],u=(c.x-h.x)*.9993,f=(c.y-h.y)*.9993,d=(c.z-h.z)*.9993,m=Math.hypot(u,f,d);m>.36&&(u*=.36/m,f*=.36/m,d*=.36/m),h.copy(c),c.x+=u,c.y+=f-e*t*t,c.z+=d}this.hurt=Math.max(0,(this.hurt||0)-t*.7),this.touch-=t,this.muscles(t);for(let l=0;l<10;l++){for(let h of Yd)this.con(h);for(let h of kv)this.con(h);for(let h of Bv)this.con(h);for(let h of Qh)this.con(h);jh.forEach((h,u)=>{let f=u<3||u==6?0:1;(this.bd||!this.ej[f])&&this.con(h)}),this.spine();let c=this.frame();for(let[h,u,f,d]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let m=(n[h].x+n[f].x)/2,g=(n[h].y+n[f].y)/2,x=(n[h].z+n[f].z)/2,p=(n[u].x-m)*c.f.x+(n[u].y-g)*c.f.y+(n[u].z-x)*c.f.z-(d>0?.02:0);if(p*d<0){let y=-p*.5;n[u].addScaledVector(c.f,y),n[h].addScaledVector(c.f,-y*.4),n[f].addScaledVector(c.f,-y*.4)}}(l%3==2||l==9)&&this.collide()}for(let l of Yd)this.con(l);this.imp>2.5&&(this.hurt=Math.min(1,Math.max(this.hurt,this.imp/13))),this.touch>0&&!this.first&&(this.first=this.t),this.vel.set(n[0].x-s[0].x,n[0].y-s[0].y,n[0].z-s[0].z).divideScalar(t);let a=this.frame();this.om=(this.om||0)*.9+.1*Math.min(20,r.angleTo(a.u)/t),this.up0=a.u;let o=0;for(let l=0;l<17;l++)o+=n[l].distanceTo(s[l]);this.rest=o/17/t<.5?this.rest+t:0}collide(){let t=this.w,e=this.p,n=this.o,s=Math.hypot(e[0].x-n[0].x,e[0].z-n[0].z)*120;for(let r=0;r<e.length;r++){let a=e[r],o=n[r],l=Kh[r],c=t.height(a.x,a.z)+l;if(a.y<c){let u=-(t.height(a.x+.25,a.z)-t.height(a.x-.25,a.z))/.5,f=-(t.height(a.x,a.z+.25)-t.height(a.x,a.z-.25))/(2*.25),d=1/Math.hypot(u,1,f),m=(c-a.y)*d,g=u*d,x=d,p=f*d,y=a.x-o.x,M=a.y-o.y,_=a.z-o.z,T=y*g+M*x+_*p;if(r<17&&(this.touch=.1,-T*120>1.4?(this.imp=Math.max(this.imp,-T*120),this.hits.push([a.x,c-l,a.z,-T*120])):this.hits.push([a.x,c-l,a.z,0])),this.hard&&!this.bd&&-T*120>4.2)for(let N=0;N<2;N++)(r==13+N||r==15+N||r==17+N*2||r==18+N*2)&&!this.ej[N]&&(this.ej[N]=!0,this.pop=1);if(m>.04){let N=m-.04;o.x+=g*N,o.y+=x*N,o.z+=p*N}a.x+=g*m,a.y+=x*m,a.z+=p*m;let w=y-g*T,E=M-x*T,P=_-p*T,b=Math.hypot(w,E,P)||1e-6,S=r>16,C=r>12&&r<17,U=S?.035:C?.62:r==2?.22:r==7||r==8?.5:s>7?.24:.44,D=Math.min(1,(Math.max(0,-T)*U*1.5+m*U*.9)/b);o.x+=w*D+g*T*.9,o.y+=E*D+x*T*.9,o.z+=P*D+p*T*.9}if(r<17){let h=t.hitTree(a.x,a.y,a.z,.22+l);if(h){let u=Math.hypot(...h)||1,f=.22+l-u;a.x-=h[0]/u*f,a.z-=h[1]/u*f;let d=((a.x-o.x)*h[0]+(a.z-o.z)*h[1])/u;d>.02&&(this.imp=Math.max(this.imp,d*120),o.x+=h[0]/u*d*.92,o.z+=h[1]/u*d*.92)}for(let u of this.rails)for(let f=1;f<u.pts.length;f++){let d=u.pts[f-1],m=u.pts[f],g=m[0]-d[0],x=m[1]-d[1],p=m[2]-d[2],y=zv(((a.x-d[0])*g+(a.y-d[1])*x+(a.z-d[2])*p)/(g*g+x*x+p*p)),M=a.x-d[0]-g*y,_=a.y-d[1]-x*y,T=a.z-d[2]-p*y,w=Math.hypot(M,_,T),E=l+.09+(u.w>.3?.2:0);if(w<E&&w>1e-4){let P=(E-w)/w,b=((a.x-o.x)*M+(a.y-o.y)*_+(a.z-o.z)*T)/w;a.x+=M*P,a.y+=_*P,a.z+=T*P,b<0&&(this.imp=Math.max(this.imp,-b*120),o.x+=M/w*b*.85,o.y+=_/w*b*.85,o.z+=T/w*b*.85)}}if(r<3){let u=t.hitHouse(a.x,a.y,a.z);if(u){for(let f of e)f.x-=u[0]*.002,f.z-=u[1]*.002;o.copy(a)}}}}}};var Mn=(i,t,e,n,s,r,a)=>({k:"jump",x:i,z:t,R:e,h:n,T:s,Ld:r,w:a}),Tt=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),tn=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),Nn={cloudline:{n:"Cloudline Park",d:"Three jump lines, rail garden, superpipe",time:"cycle",sc:[...tn(-112,-385,8,100,(i,t)=>Mn(i,t,7,1.5,8,19,7)),...tn(-70,-370,6,128,(i,t)=>Mn(i,t,10,2.5,13,25,8)),...tn(-18,-330,4,198,(i,t)=>Mn(i,t,16,4.6,24,40,11)),{k:"pipe",x:112,z0:-330,z1:-60},{k:"dome",x:112,z:30,r:13,h:2.6},{k:"roller",x:112,z:90,w:16,h:1.5,len:16},{k:"roller",x:112,z:120,w:16,h:1.7,len:16},{k:"cone",x:46,z:94,r:7,h:2.2},{k:"cone",x:58,z:-121,r:5.5,h:1.6},...tn(84,-20,2,110,(i,t)=>({k:"cone",x:i,z:t,r:8,h:3.4})),{k:"dome",x:-40,z:420,r:18,h:3.6},{k:"dome",x:30,z:440,r:14,h:2.8}],rails:[Tt("box",34,-400,9),Tt("box",58,-400,12),Tt("rail",34,-350,11),Tt("flatdown",58,-350,13),Tt("kink",34,-298,15),Tt("rainbow",58,-298,11,{A:1.5}),Tt("s",34,-242,14),Tt("up",58,-242,12),Tt("kink",34,-186,18),Tt("box",58,-186,10,{h:.7}),Tt("rail",34,-128,20),Tt("rainbow",58,-128,14,{A:2.1}),Tt("flatdown",34,-64,17),Tt("ledge",58,-64,14),Tt("kink",34,8,22),Tt("s",58,8,18),Tt("rainbow",46,85,18,{A:2.7}),Tt("rail",34,150,24),Tt("kink",58,150,20),Tt("ledge",112,180,16),Tt("rail",100,240,14),Tt("rainbow",124,240,12,{A:1.6}),Tt("box",5,330,16),Tt("kink",46,240,18),Tt("rainbow",46,320,14,{A:1.8}),...tn(12,-392,9,82,(i,t,e)=>Tt(["rail","flatdown","rainbow","box","kink","up","rail","s","rainbow"][e],i,t,12+e%3*3,{A:1.3+e%3*.4})),...tn(82,150,3,80,(i,t,e)=>Tt(["s","flatdown","rainbow"][e],i,t,14,{A:2}))],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["XL line",-18,-425,74],["Rail garden",46,-440,34],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[14,-380],[14,-300],[74,-340],[74,-180],[14,-160],[14,-60],[74,-60],[74,60],[14,90],[14,190],[74,200],[74,300],[-92,-330],[-92,-200],[-92,-80],[-92,40],[-92,160],[-92,260],[96,-280],[96,-200],[96,-110]],b:[[-148,-452,14,10,.2,5],[140,452,20,12,-.2,6],[-128,455,13,10,.3,5],[96,470,12,9,.1,5]]},crown:{n:"Crown Slopestyle",d:"Contest course: rails, giant kickers, pipe finish",time:"teal",sc:[...[-215,-55,110].flatMap(i=>[Mn(-40,i,11,2.9,15,29,9),Mn(2,i,16,4.4,23,40,11),Mn(48,i,19,5.5,30,48,12)]),{k:"pipe",x:0,z0:275,z1:500},{k:"cone",x:-52,z:235,r:11,h:4},{k:"cone",x:54,z:240,r:11,h:4}],rails:[Tt("flatdown",-36,-455,16),Tt("rainbow",0,-455,18,{A:2.4}),Tt("kink",36,-455,19),Tt("box",-18,-455,14),Tt("rail",18,-455,16),Tt("up",-36,-385,17),Tt("s",0,-385,20),Tt("flatdown",36,-385,18),Tt("ledge",18,-385,15),Tt("rail",-18,-385,18),Tt("kink",-36,-318,24),Tt("rail",0,-318,26),Tt("rainbow",36,-318,22,{A:3.2}),Tt("box",18,-318,16,{h:.75}),Tt("log",-18,-318,16)],spots:[["Course start",0,-505,30],["Kicker row, medium",-40,-275,52],["Kicker row, big",2,-285,64],["Kicker row, giant",48,-290,74],["Pipe finish",0,215,46]],lifts:[["chair_lift",[[-94,500],[-94,-510]]]],lamps:[-440,-340,-240,-130,-20,90,200,310,420].flatMap(i=>[[-72,i],[80,i+30]]),b:[[-60,-528,16,9,.1,5],[62,-532,14,9,-.15,5],[70,520,22,12,.1,6]]},ridge:{n:"Wolf Ridge",d:"Natural gully, spines, cliffs, tight trees",time:"violet",sc:[...tn(0,-420,7,140,(i,t,e)=>({k:"cliff",x:[-70,62,-64,78,-82,58,-70][e],z:t,w:[26,30,24,32,28,30,34][e],h:[2.8,3.8,4.6,5.2,3.6,6,7.2][e],run:22})),...tn(0,-470,22,46,(i,t,e)=>({k:"dome",x:(e%2?1:-1)*(58+Math.sin(e*2.7)*26),z:t+Math.cos(e*3.1)*12,r:5+e%3*1.8,h:1.6+e%4*.5}))],rails:[Tt("log",60,-380,14),Tt("log",-58,-150,17),Tt("log",64,90,18),Tt("log",-66,330,20)],spots:[["The gully",3,-575,34],["Spine face",70,-540,30],["Cliff bands",-70,-520,32],["Lower gully",27,60,40]],lifts:[["chair_lift",[[150,540],[150,-590]]]],lamps:[]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...tn(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...tn(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),Mn(-60,-250,9,2.2,9,26,8),Mn(58,60,11,2.8,12,32,9),Mn(-50,260,12,3,14,34,9)],rails:[Tt("log",6,-330,13),Tt("log",-22,-90,16),Tt("log",30,170,15),Tt("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...tn(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...tn(0,-318,7,96,(i,t,e)=>[Tt("ledge",-5,t,11),Tt("ledge",6,t+3,9,{h:.75}),Tt("kink",-1,t+14,13)][e%3]),...tn(0,-300,6,110,(i,t,e)=>Tt(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:tn(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...tn(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...tn(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...tn(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.2,len:20})),Mn(0,-300,8,1.8,9,20,8),Mn(0,-200,9,2.1,10,22,8),Mn(0,-95,10,2.5,12,25,9),Mn(0,30,12,3.1,15,30,10),Mn(0,165,14,3.8,19,36,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...tn(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[Tt("rainbow",50,-330,12,{A:1.4}),Tt("rainbow",50,-265,15,{A:2}),Tt("box",50,-205,14),Tt("rainbow",48,-90,20,{A:3}),Tt("s",48,-20,20),Tt("rail",48,110,18),Tt("rainbow",46,170,24,{A:3.6}),Tt("kink",-62,60,18),Tt("flatdown",-62,120,15),Tt("box",-62,185,18),Tt("rail",-62,250,22),Tt("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var ut=i=>document.getElementById(i),ot=(i,t=0,e=1)=>i<t?t:i>e?e:i,fe=(i,t,e)=>i+(t-i)*e,St=(i=0,t=0,e=0)=>new L(i,t,e),bn=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),ee=(i,t)=>1-Math.exp(-i*t),we={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},wn={day:{n:"Clear day",...Zo("day"),el:24,az:-44,sun:[1,.72,.5],si:4.2,amb:1,env:1,fog:1/15e3,sea:1/900,ex:1,night:0,wind:.3,snow:0},sunset:{n:"Golden evening",...Zo("gold"),el:11,az:20,sun:[1,.5,.3],si:4.4,amb:1,env:1,fog:1/11e3,sea:1/700,ex:1,night:0,wind:.25,snow:0},night:{n:"Night",...Zo("night"),el:38,az:34,sun:[.52,.68,1],si:.05,amb:1,env:1,fog:1/9e3,sea:1/900,ex:3.4,night:1,wind:.2,snow:0}},Ov={teal:"day",violet:"sunset",haze:"sunset",storm:"day"},su={low:{hp:640,ms:2,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{hp:900,ms:4,sh:2048,near:260,nr:66,far:1500,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6},npc:3,soft:0},high:{hp:1080,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,hq:1},npc:5,soft:16},ultra:{hp:1600,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:18,hq:1},npc:6,soft:20}},ru=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),Y={place:we.get("park","cloudline"),spot:0,sky:null,q:we.get("q",ru?"medium":"high"),look:{gear:0,...jo[0],...we.get("look",{})},snd:we.get("snd",!0),cam:we.get("cam",0),mus:we.get("mus",!0),ov:we.get("ov2",!1),state:"boot"};Nn[Y.place]||(Y.place="cloudline");var pi=new URLSearchParams(location.search);pi.get("q")&&(Y.q=pi.get("q"));pi.get("sky")&&(Y.sky=pi.get("sky"));pi.get("place")&&(Y.place=pi.get("place"));var Ye={...su[Y.q]||su.medium},mi=new xo({canvas:ut("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});mi.shadowMap.enabled=!0;mi.shadowMap.type=Ih;mi.toneMapping=ci;mi.outputColorSpace=$i;var He=new ms;He.fog=new vo(16777215,1e-5);var Ct=new rn(62,1,.12,6e4),An=new ta(16777215,4);An.castShadow=!0;An.shadow.mapSize.set(Ye.sh,Ye.sh);var fa=34;Object.assign(An.shadow.camera,{left:-fa,right:fa,top:fa,bottom:-fa,near:1,far:420});An.shadow.bias=-4e-4;An.shadow.normalBias=.05;An.shadow.radius=2.2;He.add(An,An.target);var Bn=new ta(16777215,0);Bn.castShadow=!0;Bn.shadow.mapSize.set(Ye.sh2,Ye.sh2);var al=190;Object.assign(Bn.shadow.camera,{left:-al,right:al,top:al,bottom:-al,near:1,far:1100});Bn.shadow.bias=-9e-4;Bn.shadow.normalBias=.35;Bn.shadow.autoUpdate=!1;Bn.shadow.needsUpdate=!0;He.add(Bn,Bn.target);var au=St(1e9,0,0);Nd(Ye.soft);zd();var br=Pd(),xl=new le(new Lo(100,48,32),br);xl.frustumCulled=!1;xl.renderOrder=5;He.add(xl);var Sr=Ld(1400);He.add(Sr);var $=new Jo(He,Ye);$.initTrees(mi);var Yn=new $o(He,Ye.spray),Ts=new ia(He),ga=new ia(He),$t=null,Fn=new el,ve=new il;ve.on=Y.snd;ve.mus=Y.mus;var Vv=new Ge(4,4,{type:Dn,samples:Ye.ms}),ni=new Xo(mi,Vv);ni.renderToScreen=!0;var Hv=new Yo(He,Ct);ni.addPass(Hv);var Ki=null;if(Ye.L){for(let i of[ni.renderTarget1,ni.renderTarget2])i.depthTexture=new rr(4,4,Ri);Ki=new Ko(Ct,Ye.L),Ki.lights=[An,Bn],ni.addPass(Ki)}var xa=new mr(new st(256,256),.16,.5,1);xa.enabled=!!Ye.bloom;ni.addPass(xa);var va=new pr({uniforms:{tDiffuse:{value:null},uEx:{value:1},uT:{value:0},uFl:{value:0},uPx:{value:new st(.001,.001)},uShp:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uT,uFl,uShp;uniform vec2 uPx;
void main(){vec3 c=texture2D(tDiffuse,u).rgb,a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;
vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo,hi)*uEx;
float l=dot(c,vec3(.2126,.7152,.0722));vec3 p=c*(1.+c*.10)/(1.+c),q=c*(1.+l*.10)/(1.+l);c=mix(q,p,smoothstep(.0,1.6,l)*.75+.25);
c=pow(max(c,0.),vec3(1.10));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.08),0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/220.;gl_FragColor=vec4(c+uFl,1.);}`});ni.addPass(va);var ui=1;function vl(){let i=innerWidth,t=innerHeight,e=Math.min(i,t),n=devicePixelRatio||1,s=Math.min(n,Math.max(1080,Ye.hp)/e),r=Math.min(s,Ye.hp/e)*ui;mi.setPixelRatio(s),mi.setSize(i,t,!1),ni.setPixelRatio(r),ni.setSize(i,t),Ct.aspect=i/t,Ct.updateProjectionMatrix(),Yn.m.material.uniforms.uH.value=Sr.material.uniforms.uH.value=t*r,va.uniforms.uPx.value.set(1/(i*r),1/(t*r)),va.uniforms.uShp.value=fe(.45,.12,ot((r/s-.6)/.4))}addEventListener("resize",vl);vl();var Gv=Ye.L?Ye.L.hq?5:3:2,ts=new Fo(16773336,0,60,.62,.65,1.4),mu=Array.from({length:Gv},()=>new zo(16763274,0,46,1.5));ts.visible=!1;He.add(ts,ts.target);for(let i of mu)i.visible=!1,He.add(i);function Wv(i){ts.visible=!!i;for(let t of mu)t.visible=!!i;ts.intensity=60*ot(i*1.6),$.lampH&&($.lampH.material.emissiveIntensity=9*i)}var tu=null,qv=new sr(mi),ya=wn.day;for(let i in wn)wn[i].k=i;var Re={h:16.6,last:0,ev:0,busy:!1,w:null,sun:null},bs=[[0,"night"],[5,"night"],[6.4,"sunset"],[8.4,"day"],[15.6,"day"],[17.6,"sunset"],[18.8,"sunset"],[20.2,"night"],[24,"night"]];function gu(i){let t=0;for(;t<bs.length-2&&i>=bs[t+1][0];)t++;let e=wn[bs[t][1]],n=wn[bs[t+1][1]],s=ot((i-bs[t][0])/(bs[t+1][0]-bs[t][0])),r={};for(let c in e)r[c]=typeof e[c]=="number"?fe(e[c],n[c],s):Array.isArray(e[c])?e[c].map((h,u)=>fe(h,n[c][u],s)):(s<.5?e:n)[c];let a=i>5.3&&i<19.7,o=a?(i-5.3)/14.4:(i+4.3)%24/9.6,l=ot(Math.min(o,1-o)*(a?14:9));return r.el=Math.max(2.5,(a?43:46)*Math.sin(Math.PI*o)),r.az=a?fe(-98,64,o):fe(-60,70,o),r.sun=a?r.sun:wn.night.sun,r.si=(a?4.3:wn.night.si)*l*l*(3-2*l),r.night=a?ot(1-(r.el-1)/9)*.6*(i>12||i<7?1:0):1,r.t0=e.t0,r.t1=n.t0,r.tk=s,r.k="cycle",r}function Ma(i){if(i=Ov[i]||i,i!="cycle"&&!wn[i]&&(i="day"),Y.sky=i,we.set("sky",i),i=="cycle"){Re.sun=null,ou(gu(Re.h),"cycle",1);return}ou(wn[i]||wn.day,i,1)}function Xv(i){if(Y.sky!="cycle"||(Re.h=(Re.h+i*24/780)%24,(Re.last+=i)<.2))return;Re.last=0,ou(gu(Re.h),"cycle",0),(Re.ev+=.2)>4&&(Re.ev=0,ap());let t=Lt.uSun.value;Re.w&&!Re.busy&&(!Re.sun||Re.sun.angleTo(t)>.035)&&(Re.busy=!0,Re.sun=t.clone(),Re.w.postMessage({sun:t.toArray()}))}function Yv(){if(!Re.w){try{Re.w=new Worker("bake.js")}catch{return}Re.w.onmessage=i=>{if(Re.busy=!1,Y.sky!="cycle"||Re.id!=Y.place)return;let{a:t,b:e}=i.data,n=$.M,s=$.Qd;for(let r=0,a=0;r<t.length;r++,a+=4)n[a+3]=t[r],s[a+1]=e[r];Lt.uMask.value.needsUpdate=!0,Lt.uNrm.value.needsUpdate=!0}}Re.id=Y.place,Re.busy=!1,Re.w.postMessage({H:$.HS,N:$.N,S:$.S,n:$.q.gi})}function ou(i,t,e){ya=i;let n=i.el*Math.PI/180,s=i.az*Math.PI/180+Math.PI,r=i.si*i.sun[1];Lt.uSun.value.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n)).normalize(),An.color.setRGB(...i.sun),An.intensity=i.si,Lt.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.si/4),Id(br,i,i.amb);let a=Lt.uSH.value,o=c=>a[0].getComponent(c)*.886+a[1].getComponent(c)*1.023;Lt.uGnd.value.setRGB(...i.sun.map((c,h)=>.5*(c*i.si*Math.sin(n)+o(h))));let l=i.hs.map((c,h)=>Math.min(c,1.2+i.hz[h]));Lt.uFogSun.value.setRGB(...l),He.fog.color.setRGB(...i.hz),He.fog.density=i.fog,Lt.uSea.value.set($.sea??-1e4,i.sea),Lt.uNight.value=i.night,Lt.uWind.value=i.wind,Lt.uCloud.value=0,Wv(t=="cycle"?Math.max(.001,i.night):i.night),br.uniforms.fogColor.value.copy(He.fog.color),br.uniforms.uDisc.value=r>.5?1:.02,va.uniforms.uEx.value=i.ex,xa.enabled=!!Ye.bloom&&i.night>.4,e&&(au.x=1e9),Yn.m.material.uniforms.uAmb.value.setRGB(o(0),o(1),o(2)).multiplyScalar(.27),Sr.visible=i.snow>0||i.night>.4,Sr.material.uniforms.uA.value=i.snow?1:.3,Sr.material.uniforms.uCol.value.setRGB(...i.hz).multiplyScalar(i.night?2.5:1.1),e&&(ap(),$.H&&$.bakeSun(Lt.uSun.value))}function ap(){let i=ya,t=br.uniforms,e=t.uDisc.value;t.uDisc.value=0;let n=new ms;n.add(new le(xl.geometry,br));let s=new le(new lr(90,32).rotateX(-Math.PI/2),new Hn({color:Lt.uGnd.value.clone().multiplyScalar(.5)}));s.position.y=-6,n.add(s),tu?.dispose(),tu=qv.fromScene(n,.02,.1,200),He.environment=tu.texture,He.environmentIntensity=i.env,t.uDisc.value=e}var zn={grav:["Gravity",9.8,5,18,.1],air:["Air drag",1,0,2,.05],slow:["Time scale",1,.2,1,.05],tough:["Knockout force",1,.4,2.5,.05],brace:["Strength",1,0,2,.05],drag:["Base friction",1,.2,2,.05],grip:["Edge hold",1,.4,2,.05],turn:["Turn speed",1,.5,1.8,.05],stab:["Takeoff stabilizer",1,0,1,1],mag:["Magnet strength",.85,.3,2,.05],jib:["Turn speed on rails",1,.3,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Assist",.25,0,1,.05]},Kd=[["General",["grav","air","slow"]],["Ragdoll",["brace","tough"]],["Ski",["drag","grip"]],["Steering",["turn"]],["Stabilizer",["stab"]],["Jib",["mag","jib"]],["Jump",["pop","spin","flip"]],["Landing assistant",["land"]]],lu={Realistic:{},Easy:{land:1,tough:1.7,brace:1.8,mag:1.6,pop:1.25,spin:1.15,flip:1.1},"No assists":{land:0,tough:.85,stab:0,mag:.6},Floaty:{grav:7,pop:1.3,land:.6,tough:1.4,air:.4},Street:{grav:11,pop:1.2,mag:1.2,jib:1.2,drag:.7}},Wt=Object.fromEntries(Object.entries(zn).map(([i,t])=>[i,t[1]]));Object.assign(Wt,we.get("tw5",{}));var Sn=we.get("pn5","Realistic"),v={pos:St(),vel:St(),yaw:0,rot:new xe,st:"ground",lean:0,slip:0,crouch:0,prev:St(),n:St(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},W={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},Jt={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},Ve=Fn.read(),As=St(0,1,0),ba=(i=v.rot)=>St(0,0,1).applyQuaternion(i);function da(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(v.yaw),o=Math.cos(v.yaw));let l=$.height(i,t),c=(l-$.height(i-a*r,t-o*r))/r,h=($.height(i+o*.4,t-a*.4)-$.height(i-o*.4,t+a*.4))/.8;return{h:l,n:St(-a*c-o*h,1,-o*c+a*h).normalize()}}function ws(i,t){let e=St(Math.sin(t),0,Math.cos(t));e.addScaledVector(i,-e.dot(i)).normalize();let n=i.clone().cross(e);return new xe().setFromRotationMatrix(new qt().makeBasis(n,i,e))}function is(){$.boot=1,$.warm(v.pos),$.boot=0}function Tn(){let i=Jt.sp/3.6;v.pos.set(Jt.x,$.height(Jt.x,Jt.z),Jt.z),v.prev.copy(v.pos),en.copy(v.pos),v.yaw=Jt.yaw+(Jt.sw?Math.PI:0),v.vel.set(Math.sin(Jt.yaw)*i,0,Math.cos(Jt.yaw)*i),Ue.on=!1,$t&&($t.sn=null,Es(0)),v.st="ground",v.rail=null,v.n=da(Jt.x,Jt.z,v.vel.x,v.vel.z).n,v.rot.copy(ws(v.n,v.yaw)),v.bf=v.bfv=v.imb=v.cat=v.sv=v.wz=v.bx=v.bxv=0,v.N=Wt.grav,v.pp=null,v.lean=v.wind=v.sh=v.slip=v.press=v.pr=v.wx=v.wy=v.tilt=v.tv=v.vw=0,v.hd=null,v.arm=v.held=v.low=0,W.butter=W.butT=0,W.line=[],Ts.reset(),ga.reset(),wt.yaw=Jt.yaw,wt.init=1,di("")}var cu=0;function ii(i,t=""){ut("n1").textContent=i,ut("n2").textContent=t,ut("note").className="on",cu=1.8}var _r=0;function di(i,t){let e=ut("trick");if(!i){!t&&_r<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(_r=2.2,ns.send({t:"trick",n:i,p:""}))}function xu(i,t){try{if(ke&&ke.rumble)ke.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function op(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();Yn.emit(v.pos.x+Math.cos(n)*s*.5,v.pos.y+.05,v.pos.z+Math.sin(n)*s*.5,v.vel.x*.55+Math.cos(n)*s*3.4*t,v.vel.y*.3+(1+Math.random()*2.6)*t,v.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var Ue=new rl($),$v=2.5;function Ji(i="fall",t=0){if(v.st=="crash"||!$t)return;let e=v.vel,n=e.length(),s=v.rot,r=St(v.wx||0,v.wy||0,0).applyQuaternion(s),a=St(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=As.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(St(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),v.st="crash",v.ct=0,v.rail=null,Ue.k=Wt.brace;let l=t+n*.45;Ue.start($t.points(),e,r,l>7/Math.max(.5,Wt.tough),$t.bd),v.big=l>10,v.slo=0,Es(0),v.pos.copy(Ue.p[0]),v.prev.copy(v.pos),di(Ke&&i!="solid"&&i!="rail"?"Bail: "+Ke.toLowerCase():"Bail",1),Ke="",W.grab=null;for(let c of[Ts,ga])c.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0)}var Xe={o:null,v:St()};function Es(i){if(i==0){Xe.o&&(He.remove(Xe.o),Xe.o=null,$t.hm.beanie.visible=Y.look.head==0);return}if(Xe.o||Y.look.head!=0)return;let t=$t.hm.beanie;t.updateWorldMatrix(!0,!1);let e=Xe.o=new le(t.geometry,t.material);t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.castShadow=!0,He.add(e),t.visible=!1,Xe.v.copy(Ue.vel).multiplyScalar(.7).add(St(Math.random()*2-1,2.6,Math.random()*2-1)),Xe.w=St(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4)}function Zv(i){let t=Xe.o;if(!t||Xe.v.lengthSq()<.01)return;Xe.v.y-=9*i,Xe.v.multiplyScalar(Math.exp(-.5*i)),t.position.addScaledVector(Xe.v,i);let e=St(0,.2,0).applyQuaternion(t.quaternion).add(t.position),n=$.height(e.x,e.z)+.07;e.y<n&&(t.position.y+=n-e.y,Xe.v.y=Math.abs(Xe.v.y)*.2,Xe.v.multiplyScalar(Math.exp(-6*i)),Xe.w.multiplyScalar(Math.exp(-7*i)),Xe.v.length()<.25&&Xe.v.set(0,0,0));let s=Xe.w.length();s>.05&&t.quaternion.premultiply(new xe().setFromAxisAngle(Xe.w.clone().divideScalar(s),s*i))}function lp(){let i=Ue.p[0],t=$.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);$t.snap(),Ue.on=!1,v.pos.set(i.x,$.height(i.x,i.z),i.z),v.prev.copy(v.pos),en.copy(v.pos),v.yaw=e,v.st="up",v.ut=0,v.vel.set(0,0,0),v.n=da(i.x,i.z,Math.sin(e),Math.cos(e)).n,v.rot.copy(ws(v.n,e)),v.wind=v.sh=v.lean=v.wy=v.wx=v.press=v.bf=v.bfv=v.imb=v.cat=v.sv=v.tilt=v.tv=0,v.N=Wt.grav,v.pp=null,v.arm=2,wt.yaw=e,Ts.reset(),ga.reset()}var Jv={safety:["Melon","Indy"],mute:["Mute","Stalefish"],japan:["Japan","Roast Beef"],nose:["Nose","Nose"],tail:["Tail","Tail"],blunt:["Nose Mute","Tail Indy"],method:["Method","Stale Tweak"],truck:["Rocket","Rocket"]},Kv={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function Qv(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function yl(){let i=W.nf>0&&Math.abs(W.spin)>1.4,t=Math.round(Math.abs(i?W.tot:W.spin)/Math.PI)*180,e=W.nf||0,n=["","","Double ","Triple ","Quad "][e]||"",s=[];e&&t>=180?s.push(`${n}${W.flip>0?"Rodeo":"Cork"} ${t}`):e?s.push(`${n}${W.flip>0?"Frontflip":"Backflip"}`):t&&s.push(`${W.spin>0?"Left":"Right"} ${t}`),W.shT>.35&&!t&&s.push("Shifty");let r=[...new Set(W.grabs)].map(a=>$t.bd?Jv[a][W.gs>0?0:1]:Kv[a]);return r.length&&s.push(r.join(" to ")),s.length||s.push("Straight Air"),(W.sw?"Switch ":"")+s.join(" ")}var Li={L:St(),I:St(13,3.1,13)};function cp(i){let t=i?0:ot((v.tk[0]+v.tk[1])/2+(W.grab?.3:0));return Li.I.set(13-6.8*t,3.1-1.55*t,13-6.8*t),Li.I}function hu(){let i=cp(1);Li.L.set(v.wx*i.x,v.wy*i.y,(v.wz||0)*i.z).applyQuaternion(v.rot);let t=v.wy*i.y;if(Math.abs(t)>1&&v.st=="air"){let e=As.clone().applyQuaternion(v.rot),n=e.clone().lerp(As,.12).normalize();Li.L.addScaledVector(n,t).addScaledVector(e,-t)}}function la(i=0){let t=v.vel,e=Ve,n=ot(v.wind,-1.3,1.3),s=Math.sign(n),r=ot(s*e.lx),a=e.ry*.95+(Math.abs(n)>.35?0:e.ly*.35),o=.62+.38*i;v.st="air",v.popped=i?1:0,W.air=0,W.spin=W.flip=W.tot=0,W.nf=0,W.inv=0,W.top=v.pos.y,W.y0=v.pos.y,W.grab=null,W.grabs=[],W.shT=0,W.sw=ba().dot(t)<0&&Math.hypot(t.x,t.z)>2;let l=ot((v.N-hp())/Math.max(7,t.length()),0,2)*(Wt.stab?.25:1)*(W.sw?-1:1);v.wy=-n*(2.9+1.25*r)*Wt.spin*o,v.wx=(Math.abs(a)>.3?a*3.5*Wt.flip*o:0)-l,v.wz=0,Math.abs(n)>.4&&s*e.lx>.2&&e.ly<-.3&&(v.wx-=2.7*Math.min(1,(s*e.lx-e.ly)*.75)*Wt.flip),v.trm=St(),hu();for(let c of $.pipes||[]){let h=v.pos.x-c.x;v.pos.z>c.z0-10&&v.pos.z<c.z1+10&&Math.abs(h)>7.5&&Math.abs(h)<12.5&&t.y>1.5&&(t.x=-Math.sign(h)*(.35+t.y*.03),v.pipe=1)}}var hp=()=>Wt.grav*.97,Ke="";function jv(i){let t=i.n,e=v.rot.clone().invert(),n=t.clone().applyQuaternion(e),s=-Math.atan2(n.z,n.y),r=Math.atan2(n.x,n.y),a=ba(),o=Math.hypot(v.vel.x,v.vel.z),l=Math.atan2(a.x,a.z),c=Math.atan2(v.vel.x,v.vel.z),h=bn(l-c),u=Math.abs(h)>Math.PI/2,f=u?bn(h+Math.PI):h,d=-v.vel.dot(t),m=Wt.tough,g=v.pipe?1.7:1,x=1-.3*ot((v.tk[0]+v.tk[1])/2+(W.grab?.6:0)),p=s*(u?-1:1),y=v.wy||0;v.pos.y=i.h;let M={t:"land",p:+(p*57.3).toFixed(0),r:+(r*57.3).toFixed(0),y:+(f*57.3).toFixed(0),i:+d.toFixed(1),a:+W.air.toFixed(2),h:+((W.top||0)-v.pos.y).toFixed(1),n:"",ok:1};if(W.rep=M,W.air>.3){let w=yl();if(M.n=w,Ke="",n.y<.35?Ke="Landed upside down":p<-.5*m*g?Ke="Too far back":p>.46*m*g?Ke="Over the front":Math.abs(r)>.44*m*g?Ke="Leaning sideways":o>4&&Math.abs(f)>.6*m*g&&W.air>.4?Ke=Math.abs(y)>1.2?Math.sign(f)==Math.sign(y)?"Over-rotated":"Under-rotated":"Skis sideways":d>8.8*m*x*(1.35-.35*$.piste(v.pos.x,v.pos.z))?Ke="Landed too hard":Math.abs(y)>6.4*m?Ke="Still spinning":W.grab&&W.air>.6&&fi.t>0&&d>3.2&&(Ke="Still holding the grab"),Ke)return v.yaw=l,M.ok=0,M.w=Ke,ns.send(M),Ji(/rotated|sideways$/.test(Ke)?"edge":"fall",d*.6);di(w,1),W.tr=w,M.w=Math.abs(p)<.16&&Math.abs(r)<.14&&Math.abs(f)<.16?"Clean":p<-.16?"Backseat":p>.16?"Weight forward":Math.abs(f)>=.16?"Skidded":"Off balance",ns.send(M)}v.st="ground",v.pipe=0,v.vel.addScaledVector(t,d),v.vel.multiplyScalar(1-ot((d-3)*.018,0,.12)),v.yaw=l,v.n=t,v.land=ot(d/7.5,.12,1),v.lk=v.land*(W.air>.25?1:0);let _=Math.min(1,W.air*1.6);v.bf=ot(p*1.25*_,-.8,.8),v.bfv=p*(2.6+d*.32)*_,v.tilt=ot(r,-.7,.7),v.tv=0,v.sv=ot(y*.85,-5,5)*_,v.N=hp()+d*4,v.hd=null;let T=Math.max(Math.abs(p)/.5,Math.abs(r)/.44,Math.abs(f)/.6);v.wob=T>.45&&W.air>.35?T*.9:0,W.air>.22&&(ve.hit(ot(d/10,.12,.9),220),op(Math.round(ot(d*6,6,90)),ot(d/7,.4,1.4)),xu(90+d*10,ot(d/11,.1,1)),wt.shake=Math.max(wt.shake,ot(d/20,0,.5))),v.wind*=.3,v.sh=0,W.grab=null}var fi={t:9,p:St()},Qd=0;function ty(){let i=v.pos.clone(),t=v.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=Wt.grav*.08,i.y<$.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function jd(){if(v.vel.y>3.2)return!1;let i=v.pos;for(let t of $.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,c=(a[1]-r[1])/o,h=(a[2]-r[2])/o,u=(i.x-r[0])*l+(i.y-r[1])*c+(i.z-r[2])*h;if(u<-.25||u>o+.05)continue;let f=i.x-r[0]-l*u,d=i.y-r[1]-c*u,m=i.z-r[2]-h*u,g=Math.hypot(f,m),x=(.27+t.w*.8)*(.5+.5*Wt.mag);if(g>x||d<-.42||d>.2||v.vel.y>.9&&d>.02)continue;let p=v.vel.x*l+v.vel.y*c+v.vel.z*h;if(Math.abs(p)<1.2)continue;let y=t.cum[s-1]+u;if(p>0&&y>t.len-.7||p<0&&y<.7)continue;W.on=W.air>.35&&Math.abs(W.spin)>1.2?Math.round(Math.abs(W.spin)/(Math.PI/2))*90:0,W.onS=Math.sign(W.spin),v.st="rail",v.rail={r:t,s:ot(y,.02,t.len-.02),v:p},W.railT=0,W.sws=0;let M=ba();v.yaw=Math.atan2(M.x,M.z);let _=Math.atan2(l*Math.sign(p),h*Math.sign(p)),T=bn(v.yaw-_);v.rk=Math.round(T/(Math.PI/2));{let w=f*Math.cos(_)-m*Math.sin(_),E=v.vel.x*Math.cos(_)-v.vel.z*Math.sin(_);v.bx=ot(-w/x*.42,-.6,.6),v.bxv=ot(-E*.3,-1.6,1.6),v.bal=Math.abs(v.bx)}return v.rs=0,ve.hit(.5,900),xu(60,.4),!0}}return!1}function dl(){let i=(v.rk%4+4)%4;return(W.on?W.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(W.sws?`, ${W.sws>1?W.sws+" ":""}Switch-up`:"")}function ey(i,t){let e=Math.max(i.lt,i.rt,i.hold?1:0),n=0;return v.arm==2?(e<.1&&(v.arm=0),v.held=0,0):(e>.1?(v.arm||(v.arm=1,v.held=0,v.dep=0),v.held=Math.min(1,v.held+t/.42),v.dep=Math.max(e,v.dep*(1-1.5*t)),v.low=e*(.42+.58*v.held)):v.arm==1&&(n=ot(v.dep*(.38+.62*v.held),.12,1),v.arm=0,v.held=0,v.low=0),n)}function vu(i){let t=Ve,e=v.pos,n=v.vel,s=Wt.grav;if(v.prev.copy(e),v.tk[0]=fe(v.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),ee(14,i)),v.tk[1]=fe(v.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),ee(14,i)),v.st=="crash"){v.ct+=i,Ue.imp=0,Ue.step(i,s),e.copy(Ue.p[0]),n.copy(Ue.vel),Ue.pop&&(Ue.pop=0,ve.hit(.8,1400)),Ue.imp>7&&v.big&&!v.slo&&(v.slo=1,Es(1));{let l=n.length();for(let c of Ue.hits)if(Math.random()<Math.min(.5,c[3]*.1+l*.018)){let h=c[3]>2?1.5:1,u=Math.random()*6.28;Yn.emit(c[0],c[1]+.04,c[2],n.x*.55+Math.cos(u)*h,.7+Math.random()*(.8+l*.16+c[3]*.16),n.z*.55+Math.sin(u)*h,.35+Math.random()*.7,Math.random()<.5?.02+Math.random()*.035:.18+Math.random()*.28)}if(Ue.touch>0&&l>1.2&&(v.tr=(v.tr||0)+l*i)>.22){v.tr=0;let c=Math.hypot(n.x,n.z)||1;Ts.add(e.x,$.height(e.x,e.z)+.025,e.z,n.z/c,0,-n.x/c,.24+Math.random()*.1,.9)}}if(Zv(i),Ue.imp>1.6&&(v.hc=(v.hc||0)-i)<=0){v.hc=.09;let l=ot(Ue.imp/9);ve.hit(.12+l*.7,180+120*Math.random()),op(3+l*26|0,.35+l*.7),l>.4&&(xu(80,l),wt.shake=Math.max(wt.shake,l*.3))}else v.hc>0&&(v.hc-=i);let o=$.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||v.ct>14)return Tn();if($.lake&&e.y<$.lake[3]-.1&&Math.hypot(e.x-$.lake[0],e.z-$.lake[1])<$.lake[2]*1.4)return ii("Splash"),Tn();(Ue.rest>1.1||v.ct>1&&Ue.vel.length()<4&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&lp();return}if(v.st=="up"){if(v.ut+=i*(Math.abs(t.lx)+t.lt+t.rt+(t.hold?1:0)>.4?1.7:1),v.ut>=$v){v.st="ground",v.arm=2,v.held=0,Es(0);let o=v.yaw;n.set(Math.sin(o)*.6,0,Math.cos(o)*.6)}return}let r=ey(t,i);if(v.st=="lift"){let o=v.lift,l=$.liftPos(o.l,o.i,o.s,o.tb);v.yaw+=bn(l.yaw-v.yaw)*ee(6,i);let c=o.tb?$.height(l.p.x,l.p.z):l.p.y-3.18;v.lt=Math.min(1,v.lt+i*1.6),e.lerp(St(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),c+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),ee(4+v.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let h=o.tb?da(e.x,e.z,n.x,n.z).n:As;v.rot.slerp(ws(h,v.yaw),ee(8,i)),v.n=h,(v.lt>=1&&(r||t.e.x)||l.left<3)&&(v.lift=null,o.tb||e.y<$.height(e.x,e.z)+1.2?(v.st="ground",e.y=$.height(e.x,e.z)):(la(),n.y=.5),ii("Off the lift"));return}if(v.st=="rail"){let o=v.rail,l=o.r;W.railT+=i;let c=$.railAt(l,o.s),h=Math.sign(o.v);o.v+=(-c.d.y*s-h*.085*s)*i,o.s+=o.v*i,c=$.railAt(l,ot(o.s,0,l.len)),e.lerp(c.p,ee(30,i)),n.copy(c.d).multiplyScalar(o.v);let u=Math.atan2(n.x,n.z),f=4.9*Wt.jib;v.rs=fe(v.rs||0,-t.lx*f,ee(7,i)),v.yaw+=v.rs*i;let d=bn(v.yaw-u),m=Math.round(d/(Math.PI/2));m!=v.rk&&(Math.abs(m-v.rk)>=1&&(m-v.rk)%4&&W.sws++,v.rk=m);let g=Math.abs(d-m*Math.PI/2);Math.abs(t.lx)<.3&&(v.yaw-=(d-m*Math.PI/2)*ee(13*Wt.mag,i));{let p=-ot(v.bx*22+v.bxv*6.5,-2.4*Wt.mag,2.4*Wt.mag),y=(qn(W.railT*2.3+l.len,o.s*.35)-.5)*3;v.bxv+=(v.bx*6.2+p-t.rx*6+y+Math.sign(v.bx||1)*Math.max(0,g-.3)*1.5+v.rs*.1)*i,v.bx+=v.bxv*i,v.bal=Math.abs(v.bx)}let x=As.clone().addScaledVector(c.d,-c.d.y).normalize();if(v.rot.slerp(ws(x,v.yaw),ee(20,i)),v.wind=fe(v.wind,t.rx*1.25,ee(5,i)),v.crouch=fe(v.crouch,.45,ee(8,i)),v.bal>1){let p=Math.sign(v.bx),y=Math.hypot(n.x,n.z)||1,M=e.y-$.height(e.x,e.z);n.x+=n.z/y*p*1.7,n.z-=n.x/y*p*1.7,di(dl()+", lost balance",1),e.y+=.04,la(),v.wz=-p*1.6,hu(),v.rcd=.6,v.rail=null,(Math.abs(o.v)>6.5||M>.95)&&Ji("rail");return}if(r||(o.v>0?o.s>=l.len:o.s<=0)||Math.abs(o.v)<.4){let p=dl();W.pend=p,e.y+=.05;let y=W.onS,M=W.on;la(r),r&&(n.y+=(.7+1.9*r)*Wt.pop),v.wy+=v.rs*.55,hu(),v.rail=null,v.rcd=.4,di(p,1),v.pz=M?y:0}return}if(v.rcd=Math.max(0,(v.rcd||0)-i),v.st=="air"){r&&W.air<.12&&!v.popped&&(n.y+=(.5+1.3*r)*Wt.pop,v.popped=1,ve.hit(.12+.2*r,500)),W.air+=i,W.top=Math.max(W.top,e.y),n.y-=s*i,n.multiplyScalar(1-.0034*Wt.air*n.length()*i),(Qd-=i)<0?(fi=ty(),Qd=.08):fi.t-=i;let o=Qv(t);o&&W.air>.12?((!W.grab||W.grab.g!=o.g||W.grab.s!=o.s)&&(W.grab=o,W.gH=0,W.gs=o.s),W.gH+=i,W.gH>.2&&W.grabs[W.grabs.length-1]!=o.g&&W.grabs.push(o.g)):W.grab=null;let l=(v.tk[0]+v.tk[1])/2,c=t.lx*t.rx<-.12;v.sh=fe(v.sh,c?ot(t.lx-t.rx,-1.6,1.6)*.75:0,ee(7,i)),c&&(W.shT+=i),v.wind=fe(v.wind,t.rx,ee(5,i));let h=cp(),u=v.rot.clone().invert(),f=Li.L.clone().applyQuaternion(u);!c&&!W.grab&&(f.y-=t.rx*1.5*Wt.spin*h.y*i,f.x+=t.ry*1.25*Wt.flip*h.x*i),f.multiplyScalar(Math.exp(-.03*i)),Li.L.copy(f).applyQuaternion(v.rot);let d=St(f.x/h.x,f.y/h.y,f.z/h.z),m=$.grad(fi.p.x,fi.p.z,1.2),g=St(-m[0],1,-m[1]).normalize(),x=Math.atan2(n.x,n.z),p=ba(),y=Math.atan2(p.x,p.z),M=ws(g,x+(Math.abs(bn(y-x))>Math.PI/2?Math.PI:0)),_=u.clone().multiply(M);_.w<0&&(_.x*=-1,_.y*=-1,_.z*=-1,_.w*=-1);let T=2*Math.acos(Math.min(1,_.w)),w=Math.sqrt(1-_.w*_.w)||1,E=St();{let C=(1.7+(fi.t<.5?.7:0))*Wt.land*(W.grab?.6:1),U=g.clone().applyQuaternion(u),D=Math.acos(ot(U.y,-1,1));if(D<1&&Math.abs(d.x)<2&&Math.abs(t.ry)<.25){let N=Math.hypot(U.x,U.z)||1;E.x=U.z/N*D*3.2-d.x,E.z=-U.x/N*D*3.2-d.z}T<1.15&&Math.abs(t.rx)<.25&&Math.abs(d.y)<2.4&&(E.y=_.y/w*T*3.2-d.y),E.clampLength(0,C)}let P=W.grab?0:1;if(c||(E.y-=t.lx*1.05*P),P&&Math.abs(t.ly)>.05){let C=Math.hypot(n.x,n.z)||1;E.add(St(n.z/C,0,-n.x/C).applyQuaternion(u).multiplyScalar(t.ly*1.25))}v.trm.lerp(E.applyQuaternion(v.rot),ee(8,i)),d.add(v.trm.clone().applyQuaternion(u));{let C=v.trm.length();C>.001&&Li.L.applyQuaternion(new xe().setFromAxisAngle(v.trm.clone().divideScalar(C),C*i))}v.wx=d.x,v.wy=d.y,v.wz=d.z;let b=d.length();b>1e-4&&v.rot.multiply(new xe().setFromAxisAngle(d.clone().divideScalar(b),b*i)).normalize(),W.spin+=d.y*i,W.flip+=d.x*i,W.tot+=Li.L.lengthSq()>1?d.clone().applyQuaternion(v.rot).dot(Li.L.clone().normalize())*i:d.y*i;{let C=As.clone().applyQuaternion(v.rot).y;C<-.25?W.inv=1:C>.25&&W.inv&&(W.inv=0,W.nf++)}if(e.addScaledVector(n,i),v.crouch=fe(v.crouch,W.grab?1.06:W.air<.22&&v.popped?-.04:.2+.85*l,ee(7,i)),v.tilt=(v.tilt||0)*Math.exp(-5*i),v.hd=null,!v.rcd&&jd())return;let S=$.height(e.x,e.z);if(e.y<=S){jv(da(e.x,e.z,n.x,n.z));return}}else{let o=da(e.x,e.z,n.x,n.z),l=o.n,c=Math.asin(ot(v.n.dot(n.clone().normalize()),-1,1));v.n.lerp(l,ee(34,i)).normalize();let h=e.y<=o.h+.02,u=n.length(),f=St(Math.sin(v.yaw),0,Math.cos(v.yaw));f.addScaledVector(l,-f.dot(l)).normalize();let d=l.clone().cross(f),m=$.piste(e.x,e.z);v.wind=fe(v.wind,t.rx*1.3,ee(3.6,i));let g=Math.abs(t.lx)>.55&&t.ly<-.55,x=!g&&Math.abs(t.ly)>.5&&Math.abs(t.lx)<.75?t.ly:0,p=$t.bd;v.press=fe(v.press,x,ee(9,i)),v.stop=fe(v.stop||0,g?1:0,ee(9,i)),n.y-=s*i;let y=0;if(h){let T=n.dot(l);if(T<-6.8*Wt.tough&&u>6){Ke="",Ji("solid",-T*.6);return}if(T<0){y=-T/i;let w=n.length();n.addScaledVector(l,-T);let E=n.length();E>1&&-T<3&&n.multiplyScalar(Math.min(1,1+(w-E)/E*.8))}}if(v.N=fe(v.N??s,Math.min(y,55),ee(22,i)),h){let T=n.dot(f),w=n.dot(d),E=u;v.lean=fe(v.lean,t.lx,ee(12,i));let P=v.lean,b=Math.abs(P),S=Math.sign(P),C=Math.abs(v.press)>.4,U=Math.atan2(n.x,n.z),D=u>1?bn(v.yaw-U):0,N=Math.abs(D)>Math.PI/2,H=N?bn(D+Math.PI):D,V=Math.abs(H),K=p?9:14,z=Math.min(.92,Math.asin(Math.min(.8,u*u/(s*K)))),Q=P*z*(C?.3:1),rt=p?34:46;v.tv=(v.tv||0)+((Q-(v.tilt||0))*rt-(v.tv||0)*(p?9.6:11.4))*i,v.tilt=ot((v.tilt||0)+v.tv*i,-1.15,1.15);let gt=v.tilt,zt=Math.abs(gt);if(Math.abs(v.sv||0)>.02&&(v.yaw+=v.sv*i,v.sv*=Math.exp(-4.6*i)),C){if(v.wy=fe(v.wy||0,-(t.rx*3.9+t.lx*1.9),ee(5,i)),v.yaw+=v.wy*i,W.butter=(W.butter||0)+v.wy*i,W.butT=(W.butT||0)+i,W.butT>.3){let ae=Math.round(Math.abs(W.butter)/Math.PI)*180;di((v.press>0?"Nose":"Tail")+" Butter"+(ae?" "+ae:""))}}else{if(W.butT>.3){let ae=Math.round(Math.abs(W.butter)/Math.PI)*180;di("Butter"+(ae?" "+ae:""),1)}W.butT=W.butter=0,v.wy=0}let Kt=Math.max(ot((b-.74)/.26)*(1-v.stop),v.stop),Z=v.stop>.3?1.35:.62,nt=C?0:s*Math.tan(gt)/Math.max(u,4.5)*Wt.turn*(v.stop>.3?1:ot((.98-(-Math.sign(gt)*H>0?V:0))/.4));C||(nt+=S*Kt*(v.stop>.3?4.2:1.7)*ot(1-(-S*H>0?V:0)/Z),nt+=P*1.25*ot(1-u/6)),v.yaw-=nt*i,b<.12&&u>1.5&&!C&&(v.yaw-=H*ee(3.8,i));let At=C?.1:fe(.3,fe(.86,1.24,m)*Wt.grip,ot(zt/.16+V*.5))*(1-.52*Kt)+v.stop*.1,ft=At*v.N,Vt=Math.min(Math.abs(w),ft*i);w-=Math.sign(w)*Vt;let dt=s*Math.tan(zt),_t=Vt/i;if(zt>.42&&!C&&v.stop<.3?v.imb=Math.max(0,(v.imb||0)+((dt-_t)/s-.5)*i*1.5):v.imb=Math.max(0,(v.imb||0)-i*2),v.imb>.42*Wt.tough){v.imb=0,Ke="Edge washed out",Ji("fall",2);return}if(V>1.02&&u>8&&v.stop<.3&&!C?v.cat=(v.cat||0)+i:v.cat=0,v.cat>.34*Wt.tough){v.cat=0,Ke="Caught an edge",Ji("edge",3);return}v.slip=fe(v.slip,Math.abs(w)+zt*u*.06,ee(12,i)),n.copy(f).multiplyScalar(T).addScaledVector(d,w),u=n.length();let Mt=ot(v.crouch),ct=(.004-.0019*Mt)*u*u*Wt.air+(.043*v.N+(1-m)*(.22+u*.03))*Wt.drag;if(u>0&&n.multiplyScalar(Math.max(0,1-ct*i/Math.max(u,.3))),u<4&&v.stop<.2&&!C){let ae=(1-u/4)*2.2+Math.max(0,f.y*(N?-1:1))*s;n.addScaledVector(f,ae*(N?-1:1)*i),v.skate=1-u/4}else v.skate=0;if(u<1.2&&v.stop<.2){let ae=$.grad(e.x,e.z,4);v.yaw+=bn(Math.atan2(-ae[0],-ae[1])-v.yaw)*ee(t.lx?0:1.2,i)}let Zt=Math.asin(ot(f.y*(N?-1:1),-1,1)),k=ot((Zt-(v.pp??Zt))/i,-6,6),Qe=ot((E-n.length())/i,-8,16);v.pp=Zt,v.bf=v.bf||0;let he=g?0:t.ly*.5,ce=(6.4+3.2*Math.abs(t.ly))*(.35+.65*Wt.brace),Xt=ot((he-v.bf)*24-(v.bfv||0)*7,-ce,ce);if(v.bfv=(v.bfv||0)+(v.bf*5.2+Xt+Qe*.13-k*.9*Math.min(1,u/8))*i,v.bf+=v.bfv*i,Math.abs(v.bf)>1&&u>3){Ke=v.bf<0?"Lost it backwards":"Went over the front",v.bfv=0;let ae=v.bf;v.bf=0,v.wx=ae*2.4,Ji("fall",2);return}Math.abs(v.bf)>.55&&(v.wob=Math.max(v.wob||0,(Math.abs(v.bf)-.4)*1.2))}v.land=Math.max(0,(v.land||0)-i*2.6),v.wob=Math.max(0,(v.wob||0)-i);let M=v.arm==1;v.crouch=fe(v.crouch,Math.max(M?.1+.92*(v.low||0):0,.06+v.land*.95,Math.abs(v.tilt||0)*.34,Math.abs(v.wind)*.16),ee(M?15:11,i)),v.rot.slerp(ws(v.n,v.yaw),ee(30,i)),e.addScaledVector(n,i);let _=$.height(e.x,e.z);if(r&&e.y<_+.35){let T=(.6+2.2*r)*Wt.pop;n.addScaledVector(v.n,T*.78),n.y+=T*.24,e.y=Math.max(e.y,_)+.05,la(r),v.crouch=-.06,$t.kick(3.6*r,.4),$t.fv.set(-3*r,-6*r),ve.hit(.12+.2*r,500);return}e.y<_?e.y=_:e.y>_+.12&&la(),v.st=="air"&&!v.rcd&&jd()}if(v.st!="crash"&&v.st!="rail"){let o=n.length(),l=$.hitTree(e.x,e.y,e.z,.5)||$.hitRock(e.x,e.y,e.z)||$.hitHouse(e.x,e.y,e.z);if(l){let c=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/c*3,n.z=n.z*.1-l[1]/c*3,n.multiplyScalar(1),Ji("solid",o*.6)):(e.x-=l[0]/c*.3,e.z-=l[1]/c*.3,n.multiplyScalar(.5))}}$.lake&&e.y<$.lake[3]+.05&&Math.hypot(e.x-$.lake[0],e.z-$.lake[1])<$.lake[2]*1.4&&(ii("Splash"),ve.hit(.8,150),Tn());let a=$.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&Tn()}var ny=!1,iy=aa.P,sy=i=>{let t=n=>n&&[-n[0],n[1],n[2]],e=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]];return{...i,L:t(i.R),R:t(i.L),pl:t(i.pr),pr:t(i.pl),sl:e(i.sr),sr:e(i.sl),lx:-(i.lx||0),tw:-(i.tw||0),head:-(i.head||0),hx:-(i.hx||0)}},ry={safety:{fw:1,lx:-.35,L:[.27,.07,.05],R:[-.72,1.16,-.18],sl:[.17,.03,0,-.1,0,.22],sr:[-.17,.03,0,-.1,0,.22]},mute:{fw:1,tw:-.3,L:[-.05,.1,.42],R:[-.7,1.2,-.2],sl:[.14,.1,.1,-.3,-.42,.2],sr:[-.1,.03,0,-.1,.34,0]},japan:{fw:.7,tw:.5,L:[.24,.1,-.3],R:[-.7,1.2,.1],sl:[.16,.05,0,.32,-.3,.4],sr:[-.16,.05,.05,.25,-.3,.3]},nose:{fw:1.25,hz:-.1,L:[.15,.36,.62],R:[-.74,1.1,-.1],sl:[.15,.05,.1,-.52,0,0],sr:[-.17,.05,.1,-.42,0,0]},tail:{fw:.35,tw:.75,hz:.12,L:[.18,.32,-.6],R:[-.72,1.2,.2],sl:[.17,.05,-.05,.52,0,0],sr:[-.17,.05,-.05,.38,0,0]},blunt:{fw:.4,tw:.7,hz:.1,L:[-.02,.3,-.58],R:[-.72,1.2,.2],sl:[.1,.02,0,.42,.3,0],sr:[-.1,.06,0,.45,-.38,0]},method:{fw:.25,lx:-.5,tw:.35,hz:.05,L:[.36,.12,-.1],R:[-.66,1.45,.1],sl:[.26,.1,-.18,.4,.15,.5],sr:[-.08,.1,-.18,.4,.15,.5]},truck:{fw:1.3,hz:-.12,L:[.16,.38,.6],R:[-.16,.38,.6],sl:[.16,.05,.08,-.5,0,0],sr:[-.16,.05,.08,-.5,0,0]}},pn=(i,t,e,n)=>({sl:[0,i,0,t,e,n],sr:[0,i,0,t,e,n]}),uu={L:{safety:{fw:.75,L:[.15,.1,.06],R:[-.35,1.25,-.62],...pn(.1,-.05,0,.25)},mute:{fw:1.15,L:[-.15,.11,.1],R:[-.2,1.2,-.7],...pn(.08,-.05,0,-.2)},japan:{fw:.6,tw:.3,L:[-.15,.12,.14],R:[-.2,1.3,-.6],...pn(.14,.25,.2,-.5)},nose:{fw:.9,L:[-.02,.44,.56],R:[-.3,1.2,-.66],...pn(.1,-.5,0,0)},tail:{fw:.7,tw:-.5,L:[.02,.4,-.5],R:[-.5,1.2,-.3],...pn(.1,.5,0,0)},blunt:{fw:1.1,L:[-.12,.36,.44],R:[-.3,1.2,-.6],...pn(.1,-.42,0,-.15)},method:{fw:-.15,hz:.1,L:[.16,.18,.1],R:[-.62,1.42,-.42],...pn(.22,.12,.35,.75)}},R:{safety:{fw:1.1,R:[-.15,.1,-.05],L:[-.1,1.25,.66],...pn(.08,.05,0,-.2)},mute:{fw:.75,R:[.15,.12,-.12],L:[-.2,1.3,.62],...pn(.12,.05,0,.3)},japan:{fw:.8,R:[.14,.14,.02],L:[-.2,1.2,.62],...pn(.12,.1,0,.2)},nose:{fw:.9,tw:.5,R:[-.02,.42,.5],L:[-.5,1.2,.4],...pn(.1,-.5,0,0)},tail:{fw:.9,R:[-.02,.44,-.56],L:[-.2,1.25,.62],...pn(.1,.5,0,0)},blunt:{fw:1.1,R:[-.13,.32,-.42],L:[-.2,1.25,.6],...pn(.1,.4,0,-.15)},method:{fw:.4,R:[.16,.2,-.12],L:[-.4,1.4,.5],...pn(.2,.05,-.4,.6)}}};uu.L.truck=uu.R.truck={fw:1.1,L:[.05,.46,.55],R:[-.08,.46,.55],...pn(.1,-.52,0,0)};function ul(i,t){let e=v.vel.length(),n=Y.state=="menu"&&!re.on;if(v.st=="crash"&&Ue.on){$t.uf.value=ot(e/20,.05,1),$t.bend(ot(Ue.imp*.03,0,.3),ot(Ue.imp*.03,0,.3),i),$t.drive(Ue),ny=!0;return}let s={},r=v.lean*ot(e/11,.25,1),a=v.wind||0;if(n){let h=St(1,0,0).applyQuaternion(v.rot),u=g=>$.height(v.pos.x+h.x*g,v.pos.z+h.z*g)-v.pos.y-h.y*g,f=u(.15),d=u(-.15),m=Math.atan2(f-d,.3);s={c:.12,fw:.12,L:[.36,.92,.22],R:[-.36,.92,.22],pl:[.12,-1,-.05],pr:[-.12,-1,-.05],head:Math.sin(t*.5)*.25,hx:Math.sin(t*.8)*.012,sl:[.15,f+.045,0,0,0,m],sr:[-.15,d+.045,0,0,0,m]}}else if(v.st=="ground"){let h=v.crouch,u=v.press,f=v.tilt||0,d=Math.abs(f),m=e>1.5?Math.atan2(v.vel.x,v.vel.z):v.yaw,g=bn(m-v.yaw),x=Math.abs(g)>Math.PI/2?bn(g+Math.PI):g,p=Math.abs(g)>Math.PI/2,y=v.arm==1&&v.low||0;s={c:h,fw:.13+Math.max(0,h)*.62+d*.16,lx:f*.62,hx:-f*.07,hz:.02,tw:ot(x,-1,1)*.75-a*1.15,head:ot(x,-1,1)*.5-f*.35-a*.35+(p?1.5*(v.lean>0?-1:1):0)},p&&(s.tw+=.45*(v.lean>0?-1:1));let M=Math.sin(t*1.7)*.02,_=.092+d*.055+Math.max(0,h)*.03,T=ot(Math.tan(ot(f,-.95,.95))*_,-.2,.2),w=a*.34;s.L=[.47+d*.06,.86-h*.22+f*.2+M,.17+w-y*.42],s.R=[-.47-d*.06,.86-h*.22-f*.2-M,.17-w-y*.42],s.L[1]-=y*.1,s.R[1]-=y*.1,s.pl=[.3,-.62,-.72],s.pr=[-.3,-.62,-.72],s.sl=[_,-T,f*.1,0,0,0],s.sr=[-_,T,-f*.1,0,0,0];let E=$.height(v.pos.x,v.pos.z),P=E-(v.by??E);if(v.by=E,v.bs=fe(v.bs||0,ot(P/Math.max(i,.008)/Math.max(e,4)+.25,-.5,.7),ee(16,i)),v.bv2=(v.bv2||0)+((v.bs*.32-(v.bo||0))*150-(v.bv2||0)*13)*i,v.bo=ot((v.bo||0)+v.bv2*i,-.14,.24),s.c+=v.bo+Math.sin(t*2.1)*.012+Math.sin(t*19)*.05*(v.wob||0),s.lx+=Math.sin(t*13)*.35*(v.wob||0),v.wob>.1){let b=t*15,S=Math.min(1,v.wob*2.4);s.L=[.62,1.1+Math.sin(b)*.3*S,.1+Math.cos(b)*.32*S],s.R=[-.62,1.1+Math.sin(b+2.4)*.3*S,.1+Math.cos(b+2.4)*.32*S],s.tw+=Math.sin(b*.7)*.25*S}Math.abs(u)>.15&&(s.sl=[_,.07*Math.abs(u),0,.27*u,.05*u,0],s.sr=[-_,.07*Math.abs(u),0,.27*u,-.05*u,0],s.hz=u*.28,s.fw=.24+u*.26,s.c=.3,s.L=[.66,1.16,.02],s.R=[-.66,1.1,.02]);{let b=v.bf||0;if(s.fw+=b*.42,s.hz=(s.hz||0)+b*.13,Math.abs(b)>.3){let S=(Math.abs(b)-.3)*1.3;s.L=[.6,1.02+S*.35,(b<0?.42:-.3)*S+.1],s.R=[-.6,1.02+S*.35,(b<0?.42:-.3)*S+.1]}}if(v.stop>.2){let b=v.lean>0?-1:1,S=v.stop;s.sl=[_,0,.05,0,0,-b*.42*S],s.sr=[-_,0,-.05,0,0,-b*.42*S],s.c=.34,s.tw=-b*.1,s.lx=b*.25,s.L=[.6,1,.22],s.R=[-.6,1,.22]}if((v.skate||0)>.15){let b=Math.sin(t*6.4),S=Math.min(1,v.skate*2);s.sl[4]=.3*S,s.sr[4]=-.3*S,s.sl[0]+=Math.max(0,b)*.16*S,s.sr[0]-=Math.max(0,-b)*.16*S,s.sl[1]+=Math.max(0,-b)*.09*S,s.sr[1]+=Math.max(0,b)*.09*S,s.L[2]+=b*.24*S,s.R[2]-=b*.24*S}}else if(v.st=="air"){let h=v.wy||0,u=v.wx||0,f=v.tk,d=Math.min(1,Math.abs(h)/6),m=Math.min(1,W.air*3.2),g=Math.sin(t*5.3)*.06,x=Math.cos(t*4.1)*.07,p=v.sh*.95+ot(-h*.045,-.28,.28);s={c:v.crouch,fw:.1+ot(u*.07,-.35,.5)+Ve.ry*.3+.5*(f[0]+f[1])/2,tw:ot(-a*.55+h*.1,-1,1)-v.sh*.6,head:ot(h*.13,-.85,.85)-v.sh*.3,lx:ot(h*.05,-.3,.3)},s.L=[.6+.04*m,1.02+.38*m+g-(h<0?.34:0)*d,.06+x+(h>0?-.32:.26)*d],s.R=[-.6-.04*m,1.02+.38*m-g-(h>0?.34:0)*d,.06-x+(h>0?.26:-.32)*d];let y=Ve.ly*.3-.05;if(s.sl=[.095,.3*f[0]*(1-f[1]),.05*d,y+.05*d,p+.05,0],s.sr=[-.095,.3*f[1]*(1-f[0]),-.05*d,y-.05*d,p-.05,0],s.pl=[.55,-.1,-.8],s.pr=[-.55,-.1,-.8],fi.t<.32&&!W.grab&&(s.c=.1,s.L[1]-=.22,s.R[1]-=.22),W.grab&&$t.bd)s={...s,...uu[W.grab.s>0?"L":"R"][W.grab.g],abs:1,c:1.05};else if(W.grab){let M=ry[W.grab.g];M={pl:[.3,-.2,-1],pr:[-.3,-.2,-1],...M},W.grab.s<0&&(M=sy(M)),s={...s,...M,c:1.12}}}else if(v.st=="up"){let h=v.ut,u=$t.bd?[[0,{c:1.05,hy:-.16,hz:-.4,fw:.1,L:[.34,.12,-.55],R:[-.34,.12,-.55]}],[.9,{c:1.05,hy:-.1,hz:-.36,fw:.45,L:[.3,.35,.25],R:[-.34,.1,-.5]}],[1.35,{c:.95,hz:-.05,fw:.95,L:[.36,.6,.4],R:[-.36,.6,.4]}],[1.8,{c:.25,fw:.3,L:[.45,1,.2],R:[-.45,1,.2]}]]:[[0,{c:1.18,hy:.02,hz:-.1,fw:1.38,hpitch:-.9,L:[.27,.06,.62],R:[-.27,.06,.62],sl:[.15,.1,-.46,1.05,0,0],sr:[-.15,.1,-.46,1.05,0,0]}],[.75,{c:1.1,hz:-.06,fw:1.15,hpitch:-.8,L:[.27,.06,.58],R:[-.27,.06,.58],sl:[.15,.1,-.44,1,0,0],sr:[-.15,.1,-.44,1,0,0]}],[1.15,{c:.95,hz:-.04,fw:.72,hpitch:-.3,L:[.2,.52,.34],R:[-.3,.12,.46],sl:[.16,0,.16,0,0,0],sr:[-.15,.1,-.44,1,0,0]}],[1.6,{c:.52,fw:.72,L:[.17,.52,.3],R:[-.18,.5,.3],sl:[.16,0,.05,0,0,0],sr:[-.16,0,-.08,0,0,0]}],[1.95,{c:.14,fw:.16,head:.25,tw:-.15,L:[.24,.74,.14],R:[.1,1.1,.26],sl:[.16,0,0,0,0,0],sr:[-.16,0,0,0,0,0]}],[2.2,{c:.12,fw:.14,head:-.1,tw:.1,L:[.3,.82,.12],R:[.04,.98,.3]}],[2.5,{c:.26,fw:.36,L:[.44,.95,.32],R:[-.44,.95,.32]}]],f=0;for(;f<u.length-1&&h>=u[f+1][0];)f++;s=u[f][1]}else if(v.st=="lift"){let h=Math.sin(t*1.3)*.05;s=v.lift.tb?{c:.16,fw:.1,L:[.34,.95,.16],R:[-.34,.95,.16]}:{c:.92,hz:-.12,hy:.06,fw:.02,head:Math.sin(t*.4)*.5,L:[.34,.72,.3],R:[-.34,.72,.3],sl:[.16,.02,.22,.1+h,0,0],sr:[-.16,.02,.22,.1-h,0,0],pl:[.1,-.6,.6],pr:[-.1,-.6,.6]}}else if(v.st=="rail"){let h=Math.sin(t*4.4)*.09+(v.bal||0)*Math.sin(t*9)*.18-(v.rs||0)*.05,u=(v.rk%4+4)%4,f=u==1?-1:u==3?1:0;s={c:.24+Math.max(0,v.arm==1&&v.low||0)*.7+Math.abs(v.rs||0)*.02,fw:.16,lx:h*1+(v.bx||0)*.75,hx:-h*.1-(v.bx||0)*.1,L:[.7,1.22+h*.9,.02],R:[-.7,1.22-h*.9,.02],sl:[.115,0,.03,0,0,0],sr:[-.115,0,-.03,0,0,0],tw:f*.62-a*.8+(v.rs||0)*.1,head:f*.75,pl:[.6,-.2,-.6],pr:[-.6,-.2,-.6]}}{let h=v.st=="ground"?v.press:0,u=v.st=="ground"?(v.land||0)*.3+Math.abs(v.tilt||0)*.13+ot((v.bs||0)-.2)*.12:v.st=="rail"?-.03:0,f=v.arm==1&&v.st=="ground"?(v.low||0)*.07:0;$t.bend(u+Math.max(0,h)*.42+f-Math.max(0,-h)*.03,u+Math.max(0,-h)*.46+(v.st=="ground"&&v.arm==1?(v.low||0)*.05:0),i)}$t.uf.value=ot(e/24,.06,1.2),v.st=="ground"&&v.lk>.05&&($t.kick(-v.lk*5.2,v.lk*1.1),v.lk=0),$t.set(iy({hpitch:0,...s}),ee(v.st=="up"?7:14,i),i);let o=v.rot,l=en,c=.92;if($t.root.quaternion.copy(o),v.st=="ground"&&$t.root.quaternion.multiply(new xe().setFromAxisAngle(St(0,0,1),(v.tilt||0)*(v.stop>.2?.4:1))),v.st=="air"){let h=1-Math.exp(-W.air*5);$t.root.position.copy(l).add(St(0,c*h,0)).sub(St(0,c*h,0).applyQuaternion(o)),fi.t<.25&&$t.root.position.lerp(l,1-fi.t/.25)}else $t.root.position.copy(l);if(v.st=="up"){let h=(u,f)=>{let d=ot((v.ut-u)/(f-u));return d*d*(3-2*d)};$t.blend(h(0,.65),$t.bd?h(0,.65):h(1.35,1.95))}else $t.sn&&($t.sn=null)}var ca=0;function up(i){let t=v.vel.length();if(v.st=="ground"&&v.pos.y<$.height(v.pos.x,v.pos.z)+.06){let n=ba(),s=St(1,0,0).applyQuaternion(v.rot),r=$.piste(v.pos.x,v.pos.z);if(ca+=t*i,ca>.24){ca=0;let l=($t.bd?.09:.055)+Math.min(.1,v.slip*.012)+(1-r)*.07,c=.65+.35*(1-r)+v.slip*.03;for(let[h,u]of $t.bd?[[Ts,0]]:[[Ts,.1],[ga,-.1]]){let f=v.pos.x+s.x*u,d=v.pos.z+s.z*u;h.add(f,Math.max($.height(f,d),v.pos.y-.05)+.022,d,s.x,s.y,s.z,l,c)}}let a=(v.slip*.3+(v.stop||0)*t*.5+Math.abs(v.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7),o=(v.tilt||0)>.08?1:(v.tilt||0)<-.08?-1:0;Yn.sheet(v,n,s,t,a,o,i)}else if(ca<9){for(let n of[Ts,ga])n.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0);ca=10}if(v.st=="rail"&&!/box|log/.test(v.rail.r.type)&&Math.random()<i*50){let n=v.pos;Yn.emit(n.x,n.y+.02,n.z,v.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,v.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=$.N,s=ot((v.pos.x/$.S+.5)*n|0,0,n-1),r=ot((v.pos.z/$.S+.5)*n|0,0,n-1),a=Yn.m.material.uniforms.uLit;a.value=fe(a.value,$.M[(r*n+s)*4+3]/255,ee(6,i))}let e=ya.wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=v.pos.x+v.vel.x+Math.cos(n)*s,a=v.pos.z+v.vel.z+Math.sin(n)*s;Yn.emit(r,$.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}Yn.update(i,e)}function ay(){if(!ya.night)return;Y.state=="menu"&&(wt.yaw=0);let i=Y.state=="drone"?St(0,0,-1).applyQuaternion(Ct.quaternion):St(Math.sin(wt.yaw),0,Math.cos(wt.yaw)),t=Y.state=="drone"?Ct.position:en;ts.position.copy(t).add(St(0,1.5,0)).addScaledVector(i,.3),ts.target.position.copy(t).addScaledVector(i,12).add(St(0,-1.2,0)),ts.target.updateMatrixWorld();let e=($.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);mu.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150*ot(ya.night*1.5):0,r&&n.position.copy(r[1])})}var wt={yaw:0,pos:St(),look:St(),init:1,shake:0,fov:62},en=St(),oy=["Follow","Low and close","Wide","Rider view"];function ly(i,t){let e=v.vel,n=Math.hypot(e.x,e.z),s=e.length();n>(v.st=="crash"?3:1.5)&&!v.pipe&&(wt.yaw+=bn(Math.atan2(e.x,e.z)-wt.yaw)*ee(v.st=="air"?1.4:v.st=="crash"?.8:4,i));let r=Y.cam,a=wt.yaw,o=v.st=="air"?Math.min(1,W.air*1.2):0,[l,c,h]=[[4.1,1.55,.92],[2.9,.65,.85],[8,3.6,1],[0,0,0]][r],u=Ct.aspect<1?1.35:1,f=St(Math.sin(a),0,Math.cos(a)),d=en.clone();if(r==3){$t.root.updateMatrixWorld();let g=$t.head.getWorldPosition(St()),x=$t.root.quaternion;g.add(St(0,.17,.14).applyQuaternion(x)),Ct.position.copy(g),Ct.up.copy(As).applyQuaternion(x),Ct.lookAt(g.clone().add(St(0,-.22,1).applyQuaternion(x))),$t.head.visible=!1}else{let g=d.clone().addScaledVector(f,-(l+o*.8+s*.025)*u);g.y=d.y+(c+o*.2)*u-ot(e.y/Math.max(n,3),-.75,.3)*l*.55;let x=$.height(g.x,g.z)+.45;g.y<x&&(g.y=x),$t.head.visible=!0,Ct.up.set(0,1,0);let p=d.clone().add(St(0,h,0)).addScaledVector(f,1+s*.03);wt.init&&(wt.pos.copy(g),wt.look.copy(p),wt.init=0),wt.pos.x=fe(wt.pos.x,g.x,ee(13,i)),wt.pos.z=fe(wt.pos.z,g.z,ee(13,i)),wt.pos.y=fe(wt.pos.y,g.y,ee(v.st=="air"?5:10,i)),wt.look.lerp(p,ee(18,i));let y=$.height(wt.pos.x,wt.pos.z)+.35;wt.pos.y<y&&(wt.pos.y=y),Ct.position.copy(wt.pos),Ct.lookAt(wt.look),Ct.rotateZ(-(v.tilt||0)*.05)}wt.shake*=Math.exp(-5*i);let m=wt.shake*.12+ot((s-22)/40)*.012;Ct.position.x+=Math.sin(t*47)*m,Ct.position.y+=Math.sin(t*59)*m,wt.fov=fe(wt.fov,(r==3?84:62)+ot(s/32)*20,ee(3,i)),Ct.fov=wt.fov*(Ct.aspect<1?1.12:1),Ct.updateProjectionMatrix()}var Ss={y:0,c:0};function cy(i,t){let e=Y.page=="cust"?1:0;Ss.c=fe(Ss.c,e,ee(5,t)),Ss.y+=-(Ve.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=v.pos,r=Lt.uSun.value,a=v.yaw+ot(bn(Math.atan2(r.x,r.z)-v.yaw),-.95,.95)+Ss.y+(e?0:Math.sin(i*.09)*.22),o=fe(n?3.7:4.6,n?3:3.8,Ss.c),l=fe(.62,1.02,Ss.c);Ct.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let c=$.height(Ct.position.x,Ct.position.z)+.35;Ct.position.y<c&&(Ct.position.y=c),Ct.up.set(0,1,0),Ct.lookAt(s.x,s.y+fe(1.22,1,Ss.c),s.z),Ct.fov=n?46:58,Ct.updateProjectionMatrix(),n?Ct.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):Ct.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),$t.head.visible=!0}var re={i:-1,c:null,t:0,on:!1,L:[]},hy={spin:(i,t,e)=>({rx:i.st=="ground"&&i.pos.z>t-15?e:0,lx:i.st=="ground"&&i.pos.z>t-3?e:0,...i.st=="air"&&W.air>1?{rx:-e*.4}:{},rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&W.air>.35&&W.air<1.3?{lb:1,ly:0}:{}}),flip:(i,t,e)=>({ry:i.st=="ground"&&i.pos.z>t-3?e:0,rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&W.air>.5&&W.air<1.3?{rb:1}:{}}),grab:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&W.air>.22&&W.air<1.45?e>0?{lb:1,lx:-1}:{rb:1,ly:-1}:{}}),cork:(i,t,e)=>{let n=i.st=="ground";return{rx:n&&i.pos.z>t-12?e:0,lx:n&&i.pos.z>t-3?.7*e:0,ly:n&&i.pos.z>t-3?-.8:0,lt:n&&i.pos.z>t-9&&i.pos.z<t-1?1:0}},shifty:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&W.air>.3&&W.air<1.2?{lx:e,rx:-e}:{}}),rail:(i,t,e)=>i.st=="rail"?{lx:W.railT>.12&&W.railT<.42?.85*e:0}:{},none:()=>({})};function uy(){let i=[],t=$.park.sc.filter(l=>l.k=="jump"&&l.h>2),e=$.rails.filter(l=>/rainbow|kink|s|flatdown/.test(l.type)&&l.len>11),n=$.park.sc.filter(l=>l.k=="cliff"),s=[["cork",1],["grab",1],["flip",-1],["spin",-1],["shifty",1],["grab",-1],["spin",1]];t.forEach((l,c)=>i.push({x:l.x,z:l.z-l.R-(l.h>4?52:42),l:l.z,sp:l.h>4?62:l.h>3?53:46,m:s[c%7][0],a:s[c%7][1],e:[l.x+(c%2?1:-1)*(l.w/2+4.5),l.z+l.T*.75],big:1})),e.slice(0,8).forEach((l,c)=>{let h=l.pts[0],u=l.pts[l.pts.length-1];i.push({x:h[0],z:h[2]-25,l:h[2],sp:31,m:"rail",a:c%2?1:-1,e:[h[0]+(c%2?3.4:-3.4),(h[2]+u[2])/2+3]})}),n.forEach((l,c)=>i.push({x:l.x,z:l.z-38,l:l.z,sp:36,m:c%2?"grab":"none",a:1,e:[l.x+5,l.z+13],big:1}));let r=[],a=i.filter(l=>l.big),o=i.filter(l=>!l.big);for(let l=0;l<Math.max(a.length,o.length);l++)a[l*3%a.length]&&r.push(a[l*3%a.length]),o[l]&&r.push(o[l]);return r}function fu(i){re.on=i,i?(re.L=uy(),re.t=99,re.i=-1,fp()):ut("fade").className=""}function fp(){re.i++;let i=re.c=re.L[re.i%re.L.length];if(!i)return;let t={...Jt};Object.assign(Jt,{x:i.x,z:i.z,yaw:0,sp:i.sp,sw:!1}),Tn(),Object.assign(Jt,t),re.t=0,re.cam=re.i%3,re.land=0,re.s=1,wt.init=1,is()}function fy(i,t){let e=re.c;if(!e)return;re.t+=i;let n=Ve,s=v.st=="air"&&W.air>.15,r=v.st=="crash"?.75:s?.55:1;re.s=fe(re.s,r,ee(6,i)),Ve={...bp,...v.st=="ground"?{lx:ot((v.pos.x-e.x)*.1+v.vel.x*.16,-.5,.5)}:v.st=="air"&&W.air>.25&&e.m!="flip"&&e.m!="cork"?{ly:.35}:{},...re.t>.1?hy[e.m](v,e.l,e.a):{},e:{}},Qi+=i*re.s;{let g={land:Wt.land,tough:Wt.tough,mag:Wt.mag};for(Wt.land=1.3,Wt.tough=1.6,Wt.mag=1.6;Qi>=ji;)vu(ji),Qi-=ji;Object.assign(Wt,g)}en.lerpVectors(v.prev,v.pos,Qi/ji),v.pos.distanceTo(v.prev)>3&&en.copy(v.pos),ul(i*re.s,t),up(i*re.s),Ve=n,v.pos.z>e.l+6&&(v.st=="ground"||v.st=="crash")&&(re.land+=i);let a=v.st=="crash"?3.6:1.5,o=re.land>a||re.t>11;ut("fade").className=o||re.t<.18?"on":"",(re.land>a+.32||re.t>11.4)&&fp();let l=en,c=innerWidth>innerHeight,h=c?1:1.3,u;re.cam==0||v.pos.z<e.l-26?(u=St(l.x+(re.i%2?4.2:-4.2)*h,l.y+1,l.z+2.6),wt.pos.lerp(u,wt.init?1:ee(7,i))):re.cam==1?(u=St(e.e[0],$.height(e.e[0],e.e[1])+1.1,e.e[1]),wt.pos.lerp(u,1)):(u=St(l.x+2.2,l.y+2.4,l.z-5.4*h),wt.pos.lerp(u,wt.init?1:ee(5,i))),wt.init=0;let f=$.height(wt.pos.x,wt.pos.z)+.4;wt.pos.y<f&&(wt.pos.y=f),Ct.position.copy(wt.pos),Ct.up.set(0,1,0),wt.look.lerp(l.clone().add(St(0,.95,0)),ee(16,i)),re.t<.05&&wt.look.copy(l),Ct.lookAt(wt.look);let d=Ct.position.distanceTo(l);Ct.fov=ot(2*Math.atan(2.5*h/d)*57.3,17,62),Ct.updateProjectionMatrix(),c?Ct.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):Ct.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),$t.head.visible=!0;let m=v.st=="crash"?"Bail":v.st=="rail"?dl():W.air>.75?yl():"";m&&(ut("dtr").textContent=m)}var Pe=null,ht={t:0,play:!0,sp:1,cam:0,ui:!0,rec:null,tri:St()},pl=["Follow","Side","Front","Tripod","Free camera","Keyframes"],Mr=[.1,.25,.5,1,2];function yu(){if(!Pe||Pe.len<1){ii("Ride first, then replay");return}Ui("hud"),Y.state="replay",document.body.dataset.v="replay",ut("hud").hidden=!0,ut("rep").hidden=!1,Es(0),Object.assign(ht,{t:Math.max(0,Pe.len-8),play:!0,sp:3,cam:0,ui:!0,rec:null});let i=Pe.show(ht.t);ht.tri.fromArray(i.p).add(St(4,1.6,7)),It.p.copy(ht.tri),Cs()}function _u(){ht.rec&&ht.rec.stop(),ut("rep").hidden=!0,Y.state="pause",$t.head.visible=!0,ma(),Ui("pause")}function Cs(){ut("rpl").textContent=ht.play?"Pause":"Play",ut("rsp").textContent=Mr[ht.sp]+"x",ut("rcm").textContent=pl[ht.cam],ut("rky").textContent=Pe.keys.length?`Keyframe (${Pe.keys.length})`:"Keyframe",ut("rtl").max=Pe.len,ut("rkm").innerHTML=Pe.keys.map(i=>`<i style="left:${i.t/Pe.len*100}%"></i>`).join(""),ut("rep").className=ht.ui?"":"off"}var Di={play(){ht.play=!ht.play,ht.t>=Pe.len-.05&&(ht.t=0)},speed(){ht.sp=(ht.sp+1)%Mr.length},cam(i=1){if(ht.cam=(ht.cam+i+pl.length)%pl.length,ht.cam==3&&ht.tri.copy(Ct.position),ht.cam==4){It.p.copy(Ct.position);let t=St(0,0,-1).applyQuaternion(Ct.quaternion);It.yaw=Math.atan2(t.x,t.z),It.pit=Math.asin(ot(t.y,-1,1))}},key(){Pe.addKey(ht.t,Ct),ve.ui(1)},clear(){Pe.keys=[]},hide(){ht.ui=!ht.ui},close:_u,save:dy};function dy(){if(ht.rec)return;let i=ut("c");if(!i.captureStream||!window.MediaRecorder){ut("rst").textContent="This device cannot record video";return}let t=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(r=>MediaRecorder.isTypeSupported(r))||"",e=i.captureStream(60),n=[],s=ht.rec=new MediaRecorder(e,{mimeType:t||void 0,videoBitsPerSecond:14e6});s.ondataavailable=r=>r.data.size&&n.push(r.data),s.onstop=()=>{ht.rec=null,ht.ui=!0,Cs();let r=/mp4/.test(t),a=new Blob(n,{type:r?"video/mp4":"video/webm"}),o=`fall-line-${Date.now()}.${r?"mp4":"webm"}`;if(ke&&ke.saveChunk){let l=new FileReader;l.onload=()=>{let c=l.result.split(",")[1];for(let h=0;h<c.length;h+=7e5)ke.saveChunk(o,c.slice(h,h+7e5),h+7e5>=c.length)},l.readAsDataURL(a)}else{let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}ut("rst").textContent="Saved "+o},ht.end=(ht.t<Pe.len-1,Pe.len),ht.t>Pe.len-1&&(ht.t=0),ht.play=!0,ht.ui=!1,Cs(),s.start(500)}function py(i,t){let e=Ve.e;if(!ht.rec){if(e.start||e.b)return _u();(e.a||e.hold)&&Di.play(),e.x&&Di.key(),e.y&&Di.hide(),e.right&&Di.cam(1),e.left&&Di.cam(-1),e.up&&(ht.sp=Math.min(4,ht.sp+1)),e.down&&(ht.sp=Math.max(0,ht.sp-1));let f=Ve.rt-Ve.lt;Math.abs(f)>.1&&(ht.t+=f*i*6,ht.play=!1),(e.a||e.hold||e.x||e.y||e.nx||e.ny||e.rt||e.lt||e.left||e.right||e.up||e.down)&&Cs()}ht.play&&(ht.t+=i*Mr[ht.sp]),ht.t>=Pe.len&&(ht.rec?ht.rec.stop():ht.t=0),ht.t=ot(ht.t,0,Pe.len);let n=Pe.show(ht.t);en.fromArray(n.p);let s=en,r=St().fromArray(n.v),a=Math.hypot(r.x,r.z),o=a>1?Math.atan2(r.x,r.z):wt.yaw;wt.yaw+=bn(o-wt.yaw)*ee(5,i);let l=St(Math.sin(wt.yaw),0,Math.cos(wt.yaw)),c=St(l.z,0,-l.x),h=s.clone().add(St(0,.95,0));$t.head.visible=!0,Ct.up.set(0,1,0);let u=null;if(ht.cam==0?u=s.clone().addScaledVector(l,-4.6).add(St(0,1.9,0)):ht.cam==1?u=s.clone().addScaledVector(c,4.4).addScaledVector(l,.6).add(St(0,.95,0)):ht.cam==2?u=s.clone().addScaledVector(l,4.4).addScaledVector(c,1.2).add(St(0,.8,0)):ht.cam==3&&(u=ht.tri.clone()),!(ht.cam==5&&Pe.path(ht.t,Ct)))if(ht.cam==4||ht.cam==5){ht.cam==5&&(ut("rst").textContent="Add keyframes with the free camera first");let f=Ve,d=St(Math.sin(It.yaw),0,Math.cos(It.yaw)),m=St(-d.z,0,d.x),g=9*i;It.yaw-=f.rx*1.7*i,It.pit=ot(It.pit+f.ry*1.2*i,-1.45,1.2),It.p.addScaledVector(d,f.ly*g).addScaledVector(m,f.lx*g),It.p.y+=((f.rb||f.kup?1:0)-(f.lb||f.kdn?1:0))*g*.7;let x=$.height(It.p.x,It.p.z)+.3;It.p.y<x&&(It.p.y=x),Ct.position.copy(It.p),Ct.lookAt(It.p.clone().add(St(Math.sin(It.yaw)*Math.cos(It.pit),Math.sin(It.pit),Math.cos(It.yaw)*Math.cos(It.pit)))),Ct.fov=50}else{let f=$.height(u.x,u.z)+.35;u.y<f&&(u.y=f),u.distanceTo(wt.pos)>25&&wt.pos.copy(u),wt.pos.lerp(u,ht.cam==3?1:ee(8,i)),Ct.position.copy(wt.pos),Ct.lookAt(h),Ct.fov=ht.cam==3?ot(2*Math.atan(2.6/Ct.position.distanceTo(s))*57.3,12,60):54}if(Ct.updateProjectionMatrix(),ht.play&&n.st!="air"){let f=r.length(),d=(n.sl*.3+(n.st=="crash"?1:.1))*Math.min(1,f/7)*i*40*Mr[ht.sp];for(let m=0;m<Math.min(12,d+(Math.random()<d%1?1:0));m++)Yn.emit(s.x+Math.random()*.6-.3,s.y+(n.st=="crash"?-.1:.04),s.z+Math.random()*.6-.3,r.x*.5+Math.random()*2-1,.6+Math.random()*2,r.z*.5+Math.random()*2-1,.4+Math.random()*.7,Math.random()<.5?.03:.2+Math.random()*.25)}Yn.update(ht.play?i*Mr[ht.sp]:0,0),(document.activeElement!=ut("rtl")||ht.play)&&(ut("rtl").value=ht.t),ut("rtm").textContent=`${ht.t.toFixed(1)} / ${Pe.len.toFixed(1)} s`,ut("rnm").textContent=n.tr||"",(ht.lk=(ht.lk||0)-i)<0&&(ht.lk=.1,ns.send({t:"rep",tm:ht.t,len:Pe.len,play:ht.play,sp:Mr[ht.sp]+"x",cam:pl[ht.cam],keys:Pe.keys.length,tr:n.tr||"",msg:ut("rst").textContent}))}var It={p:St(),yaw:0,pit:-.35,obj:0},wr=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],es=new an;{let i=new le(new Io(.55,.8,40).rotateX(-Math.PI/2),new Hn({color:16734751,transparent:!0,opacity:.9,side:Ae,depthTest:!1})),t=new le(new Ro(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new Hn({color:16734751,depthTest:!1}));es.add(i,t),es.visible=!1,He.add(es)}function Tr(i){i?(Y.state="drone",It.p.copy(v.pos).add(St(-Math.sin(wt.yaw)*7,5,-Math.cos(wt.yaw)*7)),It.yaw=wt.yaw,It.pit=-.35,es.visible=!0,ut("drone").hidden=!1,dp()):(Y.state="play",es.visible=!1,ut("drone").hidden=!0,wt.init=1)}var dp=()=>{ut("dobj").textContent=wr[It.obj][0]};function pp(i,t){let e=St(Math.sin(It.yaw),0,Math.cos(It.yaw)),n=St(-e.z,0,e.x),s=(10+Math.max(0,It.p.y-$.height(It.p.x,It.p.z))*.8)*i;It.yaw-=t.rx*1.9*i,It.pit=ot(It.pit+t.ry*1.3*i,-1.45,.7),It.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),It.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=$.hd-45;It.p.x=ot(It.p.x,-r,r),It.p.z=ot(It.p.z,-r,r);let a=$.height(It.p.x,It.p.z)+1;It.p.y<a&&(It.p.y=a),Ct.position.copy(It.p),Ct.up.set(0,1,0);let o=St(Math.sin(It.yaw)*Math.cos(It.pit),Math.sin(It.pit),Math.cos(It.yaw)*Math.cos(It.pit));Ct.lookAt(It.p.clone().add(o)),Ct.fov=62,Ct.updateProjectionMatrix();let l=It.p.clone();for(let h=0;h<160&&(l.addScaledVector(o,.6),!(l.y<$.height(l.x,l.z)));h++);It.t=l,es.position.set(l.x,$.height(l.x,l.z)+.06,l.z),es.rotation.y=It.yaw;let c=t.e;(c.a||c.x)&&ml(l.x,l.z,It.yaw,c.a),c.y&&(It.obj=(It.obj+1)%wr.length,dp()),(c.rt||c.hold)&&my(),(c.lt||c.b)&&du(),(c.up||c.start)&&Tr(!1)}function ml(i,t,e,n){Object.assign(Jt,{x:i,z:t,yaw:e,n:"Session marker"}),ii(n?"Spawn set":"Session marker set"),ve.ping(1),n&&(Tr(!1),Tn(),is())}function mp(i,t,e,n){$.placed.push({...i,x:+t.toFixed(2),z:+e.toFixed(2),a:+n.toFixed(3)}),we.set("ob."+Y.place,$.placed),$.addObj($.placed[$.placed.length-1]),$.buildFeatures(),ve.ping(2),xp()}function my(){let i=It.t;i&&mp(wr[It.obj][1],i.x,i.z,It.yaw)}function du(){if($.placed.length){$.placed.pop(),we.set("ob."+Y.place,$.placed),$.features=[],$.rails=[],$.placeFeatures();for(let i of $.placed)$.addObj(i);$.buildFeatures(),ve.hit(.3,300),xp()}}var ns=new nl("game",i=>{if(i.t=="hello"&&(Mu(),gl()),i.t!="cmd")return;ve.init();let t=i.a,e=()=>{Y.state=="drone"&&Tr(!1),(Y.state=="pause"||Y.state=="tweak"&&!Y.tm)&&kn(),Y.state=="replay"&&(_u(),kn()),Y.state=="menu"&&$.H&&Eu()};if(t=="reset"){let n=Y.state;e(),n!="menu"&&Y.state=="play"&&Tn()}if(t=="mark"&&Y.state=="play"&&ml(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),t=="cam"&&Cu(),t=="sky"&&$.H&&(Ma(i.k),Y.state=="menu"&&bu()),t=="pause"&&kn(),t=="spot"&&$.H&&(Ml(i.i),e(),Tn(),is(),ii(Jt.n)),t=="tp"&&$.H){let n=$.grad(i.x,i.z,8);e(),ml(ot(i.x,-960,960),ot(i.z,-960,960),Math.atan2(-n[0],-n[1]),1)}t=="park"&&Nn[i.k]&&i.k!=Y.place&&Y.state!="load"&&bl(i.k),t=="put"&&$.H&&wr[i.o]&&mp(wr[i.o][1],ot(i.x,-960,960),ot(i.z,-960,960),i.r),t=="undo"&&$.H&&du(),t=="clear"&&$.H&&($.placed.length=1,$.placed[0]?du():$.placed.length=0),t=="speed"&&(Jt.sp=ot(Jt.sp+i.d,0,110)),t=="stance"&&(Jt.sw=!Jt.sw),t=="preset"&&(Sn=i.k,fl(0)),t=="tw"&&zn[i.k]&&(Wt[i.k]=ot(+i.v,zn[i.k][2],zn[i.k][3]),we.set("tw5",Wt),we.set("mine5",{...Wt}),Sn="My setup",we.set("pn5",Sn),Y.state=="tweak"&&_a()),t=="rep"&&(i.k=="open"?(Y.state=="play"&&kn(),Y.state=="pause"&&yu()):Y.state=="replay"&&(i.k=="seek"?(ht.t=ot(+i.v,0,Pe.len),ht.play=!1):Di[i.k]&&Di[i.k](),Y.state=="replay"&&Cs())),gl()});function gl(){ns.send({t:"v",v:Y.state,park:Y.place,parks:Object.entries(Nn).map(([i,t])=>[i,t.n]),spots:($.spots||[]).map(i=>i.n),sky:Y.sky,skies:[["cycle","Full day"],...Object.entries(wn).map(([i,t])=>[i,t.n])],pn:Sn,pre:Object.keys(lu),tw:Object.keys(zn).filter(i=>i!="stab").map(i=>[i,zn[i][0],zn[i][2],zn[i][3],zn[i][4],Wt[i]]),obj:wr.map(i=>i[0]),sp:Jt.sp,sw:Jt.sw,bd:!!$t?.bd,np:($.placed||[]).length})}function Mu(){if(!$.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*$.S*.995,a=(n/(i-1)-.5)*$.S*.995;t[n*i+s]=Math.round($.base(r,a)*4)/4,e[n*i+s]=+$.samp($.mf,r,a).toFixed(1)}ns.send({t:"map",n:i,h:t,f:e,S:$.S,place:Nn[Y.place].n,runs:[],lifts:$.lifts.map(n=>n.p),route:null,lake:$.lake,hw:$.hw,L:$.L,...gp()})}function gp(){return{kick:$.features.filter(i=>i.L>5).map(i=>[i.x,i.z,i.s,i.c,i.L,i.w]),rails:$.rails.map(i=>i.pts.filter((t,e,n)=>e%3==0||e==n.length-1).map(t=>[+t[0].toFixed(1),+t[2].toFixed(1)]))}}var xp=()=>{ns.send({t:"obj",...gp()}),gl()};function Ui(i){for(let t of["menu","hud","pause","tweak","load"])ut(t).hidden=t!=i;i!="hud"&&(ut("drone").hidden=!0,es.visible=!1),ut("rep").hidden=!0,document.body.dataset.v=i,setTimeout(gl,0),setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):vp()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var vp=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function gy(i){let t=vp();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){wu(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,u=c.y+c.height/2-r,f=h*i.nx+u*(i.nx?0:i.ny),d=Math.abs(i.nx?u:h);if(f<=4)continue;let m=f+d*2.4;m<o&&(o=m,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&Fn.kind=="pad"&&e.click()}var ol=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function _l(i){let t=Y.page;Y.page=i,i=="cust"?(fu(!1),Tu(),en.copy(v.pos),is()):(!re.on||t=="cust")&&fu(!0);for(let n of document.querySelectorAll("#menu [data-pg]"))n.hidden=n.dataset.pg!=i;ut("go").hidden=i!="park",document.querySelector(".foot").hidden=i!="main",ut("dem").hidden=i=="cust",document.body.dataset.pg=i;let e=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>(document.querySelector(`#menu [data-pg="${i}"] [aria-pressed=true]`)||e)?.focus({preventScroll:!0}),30)}function bu(){ut("mpark").textContent=Nn[Y.place].n,ut("dpk").textContent=Nn[Y.place].n,ut("places").innerHTML=Object.entries(Nn).map(([i,t])=>ol("p",i,i==Y.place,`<img src="img/${i}.jpg" alt=""><b>${t.n}</b><span>${t.d}</span>`)).join(""),ut("spots").innerHTML=($.spots||[]).map((i,t)=>ol("r",t,t==Y.spot,i.n)).join(""),ut("skies").innerHTML=[["cycle",{n:"Full day"}],...Object.entries(wn)].map(([i,t])=>ol("s",i,i==Y.sky,t.n)).join(""),ut("quals").innerHTML=Object.keys(su).map(i=>ol("q",i,i==Y.q,i[0].toUpperCase()+i.slice(1))).join(""),Su()}var eu=i=>"#"+Qo[i].toString(16).padStart(6,"0"),xy=[["gear","Ride"],["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Graphic"]];function Su(){ut("fits").innerHTML=jo.map((i,t)=>`<button data-f="${t}"><u style="background:${eu(i.tc)}"></u><u style="background:${eu(i.pc)}"></u>${i.n}</button>`).join(""),ut("cust").innerHTML=xy.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${oa[i]?oa[i][Y.look[i]]:`<em style="background:${eu(Y.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function wu(i,t){let e=oa[i]?oa[i].length:Qo.length;Y.look[i]=(Y.look[i]+t+e)%e,we.set("look",Y.look),$t.setFit(Y.look),Su(),document.querySelector(`[data-c=${i}]`)?.focus()}var pa="General";function _a(){ut("pn").textContent=Sn,ut("tws").innerHTML=Kd.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==pa}">${i}</button>`+(i==pa?t.map(e=>{let[n,,s,r,a]=zn[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${Wt[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of Kd)i==pa&&t.forEach(yp)}var yp=i=>{ut("o_"+i).textContent=i=="stab"?Wt[i]?"On":"Off":(+Wt[i]).toFixed(i=="grav"?1:2)};function fl(i){let t=we.get("mine5",null),e=[...Object.keys(lu),...t?["My setup"]:[]];Sn=e[(Math.max(0,e.indexOf(Sn))+i+e.length)%e.length];for(let n in zn)Wt[n]=zn[n][1];Object.assign(Wt,Sn=="My setup"?t:lu[Sn]),we.set("tw5",Wt),we.set("pn5",Sn),_a()}document.addEventListener("input",i=>{if(i.target.id=="rtl"){ht.t=+i.target.value,ht.play=!1,Cs();return}let t=i.target.dataset?.t;t&&(Wt[t]=+i.target.value,yp(t),we.set("tw5",Wt),Sn!="My setup"&&(Sn="My setup",ut("pn").textContent=Sn),we.set("mine5",{...Wt}))});function Ml(i){Y.spot=i;let t=$.spots[i];Object.assign(Jt,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}var tp=1;async function bl(i){re.on=!1,ut("load").style.backgroundImage=`linear-gradient(#0b142499,#0b1424e6),url(img/${i}.jpg)`,Y.state="load",Y.place=i,we.set("park",i),Ui("load"),ut("ln").textContent=Nn[i].n;let t=e=>{ut("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),$.placed=we.get("ob."+i,[]);try{await $.load(i,structuredClone(Nn[i]),t)}catch(e){ut("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}Yv(),t(.8),await new Promise(e=>setTimeout(e,20)),i=="nightshift"?Re.h=21.5:Re.h>19.5&&(Re.h=8.5),Ma(pi.get("sky")||Nn[i].time),Ml(0),Au(tp?"main":"park"),tp=0,Mu()}function Tu(){Tn(),v.vel.set(0,0,0);let i=$.grad(v.pos.x,v.pos.z,4);v.yaw=Math.atan2(-i[0],-i[1])+1.45,v.rot.copy(ws(St(-i[0]*.12,1,-i[1]*.12).normalize(),v.yaw))}function Au(i="main"){Y.state="menu",re.on=!1,Y.page="",Ue.on=!1,Tu(),en.copy(v.pos),is(),bu(),Ui("menu"),_l(i)}function Eu(){re.on=!1,Pe.clear(),ut("fade").className="",Es(0),Tn(),is(),Y.state="play",W.time=0,W.maxv=0,Ui("hud"),ii(Nn[Y.place].n,Jt.n),ve.music(!0),Mu()}function kn(){Y.state=="play"||Y.state=="drone"?(Y.state="pause",ma(),Ui("pause")):Y.state=="tweak"&&Y.tm?(Y.tm=0,Au()):/pause|tweak/.test(Y.state)&&(Y.state="play",Ui("hud"),wt.init=1)}function ma(){ut("pspd").textContent=Jt.sp+" km/h",ut("pstn").textContent=Jt.sw?"Switch":"Regular"}function _p(){if(Y.state=="tweak")return kn();/play|pause/.test(Y.state)&&(Y.state="tweak",_a(),Ui("tweak"))}function Cu(){Y.cam=(Y.cam+1)%4,we.set("cam",Y.cam),wt.init=1,ii(oy[Y.cam])}function vy(){let i=["cycle",...Object.keys(wn)];Ma(i[(i.indexOf(Y.sky)+1)%i.length]),ii(Y.sky=="cycle"?"Full day":wn[Y.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;ve.init();let e=t.dataset,n=s=>{bu(),document.querySelector(s)?.focus()};if(e.p&&e.p!=Y.place)bl(e.p);else if(e.r!=null)Ml(+e.r),n(`[data-r="${e.r}"]`);else if(e.s)Ma(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign(Y.look,jo[+e.f],{gear:Y.look.gear}),we.set("look",Y.look),$t.setFit(Y.look),Su(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)wu(e.c,+(i.target.dataset.step||1));else if(e.o)pa=pa==e.o?"":e.o,_a(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)_l(e.go);else if(e.q)we.set("q",e.q),location.reload();else if(e.w)Di[e.w](),Y.state=="replay"&&Cs();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};pp(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:Eu,resume:kn,pause:kn,tweak:_p,menu(){Au()},reset(){Tn(),kn()},cam:Cu,sky:vy,drone(){Y.state=="pause"&&kn(),Y.state=="play"&&Tr(!0)},slow(){Jt.sp=ot(Jt.sp-4,0,110),ma()},fast(){Jt.sp=ot(Jt.sp+4,0,110),ma()},stance(){Jt.sw=!Jt.sw,ma()},replay:yu,mark(){ml(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),Y.state=="pause"&&kn()},twreset(){Sn="Realistic",fl(0)},pprev(){fl(-1)},pnext(){fl(1)},tweakm(){re.on=!1,ut("fade").className="",Tn(),v.vel.set(0,0,0),Tu(),en.copy(v.pos),is(),Y.state="tweak",Y.tm=1,_a(),Ui("tweak")},ride(){let s=$.nearLift(v.pos)},ov(){Y.ov=!Y.ov,we.set("ov2",Y.ov)},mus(){Y.mus=ve.mus=!Y.mus,we.set("mus",Y.mus),Y.mus||ve.music(!1),t.textContent=Y.mus?"Music on":"Music off"},snd(){Y.snd=ve.on=!ve.on,we.set("snd",Y.snd),t.textContent=Y.snd?"Sound on":"Sound off"},deck(){ke&&ke.toggleDeck?ke.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){ut("help").hidden=!ut("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});ut("lift").addEventListener("pointerdown",()=>{Fn.kind="touch",Fn.t.x=1});var ep=null;document.addEventListener("focusin",i=>{i.target!=ep&&/BUTTON|INPUT/.test(i.target.tagName)&&(ep=i.target,ve.ui(0))});document.addEventListener("click",i=>{i.target.closest("button:not([data-k])")&&ve.ui(1)});ke&&setTimeout(()=>ve.init(),300);document.addEventListener("visibilitychange",()=>{document.hidden&&Y.state=="play"&&kn()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||ke)&&(ut("inst").hidden=!0);(!document.documentElement.requestFullscreen||ke)&&(ut("fullb").hidden=!0);ut("sndb").textContent=Y.snd?"Sound on":"Sound off";ut("musb").textContent=Y.mus?"Music on":"Music off";var pu=0,ll=1,nu=0,ha=null,np=0,Qi=0,yr=16,ip=0,cl=0,ua=0,ji=1/120;function Mp(i){let t=i/1e3,e=Math.min(.05,t-np||.016);if(np=t,Sp(e,t),ni.render(e),Y.state=="play"&&!window.__lock&&(yr=fe(yr,e*1e3,.05),++ip>90)){ip=0;let n=ui,s=Ki?.enabled;yr>20.5?ui>.86?ui-=.07:Ki&&Ki.enabled?Ki.enabled=!1:xa.enabled&&yr>24?xa.enabled=Ye.bloom=!1:ui>.7&&(ui-=.06):yr<13.5&&ui<1&&(ui=Math.min(1,ui+.05)),n!=ui&&vl(),s&&!Ki.enabled&&(yr=16)}requestAnimationFrame(Mp)}var bp={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function Sp(i,t){Lt.uTime.value=t,Xv(i),Ve=Fn.read(),window.__inp&&(Ve={...Ve,...bp,...window.__inp,e:{...Ve.e,...window.__inp.e}});let e=Ve.e;if(e.f1&&(Y.ov=!Y.ov,we.set("ov2",Y.ov)),e.f4&&_p(),Y.state=="play"){e.start?kn():e.up&&Tr(!0),e.r3&&Cu(),(nu=(nu||0)-i)<0&&(nu=.25,ha=v.st=="ground"&&v.vel.length()<9?$.nearLift(v.pos):null,ut("lift").hidden=!ha,ut("lift").textContent=Fn.kind=="key"?"Press 2 to ride the lift":Fn.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),Fn.t.x&&(e.x=1,Fn.t.x=0),e.x&&ha&&v.st=="ground"&&(v.st="lift",v.lift=ha,v.lt=0,ut("lift").hidden=!0,ha=null,W.butT=0,ii(v.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(Jt.sp=ot(Jt.sp+(e.right?2:-2),0,110),pu=3),e.down&&(Jt.sw=!Jt.sw,pu=3,ii(Jt.sw?"Switch":"Regular")),Ve.resp?(ua+=i,ua>.28&&ua<9&&(ua=9,Tn(),$.update(Ct.position,20))):ua=0;{let r=v.st=="crash"&&v.slo>0&&v.slo<1.5?.34:1;v.slo&&(v.slo+=i),ll=fe(ll,r,ee(r<1?30:4,i))}for(Qi+=i*Wt.slow*ll;Qi>=ji&&Y.state=="play";)vu(ji),Ve.e={...Ve.e,hold:0,lt:0,rt:0,a:0},Qi-=ji;en.lerpVectors(v.prev,v.pos,Qi/ji),v.pos.distanceTo(v.prev)>3&&en.copy(v.pos);let n=v.vel.length(),s=i*Wt.slow*ll;W.time+=i,W.maxv=Math.max(W.maxv,n),v.st=="air"&&W.air>.4?(_r=0,di(yl())):v.st=="rail"?(_r=0,di(dl())):_r>0&&(_r-=i)<=0&&di(""),ul(s,t),up(s),ly(i,t),Pe.rec(s,{p:en.toArray(),v:v.vel.toArray(),st:v.st,sl:v.slip+(v.stop||0)*8,tr:ut("trick").className?ut("trick").textContent:""}),ve.upd(n,v.st=="ground",v.slip*.12+(v.stop||0)*.8,v.st=="rail"),ve.flow=.35+ot(n/30)*.5,(cl-=i)<0&&(cl=.05,rp(n))}else Y.state=="replay"?py(i,t):Y.state=="drone"?(pp(i,Ve),ve.upd(0,0,0,0),ul(i,t),(cl-=i)<0&&(cl=.1,rp(0))):(Y.state!="load"&&Y.state!="boot"&&(/pause|tweak/.test(Y.state)&&(e.start||e.b)?kn():Y.state=="menu"&&e.b&&Y.page!="main"?_l("main"):gy(e)),ve.upd(0,0,0,0),Y.state=="menu"&&(re.on?fy(i,t):(v.wy=0,ul(i,t),cy(t,i),Yn.update(i)),ve.c&&!ve.play&&Y.mus&&ve.music(!0),ve.flow=.12));if(Y.state!="menu"&&Ct.view&&Ct.clearViewOffset(),$.H){ay();let n=Y.state=="menu"?en:Y.state=="drone"?It.t||v.pos:en;$.update(Ct.position),Lt.uNear.value=Ye.nr,Lt.uRid.value.copy(n);let s=Lt.uSun.value,r=fa*2/Ye.sh,a=Y.state=="drone"?It.yaw:Y.state=="menu"&&re.on?0:wt.yaw,o=n.clone().addScaledVector(St(Math.sin(a),0,Math.cos(a)),Y.state=="drone"?0:14);An.target.position.set(Math.round(o.x/r/4)*r*4,Math.round(o.y/r/4)*r*4,Math.round(o.z/r/4)*r*4),An.position.copy(An.target.position).addScaledVector(s,200);let l=n.clone().addScaledVector(St(Math.sin(a),0,Math.cos(a)),95);au.distanceTo(l)>16&&(au.copy(l),Bn.target.position.copy(l),Bn.position.copy(l).addScaledVector(s,550),Bn.shadow.needsUpdate=!0)}Sr.material.uniforms.uC.value.copy(Ct.position),Ct.updateMatrixWorld(),va.uniforms.uT.value=t%10,cu>0&&(cu-=i)<=0&&(ut("note").className="")}var iu=0,sp=!1;function hl(){let i=performance.now();if(i-iu>1500||!iu){iu=i;try{sp=!!(ke&&ke.hasPad&&ke.hasPad())||[...navigator.getGamepads?.()||[]].some(t=>t&&t.connected)}catch{}}return sp}function rp(i){ut("sp").className=W.time<5||Y.state=="drone"||(pu-=.05)>0?"":"dim",ut("kmh").textContent=Math.round(i*3.6),ut("sn").textContent=Jt.n,ut("sst").textContent=Jt.sw?"Switch":"Regular",ut("ssp").textContent=Jt.sp+" km/h";let t=Ve,e=ut("ov");e.hidden=!Y.ov,Y.ov&&(ut("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,ut("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,ut("olt").className=t.lt>.1||t.tl||t.hold?"on":"",ut("ort").className=t.rt>.1||t.tr||t.hold?"on":"",ut("olg").className=t.lb?"on":"",ut("org").className=t.rb?"on":""),ut("touch").hidden=!(Fn.kind=="touch"&&!hl()||ru&&Fn.kind=="key"&&!hl()),ut("dbt").hidden=(Fn.kind!="touch"||hl())&&!(ru&&Fn.kind=="key"&&!hl()),ns.send({t:"s",x:v.pos.x,z:v.pos.z,y:Math.atan2(v.vel.x,v.vel.z),al:v.pos.y,sp:i*3.6,st:v.st,tm:W.time,mx:W.maxv*3.6,mk:[Jt.x,Jt.z],sw:Jt.sw,ss:Jt.sp,ti:+(v.tilt||0).toFixed(2),bf:+(v.bf||0).toFixed(2),bx:+(v.bx||0).toFixed(2),n:+((v.st=="air"?0:v.N||0)/9.8).toFixed(1),im:+(v.imb||0).toFixed(2),air:v.st=="air"?+W.air.toFixed(1):0,ht:v.st=="air"?+(v.pos.y-$.height(v.pos.x,v.pos.z)).toFixed(1):0,rot:v.st=="air"?Math.round(Math.abs(W.nf&&Math.abs(W.spin)>1.4?W.tot:W.spin)*57.3):0,lo:+(v.low||0).toFixed(2),gr:Math.round(Math.atan(Math.hypot(...$.grad(v.pos.x,v.pos.z,6)))*57.3)})}window.__g={ttl:()=>fi,RS:ht,get rp(){return Pe},replayOpen:yu,repDo:Di,DC:Re,mixSky:gu,DM:re,demo:fu,hat:Es,rag:Ue,crash:Ji,getUp:lp,look:wu,page:_l,TW:zn,P:v,G:W,S:Y,Q:Ye,K:Wt,SP:Jt,DR:It,world:$,cam:Ct,cs:wt,step:vu,tick:Sp,comp:ni,start:Eu,spawn:Tn,setSpot:Ml,applySky:Ma,R:mi,loadPlace:bl,resize:vl,snd:ve,scene:He,warm:is,drone:Tr,airName:yl};"serviceWorker"in navigator&&location.protocol=="https:"&&!ke&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([Ud(),Wd(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>($t=new aa(Y.look),Pe=new sl($t),He.add($t.root),window.__g.sk=$t,bl(pi.get("place")&&Nn[pi.get("place")]?pi.get("place"):Y.place))).then(()=>requestAnimationFrame(Mp));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
