(()=>{var Qp=0,ef=1,t0=2;var Md=1,Yh=2,Pi=3,ji=0,dn=1,Oe=2,ui=0,ir=1,Mo=2,nf=3,sf=4,Zh=5,ws=100,e0=101,n0=102,i0=103,s0=104,$h=200,Jh=201,r0=202,a0=203,jr=204,Qr=205,o0=206,l0=207,c0=208,h0=209,u0=210,f0=211,d0=212,p0=213,m0=214,Sc=0,wc=1,Tc=2,or=3,Ac=4,Ec=5,Cc=6,Rc=7,bd=0,g0=1,x0=2,fi=0,v0=1,y0=2,_0=3,M0=4,b0=5,S0=6,w0=7,rf="attached",T0="detached",Sd=300,lr=301,cr=302,Pc=303,Ic=304,Qo=306,Qi=1e3,Li=1001,Lc=1002,Dn=1003,A0=1004;var Oa=1005;var qn=1006,Bl=1007;var Di=1008;var Fi=1009,wd=1010,Td=1011,ta=1012,Kh=1013,ki=1014,ni=1015,vn=1016,jh=1017,Qh=1018,hr=1020,Ad=35902,Ed=1021,Cd=1022,Sn=1023,Rd=1024,Pd=1025,sr=1026,ur=1027,tu=1028,eu=1029,Id=1030,nu=1031;var iu=1033,go=33776,xo=33777,vo=33778,yo=33779,Dc=35840,Uc=35841,Nc=35842,zc=35843,Fc=36196,kc=37492,Bc=37496,Oc=37808,Vc=37809,Hc=37810,Gc=37811,Wc=37812,qc=37813,Xc=37814,Yc=37815,Zc=37816,$c=37817,Jc=37818,Kc=37819,jc=37820,Qc=37821,_o=36492,th=36494,eh=36495,Ld=36283,nh=36284,ih=36285,sh=36286;var bo=2300,rh=2301,Ol=2302,af=2400,of=2401,lf=2402;var E0=3200,tl=3201;var Dd=0,C0=1,Wn="",Ze="srgb",rs="srgb-linear",el="linear",Ae="srgb";var Vs=7680;var cf=519,R0=512,P0=513,I0=514,Ud=515,L0=516,D0=517,U0=518,N0=519,ah=35044,ga=35048;var ea="300 es",Ui=2e3,So=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,wo=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function z0(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],y=s[1],M=s[4],_=s[7],T=s[2],w=s[5],E=s[8];return r[0]=a*g+o*y+l*T,r[3]=a*x+o*M+l*w,r[6]=a*m+o*_+l*E,r[1]=h*g+c*y+u*T,r[4]=h*x+c*M+u*w,r[7]=h*m+c*_+u*E,r[2]=f*g+d*y+p*T,r[5]=f*x+d*M+p*w,r[8]=f*m+d*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*h-c*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(c*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-h*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new ne;function Nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function F0(){let i=na("canvas");return i.style.display="block",i}var hf={};function Yr(i){i in hf||(hf[i]=!0,console.warn(i))}function k0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function B0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function O0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?el:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uf=[.64,.33,.3,.6,.15,.06],ff=[.2126,.7152,.0722],df=[.3127,.329],pf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[rs]:{primaries:uf,whitePoint:df,transfer:el,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:ff,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:uf,whitePoint:df,transfer:Ae,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:ff,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var Hs,oh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hs===void 0&&(Hs=na("canvas")),Hs.width=t.width,Hs.height=t.height;let n=Hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,To=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H0=0,xn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=qn,a=Di,o=Sn,l=Fi,h=i.DEFAULT_ANISOTROPY,c=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ni(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Sd;xn.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,_=(d+1)/2,T=(m+1)/2,w=(c+f)/4,E=(u+g)/4,R=(p+x)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-g)/y,this.z=(f-c)/y,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new To(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ao=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==f||h!==d||c!==p){let x=1-o,m=l*f+h*d+c*p+u*g,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let T=Math.sqrt(M),w=Math.atan2(T,m*y);x=Math.sin(x*w)/T,o=Math.sin(o*w)/T}let _=o*y;if(l=l*x+f*_,h=h*x+d*_,c=c*x+p*_,u=u*x+g*_,x===1-o){let T=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=T,h*=T,c*=T,u*=T}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+c*u+l*d-h*f,t[e+1]=l*p+c*f+h*u-o*d,t[e+2]=h*p+c*d+o*f-l*u,t[e+3]=c*p-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"YXZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"ZXY":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"ZYX":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"YZX":this._x=f*c*u+h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u-f*d*p;break;case"XZY":this._x=f*c*u-h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new L,gf=new ve,di=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),Ha.subVectors(this.max,Br),Gs.subVectors(t.a,Br),Ws.subVectors(t.b,Br),qs.subVectors(t.c,Br),Xi.subVectors(Ws,Gs),Yi.subVectors(qs,Ws),xs.subVectors(Gs,qs);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-xs.z,xs.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,xs.z,0,-xs.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-xs.y,xs.x,0];return!Xl(e,Gs,Ws,qs,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,Gs,Ws,qs,Ha))?!1:(Ga.crossVectors(Xi,Yi),e=[Ga.x,Ga.y,Ga.z],Xl(e,Gs,Ws,qs,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Va=new di,Gs=new L,Ws=new L,qs=new L,Xi=new L,Yi=new L,xs=new L,Br=new L,Ha=new L,Ga=new L,vs=new L;function Xl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),h=e.dot(vs),c=n.dot(vs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var G0=new di,Or=new L,Yl=new L,wn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):G0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Yl)),this.expandByPoint(Or.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new L,Zl=new L,Wa=new L,Zi=new L,$l=new L,qa=new L,Jl=new L,fr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zl.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Zi.dot(this.direction),l=-Zi.dot(Wa),h=Zi.lengthSq(),c=Math.abs(1-a*a),u,f,d,p;if(c>0)if(u=a*l-o,f=a*o-l,p=r*c,u>=0)if(f>=-p)if(f<=p){let g=1/c;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zl).addScaledVector(Wa,f),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){$l.subVectors(e,t),qa.subVectors(n,t),Jl.crossVectors($l,qa);let a=this.direction.dot(Jl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);let l=o*this.direction.dot(qa.crossVectors(Zi,qa));if(l<0)return null;let h=o*this.direction.dot($l.cross(Zi));if(h<0||l+h>a)return null;let c=-o*Zi.dot(Jl);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(t,e,n,s,r,a,o,l,h,c,u,f,d,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,f,d,p,g,x)}set(t,e,n,s,r,a,o,l,h,c,u,f,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,d=a*u,p=o*c,g=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+p*h,e[5]=f-g*h,e[9]=-o*l,e[2]=g-f*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,p=h*c,g=h*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,p=h*c,g=h*u;e[0]=f-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*c,e[9]=g-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,d=a*u,p=o*c,g=o*u;e[0]=l*c,e[4]=p*h-d,e[8]=f*h+g,e[1]=l*u,e[5]=g*h+f,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,p=o*l,g=o*h;e[0]=l*c,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*h,p=o*l,g=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+g,e[5]=a*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*c,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,q0)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),$i.crossVectors(n,In),$i.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),$i.crossVectors(n,In)),$i.normalize(),Xa.crossVectors(In,$i),s[0]=$i.x,s[4]=Xa.x,s[8]=In.x,s[1]=$i.y,s[5]=Xa.y,s[9]=In.y,s[2]=$i.z,s[6]=Xa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],y=n[3],M=n[7],_=n[11],T=n[15],w=s[0],E=s[4],R=s[8],b=s[12],S=s[1],P=s[5],N=s[9],D=s[13],V=s[2],$=s[6],U=s[10],K=s[14],O=s[3],nt=s[7],et=s[11],at=s[15];return r[0]=a*w+o*S+l*V+h*O,r[4]=a*E+o*P+l*$+h*nt,r[8]=a*R+o*N+l*U+h*et,r[12]=a*b+o*D+l*K+h*at,r[1]=c*w+u*S+f*V+d*O,r[5]=c*E+u*P+f*$+d*nt,r[9]=c*R+u*N+f*U+d*et,r[13]=c*b+u*D+f*K+d*at,r[2]=p*w+g*S+x*V+m*O,r[6]=p*E+g*P+x*$+m*nt,r[10]=p*R+g*N+x*U+m*et,r[14]=p*b+g*D+x*K+m*at,r[3]=y*w+M*S+_*V+T*O,r[7]=y*E+M*P+_*$+T*nt,r[11]=y*R+M*N+_*U+T*et,r[15]=y*b+M*D+_*K+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*u-s*h*u-r*o*f+n*h*f+s*o*d-n*l*d)+g*(+e*l*d-e*h*f+r*a*f-s*a*d+s*h*c-r*l*c)+x*(+e*h*u-e*o*d-r*a*u+n*a*d+r*o*c-n*h*c)+m*(-s*o*c-e*l*u+e*o*f+s*a*u-n*a*f+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],y=u*x*h-g*f*h+g*l*d-o*x*d-u*l*m+o*f*m,M=p*f*h-c*x*h-p*l*d+a*x*d+c*l*m-a*f*m,_=c*g*h-p*u*h+p*o*d-a*g*d-c*o*m+a*u*m,T=p*u*l-c*g*l-p*o*f+a*g*f+c*o*x-a*u*x,w=e*y+n*M+s*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*m-n*f*m)*E,t[2]=(o*x*r-g*l*r+g*s*h-n*x*h-o*s*m+n*l*m)*E,t[3]=(u*l*r-o*f*r-u*s*h+n*f*h+o*s*d-n*l*d)*E,t[4]=M*E,t[5]=(c*x*r-p*f*r+p*s*d-e*x*d-c*s*m+e*f*m)*E,t[6]=(p*l*r-a*x*r-p*s*h+e*x*h+a*s*m-e*l*m)*E,t[7]=(a*f*r-c*l*r+c*s*h-e*f*h-a*s*d+e*l*d)*E,t[8]=_*E,t[9]=(p*u*r-c*g*r-p*n*d+e*g*d+c*n*m-e*u*m)*E,t[10]=(a*g*r-p*o*r+p*n*h-e*g*h-a*n*m+e*o*m)*E,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*d-e*o*d)*E,t[12]=T*E,t[13]=(c*g*s-p*u*s+p*n*f-e*g*f-c*n*x+e*u*x)*E,t[14]=(p*o*s-a*g*s-p*n*l+e*g*l+a*n*x-e*o*x)*E,t[15]=(a*u*s-c*o*s+c*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,p=r*u,g=a*c,x=a*u,m=o*u,y=l*h,M=l*c,_=l*u,T=n.x,w=n.y,E=n.z;return s[0]=(1-(g+m))*T,s[1]=(d+_)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+m))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(p+M)*E,s[9]=(x-y)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let h=1/r,c=1/a,u=1/o;return ti.elements[0]*=h,ti.elements[1]*=h,ti.elements[2]*=h,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ui){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Ui)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===So)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ui){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-r),f=(e+t)*h,d=(n+s)*c,p,g;if(o===Ui)p=(a+r)*u,g=-2*u;else if(o===So)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new L,ti=new At,W0=new L(0,0,0),q0=new L(1,1,1),$i=new L,Xa=new L,In=new L,xf=new At,vf=new ve,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-on(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X0=0,yf=new L,Ys=new ve,Ei=new At,Ya=new L,Vr=new L,Y0=new L,Z0=new ve,_f=new L(1,0,0),Mf=new L(0,1,0),bf=new L(0,0,1),Sf={type:"added"},$0={type:"removed"},Zs={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ke=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new pn,n=new ve,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new ne}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ya.copy(t):Ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Vr,Ya,this.up):Ei.lookAt(Ya,Vr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sf),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($0),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sf),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new L(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new L,Ci=new L,jl=new L,Ri=new L,$s=new L,Js=new L,wf=new L,Ql=new L,tc=new L,ec=new L,nc=new ge,ic=new ge,sc=new ge,Ts=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ci.subVectors(n,e),jl.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ci),l=ei.dot(jl),h=Ci.dot(Ci),c=Ci.dot(jl),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,p=(a*c-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ci.subVectors(t,e),ei.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Js.subVectors(r,n),Ql.subVectors(t,n);let l=$s.dot(Ql),h=Js.dot(Ql);if(l<=0&&h<=0)return e.copy(n);tc.subVectors(t,s);let c=$s.dot(tc),u=Js.dot(tc);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector($s,a);ec.subVectors(t,r);let d=$s.dot(ec),p=Js.dot(ec);if(p>=0&&d<=p)return e.copy(r);let g=d*h-l*p;if(g<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(Js,o);let x=c*p-d*u;if(x<=0&&u-c>=0&&d-p>=0)return wf.subVectors(r,s),o=(u-c)/(u-c+(d-p)),e.copy(s).addScaledVector(wf,o);let m=1/(x+g+f);return a=g*m,o=f*m,e.copy(n).addScaledVector($s,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Za={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=z0(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rc(a,r,t+1/3),this.g=rc(a,r,t),this.b=rc(a,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return me.fromWorkingColorSpace(fn.copy(this),t),Math.round(on(fn.r*255,0,255))*65536+Math.round(on(fn.g*255,0,255))*256+Math.round(on(fn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ze){me.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Za);let n=Hl(Ji.h,Za.h,e),s=Hl(Ji.s,Za.s,e),r=Hl(Ji.l,Za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new bt;bt.NAMES=zd;var J0=0,Bi=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ni(),this.name="",this.blending=ir,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=Qr,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pi=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new L,$a=new ct,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ah&&(t.usage=this.usage),t}};var Co=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ro=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},K0=0,Gn=new At,ac=new Ke,Ks=new L,Ln=new di,Hr=new di,nn=new L,he=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?Ro:Co)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Ln.min,Hr.min),Ln.expandByPoint(nn),nn.addVectors(Ln.max,Hr.max),Ln.expandByPoint(nn)):(Ln.expandByPoint(Hr.min),Ln.expandByPoint(Hr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)nn.fromBufferAttribute(o,h),l&&(Ks.fromBufferAttribute(t,h),nn.add(Ks)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;let h=new L,c=new L,u=new L,f=new ct,d=new ct,p=new ct,g=new L,x=new L;function m(R,b,S){h.fromBufferAttribute(n,R),c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),c.sub(h),u.sub(h),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(g.copy(c).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),x.copy(u).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(P),o[R].add(g),o[b].add(g),o[S].add(g),l[R].add(x),l[b].add(x),l[S].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],P=S.start,N=S.count;for(let D=P,V=P+N;D<V;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new L,_=new L,T=new L,w=new L;function E(R){T.fromBufferAttribute(s,R),w.copy(T);let b=o[R];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(w,b);let P=_.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,b=y.length;R<b;++R){let S=y[R],P=S.start,N=S.count;for(let D=P,V=P+N;D<V;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),o.add(c),l.add(c),h.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*c;for(let m=0;m<c;m++)f[p++]=h[d++]}return new xe(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new At,ys=new fr,Ja=new wn,Af=new L,Ka=new L,ja=new L,Qa=new L,oc=new L,to=new L,Ef=new L,eo=new L,oe=class extends Ke{constructor(t=new he,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(oc.fromBufferAttribute(u,t),a?to.addScaledVector(oc,c):to.addScaledVector(oc.sub(e),c))}e.add(to)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Ja.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ja,Af)===null||ys.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let w=o.getX(_),E=o.getX(_+1),R=o.getX(_+2);s=no(this,m,t,n,h,c,u,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=o.getX(x),M=o.getX(x+1),_=o.getX(x+2);s=no(this,a,t,n,h,c,u,y,M,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let w=_,E=_+1,R=_+2;s=no(this,m,t,n,h,c,u,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=x,M=x+1,_=x+2;s=no(this,a,t,n,h,c,u,y,M,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function j0(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;eo.copy(o),eo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(eo);return h<e.near||h>e.far?null:{distance:h,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,Ka),i.getVertexPosition(l,ja),i.getVertexPosition(h,Qa);let c=j0(i,t,e,n,Ka,ja,Qa,Ef);if(c){let u=new L;Ts.getBarycoord(Ef,Ka,ja,Qa,u),s&&(c.uv=Ts.getInterpolatedAttribute(s,o,l,h,u,new ct)),r&&(c.uv1=Ts.getInterpolatedAttribute(r,o,l,h,u,new ct)),a&&(c.normal=Ts.getInterpolatedAttribute(a,o,l,h,u,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new L,materialIndex:0};Ts.getNormal(Ka,ja,Qa,f.normal),c.face=f,c.barycoord=u}return c}var Xn=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(u,2));function p(g,x,m,y,M,_,T,w,E,R,b){let S=_/E,P=T/R,N=_/2,D=T/2,V=w/2,$=E+1,U=R+1,K=0,O=0,nt=new L;for(let et=0;et<U;et++){let at=et*P-D;for(let Bt=0;Bt<$;Bt++){let Vt=Bt*S-N;nt[g]=Vt*y,nt[x]=at*M,nt[m]=V,h.push(nt.x,nt.y,nt.z),nt[g]=0,nt[x]=0,nt[m]=w>0?1:-1,c.push(nt.x,nt.y,nt.z),u.push(Bt/E),u.push(1-et/R),K+=1}}for(let et=0;et<R;et++)for(let at=0;at<E;at++){let Bt=f+at+$*et,Vt=f+at+$*(et+1),Z=f+(at+1)+$*(et+1),rt=f+(at+1)+$*et;l.push(Bt,Vt,rt),l.push(Vt,Z,rt),O+=6}o.addGroup(d,O,b),d+=O,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Q0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Mr={clone:dr,merge:gn},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Po=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new L,Cf=new ct,Rf=new ct,ln=class extends Po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Rf),e.subVectors(Rf,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},js=-90,Qs=1,hh=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new ln(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new ln(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new ln(js,Qs,t,e);o.layers=this.layers,this.add(o);let l=new ln(js,Qs,t,e);l.layers=this.layers,this.add(l);let h=new ln(js,Qs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Io=class extends xn{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uh=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ui});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=qn),new hh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},lc=new L,nm=new L,im=new ne,Ii=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lc.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new wn,io=new L,ia=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,f-h,x-d,_-m).normalize(),n[1].setComponents(l+r,f+h,x+d,_+m).normalize(),n[2].setComponents(l+a,f+c,x+p,_+y).normalize(),n[3].setComponents(l-a,f-c,x-p,_-y).normalize(),n[4].setComponents(l-o,f-u,x-g,_-M).normalize(),e===Ui)n[5].setComponents(l+o,f+u,x+g,_+M).normalize();else if(e===So)n[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];i.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var es=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,f=e/l,d=[],p=[],g=[],x=[];for(let m=0;m<c;m++){let y=m*f-a;for(let M=0;M<h;M++){let _=M*u-r;p.push(_,-y,0),g.push(0,0,1),x.push(M/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+h*m,_=y+h*(m+1),T=y+1+h*(m+1),w=y+1+h*m;d.push(M,_,w),d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,jt={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:ym,clipping_planes_fragment:_m,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Em,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:zm,envmap_fragment:Fm,envmap_common_pars_fragment:km,envmap_pars_fragment:Bm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Km,envmap_vertex:Vm,fog_vertex:Hm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:qm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:fg,map_particle_fragment:dg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:_g,morphtarget_vertex:Mg,normal_fragment_begin:bg,normal_fragment_maps:Sg,normal_pars_fragment:wg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Lg,packing:Dg,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:zg,dithering_pars_fragment:Fg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Vg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Gg,skinbase_vertex:Wg,skinning_pars_vertex:qg,skinning_vertex:Xg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:$g,tonemapping_fragment:Jg,tonemapping_pars_fragment:Kg,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:tx,uv_pars_vertex:ex,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:rx,backgroundCube_vert:ax,backgroundCube_frag:ox,cube_vert:lx,cube_frag:cx,depth_vert:hx,depth_frag:ux,distanceRGBA_vert:fx,distanceRGBA_frag:dx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:xx,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:_x,meshlambert_frag:Mx,meshmatcap_vert:bx,meshmatcap_frag:Sx,meshnormal_vert:wx,meshnormal_frag:Tx,meshphong_vert:Ax,meshphong_frag:Ex,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Px,meshtoon_frag:Ix,points_vert:Lx,points_frag:Dx,shadow_vert:Ux,shadow_frag:Nx,sprite_vert:zx,sprite_frag:Fx},pt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ci={basic:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:gn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:gn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:gn([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:gn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:gn([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:gn([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:gn([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:gn([pt.lights,pt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ci.physical={uniforms:gn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var so={r:0,b:0,g:0},Ms=new pn,kx=new At;function Bx(i,t,e,n,s,r,a){let o=new bt(0),l=r===!0?0:1,h,c,u=null,f=0,d=null;function p(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1,_=p(y);_===null?m(o,l):_&&_.isColor&&(m(_,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===Qo)?(c===void 0&&(c=new oe(new Xn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:dr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ms.copy(M.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Ms)),c.material.toneMapped=me.getTransfer(_.colorSpace)!==Ae,(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new oe(new es(2,2),new Le({name:"BackgroundMaterial",uniforms:dr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=me.getTransfer(_.colorSpace)!==Ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,M){y.getRGB(so,Fd(i)),n.buffers.color.setClear(so.r,so.g,so.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:g,addToRenderList:x}}function Ox(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,P,N,D,V){let $=!1,U=u(D,N,P);r!==U&&(r=U,h(r.object)),$=d(S,D,N,V),$&&p(S,D,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(S,P,N,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function u(S,P,N){let D=N.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let $=V[P.id];$===void 0&&($={},V[P.id]=$);let U=$[D];return U===void 0&&(U=f(l()),$[D]=U),U}function f(S){let P=[],N=[],D=[];for(let V=0;V<e;V++)P[V]=0,N[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,P,N,D){let V=r.attributes,$=P.attributes,U=0,K=N.getAttributes();for(let O in K)if(K[O].location>=0){let et=V[O],at=$[O];if(at===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function p(S,P,N,D){let V={},$=P.attributes,U=0,K=N.getAttributes();for(let O in K)if(K[O].location>=0){let et=$[O];et===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));let at={};at.attribute=et,et&&et.data&&(at.data=et.data),V[O]=at,U++}r.attributes=V,r.attributesNum=U,r.index=D}function g(){let S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function x(S){m(S,0)}function m(S,P){let N=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;N[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),V[S]!==P&&(i.vertexAttribDivisor(S,P),V[S]=P)}function y(){let S=r.newAttributes,P=r.enabledAttributes;for(let N=0,D=P.length;N<D;N++)P[N]!==S[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(S,P,N,D,V,$,U){U===!0?i.vertexAttribIPointer(S,P,N,V,$):i.vertexAttribPointer(S,P,N,D,V,$)}function _(S,P,N,D){g();let V=D.attributes,$=N.getAttributes(),U=P.defaultAttributeValues;for(let K in $){let O=$[K];if(O.location>=0){let nt=V[K];if(nt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){let et=nt.normalized,at=nt.itemSize,Bt=t.get(nt);if(Bt===void 0)continue;let Vt=Bt.buffer,Z=Bt.type,rt=Bt.bytesPerElement,xt=Z===i.INT||Z===i.UNSIGNED_INT||nt.gpuType===Kh;if(nt.isInterleavedBufferAttribute){let dt=nt.data,Ot=dt.stride,Wt=nt.offset;if(dt.isInstancedInterleavedBuffer){for(let Qt=0;Qt<O.locationSize;Qt++)m(O.location+Qt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Qt=0;Qt<O.locationSize;Qt++)x(O.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let Qt=0;Qt<O.locationSize;Qt++)M(O.location+Qt,at/O.locationSize,Z,et,Ot*rt,(Wt+at/O.locationSize*Qt)*rt,xt)}else{if(nt.isInstancedBufferAttribute){for(let dt=0;dt<O.locationSize;dt++)m(O.location+dt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<O.locationSize;dt++)x(O.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let dt=0;dt<O.locationSize;dt++)M(O.location+dt,at/O.locationSize,Z,et,at*rt,at/O.locationSize*dt*rt,xt)}}else if(U!==void 0){let et=U[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(O.location,et);break;case 3:i.vertexAttrib3fv(O.location,et);break;case 4:i.vertexAttrib4fv(O.location,et);break;default:i.vertexAttrib1fv(O.location,et)}}}}y()}function T(){R();for(let S in n){let P=n[S];for(let N in P){let D=P[N];for(let V in D)c(D[V].object),delete D[V];delete P[N]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let N in P){let D=P[N];for(let V in D)c(D[V].object),delete D[V];delete P[N]}delete n[S.id]}function E(S){for(let P in n){let N=n[P];if(N[S.id]===void 0)continue;let D=N[S.id];for(let V in D)c(D[V].object),delete D[V];delete N[S.id]}}function R(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function Vx(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}function l(h,c,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)a(h[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g]*f[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function Gx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ii,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?c(null):h();else{let y=r?0:n,M=y*4,_=m.clippingState||null;l.value=_,_=c(p,f,M,d);for(let T=0;T!==M;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,d,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=d+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let M=0,_=d;M!==g;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Wx(i){let t=new WeakMap;function e(a,o){return o===Pc?a.mapping=lr:o===Ic&&(a.mapping=cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pc||o===Ic)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new uh(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pr=class extends Po{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nr=4,Pf=[.125,.215,.35,.446,.526,.582],As=20,cc=new pr,If=new bt,hc=null,uc=0,fc=0,dc=!1,Ss=(1+Math.sqrt(5))/2,tr=1/Ss,Lf=[new L(-Ss,tr,0),new L(Ss,tr,0),new L(-tr,0,Ss),new L(tr,0,Ss),new L(0,Ss,-tr),new L(0,Ss,tr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,fc),this._renderer.xr.enabled=dc,t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:vn,format:Sn,colorSpace:rs,depthBuffer:!1},s=Df(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qx(r)),this._blurMaterial=Xx(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,n,s){let o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(If),c.toneMapping=fi,c.autoClear=!1;let d=new pi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),p=new oe(new Xn,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(If),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(h[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,h[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,h[m]));let M=this._cubeSize;ro(s,y*M,m>2?M:0,M,M),c.setRenderTarget(s),g&&c.render(p,o),c.render(t,o)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ro(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lf[(s-r-1)%Lf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new oe(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),g=r/p,x=isFinite(r)?1+Math.floor(c*g):As;x>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${As}`);let m=[],y=0;for(let E=0;E<As;++E){let R=E/g,b=Math.exp(-R*R/2);m.push(b),E===0?y+=b:E<x&&(y+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;let _=this._sizeLods[s],T=3*_*(s>M-nr?s-M+nr:0),w=4*(this._cubeSize-_);ro(e,T,w,3*_,2*_),l.setRenderTarget(e),l.render(u,cc)}};function qx(i){let t=[],e=[],n=[],s=i,r=i-nr+1+Pf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-nr?l=Pf[a-i+nr-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,p=6,g=3,x=2,m=1,y=new Float32Array(g*p*d),M=new Float32Array(x*p*d),_=new Float32Array(m*p*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,R=w>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(b,g*p*w),M.set(f,x*p*w);let S=[w,w,w,w,w,w];_.set(S,m*p*w)}let T=new he;T.setAttribute("position",new xe(y,g)),T.setAttribute("uv",new xe(M,x)),T.setAttribute("faceIndex",new xe(_,m)),t.push(T),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Df(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Xx(i,t,e){let n=new Float32Array(As),s=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Uf(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Nf(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function Yx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Pc||l===Ic,c=l===lr||l===cr;if(h||c){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mr(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new mr(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Zx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $x(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let M=0,_=y.length;M<_;M+=3){let T=y[M+0],w=y[M+1],E=y[M+2];f.push(T,w,w,E,E,T)}}else if(p!==void 0){let y=p.array;g=p.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let T=M+0,w=M+1,E=M+2;f.push(T,w,w,E,E,T)}}else return;let x=new(Nd(f)?Ro:Co)(f,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Jx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function h(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function c(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}function u(f,d,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)h(f[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*g[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jx(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*T*4*u),E=new Ao(w,_,T,u);E.type=ni,E.needsUpdate=!0;let R=M*4;for(let S=0;S<u;S++){let P=x[S],N=m[S],D=y[S],V=_*T*4*S;for(let $=0;$<P.count;$++){let U=$*R;d===!0&&(s.fromBufferAttribute(P,$),w[V+U+0]=s.x,w[V+U+1]=s.y,w[V+U+2]=s.z,w[V+U+3]=0),p===!0&&(s.fromBufferAttribute(N,$),w[V+U+4]=s.x,w[V+U+5]=s.y,w[V+U+6]=s.z,w[V+U+7]=0),g===!0&&(s.fromBufferAttribute(D,$),w[V+U+8]=s.x,w[V+U+9]=s.y,w[V+U+10]=s.z,w[V+U+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ct(_,T)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<h.length;g++)d+=h[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qx(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var gr=class extends xn{constructor(t,e,n,s,r,a,o,l,h,c=sr){if(c!==sr&&c!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===sr&&(n=ki),n===void 0&&c===ur&&(n=hr),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bd=new xn,zf=new gr(1,1),Od=new Ao,Vd=new ch,Hd=new Io,Ff=[],kf=[],Bf=new Float32Array(16),Of=new Float32Array(9),Vf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function t1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function s1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),Qe(e,n)}}function r1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),Qe(e,n)}}function a1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),Qe(e,n)}}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function u1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zf.compareFunction=Ud,r=zf):r=Bd,e.setTexture2D(t||r,s)}function g1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vd,s)}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hd,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Od,s)}function y1(i){switch(i){case 5126:return t1;case 35664:return e1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return f1;case 36295:return d1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return v1}}function _1(i,t){i.uniform1fv(this.addr,t)}function M1(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function b1(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function S1(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function w1(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T1(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A1(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E1(i,t){i.uniform1iv(this.addr,t)}function C1(i,t){i.uniform2iv(this.addr,t)}function R1(i,t){i.uniform3iv(this.addr,t)}function P1(i,t){i.uniform4iv(this.addr,t)}function I1(i,t){i.uniform1uiv(this.addr,t)}function L1(i,t){i.uniform2uiv(this.addr,t)}function D1(i,t){i.uniform3uiv(this.addr,t)}function U1(i,t){i.uniform4uiv(this.addr,t)}function N1(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Bd,r[a])}function z1(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vd,r[a])}function F1(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hd,r[a])}function k1(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Od,r[a])}function B1(i){switch(i){case 5126:return _1;case 35664:return M1;case 35665:return b1;case 35666:return S1;case 35674:return w1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return P1;case 5125:return I1;case 36294:return L1;case 36295:return D1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return k1}}var fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y1(e.type)}},dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B1(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function O1(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Hf(e,h===void 0?new fh(o,i,t):new dh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ph(o),Hf(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);O1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V1=37297,H1=0;function G1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wf=new ne;function W1(i){me._getMatrix(Wf,me.workingColorSpace,i);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case el:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+G1(i.getShaderSource(t),a)}else return s}function q1(i,t){let e=W1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X1(i,t){let e;switch(t){case v0:e="Linear";break;case y0:e="Reinhard";break;case _0:e="Cineon";break;case M0:e="ACESFilmic";break;case S0:e="AgX";break;case w0:e="Neutral";break;case b0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ao=new L;function Y1(){me.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function $1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zr(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(K1,Q1)}var j1=new Map;function Q1(i,t){let e=jt[t];if(e===void 0){let n=j1.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mh(e)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(tv,ev)}function ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function iv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(t="ENVMAP_MODE_REFRACTION"),t}function rv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bd:t="ENVMAP_BLENDING_MULTIPLY";break;case g0:t="ENVMAP_BLENDING_MIX";break;case x0:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ov(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nv(e),h=iv(e),c=sv(e),u=rv(e),f=av(e),d=Z1(e),p=$1(r),g=s.createProgram(),x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(x=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?jt.tonemapping_pars_fragment:"",e.toneMapping!==fi?X1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),Y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=mh(a),a=Xf(a,e),a=Yf(a,e),o=mh(o),o=Xf(o,e),o=Yf(o,e),a=Zf(a),o=Zf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+x+a,_=y+m+o,T=Gf(s,s.VERTEX_SHADER,M),w=Gf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(T).trim(),V=s.getShaderInfoLog(w).trim(),$=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,w);else{let K=qf(s,T,"vertex"),O=qf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+K+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||V==="")&&(U=!1);U&&(P.diagnostics={runnable:$,programLog:N,vertexShader:{log:D,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(T),s.deleteShader(w),R=new ar(s,g),b=J1(s,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,V1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var lv=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xh(t),e.set(t,n)),n}},xh=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function cv(i,t,e,n,s,r,a){let o=new Eo,l=new gh,h=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return h.add(b),b===0?"uv":`uv${b}`}function x(b,S,P,N,D){let V=N.fog,$=D.geometry,U=b.isMeshStandardMaterial?N.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||U),O=K&&K.mapping===Qo?K.image.height:null,nt=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,at=et!==void 0?et.length:0,Bt=0;$.morphAttributes.position!==void 0&&(Bt=1),$.morphAttributes.normal!==void 0&&(Bt=2),$.morphAttributes.color!==void 0&&(Bt=3);let Vt,Z,rt,xt;if(nt){let Te=ci[nt];Vt=Te.vertexShader,Z=Te.fragmentShader}else Vt=b.vertexShader,Z=b.fragmentShader,l.update(b),rt=l.getVertexShaderID(b),xt=l.getFragmentShaderID(b);let dt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Wt=D.isInstancedMesh===!0,Qt=D.isBatchedMesh===!0,Ue=!!b.map,fe=!!b.matcap,Ne=!!K,B=!!b.aoMap,Mn=!!b.lightMap,ce=!!b.bumpMap,ae=!!b.normalMap,Ht=!!b.displacementMap,re=!!b.emissiveMap,qt=!!b.metalnessMap,I=!!b.roughnessMap,A=b.anisotropy>0,H=b.clearcoat>0,Q=b.dispersion>0,it=b.iridescence>0,j=b.sheen>0,zt=b.transmission>0,gt=A&&!!b.anisotropyMap,Tt=H&&!!b.clearcoatMap,pe=H&&!!b.clearcoatNormalMap,lt=H&&!!b.clearcoatRoughnessMap,Ct=it&&!!b.iridescenceMap,Xt=it&&!!b.iridescenceThicknessMap,$t=j&&!!b.sheenColorMap,Rt=j&&!!b.sheenRoughnessMap,de=!!b.specularMap,se=!!b.specularColorMap,Pe=!!b.specularIntensityMap,z=zt&&!!b.transmissionMap,mt=zt&&!!b.thicknessMap,J=!!b.gradientMap,tt=!!b.alphaMap,_t=b.alphaTest>0,vt=!!b.alphaHash,te=!!b.extensions,He=fi;b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(He=i.toneMapping);let hn={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:Vt,fragmentShader:Z,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Qt,batchingColor:Qt&&D._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&D.instanceColor!==null,instancingMorph:Wt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:rs,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:fe,envMap:Ne,envMapMode:Ne&&K.mapping,envMapCubeUVHeight:O,aoMap:B,lightMap:Mn,bumpMap:ce,normalMap:ae,displacementMap:f&&Ht,emissiveMap:re,normalMapObjectSpace:ae&&b.normalMapType===C0,normalMapTangentSpace:ae&&b.normalMapType===Dd,metalnessMap:qt,roughnessMap:I,anisotropy:A,anisotropyMap:gt,clearcoat:H,clearcoatMap:Tt,clearcoatNormalMap:pe,clearcoatRoughnessMap:lt,dispersion:Q,iridescence:it,iridescenceMap:Ct,iridescenceThicknessMap:Xt,sheen:j,sheenColorMap:$t,sheenRoughnessMap:Rt,specularMap:de,specularColorMap:se,specularIntensityMap:Pe,transmission:zt,transmissionMap:z,thicknessMap:mt,gradientMap:J,opaque:b.transparent===!1&&b.blending===ir&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:_t,alphaHash:vt,combine:b.combine,mapUv:Ue&&g(b.map.channel),aoMapUv:B&&g(b.aoMap.channel),lightMapUv:Mn&&g(b.lightMap.channel),bumpMapUv:ce&&g(b.bumpMap.channel),normalMapUv:ae&&g(b.normalMap.channel),displacementMapUv:Ht&&g(b.displacementMap.channel),emissiveMapUv:re&&g(b.emissiveMap.channel),metalnessMapUv:qt&&g(b.metalnessMap.channel),roughnessMapUv:I&&g(b.roughnessMap.channel),anisotropyMapUv:gt&&g(b.anisotropyMap.channel),clearcoatMapUv:Tt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&g(b.sheenRoughnessMap.channel),specularMapUv:de&&g(b.specularMap.channel),specularColorMapUv:se&&g(b.specularColorMap.channel),specularIntensityMapUv:Pe&&g(b.specularIntensityMap.channel),transmissionMapUv:z&&g(b.transmissionMap.channel),thicknessMapUv:mt&&g(b.thicknessMap.channel),alphaMapUv:tt&&g(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ae||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(Ue||tt),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===Ae,decodeVideoTextureEmissive:re&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===Ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===dn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:te&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&b.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return hn.vertexUv1s=h.has(1),hn.vertexUv2s=h.has(2),hn.vertexUv3s=h.has(3),h.clear(),hn}function m(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let S=p[b.type],P;if(S){let N=ci[S];P=Mr.clone(N.uniforms)}else P=b.uniforms;return P}function T(b,S){let P;for(let N=0,D=c.length;N<D;N++){let V=c[N];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new ov(i,S,b,r),c.push(P)),P}function w(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:R}}function hv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,f,d,p,g,x){let m=a(u,f,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,g,x){let m=a(u,f,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||uv),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function c(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function fv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kf,i.set(n,[a])):s>=r.length?(a=new Kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new bt};break;case"SpotLight":e={position:new L,direction:new L,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mv=0;function gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xv(i){let t=new dv,e=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let s=new L,r=new At,a=new At;function o(h){let c=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,y=0,M=0,_=0,T=0,w=0,E=0;h.sort(gv);for(let b=0,S=h.length;b<S;b++){let P=h[b],N=P.color,D=P.intensity,V=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=N.r*D,u+=N.g*D,f+=N.b*D;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],D);E++}else if(P.isDirectionalLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,O=e.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=U,d++}else if(P.isSpotLight){let U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(N).multiplyScalar(D),U.distance=V,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[g]=U;let K=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,K.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[g]=K.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=$,_++}g++}else if(P.isRectAreaLight){let U=t.get(P);U.color.copy(N).multiplyScalar(D),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=U,x++}else if(P.isPointLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let K=P.shadow,O=e.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=U,p++}else if(P.isHemisphereLight){let U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(D),U.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[m]=U,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=d,R.pointLength=p,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=E,n.version=mv++)}function l(h,c){let u=0,f=0,d=0,p=0,g=0,x=c.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){let M=h[m];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(M.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function jf(i){let t=new xv(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jf(i),t.set(s,[o])):r>=a.length?(o=new jf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xr=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vh=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function Mv(i,t,e){let n=new ia,s=new ct,r=new ct,a=new ge,o=new xr({depthPacking:tl}),l=new vh,h={},c=e.maxTextureSize,u={[ji]:dn,[dn]:ji,[Oe]:Oe},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new oe(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let m=this.type;this.render=function(w,E,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ui),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==Pi&&this.type===Pi,V=m===Pi&&this.type!==Pi;for(let $=0,U=w.length;$<U;$++){let K=w[$],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let nt=O.getFrameExtents();if(s.multiply(nt),r.copy(O.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/nt.x),s.x=r.x*nt.x,O.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/nt.y),s.y=r.y*nt.y,O.mapSize.y=r.y)),O.map===null||D===!0||V===!0){let at=this.type!==Pi?{minFilter:Dn,magFilter:Dn}:{};O.map!==null&&O.map.dispose(),O.map=new Je(s.x,s.y,at),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let et=O.getViewportCount();for(let at=0;at<et;at++){let Bt=O.getViewport(at);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),N.viewport(a),O.updateMatrices(K,at),n=O.getFrustum(),_(E,R,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===Pi&&y(O,R),O.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(b,S,P)};function y(w,E){let R=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Je(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,d,g,null)}function M(w,E,R,b){let S=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=S.uuid,D=E.uuid,V=h[N];V===void 0&&(V={},h[N]=V);let $=V[D];$===void 0&&($=S.clone(),V[D]=$,E.addEventListener("dispose",T)),S=$}if(S.visible=E.visible,S.wireframe=E.wireframe,b===Pi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=R}return S}function _(w,E,R,b,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Pi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let D=t.update(w),V=w.material;if(Array.isArray(V)){let $=D.groups;for(let U=0,K=$.length;U<K;U++){let O=$[U],nt=V[O.materialIndex];if(nt&&nt.visible){let et=M(w,nt,b,S);w.onBeforeShadow(i,w,E,R,D,et,O),i.renderBufferDirect(R,null,D,et,w,O),w.onAfterShadow(i,w,E,R,D,et,O)}}}else if(V.visible){let $=M(w,V,b,S);w.onBeforeShadow(i,w,E,R,D,$,null),i.renderBufferDirect(R,null,D,$,w,null),w.onAfterShadow(i,w,E,R,D,$,null)}}let N=w.children;for(let D=0,V=N.length;D<V;D++)_(N[D],E,R,b,S)}function T(w){w.target.removeEventListener("dispose",T);for(let R in h){let b=h[R],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var bv={[Sc]:wc,[Tc]:Cc,[Ac]:Rc,[or]:Ec,[wc]:Sc,[Cc]:Tc,[Rc]:Ac,[Ec]:or};function Sv(i,t){function e(){let z=!1,mt=new ge,J=null,tt=new ge(0,0,0,0);return{setMask:function(_t){J!==_t&&!z&&(i.colorMask(_t,_t,_t,_t),J=_t)},setLocked:function(_t){z=_t},setClear:function(_t,vt,te,He,hn){hn===!0&&(_t*=He,vt*=He,te*=He),mt.set(_t,vt,te,He),tt.equals(mt)===!1&&(i.clearColor(_t,vt,te,He),tt.copy(mt))},reset:function(){z=!1,J=null,tt.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,J=null,tt=null,_t=null;return{setReversed:function(vt){if(mt!==vt){let te=t.get("EXT_clip_control");mt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let He=_t;_t=null,this.setClear(He)}mt=vt},getReversed:function(){return mt},setTest:function(vt){vt?dt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!z&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(mt&&(vt=bv[vt]),tt!==vt){switch(vt){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=vt}},setLocked:function(vt){z=vt},setClear:function(vt){_t!==vt&&(mt&&(vt=1-vt),i.clearDepth(vt),_t=vt)},reset:function(){z=!1,J=null,tt=null,_t=null,mt=!1}}}function s(){let z=!1,mt=null,J=null,tt=null,_t=null,vt=null,te=null,He=null,hn=null;return{setTest:function(Te){z||(Te?dt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Te){mt!==Te&&!z&&(i.stencilMask(Te),mt=Te)},setFunc:function(Te,Kn,Si){(J!==Te||tt!==Kn||_t!==Si)&&(i.stencilFunc(Te,Kn,Si),J=Te,tt=Kn,_t=Si)},setOp:function(Te,Kn,Si){(vt!==Te||te!==Kn||He!==Si)&&(i.stencilOp(Te,Kn,Si),vt=Te,te=Kn,He=Si)},setLocked:function(Te){z=Te},setClear:function(Te){hn!==Te&&(i.clearStencil(Te),hn=Te)},reset:function(){z=!1,mt=null,J=null,tt=null,_t=null,vt=null,te=null,He=null,hn=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},u={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,M=null,_=null,T=null,w=null,E=new bt(0,0,0),R=0,b=!1,S=null,P=null,N=null,D=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=K>=2);let nt=null,et={},at=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Vt=new ge().fromArray(at),Z=new ge().fromArray(Bt);function rt(z,mt,J,tt){let _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(z,vt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<J;te++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(mt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}let xt={};xt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(or),ce(!1),ae(ef),dt(i.CULL_FACE),B(ui);function dt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function Ot(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function Wt(z,mt){return u[z]!==mt?(i.bindFramebuffer(z,mt),u[z]=mt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Qt(z,mt){let J=d,tt=!1;if(z){J=f.get(mt),J===void 0&&(J=[],f.set(mt,J));let _t=z.textures;if(J.length!==_t.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,te=_t.length;vt<te;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=_t.length,tt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,tt=!0);tt&&i.drawBuffers(J)}function Ue(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let fe={[ws]:i.FUNC_ADD,[e0]:i.FUNC_SUBTRACT,[n0]:i.FUNC_REVERSE_SUBTRACT};fe[i0]=i.MIN,fe[s0]=i.MAX;let Ne={[$h]:i.ZERO,[Jh]:i.ONE,[r0]:i.SRC_COLOR,[jr]:i.SRC_ALPHA,[u0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[o0]:i.DST_ALPHA,[a0]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[h0]:i.ONE_MINUS_DST_COLOR,[l0]:i.ONE_MINUS_DST_ALPHA,[f0]:i.CONSTANT_COLOR,[d0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(z,mt,J,tt,_t,vt,te,He,hn,Te){if(z===ui){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),z!==Zh){if(z!==x||Te!==b){if((m!==ws||_!==ws)&&(i.blendEquation(i.FUNC_ADD),m=ws,_=ws),Te)switch(z){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,T=null,w=null,E.set(0,0,0),R=0,x=z,b=Te}return}_t=_t||mt,vt=vt||J,te=te||tt,(mt!==m||_t!==_)&&(i.blendEquationSeparate(fe[mt],fe[_t]),m=mt,_=_t),(J!==y||tt!==M||vt!==T||te!==w)&&(i.blendFuncSeparate(Ne[J],Ne[tt],Ne[vt],Ne[te]),y=J,M=tt,T=vt,w=te),(He.equals(E)===!1||hn!==R)&&(i.blendColor(He.r,He.g,He.b,hn),E.copy(He),R=hn),x=z,b=!1}function Mn(z,mt){z.side===Oe?Ot(i.CULL_FACE):dt(i.CULL_FACE);let J=z.side===dn;mt&&(J=!J),ce(J),z.blending===ir&&z.transparent===!1?B(ui):B(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let tt=z.stencilWrite;o.setTest(tt),tt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function ae(z){z!==Qp?(dt(i.CULL_FACE),z!==P&&(z===ef?i.cullFace(i.BACK):z===t0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),P=z}function Ht(z){z!==N&&(U&&i.lineWidth(z),N=z)}function re(z,mt,J){z?(dt(i.POLYGON_OFFSET_FILL),(D!==mt||V!==J)&&(i.polygonOffset(mt,J),D=mt,V=J)):Ot(i.POLYGON_OFFSET_FILL)}function qt(z){z?dt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+$-1),nt!==z&&(i.activeTexture(z),nt=z)}function A(z,mt,J){J===void 0&&(nt===null?J=i.TEXTURE0+$-1:J=nt);let tt=et[J];tt===void 0&&(tt={type:void 0,texture:void 0},et[J]=tt),(tt.type!==z||tt.texture!==mt)&&(nt!==J&&(i.activeTexture(J),nt=J),i.bindTexture(z,mt||xt[z]),tt.type=z,tt.texture=mt)}function H(){let z=et[nt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(z){Vt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Vt.copy(z))}function Rt(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function de(z,mt){let J=h.get(mt);J===void 0&&(J=new WeakMap,h.set(mt,J));let tt=J.get(z);tt===void 0&&(tt=i.getUniformBlockIndex(mt,z.name),J.set(z,tt))}function se(z,mt){let tt=h.get(mt).get(z);l.get(mt)!==tt&&(i.uniformBlockBinding(mt,tt,z.__bindingPointIndex),l.set(mt,tt))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},nt=null,et={},u={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,M=null,_=null,T=null,w=null,E=new bt(0,0,0),R=0,b=!1,S=null,P=null,N=null,D=null,V=null,Vt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ot,bindFramebuffer:Wt,drawBuffers:Qt,useProgram:Ue,setBlending:B,setMaterial:Mn,setFlipSided:ce,setCullFace:ae,setLineWidth:Ht,setPolygonOffset:re,setScissorTest:qt,activeTexture:I,bindTexture:A,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:Ct,texImage3D:Xt,updateUBOMapping:de,uniformBlockBinding:se,texStorage2D:pe,texStorage3D:lt,texSubImage2D:j,texSubImage3D:zt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Tt,scissor:$t,viewport:Rt,reset:Pe}}function Qf(i,t,e,n){let s=wv(n);switch(e){case Ed:return i*t;case Rd:return i*t;case Pd:return i*t*2;case tu:return i*t/s.components*s.byteLength;case eu:return i*t/s.components*s.byteLength;case Id:return i*t*2/s.components*s.byteLength;case nu:return i*t*2/s.components*s.byteLength;case Cd:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case iu:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Dc:case Nc:return Math.max(i,8)*Math.max(t,8)/2;case Fc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _o:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ld:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wv(i){switch(i){case Fi:case wd:return{byteLength:1,components:1};case ta:case Td:case vn:return{byteLength:2,components:1};case jh:case Qh:return{byteLength:2,components:4};case ki:case Kh:case ni:return{byteLength:4,components:1};case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Tv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ct,c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return d?new OffscreenCanvas(I,A):na("canvas")}function g(I,A,H){let Q=1,it=qt(I);if((it.width>H||it.height>H)&&(Q=H/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(Q*it.width),zt=Math.floor(Q*it.height);u===void 0&&(u=p(j,zt));let gt=A?p(j,zt):u;return gt.width=j,gt.height=zt,gt.getContext("2d").drawImage(I,0,0,j,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+zt+")."),gt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function x(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,H,Q,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=A;if(A===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),A===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),A===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),A===i.RGBA){let zt=it?el:me.getTransfer(Q);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=zt===Ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(I,A){let H;return I?A===null||A===ki||A===hr?H=i.DEPTH24_STENCIL8:A===ni?H=i.DEPTH32F_STENCIL8:A===ta&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===hr?H=i.DEPTH_COMPONENT24:A===ni?H=i.DEPTH_COMPONENT32F:A===ta&&(H=i.DEPTH_COMPONENT16),H}function T(I,A){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dn&&I.minFilter!==qn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),R(A),A.isVideoTexture&&c.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),S(A)}function R(I){let A=n.get(I);if(A.__webglInit===void 0)return;let H=I.source,Q=f.get(H);if(Q){let it=Q[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(I),Object.keys(Q).length===0&&f.delete(H)}n.remove(I)}function b(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let H=I.source,Q=f.get(H);delete Q[A.__cacheKey],a.memory.textures--}function S(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let it=0;it<A.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=I.textures;for(let Q=0,it=H.length;Q<it;Q++){let j=n.get(H[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(I)}let P=0;function N(){P=0}function D(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function V(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function $(I,A){let H=n.get(I);if(I.isVideoTexture&&Ht(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,A);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function U(I,A){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function K(I,A){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,A);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function O(I,A){let H=n.get(I);if(I.version>0&&H.__version!==I.version){rt(H,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let nt={[Qi]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Lc]:i.MIRRORED_REPEAT},et={[Dn]:i.NEAREST,[A0]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},at={[R0]:i.NEVER,[N0]:i.ALWAYS,[P0]:i.LESS,[Ud]:i.LEQUAL,[I0]:i.EQUAL,[U0]:i.GEQUAL,[L0]:i.GREATER,[D0]:i.NOTEQUAL};function Bt(I,A){if(A.type===ni&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===qn||A.magFilter===Bl||A.magFilter===Oa||A.magFilter===Di||A.minFilter===qn||A.minFilter===Bl||A.minFilter===Oa||A.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,nt[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,nt[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,nt[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,at[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dn||A.minFilter!==Oa&&A.minFilter!==Di||A.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Vt(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let Q=A.source,it=f.get(Q);it===void 0&&(it={},f.set(Q,it));let j=V(A);if(j!==I.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[j].usedTimes++;let zt=it[I.__cacheKey];zt!==void 0&&(it[I.__cacheKey].usedTimes--,zt.usedTimes===0&&b(A)),I.__cacheKey=j,I.__webglTexture=it[j].texture}return H}function Z(I,A,H){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let it=Vt(I,A),j=A.source;e.bindTexture(Q,I.__webglTexture,i.TEXTURE0+H);let zt=n.get(j);if(j.version!==zt.__version||it===!0){e.activeTexture(i.TEXTURE0+H);let gt=me.getPrimaries(me.workingColorSpace),Tt=A.colorSpace===Wn?null:me.getPrimaries(A.colorSpace),pe=A.colorSpace===Wn||gt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let lt=g(A.image,!1,s.maxTextureSize);lt=re(A,lt);let Ct=r.convert(A.format,A.colorSpace),Xt=r.convert(A.type),$t=M(A.internalFormat,Ct,Xt,A.colorSpace,A.isVideoTexture);Bt(Q,A);let Rt,de=A.mipmaps,se=A.isVideoTexture!==!0,Pe=zt.__version===void 0||it===!0,z=j.dataReady,mt=T(A,lt);if(A.isDepthTexture)$t=_(A.format===ur,A.type),Pe&&(se?e.texStorage2D(i.TEXTURE_2D,1,$t,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,$t,lt.width,lt.height,0,Ct,Xt,null));else if(A.isDataTexture)if(de.length>0){se&&Pe&&e.texStorage2D(i.TEXTURE_2D,mt,$t,de[0].width,de[0].height);for(let J=0,tt=de.length;J<tt;J++)Rt=de[J],se?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Ct,Xt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,$t,Rt.width,Rt.height,0,Ct,Xt,Rt.data);A.generateMipmaps=!1}else se?(Pe&&e.texStorage2D(i.TEXTURE_2D,mt,$t,lt.width,lt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Ct,Xt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,$t,lt.width,lt.height,0,Ct,Xt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,$t,de[0].width,de[0].height,lt.depth);for(let J=0,tt=de.length;J<tt;J++)if(Rt=de[J],A.format!==Sn)if(Ct!==null)if(se){if(z)if(A.layerUpdates.size>0){let _t=Qf(Rt.width,Rt.height,A.format,A.type);for(let vt of A.layerUpdates){let te=Rt.data.subarray(vt*_t/Rt.data.BYTES_PER_ELEMENT,(vt+1)*_t/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,Rt.width,Rt.height,1,Ct,te)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,$t,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Xt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,$t,Rt.width,Rt.height,lt.depth,0,Ct,Xt,Rt.data)}else{se&&Pe&&e.texStorage2D(i.TEXTURE_2D,mt,$t,de[0].width,de[0].height);for(let J=0,tt=de.length;J<tt;J++)Rt=de[J],A.format!==Sn?Ct!==null?se?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,$t,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Ct,Xt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,$t,Rt.width,Rt.height,0,Ct,Xt,Rt.data)}else if(A.isDataArrayTexture)if(se){if(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,$t,lt.width,lt.height,lt.depth),z)if(A.layerUpdates.size>0){let J=Qf(lt.width,lt.height,A.format,A.type);for(let tt of A.layerUpdates){let _t=lt.data.subarray(tt*J/lt.data.BYTES_PER_ELEMENT,(tt+1)*J/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,Ct,Xt,_t)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Xt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,lt.width,lt.height,lt.depth,0,Ct,Xt,lt.data);else if(A.isData3DTexture)se?(Pe&&e.texStorage3D(i.TEXTURE_3D,mt,$t,lt.width,lt.height,lt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Xt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,lt.width,lt.height,lt.depth,0,Ct,Xt,lt.data);else if(A.isFramebufferTexture){if(Pe)if(se)e.texStorage2D(i.TEXTURE_2D,mt,$t,lt.width,lt.height);else{let J=lt.width,tt=lt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,$t,J,tt,0,Ct,Xt,null),J>>=1,tt>>=1}}else if(de.length>0){if(se&&Pe){let J=qt(de[0]);e.texStorage2D(i.TEXTURE_2D,mt,$t,J.width,J.height)}for(let J=0,tt=de.length;J<tt;J++)Rt=de[J],se?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct,Xt,Rt):e.texImage2D(i.TEXTURE_2D,J,$t,Ct,Xt,Rt);A.generateMipmaps=!1}else if(se){if(Pe){let J=qt(lt);e.texStorage2D(i.TEXTURE_2D,mt,$t,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Xt,lt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Ct,Xt,lt);x(A)&&m(Q),zt.__version=j.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function rt(I,A,H){if(A.image.length!==6)return;let Q=Vt(I,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let j=n.get(it);if(it.version!==j.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);let zt=me.getPrimaries(me.workingColorSpace),gt=A.colorSpace===Wn?null:me.getPrimaries(A.colorSpace),Tt=A.colorSpace===Wn||zt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let pe=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,Ct=[];for(let tt=0;tt<6;tt++)!pe&&!lt?Ct[tt]=g(A.image[tt],!0,s.maxCubemapSize):Ct[tt]=lt?A.image[tt].image:A.image[tt],Ct[tt]=re(A,Ct[tt]);let Xt=Ct[0],$t=r.convert(A.format,A.colorSpace),Rt=r.convert(A.type),de=M(A.internalFormat,$t,Rt,A.colorSpace),se=A.isVideoTexture!==!0,Pe=j.__version===void 0||Q===!0,z=it.dataReady,mt=T(A,Xt);Bt(i.TEXTURE_CUBE_MAP,A);let J;if(pe){se&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,de,Xt.width,Xt.height);for(let tt=0;tt<6;tt++){J=Ct[tt].mipmaps;for(let _t=0;_t<J.length;_t++){let vt=J[_t];A.format!==Sn?$t!==null?se?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,vt.width,vt.height,$t,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,de,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,vt.width,vt.height,$t,Rt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,de,vt.width,vt.height,0,$t,Rt,vt.data)}}}else{if(J=A.mipmaps,se&&Pe){J.length>0&&mt++;let tt=qt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,de,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){se?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct[tt].width,Ct[tt].height,$t,Rt,Ct[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,de,Ct[tt].width,Ct[tt].height,0,$t,Rt,Ct[tt].data);for(let _t=0;_t<J.length;_t++){let te=J[_t].image[tt].image;se?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,te.width,te.height,$t,Rt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,de,te.width,te.height,0,$t,Rt,te.data)}}else{se?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,$t,Rt,Ct[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,de,$t,Rt,Ct[tt]);for(let _t=0;_t<J.length;_t++){let vt=J[_t];se?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,$t,Rt,vt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,de,$t,Rt,vt.image[tt])}}}x(A)&&m(i.TEXTURE_CUBE_MAP),j.__version=it.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function xt(I,A,H,Q,it,j){let zt=r.convert(H.format,H.colorSpace),gt=r.convert(H.type),Tt=M(H.internalFormat,zt,gt,H.colorSpace),pe=n.get(A),lt=n.get(H);if(lt.__renderTarget=A,!pe.__hasExternalTextures){let Ct=Math.max(1,A.width>>j),Xt=Math.max(1,A.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Tt,Ct,Xt,A.depth,0,zt,gt,null):e.texImage2D(it,j,Tt,Ct,Xt,0,zt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ae(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,lt.__webglTexture,0,ce(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,lt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(I,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let Q=A.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,j=_(A.stencilBuffer,it),zt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=ce(A);ae(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,j,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{let Q=A.textures;for(let it=0;it<Q.length;it++){let j=Q[it],zt=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),Tt=M(j.internalFormat,zt,gt,j.colorSpace),pe=ce(A);H&&ae(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Tt,A.width,A.height):ae(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(A.depthTexture);Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$(A.depthTexture,0);let it=Q.__webglTexture,j=ce(A);if(A.depthTexture.format===sr)ae(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===ur)ae(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Wt(I){let A=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=Q}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ot(A.__webglFramebuffer,I)}else if(H){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=i.createRenderbuffer(),dt(A.__webglDepthbuffer[Q],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),dt(A.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,A,H){let Q=n.get(I);A!==void 0&&xt(Q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Wt(I)}function Ue(I){let A=I.texture,H=n.get(I),Q=n.get(A);I.addEventListener("dispose",E);let it=I.textures,j=I.isWebGLCubeRenderTarget===!0,zt=it.length>1;if(zt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[gt]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)H.__webglFramebuffer[gt][Tt]=i.createFramebuffer()}else H.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)H.__webglFramebuffer[gt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(zt)for(let gt=0,Tt=it.length;gt<Tt;gt++){let pe=n.get(it[gt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ae(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){let Tt=it[gt];H.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[gt]);let pe=r.convert(Tt.format,Tt.colorSpace),lt=r.convert(Tt.type),Ct=M(Tt.internalFormat,pe,lt,Tt.colorSpace,I.isXRRenderTarget===!0),Xt=ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,H.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)xt(H.__webglFramebuffer[gt][Tt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Tt);else xt(H.__webglFramebuffer[gt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);x(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let gt=0,Tt=it.length;gt<Tt;gt++){let pe=it[gt],lt=n.get(pe);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Bt(i.TEXTURE_2D,pe),xt(H.__webglFramebuffer,I,pe,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),x(pe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Q.__webglTexture),Bt(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)xt(H.__webglFramebuffer[Tt],I,A,i.COLOR_ATTACHMENT0,gt,Tt);else xt(H.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,gt,0);x(A)&&m(gt),e.unbindTexture()}I.depthBuffer&&Wt(I)}function fe(I){let A=I.textures;for(let H=0,Q=A.length;H<Q;H++){let it=A[H];if(x(it)){let j=y(I),zt=n.get(it).__webglTexture;e.bindTexture(j,zt),m(j),e.unbindTexture()}}}let Ne=[],B=[];function Mn(I){if(I.samples>0){if(ae(I)===!1){let A=I.textures,H=I.width,Q=I.height,it=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),gt=A.length>1;if(gt)for(let Tt=0;Tt<A.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Tt]);let pe=n.get(A[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,it,i.NEAREST),l===!0&&(Ne.length=0,B.length=0,Ne.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ne.push(j),B.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Tt=0;Tt<A.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Tt]);let pe=n.get(A[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function ae(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ht(I){let A=a.render.frame;c.get(I)!==A&&(c.set(I,A),I.update())}function re(I,A){let H=I.colorSpace,Q=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==rs&&H!==Wn&&(me.getTransfer(H)===Ae?(Q!==Sn||it!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=Qt,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ae}function Av(i,t){function e(n,s=Wn){let r,a=me.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===jh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wd)return i.BYTE;if(n===Td)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===Kh)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Ed)return i.ALPHA;if(n===Cd)return i.RGB;if(n===Sn)return i.RGBA;if(n===Rd)return i.LUMINANCE;if(n===Pd)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===tu)return i.RED;if(n===eu)return i.RED_INTEGER;if(n===Id)return i.RG;if(n===nu)return i.RG_INTEGER;if(n===iu)return i.RGBA_INTEGER;if(n===go||n===xo||n===vo||n===yo)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Uc||n===Nc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===kc||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fc||n===kc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ld||n===nh||n===ih||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$e=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ev={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(h,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ev)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Cv,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,p=null,g=new _h,x=e.getContextAttributes(),m=null,y=null,M=[],_=[],T=new ct,w=null,E=new ln;E.viewport=new ge;let R=new ln;R.viewport=new ge;let b=[E,R],S=new yh,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=M[Z];return rt===void 0&&(rt=new $r,M[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=M[Z];return rt===void 0&&(rt=new $r,M[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=M[Z];return rt===void 0&&(rt=new $r,M[Z]=rt),rt.getHandSpace()};function D(Z){let rt=_.indexOf(Z.inputSource);if(rt===-1)return;let xt=M[rt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,h||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<M.length;Z++){let rt=_[Z];rt!==null&&(_[Z]=null,M[Z].disconnect(rt))}P=null,N=null,g.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Je(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let rt=null,xt=null,dt=null;x.depth&&(dt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?ur:sr,xt=x.stencil?hr:ki);let Ot={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Je(f.textureWidth,f.textureHeight,{format:Sn,type:Fi,depthTexture:new gr(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let rt=0;rt<Z.removed.length;rt++){let xt=Z.removed[rt],dt=_.indexOf(xt);dt>=0&&(_[dt]=null,M[dt].disconnect(xt))}for(let rt=0;rt<Z.added.length;rt++){let xt=Z.added[rt],dt=_.indexOf(xt);if(dt===-1){for(let Wt=0;Wt<M.length;Wt++)if(Wt>=_.length){_.push(xt),dt=Wt;break}else if(_[Wt]===null){_[Wt]=xt,dt=Wt;break}if(dt===-1)break}let Ot=M[dt];Ot&&Ot.connect(xt)}}let U=new L,K=new L;function O(Z,rt,xt){U.setFromMatrixPosition(rt.matrixWorld),K.setFromMatrixPosition(xt.matrixWorld);let dt=U.distanceTo(K),Ot=rt.projectionMatrix.elements,Wt=xt.projectionMatrix.elements,Qt=Ot[14]/(Ot[10]-1),Ue=Ot[14]/(Ot[10]+1),fe=(Ot[9]+1)/Ot[5],Ne=(Ot[9]-1)/Ot[5],B=(Ot[8]-1)/Ot[0],Mn=(Wt[8]+1)/Wt[0],ce=Qt*B,ae=Qt*Mn,Ht=dt/(-B+Mn),re=Ht*-B;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(re),Z.translateZ(Ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ot[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let qt=Qt+Ht,I=Ue+Ht,A=ce-re,H=ae+(dt-re),Q=fe*Ue/I*qt,it=Ne*Ue/I*qt;Z.projectionMatrix.makePerspective(A,H,Q,it,qt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,xt=Z.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),S.near=R.near=E.near=rt,S.far=R.far=E.far=xt,(P!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,N=S.far),E.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,S.layers.mask=E.layers.mask|R.layers.mask;let dt=Z.parent,Ot=S.cameras;nt(S,dt);for(let Wt=0;Wt<Ot.length;Wt++)nt(Ot[Wt],dt);Ot.length===2?O(S,E,R):S.projectionMatrix.copy(E.projectionMatrix),et(Z,S,dt)};function et(Z,rt,xt){xt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let at=null;function Bt(Z,rt){if(c=rt.getViewerPose(h||a),p=rt,c!==null){let xt=c.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let dt=!1;xt.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let Wt=0;Wt<xt.length;Wt++){let Qt=xt[Wt],Ue=null;if(d!==null)Ue=d.getViewport(Qt);else{let Ne=u.getViewSubImage(f,Qt);Ue=Ne.viewport,Wt===0&&(t.setRenderTargetTextures(y,Ne.colorTexture,f.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(y))}let fe=b[Wt];fe===void 0&&(fe=new ln,fe.layers.enable(Wt),fe.viewport=new ge,b[Wt]=fe),fe.matrix.fromArray(Qt.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Qt.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Wt===0&&(S.matrix.copy(fe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(fe)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Wt=u.getDepthInformation(xt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(t,Wt,s.renderState)}}for(let xt=0;xt<M.length;xt++){let dt=_[xt],Ot=M[xt];dt!==null&&Ot!==void 0&&Ot.update(dt,rt,h||a)}at&&at(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Vt=new kd;Vt.setAnimationLoop(Bt),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},bs=new pn,Pv=new At;function Iv(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Fd(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,y,M):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===dn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===dn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,_=y.envMapRotation;M&&(x.envMap.value=M,bs.copy(_),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),x.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(bs)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,M){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=M*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function h(y,M){let _=s[y.id];_===void 0&&(p(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function c(y){let M=u();y.__bindingPointIndex=M;let _=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=_.length;w<E;w++){let R=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,S=R.length;b<S;b++){let P=R[b];if(d(P,w,b,T)===!0){let N=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],V=0;for(let $=0;$<D.length;$++){let U=D[$],K=g(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+V,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,_,T){let w=y.value,E=M+"_"+_;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function p(y){let M=y.uniforms,_=0,T=16;for(let E=0,R=M.length;E<R;E++){let b=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,P=b.length;S<P;S++){let N=b[S],D=Array.isArray(N.value)?N.value:[N.value];for(let V=0,$=D.length;V<$;V++){let U=D[V],K=g(U),O=_%T,nt=O%K.boundary,et=O+nt;_+=nt,et!==0&&T-et<K.storage&&(_+=T-et),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=K.storage}}}let w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function g(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function x(y){let M=y.target;M.removeEventListener("dispose",x);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Lo=class{constructor(t={}){let{canvas:e=F0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=fi,this.toneMappingExposure=1;let _=this,T=!1,w=0,E=0,R=null,b=-1,S=null,P=new ge,N=new ge,D=null,V=new bt(0),$=0,U=e.width,K=e.height,O=1,nt=null,et=null,at=new ge(0,0,U,K),Bt=new ge(0,0,U,K),Vt=!1,Z=new ia,rt=!1,xt=!1,dt=new At,Ot=new At,Wt=new L,Qt=new ge,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Ne(){return R===null?O:1}let B=n;function Mn(C,F){return e.getContext(C,F)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",vt,!1),B===null){let F="webgl2";if(B=Mn(F,C),B===null)throw Mn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,ae,Ht,re,qt,I,A,H,Q,it,j,zt,gt,Tt,pe,lt,Ct,Xt,$t,Rt,de,se,Pe,z;function mt(){ce=new Zx(B),ce.init(),se=new Av(B,ce),ae=new Hx(B,ce,t,se),Ht=new Sv(B,ce),ae.reverseDepthBuffer&&f&&Ht.buffers.depth.setReversed(!0),re=new Kx(B),qt=new hv,I=new Tv(B,ce,Ht,qt,ae,se,re),A=new Wx(_),H=new Yx(_),Q=new sm(B),Pe=new Ox(B,Q),it=new $x(B,Q,re,Pe),j=new Qx(B,it,Q,re),$t=new jx(B,ae,I),lt=new Gx(qt),zt=new cv(_,A,H,ce,ae,Pe,lt),gt=new Iv(_,qt),Tt=new fv,pe=new vv(ce),Xt=new Bx(_,A,H,Ht,j,d,l),Ct=new Mv(_,j,ae),z=new Lv(B,re,ae,Ht),Rt=new Vx(B,ce,re),de=new Jx(B,ce,re),re.programs=zt.programs,_.capabilities=ae,_.extensions=ce,_.properties=qt,_.renderLists=Tt,_.shadowMap=Ct,_.state=Ht,_.info=re}mt();let J=new Mh(_,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(U,K,!1))},this.getSize=function(C){return C.set(U,K)},this.setSize=function(C,F,W=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,K=F,e.width=Math.floor(C*O),e.height=Math.floor(F*O),W===!0&&(e.style.width=C+"px",e.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(U*O,K*O).floor()},this.setDrawingBufferSize=function(C,F,W){U=C,K=F,O=W,e.width=Math.floor(C*W),e.height=Math.floor(F*W),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(at)},this.setViewport=function(C,F,W,q){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,F,W,q),Ht.viewport(P.copy(at).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(Bt)},this.setScissor=function(C,F,W,q){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,F,W,q),Ht.scissor(N.copy(Bt).multiplyScalar(O).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){Ht.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){nt=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(C=!0,F=!0,W=!0){let q=0;if(C){let k=!1;if(R!==null){let ht=R.texture.format;k=ht===iu||ht===nu||ht===eu}if(k){let ht=R.texture.type,yt=ht===Fi||ht===ki||ht===ta||ht===hr||ht===jh||ht===Qh,Dt=Xt.getClearColor(),Ut=Xt.getClearAlpha(),Jt=Dt.r,ee=Dt.g,Nt=Dt.b;yt?(p[0]=Jt,p[1]=ee,p[2]=Nt,p[3]=Ut,B.clearBufferuiv(B.COLOR,0,p)):(g[0]=Jt,g[1]=ee,g[2]=Nt,g[3]=Ut,B.clearBufferiv(B.COLOR,0,g))}else q|=B.COLOR_BUFFER_BIT}F&&(q|=B.DEPTH_BUFFER_BIT),W&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Tt.dispose(),pe.dispose(),qt.dispose(),A.dispose(),H.dispose(),j.dispose(),Pe.dispose(),z.dispose(),zt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Yu),J.removeEventListener("sessionend",Zu),gs.stop()};function tt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=re.autoReset,F=Ct.enabled,W=Ct.autoUpdate,q=Ct.needsUpdate,k=Ct.type;mt(),re.autoReset=C,Ct.enabled=F,Ct.autoUpdate=W,Ct.needsUpdate=q,Ct.type=k}function vt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function te(C){let F=C.target;F.removeEventListener("dispose",te),He(F)}function He(C){hn(C),qt.remove(C)}function hn(C){let F=qt.get(C).programs;F!==void 0&&(F.forEach(function(W){zt.releaseProgram(W)}),C.isShaderMaterial&&zt.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,W,q,k,ht){F===null&&(F=Ue);let yt=k.isMesh&&k.matrixWorld.determinant()<0,Dt=Jp(C,F,W,q,k);Ht.setMaterial(q,yt);let Ut=W.index,Jt=1;if(q.wireframe===!0){if(Ut=it.getWireframeAttribute(W),Ut===void 0)return;Jt=2}let ee=W.drawRange,Nt=W.attributes.position,ye=ee.start*Jt,Ie=(ee.start+ee.count)*Jt;ht!==null&&(ye=Math.max(ye,ht.start*Jt),Ie=Math.min(Ie,(ht.start+ht.count)*Jt)),Ut!==null?(ye=Math.max(ye,0),Ie=Math.min(Ie,Ut.count)):Nt!=null&&(ye=Math.max(ye,0),Ie=Math.min(Ie,Nt.count));let ze=Ie-ye;if(ze<0||ze===1/0)return;Pe.setup(k,q,Dt,W,Ut);let bn,Me=Rt;if(Ut!==null&&(bn=Q.get(Ut),Me=de,Me.setIndex(bn)),k.isMesh)q.wireframe===!0?(Ht.setLineWidth(q.wireframeLinewidth*Ne()),Me.setMode(B.LINES)):Me.setMode(B.TRIANGLES);else if(k.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),Ht.setLineWidth(Ft*Ne()),k.isLineSegments?Me.setMode(B.LINES):k.isLineLoop?Me.setMode(B.LINE_LOOP):Me.setMode(B.LINE_STRIP)}else k.isPoints?Me.setMode(B.POINTS):k.isSprite&&Me.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ft=k._multiDrawStarts,wi=k._multiDrawCounts,be=k._multiDrawCount,jn=Ut?Q.get(Ut).bytesPerElement:1,Os=qt.get(q).currentProgram.getUniforms();for(let Pn=0;Pn<be;Pn++)Os.setValue(B,"_gl_DrawID",Pn),Me.render(Ft[Pn]/jn,wi[Pn])}else if(k.isInstancedMesh)Me.renderInstances(ye,ze,k.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wi=Math.min(W.instanceCount,Ft);Me.renderInstances(ye,ze,wi)}else Me.render(ye,ze)};function Te(C,F,W){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=dn,C.needsUpdate=!0,Ba(C,F,W),C.side=ji,C.needsUpdate=!0,Ba(C,F,W),C.side=Oe):Ba(C,F,W)}this.compile=function(C,F,W=null){W===null&&(W=C),m=pe.get(W),m.init(F),M.push(m),W.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),C!==W&&C.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let q=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ht=k.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let Dt=ht[yt];Te(Dt,W,k),q.add(Dt)}else Te(ht,W,k),q.add(ht)}),M.pop(),m=null,q},this.compileAsync=function(C,F,W=null){let q=this.compile(C,F,W);return new Promise(k=>{function ht(){if(q.forEach(function(yt){qt.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){k(C);return}setTimeout(ht,10)}ce.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Kn=null;function Si(C){Kn&&Kn(C)}function Yu(){gs.stop()}function Zu(){gs.start()}let gs=new kd;gs.setAnimationLoop(Si),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(C){Kn=C,J.setAnimationLoop(C),C===null?gs.stop():gs.start()},J.addEventListener("sessionstart",Yu),J.addEventListener("sessionend",Zu),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,F,R),m=pe.get(C,M.length),m.init(F),M.push(m),Ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Ot),xt=this.localClippingEnabled,rt=lt.init(this.clippingPlanes,xt),x=Tt.get(C,y.length),x.init(),y.push(x),J.enabled===!0&&J.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&kl(ht,F,-1/0,_.sortObjects)}kl(C,F,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(nt,et),fe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,fe&&Xt.addToRenderList(x,C),this.info.render.frame++,rt===!0&&lt.beginShadows();let W=m.state.shadowsArray;Ct.render(W,C,F),rt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=x.opaque,k=x.transmissive;if(m.setupLights(),F.isArrayCamera){let ht=F.cameras;if(k.length>0)for(let yt=0,Dt=ht.length;yt<Dt;yt++){let Ut=ht[yt];Ju(q,k,C,Ut)}fe&&Xt.render(C);for(let yt=0,Dt=ht.length;yt<Dt;yt++){let Ut=ht[yt];$u(x,C,Ut,Ut.viewport)}}else k.length>0&&Ju(q,k,C,F),fe&&Xt.render(C),$u(x,C,F);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,F),Pe.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],rt===!0&&lt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function kl(C,F,W,q){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){q&&Qt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ot);let yt=j.update(C),Dt=C.material;Dt.visible&&x.push(C,yt,Dt,W,Qt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let yt=j.update(C),Dt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qt.copy(C.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Qt.copy(yt.boundingSphere.center)),Qt.applyMatrix4(C.matrixWorld).applyMatrix4(Ot)),Array.isArray(Dt)){let Ut=yt.groups;for(let Jt=0,ee=Ut.length;Jt<ee;Jt++){let Nt=Ut[Jt],ye=Dt[Nt.materialIndex];ye&&ye.visible&&x.push(C,yt,ye,W,Qt.z,Nt)}}else Dt.visible&&x.push(C,yt,Dt,W,Qt.z,null)}}let ht=C.children;for(let yt=0,Dt=ht.length;yt<Dt;yt++)kl(ht[yt],F,W,q)}function $u(C,F,W,q){let k=C.opaque,ht=C.transmissive,yt=C.transparent;m.setupLightsView(W),rt===!0&&lt.setGlobalState(_.clippingPlanes,W),q&&Ht.viewport(P.copy(q)),k.length>0&&ka(k,F,W),ht.length>0&&ka(ht,F,W),yt.length>0&&ka(yt,F,W),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Ju(C,F,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Je(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?vn:Fi,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let ht=m.state.transmissionRenderTarget[q.id],yt=q.viewport||P;ht.setSize(yt.z,yt.w);let Dt=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(V),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),fe&&Xt.render(W);let Ut=_.toneMapping;_.toneMapping=fi;let Jt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),rt===!0&&lt.setGlobalState(_.clippingPlanes,q),ka(C,W,q),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Nt=0,ye=F.length;Nt<ye;Nt++){let Ie=F[Nt],ze=Ie.object,bn=Ie.geometry,Me=Ie.material,Ft=Ie.group;if(Me.side===Oe&&ze.layers.test(q.layers)){let wi=Me.side;Me.side=dn,Me.needsUpdate=!0,Ku(ze,W,q,bn,Me,Ft),Me.side=wi,Me.needsUpdate=!0,ee=!0}}ee===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}_.setRenderTarget(Dt),_.setClearColor(V,$),Jt!==void 0&&(q.viewport=Jt),_.toneMapping=Ut}function ka(C,F,W){let q=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ht=C.length;k<ht;k++){let yt=C[k],Dt=yt.object,Ut=yt.geometry,Jt=q===null?yt.material:q,ee=yt.group;Dt.layers.test(W.layers)&&Ku(Dt,F,W,Ut,Jt,ee)}}function Ku(C,F,W,q,k,ht){C.onBeforeRender(_,F,W,q,k,ht),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(_,F,W,q,C,ht),k.transparent===!0&&k.side===Oe&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,_.renderBufferDirect(W,F,q,k,C,ht),k.side=ji,k.needsUpdate=!0,_.renderBufferDirect(W,F,q,k,C,ht),k.side=Oe):_.renderBufferDirect(W,F,q,k,C,ht),C.onAfterRender(_,F,W,q,k,ht)}function Ba(C,F,W){F.isScene!==!0&&(F=Ue);let q=qt.get(C),k=m.state.lights,ht=m.state.shadowsArray,yt=k.state.version,Dt=zt.getParameters(C,k.state,ht,F,W),Ut=zt.getProgramCacheKey(Dt),Jt=q.programs;q.environment=C.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(C.isMeshStandardMaterial?H:A).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,Jt===void 0&&(C.addEventListener("dispose",te),Jt=new Map,q.programs=Jt);let ee=Jt.get(Ut);if(ee!==void 0){if(q.currentProgram===ee&&q.lightsStateVersion===yt)return Qu(C,Dt),ee}else Dt.uniforms=zt.getUniforms(C),C.onBeforeCompile(Dt,_),ee=zt.acquireProgram(Dt,Ut),Jt.set(Ut,ee),q.uniforms=Dt.uniforms;let Nt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),Qu(C,Dt),q.needsLights=jp(C),q.lightsStateVersion=yt,q.needsLights&&(Nt.ambientLightColor.value=k.state.ambient,Nt.lightProbe.value=k.state.probe,Nt.directionalLights.value=k.state.directional,Nt.directionalLightShadows.value=k.state.directionalShadow,Nt.spotLights.value=k.state.spot,Nt.spotLightShadows.value=k.state.spotShadow,Nt.rectAreaLights.value=k.state.rectArea,Nt.ltc_1.value=k.state.rectAreaLTC1,Nt.ltc_2.value=k.state.rectAreaLTC2,Nt.pointLights.value=k.state.point,Nt.pointLightShadows.value=k.state.pointShadow,Nt.hemisphereLights.value=k.state.hemi,Nt.directionalShadowMap.value=k.state.directionalShadowMap,Nt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Nt.spotShadowMap.value=k.state.spotShadowMap,Nt.spotLightMatrix.value=k.state.spotLightMatrix,Nt.spotLightMap.value=k.state.spotLightMap,Nt.pointShadowMap.value=k.state.pointShadowMap,Nt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=ee,q.uniformsList=null,ee}function ju(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=ar.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Qu(C,F){let W=qt.get(C);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Jp(C,F,W,q,k){F.isScene!==!0&&(F=Ue),I.resetTextureUnits();let ht=F.fog,yt=q.isMeshStandardMaterial?F.environment:null,Dt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rs,Ut=(q.isMeshStandardMaterial?H:A).get(q.envMap||yt),Jt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ee=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!W.morphAttributes.position,ye=!!W.morphAttributes.normal,Ie=!!W.morphAttributes.color,ze=fi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ze=_.toneMapping);let bn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=bn!==void 0?bn.length:0,Ft=qt.get(q),wi=m.state.lights;if(rt===!0&&(xt===!0||C!==S)){let Hn=C===S&&q.id===b;lt.setState(q,C,Hn)}let be=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==wi.state.version||Ft.outputColorSpace!==Dt||k.isBatchedMesh&&Ft.batching===!1||!k.isBatchedMesh&&Ft.batching===!0||k.isBatchedMesh&&Ft.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ft.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ft.instancing===!1||!k.isInstancedMesh&&Ft.instancing===!0||k.isSkinnedMesh&&Ft.skinning===!1||!k.isSkinnedMesh&&Ft.skinning===!0||k.isInstancedMesh&&Ft.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ft.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ft.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ft.instancingMorph===!1&&k.morphTexture!==null||Ft.envMap!==Ut||q.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Jt||Ft.vertexTangents!==ee||Ft.morphTargets!==Nt||Ft.morphNormals!==ye||Ft.morphColors!==Ie||Ft.toneMapping!==ze||Ft.morphTargetsCount!==Me)&&(be=!0):(be=!0,Ft.__version=q.version);let jn=Ft.currentProgram;be===!0&&(jn=Ba(q,F,k));let Os=!1,Pn=!1,Fr=!1,Fe=jn.getUniforms(),li=Ft.uniforms;if(Ht.useProgram(jn.program)&&(Os=!0,Pn=!0,Fr=!0),q.id!==b&&(b=q.id,Pn=!0),Os||S!==C){Ht.buffers.depth.getReversed()?(dt.copy(C.projectionMatrix),B0(dt),O0(dt),Fe.setValue(B,"projectionMatrix",dt)):Fe.setValue(B,"projectionMatrix",C.projectionMatrix),Fe.setValue(B,"viewMatrix",C.matrixWorldInverse);let Wi=Fe.map.cameraPosition;Wi!==void 0&&Wi.setValue(B,Wt.setFromMatrixPosition(C.matrixWorld)),ae.logarithmicDepthBuffer&&Fe.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Fe.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Pn=!0,Fr=!0)}if(k.isSkinnedMesh){Fe.setOptional(B,k,"bindMatrix"),Fe.setOptional(B,k,"bindMatrixInverse");let Hn=k.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Fe.setValue(B,"boneTexture",Hn.boneTexture,I))}k.isBatchedMesh&&(Fe.setOptional(B,k,"batchingTexture"),Fe.setValue(B,"batchingTexture",k._matricesTexture,I),Fe.setOptional(B,k,"batchingIdTexture"),Fe.setValue(B,"batchingIdTexture",k._indirectTexture,I),Fe.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&Fe.setValue(B,"batchingColorTexture",k._colorsTexture,I));let kr=W.morphAttributes;if((kr.position!==void 0||kr.normal!==void 0||kr.color!==void 0)&&$t.update(k,W,jn),(Pn||Ft.receiveShadow!==k.receiveShadow)&&(Ft.receiveShadow=k.receiveShadow,Fe.setValue(B,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(li.envMap.value=Ut,li.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(li.envMapIntensity.value=F.environmentIntensity),Pn&&(Fe.setValue(B,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Kp(li,Fr),ht&&q.fog===!0&&gt.refreshFogUniforms(li,ht),gt.refreshMaterialUniforms(li,q,O,K,m.state.transmissionRenderTarget[C.id]),ar.upload(B,ju(Ft),li,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ar.upload(B,ju(Ft),li,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Fe.setValue(B,"center",k.center),Fe.setValue(B,"modelViewMatrix",k.modelViewMatrix),Fe.setValue(B,"normalMatrix",k.normalMatrix),Fe.setValue(B,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Hn=q.uniformsGroups;for(let Wi=0,qi=Hn.length;Wi<qi;Wi++){let tf=Hn[Wi];z.update(tf,jn),z.bind(tf,jn)}}return jn}function Kp(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function jp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,F,W){qt.get(C.texture).__webglTexture=F,qt.get(C.depthTexture).__webglTexture=W;let q=qt.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,F){let W=qt.get(C);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,W=0){R=C,w=F,E=W;let q=!0,k=null,ht=!1,yt=!1;if(C){let Ut=qt.get(C);if(Ut.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(B.FRAMEBUFFER,null),q=!1;else if(Ut.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ut.__hasExternalTextures)I.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Nt=C.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&qt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Jt=C.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(yt=!0);let ee=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ee[F])?k=ee[F][W]:k=ee[F],ht=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?k=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(ee)?k=ee[W]:k=ee,P.copy(C.viewport),N.copy(C.scissor),D=C.scissorTest}else P.copy(at).multiplyScalar(O).floor(),N.copy(Bt).multiplyScalar(O).floor(),D=Vt;if(Ht.bindFramebuffer(B.FRAMEBUFFER,k)&&q&&Ht.drawBuffers(C,k),Ht.viewport(P),Ht.scissor(N),Ht.setScissorTest(D),ht){let Ut=qt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ut.__webglTexture,W)}else if(yt){let Ut=qt.get(C.texture),Jt=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.__webglTexture,W||0,Jt)}b=-1},this.readRenderTargetPixels=function(C,F,W,q,k,ht,yt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&yt!==void 0&&(Dt=Dt[yt]),Dt){Ht.bindFramebuffer(B.FRAMEBUFFER,Dt);try{let Ut=C.texture,Jt=Ut.format,ee=Ut.type;if(!ae.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-q&&W>=0&&W<=C.height-k&&B.readPixels(F,W,q,k,se.convert(Jt),se.convert(ee),ht)}finally{let Ut=R!==null?qt.get(R).__webglFramebuffer:null;Ht.bindFramebuffer(B.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,F,W,q,k,ht,yt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&yt!==void 0&&(Dt=Dt[yt]),Dt){let Ut=C.texture,Jt=Ut.format,ee=Ut.type;if(!ae.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=C.width-q&&W>=0&&W<=C.height-k){Ht.bindFramebuffer(B.FRAMEBUFFER,Dt);let Nt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Nt),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(F,W,q,k,se.convert(Jt),se.convert(ee),0);let ye=R!==null?qt.get(R).__webglFramebuffer:null;Ht.bindFramebuffer(B.FRAMEBUFFER,ye);let Ie=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await k0(B,Ie,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Nt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.deleteBuffer(Nt),B.deleteSync(Ie),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,F=null,W=0){C.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,C=arguments[1]);let q=Math.pow(2,-W),k=Math.floor(C.image.width*q),ht=Math.floor(C.image.height*q),yt=F!==null?F.x:0,Dt=F!==null?F.y:0;I.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,yt,Dt,k,ht),Ht.unbindTexture()},this.copyTextureToTexture=function(C,F,W=null,q=null,k=0){C.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],F=arguments[2],k=arguments[3]||0,W=null);let ht,yt,Dt,Ut,Jt,ee,Nt,ye,Ie,ze=C.isCompressedTexture?C.mipmaps[k]:C.image;W!==null?(ht=W.max.x-W.min.x,yt=W.max.y-W.min.y,Dt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Jt=W.min.y,ee=W.isBox3?W.min.z:0):(ht=ze.width,yt=ze.height,Dt=ze.depth||1,Ut=0,Jt=0,ee=0),q!==null?(Nt=q.x,ye=q.y,Ie=q.z):(Nt=0,ye=0,Ie=0);let bn=se.convert(F.format),Me=se.convert(F.type),Ft;F.isData3DTexture?(I.setTexture3D(F,0),Ft=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),Ft=B.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),Ft=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let wi=B.getParameter(B.UNPACK_ROW_LENGTH),be=B.getParameter(B.UNPACK_IMAGE_HEIGHT),jn=B.getParameter(B.UNPACK_SKIP_PIXELS),Os=B.getParameter(B.UNPACK_SKIP_ROWS),Pn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ze.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ze.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),B.pixelStorei(B.UNPACK_SKIP_ROWS,Jt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ee);let Fr=C.isDataArrayTexture||C.isData3DTexture,Fe=F.isDataArrayTexture||F.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let li=qt.get(C),kr=qt.get(F),Hn=qt.get(li.__renderTarget),Wi=qt.get(kr.__renderTarget);Ht.bindFramebuffer(B.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let qi=0;qi<Dt;qi++)Fr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,k,ee+qi),C.isDepthTexture?(Fe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(F).__webglTexture,k,Ie+qi),B.blitFramebuffer(Ut,Jt,ht,yt,Nt,ye,ht,yt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Fe?B.copyTexSubImage3D(Ft,k,Nt,ye,Ie+qi,Ut,Jt,ht,yt):B.copyTexSubImage2D(Ft,k,Nt,ye,Ie+qi,Ut,Jt,ht,yt);Ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fe?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Ft,k,Nt,ye,Ie,ht,yt,Dt,bn,Me,ze.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ft,k,Nt,ye,Ie,ht,yt,Dt,bn,ze.data):B.texSubImage3D(Ft,k,Nt,ye,Ie,ht,yt,Dt,bn,Me,ze):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,k,Nt,ye,ht,yt,bn,Me,ze.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,k,Nt,ye,ze.width,ze.height,bn,ze.data):B.texSubImage2D(B.TEXTURE_2D,k,Nt,ye,ht,yt,bn,Me,ze);B.pixelStorei(B.UNPACK_ROW_LENGTH,wi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be),B.pixelStorei(B.UNPACK_SKIP_PIXELS,jn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Os),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Pn),k===0&&F.generateMipmaps&&B.generateMipmap(Ft),Ht.unbindTexture()},this.copyTextureToTexture3D=function(C,F,W=null,q=null,k=0){return C.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,C=arguments[2],F=arguments[3],k=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,F,W,q,k)},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Ht.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,Ht.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}},Do=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sa=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new L,ra=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var td=new L,ed=new ge,nd=new ge,Dv=new L,id=new At,oo=new L,mc=new wn,sd=new At,gc=new fr,Uo=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new At,this.bindMatrixInverse=new At,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),t.ray.intersectsSphere(mc)!==!1&&(sd.copy(s).invert(),gc.copy(t.ray).applyMatrix4(sd),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===T0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ed.fromBufferAttribute(s.attributes.skinIndex,t),nd.fromBufferAttribute(s.attributes.skinWeight,t),td.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=nd.getComponent(r);if(a!==0){let o=ed.getComponent(r);id.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Dv.copy(td).applyMatrix4(id),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},aa=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},ns=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Dn,c=Dn,u,f){super(null,a,o,l,h,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new At,Uv=new At,No=class i{constructor(t=[],e=[]){this.uuid=Ni(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new At)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new At;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Uv;rd.multiplyMatrices(o,e[r]),rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ns(e,t,t,Sn,ni);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new aa),this.bones.push(a),this.boneInverses.push(new At().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},vr=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new At,ad=new At,lo=[],od=new di,Nv=new At,Gr=new oe,Wr=new wn,is=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),od.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Wr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),ad.multiplyMatrices(n,er),Gr.matrixWorld=ad,Gr.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,tu,ni));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oa=class extends Bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zo=new L,Fo=new L,ld=new At,qr=new fr,co=new wn,xc=new L,cd=new L,Sh=class extends Ke{constructor(t=new he,e=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zo.fromBufferAttribute(e,s-1),Fo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zo.distanceTo(Fo);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;ld.copy(s).invert(),qr.copy(t.ray).applyMatrix4(ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=h){let m=c.getX(g),y=c.getX(g+1),M=ho(this,t,qr,l,m,y);M&&e.push(M)}if(this.isLineLoop){let g=c.getX(p-1),x=c.getX(d),m=ho(this,t,qr,l,g,x);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=h){let m=ho(this,t,qr,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=ho(this,t,qr,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ho(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(zo.fromBufferAttribute(a,s),Fo.fromBufferAttribute(a,r),e.distanceSqToSegment(zo,Fo,xc,cd)>n)return;xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xc);if(!(l<t.near||l>t.far))return{distance:l,point:cd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new L,ud=new L,ko=class extends Sh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hd.fromBufferAttribute(e,s),ud.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(ud);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wh=class extends Bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new At,Th=new fr,uo=new wn,fo=new L,la=class extends Ke{constructor(t=new he,e=new wh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,t.ray.intersectsSphere(uo)===!1)return;fd.copy(s).invert(),Th.copy(t.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,g=d;p<g;p++){let x=h.getX(p);fo.fromBufferAttribute(u,x),dd(fo,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,g=d;p<g;p++)fo.fromBufferAttribute(u,p),dd(fo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dd(i,t,e,n,s,r,a){let o=Th.distanceSqToPoint(i);if(o<e){let l=new L;Th.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ca=class extends xn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,d=(a-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new At;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(on(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(on(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ha=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ah=class extends ha{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var po=new L,vc=new ru,yc=new ru,_c=new ru,Eh=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(po.subVectors(s[0],s[1]).add(s[0]),h=po);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(po.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=po),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),vc.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,p,g,x),yc.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,p,g,x),_c.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,p,g,x)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),yc.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),_c.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(vc.calc(l),yc.calc(l),_c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zv(i,t){let e=1-i;return e*e*t}function Fv(i,t){return 2*(1-i)*i*t}function kv(i,t){return i*i*t}function Jr(i,t,e,n){return zv(i,t)+Fv(i,e)+kv(i,n)}function Bv(i,t){let e=1-i;return e*e*e*t}function Ov(i,t){let e=1-i;return 3*e*e*i*t}function Vv(i,t){return 3*(1-i)*i*i*t}function Hv(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return Bv(i,t)+Ov(i,e)+Vv(i,n)+Hv(i,s)}var Bo=class extends Yn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ch=class extends Yn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y),Kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends Yn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rh=class extends Yn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Yn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ph=class extends Yn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(pd(o,l.x,h.x,c.x,u.x),pd(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},md=Object.freeze({__proto__:null,ArcCurve:Ah,CatmullRomCurve3:Eh,CubicBezierCurve:Bo,CubicBezierCurve3:Ch,EllipseCurve:ha,LineCurve:Oo,LineCurve3:Rh,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Ph,SplineCurve:Ho}),Ih=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new md[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new md[s.type]().fromJSON(s))}return this}},Lh=class extends Ih{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Oo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vo(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Bo(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new ha(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Dh=class i extends he{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,u=new L,f=new ct,d=new L,p=new L,g=new L,x=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-x,d.z=m*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-x,d.z=m*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let y=0;y<=e;y++){let M=n+y*c*s,_=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*T,a.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),o.push(f.x,f.y);let E=l[3*w+0]*_,R=l[3*w+1],b=l[3*w+0]*T;h.push(E,R,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,T=_,w=_+t.length,E=_+t.length+1,R=_+1;r.push(T,w,R),r.push(E,R,w)}this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("uv",new Gt(o,2)),this.setAttribute("normal",new Gt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ua=class i extends Dh{constructor(t=1,e=1,n=4,s=8){let r=new Lh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},yr=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new L,c=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Es=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],p=0,g=[],x=n/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function y(){let _=new L,T=new L,w=0,E=(e-t)/n;for(let R=0;R<=r;R++){let b=[],S=R/r,P=S*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,V=D*l+o,$=Math.sin(V),U=Math.cos(V);T.x=P*$,T.y=-S*n+x,T.z=P*U,u.push(T.x,T.y,T.z),_.set($,E,U).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-S),b.push(p++)}g.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=g[b][R],P=g[b+1][R],N=g[b+1][R+1],D=g[b][R+1];(t>0||b!==0)&&(c.push(S,P,D),w+=3),(e>0||b!==r-1)&&(c.push(P,N,D),w+=3)}h.addGroup(m,w,0),m+=w}function M(_){let T=p,w=new ct,E=new L,R=0,b=_===!0?t:e,S=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,x*S,0),f.push(0,S,0),d.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let V=N/s*l+o,$=Math.cos(V),U=Math.sin(V);E.x=b*U,E.y=x*S,E.z=b*$,u.push(E.x,E.y,E.z),f.push(0,S,0),w.x=$*.5+.5,w.y=U*.5*S+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let D=T+N,V=P+N;_===!0?c.push(V,V+1,D):c.push(V+1,V,D),R+=3}h.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Go=class i extends Es{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wo=class i extends he{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],u=t,f=(e-t)/s,d=new L,p=new ct;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let m=r+x/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}u+=f}for(let g=0;g<s;g++){let x=g*(n+1);for(let m=0;m<n;m++){let y=m+x,M=y,_=y+n+1,T=y+n+2,w=y+1;o.push(M,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qo=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new L,f=new L,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let y=[],M=m/n,_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(w+_,1-M),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=c[m][y+1],_=c[m][y],T=c[m+1][y],w=c[m+1][y+1];(m!==0||a>0)&&d.push(M,_,w),(m!==n-1||l<Math.PI)&&d.push(_,T,w)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xo=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let g=p/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(p/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,x=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;a.push(g,x,y),a.push(x,m,y)}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sn=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function mo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _r=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uh=class extends _r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:r=t,o=2*e-n;break;case lf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case of:a=t,l=2*n-e;break;case lf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,x=g*p,m=-f*x+2*f*g-f*p,y=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*p+1,M=(-1-d)*x+(1.5+d)*g+.5*p,_=d*x-d*g;for(let T=0;T!==o;++T)r[T]=m*a[c+T]+y*a[h+T]+M*a[l+T]+_*a[u+T];return r}},Nh=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},zh=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case rh:e=this.InterpolantFactoryMethodLinear;break;case Ol:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gv(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ol,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=rh;var Cs=class extends ii{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=bo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends ii{};Fh.prototype.ValueTypeName="color";var kh=class extends ii{};kh.prototype.ValueTypeName="number";var Bh=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)ve.slerpFlat(r,0,a,h-o,a,h,l);return r}},Yo=class extends ii{InterpolantFactoryMethodLinear(t){return new Bh(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ii{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=bo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends ii{};Oh.prototype.ValueTypeName="vector";var gd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},Wv=new Vh,fa=class{constructor(t){this.manager=t!==void 0?t:Wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hh=class extends fa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=gd.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=na("img");function l(){c(),gd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){c(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var ss=class extends fa{constructor(t){super(t)}load(t,e,n,s){let r=new xn,a=new Hh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},da=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Mc=new At,xd=new L,vd=new L,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gh=class extends pa{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=wo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Zo=class extends da{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},yd=new At,Xr=new L,bc=new L,Wh=class extends pa{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),bc.copy(n.position),bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bc),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd)}},$o=class extends da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qh=class extends pa{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jo=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ko=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=_d();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function _d(){return performance.now()}var au="\\[\\]\\.:\\/",qv=new RegExp("["+au+"]","g"),ou="[^"+au+"]",Xv="[^"+au.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",ou),Zv=/(WCOD+)?/.source.replace("WCOD",Xv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Kv=new RegExp("^"+Yv+Zv+$v+Jv+"$"),jv=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qv,"")}static parseTrackName(t){let e=Kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Xh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oy=new Float32Array(1);var jo=class extends bh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var il={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Qv=new pr(-1,1,1,-1,0,1),lu=class extends he{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},ty=new lu,os=class{constructor(t){this._mesh=new oe(ty,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Qv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Sr=class extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mr.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new os(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xa=class extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sl=class extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var rl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sr(il),this.copyPass.material.blending=ui,this.clock=new Ko}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(a instanceof xa?n=!0:a instanceof sl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var al=class extends Un{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Gd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wr=class i extends Un{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,a,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Je(r,a,{type:vn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Je(r,a,{type:vn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Gd;this.highPassUniforms=Mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=il;this.copyUniforms=Mr.clone(c.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Mo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new bt,this.oldClearAlpha=1,this.basic=new pi,this.fsQuad=new os(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};wr.BlurDirectionX=new ct(1,0);wr.BlurDirectionY=new ct(0,1);var Tr=(i,t=0,e=1)=>i<t?t:i>e?e:i,Wd=(i,t,e)=>(e=Tr((e-i)/(t-i)),e*e*(3-2*e)),qd=async i=>new Response((await(await fetch(i)).blob()).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ol="fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))",Xd=(i,t,e,n)=>{let s=new he,[r,a,o,l,h]=t.o,c=(u,f,d,p)=>new xe(new u(i,f,t.v*d),d,!0);return s.setAttribute("position",c(Int16Array,r,n)),s.setAttribute("uv",c(Uint16Array,a,2)),s.setAttribute("normal",c(Int8Array,o,4)),h!=null&&s.setAttribute("aSw",c(Uint8Array,l,2)),s.setIndex(new xe(new Uint16Array(i,h??l,t.i),1)),s.boundingSphere=new wn(new L,1.8),s.userData.sc=e,s},Yd={initTrees(){Et.uN0={value:Math.max(26,this.q.nr*.55)},Et.uN1={value:Math.max(60,this.q.nr*1.55)},this.nearPos=new L(1e9,0,0),this.rockPos=new L(1e9,0,0),this.treeP=this.loadNature()},async loadNature(){let i=new ss,t=async(f,d)=>{let p=await i.loadAsync("tex/"+f+".webp");return p.flipY=!1,p.anisotropy=4,p.colorSpace=d?Ze:Wn,p.premultiplyAlpha=!1,p},[e,n,s,r,a,o,l,h,c,u]=await Promise.all([qd("data/trees.bin"),fetch("data/trees.json").then(f=>f.json()),qd("data/rocks.bin"),fetch("data/rocks.json").then(f=>f.json()),t("tree_a",1),t("tree_n"),t("imp_a",1),t("imp_n"),t("scan_d",1),t("scan_n")]);this.tm=n,this.rmeta=r,Et.tTA={value:a},Et.tTN={value:o},Et.tIA={value:l},Et.tIN={value:h},Et.tSD={value:c},Et.tSN={value:u},Et.uTM={value:n.map(f=>new ge(f.w,f.ih,f.h,f.R))},Et.uSnowK={value:1},this.treeMats(a),this.trees=[0,1].map(f=>n.map(d=>{let p=new is(Xd(e,d.l[f],d.h*1.1,3),f?this.midMat:this.nearMat,f?170:70);return p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,p.userData.keep=1,p.count=0,p.customDepthMaterial=this.treeD,p}));{let f=[],d=[],p=[],g=[],x=[[.1,-.34],[.34,-.2],[.62,.05],[.95,.15],[1.35,.1],[1.95,-.1]],m=14;for(let _=0;_<x.length;_++)for(let T=0;T<=m;T++){let w=T/m*6.2832,E=1+.16*Math.sin(w*2+1)+.09*Math.sin(w*5),[R,b]=x[_],S=x[Math.min(_+1,x.length-1)],P=x[Math.max(_-1,0)],N=(S[1]-P[1])/(S[0]-P[0]);f.push(Math.sin(w)*R*E,b*(.85+.35*Math.sin(w+2)),Math.cos(w)*R*E);let D=new L(-Math.sin(w)*N,1,-Math.cos(w)*N).normalize();d.push(D.x,D.y,D.z),g.push(0)}for(let _=0;_<x.length-1;_++)for(let T=0;T<m;T++){let w=_*(m+1)+T;p.push(w,w+m+1,w+1,w+1,w+m+1,w+m+2)}let y=new he;y.setAttribute("position",new Gt(f,3)),y.setAttribute("normal",new Gt(d,3)),y.setAttribute("dye",new Gt(g,1)),y.setIndex(p);let M=Ar({KICK:1,WELL:1},_=>{_.vertexShader=_.vertexShader.replace("vW=(modelMatrix*vec4(transformed,1.)).xyz;","vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),_.fragmentShader=_.fragmentShader.replace("piste=1.;m.g=0.;","piste=0.;m.g=0.;")});this.wells=new is(y,M,90),this.wells.receiveShadow=!0,this.wells.frustumCulled=!1,this.wells.userData.keep=1}this.rockMat=cn(new sn({roughness:.9}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 gpl;varying vec2 vR;varying vec3 vP;varying vec3 vN;varying float vG;varying float vB;uniform sampler2D uMask;uniform float uS;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec3 o=instanceMatrix[3].xyz;vP=(instanceMatrix*vec4(transformed,1.)).xyz;vG=vP.y-o.y-dot(gpl,vP.xz-o.xz);vR=uv;vN=normalize(mat3(instanceMatrix)*objectNormal);vB=texture2D(uMask,vP.xz/uS+.5).a;}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vR;varying vec3 vP;varying vec3 vN;varying float vG;varying float vB;uniform sampler2D tSD,tSN,uNoise,uBump,uSnN;uniform float uNight;`).replace("#include <normal_fragment_maps>",`{vec3 d=texture2D(tSD,vR).rgb,n=texture2D(tSN,vR).xyz;vec2 k=n.xy*2.-1.;
 vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(vR),s1=dFdy(vR);vec3 N=normal,q1p=cross(q1,N),q0p=cross(N,q0),Tg=q1p*s0.x+q0p*s1.x,Bg=q1p*s0.y+q0p*s1.y;float dt=max(dot(Tg,Tg),dot(Bg,Bg)),sc=dt==0.?0.:faceDirection*inversesqrt(dt);
 normal=normalize(-(Tg*k.x-Bg*k.y)*sc*1.1+N);
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 z1=texture2D(uNoise,vP.xz*.09+vP.y*.05),z2=texture2D(uNoise,vP.xz*.6);
 float sn=smoothstep(.50,.68,mix(vN.y,wn.y,.55)+(z1.x-.5)*.42+(z2.y-.5)*.22);sn=max(sn,smoothstep(.34,.02,vG+(z1.y-.5)*.5+(z2.x-.5)*.16));
 float dr=smoothstep(.62,.9,vN.x*.45+vN.y*.6+(z2.x-.5)*.5)*.5;sn=max(sn,dr*smoothstep(.45,.6,z1.z*.2+z2.y*.8));
 d*=.82+.45*z1.x;d=mix(d,vec3(dot(d,vec3(.33))),.25);
 diffuseColor.rgb=mix(d*n.z,vec3(.91,.94,.97),sn);roughnessFactor=mix(.88,.62,sn);
 vec3 sb=vec3(texture2D(uBump,vP.xz*.31).xy-.5,0.);vec3 ws=normalize(mix(vN,vec3(0.,1.,0.),.35)+vec3(sb.x,0.,sb.y)*.5);normal=normalize(mix(normal,(viewMatrix*vec4(ws,0.)).xyz,sn*.8));gSn=sn;}`).replace("void main() {",`float gSn;
void main() {`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB;reflectedLight.indirectDiffuse*=mix(.72,1.,smoothstep(0.,1.6,vG));`)}),this.rockG=r.map(f=>f.l.map(d=>Xd(s,{...d,o:[d.o[0],d.o[1],d.o[2],d.o[3]]},f.s,4)))},treeMats(i){let t=!this.q.L?.ssr,e=s=>cn(new sn({alphaToCoverage:t,alphaTest:.4,side:Oe,roughness:.82}),r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aSw;uniform float uTime,uWind,uS;uniform sampler2D uMask;varying vec2 vT;varying float vAo,vD,vB,vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;vT=uv;vAo=aSw.x;vD=distance(cameraPosition.xz,ip.xz);vTn=fract(ip.x*3.17+ip.z*1.31);vB=texture2D(uMask,ip.xz/uS+.5).a;float w=sin(uTime*1.1+ip.x*.1+ip.z*.07)*.6+sin(uTime*2.7+aSw.y*7.+ip.x+position.x*9.)*.4;transformed.x+=w*aSw.y*aSw.y*.010*uWind;transformed.y+=sin(uTime*2.1+position.z*12.+ip.z)*aSw.y*.0022*uWind;}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
#define LOD${s}
varying vec2 vT;varying float vAo,vD,vB,vTn;uniform sampler2D tTA,tTN;uniform float uN0,uN1,uSnowK;vec4 gT;float gAo;`).replace("#include <map_fragment>",`{vec4 a=texture2D(tTA,vT);gT=texture2D(tTN,vT);vec2 tw=fwidth(vT)*vec2(2048.,1024.);float ml=max(0.,.5*log2(max(dot(tw,tw)*.5,1e-6)));a.a*=1.+ml*.30;
 #ifdef LOD0
 float fd=1.-smoothstep(uN0-7.,uN0,vD);
 #else
 float fd=smoothstep(uN0-7.,uN0,vD)*(1.-smoothstep(uN1-12.,uN1,vD));if(${ol}<1.-smoothstep(uN0-7.,uN0,vD))discard;
 #endif
 #ifdef LOD0
 if(${ol}>=fd)discard;
 #else
 if(${ol}>=1.-smoothstep(uN1-12.,uN1,vD))discard;
 #endif
 float top=step(vT.y,.5),sn=smoothstep(.22,.62,gT.b*uSnowK)*mix(1.,gl_FrontFacing?1.:.12,top);
 vec3 c=a.rgb*mix(vec3(.80,.92,.95),vec3(1.12,1.06,.92),vTn);c=mix(c,vec3(.84,.88,.93),sn);diffuseColor=vec4(c,a.a);gAo=vAo*mix(.45,1.,gT.a);}`).replace("#include <normal_fragment_begin>","float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(normalize(vNormal)+vec3((gT.xy*2.-1.)*.42,0.));vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*mix(.35,1.,gAo);reflectedLight.directSpecular*=.15*vB;reflectedLight.indirectDiffuse*=gAo;reflectedLight.indirectSpecular*=gAo*.4;`)});this.nearMat=e(0),this.midMat=e(1),this.nearMat.customProgramCacheKey=()=>"tree0"+t,this.midMat.customProgramCacheKey=()=>"tree1"+t,this.treeD=new xr({depthPacking:tl,map:i,alphaTest:.3,side:Oe});let n=`attribute vec4 ins;attribute vec2 ins2;uniform vec4 uTM[6];
void impo(vec3 toC,float el,out vec3 rt,out vec3 up,out vec3 fw,out vec3 off,out vec3 cell){vec4 tm=uTM[int(ins2.x)];float az=atan(toC.x,toC.z);fw=normalize(vec3(toC.x,0.,toC.z));rt=vec3(fw.z,0.,-fw.x);vec3 dv=el>.5?normalize(fw*.79+vec3(0.,.613,0.)):fw;up=cross(dv,rt);fw=dv;
off=vec3(0.,tm.z*.5,0.)*ins.w+(rt*position.x*tm.x+up*position.y*tm.y)*ins.w;float f=mod((az-ins2.y)/6.2831853*8.+16.,8.);cell=vec3(floor(f),fract(f),el);}`;this.bbMat=cn(new sn({alphaToCoverage:t,alphaTest:.35,roughness:.85,side:Oe}),s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${n}
uniform float uN1,uS;uniform sampler2D uMask;varying float vB,vD,vTn;varying vec2 vQ;varying vec3 vRt,vUp,vFw;varying vec4 vC;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec3 tc=cameraPosition-ins.xyz;vD=length(tc.xz);float el=step(.33,tc.y/max(vD,1.));vec3 off,cc;impo(tc,el,vRt,vUp,vFw,off,cc);vC=vec4(cc,ins2.x);vQ=uv;vTn=fract(ins.x*3.17+ins.z*1.31);vec3 transformed=vD<uN1-14.?vec3(0.,-1e5,0.):ins.xyz+off;vB=texture2D(uMask,ins.xz/uS+.5).a;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vB,vD,vTn;varying vec2 vQ;varying vec3 vRt,vUp,vFw;varying vec4 vC;uniform sampler2D tIA,tIN;uniform float uN1,uSnowK;vec4 gT;`).replace("#include <map_fragment>",`{if(${ol}<1.-smoothstep(uN1-12.,uN1,vD))discard;
 vec2 q=vec2(clamp(vQ.x,.012,.988),clamp(1.-vQ.y,.006,.994));float r=(floor(vC.w+.5)+q.y)/6.,k=floor(vC.x+.5),b=vC.z*8.;
 vec2 u0=vec2((k+b+q.x)/16.,r),u1=vec2((mod(k+1.,8.)+b+q.x)/16.,r);vec2 gx=dFdx(vQ)*vec2(.0625,-.16667),gy=dFdy(vQ)*vec2(.0625,-.16667);float w=smoothstep(.22,.78,vC.y);
 vec4 a0=textureGrad(tIA,u0,gx,gy),a1=textureGrad(tIA,u1,gx,gy),a=mix(a0,a1,w);a.rgb=mix(a0.rgb*a0.a,a1.rgb*a1.a,w)/max(a.a,.02);gT=mix(textureGrad(tIN,u0,gx,gy),textureGrad(tIN,u1,gx,gy),w);
 vec2 tw=fwidth(vQ)*vec2(128.,256.);float ml=max(0.,.5*log2(max(dot(tw,tw)*.5,1e-6)));a.a*=1.15+ml*.26;
 float sn=smoothstep(.22,.62,gT.b*uSnowK);vec3 c=a.rgb*mix(vec3(.80,.92,.95),vec3(1.12,1.06,.92),vTn);c=mix(c,vec3(.84,.88,.93),sn);diffuseColor=vec4(c,a.a);}`).replace("#include <normal_fragment_begin>","float faceDirection=1.;vec2 nk=gT.xy*2.-1.;vec3 wN=normalize(vRt*nk.x+vUp*nk.y+vFw*sqrt(max(1.-dot(nk,nk),.05)));vec3 normal=normalize((viewMatrix*vec4(wN,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{float ao=mix(.3,1.,gT.a);reflectedLight.directDiffuse*=vB*mix(.4,1.,ao);reflectedLight.indirectDiffuse*=ao;reflectedLight.directSpecular*=0.;reflectedLight.indirectSpecular*=.3;}`)}),this.bbMat.customProgramCacheKey=()=>"imp"+t,this.bbD=new xr({depthPacking:tl,alphaTest:.35,side:Oe}),this.bbD.defines={USE_UV:""},this.bbD.onBeforeCompile=s=>{Object.assign(s.uniforms,Et),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${n}
uniform vec3 uRid,uSun;varying vec2 vI;`).replace("#include <begin_vertex>","vec3 rt,up,fw,off,cc;impo(uSun,step(.33,uSun.y),rt,up,fw,off,cc);vI=vec2((cc.x+step(.5,cc.y)+cc.z*8.+clamp(uv.x,.01,.99))/16.,(ins2.x+1.-uv.y)/6.);vec3 transformed=distance(uRid.xz,ins.xz)<62.?vec3(0.,-1e5,0.):ins.xyz+off;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vI;uniform sampler2D tIA;`).replace("#include <map_fragment>","diffuseColor.a=texture2D(tIA,vI).a;")},this.pg=new es(1,1)},cell(i,t){let e=i*64+t,n=this.cells.get(e);if(n)return n;let s=128,r=-this.hd+i*s,a=-this.hd+t*s,o=this.q.tstep>8?25:this.q.tstep>7?30:32,l=s/o,h=[],c=this.N,u=-1e9,f=1e9;for(let d=0;d<o;d++)for(let p=0;p<o;p++){let g=i*o+p,x=t*o+d,m=r+(p+mi(g,x,1))*l,y=a+(d+mi(g,x,2))*l,M=this.samp(this.mf,m,y);if(M<.05)continue;let _=yn(m/26+7,y/26)*.62+yn(m/9+50,y/9)*.38,T=Wd(.44,.66,_+M*.12),w=M*(.02+.62*T);if(mi(g,x,3)>w)continue;let E=Tr((m+this.hd)/this.S*c|0,0,c-1),R=Tr((y+this.hd)/this.S*c|0,0,c-1);if(this.clr[R*c+E]||this.mp[R*c+E]>70)continue;let b=this.grad(m,y);if(b[0]*b[0]+b[1]*b[1]>.95)continue;let S=this.base(m,y),P=Tr((Et.uTreeY.value-S)/240+.45,.42,1),N=mi(g,x,4),D=mi(g,x,5),V=Wd(.35,.95,T*M*1.25),$=N<.18+.62*V?D<.4?0:D<.68?1:2:D<.42?3:D<.72?4:5,U=mi(g,x,6),K=($<3?($?.72:.6)+U*.3:U<.24?.32+U*1.4:.86+U*.5)*P;h.push(m,S-.12,y,K,$,mi(g,x,7)*6.2832),u=Math.max(u,S),f=Math.min(f,S)}if(n={a:new Float32Array(h),n:h.length/6,mesh:null},n.n){let d=new Jo,p=new jo(n.a,6);d.index=this.pg.index,d.setAttribute("position",this.pg.attributes.position),d.setAttribute("uv",this.pg.attributes.uv),d.setAttribute("normal",this.pg.attributes.normal),d.setAttribute("ins",new ra(p,4,0)),d.setAttribute("ins2",new ra(p,2,4)),d.instanceCount=n.n,d.boundingSphere=new wn(new L(r+64,(u+f)/2+8,a+64),104+(u-f)/2);let g=new oe(d,this.bbMat);g.castShadow=!0,g.customDepthMaterial=this.bbD,g.matrixAutoUpdate=!1,this.g.add(g),n.mesh=g}return this.cells.set(e,n),n},updateTrees(i){if(!this.trees)return;if(this.wells.parent!=this.g){for(let w of this.trees)for(let E of w)this.g.add(E);this.g.add(this.wells),this.nearPos.x=1e9}let t=this.q.far,e=128,n=this.S/e,s=(i.x+this.hd)/e,r=(i.z+this.hd)/e,a=Et.uN1.value,o=Et.uN0.value,l=0,h=this.boot?1e9:1,c=[];for(let w=0;w<n;w++)for(let E=0;E<n;E++){let R=Math.hypot(E+.5-s,w+.5-r)*e,b=this.cells.get(E*64+w);R<t?b?b.mesh&&(b.mesh.visible=!0,b.mesh.geometry.instanceCount=R>900?Math.ceil(b.n*.62):b.n):c.push([R,E,w]):b?.mesh&&(b.mesh.visible=!1)}c.sort((w,E)=>w[0]-E[0]);for(let[,w,E]of c){if(l++>=h)break;this.cell(w,E)}if(this.updateRocks(i),this.nearPos.distanceTo(i)<4&&!l)return;this.nearPos.copy(i);let u=[],f=Math.ceil((a+5)/e);for(let w=Math.floor(r-f);w<=r+f;w++)for(let E=Math.floor(s-f);E<=s+f;E++){if(E<0||w<0||E>=n||w>=n)continue;let R=this.cells.get(E*64+w);if(R)for(let b=0;b<R.a.length;b+=6){let S=Math.hypot(R.a[b]-i.x,R.a[b+2]-i.z);S<a+5&&u.push([S,R.a,b])}}u.sort((w,E)=>w[0]-E[0]);let d=new At,p=new pn,g=new ve,x=new L,m=new L,y=new L(0,1,0),M=new L,_=[new Array(6).fill(0),new Array(6).fill(0)],T=0;for(let[w,E,R]of u){let b=E[R+4],S=E[R+3],P=S*this.tm[b].h*1.1;g.setFromEuler(p.set(.03*Math.sin(E[R]*3.7),E[R+5],.03*Math.sin(E[R+2]*2.9))),d.compose(x.set(E[R],E[R+1],E[R+2]),g,m.set(P,P,P));let N=this.trees[0][b],D=this.trees[1][b];if(w<o+5&&_[0][b]<N.instanceMatrix.count&&N.setMatrixAt(_[0][b]++,d),w>o-12&&_[1][b]<D.instanceMatrix.count&&D.setMatrixAt(_[1][b]++,d),w<60&&T<90){let V=this.grad(E[R],E[R+2],1.2),$=.55+S*.5;g.setFromUnitVectors(y,M.set(-V[0],1,-V[1]).normalize()),this.wells.setMatrixAt(T++,d.compose(x.set(E[R],E[R+1]+.13,E[R+2]),g,m.set($,$,$)))}}for(let w of[0,1])this.trees[w].forEach((E,R)=>{E.count=_[w][R],E.visible=E.count>0,E.instanceMatrix.needsUpdate=!0});this.wells.count=T,this.wells.instanceMatrix.needsUpdate=!0},hitTree(i,t,e,n){let s=Math.floor((i+this.hd)/128),r=Math.floor((e+this.hd)/128);for(let a=s-1;a<=s+1;a++)for(let o=r-1;o<=r+1;o++){let l=this.cells.get(a*64+o);if(!l||a<0||o<0)continue;let h=l.a;for(let c=0;c<h.length;c+=6){let u=h[c]-i,f=h[c+2]-e,d=h[c+3]<.6?n*.6:n;if(u*u+f*f<d*d&&t<h[c+1]+h[c+3]*this.tm[h[c+4]].h*.8)return[u,f]}}return null},addRock(i,t,e,n,s,r,a=.5,o=1){let l=this.grad(t,e,2),h=this.base(t,e),c=this.rmeta[i],u=new ve().setFromUnitVectors(new L(0,1,0),new L(-l[0]*a,1,-l[1]*a).normalize()),f=new At;u.multiply(new ve().setFromAxisAngle(new L(0,1,0),n));let d=s*c.s;f.compose(new L(t,h-r*c.hi[1]*s,e),u,new L(d,d,d));let p=c.hi[0]-c.lo[0],g=c.hi[2]-c.lo[2],x=(c.hi[0]+c.lo[0])/2,m=(c.hi[2]+c.lo[2])/2,y=Math.max(1,Math.round(p/g)),M=h+(1-r)*c.hi[1]*s*.8,_=new L;if(this.rk.push({t:i,M:f,x:t,z:e,g:l,r:Math.max(p,c.hi[1])*s}),o)for(let T=0;T<y;T++){_.set(x+((T+.5)/y-.5)*p*.86,0,m).multiplyScalar(1/c.s).applyMatrix4(f);let w=(_.x+1024>>5)*4096+(_.z+1024>>5);this.bl.has(w)||this.bl.set(w,[]),this.bl.get(w).push([_.x,0,_.z,Math.min(g,p/y)*.44*s,M])}this.mark(t,e,Math.max(p,g)*s*.42+1)},placeRocks(){this.bl=new Map,this.rk=[];let i=0,t=s=>mi(i,77,s);for(let[s,r,a,o,l,h]of this.park.crags||[]){let c=Math.max(2,Math.round(o/12));for(let f=0;f<c;f++){i++;let d=((f+.5)/c-.5)*2.1+(t(1)-.5)*.35,p=s+h*Math.cos(d)*a*(.62+t(2)*.16),g=r+Math.sin(d)*o*.72,x=t(3)<.62;this.addRock(x?0:1,p,g,Math.atan2(h*Math.cos(d),Math.sin(d)*.6)+(t(4)-.5)*.5,(x?.62:.52)*l*(.62+t(5)*.55)/8,.2+t(6)*.14,.3)}let u=3+Math.round(t(7)*3);for(let f=0;f<u;f++){i++;let d=(t(1)-.5)*2.4,p=1+t(2)*.28;this.addRock(2+(t(3)<.5?1:0),s+h*Math.cos(d)*a*p,r+Math.sin(d)*o*p,t(4)*6.28,.55+t(5)**2*1.5,.34+t(6)*.22)}}for(let[s,r,a,o,l,h]of this.park.rocks||[])this.addRock(s,r,a,o,l,h??.3);if(this.park.crags||this.id=="nightshift")return;let e=21,n=this.hw+90;for(let s=-this.L+30;s<this.L+40;s+=e)for(let r=-n;r<n;r+=e){i++;let a=r+(t(1)-.5)*e,o=s+(t(2)-.5)*e;if(this.samp(this.mp,a,o)>.1)continue;let l=this.grad(a,o,4),h=Math.hypot(...l);if(h<.46||yn(a/45+9,o/45)<.5||t(3)>.55)continue;let c=this.N,u=Tr((a+this.hd)/this.S*c|0,2,c-3),f=Tr((o+this.hd)/this.S*c|0,2,c-3);if(this.clr[f*c+u]||this.gy&&Math.abs(a-this.gy(o))<24)continue;let d=h>.75&&t(4)<.4;this.addRock(d?t(5)<.6?0:1:2+(t(5)<.5?1:0),a,o,d?Math.atan2(-l[0],-l[1])+(t(6)-.5)*.6:t(6)*6.28,d?.35+t(7)*.4:.6+t(7)**2*1.5,d?.25:.34+t(8)*.2,d?.35:.6)}},buildRocks(){this.rockPos.x=1e9;let i=this.rmeta.map((t,e)=>this.rk.filter(n=>n.t==e));this.rm3=[],i.forEach((t,e)=>{if(t.length)for(let n of[0,1]){let s=this.rockG[e][n],r=new he;for(let l in s.attributes)r.setAttribute(l,s.attributes[l]);r.setIndex(s.index);let a=new vr(new Float32Array(t.length*2),2);r.setAttribute("gpl",a);let o=new is(r,this.rockMat,t.length);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.g.add(o),this.rm3.push({m:o,L:t,l:n,gp:a})}})},updateRocks(i){if(!(!this.rm3||this.rockPos.distanceTo(i)<9)){this.rockPos.copy(i);for(let{m:t,L:e,l:n,gp:s}of this.rm3){let r=0;for(let a of e){let o=Math.hypot(a.x-i.x,a.z-i.z);o<45+a.r*9==!n&&o<900&&(t.setMatrixAt(r,a.M),s.setXY(r++,a.g[0],a.g[1]))}t.count=r,t.visible=r>0,t.instanceMatrix.needsUpdate=s.needsUpdate=!0}}},hitRock(i,t,e){if(!this.bl)return null;for(let n=-1;n<2;n++)for(let s=-1;s<2;s++){let r=this.bl.get(((i+1024>>5)+n)*4096+(e+1024>>5)+s);if(r)for(let a of r){let o=a[0]-i,l=a[2]-e;if(o*o+l*l<a[3]*a[3]&&t<a[4])return[o,l]}}return null}};var Ve=(i,t,e)=>new L(i,t,e),cu=(i,t=0,e=1)=>i<t?t:i>e?e:i,hu=Ve(0,1,0),st={paint:[0,.15,.42,0],steel:[0,.7,.36,0],galv:[0,.6,.55,.35],plast:[0,0,.3,0],pad:[0,0,.6,.25],wood:[1,0,.85,.5],conc:[0,0,.9,.6],snow:[0,0,.8,1],dark:[0,0,.7,0],glass:[0,0,.08,-1]},ue=i=>{let t=new bt(i);return[t.r,t.g,t.b]},va=ue(1054766),Nn=ue(1382171),Se=ue(4870230),gi=ue(8752274),uu=ue(11736079),p_=ue(12166284),Ps=[.87,.9,.94],Er=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.m=[],this.i=[],this.M=null}v(t,e,n,s,r,a){return this.M&&(t=t.clone().applyMatrix4(this.M),e=e.clone().transformDirection(this.M)),this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(...n),this.u.push(s,r),this.m.push(...a),this.p.length/3-1}quad(t,e,n,s,r,a,o=0,l=0,h=0,c){let u=e.clone().sub(t),f=s.clone().sub(t),d=c||u.clone().cross(f).normalize(),p=u.length(),g=f.length(),x=h?[[l,o],[l,o+p],[l+g,o+p],[l+g,o]]:[[o,l],[o+p,l],[o+p,l+g],[o,l+g]],m=[t,e,n,s].map((y,M)=>this.v(y,d,r,...x[M],a));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}box(t,e,n,s,r,a,o,l,h={}){let c=Math.min(h.b??.012,t*.3,e*.3,n*.3),u=h.r?new At().makeRotationFromEuler(new pn(...h.r)):null,f=(M,_,T)=>{let w=Ve(M,_,T);return u&&w.applyMatrix4(u),w.add(Ve(s,r,a))},d=t/2,p=e/2,g=n/2,x=h.rot||0,m=s*.37+a*.21,y=(M,_)=>this.quad(f(...M[0]),f(...M[1]),f(...M[2]),f(...M[3]),o,l,m,r,_);if(y([[-d+c,-p+c,g],[d-c,-p+c,g],[d-c,p-c,g],[-d+c,p-c,g]],x),y([[d-c,-p+c,-g],[-d+c,-p+c,-g],[-d+c,p-c,-g],[d-c,p-c,-g]],x),y([[d,-p+c,g-c],[d,-p+c,-g+c],[d,p-c,-g+c],[d,p-c,g-c]],x),y([[-d,-p+c,-g+c],[-d,-p+c,g-c],[-d,p-c,g-c],[-d,p-c,-g+c]],x),y([[-d+c,p,g-c],[d-c,p,g-c],[d-c,p,-g+c],[-d+c,p,-g+c]],x),y([[-d+c,-p,-g+c],[d-c,-p,-g+c],[d-c,-p,g-c],[-d+c,-p,g-c]],x),c>.003)for(let M of[-1,1])for(let _ of[-1,1]){let T=w=>M*_>0?w:[w[1],w[0],w[3],w[2]];y(T([[M*(d-c),_*p,-g+c],[M*(d-c),_*p,g-c],[M*d,_*(p-c),g-c],[M*d,_*(p-c),-g+c]]),1),y(T([[d-c,_*p,M*(g-c)],[-d+c,_*p,M*(g-c)],[-d+c,_*(p-c),M*g],[d-c,_*(p-c),M*g]]),0),y(T([[M*d,-p+c,_*(g-c)],[M*d,p-c,_*(g-c)],[M*(d-c),p-c,_*g],[M*(d-c),-p+c,_*g]].reverse()),1)}}bar(t,e,n,s,r={}){let a=r.n||8,o=typeof e=="number"?Array.from({length:a},(d,p)=>[Math.sin(-p/a*6.2832)*e,Math.cos(p/a*6.2832)*e]):e,l=typeof e=="number",h=t.map(d=>d.isVector3?d:Ve(...d)),c=h.map((d,p)=>{let g=h[Math.min(p+1,h.length-1)].clone().sub(h[Math.max(p-1,0)]).normalize(),x=(Math.abs(g.y)>.97?Ve(0,0,1):hu).clone().cross(g).normalize();return[d,x,g.clone().cross(x),g]}),u=(d,p)=>d[0].clone().addScaledVector(d[1],p[0]*(r.t?r.t(d[0]):1)).addScaledVector(d[2],p[1]),f=0;for(let d=0;d<o.length;d++){let p=o[d],g=o[(d+1)%o.length],x=Math.hypot(g[0]-p[0],g[1]-p[1]),m=0,y=[];c.forEach((M,_)=>{_&&(m+=M[0].distanceTo(c[_-1][0]));for(let[T,w]of[p,g].entries()){let E=l?w[0]:-(g[1]-p[1]),R=l?w[1]:g[0]-p[0],b=M[1].clone().multiplyScalar(E).addScaledVector(M[2],R).normalize();y.push(this.v(u(M,w),b,n,m,f+T*x,s))}});for(let M=0;M<c.length-1;M++){let _=M*2;this.i.push(y[_],y[_+2],y[_+1],y[_+1],y[_+2],y[_+3])}f+=x}if(r.cap!==0)for(let[d,p]of[[c[0],-1],[c[c.length-1],1]]){let g=d[3].clone().multiplyScalar(p),x=o.map(m=>this.v(u(d,m),g,n,m[0],m[1],s));for(let m=1;m<o.length-1;m++)p<0?this.i.push(x[0],x[m],x[m+1]):this.i.push(x[0],x[m+1],x[m])}}cyl(t,e,n,s,r,a,o,l,h=12,c=1){let u=[];for(let f=0;f<=h;f++){let d=f/h*6.2832,p=Ve(Math.sin(d),(t-e)/(r-s),Math.cos(d)).normalize();u.push(this.v(Ve(n+Math.sin(d)*t,s,a+Math.cos(d)*t),p,o,d*t,s,l),this.v(Ve(n+Math.sin(d)*e,r,a+Math.cos(d)*e),p,o,d*t,r,l))}for(let f=0;f<h;f++){let d=f*2;this.i.push(u[d],u[d+2],u[d+1],u[d+1],u[d+2],u[d+3])}if(c){let f=this.v(Ve(n,r,a),hu,o,0,0,l),d=[];for(let p=0;p<=h;p++){let g=p/h*6.2832;d.push(this.v(Ve(n+Math.sin(g)*e,r,a+Math.cos(g)*e),hu,o,Math.sin(g)*e,Math.cos(g)*e,l))}for(let p=0;p<h;p++)this.i.push(f,d[p],d[p+1])}}wheel(t,e,n,s,r,a,o,l=10){let h=[];for(let c=0;c<=l;c++){let u=c/l*6.2832,f=Ve(0,Math.cos(u),Math.sin(u));for(let d of[-1,1])h.push(this.v(Ve(n+d*e/2,s+f.y*t,r+f.z*t),f,a,0,0,o))}for(let c=0;c<l;c++){let u=c*2;this.i.push(h[u],h[u+1],h[u+2],h[u+1],h[u+3],h[u+2])}for(let c of[-1,1]){let u=Ve(c,0,0),f=[];for(let d=0;d<l;d++){let p=d/l*6.2832;f.push(this.v(Ve(n+c*e/2,s+Math.cos(p)*t,r+Math.sin(p)*t),u,a,0,0,o))}for(let d=1;d<l-1;d++)c>0?this.i.push(f[0],f[d],f[d+1]):this.i.push(f[0],f[d+1],f[d])}}mesh(t){let e=new he,n=(s,r,a)=>e.setAttribute(s,new Gt(r,a));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("buv",this.u,2),n("bm",this.m,4),e.setIndex(this.i),e.computeBoundingSphere(),new oe(e,t)}},Is=(i,t)=>i.slabs[Math.floor(t/200)]||=new Er,Zd={builtMat(){return this.bM?this.bM:(Et.tBT={value:null},new ss().load("tex/built.webp",i=>{i.wrapS=i.wrapT=Qi,i.anisotropy=8,i.premultiplyAlpha=!1,Et.tBT.value=i}),this.bM=cn(new sn({vertexColors:!0,side:Oe}),i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 buv;attribute vec4 bm;varying vec2 vU;varying vec4 vM;varying vec3 vWn;varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
vU=buv;vM=bm;
#ifdef USE_INSTANCING
vWn=mat3(instanceMatrix)*objectNormal;vWp=(instanceMatrix*vec4(transformed,1.)).xyz;
#else
vWn=objectNormal;vWp=transformed;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU;varying vec4 vM;varying vec3 vWn;varying vec3 vWp;uniform sampler2D tBT,uNoise;uniform float uNight;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
{vec4 w=texture2D(tBT,vU*vec2(.42,.42)),w2=texture2D(tBT,vU*vec2(.9,.31)+.37);float n=texture2D(uNoise,vWp.xz*.31+vWp.y*.27).x;
 metalnessFactor=vM.y;roughnessFactor=vM.z;
 if(vM.w<-.5){roughnessFactor=.08;vec2 g=fract(vU*vec2(.7,.9));float lit=step(.25,fract(sin(dot(floor(vWp.xz*.13),vec2(12.9,78.2)))*437.));totalEmissiveRadiance+=vec3(1.,.50,.17)*(.10+1.5*uNight)*lit*(.55+.45*smoothstep(0.,.6,g.y));}
 else{float wd=vM.x;vec3 pl=w.rgb*w.rgb;diffuseColor.rgb=mix(diffuseColor.rgb*(.72+.56*n),diffuseColor.rgb*pl*3.6*(.75+.5*n),wd);
 float sc=(w2.a-.5)*2.;diffuseColor.rgb*=1.+sc*.55*(1.-wd);roughnessFactor=clamp(roughnessFactor-sc*.35*(1.-wd)+(n-.5)*.2,.12,1.);
 // skis polish whatever faces up on steel and plastic
 float wear=smoothstep(.55,.95,vWn.y)*step(vM.z,.5)*(1.-wd)*step(vM.w,.01);float st=texture2D(uNoise,vec2(vU.y*3.1,vU.x*.13)).x;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.45,.48),wear*smoothstep(.42,.75,st)*.55);roughnessFactor=mix(roughnessFactor,.24,wear*.6);
 float sn=smoothstep(.55,.85,normalize(vWn).y+(n-.5)*.7)*max(vM.w,0.);sn=vM.w>.95?1.:smoothstep(.25,.5,sn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.93,.96),sn);roughnessFactor=mix(roughnessFactor,.7,sn);metalnessFactor*=1.-sn;}}`)}))},railMesh(i){let t=i.pts,e=t[0],n=Is(this,e[2]),s=Math.abs(Math.round(e[0]*7+e[2]*3)),r=(a,o=.05)=>{let l=this.railAt(i,cu(a,.02*i.len,.98*i.len)).p,h=this.base(l.x,l.z);l.y-h<.12||(n.bar([[l.x,l.y-o,l.z],[l.x,h-.5,l.z]],.045,Se,st.galv,{n:8}),n.cyl(.07,.07,l.x,l.y-o-.07,l.y-o-.03,l.z,Se,st.steel,8,0))};if(i.type=="box"){n.bar(t,[[-.3,-.035],[.3,-.035],[.27,-.3],[-.27,-.3]],va,st.paint),n.bar(t,[[-.27,0],[.27,0],[.27,-.035],[-.27,-.035]],s%2?ue(2303532):ue(13619922),st.plast);for(let a of[-1,1]){let o=t.map((l,h)=>{let c=t[Math.min(h+1,t.length-1)],u=t[Math.max(h-1,0)],f=Math.hypot(c[0]-u[0],c[2]-u[2]);return[l[0]+(c[2]-u[2])/f*.3*a,l[1]-.022,l[2]-(c[0]-u[0])/f*.3*a]});n.bar(o,.028,gi,st.steel,{n:8})}for(let a=0;a<=3;a++)r(a/3*i.len,.28)}else if(i.type=="ledge"){n.bar(t,[[-.42,0],[.42,0],[.42,-1.5],[-.42,-1.5]],ue(8027262),st.conc);for(let a of[-1,1]){let o=t.map((l,h)=>{let c=t[Math.min(h+1,t.length-1)],u=t[Math.max(h-1,0)],f=Math.hypot(c[0]-u[0],c[2]-u[2]);return[l[0]+(c[2]-u[2])/f*.41*a,l[1]-.012,l[2]-(c[0]-u[0])/f*.41*a]});n.bar(o,.03,Se,st.steel,{n:6})}}else if(i.type=="log"){let a=t.map(o=>[o[0],o[1]-.2,o[2]]);n.bar(a,.2,ue(9073760),st.wood,{n:12});for(let o=0;o<=2;o++)r((.1+.4*o)*i.len,.3)}else if(i.type=="rainbow"){let a=t.map((l,h)=>{let c=this.base(l[0],l[2]);return[l[0],Math.max(c-.3,l[1]-.95),l[2]]});n.bar(t.map(l=>[l[0],l[1]-.055,l[2]]),.055,va,st.paint,{n:12}),n.bar(a,.04,va,st.paint,{n:8});let o=Math.round(i.len/.62);for(let l=1;l<o;l++){let h=l/o*(t.length-1),c=Math.min(h|0,t.length-2),u=h-c,f=d=>[0,1,2].map(p=>d[c][p]+(d[c+1][p]-d[c][p])*u);n.bar([f(t),f(a)],.024,va,st.paint,{n:6,cap:0})}}else if(/kink|flatdown|up/.test(i.type)&&s%3||i.type=="s")n.bar(t.map(a=>[a[0],a[1]-.05,a[2]]),.05,s%2?gi:Se,st.steel,{n:12}),n.bar(t,[[-.05,-.06],[.05,-.06],[.16,-1.3],[-.16,-1.3]],s%2?va:Nn,st.paint);else{n.bar(t.map(o=>[o[0],o[1]-.055,o[2]]),.055,Nn,st.paint,{n:12});for(let[o,l]of[[t[0],t[1]],[t[t.length-1],t[t.length-2]]]){let h=Ve(o[0]-l[0],0,o[2]-l[2]).normalize(),c=o[1]-.055;n.bar([0,.4,.8,1.2,1.57].map(u=>[o[0]+h.x*Math.sin(u)*.26,c-(1-Math.cos(u))*.26,o[2]+h.z*Math.sin(u)*.26]).concat([[o[0]+h.x*.26,c-1.4,o[2]+h.z*.26]]),.055,Nn,st.paint,{n:12})}let a=Math.max(2,Math.round(i.len/3.6));for(let o=1;o<a;o++)r(o/a*i.len,.08)}},stairMesh(i){let t=Math.round(i.h/.17),e=Is(this,i.z),n=this.base(i.x,i.z),s=this.base(i.x,i.z+i.len);for(let r=0;r<t;r++){let a=i.z+(r+.5)/t*i.len,o=n+(s-n)*(r+1)/t+.1;e.box(i.w-1,.5,i.len/t+.02,i.x,o-.25,a,ue(8224640),st.conc,{b:.015})}},buildMasts(){this.lampP=[],this.lampH=null;let i=this.park.lamps||[];if(!i.length)return;let t=this.park.stairRails,e=[...this.park.sc.filter(l=>l.k=="jump"||l.k=="pipe"),...this.park.rails],n=[],s=[],r=[],a=[];for(let[l,h]of i){let c=Is(this,h),u=this.base(l,h),f=1e9,d=null;for(let y of e){let M=y.k=="pipe"?cu(h,y.z0,y.z1):y.z+(y.T||y.L||0)*.5,_=Math.hypot(y.x-l,M-h);_<f&&_>3&&(f=_,d=[y.x-l,M-h])}(!d||t)&&(d=[-Math.sign(l)||1,0]);let p=Math.atan2(d[0],d[1]),g=t?5.6:11.5+(l*7+h*3&3)*.6;if(c.M=new At().makeRotationY(p).setPosition(l,u,h),t)c.cyl(.09,.06,0,-.6,g,0,Nn,st.paint,10),c.bar([[0,g-.05,0],[0,g+.22,.35],[0,g+.25,.95]],.035,Nn,st.paint,{n:8}),c.box(.26,.09,.62,0,g+.24,1.15,Nn,st.paint);else{c.cyl(.17,.155,0,-.8,g*.52,0,Se,st.galv,14),c.cyl(.19,.19,0,g*.52-.12,g*.52+.06,0,Se,st.galv,14),c.cyl(.115,.1,0,g*.52,g+.25,0,Se,st.galv,12),c.box(3.5,.11,.11,0,g,.1,Se,st.galv),c.bar([[-1.1,g,.08],[0,g-.75,.05]],.028,Se,st.galv,{n:6}),c.bar([[1.1,g,.08],[0,g-.75,.05]],.028,Se,st.galv,{n:6}),c.box(.34,.5,.2,0,2.95,.22,gi,st.galv,{b:.02});for(let y=0;y<9;y++)c.box(.3,.025,.025,0,3.6+y*.36,-.2,Se,st.galv,{b:0});for(let y=0;y<4;y++){let M=y*Math.PI/2+.785;c.box(.5,2.05,.16,Math.sin(M)*.27,.95,Math.cos(M)*.27,uu,st.pad,{r:[0,M,0],b:.05})}for(let y of[.45,1.5])c.cyl(.375,.375,0,y,y+.06,0,ue(2232334),st.dark,12,0)}let x=t?1:4;for(let y=0;y<x;y++){let M=t?0:-1.38+y*.92,_=t?g+.185:g+.02,T=t?1.15:.3,w=t?1.571:.62,E=new At().makeRotationX(w).setPosition(M,_,T),R=c.M.clone();if(!t){c.M=R.clone().multiply(E),c.box(.72,.5,.1,0,0,0,Nn,st.paint,{b:.02});for(let D=0;D<5;D++)c.box(.62,.035,.07,0,-.19+D*.095,-.08,Se,st.galv,{b:0});c.box(.05,.28,.2,0,0,-.14,Se,st.galv,{b:0}),c.M=R}let b=t?.11:.32,S=t?.27:.21,P=n.length/3,N=R.clone().multiply(E);for(let[D,V]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let $=Ve(D*b,V*S,.054).applyMatrix4(N),U=Ve(0,0,1).transformDirection(N);n.push($.x,$.y,$.z),s.push(U.x,U.y,U.z),r.push((D*.5+.5)*(t?2:6),(V*.5+.5)*4)}a.push(P,P+1,P+2,P,P+2,P+3)}let m=Ve(0,g-.2,.7).applyMatrix4(c.M);this.lampP.push(m),c.M=null,this.mark(l,h,3)}let o=new he;o.setAttribute("position",new Gt(n,3)),o.setAttribute("normal",new Gt(s,3)),o.setAttribute("uv",new Gt(r,2)),o.setIndex(a),this.lampH=new oe(o,cn(new sn({color:10462892,roughness:.25,emissive:16769725,emissiveIntensity:0,defines:{USE_UV:""}}),l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>","{vec2 q=abs(fract(vUv)-.5);float c=smoothstep(.47,.40,max(q.x,q.y));diffuseColor.rgb*=.25+.75*c;totalEmissiveRadiance*=.12+.88*c;}")})),this.lampH.frustumCulled=!1,this.g.add(this.lampH)},towerMesh(i){let[t,e,n,s,r,a]=i,o=Is(this,n);o.M=new At().makeRotationY(r).setPosition(t,e,n);let l=(c,u,f,d)=>{let p=f*.42;o.box(.09,.16,p,c+.13,u,0,Se,st.galv,{b:.01});for(let g=0;g<f;g++){let x=(g-(f-1)/2)*.42;o.wheel(.17,.09,c,u-d*.12,x,Nn,st.dark,10),o.wheel(.06,.13,c,u-d*.12,x,gi,st.galv,6)}},h=(c,u,f,d)=>{for(let p of[-.17,.17])o.bar([[c,f,u+p],[c,d,u+p]],.018,Se,st.galv,{n:5,cap:0});for(let p=f+.2;p<d;p+=.34)o.box(.022,.022,.34,c,p,u,Se,st.galv,{b:0})};if(a){for(let c of[-1,1])o.box(.24,s+1.4,.24,c*2.75,(s+.15)/2-.55,0,Se,st.galv,{b:.02,rot:1}),o.box(.5,.06,.5,c*2.75,.02,0,Se,st.galv,{b:.01}),o.bar([[c*2.7,s-1.1,0],[c*1.7,s+.05,0]],.05,Se,st.galv,{n:6}),l(c*2.2,s-.05,3,-1),o.box(.52,1.7,.52,c*2.75,.75,0,uu,st.pad,{b:.07});o.box(6,.26,.22,0,s+.24,0,Se,st.galv,{b:.02}),h(2.95,0,1.6,s+.1)}else{o.cyl(.36,.27,0,-1.2,s-.25,0,Se,st.galv,16);for(let c of[s*.48])o.cyl(.36,.36,0,c-.07,c+.07,0,Se,st.galv,16);o.cyl(.6,.6,0,-.6,.04,0,ue(7829882),st.conc,14),h(0,-.44,2.4,s-.4);for(let c of[-1,1]){o.bar([[0,s-.05,0],[c*2.75,s+.12,0]],[[-.15,.17],[.15,.17],[.15,-.17],[-.15,-.17]],Se,st.galv),o.box(.5,.42,.5,c*.2,s-.1,0,Se,st.galv,{b:.03}),l(c*2.2,s-.16,6,1),o.box(.5,.03,2.5,c*2.72,s-.42,0,gi,st.galv,{b:0});for(let u of[-1.2,0,1.2])o.box(.03,.95,.03,c*2.95,s+.05,u,ue(13081116),st.paint,{b:0});o.box(.03,.03,2.45,c*2.95,s+.52,0,ue(13081116),st.paint,{b:0})}for(let c=0;c<6;c++){let u=c*Math.PI/3;o.box(.44,2.05,.15,Math.sin(u)*.44,.95,Math.cos(u)*.44,uu,st.pad,{r:[0,u,0],b:.05})}}o.M=null},terminalMesh(i,t,e,n,s){let r=Is(this,t),a=this.base(i,t);r.M=new At().makeRotationY(e).setPosition(i,a,t);let o=s?1.9:2.1;for(let l=0;l<20;l++){let h=l/20*6.2832,c=(l+1)/20*6.2832;r.bar([[Math.sin(h)*o,n,Math.cos(h)*o],[Math.sin(c)*o,n,Math.cos(c)*o]],.07,Se,st.galv,{n:6,cap:0})}for(let l=0;l<3;l++)r.box(o*2,.08,.1,0,n,0,Se,st.galv,{r:[0,l*Math.PI/3,0]});if(r.cyl(.26,.26,0,-1,n+.3,0,Se,st.galv,14),r.box(1.5,.75,1.1,0,n+.7,0,ue(3883336),st.paint,{b:.05}),!s){for(let l of[-1,1])for(let h of[-1.7,1.7])r.box(.2,n+2.4,.2,l*2.9,n/2+.1,h,Se,st.galv,{rot:1});r.box(7,.24,5.4,0,n+1.5,0,ue(3093819),st.paint,{b:.04}),r.box(7.1,.34,5.5,0,n+1.78,0,Ps,st.snow,{b:.14})}r.M=null},buildLiftMeshes(i,t){let e=this.builtMat();for(let c of i)this.towerMesh(c);for(let c of this.lf.concat(this.tl))for(let[u,f]of[[0,1],[c.path.length-1,c.path.length-2]]){let d=c.path[u],p=c.path[f];this.terminalMesh(d.x,d.z,Math.atan2(p.x-d.x,p.z-d.z),d.y-this.base(d.x,d.z),this.tl.includes(c))}let n=new he;n.setAttribute("position",new Gt(t,3));let s=new ko(n,cn(new oa({color:1711392})));s.frustumCulled=!1,this.g.add(s);let r=(c,u)=>{let f=c.mesh(e).geometry,d=new is(f,e,Math.max(1,u));return d.frustumCulled=!1,d.castShadow=!0,this.g.add(d),d},a=new Er;a.box(.16,.2,.42,0,.02,0,Se,st.galv,{b:.02}),a.bar([[0,-.05,0],[0,-.55,-.16],[0,-1.05,-.2],[0,-1.4,-.06]],.045,gi,st.galv,{n:8}),a.bar([[-1.24,-2.68,.38],[-1.24,-2.62,-.1],[-1.24,-2.05,-.3],[-1.24,-1.52,-.22],[-1.1,-1.4,-.1],[0,-1.38,-.06],[1.1,-1.4,-.1],[1.24,-1.52,-.22],[1.24,-2.05,-.3],[1.24,-2.62,-.1],[1.24,-2.68,.38]],.032,gi,st.galv,{n:7});for(let c=0;c<4;c++){let u=-.9+c*.6;a.box(.55,.07,.5,u,-2.6,.12,Nn,st.pad,{b:.025,r:[.08,0,0]}),a.box(.55,.52,.06,u,-2.28,-.19,Nn,st.pad,{b:.025,r:[-.16,0,0]})}a.bar([[-1.24,-1.75,-.26],[-1.3,-1.7,.35],[-1.2,-2.05,.62],[1.2,-2.05,.62],[1.3,-1.7,.35],[1.24,-1.75,-.26]],.024,gi,st.galv,{n:6});for(let c of[-.6,.6])a.bar([[c,-2.05,.62],[c,-2.95,.6]],.02,gi,st.galv,{n:6}),a.bar([[c-.36,-2.95,.6],[c+.36,-2.95,.6]],.022,gi,st.galv,{n:6});if(this.tl.length){let c=new Er,u=ue(14263302);c.box(.22,.42,.3,0,-.2,0,Nn,st.plast,{b:.04}),c.bar([[0,-.4,0],[0,-1.9,0]],.009,Nn,st.dark,{n:4,cap:0}),c.bar([[0,-1.9,0],[0,-3.52,0]],.028,u,st.paint,{n:7}),c.bar([[-.62,-3.52,.04],[-.3,-3.6,0],[0,-3.62,0],[.3,-3.6,0],[.62,-3.52,.04]],.034,Nn,st.plast,{n:7}),this.tb=r(c,this.tl.reduce((f,d)=>f+d.n*2,0))}let o=new Er;o.box(.08,1.9,.08,0,-.95,0,Se,st.galv),o.box(1.75,.8,1.9,0,-3.35,0,ue(10234400),st.paint,{b:.08}),o.box(1.68,1,1.82,0,-2.5,0,ue(791576),st.glass,{b:.05}),o.box(1.8,.16,1.95,0,-1.95,0,Ps,st.snow,{b:.05});let l=0,h=0;for(let c of this.lf)c.n=Math.min(70,Math.max(1,Math.floor(c.len/c.gap))),c.cabin?l+=c.n*2:h+=c.n*2;this.cab=r(o,l),this.cab.visible=l>0,this.chr=r(a,h),this.chr.visible=h>0},buildNets(){let i=[],t=[],e=[];for(let a of this.park.nets||[]){let o=[];this.each(a,1,(l,h)=>o.push([l,h])),o.push(a[a.length-1]),o.forEach(([l,h],c)=>{let u=i.length/3,f=this.base(l,h),d=c%4/4,p=Math.sin(d*Math.PI)*.09;for(let g=0;g<3;g++){let x=Math.sin(g*1.57)*p*1.6;i.push(l+x,f-.05+g/2*(1.55-p),h),t.push(c,g/2*1.6)}if(c)for(let g=0;g<2;g++)e.push(u-3+g,u-2+g,u+g,u+g,u-2+g,u+1+g);(c%4==0||c==o.length-1)&&Is(this,h).bar([[l,f-.6,h],[l,f+1.62,h]],.026,ue(11019802),st.plast,{n:6})})}if(!e.length)return;let n=new he;n.setAttribute("position",new Gt(i,3)),n.setAttribute("uv",new Gt(t,2)),n.setIndex(e),n.computeVertexNormals();let s=!this.q.L?.ssr,r=new oe(n,cn(new sn({color:12729122,roughness:.8,side:Oe,defines:{USE_UV:""},alphaToCoverage:s,alphaTest:.02}),a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>","{vec2 k=vec2(vUv.x+vUv.y,vUv.x-vUv.y)*8.,w=fwidth(k)*1.1,q=abs(fract(k)-.5);vec2 l=1.-smoothstep(vec2(.07),vec2(.07)+w,q);float a=max(l.x,l.y);a=mix(a,.30,clamp(max(w.x,w.y)*1.1-.25,0.,1.));float e=step(1.54,vUv.y)+step(vUv.y,.07);diffuseColor.a=max(a,e);diffuseColor.rgb*=mix(1.,.55,e);}")}));r.frustumCulled=!1,this.g.add(r)},buildVillage(){this.b.forEach((i,t)=>{let[e,n,s,r,a,o]=i;o||(o=Math.min(s,r)>25?10:6.5);let l=1e9,h=-1e9,c=Math.cos(a),u=Math.sin(a);for(let[U,K]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let O=this.base(e+U*s*c/2-K*r*u/2,n+U*s*u/2+K*r*c/2);l=Math.min(l,O),h=Math.max(h,O)}let f=Is(this,n),d=h+.25,p=s>=r,g=p?s:r,x=p?r:s,m=Math.min(x*.3,5),y=o>7;i.top=d+o+m,f.M=new At().makeRotationY(-a+(p?0:Math.PI/2)).setPosition(e,d,n);let M=[ue(11770496),ue(10125928),ue(12890261),ue(9074531)][t%4],_=g/2,T=x/2,w=(U,K,O)=>Ve(U,K,O),E=y?Math.min(3.2,o*.35):.55;f.box(g+.12,E+(d-l)+1,x+.12,0,E-(E+d-l+1)/2,0,ue(y?12170408:7302505),st.conc,{b:.03});let R=(U,K,O,nt,et)=>f.quad(Ve(...U).setY(O),Ve(...K).setY(O),Ve(...K).setY(nt),Ve(...U).setY(nt),M,st.wood,t*.7,O,et);R([-_,0,T],[_,0,T],E,o,0),R([_,0,-T],[-_,0,-T],E,o,0);for(let U of[-1,1]){R([U*_,0,U*T],[U*_,0,-U*T],E,o,0);let K=w(U*_,o,U*T),O=w(U*_,o,-U*T),nt=w(U*_,o+m,0);f.quad(K,O,nt,nt,M,st.wood,0,0,1)}for(let U of[-1,1])for(let K of[-1,1])f.box(.2,o,.2,U*_,o/2,K*T,M.map(O=>O*.7),st.wood,{rot:1});let b=y?.9:.75,S=Math.atan2(m,T),P=Math.hypot(m,T)+b,N=g+b*1.7;for(let U of[-1,1]){let K=[U*S,0,0],O=o+m-Math.sin(S)*P/2+.06,nt=U*Math.cos(S)*P/2;f.box(N,.12,P,0,O,nt,ue(7035466),st.wood,{r:K,b:.01});for(let Vt=0;Vt<=Math.round(g/1.2);Vt++)f.box(.1,.16,P-.1,-_+Vt/Math.round(g/1.2)*g,O-.12,nt,ue(6048830),st.wood,{r:K,b:0});let et=14,at=7,Bt=[];for(let Vt=0;Vt<=et;Vt++)for(let Z=0;Z<=at;Z++){let rt=Z/at,xt=(Vt/et-.5)*(N+.1),dt=Math.min(1,(.5-Math.abs(Vt/et-.5))*9),Ot=(.42+.1*Math.sin(xt*1.3+t)+.05*Math.sin(xt*3.1))*(.55+.45*dt)*Math.sqrt(cu((1.02-rt)*5)),Wt=rt*(P+.14+.07*Math.sin(xt*2.1+t*2)),Qt=o+m+.12-Math.sin(S)*Wt+Math.max(Ot,0)/Math.cos(S)-(rt==1?.1:0);Bt.push(w(xt,Qt,U*Math.cos(S)*Wt))}for(let Vt=0;Vt<et;Vt++)for(let Z=0;Z<at;Z++){let rt=Bt[Vt*(at+1)+Z],xt=Bt[(Vt+1)*(at+1)+Z],dt=Bt[(Vt+1)*(at+1)+Z+1],Ot=Bt[Vt*(at+1)+Z+1],Wt=w(0,1,U*(.25+(Z/at)**3*1.2)).normalize();U>0?f.quad(rt,Ot,dt,xt,Ps,st.snow,0,0,0,Wt):f.quad(rt,xt,dt,Ot,Ps,st.snow,0,0,0,Wt)}for(let Vt of[-1,1])for(let Z=0;Z<at;Z++){let rt=Vt<0?0:et,xt=Bt[rt*(at+1)+Z],dt=Bt[rt*(at+1)+Z+1];f.quad(xt,dt,dt.clone().add(w(0,-.45,0)),xt.clone().add(w(0,-.45,0)),Ps,st.snow,0,0,0,w(Vt,.2,0).normalize())}}let D=(U,K,O,nt,et,at)=>{let Bt=f.M.clone();f.M=Bt.clone().multiply(new At().makeRotationY(nt).setPosition(U,K,O)),f.quad(w(-et/2,-at/2,.02),w(et/2,-at/2,.02),w(et/2,at/2,.02),w(-et/2,at/2,.02),ue(856598),st.glass);let Vt=ue(14209734);for(let Z of[-1,1])f.box(.09,at+.18,.09,Z*et/2,0,.05,Vt,st.wood,{rot:1}),f.box(et+.18,.09,.09,0,Z*at/2,.05,Vt,st.wood);f.box(.045,at,.05,0,0,.04,Vt,st.wood,{b:0,rot:1}),f.box(et,.045,.05,0,at*.12,.04,Vt,st.wood,{b:0}),f.box(et+.34,.1,.2,0,-at/2-.08,.1,Ps,st.snow,{b:.03}),f.M=Bt},V=y?Math.max(2,Math.floor((o-.4)/2.9)):1;for(let U=0;U<V;U++){let K=1.75+U*2.9,O=Math.max(1,Math.floor(g/(y?3.1:2.8))),nt=Math.max(1,Math.floor(x/3.4));for(let et=0;et<O;et++)for(let at of[-1,1])!y&&at>0&&et==O-1||D((et+.5-O/2)*(g/O),K,at*(T+.01),at>0?0:Math.PI,1.05,y?1.35:1);for(let et=0;et<nt;et++)for(let at of[-1,1])D(at*(_+.01),K,(et+.5-nt/2)*(x/nt),at*Math.PI/2,.95,y?1.35:1)}let $=y?0:_-g/Math.max(1,Math.floor(g/2.8))/2;f.box(1,2.05,.08,$,1.05,T+.05,ue(7221026),st.wood,{rot:1});for(let U of[-1,1])f.box(.12,2.2,.14,$+U*.56,1.1,T+.06,M.map(K=>K*.8),st.wood,{rot:1});if(f.box(1.3,.14,.14,$,2.2,T+.06,M.map(U=>U*.8),st.wood),!y){f.box(g,.12,1.9,0,.02,T+.95,ue(10521202),st.wood,{b:.02});for(let U=0;U<=4;U++)f.box(.09,1,.09,-_+U/4*g,.55,T+1.85,ue(9074531),st.wood,{rot:1});f.box(g*.75,.07,.12,-_+g*.375,1.03,T+1.85,ue(9074531),st.wood)}f.box(.62,m+1.1,.62,-_*.45,o+m*.75,-T*.35,ue(7828333),st.conc,{b:.03}),f.box(.76,.24,.76,-_*.45,o+m*1.25+.62,-T*.35,Ps,st.snow,{b:.08}),f.M=null})},buildSlabs(){this.sgp&&(this.g.remove(this.sgp),this.sgp.traverse(t=>t.geometry?.dispose())),this.sgp=new $e;let i=this.builtMat();for(let t in this.slabs){let e=this.slabs[t].mesh(i);e.castShadow=e.receiveShadow=!0,this.sgp.add(e)}this.g.add(this.sgp)}};var ya=(i,t=0,e=1)=>i<t?t:i>e?e:i,Tn=(i,t,e)=>(e=ya((e-i)/(t-i)),e*e*(3-2*e)),ey=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.max(i,t)+n*n*e*.25},$d=Math.PI/180;function Jd(i,t){i.s=Math.sin(i.a??=0),i.c=Math.cos(i.a);let e=a=>{let o=0;for(let l of[-.35,0,.35])o+=t(i.x+i.s*a+i.c*l*i.w,i.z+i.c*a-i.s*l*i.w)/3;return o},n=i.th*$d,s=Math.atan(ya((e(-30)-e(-9))/21,.02,.45));i.a0=s,i.L=i.R*(Math.sin(n)+Math.sin(s)),i.y0=e(-i.L),i.yl=i.y0+i.R*(Math.cos(s)-Math.cos(n)),i.dk=i.dk??(i.step?.03:.06),i.lp=i.step?0:.22,i.kn=Math.max(2.5,i.T*.26),i.tl=Math.tan(i.ld*$d),i.h=Math.max(i.yl-e(0),.3);let r=i.T+4;for(;r<i.T+i.Ld*1.7&&Kd(i,r)>e(r)-.4;)r+=1.5;i.end=r+6,i.ok=1}function Kd(i,t){if(t<=0){let s=Math.asin(ya((t+i.L)/i.R-Math.sin(i.a0),-1,1));return t<-i.L?i.y0-(t+i.L)*Math.tan(i.a0):i.y0+i.R*(Math.cos(i.a0)-Math.cos(s))}let e=i.T-i.kn*.45,n=i.yl-i.lp*Tn(0,.55,t)-i.dk*Math.min(t,e);if(t>e){let s=Math.min(t-e,i.kn);n-=i.dk*s+(i.tl-i.dk)*s*s/(2*i.kn),t>e+i.kn&&(n-=i.tl*(t-e-i.kn))}return n}var jd=(i,t,e)=>{if(!i.H)return 0;let n=i.T*.55,s=t<n?Tn(-46-i.T,n,t):1-Tn(n,i.T+i.Ld*1.15,t);return i.H*s*Math.exp(-((e/(i.w*1.5+5))**2))};function Qd(i,t,e,n){if(t<-i.L||t>i.end)return n;let s=Kd(i,t),r=Math.abs(e),a=e<0?1:0,o=i.w/2+(t<0?-t*.07:i.step?Math.min(t,i.T)*.05:Math.min(t,i.T)*.07+ya(t-i.T,0,26)*.14)+(t>1?(yn(t/6.5+i.x,a*9+i.z)-.5)*1.5*Tn(1,6,t):0),l=Math.max(0,r-o)*(.82+.5*yn(t/13+i.z,a*7+i.x)),h=Math.sqrt(l*l+.3)-.548,c=.3*h+2.1*(1-Math.exp(-h/3.6)),u=ey(n,s-c,t<0?.4:2.2),f=(1-Tn(o-.6,o+.4,r))*Tn(-i.L,-i.L+5,t)*(1-Tn(i.T,i.T+5,t)),d=u+(s-u)*f;return t<-i.L+5&&(d=n+(d-n)*Tn(-i.L,-i.L+5,t)),t>i.end-8&&(d=n+(d-n)*(1-Tn(i.end-8,i.end,t))),d}function tp(i,t,e){let n=1e9,s=0,r=0,a=0;for(let c=0;c<i.p.length-1;c++){let[u,f]=i.p[c],[d,p]=i.p[c+1],g=d-u,x=p-f,m=Math.hypot(g,x),y=ya(((t-u)*g+(e-f)*x)/(m*m)),M=t-u-g*y,_=e-f-x*y,T=Math.hypot(M,_);T<n&&(n=T,s=Math.sign(g*_-x*M)||1,r=a+m*y),a+=m}if(n>i.w*1.5)return 0;let o=s==i.sd,l=Tn(0,16,r)*(1-Tn(a-16,a,r)),h=o?1-n/i.w:1-n/(i.w*.85);return h<=0?0:i.h*l*(o?Math.pow(h,1.9)*(1-.12*Tn(.8,1,h))+.06*Tn(.8,1,h):Tn(0,1,h)*.94)}function ep(i){let t=i.p[0],e=i.p[i.p.length/2|0],n=i.p[i.p.length-1],s=n[0]-t[0],r=n[1]-t[1];i.sd=-Math.sign(s*(e[1]-t[1])-r*(e[0]-t[0]))||1}var Et={uTime:{value:0},uSun:{value:new L(0,1,0)},uSunCol:{value:new bt},uFogSun:{value:new bt},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uRkD:{value:null},uRkN:{value:null},uSnN:{value:null},uRid:{value:new L},uWind:{value:.3}},si=jt;si.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;si.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;si.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;
#endif`;si.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float hf=clamp(1.-fv.y*1.5,.35,1.4);
float ff=1.-exp(-pow(fd*fogDensity*hf,1.15));
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;si.lights_fragment_begin=si.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #endif
`);function cn(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Et),t&&t(e),i.isMeshStandardMaterial&&!i.alphaToCoverage&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var Ls=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,Ls[t]=i/4294967296}var mi=(i,t,e=0)=>Ls[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function yn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,h=(n+1&255)<<8;return(Ls[a|l]*(1-s)+Ls[o|l]*s)*(1-r)+(Ls[a|h]*(1-s)+Ls[o|h]*s)*r}var Ge=(i,t=0,e=1)=>i<t?t:i>e?e:i,xi=(i,t,e)=>(e=Ge((e-i)/(t-i)),e*e*(3-2*e));function np(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let h=0;h<i;h++)for(let c=0;c<i;c++){let u=c/i*l,f=h/i*l,d=u|0,p=f|0,g=u-d,x=f-p;g=g*g*(3-2*g),x=x*x*(3-2*x);let m=(y,M)=>mi(y%l,M%l,n+o*7);s[h*i+c]+=r*((m(d,p)*(1-g)+m(d+1,p)*g)*(1-x)+(m(d,p+1)*(1-g)+m(d+1,p+1)*g)*x)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function _a(i,t,e){let n=new ns(i,t,t,Sn);return n.wrapS=n.wrapT=Qi,n.magFilter=qn,n.minFilter=Di,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=Ze),n.needsUpdate=!0,n}async function sp(){let i=new ss,t=async(e,n)=>{let s=await i.loadAsync("tex/"+e);return s.wrapS=s.wrapT=Qi,s.anisotropy=8,s.colorSpace=n?Ze:Wn,s};[Et.uRkD.value,Et.uRkN.value,Et.uSnN.value]=await Promise.all([t("rock_d.webp",1),t("rock_n.webp"),t("snow_n.webp")])}function rp(i){i&&(si.shadowmap_pars_fragment=si.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),si.lights_fragment_begin=si.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var ap=null;function op(){let t=np(256,4,6,1),e=np(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);ap=[t.map(r=>Ge((r-.5)*1.9+.5)),e.map(r=>Ge((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Ge((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Ge((e[r]-.5)*1.8+.5)*255,n[r*4+2]=Ls[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,h=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,c=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Ge(.5+h*.5)*255,s[r*4+1]=Ge(.5+c*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}Et.uNoise.value=_a(n,256),Et.uBump.value=_a(s,256)}var ip=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
#ifdef KICK
attribute float dye;varying float vDye;
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#ifdef KICK
vDye=dye;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D uMask,uNrm,uNrmF,uNoise,uBump;uniform float uS,uTreeY,uTime,uNight;uniform vec3 uSunCol;
#ifdef KICK
varying float vDye;
#endif
float gSt=0.;float gBake,gGl,gSky,gBo,gAO;uniform sampler2D uRkD,uRkN,uSnN;uniform float uCloud,uFS;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
 gSky=1.;gBo=0.;gAO=1.;vec3 toC=cameraPosition-vW;float ds=length(toC);vec3 V=toC/ds;
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 m=vec4(0.,0.,0.,1.);
 #ifndef FAR
 vec2 uv=vW.xz/uS+.5;m=texture2D(uMask,uv);
 vec4 nq=texture2D(uNrm,uv);vec3 bn=vec3(nq.x*2.-1.,0.,nq.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));gSky=nq.a;gBo=nq.y;
 #if !defined(KICK)&&!defined(BLD)
 wn=normalize(mix(wn,bn,smoothstep(90.,420.,ds)*.9));
 #endif
 #else
 wn=normalize(texture2D(uNrmF,vW.xz/uFS+.5).xyz*2.-1.);vec3 bn=wn;
 #endif
 float piste=smoothstep(.25,.6,m.r);
 #ifdef KICK
 piste=1.;m.g=0.;
 #endif
 #ifdef BLD
 piste=0.;m.g=0.;bn=wn;
 #endif
 vec4 n1=texture2D(uNoise,vW.xz*.013),n2=texture2D(uNoise,vW.xz*.11),n3=texture2D(uNoise,vW.xz*.0011);
 vec2 b1=texture2D(uBump,vW.xz*.045).xy-.5,b2=texture2D(uBump,vW.xz*.31+n1.xy).xy-.5,b3=(texture2D(uSnN,vW.xz*.83).xy-.5)*1.5+(texture2D(uSnN,vW.xz*.171).xy-.5)*.8;
 float nr=1.-smoothstep(10.,70.,ds),md=1.-smoothstep(60.,500.,ds);
 vec2 bump=(b1*.55*md+b2*.30*nr)*(1.-piste*.85)+b3*.34*nr*(1.-piste*.35);
 // groomed corduroy, laid in passes along the fall line
 float an=atan(bn.x,bn.z+1e-5);an=floor(an/.3927+.5)*.3927;vec2 ac=vec2(cos(an),-sin(an));
 float cx=dot(vW.xz,ac),fw=fwidth(cx)*82.;float cd=(1.-smoothstep(1.2,3.2,fw))*piste*(.55+.45*smoothstep(.3,.6,n2.x));
 bump+=ac*sin(cx*82.)*.17*clamp(uSun.y*1.7,.42,1.)*cd*(1.-smoothstep(6.,34.,ds)*.6);
 {float tk=0.;vec2 td=vec2(0.);for(int i=0;i<3;i++){float a=float(i)*.31-.31;vec2 d=vec2(cos(a),sin(a));float q=dot(vW.xz,d)+(texture2D(uNoise,vW.xz*.0042+float(i)*.31).x-.5)*13.;float f=abs(fract(q/(7.3+float(i)*2.9))-.5)*(7.3+float(i)*2.9);float g=smoothstep(.15,.02,abs(f-.11));tk+=g;td+=d*g*sign(f-.11);}bump+=td*.20*nr*piste;bump*=1.-min(tk,1.)*.35*piste*nr;}bump+=(texture2D(uBump,vec2(vW.x*.021+n1.x*.12,vW.z*.052)).xy-.5)*.55*md*(1.-piste*.72);bump+=(texture2D(uBump,vW.xz*.12).xy-.5)*.85*(1.-piste)*(1.-smoothstep(30.,140.,ds));
 float seam=smoothstep(.06,.0,abs(fract(cx/5.2)-.5)*5.2)*piste*(1.-smoothstep(30.,160.,ds));bump+=ac*seam*.25;
 // rock on steep faces
 float st=wn.y+(n1.x-.5)*.16+(n2.y-.5)*.08+(n3.x-.5)*.06;
 {vec2 sd=normalize(bn.xz+1e-4);float ca=dot(vW.xz,vec2(-sd.y,sd.x));float g1=texture2D(uNoise,vec2(ca*.0135,vW.y*.0021)).x,g2=texture2D(uNoise,vec2(ca*.047,vW.y*.0060)).y;gSt=(g1-.5)*.34+(g2-.5)*.20;}
 #ifdef FAR
 st=wn.y-.035+(texture2D(uNoise,vW.xz*.0031).x-.5)*.16+(n1.y-.5)*.10;
 #endif
 #ifdef BLD
 st=wn.y*.92-.13+(n2.x-.5)*.25;gSt=0.;
 #endif
 st+=gSt*smoothstep(.93,.74,bn.y);float rock=(1.-smoothstep(.61,.66,st))*(1.-piste);
 #ifdef KICK
 rock=0.;
 #endif
 vec3 an3=abs(wn);vec2 ruv=an3.x>an3.z?vW.zy:vW.xy;
 #ifdef FAR
 ruv=ruv*.034+texture2D(uNoise,vW.xz*.00023).xy*1.5;
 #endif
 vec4 r1=texture2D(uNoise,ruv*vec2(.02,.045)),r2=texture2D(uNoise,ruv*vec2(.16,.3));
 vec2 tuv=(an3.y>max(an3.x,an3.z)?vW.xz:an3.x>an3.z?vW.zy:vW.xy);
 #ifdef FAR
 tuv*=.38;
 #endif
 vec3 kA=texture2D(uRkD,tuv*.115).rgb,kB=texture2D(uRkD,tuv*.0137+.3).rgb;vec3 tA=texture2D(uRkN,tuv*.115).xyz,tB=texture2D(uRkN,tuv*.0137+.3).xyz;
 float kn=1.-smoothstep(40.,260.,ds);vec3 kC=texture2D(uRkD,tuv*.041+.6).rgb;vec3 rc=mix(mix(kB*1.0,kC*kB*3.2,smoothstep(1400.,300.,ds)),kA*kB*3.4,kn)*(.62+.55*r1.x);rc=mix(vec3(dot(rc,vec3(.33))),rc,.6)*1.45;
 rock*=smoothstep(.25,.5,r1.y*.6+r2.x*.5+(.66-st)*1.2);
 vec3 sc=mix(vec3(.90,.925,.96),vec3(.955,.965,.98),n1.y);
 sc*=1.-.05*seam;sc=mix(sc,vec3(.80,.90,.97),m.b*.25*smoothstep(.45,.7,n1.x));
 float fo=m.g;
 #ifdef FAR
 fo=smoothstep(uTreeY+130.,uTreeY-160.,vW.y+(n3.x-.5)*420.+(n1.x-.5)*160.)*smoothstep(.25,.55,n1.y*.5+n3.y*.6)*smoothstep(1.0,.93,wn.y+.02);
 {vec2 tc=vW.xz*.045;float t1=texture2D(uNoise,tc).z,t2=texture2D(uBump,tc*2.3).z;float dt=smoothstep(.30,.62,t2*.75+t1*.35);fo*=mix(dt,.62,smoothstep(2500.,5000.,ds));}
 #endif
 float ff=fo*smoothstep(350.,1100.,ds);
 #ifndef FAR
 ff=fo*smoothstep(1100.,1900.,ds)*smoothstep(.30,.6,texture2D(uBump,vW.xz*.1).z*.75+n2.z*.35);
 #endif
 sc=mix(sc,mix(vec3(.035,.06,.05),vec3(.25,.31,.33),smoothstep(.45,.8,n2.x)*.7),ff*.88);
 sc*=1.-fo*.16*(1.-smoothstep(350.,1100.,ds));
 #ifdef KICK
 sc=mix(sc,vec3(.04,.22,.75),vDye*.8);
 #endif
 diffuseColor.rgb=mix(sc,rc,rock);float ice=(1.-rock)*smoothstep(.60,.74,n1.y*.55+n1.x*.30+n2.x*.18+m.b*.10)*max(piste*.85,m.b)*(1.-smoothstep(120.,300.,ds));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.78,.88),ice*.55);bump*=1.-ice*.8;
 roughnessFactor=mix(mix(.62,.17,ice),mix(tB.z,tA.z,kn),rock);
 vec3 bw=vec3(bump.x,0.,bump.y);vec2 rb=-(tA.xy-.5)*1.9*kn-(tB.xy-.5)*2.3-(texture2D(uRkN,tuv*.041+.6).xy-.5)*1.7*smoothstep(1400.,300.,ds);rb+=(texture2D(uBump,vec2(tuv.x*.021,tuv.y*.009)).xy-.5)*1.1;vec3 rw=an3.y>max(an3.x,an3.z)?vec3(rb.x,0.,rb.y):an3.x>an3.z?vec3(0.,rb.y,rb.x):vec3(rb,0.);bw=mix(bw,rw,rock);
 wn=normalize(wn-bw*(1.-.5*ff));
 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
 gBake=m.a;{vec2 cq=(vW.xz-uSun.xz/max(uSun.y,.25)*vW.y)*.00023+uTime*vec2(.0011,.0005);float cn=texture2D(uNoise,cq).x*.7+texture2D(uNoise,cq*3.1).y*.3;gBake*=1.-uCloud*smoothstep(.53,.66,cn);}
 // ice-crystal glints
 float lod=max(ds*.0021,.008);float lv=exp2(floor(log2(lod)));vec3 cell=floor(vW/lv);vec3 h=h33(cell);vec3 gn=normalize(wn*.75+(h-.5)*1.7);
 vec3 H=normalize(V+uSun);gGl=pow(max(dot(gn,H),0.),260.)*step(.80,h.x)*(1.-rock)*(1.-ff)*(1.-smoothstep(25.,110.,ds));
}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.directDiffuse*=gBake;reflectedLight.directSpecular*=gBake;
 {float lit=dot(reflectedLight.directDiffuse,vec3(.33));reflectedLight.directSpecular+=uSunCol*gGl*lit*2.4;
 reflectedLight.indirectDiffuse*=gSky*.80;reflectedLight.indirectSpecular*=gSky;reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*gBo*.42;
 reflectedLight.indirectDiffuse*=mix(vec3(.84,.96,1.12),vec3(1.),clamp(lit*1.3,0.,1.));
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",si.fog_pars_fragment.replace("uniform vec3 uSun;","")).replace("varying vec3 vW;uniform","varying vec3 vW;uniform vec3 uSun;uniform")},Ar=(i,t)=>{let e=new sn({roughness:.65,metalness:0});return e.defines={STANDARD:"",...i},t?cn(e,n=>{ip(n),t(n)}):cn(e,ip)},Ma=class{constructor(t,e){this.scene=t,this.q=e,this.g=new $e,t.add(this.g),this.mat=Ar({}),this.kmat=Ar({KICK:1}),this.kmat.side=Oe,this.fmat=Ar({FAR:1}),this.bmat=Ar({BLD:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,h=o+33,c=h+1;e.push(o,h,l,l,h,c)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,h=s+(r+1)%128;e.push(a,o,l,o,h,l)}this.index=new xe(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(M=>M.json()),fetch(`data/${t}.bin`).then(M=>M.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),await this.treeP,this.clear(),this.cells=new Map,this.sg=null,this.fg=null,Object.assign(this,s),Et.uFS.value=this.FS,this.id=t;for(let M of this.routes){let _=[];this.each(M.p,8,(T,w)=>{let E=_[_.length-1];(!E||Math.hypot(T-E[0],w-E[1])>3)&&_.push([T,w])}),_.push(M.p[M.p.length-1]),M.p=_}let o=this.N,l=o*o,h=this.FN**2,c=(M,_,T,w)=>{let E=new Float32Array(_*_),R=(w-T)/65535;for(let b=0;b<_;b++){let S=0;for(let P=0;P<_;P++){let N=b*_+P;S=S+(a[M+N]|a[M+_*_+N]<<8)&65535,E[N]=T+S*R}}return E};this.H=c(0,o,this.lo,this.hi),this.F=c(2*l,this.FN,this.flo,this.fhi);let u=2*l+2*h;this.mp=a.slice(u,u+l),this.mf=a.slice(u+l,u+2*l),this.mg=a.slice(u+2*l,u+3*l),this.noise=ap,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let M of this.routes)this.each(M.p,3,(_,T)=>this.mark(_,T,7));for(let M of this.b)this.mark(M[0],M[1],Math.max(M[2],M[3])*.6+3);for(let M of this.lifts)this.each(M.p,4,(_,T)=>this.mark(_,T,7));this.setupPark(e);let f=this.HS=this.H.slice();{let M=this.S/(o-1);for(let _=0;_<o;_++)for(let T=0;T<o;T++){let w=this.sculpt(T*M-this.hd,_*M-this.hd);w&&(f[_*o+T]+=w)}}let d=new Uint8Array(l*4),p=new Uint8Array(l*4),g=2*this.S/o;for(let M=0;M<o;M++)for(let _=0;_<o;_++){let T=M*o+_,w=_?T-1:T,E=_<o-1?T+1:T,R=M?T-o:T,b=M<o-1?T+o:T,S=(f[w]-f[E])/g,P=(f[R]-f[b])/g,N=1/Math.hypot(S,1,P);p[T*4]=(S*N*.5+.5)*255,p[T*4+1]=(N*.5+.5)*255,p[T*4+2]=(P*N*.5+.5)*255,p[T*4+3]=255,d[T*4]=this.mp[T],d[T*4+1]=this.clr[T]?this.mf[T]*.25:this.mf[T],d[T*4+2]=this.mg[T],d[T*4+3]=255}this.M=d,this.Qd=p;let x=_a(d,o),m=_a(p,o);x.wrapS=x.wrapT=m.wrapS=m.wrapT=Li,Et.uMask.value?.dispose(),Et.uNrm.value?.dispose(),Et.uMask.value=x,Et.uNrm.value=m,Et.uS.value=this.S;let y=[];for(let M=0;M<l;M+=37)this.mf[M]>128&&y.push(f[M]);y.sort((M,_)=>M-_),Et.uTreeY.value=y.length>50?y[y.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let M of this.placed||[])this.addObj(M);this.buildFeatures(),this.buildFar(),this.buildExtras(),n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],h=Math.hypot(o-r,l-a),c=Math.ceil(h/e);for(let u=0;u<c;u++)n(r+(o-r)*u/c,a+(l-a)*u/c)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),h=Math.floor((e+n+this.hd)/r);for(let c=Math.max(0,l);c<=Math.min(s-1,h);c++)for(let u=Math.max(0,a);u<=Math.min(s-1,o);u++)this.clr[c*s+u]=1}samp(t,e,n){let s=this.N,r=Ge((e/this.S+.5)*s-.5,0,s-1.001),a=Ge((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,h=r-o,c=a-l,u=l*s+o;return((t[u]*(1-h)+t[u+1]*h)*(1-c)+(t[u+s]*(1-h)+t[u+s+1]*h)*c)/255}piste(t,e){return xi(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Ge(n,1,e-2.001),s=Ge(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,h=1-o,c=1-l,u=h*h*h/6,f=(3*o*o*o-6*o*o+4)/6,d=o*o*o/6,p=1-u-f-d,g=c*c*c/6,x=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,y=1-g-x-m,M=(a-1)*e+r-1,_=T=>t[T]*u+t[T+1]*f+t[T+2]*p+t[Math.min(T+3,t.length-1)]*d;return _(M)*g+_(M+e)*x+_(M+2*e)*y+_(Math.min(M+3*e,t.length-4))*m}raw(t,e){let n=this.piste(t,e),s=n*(yn(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((yn(t/23,e/23)-.5)*1.5+(yn(t/7,e/7)-.5)*.42+(yn(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}base(t,e){let n=this.raw(t,e);return this.sg?n+this.sculpt(t,e,n):n}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.95?0:t.h*Math.pow(a/t.L,1.7)*(1-xi(t.w/2-.15,t.w/2+.95,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){if(!s.h)continue;let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e,n){let s=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!s)return 0;let r=0,a=0;for(let o of s){if(o.k=="jump"){o.H&&(r+=jd(o,(t-o.x)*o.s+(e-o.z)*o.c,(t-o.x)*o.c-(e-o.z)*o.s)),a=1;continue}if(o.k=="bank"){r+=tp(o,t,e);continue}let l=e-o.z,h=Math.abs(t-o.x);if(o.k=="pipe"){if(e<o.z0-24||e>o.z1+24||h>32)continue;let c=xi(o.z0-24,o.z0,e)*(1-xi(o.z1,o.z1+24,e)),u=h<3.5?0:h<10?6.62-Math.sqrt(Math.max(0,43.8-(h-3.5)**2)):h<14.5?5.75:5.75*(1-xi(14.5,32,h));r+=u*c}else if(o.k=="dome"){let c=(l*l+h*h)/(o.r*o.r);c<1&&(r+=o.h*(1-c)*(1-c))}else if(o.k=="cone"){let c=Math.sqrt(l*l+h*h)/o.r;c<1&&(r+=o.h*Math.pow(1-c,1.55))}else if(o.k=="roller"){if(o.a){let u=Math.cos(o.a),f=Math.sin(o.a),d=t-o.x,p=e-o.z;l=d*f+p*u,h=Math.abs(d*u-p*f)}if(l<0||l>o.len)continue;let c=Math.sin(l/o.len*Math.PI);r+=o.h*c*c*(1-xi(o.w/2,o.w/2+3+o.h,h))}else if(o.k=="cliff"){if(l<-o.run||l>1.3)continue;r+=o.h*(l<0?xi(-o.run,-2,l):1-l/1.3)*(1-xi(o.w/2-3,o.w/2+3,h+yn(e*.2,t*.2)*2))}else if(o.k=="stairs"){if(l<-o.run||l>o.len)continue;r+=o.h*(l<0?(l+o.run)/o.run:1-l/o.len)*(1-xi(o.w/2,o.w/2+1.2,h))}}if(a&&!this.noJ){n??=this.raw(t,e);let o=n+r,l=o;for(let h of s)h.ok&&(l=Qd(h,(t-h.x)*h.s+(e-h.z)*h.c,(t-h.x)*h.c-(e-h.z)*h.s,l));r+=l-o}return r}duck(t,e){let n=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(n){for(let s of n)if(s.ok&&!s.step){let r=(t-s.x)*s.s+(e-s.z)*s.c;if(r<1.9&&r>1.2-Math.min(s.L,12)&&Math.abs((t-s.x)*s.c-(e-s.z)*s.s)<s.w/2+1.3)return .32}}return 0}setupPark(t){this.park=t;let e=new Map;this.sg=e;let n=(r,a,o,l,h)=>{for(let c=a+1024>>5;c<=l+1024>>5;c++)for(let u=o+1024>>5;u<=h+1024>>5;u++){let f=c*4096+u;e.has(f)||e.set(f,[]),e.get(f).push(r)}};for(let r of t.sc){if(r.k=="bank"){ep(r);let h=r.p.map(f=>f[0]),c=r.p.map(f=>f[1]),u=r.w*1.5;n(r,Math.min(...h)-u,Math.min(...c)-u,Math.max(...h)+u,Math.max(...c)+u),this.each(r.p,4,(f,d)=>this.mark(f,d,r.w));continue}if(r.k=="jump"){let h=r.a??=0,c=r.s=Math.sin(h),u=r.c=Math.cos(h),f=-46-r.T,d=r.T+r.Ld*1.75+7,p=Math.max(r.w/2+19,r.H?(r.w*1.5+5)*2.1:0),g=[],x=[];for(let m of[f,d])for(let y of[-p,p])g.push(r.x+c*m+u*y),x.push(r.z+u*m-c*y);n(r,Math.min(...g),Math.min(...x),Math.max(...g),Math.max(...x)),this.each([[r.x-c*45,r.z-u*45],[r.x+c*(r.T+r.Ld+22),r.z+u*(r.T+r.Ld+22)]],4,(m,y)=>this.mark(m,y,r.w*.5+5));continue}r.z??=(r.z0+r.z1)/2;let a=r.k=="pipe"?33:r.r||r.w/2+(r.h||0)*3.5+4+(r.a?r.len:0),o=r.k=="pipe"?r.z0-25:r.z-(r.run||r.r||(r.a?r.w:0))-1,l=r.k=="pipe"?r.z1+25:r.z+(r.len||r.r||2)+(r.a?r.w:0)+1;n(r,r.x-a,o,r.x+a,l),this.each([[r.x,o-20],[r.x,l+25]],5,(h,c)=>this.mark(h,c,(r.w||r.r||30)*.6+4))}let s=t.sc.filter(r=>r.k=="jump").sort((r,a)=>r.z-a.z);for(let r of s)Jd(r,(a,o)=>this.base(a,o));for(let r of t.sc)r.k!="bank"&&(r.sl=Math.max(.05,-this.grad(r.x,r.z,20)[1]));this.pipes=t.sc.filter(r=>r.k=="pipe");for(let r of t.lifts)this.lifts.push({n:null,c:r[0],p:r[1]});for(let r of t.b||[])this.b.push([...r]),this.mark(r[0],r[1],Math.max(r[2],r[3])*.6+3);for(let r of this.lifts)this.each(r.p,4,(a,o)=>this.mark(a,o,7));this.spots=t.spots.map(r=>({n:r[0],x:r[1],z:r[2],sp:r[3],yaw:0}));for(let r of this.spots)this.each([[r.x,r.z],[r.x,r.z+60]],5,(a,o)=>this.mark(a,o,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(y,M)=>[t.x+n*y+s*M,t.z+s*y-n*M],a=(y,M=0)=>this.base(...r(y,M));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,h=a(0)+o,c=a(l)+o,u=c-h,f=[],d=y=>f.push(y);if(t.fit)for(let y of t.fit)d([y/l,a(y)+o]);else if(t.t=="kink")for(let[y,M]of[[0,0],[.35,.47],[.65,.53],[1,1]])d([y,h+u*M]);else if(t.t=="flatdown")for(let[y,M]of[[0,0],[.45,.06],[1,1]])d([y,h+u*M]);else if(t.t=="up")for(let[y,M]of[[0,0],[.38,1],[.62,1],[1,0]])d([y,h+u*y+M]);else if(t.t=="rainbow")for(let y=0;y<=20;y++)d([y/20,h+u*y/20+Math.sin(y/20*Math.PI)*(t.A||1.6)]);else{let y=t.t=="s"?20:6;for(let M=0;M<=y;M++)d([M/y,h+u*M/y])}let p=f.map(([y,M])=>{let _=t.t=="s"?Math.sin(y*6.283)*.5:0,T=r(y*l,_);return[T[0],Math.max(M,this.base(...T)+o*.6),T[1]]}),g=[0];for(let y=1;y<p.length;y++)g.push(g[y-1]+Math.hypot(...[0,1,2].map(M=>p[y][M]-p[y-1][M])));let x={type:t.t,pts:p,cum:g,len:g[g.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(x),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let m=r(l/2,0);return this.mark(m[0],m[1],l*.5+5),x}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x-e.s*e.L,z:e.z-e.c*e.L,s:e.s,c:e.c,L:e.L,w:e.w,h:0,big:e.v>15,j:e});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new L(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new L((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(c=>c.geometry?.dispose()));let t=this.fg=new $e;this.g.add(t);let e=[],n=[],s=[],r=[];for(let c of this.features){let u=e.length/3,f=c.j;if(f?.step)continue;let d=f?-Math.min(f.L,13):0,p=f?3:c.L*.9999,g=f||c,x=f?f.w/2+2.6:c.w/2+.95,m=[],y=Math.ceil(x*2/.34);for(let w=d;w<(f?-.6:p);w+=.34)m.push(w);f?m.push(-.6,-.3,-.12,-.02,.05,.16,.3,.45,.62,.9,1.3,1.8,2.4,p):m.push(p);let M=(w,E)=>{let R=g.x+c.s*w+c.c*E,b=g.z+c.c*w-c.s*E;return[R,this.base(R,b)+(f?0:this.kick(c,R,b)),b]},_=m.length-1;for(let w=0;w<=_;w++)for(let E=0;E<=y;E++){let R=m[w],b=(E/y-.5)*x*2,S=M(R,b),P=f?.09:.2,N=M(f?R-P:Math.max(0,R-P),b),D=f?M(R+P,b):S,V=M(R,b+.1),$=M(R,b-.1),U=new L(D[0]-N[0],D[1]-N[1],D[2]-N[2]);!f&&R<.2&&U.set(c.s,0,c.c);let K=new L(V[0]-$[0],V[1]-$[1],V[2]-$[2]),O=U.cross(K).normalize();O.y<0&&O.negate(),S[1]+=.02,(E==0||E==y||w==0||f&&w==_)&&(S[1]-=.16),e.push(...S),n.push(O.x,O.y,O.z),s.push(f&&f.v>12&&R>-.4&&R<0&&Math.abs(b)<f.w/2-.1?.6:0)}for(let w=0;w<_;w++)for(let E=0;E<y;E++){let R=u+w*(y+1)+E,b=R+1,S=R+y+1,P=S+1;r.push(R,S,b,b,S,P)}if(f)continue;let T=e.length/3;for(let w=0;w<=y;w++){let E=(w/y-.5)*x*2,R=M(c.L*.9999,E),b=[R[0]+c.s*.25,this.base(R[0]+c.s*.25,R[2]+c.c*.25)-.4,R[2]+c.c*.25];e.push(...R,...b),n.push(c.s,.35,c.c,c.s,.35,c.c),s.push(0,0)}for(let w=0;w<y;w++){let E=T+w*2;r.push(E,E+1,E+2,E+2,E+1,E+3)}}let a=new he;a.setAttribute("position",new Gt(e,3)),a.setAttribute("normal",new Gt(n,3)),a.setAttribute("dye",new Gt(s,1)),a.setIndex(r);let o=new oe(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.slabs;this.slabs={};for(let c of this.rails)this.railMesh(c);if(this.park.stairRails)for(let c of this.park.sc)c.k=="stairs"&&this.stairMesh(c);let h=this.builtMat();for(let c in this.slabs){let u=this.slabs[c].mesh(h);u.castShadow=u.receiveShadow=!0,t.add(u)}this.slabs=l}buildExtras(){if(this.gy=this.id=="ridge"?t=>34*Math.sin(t/95)+11*Math.sin(t/41+1):null,this.slabs={},this.buildVillage(),this.buildLifts(),this.buildMasts(),this.buildNets(),this.placeRocks(),this.buildRocks(),this.buildSlabs(),this.lake){let[t,e,n,,s]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],r=new oe(new yr(n*1.5,64).rotateX(-Math.PI/2),cn(new sn({color:401466,roughness:.07,metalness:0,envMapIntensity:1.5}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform sampler2D uBump;uniform float uTime;`).replace("#include <normal_fragment_maps>","{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}")}));r.position.set(t,s,e),this.g.add(r)}}farH(t,e){let n=this.FS,s=this.FN,r=(t/n+.5)*s-.5,a=(e/n+.5)*s-.5,o=Ge(Math.floor(r),0,s-2),l=Ge(Math.floor(a),0,s-2),h=Ge(r-o),c=Ge(a-l),u=this.F,f=l*s+o,d=u[f],p=u[f+1],g=u[f+s],x=u[f+s+1],m=(d*(1-h)+p*h)*(1-c)+(g*(1-h)+x*h)*c,y=this.spl(u,s,r,a)*.45+m*.55,M=Math.min(1,Math.hypot(p-d,g-d)/(n/s)*1.15),_=n/49152,T=(w,E)=>1-Math.abs(yn(t/w+E,e/w-E)*2-1);return y+M*M*_*((T(310*_,3)-.5)*70+(T(140*_,9)-.5)*40*T(310*_,3)+(T(63*_,1)-.5)*16)}buildFar(){let t=this.FS,e=this.q.farn,n=new es(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=t/e,a=this.hd;for(let f=0;f<s.count;f++){let d=s.getX(f),p=s.getZ(f),g=Math.max(Math.abs(d),Math.abs(p)),x;g<a-10?x=this.spl(this.H,this.N,(d+a)*this.k,(p+a)*this.k)-40-r*.6:(x=this.farH(d,p),g<a+r*1.3&&(x=Math.min(x,this.base(Ge(d,5-a,a-5),Ge(p,5-a,a-5)))-10)),s.setY(f,x)}n.computeVertexNormals();let o=new oe(n,this.fmat);o.frustumCulled=!1,this.g.add(o);let l=1024,h=new Float32Array(l*l),c=new Uint8Array(l*l*4),u=t/l;for(let f=0;f<l;f++)for(let d=0;d<l;d++)h[f*l+d]=this.farH((d+.5)*u-t/2,(f+.5)*u-t/2);for(let f=0;f<l;f++)for(let d=0;d<l;d++){let p=f*l+d,g=h[d?p-1:p],x=h[d<l-1?p+1:p],m=h[f?p-l:p],y=h[f<l-1?p+l:p],M=(g-x)/(2*u)*1.15,_=(m-y)/(2*u)*1.15,T=1/Math.hypot(M,1,_);c[p*4]=(M*T*.5+.5)*255,c[p*4+1]=(T*.5+.5)*255,c[p*4+2]=(_*T*.5+.5)*255,c[p*4+3]=255}Et.uNrmF.value?.dispose(),Et.uNrmF.value=_a(c,l)}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let f=0;f<a;f++)for(let d=0;d<a;d++)o[f*a+d]=this.base(t.x+(d-1)*n,t.z+(f-1)*n);let l=o[a+1];for(let f=0;f<33;f++)for(let d=0;d<33;d++){let p=(f*33+d)*3,g=(f+1)*a+d+1;s[p]=d*n,s[p+1]=o[g]-l-(n<5?this.duck(t.x+d*n,t.z+f*n):0),s[p+2]=f*n;let x=o[g-1]-o[g+1],m=o[g-a]-o[g+a],y=1/Math.hypot(x,2*n,m);r[p]=x*y,r[p+1]=2*n*y,r[p+2]=m*y}let h=t.size*.05+1;this.ring.forEach((f,d)=>{let p=(1089+d)*3;for(let g=0;g<3;g++)s[p+g]=s[f*3+g],r[p+g]=r[f*3+g];s[p+1]-=h});let c=new he;c.setAttribute("position",new xe(s,3)),c.setAttribute("normal",new xe(r,3)),c.setIndex(this.index),c.computeBoundingSphere();let u=new oe(c,this.mat);u.position.set(t.x,l,t.z),u.receiveShadow=!0,u.castShadow=t.size<=64,u.updateMatrixWorld(),u.matrixAutoUpdate=!1,u.visible=!1,t.mesh=u,this.g.add(u)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let h=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],c=!0;for(let u of h)u.mesh||(c=!1,s.push([o,u]));if(c||e>1e3){for(let u of h)r(u);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,h=r/o,c=a/o,u=this.S/e,f=new Float32Array(512*512);for(let d=0;d<512;d++)for(let p=0;p<512;p++){let g=p*2+.5,x=d*2+.5,m=n[(x|0)*e+(g|0)]+1.5,y=1,M=3;for(;M<420;){let _=g+h*M,T=x+c*M;if(_<0||T<0||_>=e||T>=e)break;let w=m+M*u*l-n[(T|0)*e+(_|0)];if(w<0&&(y=Math.min(y,Ge(1+w/(M*u*.035+2))),y<=0))break;M*=1.13}f[d*512+p]=y}this.sh=f,this.traceGI();for(let d=0;d<e;d++)for(let p=0;p<e;p++){let g=Ge(p/2-.25,0,510.9),x=Ge(d/2-.25,0,510.9),m=g|0,y=x|0,M=g-m,_=x-y,T=y*512+m;s[(d*e+p)*4+3]=255*((f[T]*(1-M)+f[T+1]*M)*(1-_)+(f[T+512]*(1-M)+f[T+513]*M)*_)}Et.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),h=new Float32Array(t*t),c=[];for(let f=0;f<8;f++)c.push([Math.cos(f*.7854+.2),Math.sin(f*.7854+.2)]);for(let f=0;f<t;f++)for(let d=0;d<t;d++){let p=(d+.5)*a,g=(f+.5)*a,x=n[(g|0)*e+(p|0)]+1,m=0,y=0;for(let[M,_]of c){let T=0,w=0,E=0;for(let b=2.5;b<170;b*=1.55){let S=p+M*b,P=g+_*b;if(S<0||P<0||S>=e||P>=e)break;let N=(n[(P|0)*e+(S|0)]-x)/(b*o);N>T&&(T=N,w=S,E=P)}let R=T*T/(1+T*T);m+=1-R,R>0&&(y+=R*s[(E>>1)*512+(w>>1)])}l[f*t+d]=m/8,h[f*t+d]=y/8}let u=(f,d,p)=>{let g=Ge(d/a-.5,0,t-1.001),x=Ge(p/a-.5,0,t-1.001),m=g|0,y=x|0,M=g-m,_=x-y,T=y*t+m;return(f[T]*(1-M)+f[T+1]*M)*(1-_)+(f[T+t]*(1-M)+f[T+t+1]*M)*_};for(let f=0;f<e;f++)for(let d=0;d<e;d++){let p=(f*e+d)*4;r[p+1]=Math.min(255,u(h,d,f)*255*1.6),r[p+3]=u(l,d,f)*255}Et.uNrm.value.needsUpdate=!0}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),h=r*o+a*l,c=-r*l+a*o;if(Math.abs(h)<s[2]/2+.3&&Math.abs(c)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let n of this.lifts){let s=n.c||"",r=s=="cable_car",a=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(s);if(/magic|rope|zip|goods/.test(s))continue;let o=[];if(this.each(n.p,8,(p,g)=>o.push([p,g])),o.length<8)continue;let l=r?60:a?8:12,h=r?22:a?6:11,c=[];for(let p=0;p<o.length;p+=l)c.push(p);c[c.length-1]!=o.length-1&&c.push(o.length-1);let u=c.map(p=>this.base(...o[p])+h),f=[];for(let p=0;p<c.length-1;p++){let g=c[p],x=c[p+1],m=0;for(let y=g;y<=x;y++){let M=(y-g)/(x-g);m=Math.max(m,this.base(...o[y])+5-(u[p]*(1-M)+u[p+1]*M-M*(1-M)*(x-g)*.35))}u[p]+=m*.5,u[p+1]+=m*.6}for(let p=0;p<c.length-1;p++){let g=c[p],x=c[p+1];for(let m=g;m<x;m++){let y=(m-g)/(x-g);f.push(new L(o[m][0],u[p]*(1-y)+u[p+1]*y-y*(1-y)*(x-g)*.35,o[m][1]))}}if(!r){let p=f.length,g=a?3.7:3;for(let x=0;x<6;x++){let m=xi(0,6,x);for(let y of[x,p-1-x]){let M=f[y],_=this.base(M.x,M.z)+g;M.y=_+(M.y-_)*m}}u[0]=this.base(...o[0])+g+.3,u[u.length-1]=this.base(...o[o.length-1])+g+.3}c.forEach((p,g)=>{let x=Math.min(p,o.length-2),m=Math.atan2(o[x+1][0]-o[x][0],o[x+1][1]-o[x][1]),y=this.base(...o[p]);t.push([o[p][0],y,o[p][1],u[g]-y,m,a])});let d=r?4:2.2;for(let p of[-1,1])for(let g=0;g<f.length-1;g++){let x=f[g],m=f[g+1],y=m.x-x.x,M=m.z-x.z,_=Math.hypot(y,M)||1;e.push(x.x+M/_*d*p,x.y,x.z-y/_*d*p,m.x+M/_*d*p,m.y,m.z-y/_*d*p)}a?this.tl.push({path:f,wd:d,len:f.length,n:Math.floor(f.length/2.2)}):this.lf.push({path:f,wd:d,gap:r?1e4:/chair/.test(s)?3:8,cabin:!/chair/.test(s),len:f.length})}t.length&&(this.towers=t,this.buildLiftMeshes(t,e))}liftPos(t,e,n,s){let r=Et.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],h=t.path[o+1],c=h.x-l.x,u=h.z-l.z,f=Math.hypot(c,u)||1,d=new L().lerpVectors(l,h,a-o);return d.x+=u/f*t.wd*n,d.z-=c/f*t.wd*n,{p:d,yaw:Math.atan2(c*n,u*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let h=this.liftPos(a,l,o,r),c=h.p.y-(r?3.6:2.55)-t.y;if(h.left<8||c>2.2||c<-2)continue;let u=Math.hypot(h.p.x-t.x,h.p.z-t.z);u<n&&(n=u,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let h=0,c=new At,u=new ve,f=new L(0,1,0),d=new L(1,1,1),p=Et.uTime.value*.42;for(let g of this.tl)for(let x=0;x<g.n;x++)for(let m of[-1,1]){let y=((x/g.n*(g.len-2)+p*m)%(g.len-2)+g.len-2)%(g.len-2),M=y|0,_=g.path[M],T=g.path[M+1],w=T.x-_.x,E=T.z-_.z,R=Math.hypot(w,E)||1,b=new L().lerpVectors(_,T,y-M);b.x+=E/R*g.wd*m,b.z-=w/R*g.wd*m,u.setFromAxisAngle(f,Math.atan2(w*m,E*m)),c.compose(b,u,d),this.tb.setMatrixAt(h++,c)}this.tb.instanceMatrix.needsUpdate=!0}let n=new At,s=new ve,r=new L(0,1,0),a=new L(1,1,1),o=new L,l=Et.uTime.value*.5;for(let h of this.lf)for(let c=0;c<h.n;c++)for(let u of[-1,1]){let f=((c/h.n*(h.len-2)+l*u)%(h.len-2)+h.len-2)%(h.len-2),d=f|0,p=h.path[d],g=h.path[d+1],x=g.x-p.x,m=g.z-p.z,y=Math.hypot(x,m)||1;o.lerpVectors(p,g,f-d),o.x+=m/y*h.wd*u,o.z-=x/y*h.wd*u,s.setFromAxisAngle(r,Math.atan2(x*u,m*u)),n.compose(o,s,a),h.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};Object.assign(Ma.prototype,Yd,Zd);var lp="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",cp=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,ll=class extends Un{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new Je(4,4,{count:2,type:vn,depthBuffer:!1}),this.black=new ns(new Uint8Array([255,255,255,255]),1,1),this.black.needsUpdate=!0;let n=()=>({tD:{value:null},tC:{value:null},P:{value:new At},uR:{value:new ct}});this.a=new Le({glslVersion:ea,depthTest:!1,depthWrite:!1,defines:{AO:e.ao,VOL:e.vol},uniforms:{...n(),...Et,VI:{value:new At},sV:{value:new L},cam:{value:new L},S0:{value:null},S1:{value:null},M0:{value:new At},M1:{value:new At},uDen:{value:.001},uVC:{value:new bt}},vertexShader:lp,fragmentShader:cp+`
#include <packing>
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform mat4 VI,M0,M1;uniform vec3 sV,cam,uSun,uVC;uniform sampler2D S0,S1,uNoise,uMask;uniform float uDen,uTime,uS;
float sh(sampler2D s,vec3 c){return step(c.z,unpackRGBAToDepth(texture(s,c.xy)));}
float lit(vec3 w){vec3 a=(M0*vec4(w,1.)).xyz;if(all(greaterThan(a,vec3(.01)))&&all(lessThan(a,vec3(.99))))return sh(S0,a);a=(M1*vec4(w,1.)).xyz;if(all(greaterThan(a,vec3(.01)))&&all(lessThan(a,vec3(.99))))return sh(S1,a);return texture(uMask,w.xz/uS+.5).a;}
void main(){float z=vz(u);vec3 p=vp(u,z);float dist=length(p);vec2 px=gl_FragCoord.xy;float j=ign(px);vec3 gi=vec3(0.);float ao=1.,cs=1.;
 if(dist<220.){vec3 n=nr(u,p);float occ=0.;for(int i=0;i<AO;i++){float f=(float(i)+fract(j*7.3+.5))/float(AO),an=(float(i)*2.39996)+j*6.2832;float r=mix(.10,2.6,f*f)*max(1.,dist*.035);vec2 q=u+vec2(cos(an),sin(an))*min(r*P[1][1]*.5/-z,.22)*vec2(uR.y/uR.x,1.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 s=vp(q),v=s-p;float d2=dot(v,v),c=max(dot(v,n)/sqrt(d2+1e-5)-.09,0.),fo=1./(1.+d2/(r*r)*1.6);occ+=c*fo;gi+=min(textureLod(tC,q,0.).rgb,vec3(2.5))*c*fo;}
  float k=1.-smoothstep(120.,220.,dist);ao=mix(1.,clamp(1.-occ/float(AO)*2.3,0.,1.),k);gi*=k*2.2/float(AO);
  if(dist<45.){float st=.028*max(1.,dist*.09),t=st*(.4+j);for(int i=0;i<9;i++){vec3 q=p+n*(.02+dist*.004)+sV*t;vec2 s=pj(q);if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float dz=vz(s)-q.z;if(dz>.02+dist*.004&&dz<.05+t*.14){cs=0.;break;}t+=st*(1.+float(i)*.35);}cs=mix(cs,1.,smoothstep(8.,30.,dist));}}
 // volumetric light: march the view ray through the sun's shadow maps
 vec3 rd=(VI*vec4(p/dist,0.)).xyz;float mx=min(dist,620.),g=.62,mu=dot(rd,uSun),ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.28+.10,T0=0.,L=0.;for(int i=0;i<VOL;i++){float a=(float(i)+j)/float(VOL),t1=mx*a*a,dt=mx*2.*a/float(VOL);vec3 w=cam+rd*t1;float dn=.45+1.1*texture(uNoise,w.xz*.006+vec2(uTime*.004,w.y*.01)).x;dn*=uDen*dt;L+=lit(w)*dn*exp(-T0);T0+=dn;}
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`}),this.b=new Le({glslVersion:ea,depthTest:!1,depthWrite:!1,defines:{SSR:e.ssr},uniforms:{...n(),t0:{value:null},t1:{value:null},hR:{value:new ct},uK:{value:1}},vertexShader:lp,fragmentShader:cp+`
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`}),this.q=new os(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let l of[r,a])l.tD.value=n.depthTexture,l.tC.value=n.texture,l.P.value.copy(s.projectionMatrix);r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.VI.value.copy(s.matrixWorld),r.cam.value.copy(s.position),r.sV.value.copy(Et.uSun.value).transformDirection(s.matrixWorldInverse);let o=this.lights;r.S0.value=o[0].shadow.map?.texture||this.black,r.S1.value=o[1].shadow.map?.texture||this.black,r.M0.value.copy(o[0].shadow.matrix),r.M1.value.copy(o[1].shadow.matrix),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.textures[0],a.t1.value=this.rt.textures[1],this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var pu={blending:Zh,blendSrc:jr,blendDst:Qr,blendSrcAlpha:$h,blendDstAlpha:Jh},Lt=(i,t,e)=>new L(i,t,e),du=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ds=.185,ba=.095,Cr=[["hips",Lt(0,.9,0),Lt(0,1.12,0),Lt(0,0,1)],["chest",Lt(0,1.12,0),Lt(0,1.46,0),Lt(0,0,1)],["head",Lt(0,1.5,0),Lt(0,1.72,0),Lt(0,0,1)]];for(let i of[1,-1])Cr.push(["ua",Lt(Ds*i,1.42,0),Lt((Ds+.2)*i,1.21,0),Lt(0,0,1)],["la",Lt((Ds+.2)*i,1.21,0),Lt((Ds+.385)*i,1.025,.02),Lt(0,0,1)],["ha",Lt((Ds+.385)*i,1.025,.02),Lt((Ds+.47)*i,.94,.03),Lt(0,0,1)],["th",Lt(ba*i,.9,0),Lt((ba+.025)*i,.5,.02),Lt(0,0,1)],["sh",Lt((ba+.025)*i,.5,.02),Lt((ba+.03)*i,.1,-.01),Lt(0,0,1)]);var fp=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new At().makeBasis(n,s,e)},ny=Cr.map(i=>fp(i[2].clone().sub(i[1]),i[3]).invert()),dp={};async function pp(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new he,l=new Int16Array(t,s+a.p,a.nv*3),h=new Float32Array(l.length);for(let c=0;c<l.length;c++)h[c]=l[c]/16e3;o.setAttribute("position",new xe(h,3)),o.setAttribute("normal",new xe(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new xe(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new xe(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new xe(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new xe(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}dp[i]=r}))}var hl=[1052948,3816771,9278104,15657696,7031349,12159573,8134436,13647914,15239470,15319610,5008188,2050618,2781071,2047898,5913478,14256808],Ta={gear:["Skis","Snowboard"],top:["Hoodie","Knit","Tee and thermal"],pants:["Cargo","Denim","Camo","Cord"],head:["Beanie","Helmet","No hat"],eye:["Shades","Goggles","None"],skis:["Black","Stripes","Flame","Wood"]},ul=[{n:"Blackout",top:0,tc:0,ac:3,pants:1,pc:12,head:0,hc:0,eye:0,skis:0},{n:"Woodland",top:0,tc:0,ac:9,pants:2,pc:10,head:0,hc:10,eye:0,skis:0},{n:"Knitwear",top:1,tc:2,ac:3,pants:0,pc:4,head:0,hc:12,eye:2,skis:1},{n:"Skate dad",top:2,tc:1,ac:3,pants:1,pc:13,head:2,hc:4,eye:0,skis:3},{n:"Contest",top:0,tc:7,ac:0,pants:0,pc:0,head:1,hc:3,eye:1,skis:2},{n:"Lavender",top:0,tc:14,ac:3,pants:3,pc:5,head:0,hc:9,eye:0,skis:1}];function hp(i){let e=i?1.56:1.78,n=[],s=[],r=[],a=[];for(let h=0;h<=44;h++){let c=h/44,u=(c-.47)*e,f=Math.abs(c-.5)*2,d=i?.124+.026*f*f:.053+.013*f*f;d*=Math.pow(du(Math.min(c,1-c)/(i?.13:.075)),.5)*.96+.04;let p=Math.max(0,(c-.84)/.16),g=Math.max(0,(.16-c)/.16),x=.15*Math.pow(p,1.9)+.145*Math.pow(g,1.9)+.012*(1-f*f);for(let[m,y]of[[-1,1],[1,1],[1,-1],[-1,-1]])n.push(m*d,x+(y>0?.014:0),u),r.push(m*.5+.5,y>0?c:-1)}let o=[];for(let h=0;h<44;h++)for(let c=0;c<4;c++){let u=h*4+c,f=h*4+(c+1)%4,d=u+4,p=f+4;a.push(u,d,f,f,d,p)}let l=new he;return l.setAttribute("position",new Gt(n,3)),l.setAttribute("uv",new Gt(r,2)),l.setIndex(a),l=l.toNonIndexed(),l.computeVertexNormals(),l}var fu=null;function iy(){if(fu)return fu;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),fu=new ca(i)}var up=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},Sa=class{constructor(t=0,e=!1){let n=dp[e?"rider_lo":"rider"];this.root=new $e,this.bones=Cr.map(()=>{let R=new aa;return this.root.add(R),R});let s=Cr.map(R=>new At().makeTranslation(-R[1].x,-R[1].y,-R[1].z));this.uj={value:new bt},this.up={value:new bt},this.ua={value:new bt},this.uf={value:0},this.us={value:new ct};let r=cn(new sn({roughness:.8,envMapIntensity:.95}),R=>{up(".6",!0,"uniform vec3 cJ,cP,cA;uniform vec2 uSty;uniform sampler2D tBack;")(R),Object.assign(R.uniforms,{cJ:this.uj,cP:this.up,cA:this.ua,uFlap:this.uf,uSty:this.us,tBack:{value:iy()}}),R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   normal=normalize(normal+vec3((b1.xy-.5)*.20+(wv.xy-.5)*.22,0.)+bn*.55*(1.-glove)*smoothstep(9.,2.5,length(vViewPosition)));}`)}),a=this.body=new Uo(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new No(this.bones,s),new At);let o={value:0},l=(R,b=.5,S=0,P=".25")=>cn(new sn({color:R,roughness:b,metalness:S}),N=>{up(P,!1)(N),N.uniforms.uFlap=o}),h=(R,b=.5,S=0)=>cn(new sn({color:R,roughness:b,metalness:S}));this.accent=l(16777215,.55),this.acc2=h(16777215,.35);let c=(R,b,S,P=0,N=0,D=0)=>{let V=new oe(b,S);return V.position.set(P,N,D),V.castShadow=!0,V.receiveShadow=!0,R.add(V),V},u=this.head=new $e;this.root.add(u);let f=l(1184534,.55),d=h(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let p=l(16742946,.05,1),g=l(723725,.08,.6);p.envMapIntensity=1.7,g.envMapIntensity=1.4,this.skin=l(12156767,.55,0,".4"),this.hair=l(3810327,.75,0,".5"),this.knit=l(2236962,.95,0,".8");let x=this.hm={};for(let[R,b]of[["face",this.skin],["hair",this.hair],["beanie",this.knit],["helmet",this.helm],["pads",f],["buff",this.buff],["strap",this.accent],["frame",f],["lens",p],["shades",g]])x[R]=c(u,n[R],b);this.flex={value:new ct},this.fv=new ct,this.skis=[],this.boots=[],this.skP=[],this.bdP=[];let m=document.createElement("canvas");m.width=64,m.height=1024,this.cv=m,this.skTex=new ca(m),this.skTex.colorSpace=Ze,this.skTex.anisotropy=8,this.flex={value:new ct},this.fv=new ct;let y=cn(new sn({map:this.skTex,roughness:.5}),R=>{R.uniforms.uFx=this.flex,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uFx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}`)}),M=hp(1),_=hp(),T=this.boot=l(2303531,.34),w=l(12830925,.28,.95),E=h(12107202,.3,.9);for(let R of[1,-1]){let b=new $e;this.root.add(b);let S=b.children.length;c(b,_,y),c(b,new Xn(.062,.016,.34),d,0,.026,-.01),c(b,new ua(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),c(b,new Xn(.046,.03,.06),d,0,.04,.196),c(b,new Xn(.05,.026,.05),E,0,.066,.15),c(b,new ua(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),c(b,new Xn(.046,.05,.058),d,0,.046,-.196),c(b,new Xn(.03,.018,.085),d,0,.102,-.205).rotation.x=.35;for(let N=S;N<b.children.length;N++)this.skP.push(b.children[N]);if(R>0){this.bdP.push(c(b,M,y));for(let N of[-1,1]){this.bdP.push(c(b,new Xn(.2,.022,.14),d,0,.036,N*.25));let D=c(b,new Xo(.085,.012,6,14,Math.PI*1.15),d,.055,.12,N*.25);D.rotation.set(0,Math.PI/2,.2),this.bdP.push(D)}}let P=new $e;this.root.add(P),c(P,n.shell,T),c(P,n.sole,f),c(P,n.buckle,w),this.boots.push(P),this.skis.push(b)}this.poles=[1,-1].map(()=>{let R=new $e;return this.root.add(R),c(R,new Es(.008,.005,1.12,8).translate(0,-.5,0),E),c(R,new Es(.015,.013,.13,10),d,0,.02,0),c(R,new Es(.043,.03,.012,14),this.acc2,0,-.97,0),R}),this.pose=null,this.setFit(t),this.hv=[Lt(0,0,0),Lt(0,0,0)]}setFit(t){this.bd=t.gear==1;for(let c of this.skP)c.visible=!this.bd;for(let c of this.bdP)c.visible=this.bd;for(let c of this.poles)c.visible=!this.bd;let e=c=>hl[c];this.uj.value.set(e(t.tc)),this.up.value.set(e(t.pc)),this.ua.value.set(e(t.ac)),this.us.value.set(t.top,t.pants),this.knit.color.set(e(t.hc)),this.helm.color.set(e(t.hc)),this.hair.color.set(t.head==2?e(t.hc):2890256),this.accent.color.set(e(t.ac)),this.acc2.color.set(2764082),this.buff.color.set(e(t.pc)).lerp(new bt(2236962),.4);let n=this.hm;n.beanie.visible=t.head==0,n.helmet.visible=n.pads.visible=t.head==1,n.hair.visible=t.head!=1,n.buff.visible=t.head==1,n.shades.visible=t.eye==0,n.frame.visible=n.lens.visible=n.strap.visible=t.eye==1;let s=t.head==1?1:t.head==0?.945:.86;n.strap.scale.set(s,1,s),n.strap.position.y=0;let r=this.cv.getContext("2d"),a=64,o=1024,l=(c,u,f)=>{r.fillStyle=f,r.fillRect(0,c,a,u)};l(0,o,"#0c0d0f");let h=(c,u,f=44)=>{r.save(),r.translate(47,u),r.rotate(-Math.PI/2),r.font=`900 ${f}px Fam,Arial`,r.fillStyle=c,r.fillText("FALL LINE",0,0),r.restore()};if(t.skis==0)l(0,60,"#e9e7e0"),l(o-60,60,"#e9e7e0"),h("#e9e7e0",930),r.fillStyle="#e9e7e0",r.beginPath(),r.moveTo(6,190),r.lineTo(26,120),r.lineTo(35,145),r.lineTo(42,130),r.lineTo(58,190),r.lineTo(47,190),r.lineTo(40,162),r.lineTo(33,176),r.lineTo(26,152),r.lineTo(16,190),r.fill();else if(t.skis==1){r.fillStyle="#f2f1ec";for(let c of[6,24,42])r.fillRect(c,0,10,o);l(430,190,"#0c0d0f")}else if(t.skis==2){let c=r.createLinearGradient(0,0,0,420);c.addColorStop(0,"#ffd23f"),c.addColorStop(.5,"#ff5a1f"),c.addColorStop(1,"#0c0d0f"),l(0,420,c),r.fillStyle="#0c0d0f";for(let u=0;u<7;u++)r.beginPath(),r.moveTo(u*11-6,430),r.quadraticCurveTo(u*11+3,250,u*11+1+u%2*4,120+u%3*50),r.quadraticCurveTo(u*11+7,270,u*11+9,430),r.fill();h("#ff5a1f",930)}else{l(0,o,"#b98a55"),r.strokeStyle="#7d5630",r.lineWidth=1.4;for(let c=0;c<13;c++)r.beginPath(),r.moveTo(c*5.4,0),r.bezierCurveTo(c*5.4+9,300,c*5.4-9,640,c*5.4+3,o),r.stroke();h("#2a1a0e",930)}this.skTex.needsUpdate=!0}static P(t={}){return{by:0,abs:0,c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e,n=1/60){let s=this.pose||(this.pose=JSON.parse(JSON.stringify(t))),r=this.pv||(this.pv={}),a=Math.max(1,Math.ceil(n*120)),o=n/a,l=(h,c,u,f,d)=>{let p=c.id,g=h[c.k],x=r[p]||0;for(let m=0;m<a;m++)x+=((u-g)*f*f-2*d*f*x)*o,g+=x*o;r[p]=x,h[c.k]=g};for(let h in t){let c=h=="L"||h=="R"?[15,.52]:h=="tw"||h=="head"?[13,.62]:h=="pl"||h=="pr"?[12,.45]:h=="lx"||h=="fw"||h=="hx"?[17,.72]:null;if(h=="abs"){s.abs=t.abs;continue}if(typeof t[h]=="number")s[h]===void 0&&(s[h]=t[h]),c?l(s,{k:h,id:h},t[h],...c):s[h]+=(t[h]-s[h])*e;else if(t[h].length)for(let u=0;u<t[h].length;u++)c?l(s[h],{k:u,id:h+u},t[h][u],...c):s[h][u]+=(t[h][u]-s[h][u])*e}this.apply(s)}bend(t,e,n){let s=this.flex.value,r=this.fv,a=Math.max(1,Math.ceil(n*240)),o=n/a;for(let l=0;l<a;l++)r.x+=((t-s.x)*1500-r.x*17)*o,r.y+=((e-s.y)*1500-r.y*17)*o,s.x+=r.x*o,s.y+=r.y*o;s.x=du(s.x,-.25,.55),s.y=du(s.y,-.25,.55)}kick(t,e=0){let n=this.pv;n&&(n.L1=(n.L1||0)+t,n.R1=(n.R1||0)+t,n.L2=(n.L2||0)+e,n.R2=(n.R2||0)+e,n.fw=(n.fw||0)-t*.35,n.pl1=(n.pl1||0)+t,n.pr1=(n.pr1||0)+t)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(fp(n,s).multiply(ny[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let h=a.clone().divideScalar(o||1),c=(n*n-s*s+o*o)/(2*o),u=Math.sqrt(Math.max(0,n*n-c*c)),f=r.clone().addScaledVector(h,-r.dot(h)).normalize();return[t.clone().addScaledVector(h,c).addScaledVector(f,u),e,f]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>Lt(0,0,0).copy(e(r)).add(Cr[r][2].clone().sub(Cr[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix,l=this.boots[r].matrix,h=this.bd?r?-.08:.08:0;s[13+r]=Lt(0,.17,-.05).applyMatrix4(l),s[15+r]=Lt(0,.09,.115).applyMatrix4(l),s[17+r*2]=Lt(h,.06,this.bd?.74:.86).applyMatrix4(o),s[18+r*2]=Lt(h,.05,this.bd?-.74:-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=g=>e[g].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=Lt(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),h=s(9).sub(s(10)),c=l.clone().cross(o).normalize(),u=h.clone().cross(o).normalize();this.bone(0,r,o,u),this.bone(1,a.clone().multiplyScalar(.37),o,c);let f=s(2).sub(a).normalize();this.bone(2,a,f,c);let d=f.clone().cross(c).normalize(),p=d.clone().cross(f);this.head.position.copy(a).addScaledVector(f,.012),this.head.quaternion.setFromRotationMatrix(new At().makeBasis(d,f,p));for(let g=0;g<2;g++){let x=3+g*5,m=s(3+g),y=s(5+g),M=s(7+g),_=s(9+g),T=s(11+g),w=s(13+g),E=s(15+g),R=(O,nt)=>{let et=O.clone().normalize(),at=nt.clone().addScaledVector(o,1.7*et.dot(nt));return at.addScaledVector(et,-at.dot(et))},b=y.clone().sub(m),S=M.clone().sub(y),P=T.clone().sub(_),N=w.clone().sub(T);this.bone(x,m,b,R(b,c)),this.bone(x+1,y,S,R(S,c)),this.bone(x+2,M,S,R(S,c)),this.bone(x+3,_,P,R(P,u)),this.bone(x+4,T,N,R(N,u));let D=(O,nt)=>{let et=O.clone().normalize(),at=nt.clone().addScaledVector(et,-nt.dot(et)).normalize(),Bt=at.clone().cross(et);return new ve().setFromRotationMatrix(new At().makeBasis(Bt,at,et))},V=D(E.clone().sub(w).addScaledVector(T.clone().sub(w).normalize(),.05),T.clone().sub(w)),$=this.boots[g];$.quaternion.copy(V),$.position.copy(w).sub(Lt(0,.17,-.05).applyQuaternion(V));let U=this.skis[g];if(this.bd){let O=s(17).add(s(19)).multiplyScalar(.5),nt=s(18).add(s(20)).multiplyScalar(.5),et=s(11).add(s(12)).sub(s(13)).sub(s(14));U.quaternion.copy(D(O.clone().sub(nt),et)),U.position.copy(O).lerp(nt,.5).sub(Lt(0,.05,0).applyQuaternion(U.quaternion))}else if(t.ej[g]){let O=s(17+g*2),nt=s(18+g*2);U.quaternion.copy(D(O.clone().sub(nt),Lt(0,1,0))),U.position.copy(O).lerp(nt,.52).sub(Lt(0,.02,0).applyQuaternion(U.quaternion))}else U.position.copy($.position),U.quaternion.copy(V);U.updateMatrix();let K=this.poles[g];K.position.copy(M).addScaledVector(S.normalize(),.07);{let O=Lt(-t.vel.x,0,-t.vel.z);O.length()<.5&&O.copy(c).negate(),O.normalize();let nt=t.w.height(e[7+g].x+O.x,e[7+g].z+O.z)+.03-e[7+g].y;O.y=Math.max(-.9,Math.min(.5,nt)),K.quaternion.slerp(new ve().setFromUnitVectors(Lt(0,-1,0),O.normalize()),.14)}}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition(Lt(0,0,0)),q:t.getWorldQuaternion(new ve)}))}blend(t,e=t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let n=this.root.quaternion.clone().invert(),s=this.root.position,r=this.bones.length+1,a=t;this.parts().forEach((o,l)=>{let h=l>=r&&l<r+2?e:a,c=this.sn[l],u=c.p.clone().sub(s).applyQuaternion(n),f=n.clone().multiply(c.q);o.position.lerpVectors(u,o.position.clone(),h),o.quaternion.copy(f.slerp(o.quaternion,h))}),t>=1&&e>=1&&(this.sn=null)}apply(t){let e=new pn,n=new ve,s=this.bd,r=new ve().setFromAxisAngle(Lt(0,1,0),s?-1.28+(t.by||0):0),a=[t.sl,t.sr];for(let p=0;p<2;p++){let g=a[p],x=this.skis[p];x.position.set(g[0],g[1],g[2]),x.rotation.set(g[3],g[4],g[5],"YXZ"),x.updateMatrix(),this.boots[p].position.copy(x.position),this.boots[p].quaternion.copy(x.quaternion)}if(s){let p=x=>(t.sl[x]+t.sr[x])/2,g=this.skis[0];g.position.set(0,Math.min(t.sl[1],t.sr[1])*.5+p(1)*.5,p(2)),g.rotation.set(p(3),p(4),p(5),"YXZ"),g.updateMatrix(),this.skis[1].position.copy(g.position),this.skis[1].quaternion.copy(g.quaternion),this.skis[1].updateMatrix();for(let x=0;x<2;x++){let m=this.boots[x];m.position.copy(Lt(0,.012,x?-.25:.25).applyMatrix4(g.matrix)),m.quaternion.copy(g.quaternion).multiply(n.setFromAxisAngle(Lt(0,1,0),x?-1.72:-1.3))}}for(let p of this.boots)p.updateMatrix();let o=Lt(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz).applyQuaternion(r),l=new ve().setFromEuler(e.set(t.fw*(s?.72:1),t.tw,t.lx*-.5,"YXZ")).premultiply(r),h=new ve().setFromEuler(e.set(t.fw*.55*(s?.72:1),t.tw*.35,t.lx*-.2,"YXZ")).premultiply(r),c=Lt(0,1,0),u=Lt(0,0,1);this.bone(0,o,c.clone().applyQuaternion(h),u.clone().applyQuaternion(h));let f=o.clone().add(Lt(0,.22,0).applyQuaternion(h));this.bone(1,f,c.clone().applyQuaternion(l),u.clone().applyQuaternion(l));let d=f.clone().add(Lt(0,.38,0).applyQuaternion(l));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head+(s?.95:0),t.lx*-.2,"YXZ")).premultiply(r),this.head.position.copy(d).add(Lt(0,.012,.012).applyQuaternion(l)),this.head.quaternion.copy(n),this.bone(2,d,c.clone().applyQuaternion(n),u.clone().applyQuaternion(n));for(let p=0;p<2;p++){let g=p?-1:1,x=3+p*5,m=f.clone().add(Lt(Ds*g,.3,0).applyQuaternion(l)),[y,M]=this.ik(m,s&&!t.abs?Lt(...p?t.R:t.L).applyQuaternion(r):Lt(...p?t.R:t.L),.29,.262,Lt(.75*g,-.6,-.55).applyQuaternion(l)),_=Lt(0,-.4,1).applyQuaternion(l);this.bone(x,m,y.clone().sub(m),_);let T=M.clone().sub(y);this.bone(x+1,y,T,_),this.bone(x+2,M,T,_),this.hv[p].copy(M);let w=o.clone().add(Lt(ba*g,0,0).applyQuaternion(h)),E=Lt(0,.17,-.05).applyMatrix4(this.boots[p].matrix),R=Lt(.18*g,.15,1).applyQuaternion(h).add(Lt(0,0,.6).applyQuaternion(this.boots[p].quaternion)),[b,S]=this.ik(w,E,.401,.36,R),P=R.clone();this.bone(x+3,w,b.clone().sub(w),P),this.bone(x+4,b,S.clone().sub(b),P);let N=this.poles[p],D=Lt(...p?t.pr:t.pl).normalize();N.position.copy(M).addScaledVector(T.normalize(),.078),N.quaternion.setFromUnitVectors(Lt(0,-1,0),D)}}},mp=()=>new Le({side:dn,depthWrite:!1,uniforms:{...Et,cZ:{value:new bt},cM:{value:new bt},cC:{value:new bt(1,1,1)},cH:{value:new bt},cS:{value:new bt},uCl:{value:.5},uStar:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 cZ,cH,cM,cC,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(cH,cM,smoothstep(0.,.26,y)),cZ,smoothstep(.16,.85,y));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+(uStar>0.?0.:smoothstep(.99985,.99993,s)*60.*uDisc));if(uStar>0.){vec3 mx=normalize(cross(uSun,vec3(0.,1.,0.))),my=cross(mx,uSun);vec2 q=vec2(dot(v,mx),dot(v,my))/.034;if(s>.9){float dm=length(q),d2=length(q-vec2(.42,.22));c+=vec3(1.5,1.55,1.7)*smoothstep(1.,.93,dm)*smoothstep(.80,.92,d2)*1.6;}}
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.115,.040)+uTime*.0011).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl+.02,1.13-uCl*.70,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*.7+cM*.3,cC,.72)*1.15+cS*pow(s,10.)*.8;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`}),cl=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3),this.d.fill(0);let n=this.g=new he;n.setAttribute("position",new xe(this.p,3).setUsage(ga)),n.setAttribute("dat",new xe(this.d,3).setUsage(ga)),this.m=new la(n,new Le({transparent:!0,depthWrite:!1,...pu,uniforms:{...Et,uAmb:{value:new bt(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:"attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",fragmentShader:"varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}"})),this.m.frustumCulled=!1,t.add(this.m)}emit(t,e,n,s,r,a,o,l){let h=this.i=(this.i+1)%this.n,c=h*3;this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.v[c]=s,this.v[c+1]=r,this.v[c+2]=a,this.d[c]=o,this.d[c+1]=o,this.d[c+2]=l}update(t,e=0){for(let n=0;n<this.n*3;n+=3){if(this.d[n]<=0)continue;this.d[n]-=t;let s=this.d[n+2]>.08,r=Math.exp(-(s?2.4:.7)*t);this.v[n]*=r,this.v[n+2]*=r,this.v[n+1]=this.v[n+1]*r-(this.d[n+2]>1?-1.5:s?1.6:8.5)*t,this.d[n+2]>1&&(this.v[n]+=e*1.4*t),this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t}this.g.attributes.position.needsUpdate=this.g.attributes.dat.needsUpdate=!0}};function gp(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new he;e.setAttribute("position",new xe(t,3));let n=new la(e,new Le({transparent:!0,depthWrite:!1,...pu,uniforms:{...Et,uA:{value:1},uC:{value:new L},uCol:{value:new bt(1,1,1)},uH:{value:800},uV:{value:new L}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.85*smoothstep(1.,.2,d));}"}));return n.frustumCulled=!1,n}var wa=class{constructor(t,e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+2,a+1,a+1,a+2,a+3)}let s=this.g=new he;s.setAttribute("position",new xe(this.p,3).setUsage(ga)),s.setAttribute("q",new xe(this.a,2).setUsage(ga)),s.setIndex(n),this.m=new oe(s,new Le({transparent:!0,depthWrite:!1,...pu,side:Oe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{...Et,uD:{value:new bt(.42,.56,.8)}},vertexShader:"attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}add(t,e,n,s,r,a,o,l){let h=this.i,c=h*6;this.p.set([t+s*o,e+r*o,n+a*o,t-s*o,e-r*o,n-a*o],c),this.a.set([0,l,1,l],h*4);let u=(h+1)%this.n;this.p.set(this.p.subarray(c,c+6),u*6),this.a[u*4+1]=this.a[u*4+3]=0,this.a[u*4+2]=1,this.i=u==this.n-1?0:u,this.i==0&&(this.a[1]=this.a[3]=0),this.g.attributes.position.needsUpdate=this.g.attributes.q.needsUpdate=!0}reset(){this.a.fill(0),this.p.fill(0),this.g.attributes.q.needsUpdate=!0}};var ke=window.FallNative,fl=i=>{let t=Math.abs(i);return t<.16?0:Math.sign(i)*(t-.16)/.84},dl=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(ke&&ke.pad){let e=ke.pad();if(e){let n=e.split(",").map(Number),s=n[6],r=[];for(let a=0;a<17;a++)r.push({pressed:!!(s>>a&1),value:s>>a&1});return r[6]={value:n[4],pressed:n[4]>.2},r[7]={value:n[5],pressed:n[5]>.2},{axes:n.slice(0,4),buttons:r}}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(h=>t[h])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,h=g=>e.buttons[g]?.pressed?1:0,c=g=>e.buttons[g]?.value||0,u=fl(l[0]||0),f=-fl(l[1]||0),d=fl(l[2]||0),p=-fl(l[3]||0);(Math.abs(u)+Math.abs(f)+Math.abs(d)+Math.abs(p)>.1||e.buttons.some(g=>g.pressed))&&(this.kind="pad"),(u||f)&&(a.lx=u,a.ly=f),(d||p)&&(a.rx=d,a.ry=p),a.lt=Math.max(a.lt,c(6)),a.rt=Math.max(a.rt,c(7)),a.lb|=h(4),a.rb|=h(5),a.a|=h(0),a.b|=h(1),a.x|=h(2),a.y|=h(3),a.resp|=h(3),a.start|=h(9),a.f4|=h(8),a.r3|=h(11),a.up|=h(12),a.down|=h(13),a.left|=h(14),a.right|=h(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let h=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=h&&this.prev[l]!==h?h:0,this.prev[l]=h}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,h=0;s.addEventListener("pointerdown",u=>{o==null&&(this.kind="touch",o=u.pointerId,s.setPointerCapture(o),l=u.clientX,h=u.clientY,r.style.left=l+"px",r.style.top=h+"px",r.style.opacity=1)}),s.addEventListener("pointermove",u=>{if(u.pointerId!=o)return;let f=(u.clientX-l)/54,d=(u.clientY-h)/54,p=Math.hypot(f,d);p>1&&(f/=p,d/=p),e[n+"x"]=Math.abs(f)<.12?0:f,e[n+"y"]=Math.abs(d)<.16?0:-d,a.style.transform=`translate(${f*38}px,${d*38}px)`});let c=u=>{u.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},pl=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(ke&&ke.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",ke&&ke.send?ke.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},ml=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,h,c)=>{let u=e.createBufferSource();u.buffer=n,u.loop=!0,u.start(0,Math.random()*2);let f=e.createBiquadFilter();f.type=l,f.frequency.value=h,f.Q.value=c;let d=e.createGain();return d.gain.value=0,u.connect(f).connect(d).connect(this.m),{f:f.frequency,g:d.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(c,u)=>c.setTargetAtTime(u,a,.06),l=this.on?1:0,h=Math.min(t/32,1);o(this.wind.f,260+h*900),o(this.wind.g,l*(.02+h*h*.42)),o(this.gl.f,300+h*1500),o(this.gl.g,l*(e?h*.32:0)),o(this.edge.f,1700+h*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],h=(u,f,d,p,g,x=0)=>{let m=t.createOscillator(),y=t.createBiquadFilter(),M=t.createGain();m.type=u,m.frequency.value=f,m.detune.value=x,y.type="lowpass",y.frequency.setValueAtTime(g,r),y.frequency.exponentialRampToValueAtTime(Math.max(90,g*.3),r+p),M.gain.setValueAtTime(0,r),M.gain.linearRampToValueAtTime(d,r+.008),M.gain.exponentialRampToValueAtTime(8e-4,r+p),m.connect(y).connect(M).connect(this.mg),m.start(r),m.stop(r+p+.02)},c=(u,f,d,p)=>{let g=t.createBufferSource(),x=t.createBiquadFilter(),m=t.createGain();g.buffer=this.n,x.type=u,x.frequency.value=f,m.gain.setValueAtTime(d,r),m.gain.exponentialRampToValueAtTime(8e-4,r+p),g.connect(x).connect(m).connect(this.mg),g.start(r,Math.random()*2),g.stop(r+p+.02)};if(a%4==0||e>.6&&a==14){let u=t.createOscillator(),f=t.createGain();u.frequency.setValueAtTime(140,r),u.frequency.exponentialRampToValueAtTime(42,r+.11),f.gain.setValueAtTime(.95,r),f.gain.exponentialRampToValueAtTime(.001,r+.26),u.connect(f).connect(this.mg),u.start(r),u.stop(r+.28)}if((a==4||a==12)&&c("bandpass",1900,.42,.17),(a%2==0||e>.45)&&c("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&h("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let u of l)for(let f of[-7,7])h("sawtooth",n(u+24),.034,1.85,700+e*1600,f);if(e>.22){let u=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&h("square",n(u+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}ui(t){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;for(let[s,r,a]of t?[[520,.09,.1],[780,.14,.08]]:[[1250,.035,.035]]){let o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*(t?1.5:.8),n+r),l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(8e-4,n+r),o.connect(l).connect(this.m),o.start(n),o.stop(n+r+.02)}}hit(t=1,e=260){if(!this.c||!this.on||document.body.dataset.v=="menu")return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var xp=()=>new L,Rr=30,sy=Rr*40,gl=class{constructor(t){this.sk=t,this.f=[],this.acc=0,this.tp=xp(),this.tq=new ve,this.keys=[]}clear(){this.f=[],this.keys=[]}rec(t,e){if(this.acc+=t,this.acc<1/Rr)return;this.acc=Math.min(this.acc-1/Rr,1/Rr);let n=this.sk,s=n.parts(),r=new Float32Array(s.length*7);n.root.updateMatrixWorld(!0),s.forEach((a,o)=>{a.getWorldPosition(this.tp).toArray(r,o*7),a.getWorldQuaternion(this.tq).toArray(r,o*7+3)}),this.f.push({a:r,fx:[n.flex.value.x,n.flex.value.y],...e}),this.f.length>sy&&this.f.shift()}get len(){return Math.max(0,(this.f.length-1)/Rr)}show(t){let e=this.f.length;if(!e)return null;let n=Math.max(0,Math.min(e-1.001,t*Rr)),s=n|0,r=n-s,a=this.f[s],o=this.f[Math.min(e-1,s+1)],l=this.sk,h=l.parts(),c=new ve,u=xp(),f=Math.hypot(a.p[0]-o.p[0],a.p[2]-o.p[2])>4;l.root.position.set(0,0,0),l.root.quaternion.identity(),h.forEach((p,g)=>{p.position.fromArray(a.a,g*7),p.quaternion.fromArray(a.a,g*7+3),f||(p.position.lerp(u.fromArray(o.a,g*7),r),p.quaternion.slerp(c.fromArray(o.a,g*7+3),r))}),l.flex.value.set(a.fx[0]+(o.fx[0]-a.fx[0])*r,a.fx[1]+(o.fx[1]-a.fx[1])*r);let d=(p,g)=>f?p.slice():p.map((x,m)=>x+(g[m]-x)*r);return{...a,p:d(a.p,o.p),v:d(a.v,o.v)}}addKey(t,e){this.keys=this.keys.filter(n=>Math.abs(n.t-t)>.15),this.keys.push({t,p:e.position.clone(),q:e.quaternion.clone(),f:e.fov}),this.keys.sort((n,s)=>n.t-s.t)}path(t,e){let n=this.keys;if(!n.length)return!1;let s=0;for(;s<n.length-1&&n[s+1].t<=t;)s++;let r=n[s],a=n[Math.min(n.length-1,s+1)],o=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+2)];if(r==a||t<=r.t)return e.position.copy(r.p),e.quaternion.copy(r.q),e.fov=r.f,!0;let h=(t-r.t)/(a.t-r.t),c=h*h,u=c*h,f=p=>.5*(2*r.p[p]+(a.p[p]-o.p[p])*h+(2*o.p[p]-5*r.p[p]+4*a.p[p]-l.p[p])*c+(3*r.p[p]-o.p[p]-3*a.p[p]+l.p[p])*u),d=c*(3-2*h);return e.position.set(f("x"),f("y"),f("z")),e.quaternion.slerpQuaternions(r.q,a.q,d),e.fov=r.f+(a.f-r.f)*d,!0}};var mu=(i=0,t=0,e=0)=>new L(i,t,e),ry=(i,t=0,e=1)=>i<t?t:i>e?e:i;var gu=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],vp=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],yp=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),ay=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],Mp=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),bp=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],xu=Mp,vu=bp,oy=[[5,0,.24],[6,0,.24],[7,0,.2],[8,0,.2],[7,2,.17],[8,2,.17],[11,1,.36],[12,1,.36],[11,2,.27],[12,2,.27],[13,14,.17],[11,12,.16],[13,0,.3],[14,0,.3],[7,8,.1],[5,1,.24],[6,1,.24]].map(i=>[i[0],i[1],i[2],9,.8]),_p={air:{ha:[.62,.62,.22],el:[.44,.54,-.02],kn:[.17,-.3,.24],ft:[.2,-.62,.02]},brace:{ha:[.2,.62,.52],el:[.34,.42,.22],kn:[.15,-.2,.34],ft:[.15,-.48,.1]},curl:{ha:[.12,.62,.3],el:[.27,.38,.24],kn:[.12,.1,.38],ft:[.12,-.22,.22]},slide:{ha:[.66,.52,.16],el:[.44,.44,.04],kn:[.22,-.34,.18],ft:[.3,-.68,.02]}},xl=class{constructor(t){this.w=t,this.k=1,this.p=gu.map(()=>mu()),this.o=gu.map(()=>mu()),this.on=!1,this.hits=[],this.pose=JSON.parse(JSON.stringify(_p.air))}start(t,e,n,s,r){let a=(h,c)=>t[h].distanceTo(t[c]);if(r){let h=(c,u,f=1)=>[c,u,a(c,u),a(c,u),f];xu=[h(17,18),h(19,20),h(17,19),h(18,20),h(17,20),h(18,19)],vu=[h(13,17),h(13,18),h(15,17,.8),h(14,19),h(14,20),h(16,19,.8),h(13,19),h(14,18)]}else xu=Mp,vu=bp;this.bd=r;let o=t[0];t.forEach((h,c)=>{this.p[c].copy(h);let u=h.clone().sub(o),f=e.clone().add(n.clone().cross(u));this.o[c].copy(h).addScaledVector(f,-1/120)}),this.ej=[!1,!1],this.hard=s,this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.touch=0,this.first=0,this.air=0,this.seed=Math.random()*9;let l=o;this.rails=this.w.rails.filter(h=>h.pts.some(c=>Math.abs(c[0]-l.x)<26&&Math.abs(c[2]-l.z)<34))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],h=l.x-o.x,c=l.y-o.y,u=l.z-o.z,f=Math.hypot(h,c,u)||1e-5,d=f<s?s:f>r?r:f;if(d==f)return;let p=vp[e],g=vp[n],x=(f-d)/f*a/(p+g);o.x+=h*x*p,o.y+=c*x*p,o.z+=u*x*p,l.x-=h*x*g,l.y-=c*x*g,l.z-=u*x*g}frame(){let t=this.p,e=t[1].clone().sub(t[0]).normalize(),n=t[9].clone().sub(t[10]);return n.addScaledVector(e,-n.dot(e)).normalize(),{u:e,s:n,f:n.clone().cross(e)}}muscles(t){let e=this.p,n=this.vel.length(),s=this.om||0,r=this.touch<=0?s>5?"curl":this.t<.12?"air":"brace":n>3.2?s>4.5?"curl":"slide":null,a=this.frame();if(r){let c=_p[r],u=1-Math.exp(-7*t);for(let f in c)for(let d=0;d<3;d++)this.pose[f][d]+=(c[f][d]-this.pose[f][d])*u}let o=(r?this.touch>0?.02:.03:.004*Math.max(0,1-this.rest))*this.k*Math.max(.25,1-this.hurt*.55);if(o<=0)return;let l=this.t*9+this.seed;for(let[c,u,f]of[["ha",7,8],["el",5,6],["kn",11,12],["ft",13,14]])for(let d=0;d<2;d++){let p=d?f:u,g=d?-1:1,x=this.pose[c],m=c=="ha"||c=="el",y=this.touch<=0&&m?Math.sin(l+(d?2.6:0))*.22:this.touch>0&&n>3?Math.sin(l*.8+d*2+(m?0:1.6))*.1:0,M=x[0]*g,_=x[1]+y,T=x[2]+(this.touch<=0&&m?Math.cos(l+(d?2.6:0))*.22:y*.6),w=e[0].clone().addScaledVector(a.s,M).addScaledVector(a.u,_).addScaledVector(a.f,T),E=w.sub(e[p]),R=E.length();R>.5&&E.multiplyScalar(.5/R),e[p].addScaledVector(E,o);let b=c=="ha"||c=="el"?1:0;e[b].addScaledVector(E,-o*.28)}let h=e[1].clone().addScaledVector(a.u,.185).addScaledVector(a.f,.05).sub(e[2]);e[2].addScaledVector(h,.05*(.35+.65*this.k))}spine(){let t=this.p,e=this.frame(),n=t[3].clone().sub(t[4]);n.addScaledVector(e.u,-n.dot(e.u));let s=n.dot(e.s),r=n.dot(e.f),a=Math.atan2(r,s),o=.62;if(Math.abs(a)>o){let c=(Math.abs(a)-o)*Math.sign(a)*.35,u=.185;for(let[f,d]of[[3,1],[4,-1]]){let p=e.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.f,Math.sin(a)),g=p.clone().applyAxisAngle(e.u,c).sub(p);t[f].addScaledVector(g,d*u)}for(let[f,d]of[[9,1],[10,-1]])t[f].addScaledVector(e.f,d*c*.05)}let l=t[11].clone().add(t[12]).multiplyScalar(.5).sub(t[0]),h=l.dot(e.f);if(h<-.1){let c=(-.1-h)*.35;t[11].addScaledVector(e.f,c),t[12].addScaledVector(e.f,c),t[0].addScaledVector(e.f,-c*.5)}}step(t,e){this.t+=t;let n=this.p,s=this.o;this.hits.length=0;let r=this.up0||mu(0,1,0);for(let l=0;l<n.length;l++){let h=n[l],c=s[l],u=(h.x-c.x)*.9993,f=(h.y-c.y)*.9993,d=(h.z-c.z)*.9993,p=Math.hypot(u,f,d);p>.36&&(u*=.36/p,f*=.36/p,d*=.36/p),c.copy(h),h.x+=u,h.y+=f-e*t*t,h.z+=d}this.hurt=Math.max(0,(this.hurt||0)-t*.7),this.touch-=t,this.muscles(t);for(let l=0;l<10;l++){for(let c of yp)this.con(c);for(let c of ay)this.con(c);for(let c of oy)this.con(c);for(let c of xu)this.con(c);vu.forEach((c,u)=>{let f=u<3||u==6?0:1;(this.bd||!this.ej[f])&&this.con(c)}),this.spine();let h=this.frame();for(let[c,u,f,d]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let p=(n[c].x+n[f].x)/2,g=(n[c].y+n[f].y)/2,x=(n[c].z+n[f].z)/2,m=(n[u].x-p)*h.f.x+(n[u].y-g)*h.f.y+(n[u].z-x)*h.f.z-(d>0?.02:0);if(m*d<0){let y=-m*.5;n[u].addScaledVector(h.f,y),n[c].addScaledVector(h.f,-y*.4),n[f].addScaledVector(h.f,-y*.4)}}(l%3==2||l==9)&&this.collide()}for(let l of yp)this.con(l);this.imp>2.5&&(this.hurt=Math.min(1,Math.max(this.hurt,this.imp/13))),this.touch>0&&!this.first&&(this.first=this.t),this.vel.set(n[0].x-s[0].x,n[0].y-s[0].y,n[0].z-s[0].z).divideScalar(t);let a=this.frame();this.om=(this.om||0)*.9+.1*Math.min(20,r.angleTo(a.u)/t),this.up0=a.u;let o=0;for(let l=0;l<17;l++)o+=n[l].distanceTo(s[l]);this.rest=o/17/t<.5?this.rest+t:0}collide(){let t=this.w,e=this.p,n=this.o,s=Math.hypot(e[0].x-n[0].x,e[0].z-n[0].z)*120;for(let r=0;r<e.length;r++){let a=e[r],o=n[r],l=gu[r],h=t.height(a.x,a.z)+l;if(a.y<h){let u=-(t.height(a.x+.25,a.z)-t.height(a.x-.25,a.z))/.5,f=-(t.height(a.x,a.z+.25)-t.height(a.x,a.z-.25))/(2*.25),d=1/Math.hypot(u,1,f),p=(h-a.y)*d,g=u*d,x=d,m=f*d,y=a.x-o.x,M=a.y-o.y,_=a.z-o.z,T=y*g+M*x+_*m;if(r<17&&(this.touch=.1,-T*120>1.4?(this.imp=Math.max(this.imp,-T*120),this.hits.push([a.x,h-l,a.z,-T*120])):this.hits.push([a.x,h-l,a.z,0])),this.hard&&!this.bd&&-T*120>4.2)for(let V=0;V<2;V++)(r==13+V||r==15+V||r==17+V*2||r==18+V*2)&&!this.ej[V]&&(this.ej[V]=!0,this.pop=1);if(p>.04){let V=p-.04;o.x+=g*V,o.y+=x*V,o.z+=m*V}a.x+=g*p,a.y+=x*p,a.z+=m*p;let w=y-g*T,E=M-x*T,R=_-m*T,b=Math.hypot(w,E,R)||1e-6,S=r>16,P=r>12&&r<17,N=S?.035:P?.62:r==2?.22:r==7||r==8?.5:s>7?.24:.44,D=Math.min(1,(Math.max(0,-T)*N*1.5+p*N*.9)/b);o.x+=w*D+g*T*.9,o.y+=E*D+x*T*.9,o.z+=R*D+m*T*.9}if(r<17){let c=t.hitTree(a.x,a.y,a.z,.22+l);if(c){let u=Math.hypot(...c)||1,f=.22+l-u;a.x-=c[0]/u*f,a.z-=c[1]/u*f;let d=((a.x-o.x)*c[0]+(a.z-o.z)*c[1])/u;d>.02&&(this.imp=Math.max(this.imp,d*120),o.x+=c[0]/u*d*.92,o.z+=c[1]/u*d*.92)}for(let u of this.rails)for(let f=1;f<u.pts.length;f++){let d=u.pts[f-1],p=u.pts[f],g=p[0]-d[0],x=p[1]-d[1],m=p[2]-d[2],y=ry(((a.x-d[0])*g+(a.y-d[1])*x+(a.z-d[2])*m)/(g*g+x*x+m*m)),M=a.x-d[0]-g*y,_=a.y-d[1]-x*y,T=a.z-d[2]-m*y,w=Math.hypot(M,_,T),E=l+.09+(u.w>.3?.2:0);if(w<E&&w>1e-4){let R=(E-w)/w,b=((a.x-o.x)*M+(a.y-o.y)*_+(a.z-o.z)*T)/w;a.x+=M*R,a.y+=_*R,a.z+=T*R,b<0&&(this.imp=Math.max(this.imp,-b*120),o.x+=M/w*b*.85,o.y+=_/w*b*.85,o.z+=T/w*b*.85)}}if(r<3){let u=t.hitHouse(a.x,a.y,a.z);if(u){for(let f of e)f.x-=u[0]*.002,f.z-=u[1]*.002;o.copy(a)}}}}}};var tn=(i,t,e,n)=>({k:"jump",x:i,z:t,a:e,R:+(n.v*n.v/10).toFixed(1),h:0,...n}),ri=(i,t,e,n,s,r,a)=>{let o=Math.min(24,Math.max(13,Math.atan(1.9*n/e)*43)),l=Math.tan(o/57.3),h=s*1.1,c=Math.sqrt(9.81*h*h/(2*Math.cos(o/57.3)**2*(h*l+.6+s*.06)));return tn(i,t,0,{v:+c.toFixed(1),th:+o.toFixed(1),T:s,ld:27+s*.2,Ld:r,w:a+1,H:n*.8})},It=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),Zn=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),zn={cloudline:{n:"Cloudline Park",d:"Three lines, one creek, one pipe",time:"cycle",crags:[[-116,48,24,34,17,1],[104,66,26,30,19,-1],[-148,-168,18,40,12,1],[-122,-14,14,24,9,1],[92,152,18,36,11,-1],[-112,208,20,34,12,1],[168,-250,16,60,9,-1],[-168,-330,18,60,9,1],[116,300,22,40,12,-1],[-118,340,18,30,8,1]],rocks:[[3,-45,-322,1.2,1.1,.4],[2,-41,-290,3.3,1.5,.35],[3,17,-306,.4,1.3,.35],[2,-44,-160,5.1,1.7,.35],[3,-38,-138,2.2,1,.4],[3,25,-104,4,1.4,.35],[2,-34,156,1,1.9,.35],[3,-31,128,2.8,1.2,.4],[2,75,-58,2,1.6,.4],[3,-76,288,.7,1.7,.3],[2,24,270,3.9,1.3,.35]],sc:[tn(-18,-330,0,{v:16.8,th:22,T:22,ld:35,Ld:36,w:11,H:5}),tn(5,-190,.09,{v:15.4,th:19,T:17,ld:33.5,Ld:30,w:10,H:3.8}),tn(-14,-36,-.09,{v:16.4,th:21,T:20.5,ld:35,Ld:34,w:11,H:4.8}),tn(12,205,0,{v:17.4,th:23,T:24,ld:36,Ld:40,w:12,H:5.6}),tn(-70,-370,0,{v:13.2,th:17,T:12,ld:31,Ld:22,w:8,H:1.8}),tn(-77,-286,-.04,{v:13.4,th:18,T:12.5,ld:32,Ld:22,w:8,H:1.6}),tn(-62,-203,.11,{v:13.8,th:17,T:13.5,ld:32,Ld:24,w:9,H:2}),tn(-70,-28,.02,{v:14.2,th:18,T:14,ld:32,Ld:25,w:9,H:2.2}),tn(-56,180,.03,{v:14.6,th:19,T:14.5,ld:32.5,Ld:26,w:9,H:2.4}),tn(-112,-385,0,{v:10.6,th:14,T:7,ld:28,Ld:14,w:7,H:.9}),tn(-111,-276,.02,{v:10,th:15,T:5.5,ld:28,Ld:12,w:5.5,H:.5}),tn(-93,-146,-.05,{v:10.6,th:16,T:6,ld:29,Ld:13,w:5.5,H:.5}),tn(50,-330,.02,{v:9,th:3,R:40,T:13,ld:22,Ld:18,w:24,H:.8,step:1}),tn(45,-128,.06,{v:9,th:3,R:40,T:14,ld:23,Ld:18,w:20,H:.8,step:1}),tn(40,84,.04,{v:9,th:3,R:40,T:13,ld:24,Ld:18,w:18,H:1,step:1}),tn(-41,-112,-.42,{v:9.5,th:19,T:4.5,ld:32,Ld:13,w:5,H:1.6}),tn(27,-52,.36,{v:9.5,th:20,T:4.5,ld:32,Ld:13,w:5,H:1.6}),tn(-33,108,.3,{v:9.5,th:19,T:4.5,ld:32,Ld:13,w:5,H:1.5}),{k:"pipe",x:112,z0:-330,z1:-60},{k:"roller",x:105,z:-22,w:13,h:1.3,len:15,a:-.35},{k:"roller",x:98,z:-3,w:13,h:1.4,len:15,a:-.42},{k:"roller",x:89,z:16,w:12,h:1.5,len:16,a:-.45},{k:"bank",h:3.2,w:11,p:[[28,-152],[34,-132],[35,-112],[30,-94],[21,-80]]},{k:"bank",h:3,w:10,p:[[-84,8],[-82,26],[-76,44],[-66,60],[-54,72]]},{k:"bank",h:3.4,w:12,p:[[64,232],[66,256],[62,280],[53,302],[40,320]]},{k:"bank",h:3,w:11,p:[[-80,236],[-80,262],[-73,288],[-60,310]]},{k:"dome",x:-36,z:352,r:17,h:3.2},{k:"cone",x:32,z:372,r:11,h:3},{k:"dome",x:0,z:418,r:20,h:2.6}],rails:[It("box",38,-404,9,{a:.03}),It("rail",55,-396,11,{a:.05}),It("flatdown",43,-326,17,{a:.02,fit:[0,9.4,17]}),It("kink",56,-324,18,{a:0,fit:[0,7.4,13,18]}),It("rainbow",45,-262,13,{A:1.9,a:-.1}),It("rail",33,-212,22,{a:.05}),It("box",60,-196,10,{a:-.06}),It("flatdown",40,-125,17,{a:.06,fit:[0,11,17]}),It("ledge",53,-124,12,{a:.06}),It("s",54,-70,16,{a:-.04}),It("up",39,-34,13,{a:.03}),It("kink",47,12,21,{a:-.05}),It("flatdown",36,88,17,{a:.04,fit:[0,9,17]}),It("rainbow",49,86,12,{A:1.4,a:.1}),It("rail",44,156,20,{a:0}),It("box",58,172,11,{a:.05}),It("flatdown",-90,-199,18,{a:.1,fit:[0,7,18]}),It("rail",-52,62,15,{a:.1}),It("rainbow",14,318,16,{A:2.3,a:-.08}),It("kink",-14,322,18,{a:.06}),It("box",-58,352,12,{a:.22}),It("rail",8,366,18,{a:-.03}),It("ledge",52,346,12,{a:-.2})],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["Big line",-18,-425,56],["Rail line",46,-440,30],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[-36,-398],[-92,-398],[10,-352],[-46,-350],[-92,-322],[28,-350],[70,-346],[96,-300],[96,-212],[96,-124],[-30,-222],[26,-200],[-88,-214],[22,-168],[66,-140],[-52,-128],[64,-72],[-34,-44],[12,-22],[-88,-44],[32,-4],[62,14],[-36,34],[24,72],[58,98],[-66,72],[-10,118],[30,158],[-30,190],[32,226],[-76,172],[62,196],[-34,250],[40,294],[-50,312],[30,346],[-22,386],[54,392]],nets:[[[-29,-330],[-30,-312],[-31,-300]],[[-140,-300],[-142,-270],[-139,-240],[-134,-214],[-128,-190]],[[-104,-10],[-97,10],[-92,28],[-88,48],[-86,66]],[[93,30],[84,46],[80,64],[78,84]],[[25,200],[26,220],[26,238]]],b:[[-140,-462,9,6.5,.12,3.4],[137,446,8,6,-.1,3.2],[-128,456,15,9,.22,4.2]]},crown:{n:"Crown Slopestyle",d:"Contest course: rails, giant kickers, pipe finish",time:"teal",sc:[...[-215,-55,110].flatMap(i=>[ri(-40,i,11,2.9,15,29,9),ri(2,i,16,4.4,23,40,11),ri(48,i,19,5.5,30,48,12)]),{k:"pipe",x:0,z0:275,z1:500},{k:"cone",x:-52,z:235,r:11,h:4},{k:"cone",x:54,z:240,r:11,h:4}],rails:[It("flatdown",-36,-455,16),It("rainbow",0,-455,18,{A:2.4}),It("kink",36,-455,19),It("box",-18,-455,14),It("rail",18,-455,16),It("up",-36,-385,17),It("s",0,-385,20),It("flatdown",36,-385,18),It("ledge",18,-385,15),It("rail",-18,-385,18),It("kink",-36,-318,24),It("rail",0,-318,26),It("rainbow",36,-318,22,{A:3.2}),It("box",18,-318,16,{h:.75}),It("log",-18,-318,16)],spots:[["Course start",0,-505,30],["Kicker row, medium",-40,-275,52],["Kicker row, big",2,-285,64],["Kicker row, giant",48,-290,74],["Pipe finish",0,215,46]],lifts:[["chair_lift",[[-94,500],[-94,-510]]]],lamps:[-440,-340,-240,-130,-20,90,200,310,420].flatMap(i=>[[-72,i],[80,i+30]]),b:[[-60,-528,16,9,.1,5],[62,-532,14,9,-.15,5],[70,520,22,12,.1,6]]},ridge:{n:"Wolf Ridge",d:"Natural gully, spines, cliffs, tight trees",time:"violet",sc:[...Zn(0,-420,7,140,(i,t,e)=>({k:"cliff",x:[-70,62,-64,78,-82,58,-70][e],z:t,w:[26,30,24,32,28,30,34][e],h:[2.8,3.8,4.6,5.2,3.6,6,7.2][e],run:22})),...Zn(0,-470,22,46,(i,t,e)=>({k:"dome",x:(e%2?1:-1)*(58+Math.sin(e*2.7)*26),z:t+Math.cos(e*3.1)*12,r:5+e%3*1.8,h:1.6+e%4*.5}))],rails:[It("log",60,-380,14),It("log",-58,-150,17),It("log",64,90,18),It("log",-66,330,20)],spots:[["The gully",3,-575,34],["Spine face",70,-540,30],["Cliff bands",-70,-520,32],["Lower gully",27,60,40]],lifts:[["chair_lift",[[150,540],[150,-590]]]],lamps:[]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...Zn(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...Zn(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),ri(-60,-250,9,2.2,9,26,8),ri(58,60,11,2.8,12,32,9),ri(-50,260,12,3,14,34,9)],rails:[It("log",6,-330,13),It("log",-22,-90,16),It("log",30,170,15),It("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...Zn(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...Zn(0,-318,7,96,(i,t,e)=>[It("ledge",-5,t,11),It("ledge",6,t+3,9,{h:.75}),It("kink",-1,t+14,13)][e%3]),...Zn(0,-300,6,110,(i,t,e)=>It(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:Zn(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...Zn(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...Zn(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...Zn(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.2,len:20})),ri(0,-300,8,1.8,9,20,8),ri(0,-200,9,2.1,10,22,8),ri(0,-95,10,2.5,12,25,9),ri(0,30,12,3.1,15,30,10),ri(0,165,14,3.8,19,36,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...Zn(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[It("rainbow",50,-330,12,{A:1.4}),It("rainbow",50,-265,15,{A:2}),It("box",50,-205,14),It("rainbow",48,-90,20,{A:3}),It("s",48,-20,20),It("rail",48,110,18),It("rainbow",46,170,24,{A:3.6}),It("kink",-62,60,18),It("flatdown",-62,120,15),It("box",-62,185,18),It("rail",-62,250,22),It("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var ft=i=>document.getElementById(i),ot=(i,t=0,e=1)=>i<t?t:i>e?e:i,le=(i,t,e)=>i+(t-i)*e,Mt=(i=0,t=0,e=0)=>new L(i,t,e),An=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),Kt=(i,t)=>1-Math.exp(-i*t),we={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},Jn={day:{n:"Midday",el:36,az:-38,sun:[1,.95,.86],si:4.7,z:[.018,.13,.47],m:[.09,.36,.74],h:[.5,.75,.92],c:[1.05,1.05,1.08],s:[1,.88,.66],env:.72,fog:1/17e3,fs:[.95,.92,.85],cl:.5,snow:0,ex:.74,vol:5e-5,night:0,wind:.35},teal:{n:"Morning",el:25,az:-58,sun:[1,.8,.6],si:5.8,z:[.018,.14,.36],m:[.13,.42,.62],h:[.86,.72,.62],c:[1.15,.8,.7],s:[1,.66,.4],env:.72,fog:1/16e3,fs:[1.05,.74,.52],cl:.56,snow:0,ex:.96,vol:11e-5,night:0,wind:.3},sunset:{n:"Sunset",el:11,az:14,sun:[1,.6,.38],si:6,z:[.035,.075,.25],m:[.26,.24,.44],h:[1.05,.52,.36],c:[1.3,.66,.52],s:[1,.5,.24],env:.76,fog:1/13e3,fs:[1.1,.5,.3],cl:.58,snow:0,ex:.92,vol:9e-5,night:0,wind:.3},violet:{n:"Dusk",el:24,az:-105,sun:[1,.62,.46],si:5.8,z:[.06,.11,.29],m:[.3,.33,.5],h:[.95,.62,.6],c:[.92,.74,.86],s:[.95,.52,.42],env:.82,fog:1/16e3,fs:[.95,.52,.55],cl:.54,snow:0,ex:1.12,vol:1e-4,night:0,wind:.3},haze:{n:"Pink haze",el:14,az:6,sun:[1,.6,.5],si:3.4,z:[.82,.42,.48],m:[.95,.46,.52],h:[1.02,.52,.55],c:[1.05,.6,.62],s:[1,.5,.4],env:.85,fog:1/520,fs:[1.3,.72,.62],cl:.2,snow:0,ex:.98,vol:6e-4,night:0,wind:.6},night:{n:"Night",el:40,az:30,sun:[.5,.66,1],si:.85,z:[.004,.007,.03],m:[.007,.012,.045],h:[.016,.026,.075],c:[.05,.06,.11],s:[.08,.11,.2],env:.8,fog:1/9e3,fs:[.03,.05,.1],cl:.36,snow:0,ex:1.7,vol:3e-4,night:1,wind:.25},storm:{n:"Snowfall",el:40,az:20,sun:[.86,.92,1],si:1.05,z:[.42,.48,.55],m:[.5,.56,.63],h:[.62,.68,.75],c:[.7,.75,.8],s:[.4,.4,.4],env:1.25,fog:1/520,fs:[.7,.75,.8],cl:.98,snow:1,ex:.92,vol:.0011,night:0,wind:1.6}},Su={low:{hp:640,ms:2,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{hp:900,ms:4,sh:2048,near:260,nr:66,far:1500,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6,vol:7,ssr:0},npc:3,soft:0},high:{hp:1080,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,vol:14,ssr:20,hq:1},npc:5,soft:16},ultra:{hp:1600,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:20,vol:26,ssr:34,hq:1},npc:6,soft:20}},Tl=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),X={place:we.get("park","cloudline"),spot:0,sky:null,q:we.get("q",Tl?"medium":"high"),look:{gear:0,...ul[0],...we.get("look",{})},snd:we.get("snd",!0),cam:we.get("cam",0),mus:we.get("mus",!0),ov:we.get("ov2",!1),state:"boot"};zn[X.place]||(X.place="cloudline");var Mi=new URLSearchParams(location.search);Mi.get("q")&&(X.q=Mi.get("q"));Mi.get("sky")&&(X.sky=Mi.get("sky"));Mi.get("place")&&(X.place=Mi.get("place"));var an={...Su[X.q]||Su.medium},bi=new Lo({canvas:ft("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});bi.shadowMap.enabled=!0;bi.shadowMap.type=Yh;bi.toneMapping=fi;bi.outputColorSpace=rs;var qe=new sa;qe.fog=new Do(16777215,1e-5);var wt=new ln(62,1,.12,6e4),Rn=new ma(16777215,4);Rn.castShadow=!0;Rn.shadow.mapSize.set(an.sh,an.sh);var Pa=34;Object.assign(Rn.shadow.camera,{left:-Pa,right:Pa,top:Pa,bottom:-Pa,near:1,far:420});Rn.shadow.bias=-4e-4;Rn.shadow.normalBias=.05;Rn.shadow.radius=2.2;qe.add(Rn,Rn.target);var Vn=new ma(16777215,0);Vn.castShadow=!0;Vn.shadow.mapSize.set(an.sh2,an.sh2);var vl=190;Object.assign(Vn.shadow.camera,{left:-vl,right:vl,top:vl,bottom:-vl,near:1,far:1100});Vn.shadow.bias=-9e-4;Vn.shadow.normalBias=.35;Vn.shadow.autoUpdate=!1;Vn.shadow.needsUpdate=!0;qe.add(Vn,Vn.target);var wu=Mt(1e9,0,0);rp(an.soft);op();var Al=mp(),Ll=new oe(new qo(100,48,32),Al);Ll.frustumCulled=!1;Ll.renderOrder=5;qe.add(Ll);var Dr=gp(Tl?2200:5e3);qe.add(Dr);var Y=new Ma(qe,an);Y.initTrees(bi);var $n=new cl(qe,an.spray),us=new wa(qe),Ur=new wa(qe),Yt=null,Fn=new dl,_e=new ml;_e.on=X.snd;_e.mus=X.mus;var ly=new Je(4,4,{type:vn,samples:an.ms}),ai=new rl(bi,ly);ai.renderToScreen=!0;var cy=new al(qe,wt);ai.addPass(cy);var kn=null;if(an.L){for(let i of[ai.renderTarget1,ai.renderTarget2])i.depthTexture=new gr(4,4,ki);kn=new ll(wt,an.L),kn.lights=[Rn,Vn],ai.addPass(kn)}var El=new wr(new ct(256,256),.22,.55,1.15);El.enabled=!!an.bloom;ai.addPass(El);var Hi=new Sr({uniforms:{tDiffuse:{value:null},uEx:{value:1},uSp:{value:0},uSunP:{value:new L},uSunC:{value:new bt},uT:{value:0},uA:{value:1},uN:{value:0},uFl:{value:0},uPx:{value:new ct(.001,.001)},uShp:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl,uShp;uniform vec2 uPx;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
{vec3 a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo*.92,hi*1.08);}
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
if(uSunP.z>0.&&uSunP.x>0.&&uSunP.x<1.&&uSunP.y>0.&&uSunP.y<1.){float vis=smoothstep(2.5,8.,dot(texture2D(tDiffuse,uSunP.xy).rgb,vec3(.33)));vec2 q=(u-uSunP.xy)*vec2(uA,1.);float rr=length(q),an=atan(q.y,q.x);float st=pow(abs(cos(an*3.+.4)),60.)*exp(-rr*9.)+pow(abs(cos(an*7.+1.)),90.)*exp(-rr*16.)*.7;c+=uSunC*vis*(st*2.2+exp(-rr*26.)*1.6);}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.42);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`});ai.addPass(Hi);var vi=1;function Dl(){let i=innerWidth,t=innerHeight,e=Math.min(i,t),n=devicePixelRatio||1,s=Math.min(n,Math.max(1080,an.hp)/e),r=Math.min(s,an.hp/e)*vi;bi.setPixelRatio(s),bi.setSize(i,t,!1),ai.setPixelRatio(r),ai.setSize(i,t),wt.aspect=i/t,wt.updateProjectionMatrix(),$n.m.material.uniforms.uH.value=Dr.material.uniforms.uH.value=t*r,Hi.uniforms.uA.value=i/t,Hi.uniforms.uPx.value.set(1/(i*r),1/(t*r)),Hi.uniforms.uShp.value=le(.85,.45,ot((r/s-.6)/.4))}addEventListener("resize",Dl);Dl();var hy=an.L?an.L.hq?5:3:2,fs=new Zo(16773336,0,60,.62,.65,1.4),Du=Array.from({length:hy},()=>new $o(16763274,0,46,1.5));fs.visible=!1;qe.add(fs,fs.target);for(let i of Du)i.visible=!1,qe.add(i);function uy(i){fs.visible=!!i;for(let t of Du)t.visible=!!i;fs.intensity=60*ot(i*1.6),Y.lampH&&(Y.lampH.material.emissiveIntensity=9*i)}var yu=null,fy=new mr(bi),Ua=Jn.day;for(let i in Jn)Jn[i].k=i;var Ce={h:16.6,last:0,ev:0,busy:!1,w:null,sun:null},Us=[[0,"night"],[4.9,"night"],[6.1,"teal"],[8.6,"day"],[15.8,"day"],[17.9,"sunset"],[19,"violet"],[20.3,"night"],[24,"night"]];function Uu(i){let t=0;for(;t<Us.length-2&&i>=Us[t+1][0];)t++;let e=Jn[Us[t][1]],n=Jn[Us[t+1][1]],s=ot((i-Us[t][0])/(Us[t+1][0]-Us[t][0])),r={};for(let h in e)r[h]=typeof e[h]=="number"?le(e[h],n[h],s):Array.isArray(e[h])?e[h].map((c,u)=>le(c,n[h][u],s)):(s<.5?e:n)[h];let a=i>5.3&&i<19.7,o=a?(i-5.3)/14.4:(i+4.3)%24/9.6,l=ot(Math.min(o,1-o)*(a?14:9));return r.el=Math.max(2.5,(a?43:46)*Math.sin(Math.PI*o)),r.az=a?le(-98,64,o):le(-60,70,o),r.sun=a?r.sun:Jn.night.sun,r.si=(a?le(5.2,4.2,ot(r.el/30)):.85)*l*l*(3-2*l),r.night=a?ot(1-(r.el-1)/9)*.6*(i>12||i<7?1:0):1,r.k="cycle",r}function za(i){if(X.sky=i,we.set("sky",i),i=="cycle"){Ce.sun=null,Tu(Uu(Ce.h),"cycle",1);return}Tu(Jn[i]||Jn.day,i,1)}function dy(i){if(X.sky!="cycle"||(Ce.h=(Ce.h+i*24/780)%24,(Ce.last+=i)<.2))return;Ce.last=0,Tu(Uu(Ce.h),"cycle",0),(Ce.ev+=.2)>4&&(Ce.ev=0,Lp());let t=Et.uSun.value;Ce.w&&!Ce.busy&&(!Ce.sun||Ce.sun.angleTo(t)>.035)&&(Ce.busy=!0,Ce.sun=t.clone(),Ce.w.postMessage({sun:t.toArray()}))}function py(){if(!Ce.w){try{Ce.w=new Worker("bake.js")}catch{return}Ce.w.onmessage=i=>{if(Ce.busy=!1,X.sky!="cycle"||Ce.id!=X.place)return;let{a:t,b:e}=i.data,n=Y.M,s=Y.Qd;for(let r=0,a=0;r<t.length;r++,a+=4)n[a+3]=t[r],s[a+1]=e[r];Et.uMask.value.needsUpdate=!0,Et.uNrm.value.needsUpdate=!0}}Ce.id=X.place,Ce.busy=!1,Ce.w.postMessage({H:Y.HS,N:Y.N,S:Y.S,n:Y.q.gi})}function Tu(i,t,e){Ua=i;let n=i.el*Math.PI/180,s=i.az*Math.PI/180+Math.PI;Et.uSun.value.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n)).normalize(),Rn.color.setRGB(...i.sun),Rn.intensity=i.si,Et.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.si/4),Et.uFogSun.value.setRGB(...i.fs),Et.uNight.value=i.night,Et.uWind.value=i.wind,Et.uCloud.value=t=="day"?.5:t=="storm"||t=="haze"?0:.35,uy(t=="cycle"?Math.max(.001,i.night):i.night),qe.fog.color.setRGB(...i.h),qe.fog.density=i.fog;let r=Al.uniforms;r.cZ.value.setRGB(...i.z),r.cM.value.setRGB(...i.m),r.cC.value.setRGB(...i.c),r.cH.value.setRGB(...i.h),r.cS.value.setRGB(...i.s),r.uCl.value=i.cl,r.uStar.value=i.night,r.uDisc.value=0,Hi.uniforms.uEx.value=i.ex,Hi.uniforms.uSunC.value.setRGB(...i.s).multiplyScalar(t=="storm"?0:t=="sunset"?.22:kn?.5:1),kn&&(kn.a.uniforms.uDen.value=i.vol,kn.a.uniforms.uVC.value.setRGB(...i.sun).multiplyScalar(i.si),kn.b.uniforms.uK.value=t=="storm"?.2:1),e&&(wu.x=1e9),$n.m.material.uniforms.uAmb.value.setRGB(...i.h).multiplyScalar(.7).addScalar(i.night?.02:.12),Dr.visible=!0,Dr.material.uniforms.uA.value=i.snow?1:.1,Dr.material.uniforms.uCol.value.setRGB(...i.h).multiplyScalar(1.35),r.uDisc.value=t=="storm"?0:1;for(let[a]of[[us],[Ur]])a.m.material.uniforms.uD.value.setRGB(i.h[0]*.42+i.m[0]*.25,i.h[1]*.46+i.m[1]*.3,i.h[2]*.5+i.m[2]*.4);e&&(Lp(),Y.H&&Y.bakeSun(Et.uSun.value))}function Lp(){let i=Ua,t=Al.uniforms;t.uDisc.value=0;let e=new sa,n=new oe(Ll.geometry,Al);e.add(n);let s=new bt(...i.h).lerp(new bt(...i.sun),.25).multiplyScalar(i.night?.7:.62),r=new oe(new yr(90,32).rotateX(-Math.PI/2),new pi({color:s}));r.position.y=-6,e.add(r),yu?.dispose(),yu=fy.fromScene(e,.02,.1,200),qe.environment=yu.texture,qe.environmentIntensity=i.env,t.uDisc.value=1,t.uDisc.value=i.k=="storm"?0:1}var Bn={grav:["Gravity",9.8,5,18,.1],air:["Air drag",1,0,2,.05],slow:["Time scale",1,.2,1,.05],tough:["Knockout force",1,.4,2.5,.05],brace:["Strength",1,0,2,.05],drag:["Base friction",1,.2,2,.05],grip:["Edge hold",1,.4,2,.05],turn:["Turn speed",1,.5,1.8,.05],stab:["Takeoff stabilizer",1,0,1,1],mag:["Magnet strength",.85,.3,2,.05],jib:["Turn speed on rails",1,.3,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Assist",.25,0,1,.05]},Sp=[["General",["grav","air","slow"]],["Ragdoll",["brace","tough"]],["Ski",["drag","grip"]],["Steering",["turn"]],["Stabilizer",["stab"]],["Jib",["mag","jib"]],["Jump",["pop","spin","flip"]],["Landing assistant",["land"]]],Au={Realistic:{},Easy:{land:1,tough:1.7,brace:1.8,mag:1.6,pop:1.25,spin:1.15,flip:1.1},"No assists":{land:0,tough:.85,stab:0,mag:.6},Floaty:{grav:7,pop:1.3,land:.6,tough:1.4,air:.4},Street:{grav:11,pop:1.2,mag:1.2,jib:1.2,drag:.7}},kt=Object.fromEntries(Object.entries(Bn).map(([i,t])=>[i,t[1]]));Object.assign(kt,we.get("tw5",{}));var En=we.get("pn5","Realistic"),v={pos:Mt(),vel:Mt(),yaw:0,rot:new ve,st:"ground",lean:0,slip:0,crouch:0,prev:Mt(),n:Mt(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},G={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},Zt={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},We=Fn.read(),Fs=Mt(0,1,0),Fa=(i=v.rot)=>Mt(0,0,1).applyQuaternion(i);function Ia(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(v.yaw),o=Math.cos(v.yaw));let l=Y.height(i,t),h=(l-Y.height(i-a*r,t-o*r))/r,c=(Y.height(i+o*.4,t-a*.4)-Y.height(i-o*.4,t+a*.4))/.8;return{h:l,n:Mt(-a*h-o*c,1,-o*h+a*c).normalize()}}function zs(i,t){let e=Mt(Math.sin(t),0,Math.cos(t));e.addScaledVector(i,-e.dot(i)).normalize();let n=i.clone().cross(e);return new ve().setFromRotationMatrix(new At().makeBasis(n,i,e))}function ms(){Y.boot=1,Y.warm(v.pos),Y.boot=0}function Cn(){let i=Zt.sp/3.6;v.pos.set(Zt.x,Y.height(Zt.x,Zt.z),Zt.z),v.prev.copy(v.pos),rn.copy(v.pos),v.yaw=Zt.yaw+(Zt.sw?Math.PI:0),v.vel.set(Math.sin(Zt.yaw)*i,0,Math.cos(Zt.yaw)*i),De.on=!1,Yt&&(Yt.sn=null,ks(0)),v.st="ground",v.rail=null,v.n=Ia(Zt.x,Zt.z,v.vel.x,v.vel.z).n,v.rot.copy(zs(v.n,v.yaw)),v.bf=v.bfv=v.imb=v.cat=v.sv=v.wz=v.bx=v.bxv=0,v.N=kt.grav,v.pp=null,v.lean=v.wind=v.sh=v.slip=v.press=v.pr=v.wx=v.wy=v.tilt=v.tv=v.vw=0,v.hd=null,v.arm=v.held=v.low=0,G.butter=G.butT=0,G.line=[],us.reset(),Ur.reset(),St.yaw=Zt.yaw,St.init=1,_i("")}var Eu=0;function oi(i,t=""){ft("n1").textContent=i,ft("n2").textContent=t,ft("note").className="on",Eu=1.8}var Ir=0;function _i(i,t){let e=ft("trick");if(!i){!t&&Ir<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(Ir=2.2,ps.send({t:"trick",n:i,p:""}))}function Nu(i,t){try{if(ke&&ke.rumble)ke.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function Dp(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();$n.emit(v.pos.x+Math.cos(n)*s*.5,v.pos.y+.05,v.pos.z+Math.sin(n)*s*.5,v.vel.x*.55+Math.cos(n)*s*3.4*t,v.vel.y*.3+(1+Math.random()*2.6)*t,v.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var De=new xl(Y),my=2.5;function ls(i="fall",t=0){if(v.st=="crash"||!Yt)return;let e=v.vel,n=e.length(),s=v.rot,r=Mt(v.wx||0,v.wy||0,0).applyQuaternion(s),a=Mt(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=Fs.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(Mt(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),v.st="crash",v.ct=0,v.rail=null,De.k=kt.brace;let l=t+n*.45;De.start(Yt.points(),e,r,l>7/Math.max(.5,kt.tough),Yt.bd),v.big=l>10,v.slo=0,ks(0),v.pos.copy(De.p[0]),v.prev.copy(v.pos),_i(en&&i!="solid"&&i!="rail"?"Bail: "+en.toLowerCase():"Bail",1),en="",G.grab=null;for(let h of[us,Ur])h.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0)}var Ye={o:null,v:Mt()};function ks(i){if(i==0){Ye.o&&(qe.remove(Ye.o),Ye.o=null,Yt.hm.beanie.visible=X.look.head==0);return}if(Ye.o||X.look.head!=0)return;let t=Yt.hm.beanie;t.updateWorldMatrix(!0,!1);let e=Ye.o=new oe(t.geometry,t.material);t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.castShadow=!0,qe.add(e),t.visible=!1,Ye.v.copy(De.vel).multiplyScalar(.7).add(Mt(Math.random()*2-1,2.6,Math.random()*2-1)),Ye.w=Mt(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4)}function gy(i){let t=Ye.o;if(!t||Ye.v.lengthSq()<.01)return;Ye.v.y-=9*i,Ye.v.multiplyScalar(Math.exp(-.5*i)),t.position.addScaledVector(Ye.v,i);let e=Mt(0,.2,0).applyQuaternion(t.quaternion).add(t.position),n=Y.height(e.x,e.z)+.07;e.y<n&&(t.position.y+=n-e.y,Ye.v.y=Math.abs(Ye.v.y)*.2,Ye.v.multiplyScalar(Math.exp(-6*i)),Ye.w.multiplyScalar(Math.exp(-7*i)),Ye.v.length()<.25&&Ye.v.set(0,0,0));let s=Ye.w.length();s>.05&&t.quaternion.premultiply(new ve().setFromAxisAngle(Ye.w.clone().divideScalar(s),s*i))}function Up(){let i=De.p[0],t=Y.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);Yt.snap(),De.on=!1,v.pos.set(i.x,Y.height(i.x,i.z),i.z),v.prev.copy(v.pos),rn.copy(v.pos),v.yaw=e,v.st="up",v.ut=0,v.vel.set(0,0,0),v.n=Ia(i.x,i.z,Math.sin(e),Math.cos(e)).n,v.rot.copy(zs(v.n,e)),v.wind=v.sh=v.lean=v.wy=v.wx=v.press=v.bf=v.bfv=v.imb=v.cat=v.sv=v.tilt=v.tv=0,v.N=kt.grav,v.pp=null,v.arm=2,St.yaw=e,us.reset(),Ur.reset()}var xy={safety:["Melon","Indy"],mute:["Mute","Stalefish"],japan:["Japan","Roast Beef"],nose:["Nose","Nose"],tail:["Tail","Tail"],blunt:["Nose Mute","Tail Indy"],method:["Method","Stale Tweak"],truck:["Rocket","Rocket"]},vy={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function yy(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function Ul(){let i=G.nf>0&&Math.abs(G.spin)>1.4,t=Math.round(Math.abs(i?G.tot:G.spin)/Math.PI)*180,e=G.nf||0,n=["","","Double ","Triple ","Quad "][e]||"",s=[];e&&t>=180?s.push(`${n}${G.flip>0?"Rodeo":"Cork"} ${t}`):e?s.push(`${n}${G.flip>0?"Frontflip":"Backflip"}`):t&&s.push(`${G.spin>0?"Left":"Right"} ${t}`),G.shT>.35&&!t&&s.push("Shifty");let r=[...new Set(G.grabs)].map(a=>Yt.bd?xy[a][G.gs>0?0:1]:vy[a]);return r.length&&s.push(r.join(" to ")),s.length||s.push("Straight Air"),(G.sw?"Switch ":"")+s.join(" ")}var Oi={L:Mt(),I:Mt(13,3.1,13)};function Np(i){let t=i?0:ot((v.tk[0]+v.tk[1])/2+(G.grab?.3:0));return Oi.I.set(13-6.8*t,3.1-1.55*t,13-6.8*t),Oi.I}function Cu(){let i=Np(1);Oi.L.set(v.wx*i.x,v.wy*i.y,(v.wz||0)*i.z).applyQuaternion(v.rot);let t=v.wy*i.y;if(Math.abs(t)>1&&v.st=="air"){let e=Fs.clone().applyQuaternion(v.rot),n=e.clone().lerp(Fs,.12).normalize();Oi.L.addScaledVector(n,t).addScaledVector(e,-t)}}function Aa(i=0){let t=v.vel,e=We,n=ot(v.wind,-1.3,1.3),s=Math.sign(n),r=ot(s*e.lx),a=e.ry*.95+(Math.abs(n)>.35?0:e.ly*.35),o=.62+.38*i;v.st="air",v.popped=i?1:0,G.air=0,G.spin=G.flip=G.tot=0,G.nf=0,G.inv=0,G.top=v.pos.y,G.y0=v.pos.y,G.grab=null,G.grabs=[],G.shT=0,G.sw=Fa().dot(t)<0&&Math.hypot(t.x,t.z)>2;let l=ot((v.N-zp())/Math.max(7,t.length()),0,2)*(kt.stab?.25:1)*(G.sw?-1:1);v.wy=-n*(2.9+1.25*r)*kt.spin*o,v.wx=(Math.abs(a)>.3?a*3.5*kt.flip*o:0)-l,v.wz=0,Math.abs(n)>.4&&s*e.lx>.2&&e.ly<-.3&&(v.wx-=2.7*Math.min(1,(s*e.lx-e.ly)*.75)*kt.flip),v.trm=Mt(),Cu();for(let h of Y.pipes||[]){let c=v.pos.x-h.x;v.pos.z>h.z0-10&&v.pos.z<h.z1+10&&Math.abs(c)>7.5&&Math.abs(c)<12.5&&t.y>1.5&&(t.x=-Math.sign(c)*(.35+t.y*.03),v.pipe=1)}}var zp=()=>kt.grav*.97,en="";function _y(i){let t=i.n,e=v.rot.clone().invert(),n=t.clone().applyQuaternion(e),s=-Math.atan2(n.z,n.y),r=Math.atan2(n.x,n.y),a=Fa(),o=Math.hypot(v.vel.x,v.vel.z),l=Math.atan2(a.x,a.z),h=Math.atan2(v.vel.x,v.vel.z),c=An(l-h),u=Math.abs(c)>Math.PI/2,f=u?An(c+Math.PI):c,d=-v.vel.dot(t),p=kt.tough,g=v.pipe?1.7:1,x=1-.3*ot((v.tk[0]+v.tk[1])/2+(G.grab?.6:0)),m=s*(u?-1:1),y=v.wy||0;v.pos.y=i.h;let M={t:"land",p:+(m*57.3).toFixed(0),r:+(r*57.3).toFixed(0),y:+(f*57.3).toFixed(0),i:+d.toFixed(1),a:+G.air.toFixed(2),h:+((G.top||0)-v.pos.y).toFixed(1),n:"",ok:1};if(G.rep=M,G.air>.3){let w=Ul();if(M.n=w,en="",n.y<.35?en="Landed upside down":m<-.5*p*g?en="Too far back":m>.46*p*g?en="Over the front":Math.abs(r)>.44*p*g?en="Leaning sideways":o>4&&Math.abs(f)>.6*p*g&&G.air>.4?en=Math.abs(y)>1.2?Math.sign(f)==Math.sign(y)?"Over-rotated":"Under-rotated":"Skis sideways":d>8.8*p*x*(1.35-.35*Y.piste(v.pos.x,v.pos.z))?en="Landed too hard":Math.abs(y)>6.4*p?en="Still spinning":G.grab&&G.air>.6&&yi.t>0&&d>3.2&&(en="Still holding the grab"),en)return v.yaw=l,M.ok=0,M.w=en,ps.send(M),ls(/rotated|sideways$/.test(en)?"edge":"fall",d*.6);_i(w,1),G.tr=w,M.w=Math.abs(m)<.16&&Math.abs(r)<.14&&Math.abs(f)<.16?"Clean":m<-.16?"Backseat":m>.16?"Weight forward":Math.abs(f)>=.16?"Skidded":"Off balance",ps.send(M)}v.st="ground",v.pipe=0,v.vel.addScaledVector(t,d),v.vel.multiplyScalar(1-ot((d-3)*.018,0,.12)),v.yaw=l,v.n=t,v.land=ot(d/7.5,.12,1),v.lk=v.land*(G.air>.25?1:0);let _=Math.min(1,G.air*1.6);v.bf=ot(m*1.25*_,-.8,.8),v.bfv=m*(2.6+d*.32)*_,v.tilt=ot(r,-.7,.7),v.tv=0,v.sv=ot(y*.85,-5,5)*_,v.N=zp()+d*4,v.hd=null;let T=Math.max(Math.abs(m)/.5,Math.abs(r)/.44,Math.abs(f)/.6);v.wob=T>.45&&G.air>.35?T*.9:0,G.air>.22&&(_e.hit(ot(d/10,.12,.9),220),Dp(Math.round(ot(d*6,6,90)),ot(d/7,.4,1.4)),Nu(90+d*10,ot(d/11,.1,1)),St.shake=Math.max(St.shake,ot(d/20,0,.5))),v.wind*=.3,v.sh=0,G.grab=null}var yi={t:9,p:Mt()},wp=0;function My(){let i=v.pos.clone(),t=v.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=kt.grav*.08,i.y<Y.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function Tp(){if(v.vel.y>3.2)return!1;let i=v.pos;for(let t of Y.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,h=(a[1]-r[1])/o,c=(a[2]-r[2])/o,u=(i.x-r[0])*l+(i.y-r[1])*h+(i.z-r[2])*c;if(u<-.25||u>o+.05)continue;let f=i.x-r[0]-l*u,d=i.y-r[1]-h*u,p=i.z-r[2]-c*u,g=Math.hypot(f,p),x=(.27+t.w*.8)*(.5+.5*kt.mag);if(g>x||d<-.42||d>.2||v.vel.y>.9&&d>.02)continue;let m=v.vel.x*l+v.vel.y*h+v.vel.z*c;if(Math.abs(m)<1.2)continue;let y=t.cum[s-1]+u;if(m>0&&y>t.len-.7||m<0&&y<.7)continue;G.on=G.air>.35&&Math.abs(G.spin)>1.2?Math.round(Math.abs(G.spin)/(Math.PI/2))*90:0,G.onS=Math.sign(G.spin),v.st="rail",v.rail={r:t,s:ot(y,.02,t.len-.02),v:m},G.railT=0,G.sws=0;let M=Fa();v.yaw=Math.atan2(M.x,M.z);let _=Math.atan2(l*Math.sign(m),c*Math.sign(m)),T=An(v.yaw-_);v.rk=Math.round(T/(Math.PI/2));{let w=f*Math.cos(_)-p*Math.sin(_),E=v.vel.x*Math.cos(_)-v.vel.z*Math.sin(_);v.bx=ot(-w/x*.42,-.6,.6),v.bxv=ot(-E*.3,-1.6,1.6),v.bal=Math.abs(v.bx)}return v.rs=0,_e.hit(.5,900),Nu(60,.4),!0}}return!1}function Cl(){let i=(v.rk%4+4)%4;return(G.on?G.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(G.sws?`, ${G.sws>1?G.sws+" ":""}Switch-up`:"")}function by(i,t){let e=Math.max(i.lt,i.rt,i.hold?1:0),n=0;return v.arm==2?(e<.1&&(v.arm=0),v.held=0,0):(e>.1?(v.arm||(v.arm=1,v.held=0,v.dep=0),v.held=Math.min(1,v.held+t/.42),v.dep=Math.max(e,v.dep*(1-1.5*t)),v.low=e*(.42+.58*v.held)):v.arm==1&&(n=ot(v.dep*(.38+.62*v.held),.12,1),v.arm=0,v.held=0,v.low=0),n)}function zu(i){let t=We,e=v.pos,n=v.vel,s=kt.grav;if(v.prev.copy(e),v.tk[0]=le(v.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),Kt(14,i)),v.tk[1]=le(v.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),Kt(14,i)),v.st=="crash"){v.ct+=i,De.imp=0,De.step(i,s),e.copy(De.p[0]),n.copy(De.vel),De.pop&&(De.pop=0,_e.hit(.8,1400)),De.imp>7&&v.big&&!v.slo&&(v.slo=1,ks(1));{let l=n.length();for(let h of De.hits)if(Math.random()<Math.min(.5,h[3]*.1+l*.018)){let c=h[3]>2?1.5:1,u=Math.random()*6.28;$n.emit(h[0],h[1]+.04,h[2],n.x*.55+Math.cos(u)*c,.7+Math.random()*(.8+l*.16+h[3]*.16),n.z*.55+Math.sin(u)*c,.35+Math.random()*.7,Math.random()<.5?.02+Math.random()*.035:.18+Math.random()*.28)}if(De.touch>0&&l>1.2&&(v.tr=(v.tr||0)+l*i)>.22){v.tr=0;let h=Math.hypot(n.x,n.z)||1;us.add(e.x,Y.height(e.x,e.z)+.025,e.z,n.z/h,0,-n.x/h,.24+Math.random()*.1,.9)}}if(gy(i),De.imp>1.6&&(v.hc=(v.hc||0)-i)<=0){v.hc=.09;let l=ot(De.imp/9);_e.hit(.12+l*.7,180+120*Math.random()),Dp(3+l*26|0,.35+l*.7),l>.4&&(Nu(80,l),St.shake=Math.max(St.shake,l*.3))}else v.hc>0&&(v.hc-=i);let o=Y.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||v.ct>14)return Cn();if(Y.lake&&e.y<Y.lake[3]-.1&&Math.hypot(e.x-Y.lake[0],e.z-Y.lake[1])<Y.lake[2]*1.4)return oi("Splash"),Cn();(De.rest>1.1||v.ct>1&&De.vel.length()<4&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&Up();return}if(v.st=="up"){if(v.ut+=i*(Math.abs(t.lx)+t.lt+t.rt+(t.hold?1:0)>.4?1.7:1),v.ut>=my){v.st="ground",v.arm=2,v.held=0,ks(0);let o=v.yaw;n.set(Math.sin(o)*.6,0,Math.cos(o)*.6)}return}let r=by(t,i);if(v.st=="lift"){let o=v.lift,l=Y.liftPos(o.l,o.i,o.s,o.tb);v.yaw+=An(l.yaw-v.yaw)*Kt(6,i);let h=o.tb?Y.height(l.p.x,l.p.z):l.p.y-3.18;v.lt=Math.min(1,v.lt+i*1.6),e.lerp(Mt(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),h+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),Kt(4+v.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let c=o.tb?Ia(e.x,e.z,n.x,n.z).n:Fs;v.rot.slerp(zs(c,v.yaw),Kt(8,i)),v.n=c,(v.lt>=1&&(r||t.e.x)||l.left<3)&&(v.lift=null,o.tb||e.y<Y.height(e.x,e.z)+1.2?(v.st="ground",e.y=Y.height(e.x,e.z)):(Aa(),n.y=.5),oi("Off the lift"));return}if(v.st=="rail"){let o=v.rail,l=o.r;G.railT+=i;let h=Y.railAt(l,o.s),c=Math.sign(o.v);o.v+=(-h.d.y*s-c*.085*s)*i,o.s+=o.v*i,h=Y.railAt(l,ot(o.s,0,l.len)),e.lerp(h.p,Kt(30,i)),n.copy(h.d).multiplyScalar(o.v);let u=Math.atan2(n.x,n.z),f=4.9*kt.jib;v.rs=le(v.rs||0,-t.lx*f,Kt(7,i)),v.yaw+=v.rs*i;let d=An(v.yaw-u),p=Math.round(d/(Math.PI/2));p!=v.rk&&(Math.abs(p-v.rk)>=1&&(p-v.rk)%4&&G.sws++,v.rk=p);let g=Math.abs(d-p*Math.PI/2);Math.abs(t.lx)<.3&&(v.yaw-=(d-p*Math.PI/2)*Kt(13*kt.mag,i));{let m=-ot(v.bx*22+v.bxv*6.5,-2.4*kt.mag,2.4*kt.mag),y=(yn(G.railT*2.3+l.len,o.s*.35)-.5)*3;v.bxv+=(v.bx*6.2+m-t.rx*6+y+Math.sign(v.bx||1)*Math.max(0,g-.3)*1.5+v.rs*.1)*i,v.bx+=v.bxv*i,v.bal=Math.abs(v.bx)}let x=Fs.clone().addScaledVector(h.d,-h.d.y).normalize();if(v.rot.slerp(zs(x,v.yaw),Kt(20,i)),v.wind=le(v.wind,t.rx*1.25,Kt(5,i)),v.crouch=le(v.crouch,.45,Kt(8,i)),v.bal>1){let m=Math.sign(v.bx),y=Math.hypot(n.x,n.z)||1,M=e.y-Y.height(e.x,e.z);n.x+=n.z/y*m*1.7,n.z-=n.x/y*m*1.7,_i(Cl()+", lost balance",1),e.y+=.04,Aa(),v.wz=-m*1.6,Cu(),v.rcd=.6,v.rail=null,(Math.abs(o.v)>6.5||M>.95)&&ls("rail");return}if(r||(o.v>0?o.s>=l.len:o.s<=0)||Math.abs(o.v)<.4){let m=Cl();G.pend=m,e.y+=.05;let y=G.onS,M=G.on;Aa(r),r&&(n.y+=(.7+1.9*r)*kt.pop),v.wy+=v.rs*.55,Cu(),v.rail=null,v.rcd=.4,_i(m,1),v.pz=M?y:0}return}if(v.rcd=Math.max(0,(v.rcd||0)-i),v.st=="air"){r&&G.air<.12&&!v.popped&&(n.y+=(.5+1.3*r)*kt.pop,v.popped=1,_e.hit(.12+.2*r,500)),G.air+=i,G.top=Math.max(G.top,e.y),n.y-=s*i,n.multiplyScalar(1-.0034*kt.air*n.length()*i),(wp-=i)<0?(yi=My(),wp=.08):yi.t-=i;let o=yy(t);o&&G.air>.12?((!G.grab||G.grab.g!=o.g||G.grab.s!=o.s)&&(G.grab=o,G.gH=0,G.gs=o.s),G.gH+=i,G.gH>.2&&G.grabs[G.grabs.length-1]!=o.g&&G.grabs.push(o.g)):G.grab=null;let l=(v.tk[0]+v.tk[1])/2,h=t.lx*t.rx<-.12;v.sh=le(v.sh,h?ot(t.lx-t.rx,-1.6,1.6)*.75:0,Kt(7,i)),h&&(G.shT+=i),v.wind=le(v.wind,t.rx,Kt(5,i));let c=Np(),u=v.rot.clone().invert(),f=Oi.L.clone().applyQuaternion(u);!h&&!G.grab&&(f.y-=t.rx*1.5*kt.spin*c.y*i,f.x+=t.ry*1.25*kt.flip*c.x*i),f.multiplyScalar(Math.exp(-.03*i)),Oi.L.copy(f).applyQuaternion(v.rot);let d=Mt(f.x/c.x,f.y/c.y,f.z/c.z),p=Y.grad(yi.p.x,yi.p.z,1.2),g=Mt(-p[0],1,-p[1]).normalize(),x=Math.atan2(n.x,n.z),m=Fa(),y=Math.atan2(m.x,m.z),M=zs(g,x+(Math.abs(An(y-x))>Math.PI/2?Math.PI:0)),_=u.clone().multiply(M);_.w<0&&(_.x*=-1,_.y*=-1,_.z*=-1,_.w*=-1);let T=2*Math.acos(Math.min(1,_.w)),w=Math.sqrt(1-_.w*_.w)||1,E=Mt();{let P=(1.7+(yi.t<.5?.7:0))*kt.land*(G.grab?.6:1),N=g.clone().applyQuaternion(u),D=Math.acos(ot(N.y,-1,1));if(D<1&&Math.abs(d.x)<2&&Math.abs(t.ry)<.25){let V=Math.hypot(N.x,N.z)||1;E.x=N.z/V*D*3.2-d.x,E.z=-N.x/V*D*3.2-d.z}T<1.15&&Math.abs(t.rx)<.25&&Math.abs(d.y)<2.4&&(E.y=_.y/w*T*3.2-d.y),E.clampLength(0,P)}let R=G.grab?0:1;if(h||(E.y-=t.lx*1.05*R),R&&Math.abs(t.ly)>.05){let P=Math.hypot(n.x,n.z)||1;E.add(Mt(n.z/P,0,-n.x/P).applyQuaternion(u).multiplyScalar(t.ly*1.25))}v.trm.lerp(E.applyQuaternion(v.rot),Kt(8,i)),d.add(v.trm.clone().applyQuaternion(u));{let P=v.trm.length();P>.001&&Oi.L.applyQuaternion(new ve().setFromAxisAngle(v.trm.clone().divideScalar(P),P*i))}v.wx=d.x,v.wy=d.y,v.wz=d.z;let b=d.length();b>1e-4&&v.rot.multiply(new ve().setFromAxisAngle(d.clone().divideScalar(b),b*i)).normalize(),G.spin+=d.y*i,G.flip+=d.x*i,G.tot+=Oi.L.lengthSq()>1?d.clone().applyQuaternion(v.rot).dot(Oi.L.clone().normalize())*i:d.y*i;{let P=Fs.clone().applyQuaternion(v.rot).y;P<-.25?G.inv=1:P>.25&&G.inv&&(G.inv=0,G.nf++)}if(e.addScaledVector(n,i),v.crouch=le(v.crouch,G.grab?1.06:G.air<.22&&v.popped?-.04:.2+.85*l,Kt(7,i)),v.tilt=(v.tilt||0)*Math.exp(-5*i),v.hd=null,!v.rcd&&Tp())return;let S=Y.height(e.x,e.z);if(e.y<=S){_y(Ia(e.x,e.z,n.x,n.z));return}}else{let o=Ia(e.x,e.z,n.x,n.z),l=o.n,h=Math.asin(ot(v.n.dot(n.clone().normalize()),-1,1));v.n.lerp(l,Kt(34,i)).normalize();let c=e.y<=o.h+.02,u=n.length(),f=Mt(Math.sin(v.yaw),0,Math.cos(v.yaw));f.addScaledVector(l,-f.dot(l)).normalize();let d=l.clone().cross(f),p=Y.piste(e.x,e.z);v.wind=le(v.wind,t.rx*1.3,Kt(3.6,i));let g=Math.abs(t.lx)>.55&&t.ly<-.55,x=!g&&Math.abs(t.ly)>.5&&Math.abs(t.lx)<.75?t.ly:0,m=Yt.bd;v.press=le(v.press,x,Kt(9,i)),v.stop=le(v.stop||0,g?1:0,Kt(9,i)),n.y-=s*i;let y=0;if(c){let T=n.dot(l);if(T<-6.8*kt.tough&&u>6){en="",ls("solid",-T*.6);return}if(T<0){y=-T/i;let w=n.length();n.addScaledVector(l,-T);let E=n.length();E>1&&-T<3&&n.multiplyScalar(Math.min(1,1+(w-E)/E*.8))}}if(v.N=le(v.N??s,Math.min(y,55),Kt(22,i)),c){let T=n.dot(f),w=n.dot(d),E=u;v.lean=le(v.lean,t.lx,Kt(12,i));let R=v.lean,b=Math.abs(R),S=Math.sign(R),P=Math.abs(v.press)>.4,N=Math.atan2(n.x,n.z),D=u>1?An(v.yaw-N):0,V=Math.abs(D)>Math.PI/2,$=V?An(D+Math.PI):D,U=Math.abs($),K=m?9:14,O=Math.min(.92,Math.asin(Math.min(.8,u*u/(s*K)))),nt=R*O*(P?.3:1),et=m?34:46;v.tv=(v.tv||0)+((nt-(v.tilt||0))*et-(v.tv||0)*(m?9.6:11.4))*i,v.tilt=ot((v.tilt||0)+v.tv*i,-1.15,1.15);let at=v.tilt,Bt=Math.abs(at);if(Math.abs(v.sv||0)>.02&&(v.yaw+=v.sv*i,v.sv*=Math.exp(-4.6*i)),P){if(v.wy=le(v.wy||0,-(t.rx*3.9+t.lx*1.9),Kt(5,i)),v.yaw+=v.wy*i,G.butter=(G.butter||0)+v.wy*i,G.butT=(G.butT||0)+i,G.butT>.3){let re=Math.round(Math.abs(G.butter)/Math.PI)*180;_i((v.press>0?"Nose":"Tail")+" Butter"+(re?" "+re:""))}}else{if(G.butT>.3){let re=Math.round(Math.abs(G.butter)/Math.PI)*180;_i("Butter"+(re?" "+re:""),1)}G.butT=G.butter=0,v.wy=0}let Vt=Math.max(ot((b-.74)/.26)*(1-v.stop),v.stop),Z=v.stop>.3?1.35:.62,rt=P?0:s*Math.tan(at)/Math.max(u,4.5)*kt.turn*(v.stop>.3?1:ot((.98-(-Math.sign(at)*$>0?U:0))/.4));P||(rt+=S*Vt*(v.stop>.3?4.2:1.7)*ot(1-(-S*$>0?U:0)/Z),rt+=R*1.25*ot(1-u/6)),v.yaw-=rt*i,b<.12&&u>1.5&&!P&&(v.yaw-=$*Kt(3.8,i));let xt=P?.1:le(.3,le(.86,1.24,p)*kt.grip,ot(Bt/.16+U*.5))*(1-.52*Vt)+v.stop*.1,dt=xt*v.N,Ot=Math.min(Math.abs(w),dt*i);w-=Math.sign(w)*Ot;let Wt=s*Math.tan(Bt),Qt=Ot/i;if(Bt>.42&&!P&&v.stop<.3?v.imb=Math.max(0,(v.imb||0)+((Wt-Qt)/s-.5)*i*1.5):v.imb=Math.max(0,(v.imb||0)-i*2),v.imb>.42*kt.tough){v.imb=0,en="Edge washed out",ls("fall",2);return}if(U>1.02&&u>8&&v.stop<.3&&!P?v.cat=(v.cat||0)+i:v.cat=0,v.cat>.34*kt.tough){v.cat=0,en="Caught an edge",ls("edge",3);return}v.slip=le(v.slip,Math.abs(w)+Bt*u*.06,Kt(12,i)),n.copy(f).multiplyScalar(T).addScaledVector(d,w),u=n.length();let Ue=ot(v.crouch),fe=(.004-.0019*Ue)*u*u*kt.air+(.043*v.N+(1-p)*(.22+u*.03))*kt.drag;if(u>0&&n.multiplyScalar(Math.max(0,1-fe*i/Math.max(u,.3))),u<4&&v.stop<.2&&!P){let re=(1-u/4)*2.2+Math.max(0,f.y*(V?-1:1))*s;n.addScaledVector(f,re*(V?-1:1)*i),v.skate=1-u/4}else v.skate=0;if(u<1.2&&v.stop<.2){let re=Y.grad(e.x,e.z,4);v.yaw+=An(Math.atan2(-re[0],-re[1])-v.yaw)*Kt(t.lx?0:1.2,i)}let Ne=Math.asin(ot(f.y*(V?-1:1),-1,1)),B=ot((Ne-(v.pp??Ne))/i,-6,6),Mn=ot((E-n.length())/i,-8,16);v.pp=Ne,v.bf=v.bf||0;let ce=g?0:t.ly*.5,ae=(6.4+3.2*Math.abs(t.ly))*(.35+.65*kt.brace),Ht=ot((ce-v.bf)*24-(v.bfv||0)*7,-ae,ae);if(v.bfv=(v.bfv||0)+(v.bf*5.2+Ht+Mn*.13-B*.9*Math.min(1,u/8))*i,v.bf+=v.bfv*i,Math.abs(v.bf)>1&&u>3){en=v.bf<0?"Lost it backwards":"Went over the front",v.bfv=0;let re=v.bf;v.bf=0,v.wx=re*2.4,ls("fall",2);return}Math.abs(v.bf)>.55&&(v.wob=Math.max(v.wob||0,(Math.abs(v.bf)-.4)*1.2))}v.land=Math.max(0,(v.land||0)-i*2.6),v.wob=Math.max(0,(v.wob||0)-i);let M=v.arm==1;v.crouch=le(v.crouch,Math.max(M?.1+.92*(v.low||0):0,.06+v.land*.95,Math.abs(v.tilt||0)*.34,Math.abs(v.wind)*.16),Kt(M?15:11,i)),v.rot.slerp(zs(v.n,v.yaw),Kt(30,i)),e.addScaledVector(n,i);let _=Y.height(e.x,e.z);if(r&&e.y<_+.35){let T=(.6+2.2*r)*kt.pop;n.addScaledVector(v.n,T*.78),n.y+=T*.24,e.y=Math.max(e.y,_)+.05,Aa(r),v.crouch=-.06,Yt.kick(3.6*r,.4),Yt.fv.set(-3*r,-6*r),_e.hit(.12+.2*r,500);return}e.y<_?e.y=_:e.y>_+.12&&Aa(),v.st=="air"&&!v.rcd&&Tp()}if(v.st!="crash"&&v.st!="rail"){let o=n.length(),l=Y.hitTree(e.x,e.y,e.z,.5)||Y.hitRock(e.x,e.y,e.z)||Y.hitHouse(e.x,e.y,e.z);if(l){let h=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/h*3,n.z=n.z*.1-l[1]/h*3,n.multiplyScalar(1),ls("solid",o*.6)):(e.x-=l[0]/h*.3,e.z-=l[1]/h*.3,n.multiplyScalar(.5))}}Y.lake&&e.y<Y.lake[3]+.05&&Math.hypot(e.x-Y.lake[0],e.z-Y.lake[1])<Y.lake[2]*1.4&&(oi("Splash"),_e.hit(.8,150),Cn());let a=Y.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&Cn()}var Sy=!1,wy=Sa.P,Ty=i=>{let t=n=>n&&[-n[0],n[1],n[2]],e=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]];return{...i,L:t(i.R),R:t(i.L),pl:t(i.pr),pr:t(i.pl),sl:e(i.sr),sr:e(i.sl),lx:-(i.lx||0),tw:-(i.tw||0),head:-(i.head||0),hx:-(i.hx||0)}},Ay={safety:{fw:1,lx:-.35,L:[.27,.07,.05],R:[-.72,1.16,-.18],sl:[.17,.03,0,-.1,0,.22],sr:[-.17,.03,0,-.1,0,.22]},mute:{fw:1,tw:-.3,L:[-.05,.1,.42],R:[-.7,1.2,-.2],sl:[.14,.1,.1,-.3,-.42,.2],sr:[-.1,.03,0,-.1,.34,0]},japan:{fw:.7,tw:.5,L:[.24,.1,-.3],R:[-.7,1.2,.1],sl:[.16,.05,0,.32,-.3,.4],sr:[-.16,.05,.05,.25,-.3,.3]},nose:{fw:1.25,hz:-.1,L:[.15,.36,.62],R:[-.74,1.1,-.1],sl:[.15,.05,.1,-.52,0,0],sr:[-.17,.05,.1,-.42,0,0]},tail:{fw:.35,tw:.75,hz:.12,L:[.18,.32,-.6],R:[-.72,1.2,.2],sl:[.17,.05,-.05,.52,0,0],sr:[-.17,.05,-.05,.38,0,0]},blunt:{fw:.4,tw:.7,hz:.1,L:[-.02,.3,-.58],R:[-.72,1.2,.2],sl:[.1,.02,0,.42,.3,0],sr:[-.1,.06,0,.45,-.38,0]},method:{fw:.25,lx:-.5,tw:.35,hz:.05,L:[.36,.12,-.1],R:[-.66,1.45,.1],sl:[.26,.1,-.18,.4,.15,.5],sr:[-.08,.1,-.18,.4,.15,.5]},truck:{fw:1.3,hz:-.12,L:[.16,.38,.6],R:[-.16,.38,.6],sl:[.16,.05,.08,-.5,0,0],sr:[-.16,.05,.08,-.5,0,0]}},_n=(i,t,e,n)=>({sl:[0,i,0,t,e,n],sr:[0,i,0,t,e,n]}),Ru={L:{safety:{fw:.75,L:[.15,.1,.06],R:[-.35,1.25,-.62],..._n(.1,-.05,0,.25)},mute:{fw:1.15,L:[-.15,.11,.1],R:[-.2,1.2,-.7],..._n(.08,-.05,0,-.2)},japan:{fw:.6,tw:.3,L:[-.15,.12,.14],R:[-.2,1.3,-.6],..._n(.14,.25,.2,-.5)},nose:{fw:.9,L:[-.02,.44,.56],R:[-.3,1.2,-.66],..._n(.1,-.5,0,0)},tail:{fw:.7,tw:-.5,L:[.02,.4,-.5],R:[-.5,1.2,-.3],..._n(.1,.5,0,0)},blunt:{fw:1.1,L:[-.12,.36,.44],R:[-.3,1.2,-.6],..._n(.1,-.42,0,-.15)},method:{fw:-.15,hz:.1,L:[.16,.18,.1],R:[-.62,1.42,-.42],..._n(.22,.12,.35,.75)}},R:{safety:{fw:1.1,R:[-.15,.1,-.05],L:[-.1,1.25,.66],..._n(.08,.05,0,-.2)},mute:{fw:.75,R:[.15,.12,-.12],L:[-.2,1.3,.62],..._n(.12,.05,0,.3)},japan:{fw:.8,R:[.14,.14,.02],L:[-.2,1.2,.62],..._n(.12,.1,0,.2)},nose:{fw:.9,tw:.5,R:[-.02,.42,.5],L:[-.5,1.2,.4],..._n(.1,-.5,0,0)},tail:{fw:.9,R:[-.02,.44,-.56],L:[-.2,1.25,.62],..._n(.1,.5,0,0)},blunt:{fw:1.1,R:[-.13,.32,-.42],L:[-.2,1.25,.6],..._n(.1,.4,0,-.15)},method:{fw:.4,R:[.16,.2,-.12],L:[-.4,1.4,.5],..._n(.2,.05,-.4,.6)}}};Ru.L.truck=Ru.R.truck={fw:1.1,L:[.05,.46,.55],R:[-.08,.46,.55],..._n(.1,-.52,0,0)};function Sl(i,t){let e=v.vel.length(),n=X.state=="menu"&&!ie.on;if(v.st=="crash"&&De.on){Yt.uf.value=ot(e/20,.05,1),Yt.bend(ot(De.imp*.03,0,.3),ot(De.imp*.03,0,.3),i),Yt.drive(De),Sy=!0;return}let s={},r=v.lean*ot(e/11,.25,1),a=v.wind||0;if(n){let c=Mt(1,0,0).applyQuaternion(v.rot),u=g=>Y.height(v.pos.x+c.x*g,v.pos.z+c.z*g)-v.pos.y-c.y*g,f=u(.15),d=u(-.15),p=Math.atan2(f-d,.3);s={c:.12,fw:.12,L:[.36,.92,.22],R:[-.36,.92,.22],pl:[.12,-1,-.05],pr:[-.12,-1,-.05],head:Math.sin(t*.5)*.25,hx:Math.sin(t*.8)*.012,sl:[.15,f+.045,0,0,0,p],sr:[-.15,d+.045,0,0,0,p]}}else if(v.st=="ground"){let c=v.crouch,u=v.press,f=v.tilt||0,d=Math.abs(f),p=e>1.5?Math.atan2(v.vel.x,v.vel.z):v.yaw,g=An(p-v.yaw),x=Math.abs(g)>Math.PI/2?An(g+Math.PI):g,m=Math.abs(g)>Math.PI/2,y=v.arm==1&&v.low||0;s={c,fw:.13+Math.max(0,c)*.62+d*.16,lx:f*.62,hx:-f*.07,hz:.02,tw:ot(x,-1,1)*.75-a*1.15,head:ot(x,-1,1)*.5-f*.35-a*.35+(m?1.5*(v.lean>0?-1:1):0)},m&&(s.tw+=.45*(v.lean>0?-1:1));let M=Math.sin(t*1.7)*.02,_=.092+d*.055+Math.max(0,c)*.03,T=ot(Math.tan(ot(f,-.95,.95))*_,-.2,.2),w=a*.34;s.L=[.47+d*.06,.86-c*.22+f*.2+M,.17+w-y*.42],s.R=[-.47-d*.06,.86-c*.22-f*.2-M,.17-w-y*.42],s.L[1]-=y*.1,s.R[1]-=y*.1,s.pl=[.3,-.62,-.72],s.pr=[-.3,-.62,-.72],s.sl=[_,-T,f*.1,0,0,0],s.sr=[-_,T,-f*.1,0,0,0];let E=Y.height(v.pos.x,v.pos.z),R=E-(v.by??E);if(v.by=E,v.bs=le(v.bs||0,ot(R/Math.max(i,.008)/Math.max(e,4)+.25,-.5,.7),Kt(16,i)),v.bv2=(v.bv2||0)+((v.bs*.32-(v.bo||0))*150-(v.bv2||0)*13)*i,v.bo=ot((v.bo||0)+v.bv2*i,-.14,.24),s.c+=v.bo+Math.sin(t*2.1)*.012+Math.sin(t*19)*.05*(v.wob||0),s.lx+=Math.sin(t*13)*.35*(v.wob||0),v.wob>.1){let b=t*15,S=Math.min(1,v.wob*2.4);s.L=[.62,1.1+Math.sin(b)*.3*S,.1+Math.cos(b)*.32*S],s.R=[-.62,1.1+Math.sin(b+2.4)*.3*S,.1+Math.cos(b+2.4)*.32*S],s.tw+=Math.sin(b*.7)*.25*S}Math.abs(u)>.15&&(s.sl=[_,.07*Math.abs(u),0,.27*u,.05*u,0],s.sr=[-_,.07*Math.abs(u),0,.27*u,-.05*u,0],s.hz=u*.28,s.fw=.24+u*.26,s.c=.3,s.L=[.66,1.16,.02],s.R=[-.66,1.1,.02]);{let b=v.bf||0;if(s.fw+=b*.42,s.hz=(s.hz||0)+b*.13,Math.abs(b)>.3){let S=(Math.abs(b)-.3)*1.3;s.L=[.6,1.02+S*.35,(b<0?.42:-.3)*S+.1],s.R=[-.6,1.02+S*.35,(b<0?.42:-.3)*S+.1]}}if(v.stop>.2){let b=v.lean>0?-1:1,S=v.stop;s.sl=[_,0,.05,0,0,-b*.42*S],s.sr=[-_,0,-.05,0,0,-b*.42*S],s.c=.34,s.tw=-b*.1,s.lx=b*.25,s.L=[.6,1,.22],s.R=[-.6,1,.22]}if((v.skate||0)>.15){let b=Math.sin(t*6.4),S=Math.min(1,v.skate*2);s.sl[4]=.3*S,s.sr[4]=-.3*S,s.sl[0]+=Math.max(0,b)*.16*S,s.sr[0]-=Math.max(0,-b)*.16*S,s.sl[1]+=Math.max(0,-b)*.09*S,s.sr[1]+=Math.max(0,b)*.09*S,s.L[2]+=b*.24*S,s.R[2]-=b*.24*S}}else if(v.st=="air"){let c=v.wy||0,u=v.wx||0,f=v.tk,d=Math.min(1,Math.abs(c)/6),p=Math.min(1,G.air*3.2),g=Math.sin(t*5.3)*.06,x=Math.cos(t*4.1)*.07,m=v.sh*.95+ot(-c*.045,-.28,.28);s={c:v.crouch,fw:.1+ot(u*.07,-.35,.5)+We.ry*.3+.5*(f[0]+f[1])/2,tw:ot(-a*.55+c*.1,-1,1)-v.sh*.6,head:ot(c*.13,-.85,.85)-v.sh*.3,lx:ot(c*.05,-.3,.3)},s.L=[.6+.04*p,1.02+.38*p+g-(c<0?.34:0)*d,.06+x+(c>0?-.32:.26)*d],s.R=[-.6-.04*p,1.02+.38*p-g-(c>0?.34:0)*d,.06-x+(c>0?.26:-.32)*d];let y=We.ly*.3-.05;if(s.sl=[.095,.3*f[0]*(1-f[1]),.05*d,y+.05*d,m+.05,0],s.sr=[-.095,.3*f[1]*(1-f[0]),-.05*d,y-.05*d,m-.05,0],s.pl=[.55,-.1,-.8],s.pr=[-.55,-.1,-.8],yi.t<.32&&!G.grab&&(s.c=.1,s.L[1]-=.22,s.R[1]-=.22),G.grab&&Yt.bd)s={...s,...Ru[G.grab.s>0?"L":"R"][G.grab.g],abs:1,c:1.05};else if(G.grab){let M=Ay[G.grab.g];M={pl:[.3,-.2,-1],pr:[-.3,-.2,-1],...M},G.grab.s<0&&(M=Ty(M)),s={...s,...M,c:1.12}}}else if(v.st=="up"){let c=v.ut,u=Yt.bd?[[0,{c:1.05,hy:-.16,hz:-.4,fw:.1,L:[.34,.12,-.55],R:[-.34,.12,-.55]}],[.9,{c:1.05,hy:-.1,hz:-.36,fw:.45,L:[.3,.35,.25],R:[-.34,.1,-.5]}],[1.35,{c:.95,hz:-.05,fw:.95,L:[.36,.6,.4],R:[-.36,.6,.4]}],[1.8,{c:.25,fw:.3,L:[.45,1,.2],R:[-.45,1,.2]}]]:[[0,{c:1.18,hy:.02,hz:-.1,fw:1.38,hpitch:-.9,L:[.27,.06,.62],R:[-.27,.06,.62],sl:[.15,.1,-.46,1.05,0,0],sr:[-.15,.1,-.46,1.05,0,0]}],[.75,{c:1.1,hz:-.06,fw:1.15,hpitch:-.8,L:[.27,.06,.58],R:[-.27,.06,.58],sl:[.15,.1,-.44,1,0,0],sr:[-.15,.1,-.44,1,0,0]}],[1.15,{c:.95,hz:-.04,fw:.72,hpitch:-.3,L:[.2,.52,.34],R:[-.3,.12,.46],sl:[.16,0,.16,0,0,0],sr:[-.15,.1,-.44,1,0,0]}],[1.6,{c:.52,fw:.72,L:[.17,.52,.3],R:[-.18,.5,.3],sl:[.16,0,.05,0,0,0],sr:[-.16,0,-.08,0,0,0]}],[1.95,{c:.14,fw:.16,head:.25,tw:-.15,L:[.24,.74,.14],R:[.1,1.1,.26],sl:[.16,0,0,0,0,0],sr:[-.16,0,0,0,0,0]}],[2.2,{c:.12,fw:.14,head:-.1,tw:.1,L:[.3,.82,.12],R:[.04,.98,.3]}],[2.5,{c:.26,fw:.36,L:[.44,.95,.32],R:[-.44,.95,.32]}]],f=0;for(;f<u.length-1&&c>=u[f+1][0];)f++;s=u[f][1]}else if(v.st=="lift"){let c=Math.sin(t*1.3)*.05;s=v.lift.tb?{c:.16,fw:.1,L:[.34,.95,.16],R:[-.34,.95,.16]}:{c:.92,hz:-.12,hy:.06,fw:.02,head:Math.sin(t*.4)*.5,L:[.34,.72,.3],R:[-.34,.72,.3],sl:[.16,.02,.22,.1+c,0,0],sr:[-.16,.02,.22,.1-c,0,0],pl:[.1,-.6,.6],pr:[-.1,-.6,.6]}}else if(v.st=="rail"){let c=Math.sin(t*4.4)*.09+(v.bal||0)*Math.sin(t*9)*.18-(v.rs||0)*.05,u=(v.rk%4+4)%4,f=u==1?-1:u==3?1:0;s={c:.24+Math.max(0,v.arm==1&&v.low||0)*.7+Math.abs(v.rs||0)*.02,fw:.16,lx:c*1+(v.bx||0)*.75,hx:-c*.1-(v.bx||0)*.1,L:[.7,1.22+c*.9,.02],R:[-.7,1.22-c*.9,.02],sl:[.115,0,.03,0,0,0],sr:[-.115,0,-.03,0,0,0],tw:f*.62-a*.8+(v.rs||0)*.1,head:f*.75,pl:[.6,-.2,-.6],pr:[-.6,-.2,-.6]}}{let c=v.st=="ground"?v.press:0,u=v.st=="ground"?(v.land||0)*.3+Math.abs(v.tilt||0)*.13+ot((v.bs||0)-.2)*.12:v.st=="rail"?-.03:0,f=v.arm==1&&v.st=="ground"?(v.low||0)*.07:0;Yt.bend(u+Math.max(0,c)*.42+f-Math.max(0,-c)*.03,u+Math.max(0,-c)*.46+(v.st=="ground"&&v.arm==1?(v.low||0)*.05:0),i)}Yt.uf.value=ot(e/24,.06,1.2),v.st=="ground"&&v.lk>.05&&(Yt.kick(-v.lk*5.2,v.lk*1.1),v.lk=0),Yt.set(wy({hpitch:0,...s}),Kt(v.st=="up"?7:14,i),i);let o=v.rot,l=rn,h=.92;if(Yt.root.quaternion.copy(o),v.st=="ground"&&Yt.root.quaternion.multiply(new ve().setFromAxisAngle(Mt(0,0,1),(v.tilt||0)*(v.stop>.2?.4:1))),v.st=="air"){let c=1-Math.exp(-G.air*5);Yt.root.position.copy(l).add(Mt(0,h*c,0)).sub(Mt(0,h*c,0).applyQuaternion(o)),yi.t<.25&&Yt.root.position.lerp(l,1-yi.t/.25)}else Yt.root.position.copy(l);if(v.st=="up"){let c=(u,f)=>{let d=ot((v.ut-u)/(f-u));return d*d*(3-2*d)};Yt.blend(c(0,.65),Yt.bd?c(0,.65):c(1.35,1.95))}else Yt.sn&&(Yt.sn=null)}var Ea=0;function Fp(i){let t=v.vel.length();if(v.st=="ground"&&v.pos.y<Y.height(v.pos.x,v.pos.z)+.06){let n=Fa(),s=Mt(1,0,0).applyQuaternion(v.rot),r=Y.piste(v.pos.x,v.pos.z);if(Ea+=t*i,Ea>.28){Ea=0;let h=(Yt.bd?.09:.055)+Math.min(.1,v.slip*.012)+(1-r)*.07,c=.65+.35*(1-r)+v.slip*.03;for(let[u,f]of Yt.bd?[[us,0]]:[[us,.1],[Ur,-.1]]){let d=v.pos.x+s.x*f,p=v.pos.z+s.z*f;u.add(d,Math.max(Y.height(d,p),v.pos.y-.05)+.022,p,s.x,s.y,s.z,h,c)}}let o=(v.slip*.3+(v.stop||0)*t*.5+Math.abs(v.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7)*i*44;o=Math.floor(o)+(Math.random()<o%1?1:0);let l=(v.tilt||0)>.08?1:(v.tilt||0)<-.08?-1:0;for(let h=0;h<Math.min(o,14);h++){let c=Math.random()-.55,u=l||(Math.random()<.5?1:-1),f=.2*(Math.random()<.5?1:-1),d=Math.random();$n.emit(v.pos.x+n.x*c*1.3+s.x*f,v.pos.y+.03,v.pos.z+n.z*c*1.3+s.z*f,v.vel.x*(.35+d*.4)+s.x*u*t*.24*d,v.vel.y*.4+.5+d*Math.min(t*.17,3.2),v.vel.z*(.35+d*.4)+s.z*u*t*.24*d,.35+Math.random()*.75,Math.random()<.5?.02+Math.random()*.03:.16+Math.random()*.26)}}else if(Ea<9){for(let n of[us,Ur])n.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0);Ea=10}if(v.st=="rail"&&!/box|log/.test(v.rail.r.type)&&Math.random()<i*50){let n=v.pos;$n.emit(n.x,n.y+.02,n.z,v.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,v.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=Y.N,s=ot((v.pos.x/Y.S+.5)*n|0,0,n-1),r=ot((v.pos.z/Y.S+.5)*n|0,0,n-1),a=$n.m.material.uniforms.uLit;a.value=le(a.value,Y.M[(r*n+s)*4+3]/255,Kt(6,i))}let e=Ua.wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=v.pos.x+v.vel.x+Math.cos(n)*s,a=v.pos.z+v.vel.z+Math.sin(n)*s;$n.emit(r,Y.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}$n.update(i,e)}function Ey(){if(!Ua.night)return;X.state=="menu"&&(St.yaw=0);let i=X.state=="drone"?Mt(0,0,-1).applyQuaternion(wt.quaternion):Mt(Math.sin(St.yaw),0,Math.cos(St.yaw)),t=X.state=="drone"?wt.position:rn;fs.position.copy(t).add(Mt(0,1.5,0)).addScaledVector(i,.3),fs.target.position.copy(t).addScaledVector(i,12).add(Mt(0,-1.2,0)),fs.target.updateMatrixWorld();let e=(Y.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);Du.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150*ot(Ua.night*1.5):0,r&&n.position.copy(r[1])})}var St={yaw:0,pos:Mt(),look:Mt(),init:1,shake:0,fov:62},rn=Mt(),Cy=["Follow","Low and close","Wide","Rider view"];function Ry(i,t){let e=v.vel,n=Math.hypot(e.x,e.z),s=e.length();n>(v.st=="crash"?3:1.5)&&!v.pipe&&(St.yaw+=An(Math.atan2(e.x,e.z)-St.yaw)*Kt(v.st=="air"?1.4:v.st=="crash"?.8:4,i));let r=X.cam,a=St.yaw,o=v.st=="air"?Math.min(1,G.air*1.2):0,[l,h,c]=[[4.1,1.55,.92],[2.9,.65,.85],[8,3.6,1],[0,0,0]][r],u=wt.aspect<1?1.35:1,f=Mt(Math.sin(a),0,Math.cos(a)),d=rn.clone();if(r==3){Yt.root.updateMatrixWorld();let g=Yt.head.getWorldPosition(Mt()),x=Yt.root.quaternion;g.add(Mt(0,.17,.14).applyQuaternion(x)),wt.position.copy(g),wt.up.copy(Fs).applyQuaternion(x),wt.lookAt(g.clone().add(Mt(0,-.22,1).applyQuaternion(x))),Yt.head.visible=!1}else{let g=d.clone().addScaledVector(f,-(l+o*.8+s*.025)*u);g.y=d.y+(h+o*.2)*u-ot(e.y/Math.max(n,3),-.75,.3)*l*.55;let x=Y.height(g.x,g.z)+.45;g.y<x&&(g.y=x),Yt.head.visible=!0,wt.up.set(0,1,0);let m=d.clone().add(Mt(0,c,0)).addScaledVector(f,1+s*.03);St.init&&(St.pos.copy(g),St.look.copy(m),St.init=0),St.pos.x=le(St.pos.x,g.x,Kt(13,i)),St.pos.z=le(St.pos.z,g.z,Kt(13,i)),St.pos.y=le(St.pos.y,g.y,Kt(v.st=="air"?5:10,i)),St.look.lerp(m,Kt(18,i));let y=Y.height(St.pos.x,St.pos.z)+.35;St.pos.y<y&&(St.pos.y=y),wt.position.copy(St.pos),wt.lookAt(St.look),wt.rotateZ(-(v.tilt||0)*.05)}St.shake*=Math.exp(-5*i);let p=St.shake*.12+ot((s-22)/40)*.012;wt.position.x+=Math.sin(t*47)*p,wt.position.y+=Math.sin(t*59)*p,St.fov=le(St.fov,(r==3?84:62)+ot(s/32)*20,Kt(3,i)),wt.fov=St.fov*(wt.aspect<1?1.12:1),wt.updateProjectionMatrix()}var Ns={y:0,c:0};function Py(i,t){let e=X.page=="cust"?1:0;Ns.c=le(Ns.c,e,Kt(5,t)),Ns.y+=-(We.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=v.pos,r=Et.uSun.value,a=v.yaw+ot(An(Math.atan2(r.x,r.z)-v.yaw),-.95,.95)+Ns.y+(e?0:Math.sin(i*.09)*.22),o=le(n?3.7:4.6,n?3:3.8,Ns.c),l=le(.62,1.02,Ns.c);wt.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let h=Y.height(wt.position.x,wt.position.z)+.35;wt.position.y<h&&(wt.position.y=h),wt.up.set(0,1,0),wt.lookAt(s.x,s.y+le(1.22,1,Ns.c),s.z),wt.fov=n?46:58,wt.updateProjectionMatrix(),n?wt.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):wt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),Yt.head.visible=!0}var ie={i:-1,c:null,t:0,on:!1,L:[]},Iy={spin:(i,t,e)=>({rx:i.st=="ground"&&i.pos.z>t-15?e:0,lx:i.st=="ground"&&i.pos.z>t-3?e:0,...i.st=="air"&&G.air>1?{rx:-e*.4}:{},rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&G.air>.35&&G.air<1.3?{lb:1,ly:0}:{}}),flip:(i,t,e)=>({ry:i.st=="ground"&&i.pos.z>t-3?e:0,rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&G.air>.5&&G.air<1.3?{rb:1}:{}}),grab:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&G.air>.22&&G.air<1.45?e>0?{lb:1,lx:-1}:{rb:1,ly:-1}:{}}),cork:(i,t,e)=>{let n=i.st=="ground";return{rx:n&&i.pos.z>t-12?e:0,lx:n&&i.pos.z>t-3?.7*e:0,ly:n&&i.pos.z>t-3?-.8:0,lt:n&&i.pos.z>t-9&&i.pos.z<t-1?1:0}},shifty:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&G.air>.3&&G.air<1.2?{lx:e,rx:-e}:{}}),rail:(i,t,e)=>i.st=="rail"?{lx:G.railT>.12&&G.railT<.42?.85*e:0}:{},none:()=>({})};function Ly(){let i=[],t=Y.park.sc.filter(l=>l.k=="jump"&&l.h>2),e=Y.rails.filter(l=>/rainbow|kink|s|flatdown/.test(l.type)&&l.len>11),n=Y.park.sc.filter(l=>l.k=="cliff"),s=[["cork",1],["grab",1],["flip",-1],["spin",-1],["shifty",1],["grab",-1],["spin",1]];t.forEach((l,h)=>i.push({x:l.x,z:l.z-l.R-(l.h>4?52:42),l:l.z,sp:l.h>4?62:l.h>3?53:46,m:s[h%7][0],a:s[h%7][1],e:[l.x+(h%2?1:-1)*(l.w/2+4.5),l.z+l.T*.75],big:1})),e.slice(0,8).forEach((l,h)=>{let c=l.pts[0],u=l.pts[l.pts.length-1];i.push({x:c[0],z:c[2]-25,l:c[2],sp:31,m:"rail",a:h%2?1:-1,e:[c[0]+(h%2?3.4:-3.4),(c[2]+u[2])/2+3]})}),n.forEach((l,h)=>i.push({x:l.x,z:l.z-38,l:l.z,sp:36,m:h%2?"grab":"none",a:1,e:[l.x+5,l.z+13],big:1}));let r=[],a=i.filter(l=>l.big),o=i.filter(l=>!l.big);for(let l=0;l<Math.max(a.length,o.length);l++)a[l*3%a.length]&&r.push(a[l*3%a.length]),o[l]&&r.push(o[l]);return r}function Pu(i){ie.on=i,i?(ie.L=Ly(),ie.t=99,ie.i=-1,kp()):ft("fade").className=""}function kp(){ie.i++;let i=ie.c=ie.L[ie.i%ie.L.length];if(!i)return;let t={...Zt};Object.assign(Zt,{x:i.x,z:i.z,yaw:0,sp:i.sp,sw:!1}),Cn(),Object.assign(Zt,t),ie.t=0,ie.cam=ie.i%3,ie.land=0,ie.s=1,St.init=1,ms()}function Dy(i,t){let e=ie.c;if(!e)return;ie.t+=i;let n=We,s=v.st=="air"&&G.air>.15,r=v.st=="crash"?.75:s?.55:1;ie.s=le(ie.s,r,Kt(6,i)),We={...Zp,...v.st=="ground"?{lx:ot((v.pos.x-e.x)*.1+v.vel.x*.16,-.5,.5)}:v.st=="air"&&G.air>.25&&e.m!="flip"&&e.m!="cork"?{ly:.35}:{},...ie.t>.1?Iy[e.m](v,e.l,e.a):{},e:{}},cs+=i*ie.s;{let g={land:kt.land,tough:kt.tough,mag:kt.mag};for(kt.land=1.3,kt.tough=1.6,kt.mag=1.6;cs>=hs;)zu(hs),cs-=hs;Object.assign(kt,g)}rn.lerpVectors(v.prev,v.pos,cs/hs),v.pos.distanceTo(v.prev)>3&&rn.copy(v.pos),Sl(i*ie.s,t),Fp(i*ie.s),We=n,v.pos.z>e.l+6&&(v.st=="ground"||v.st=="crash")&&(ie.land+=i);let a=v.st=="crash"?3.6:1.5,o=ie.land>a||ie.t>11;ft("fade").className=o||ie.t<.18?"on":"",(ie.land>a+.32||ie.t>11.4)&&kp();let l=rn,h=innerWidth>innerHeight,c=h?1:1.3,u;ie.cam==0||v.pos.z<e.l-26?(u=Mt(l.x+(ie.i%2?4.2:-4.2)*c,l.y+1,l.z+2.6),St.pos.lerp(u,St.init?1:Kt(7,i))):ie.cam==1?(u=Mt(e.e[0],Y.height(e.e[0],e.e[1])+1.1,e.e[1]),St.pos.lerp(u,1)):(u=Mt(l.x+2.2,l.y+2.4,l.z-5.4*c),St.pos.lerp(u,St.init?1:Kt(5,i))),St.init=0;let f=Y.height(St.pos.x,St.pos.z)+.4;St.pos.y<f&&(St.pos.y=f),wt.position.copy(St.pos),wt.up.set(0,1,0),St.look.lerp(l.clone().add(Mt(0,.95,0)),Kt(16,i)),ie.t<.05&&St.look.copy(l),wt.lookAt(St.look);let d=wt.position.distanceTo(l);wt.fov=ot(2*Math.atan(2.5*c/d)*57.3,17,62),wt.updateProjectionMatrix(),h?wt.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):wt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),Yt.head.visible=!0;let p=v.st=="crash"?"Bail":v.st=="rail"?Cl():G.air>.75?Ul():"";p&&(ft("dtr").textContent=p)}var Re=null,ut={t:0,play:!0,sp:1,cam:0,ui:!0,rec:null,tri:Mt()},Rl=["Follow","Side","Front","Tripod","Free camera","Keyframes"],Lr=[.1,.25,.5,1,2];function Fu(){if(!Re||Re.len<1){oi("Ride first, then replay");return}Gi("hud"),X.state="replay",document.body.dataset.v="replay",ft("hud").hidden=!0,ft("rep").hidden=!1,ks(0),Object.assign(ut,{t:Math.max(0,Re.len-8),play:!0,sp:3,cam:0,ui:!0,rec:null});let i=Re.show(ut.t);ut.tri.fromArray(i.p).add(Mt(4,1.6,7)),Pt.p.copy(ut.tri),Bs()}function ku(){ut.rec&&ut.rec.stop(),ft("rep").hidden=!0,X.state="pause",Yt.head.visible=!0,Da(),Gi("pause")}function Bs(){ft("rpl").textContent=ut.play?"Pause":"Play",ft("rsp").textContent=Lr[ut.sp]+"x",ft("rcm").textContent=Rl[ut.cam],ft("rky").textContent=Re.keys.length?`Keyframe (${Re.keys.length})`:"Keyframe",ft("rtl").max=Re.len,ft("rkm").innerHTML=Re.keys.map(i=>`<i style="left:${i.t/Re.len*100}%"></i>`).join(""),ft("rep").className=ut.ui?"":"off"}var Vi={play(){ut.play=!ut.play,ut.t>=Re.len-.05&&(ut.t=0)},speed(){ut.sp=(ut.sp+1)%Lr.length},cam(i=1){if(ut.cam=(ut.cam+i+Rl.length)%Rl.length,ut.cam==3&&ut.tri.copy(wt.position),ut.cam==4){Pt.p.copy(wt.position);let t=Mt(0,0,-1).applyQuaternion(wt.quaternion);Pt.yaw=Math.atan2(t.x,t.z),Pt.pit=Math.asin(ot(t.y,-1,1))}},key(){Re.addKey(ut.t,wt),_e.ui(1)},clear(){Re.keys=[]},hide(){ut.ui=!ut.ui},close:ku,save:Uy};function Uy(){if(ut.rec)return;let i=ft("c");if(!i.captureStream||!window.MediaRecorder){ft("rst").textContent="This device cannot record video";return}let t=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(r=>MediaRecorder.isTypeSupported(r))||"",e=i.captureStream(60),n=[],s=ut.rec=new MediaRecorder(e,{mimeType:t||void 0,videoBitsPerSecond:14e6});s.ondataavailable=r=>r.data.size&&n.push(r.data),s.onstop=()=>{ut.rec=null,ut.ui=!0,Bs();let r=/mp4/.test(t),a=new Blob(n,{type:r?"video/mp4":"video/webm"}),o=`fall-line-${Date.now()}.${r?"mp4":"webm"}`;if(ke&&ke.saveChunk){let l=new FileReader;l.onload=()=>{let h=l.result.split(",")[1];for(let c=0;c<h.length;c+=7e5)ke.saveChunk(o,h.slice(c,c+7e5),c+7e5>=h.length)},l.readAsDataURL(a)}else{let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}ft("rst").textContent="Saved "+o},ut.end=(ut.t<Re.len-1,Re.len),ut.t>Re.len-1&&(ut.t=0),ut.play=!0,ut.ui=!1,Bs(),s.start(500)}function Ny(i,t){let e=We.e;if(!ut.rec){if(e.start||e.b)return ku();(e.a||e.hold)&&Vi.play(),e.x&&Vi.key(),e.y&&Vi.hide(),e.right&&Vi.cam(1),e.left&&Vi.cam(-1),e.up&&(ut.sp=Math.min(4,ut.sp+1)),e.down&&(ut.sp=Math.max(0,ut.sp-1));let f=We.rt-We.lt;Math.abs(f)>.1&&(ut.t+=f*i*6,ut.play=!1),(e.a||e.hold||e.x||e.y||e.nx||e.ny||e.rt||e.lt||e.left||e.right||e.up||e.down)&&Bs()}ut.play&&(ut.t+=i*Lr[ut.sp]),ut.t>=Re.len&&(ut.rec?ut.rec.stop():ut.t=0),ut.t=ot(ut.t,0,Re.len);let n=Re.show(ut.t);rn.fromArray(n.p);let s=rn,r=Mt().fromArray(n.v),a=Math.hypot(r.x,r.z),o=a>1?Math.atan2(r.x,r.z):St.yaw;St.yaw+=An(o-St.yaw)*Kt(5,i);let l=Mt(Math.sin(St.yaw),0,Math.cos(St.yaw)),h=Mt(l.z,0,-l.x),c=s.clone().add(Mt(0,.95,0));Yt.head.visible=!0,wt.up.set(0,1,0);let u=null;if(ut.cam==0?u=s.clone().addScaledVector(l,-4.6).add(Mt(0,1.9,0)):ut.cam==1?u=s.clone().addScaledVector(h,4.4).addScaledVector(l,.6).add(Mt(0,.95,0)):ut.cam==2?u=s.clone().addScaledVector(l,4.4).addScaledVector(h,1.2).add(Mt(0,.8,0)):ut.cam==3&&(u=ut.tri.clone()),!(ut.cam==5&&Re.path(ut.t,wt)))if(ut.cam==4||ut.cam==5){ut.cam==5&&(ft("rst").textContent="Add keyframes with the free camera first");let f=We,d=Mt(Math.sin(Pt.yaw),0,Math.cos(Pt.yaw)),p=Mt(-d.z,0,d.x),g=9*i;Pt.yaw-=f.rx*1.7*i,Pt.pit=ot(Pt.pit+f.ry*1.2*i,-1.45,1.2),Pt.p.addScaledVector(d,f.ly*g).addScaledVector(p,f.lx*g),Pt.p.y+=((f.rb||f.kup?1:0)-(f.lb||f.kdn?1:0))*g*.7;let x=Y.height(Pt.p.x,Pt.p.z)+.3;Pt.p.y<x&&(Pt.p.y=x),wt.position.copy(Pt.p),wt.lookAt(Pt.p.clone().add(Mt(Math.sin(Pt.yaw)*Math.cos(Pt.pit),Math.sin(Pt.pit),Math.cos(Pt.yaw)*Math.cos(Pt.pit)))),wt.fov=50}else{let f=Y.height(u.x,u.z)+.35;u.y<f&&(u.y=f),u.distanceTo(St.pos)>25&&St.pos.copy(u),St.pos.lerp(u,ut.cam==3?1:Kt(8,i)),wt.position.copy(St.pos),wt.lookAt(c),wt.fov=ut.cam==3?ot(2*Math.atan(2.6/wt.position.distanceTo(s))*57.3,12,60):54}if(wt.updateProjectionMatrix(),ut.play&&n.st!="air"){let f=r.length(),d=(n.sl*.3+(n.st=="crash"?1:.1))*Math.min(1,f/7)*i*40*Lr[ut.sp];for(let p=0;p<Math.min(12,d+(Math.random()<d%1?1:0));p++)$n.emit(s.x+Math.random()*.6-.3,s.y+(n.st=="crash"?-.1:.04),s.z+Math.random()*.6-.3,r.x*.5+Math.random()*2-1,.6+Math.random()*2,r.z*.5+Math.random()*2-1,.4+Math.random()*.7,Math.random()<.5?.03:.2+Math.random()*.25)}$n.update(ut.play?i*Lr[ut.sp]:0,0),(document.activeElement!=ft("rtl")||ut.play)&&(ft("rtl").value=ut.t),ft("rtm").textContent=`${ut.t.toFixed(1)} / ${Re.len.toFixed(1)} s`,ft("rnm").textContent=n.tr||"",(ut.lk=(ut.lk||0)-i)<0&&(ut.lk=.1,ps.send({t:"rep",tm:ut.t,len:Re.len,play:ut.play,sp:Lr[ut.sp]+"x",cam:Rl[ut.cam],keys:Re.keys.length,tr:n.tr||"",msg:ft("rst").textContent}))}var Pt={p:Mt(),yaw:0,pit:-.35,obj:0},Nr=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],ds=new $e;{let i=new oe(new Wo(.55,.8,40).rotateX(-Math.PI/2),new pi({color:16734751,transparent:!0,opacity:.9,side:Oe,depthTest:!1})),t=new oe(new Go(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new pi({color:16734751,depthTest:!1}));ds.add(i,t),ds.visible=!1,qe.add(ds)}function zr(i){i?(X.state="drone",Pt.p.copy(v.pos).add(Mt(-Math.sin(St.yaw)*7,5,-Math.cos(St.yaw)*7)),Pt.yaw=St.yaw,Pt.pit=-.35,ds.visible=!0,ft("drone").hidden=!1,Bp()):(X.state="play",ds.visible=!1,ft("drone").hidden=!0,St.init=1)}var Bp=()=>{ft("dobj").textContent=Nr[Pt.obj][0]};function Op(i,t){let e=Mt(Math.sin(Pt.yaw),0,Math.cos(Pt.yaw)),n=Mt(-e.z,0,e.x),s=(10+Math.max(0,Pt.p.y-Y.height(Pt.p.x,Pt.p.z))*.8)*i;Pt.yaw-=t.rx*1.9*i,Pt.pit=ot(Pt.pit+t.ry*1.3*i,-1.45,.7),Pt.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),Pt.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=Y.hd-45;Pt.p.x=ot(Pt.p.x,-r,r),Pt.p.z=ot(Pt.p.z,-r,r);let a=Y.height(Pt.p.x,Pt.p.z)+1;Pt.p.y<a&&(Pt.p.y=a),wt.position.copy(Pt.p),wt.up.set(0,1,0);let o=Mt(Math.sin(Pt.yaw)*Math.cos(Pt.pit),Math.sin(Pt.pit),Math.cos(Pt.yaw)*Math.cos(Pt.pit));wt.lookAt(Pt.p.clone().add(o)),wt.fov=62,wt.updateProjectionMatrix();let l=Pt.p.clone();for(let c=0;c<160&&(l.addScaledVector(o,.6),!(l.y<Y.height(l.x,l.z)));c++);Pt.t=l,ds.position.set(l.x,Y.height(l.x,l.z)+.06,l.z),ds.rotation.y=Pt.yaw;let h=t.e;(h.a||h.x)&&Pl(l.x,l.z,Pt.yaw,h.a),h.y&&(Pt.obj=(Pt.obj+1)%Nr.length,Bp()),(h.rt||h.hold)&&zy(),(h.lt||h.b)&&Iu(),(h.up||h.start)&&zr(!1)}function Pl(i,t,e,n){Object.assign(Zt,{x:i,z:t,yaw:e,n:"Session marker"}),oi(n?"Spawn set":"Session marker set"),_e.ping(1),n&&(zr(!1),Cn(),ms())}function Vp(i,t,e,n){Y.placed.push({...i,x:+t.toFixed(2),z:+e.toFixed(2),a:+n.toFixed(3)}),we.set("ob."+X.place,Y.placed),Y.addObj(Y.placed[Y.placed.length-1]),Y.buildFeatures(),_e.ping(2),Gp()}function zy(){let i=Pt.t;i&&Vp(Nr[Pt.obj][1],i.x,i.z,Pt.yaw)}function Iu(){if(Y.placed.length){Y.placed.pop(),we.set("ob."+X.place,Y.placed),Y.features=[],Y.rails=[],Y.placeFeatures();for(let i of Y.placed)Y.addObj(i);Y.buildFeatures(),_e.hit(.3,300),Gp()}}var ps=new pl("game",i=>{if(i.t=="hello"&&(Bu(),Il()),i.t!="cmd")return;_e.init();let t=i.a,e=()=>{X.state=="drone"&&zr(!1),(X.state=="pause"||X.state=="tweak"&&!X.tm)&&On(),X.state=="replay"&&(ku(),On()),X.state=="menu"&&Y.H&&qu()};if(t=="reset"){let n=X.state;e(),n!="menu"&&X.state=="play"&&Cn()}if(t=="mark"&&X.state=="play"&&Pl(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),t=="cam"&&Xu(),t=="sky"&&Y.H&&(za(i.k),X.state=="menu"&&Ou()),t=="pause"&&On(),t=="spot"&&Y.H&&(zl(i.i),e(),Cn(),ms(),oi(Zt.n)),t=="tp"&&Y.H){let n=Y.grad(i.x,i.z,8);e(),Pl(ot(i.x,-960,960),ot(i.z,-960,960),Math.atan2(-n[0],-n[1]),1)}t=="park"&&zn[i.k]&&i.k!=X.place&&X.state!="load"&&Fl(i.k),t=="put"&&Y.H&&Nr[i.o]&&Vp(Nr[i.o][1],ot(i.x,-960,960),ot(i.z,-960,960),i.r),t=="undo"&&Y.H&&Iu(),t=="clear"&&Y.H&&(Y.placed.length=1,Y.placed[0]?Iu():Y.placed.length=0),t=="speed"&&(Zt.sp=ot(Zt.sp+i.d,0,110)),t=="stance"&&(Zt.sw=!Zt.sw),t=="preset"&&(En=i.k,wl(0)),t=="tw"&&Bn[i.k]&&(kt[i.k]=ot(+i.v,Bn[i.k][2],Bn[i.k][3]),we.set("tw5",kt),we.set("mine5",{...kt}),En="My setup",we.set("pn5",En),X.state=="tweak"&&Na()),t=="rep"&&(i.k=="open"?(X.state=="play"&&On(),X.state=="pause"&&Fu()):X.state=="replay"&&(i.k=="seek"?(ut.t=ot(+i.v,0,Re.len),ut.play=!1):Vi[i.k]&&Vi[i.k](),X.state=="replay"&&Bs())),Il()});function Il(){ps.send({t:"v",v:X.state,park:X.place,parks:Object.entries(zn).map(([i,t])=>[i,t.n]),spots:(Y.spots||[]).map(i=>i.n),sky:X.sky,skies:[["cycle","Full day"],...Object.entries(Jn).map(([i,t])=>[i,t.n])],pn:En,pre:Object.keys(Au),tw:Object.keys(Bn).filter(i=>i!="stab").map(i=>[i,Bn[i][0],Bn[i][2],Bn[i][3],Bn[i][4],kt[i]]),obj:Nr.map(i=>i[0]),sp:Zt.sp,sw:Zt.sw,bd:!!Yt?.bd,np:(Y.placed||[]).length})}function Bu(){if(!Y.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*Y.S*.995,a=(n/(i-1)-.5)*Y.S*.995;t[n*i+s]=Math.round(Y.base(r,a)*4)/4,e[n*i+s]=+Y.samp(Y.mf,r,a).toFixed(1)}ps.send({t:"map",n:i,h:t,f:e,S:Y.S,place:zn[X.place].n,runs:[],lifts:Y.lifts.map(n=>n.p),route:null,lake:Y.lake,hw:Y.hw,L:Y.L,...Hp()})}function Hp(){return{kick:Y.features.filter(i=>i.L>5).map(i=>[i.x,i.z,i.s,i.c,i.L,i.w]),rails:Y.rails.map(i=>i.pts.filter((t,e,n)=>e%3==0||e==n.length-1).map(t=>[+t[0].toFixed(1),+t[2].toFixed(1)]))}}var Gp=()=>{ps.send({t:"obj",...Hp()}),Il()};function Gi(i){for(let t of["menu","hud","pause","tweak","load"])ft(t).hidden=t!=i;i!="hud"&&(ft("drone").hidden=!0,ds.visible=!1),ft("rep").hidden=!0,document.body.dataset.v=i,setTimeout(Il,0),setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):Wp()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var Wp=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function Fy(i){let t=Wp();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){Hu(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let h=l.getBoundingClientRect(),c=h.x+h.width/2-s,u=h.y+h.height/2-r,f=c*i.nx+u*(i.nx?0:i.ny),d=Math.abs(i.nx?u:c);if(f<=4)continue;let p=f+d*2.4;p<o&&(o=p,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&Fn.kind=="pad"&&e.click()}var yl=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function Nl(i){let t=X.page;X.page=i,i=="cust"?(Pu(!1),Gu(),rn.copy(v.pos),ms()):(!ie.on||t=="cust")&&Pu(!0);for(let n of document.querySelectorAll("#menu [data-pg]"))n.hidden=n.dataset.pg!=i;ft("go").hidden=i!="park",document.querySelector(".foot").hidden=i!="main",ft("dem").hidden=i=="cust",document.body.dataset.pg=i;let e=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>(document.querySelector(`#menu [data-pg="${i}"] [aria-pressed=true]`)||e)?.focus({preventScroll:!0}),30)}function Ou(){ft("mpark").textContent=zn[X.place].n,ft("dpk").textContent=zn[X.place].n,ft("places").innerHTML=Object.entries(zn).map(([i,t])=>yl("p",i,i==X.place,`<img src="img/${i}.jpg" alt=""><b>${t.n}</b><span>${t.d}</span>`)).join(""),ft("spots").innerHTML=(Y.spots||[]).map((i,t)=>yl("r",t,t==X.spot,i.n)).join(""),ft("skies").innerHTML=[["cycle",{n:"Full day"}],...Object.entries(Jn)].map(([i,t])=>yl("s",i,i==X.sky,t.n)).join(""),ft("quals").innerHTML=Object.keys(Su).map(i=>yl("q",i,i==X.q,i[0].toUpperCase()+i.slice(1))).join(""),Vu()}var _u=i=>"#"+hl[i].toString(16).padStart(6,"0"),ky=[["gear","Ride"],["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Graphic"]];function Vu(){ft("fits").innerHTML=ul.map((i,t)=>`<button data-f="${t}"><u style="background:${_u(i.tc)}"></u><u style="background:${_u(i.pc)}"></u>${i.n}</button>`).join(""),ft("cust").innerHTML=ky.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${Ta[i]?Ta[i][X.look[i]]:`<em style="background:${_u(X.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function Hu(i,t){let e=Ta[i]?Ta[i].length:hl.length;X.look[i]=(X.look[i]+t+e)%e,we.set("look",X.look),Yt.setFit(X.look),Vu(),document.querySelector(`[data-c=${i}]`)?.focus()}var La="General";function Na(){ft("pn").textContent=En,ft("tws").innerHTML=Sp.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==La}">${i}</button>`+(i==La?t.map(e=>{let[n,,s,r,a]=Bn[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${kt[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of Sp)i==La&&t.forEach(qp)}var qp=i=>{ft("o_"+i).textContent=i=="stab"?kt[i]?"On":"Off":(+kt[i]).toFixed(i=="grav"?1:2)};function wl(i){let t=we.get("mine5",null),e=[...Object.keys(Au),...t?["My setup"]:[]];En=e[(Math.max(0,e.indexOf(En))+i+e.length)%e.length];for(let n in Bn)kt[n]=Bn[n][1];Object.assign(kt,En=="My setup"?t:Au[En]),we.set("tw5",kt),we.set("pn5",En),Na()}document.addEventListener("input",i=>{if(i.target.id=="rtl"){ut.t=+i.target.value,ut.play=!1,Bs();return}let t=i.target.dataset?.t;t&&(kt[t]=+i.target.value,qp(t),we.set("tw5",kt),En!="My setup"&&(En="My setup",ft("pn").textContent=En),we.set("mine5",{...kt}))});function zl(i){X.spot=i;let t=Y.spots[i];Object.assign(Zt,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}var Ap=1;async function Fl(i){ie.on=!1,ft("load").style.backgroundImage=`linear-gradient(#0b142499,#0b1424e6),url(img/${i}.jpg)`,X.state="load",X.place=i,we.set("park",i),Gi("load"),ft("ln").textContent=zn[i].n;let t=e=>{ft("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),Y.placed=we.get("ob."+i,[]);try{await Y.load(i,structuredClone(zn[i]),t)}catch(e){ft("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}py(),t(.8),await new Promise(e=>setTimeout(e,20)),i=="nightshift"?Ce.h=21.5:Ce.h>19.5&&(Ce.h=8.5),za(Mi.get("sky")||zn[i].time),zl(0),Wu(Ap?"main":"park"),Ap=0,Bu()}function Gu(){Cn(),v.vel.set(0,0,0);let i=Y.grad(v.pos.x,v.pos.z,4);v.yaw=Math.atan2(-i[0],-i[1])+1.45,v.rot.copy(zs(Mt(-i[0]*.12,1,-i[1]*.12).normalize(),v.yaw))}function Wu(i="main"){X.state="menu",ie.on=!1,X.page="",De.on=!1,Gu(),rn.copy(v.pos),ms(),Ou(),Gi("menu"),Nl(i)}function qu(){ie.on=!1,Re.clear(),ft("fade").className="",ks(0),Cn(),ms(),X.state="play",G.time=0,G.maxv=0,Gi("hud"),oi(zn[X.place].n,Zt.n),_e.music(!0),Bu()}function On(){X.state=="play"||X.state=="drone"?(X.state="pause",Da(),Gi("pause")):X.state=="tweak"&&X.tm?(X.tm=0,Wu()):/pause|tweak/.test(X.state)&&(X.state="play",Gi("hud"),St.init=1)}function Da(){ft("pspd").textContent=Zt.sp+" km/h",ft("pstn").textContent=Zt.sw?"Switch":"Regular"}function Xp(){if(X.state=="tweak")return On();/play|pause/.test(X.state)&&(X.state="tweak",Na(),Gi("tweak"))}function Xu(){X.cam=(X.cam+1)%4,we.set("cam",X.cam),St.init=1,oi(Cy[X.cam])}function By(){let i=["cycle",...Object.keys(Jn)];za(i[(i.indexOf(X.sky)+1)%i.length]),oi(X.sky=="cycle"?"Full day":Jn[X.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;_e.init();let e=t.dataset,n=s=>{Ou(),document.querySelector(s)?.focus()};if(e.p&&e.p!=X.place)Fl(e.p);else if(e.r!=null)zl(+e.r),n(`[data-r="${e.r}"]`);else if(e.s)za(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign(X.look,ul[+e.f],{gear:X.look.gear}),we.set("look",X.look),Yt.setFit(X.look),Vu(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)Hu(e.c,+(i.target.dataset.step||1));else if(e.o)La=La==e.o?"":e.o,Na(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)Nl(e.go);else if(e.q)we.set("q",e.q),location.reload();else if(e.w)Vi[e.w](),X.state=="replay"&&Bs();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};Op(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:qu,resume:On,pause:On,tweak:Xp,menu(){Wu()},reset(){Cn(),On()},cam:Xu,sky:By,drone(){X.state=="pause"&&On(),X.state=="play"&&zr(!0)},slow(){Zt.sp=ot(Zt.sp-4,0,110),Da()},fast(){Zt.sp=ot(Zt.sp+4,0,110),Da()},stance(){Zt.sw=!Zt.sw,Da()},replay:Fu,mark(){Pl(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),X.state=="pause"&&On()},twreset(){En="Realistic",wl(0)},pprev(){wl(-1)},pnext(){wl(1)},tweakm(){ie.on=!1,ft("fade").className="",Cn(),v.vel.set(0,0,0),Gu(),rn.copy(v.pos),ms(),X.state="tweak",X.tm=1,Na(),Gi("tweak")},ride(){let s=Y.nearLift(v.pos)},ov(){X.ov=!X.ov,we.set("ov2",X.ov)},mus(){X.mus=_e.mus=!X.mus,we.set("mus",X.mus),X.mus||_e.music(!1),t.textContent=X.mus?"Music on":"Music off"},snd(){X.snd=_e.on=!_e.on,we.set("snd",X.snd),t.textContent=X.snd?"Sound on":"Sound off"},deck(){ke&&ke.toggleDeck?ke.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){ft("help").hidden=!ft("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});ft("lift").addEventListener("pointerdown",()=>{Fn.kind="touch",Fn.t.x=1});var Ep=null;document.addEventListener("focusin",i=>{i.target!=Ep&&/BUTTON|INPUT/.test(i.target.tagName)&&(Ep=i.target,_e.ui(0))});document.addEventListener("click",i=>{i.target.closest("button:not([data-k])")&&_e.ui(1)});ke&&setTimeout(()=>_e.init(),300);document.addEventListener("visibilitychange",()=>{document.hidden&&X.state=="play"&&On()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||ke)&&(ft("inst").hidden=!0);(!document.documentElement.requestFullscreen||ke)&&(ft("fullb").hidden=!0);ft("sndb").textContent=X.snd?"Sound on":"Sound off";ft("musb").textContent=X.mus?"Music on":"Music off";var Lu=0,_l=1,Mu=0,Ca=null,Cp=0,cs=0,Pr=16,Rp=0,Ml=0,Ra=0,hs=1/120;function Yp(i){let t=i/1e3,e=Math.min(.05,t-Cp||.016);if(Cp=t,$p(e,t),ai.render(e),X.state=="play"&&!window.__lock&&(Pr=le(Pr,e*1e3,.05),++Rp>90)){Rp=0;let n=vi,s=kn?.enabled;Pr>20.5?vi>.86?vi-=.07:kn&&kn.enabled?kn.enabled=!1:El.enabled&&Pr>24?El.enabled=!1:vi>.7&&(vi-=.06):Pr<13.5&&vi<1&&(vi=Math.min(1,vi+.05)),n!=vi&&Dl(),s&&!kn.enabled&&(Pr=16)}requestAnimationFrame(Yp)}var Zp={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function $p(i,t){Et.uTime.value=t,dy(i),We=Fn.read(),window.__inp&&(We={...We,...Zp,...window.__inp,e:{...We.e,...window.__inp.e}});let e=We.e;if(e.f1&&(X.ov=!X.ov,we.set("ov2",X.ov)),e.f4&&Xp(),X.state=="play"){e.start?On():e.up&&zr(!0),e.r3&&Xu(),(Mu=(Mu||0)-i)<0&&(Mu=.25,Ca=v.st=="ground"&&v.vel.length()<9?Y.nearLift(v.pos):null,ft("lift").hidden=!Ca,ft("lift").textContent=Fn.kind=="key"?"Press 2 to ride the lift":Fn.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),Fn.t.x&&(e.x=1,Fn.t.x=0),e.x&&Ca&&v.st=="ground"&&(v.st="lift",v.lift=Ca,v.lt=0,ft("lift").hidden=!0,Ca=null,G.butT=0,oi(v.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(Zt.sp=ot(Zt.sp+(e.right?2:-2),0,110),Lu=3),e.down&&(Zt.sw=!Zt.sw,Lu=3,oi(Zt.sw?"Switch":"Regular")),We.resp?(Ra+=i,Ra>.28&&Ra<9&&(Ra=9,Cn(),Y.update(wt.position,20))):Ra=0;{let o=v.st=="crash"&&v.slo>0&&v.slo<1.5?.34:1;v.slo&&(v.slo+=i),_l=le(_l,o,Kt(o<1?30:4,i))}for(cs+=i*kt.slow*_l;cs>=hs&&X.state=="play";)zu(hs),We.e={...We.e,hold:0,lt:0,rt:0,a:0},cs-=hs;rn.lerpVectors(v.prev,v.pos,cs/hs),v.pos.distanceTo(v.prev)>3&&rn.copy(v.pos);let r=v.vel.length(),a=i*kt.slow*_l;G.time+=i,G.maxv=Math.max(G.maxv,r),v.st=="air"&&G.air>.4?(Ir=0,_i(Ul())):v.st=="rail"?(Ir=0,_i(Cl())):Ir>0&&(Ir-=i)<=0&&_i(""),Sl(a,t),Fp(a),Ry(i,t),Re.rec(a,{p:rn.toArray(),v:v.vel.toArray(),st:v.st,sl:v.slip+(v.stop||0)*8,tr:ft("trick").className?ft("trick").textContent:""}),_e.upd(r,v.st=="ground",v.slip*.12+(v.stop||0)*.8,v.st=="rail"),_e.flow=.35+ot(r/30)*.5,(Ml-=i)<0&&(Ml=.05,Ip(r))}else X.state=="replay"?Ny(i,t):X.state=="drone"?(Op(i,We),_e.upd(0,0,0,0),Sl(i,t),(Ml-=i)<0&&(Ml=.1,Ip(0))):(X.state!="load"&&X.state!="boot"&&(/pause|tweak/.test(X.state)&&(e.start||e.b)?On():X.state=="menu"&&e.b&&X.page!="main"?Nl("main"):Fy(e)),_e.upd(0,0,0,0),X.state=="menu"&&(ie.on?Dy(i,t):(v.wy=0,Sl(i,t),Py(t,i),$n.update(i)),_e.c&&!_e.play&&X.mus&&_e.music(!0),_e.flow=.12));if(X.state!="menu"&&wt.view&&wt.clearViewOffset(),Y.H){Ey();let r=X.state=="menu"?rn:X.state=="drone"?Pt.t||v.pos:rn;Y.update(wt.position),Et.uNear.value=an.nr,Et.uRid.value.copy(r);let a=Et.uSun.value,o=Pa*2/an.sh,l=X.state=="drone"?Pt.yaw:X.state=="menu"&&ie.on?0:St.yaw,h=r.clone().addScaledVector(Mt(Math.sin(l),0,Math.cos(l)),X.state=="drone"?0:14);Rn.target.position.set(Math.round(h.x/o/4)*o*4,Math.round(h.y/o/4)*o*4,Math.round(h.z/o/4)*o*4),Rn.position.copy(Rn.target.position).addScaledVector(a,200);let c=r.clone().addScaledVector(Mt(Math.sin(l),0,Math.cos(l)),95);wu.distanceTo(c)>16&&(wu.copy(c),Vn.target.position.copy(c),Vn.position.copy(c).addScaledVector(a,550),Vn.shadow.needsUpdate=!0)}Dr.material.uniforms.uC.value.copy(wt.position),wt.updateMatrixWorld();let n=wt.position.clone().addScaledVector(Et.uSun.value,1e4).project(wt),s=Mt(0,0,-1).applyQuaternion(wt.quaternion).dot(Et.uSun.value);Hi.uniforms.uSunP.value.set(n.x*.5+.5,n.y*.5+.5,s>0?ot(s*2):0),Hi.uniforms.uT.value=t%10,Hi.uniforms.uSp.value=X.state=="play"?ot((v.vel.length()-13)/22):0,Eu>0&&(Eu-=i)<=0&&(ft("note").className="")}var bu=0,Pp=!1;function bl(){let i=performance.now();if(i-bu>1500||!bu){bu=i;try{Pp=!!(ke&&ke.hasPad&&ke.hasPad())||[...navigator.getGamepads?.()||[]].some(t=>t&&t.connected)}catch{}}return Pp}function Ip(i){ft("sp").className=G.time<5||X.state=="drone"||(Lu-=.05)>0?"":"dim",ft("kmh").textContent=Math.round(i*3.6),ft("sn").textContent=Zt.n,ft("sst").textContent=Zt.sw?"Switch":"Regular",ft("ssp").textContent=Zt.sp+" km/h";let t=We,e=ft("ov");e.hidden=!X.ov,X.ov&&(ft("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,ft("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,ft("olt").className=t.lt>.1||t.tl||t.hold?"on":"",ft("ort").className=t.rt>.1||t.tr||t.hold?"on":"",ft("olg").className=t.lb?"on":"",ft("org").className=t.rb?"on":""),ft("touch").hidden=!(Fn.kind=="touch"&&!bl()||Tl&&Fn.kind=="key"&&!bl()),ft("dbt").hidden=(Fn.kind!="touch"||bl())&&!(Tl&&Fn.kind=="key"&&!bl()),ps.send({t:"s",x:v.pos.x,z:v.pos.z,y:Math.atan2(v.vel.x,v.vel.z),al:v.pos.y,sp:i*3.6,st:v.st,tm:G.time,mx:G.maxv*3.6,mk:[Zt.x,Zt.z],sw:Zt.sw,ss:Zt.sp,ti:+(v.tilt||0).toFixed(2),bf:+(v.bf||0).toFixed(2),bx:+(v.bx||0).toFixed(2),n:+((v.st=="air"?0:v.N||0)/9.8).toFixed(1),im:+(v.imb||0).toFixed(2),air:v.st=="air"?+G.air.toFixed(1):0,ht:v.st=="air"?+(v.pos.y-Y.height(v.pos.x,v.pos.z)).toFixed(1):0,rot:v.st=="air"?Math.round(Math.abs(G.nf&&Math.abs(G.spin)>1.4?G.tot:G.spin)*57.3):0,lo:+(v.low||0).toFixed(2),gr:Math.round(Math.atan(Math.hypot(...Y.grad(v.pos.x,v.pos.z,6)))*57.3)})}window.__g={ttl:()=>yi,RS:ut,get rp(){return Re},replayOpen:Fu,repDo:Vi,DC:Ce,mixSky:Uu,DM:ie,demo:Pu,hat:ks,rag:De,crash:ls,getUp:Up,look:Hu,page:Nl,TW:Bn,P:v,G,S:X,Q:an,K:kt,SP:Zt,DR:Pt,world:Y,cam:wt,cs:St,step:zu,tick:$p,comp:ai,start:qu,spawn:Cn,setSpot:zl,applySky:za,R:bi,loadPlace:Fl,resize:Dl,snd:_e,scene:qe,warm:ms,drone:zr,airName:Ul};"serviceWorker"in navigator&&location.protocol=="https:"&&!ke&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([sp(),pp(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>(Yt=new Sa(X.look),Re=new gl(Yt),qe.add(Yt.root),window.__g.sk=Yt,Fl(Mi.get("place")&&zn[Mi.get("place")]?Mi.get("place"):X.place))).then(()=>requestAnimationFrame(Yp));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
