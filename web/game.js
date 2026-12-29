(()=>{var Up=0,qu=1,Np=2;var fd=1,Vh=2,Ci=3,Zi=0,gn=1,Re=2,mi=0,Qs=1,po=2,Xu=3,Yu=4,Hh=5,vs=100,zp=101,Fp=102,kp=103,Bp=104,Gh=200,Wh=201,Op=202,Vp=203,$r=204,Jr=205,Hp=206,Gp=207,Wp=208,qp=209,Xp=210,Yp=211,Zp=212,$p=213,Jp=214,vc=0,yc=1,_c=2,nr=3,Mc=4,bc=5,Sc=6,wc=7,dd=0,Kp=1,Qp=2,gi=0,jp=1,t0=2,e0=3,n0=4,i0=5,s0=6,r0=7,Zu="attached",a0="detached",pd=300,ir=301,sr=302,Tc=303,Ac=304,Yo=306,rr=1e3,Pi=1001,Ec=1002,Un=1003,o0=1004;var Da=1005;var Yn=1006,Ul=1007;var pi=1008;var Di=1009,md=1010,gd=1011,Kr=1012,qh=1013,Ui=1014,si=1015,_n=1016,Xh=1017,Yh=1018,ar=1020,xd=35902,vd=1021,yd=1022,An=1023,_d=1024,Md=1025,js=1026,or=1027,Zh=1028,$h=1029,bd=1030,Jh=1031;var Kh=1033,lo=33776,co=33777,ho=33778,uo=33779,Cc=35840,Rc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,zc=37809,Fc=37810,kc=37811,Bc=37812,Oc=37813,Vc=37814,Hc=37815,Gc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,Zc=37821,fo=36492,$c=36494,Jc=36495,Sd=36283,Kc=36284,Qc=36285,jc=36286;var mo=2300,th=2301,Nl=2302,$u=2400,Ju=2401,Ku=2402;var l0=3200,Zo=3201;var wd=0,c0=1,di="",rn="srgb",ji="srgb-linear",$o="linear",Ie="srgb";var zs=7680;var Qu=519,h0=512,u0=513,f0=514,Td=515,d0=516,p0=517,m0=518,g0=519,ju=35044,ha=35048;var Qr="300 es",Ii=2e3,go=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,xo=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function x0(i,t){return(i%t+t)%t}function Fl(i,t,e){return(1-e)*i+e*t}function Nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],x=s[3],p=s[6],M=s[1],b=s[4],_=s[7],A=s[2],E=s[5],P=s[8];return r[0]=a*g+o*M+l*A,r[3]=a*x+o*b+l*E,r[6]=a*p+o*_+l*P,r[1]=c*g+h*M+u*A,r[4]=c*x+h*b+u*E,r[7]=c*p+h*_+u*P,r[2]=d*g+f*M+m*A,r[5]=d*x+f*b+m*E,r[8]=d*p+f*_+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(kl.makeScale(t,e)),this}rotate(t){return this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kl=new ue;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=jr("canvas");return i.style.display="block",i}var tf={};function Wr(i){i in tf||(tf[i]=!0,console.warn(i))}function y0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function M0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?$o:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ef=[.64,.33,.3,.6,.15,.06],nf=[.2126,.7152,.0722],sf=[.3127,.329],rf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[ji]:{primaries:ef,whitePoint:sf,transfer:$o,toXYZ:rf,fromXYZ:af,luminanceCoefficients:nf,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:ef,whitePoint:sf,transfer:Ie,toXYZ:rf,fromXYZ:af,luminanceCoefficients:nf,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Fs,eh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=jr("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,yn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Yn,a=pi,o=An,l=Di,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=gr(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=pd;yn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,A=(p+1)/2,E=(h+d)/4,P=(u+g)/4,D=(m+x)/4;return b>_&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=P/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yo=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==m){let x=1-o,p=l*d+c*f+h*m+u*g,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),E=Math.atan2(A,p*M);x=Math.sin(x*E)/A,o=Math.sin(o*E)/A}let _=o*M;if(l=l*x+d*_,c=c*x+f*_,h=h*x+m*_,u=u*x+g*_,x===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new N,of=new me,xi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Na.subVectors(this.max,zr),ks.subVectors(t.a,zr),Bs.subVectors(t.b,zr),Os.subVectors(t.c,zr),Hi.subVectors(Bs,ks),Gi.subVectors(Os,Bs),us.subVectors(ks,Os);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-us.z,us.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,us.z,0,-us.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-us.y,us.x,0];return!Vl(e,ks,Bs,Os,Na)||(e=[1,0,0,0,1,0,0,0,1],!Vl(e,ks,Bs,Os,Na))?!1:(za.crossVectors(Hi,Gi),e=[za.x,za.y,za.z],Vl(e,ks,Bs,Os,Na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Si=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,Ua=new xi,ks=new N,Bs=new N,Os=new N,Hi=new N,Gi=new N,us=new N,zr=new N,Na=new N,za=new N,fs=new N;function Vl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var w0=new xi,Fr=new N,Hl=new N,Nn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):w0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Hl)),this.expandByPoint(Fr.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new N,Gl=new N,Fa=new N,Wi=new N,Wl=new N,ka=new N,ql=new N,lr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gl.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Wi.dot(this.direction),l=-Wi.dot(Fa),c=Wi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gl).addScaledVector(Fa,d),f}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){Wl.subVectors(e,t),ka.subVectors(n,t),ql.crossVectors(Wl,ka);let a=this.direction.dot(ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,t);let l=o*this.direction.dot(ka.crossVectors(Wi,ka));if(l<0)return null;let c=o*this.direction.dot(Wl.cross(Wi));if(c<0||l+c>a)return null;let h=-o*Wi.dot(ql);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,g,x)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,g=c*u;e[0]=d+g*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T0,t,A0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),qi.crossVectors(n,Ln),qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),qi.crossVectors(n,Ln)),qi.normalize(),Ba.crossVectors(Ln,qi),s[0]=qi.x,s[4]=Ba.x,s[8]=Ln.x,s[1]=qi.y,s[5]=Ba.y,s[9]=Ln.y,s[2]=qi.z,s[6]=Ba.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],M=n[3],b=n[7],_=n[11],A=n[15],E=s[0],P=s[4],D=s[8],S=s[12],w=s[1],C=s[5],y=s[9],L=s[13],R=s[2],z=s[6],F=s[10],W=s[14],k=s[3],q=s[7],et=s[11],nt=s[15];return r[0]=a*E+o*w+l*R+c*k,r[4]=a*P+o*C+l*z+c*q,r[8]=a*D+o*y+l*F+c*et,r[12]=a*S+o*L+l*W+c*nt,r[1]=h*E+u*w+d*R+f*k,r[5]=h*P+u*C+d*z+f*q,r[9]=h*D+u*y+d*F+f*et,r[13]=h*S+u*L+d*W+f*nt,r[2]=m*E+g*w+x*R+p*k,r[6]=m*P+g*C+x*z+p*q,r[10]=m*D+g*y+x*F+p*et,r[14]=m*S+g*L+x*W+p*nt,r[3]=M*E+b*w+_*R+A*k,r[7]=M*P+b*C+_*z+A*q,r[11]=M*D+b*y+_*F+A*et,r[15]=M*S+b*L+_*W+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+g*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+x*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],M=u*x*c-g*d*c+g*l*f-o*x*f-u*l*p+o*d*p,b=m*d*c-h*x*c-m*l*f+a*x*f+h*l*p-a*d*p,_=h*g*c-m*u*c+m*o*f-a*g*f-h*o*p+a*u*p,A=m*u*l-h*g*l-m*o*d+a*g*d+h*o*x-a*u*x,E=e*M+n*b+s*_+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return t[0]=M*P,t[1]=(g*d*r-u*x*r-g*s*f+n*x*f+u*s*p-n*d*p)*P,t[2]=(o*x*r-g*l*r+g*s*c-n*x*c-o*s*p+n*l*p)*P,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*P,t[4]=b*P,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*P,t[6]=(m*l*r-a*x*r-m*s*c+e*x*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=_*P,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*p-e*u*p)*P,t[10]=(a*g*r-m*o*r+m*n*c-e*g*c-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*P,t[12]=A*P,t[13]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*x+e*u*x)*P,t[14]=(m*o*s-a*g*s-m*n*l+e*g*l+a*n*x-e*o*x)*P,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,g=a*h,x=a*u,p=o*u,M=l*c,b=l*h,_=l*u,A=n.x,E=n.y,P=n.z;return s[0]=(1-(g+p))*A,s[1]=(f+_)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+p))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(m+b)*P,s[9]=(x-M)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let c=1/r,h=1/a,u=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ii){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,m;if(o===Ii)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===go)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ii){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,m,g;if(o===Ii)m=(a+r)*u,g=-2*u;else if(o===go)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new N,ni=new Kt,T0=new N(0,0,0),A0=new N(1,1,1),qi=new N,Ba=new N,Ln=new N,lf=new Kt,cf=new me,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E0=0,hf=new N,Hs=new me,Ti=new Kt,Oa=new N,kr=new N,C0=new N,R0=new me,uf=new N(1,0,0),ff=new N(0,1,0),df=new N(0,0,1),pf={type:"added"},P0={type:"removed"},Gs={type:"childadded",child:null},Xl={type:"childremoved",child:null},je=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new xn,n=new me,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ue}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(ff,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(ff,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(kr,Oa,this.up):Ti.lookAt(Oa,kr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P0),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,C0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,R0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new N(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new N,Ai=new N,Yl=new N,Ei=new N,Ws=new N,qs=new N,mf=new N,Zl=new N,$l=new N,Jl=new N,Kl=new Se,Ql=new Se,jl=new Se,ys=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ai.subVectors(n,e),Yl.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Ai),l=ii.dot(Yl),c=Ai.dot(Ai),h=Ai.dot(Yl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kl.setScalar(0),Ql.setScalar(0),jl.setScalar(0),Kl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),jl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ai.subVectors(t,e),ii.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ii.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),qs.subVectors(r,n),Zl.subVectors(t,n);let l=Ws.dot(Zl),c=qs.dot(Zl);if(l<=0&&c<=0)return e.copy(n);$l.subVectors(t,s);let h=Ws.dot($l),u=qs.dot($l);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ws,a);Jl.subVectors(t,r);let f=Ws.dot(Jl),m=qs.dot(Jl);if(m>=0&&f<=m)return e.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(qs,o);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return mf.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(mf,o);let p=1/(x+g+d);return a=g*p,o=d*p,e.copy(n).addScaledVector(Ws,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=x0(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ye.fromWorkingColorSpace(mn.copy(this),t),Math.round(un(mn.r*255,0,255))*65536+Math.round(un(mn.g*255,0,255))*256+Math.round(un(mn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=rn){ye.fromWorkingColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Va);let n=Fl(Xi.h,Va.h,e),s=Fl(Xi.s,Va.s,e),r=Fl(Xi.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ft;Ft.NAMES=Ed;var I0=0,Ni=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=gr(),this.name="",this.blending=Qs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=Jr,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==Jr&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zn=class extends Ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new N,Ha=new _t,Pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ju&&(t.usage=this.usage),t}};var Mo=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bo=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},L0=0,Xn=new Kt,ec=new je,Xs=new N,Dn=new xi,Br=new xi,sn=new N,xe=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?bo:Mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Dn.min,Br.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,Br.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(Br.min),Dn.expandByPoint(Br.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),sn.add(Xs)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new N,l[D]=new N;let c=new N,h=new N,u=new N,d=new _t,f=new _t,m=new _t,g=new N,x=new N;function p(D,S,w){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[D].add(g),o[S].add(g),o[w].add(g),l[D].add(x),l[S].add(x),l[w].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,S=M.length;D<S;++D){let w=M[D],C=w.start,y=w.count;for(let L=C,R=C+y;L<R;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new N,_=new N,A=new N,E=new N;function P(D){A.fromBufferAttribute(s,D),E.copy(A);let S=o[D];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(E,S);let C=_.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,C)}for(let D=0,S=M.length;D<S;++D){let w=M[D],C=w.start,y=w.count;for(let L=C,R=C+y;L<R;L+=3)P(t.getX(L+0)),P(t.getX(L+1)),P(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gf=new Kt,ds=new lr,Ga=new Nn,xf=new N,Wa=new N,qa=new N,Xa=new N,nc=new N,Ya=new N,vf=new N,Za=new N,de=class extends je{constructor(t=new xe,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(nc.fromBufferAttribute(u,t),a?Ya.addScaledVector(nc,h):Ya.addScaledVector(nc.sub(e),h))}e.add(Ya)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ga.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ga,xf)===null||ds.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),ds.copy(t.ray).applyMatrix4(gf),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],M=Math.max(x.start,f.start),b=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let _=M,A=b;_<A;_+=3){let E=o.getX(_),P=o.getX(_+1),D=o.getX(_+2);s=$a(this,p,t,n,c,h,u,E,P,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let M=o.getX(x),b=o.getX(x+1),_=o.getX(x+2);s=$a(this,a,t,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],M=Math.max(x.start,f.start),b=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let _=M,A=b;_<A;_+=3){let E=_,P=_+1,D=_+2;s=$a(this,p,t,n,c,h,u,E,P,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let M=x,b=x+1,_=x+2;s=$a(this,a,t,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function D0(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Zi,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Za);return c<e.near||c>e.far?null:{distance:c,point:Za.clone(),object:i}}function $a(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Wa),i.getVertexPosition(l,qa),i.getVertexPosition(c,Xa);let h=D0(i,t,e,n,Wa,qa,Xa,vf);if(h){let u=new N;ys.getBarycoord(vf,Wa,qa,Xa,u),s&&(h.uv=ys.getInterpolatedAttribute(s,o,l,c,u,new _t)),r&&(h.uv1=ys.getInterpolatedAttribute(r,o,l,c,u,new _t)),a&&(h.normal=ys.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};ys.getNormal(Wa,qa,Xa,d.normal),h.face=d,h.barycoord=u}return h}var Ye=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function m(g,x,p,M,b,_,A,E,P,D,S){let w=_/P,C=A/D,y=_/2,L=A/2,R=E/2,z=P+1,F=D+1,W=0,k=0,q=new N;for(let et=0;et<F;et++){let nt=et*C-L;for(let ot=0;ot<z;ot++){let ht=ot*w-y;q[g]=ht*M,q[x]=nt*b,q[p]=R,c.push(q.x,q.y,q.z),q[g]=0,q[x]=0,q[p]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(ot/P),u.push(1-et/D),W+=1}}for(let et=0;et<D;et++)for(let nt=0;nt<P;nt++){let ot=d+nt+z*et,ht=d+nt+z*(et+1),V=d+(nt+1)+z*(et+1),Q=d+(nt+1)+z*et;l.push(ot,ht,Q),l.push(ht,V,Q),k+=6}o.addGroup(f,k,S),f+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function U0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var xr={clone:cr,merge:vn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},So=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new N,yf=new _t,_f=new _t,fn=class extends So{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,yf,_f),e.subVectors(_f,yf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ys=-90,Zs=1,sh=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let a=new fn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let o=new fn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let l=new fn(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new fn(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wo=class extends yn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ir,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rh=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:mi});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Yn),new sh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=new N,F0=new N,k0=new ue,Ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(F0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Nn,Ja=new N,ta=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],g=s[10],x=s[11],p=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,x-f,_-p).normalize(),n[1].setComponents(l+r,d+c,x+f,_+p).normalize(),n[2].setComponents(l+a,d+h,x+m,_+M).normalize(),n[3].setComponents(l-a,d-h,x-m,_-M).normalize(),n[4].setComponents(l-o,d-u,x-g,_-b).normalize(),e===Ii)n[5].setComponents(l+o,d+u,x+g,_+b).normalize();else if(e===go)n[5].setComponents(o,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function B0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ji=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let M=p*d-a;for(let b=0;b<c;b++){let _=b*u-r;m.push(_,-M,0),g.push(0,0,1),x.push(b/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,_=M+c*(p+1),A=M+1+c*(p+1),E=M+1+c*p;f.push(b,_,E),f.push(_,A,E)}this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,Bm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:O0,alphahash_pars_fragment:V0,alphamap_fragment:H0,alphamap_pars_fragment:G0,alphatest_fragment:W0,alphatest_pars_fragment:q0,aomap_fragment:X0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:$0,begin_vertex:J0,beginnormal_vertex:K0,bsdfs:Q0,iridescence_fragment:j0,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:cm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:_m,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:bm,fog_vertex:Sm,fog_pars_vertex:wm,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Cm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Dm,lights_toon_pars_fragment:Um,lights_phong_fragment:Nm,lights_phong_pars_fragment:zm,lights_physical_fragment:Fm,lights_physical_pars_fragment:km,lights_fragment_begin:Bm,lights_fragment_maps:Om,lights_fragment_end:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:qm,map_fragment:Xm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:$m,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:Qm,morphcolor_vertex:jm,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:bg,shadowmap_vertex:Sg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Eg,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Ng,uv_pars_vertex:zg,uv_vertex:Fg,worldpos_vertex:kg,background_vert:Bg,background_frag:Og,backgroundCube_vert:Vg,backgroundCube_frag:Hg,cube_vert:Gg,cube_frag:Wg,depth_vert:qg,depth_frag:Xg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:$g,equirect_frag:Jg,linedashed_vert:Kg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},Pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},fi={basic:{uniforms:vn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:vn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:vn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:vn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:vn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:vn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:vn([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:vn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:vn([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:vn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:vn([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:vn([Pt.common,Pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:vn([Pt.lights,Pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};fi.physical={uniforms:vn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ka={r:0,b:0,g:0},ms=new xn,yx=new Kt;function _x(i,t,e,n,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function g(M){let b=!1,_=m(M);_===null?p(o,l):_&&_.isColor&&(p(_,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,b){let _=m(b);_&&(_.isCubeTexture||_.mapping===Yo)?(h===void 0&&(h=new de(new Ye(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:cr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(b.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(ms)),h.material.toneMapped=ye.getTransfer(_.colorSpace)!==Ie,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new de(new Ji(2,2),new ke({name:"BackgroundMaterial",uniforms:cr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(Ka,Cd(i)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:g,addToRenderList:x}}function Mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,C,y,L,R){let z=!1,F=u(L,y,C);r!==F&&(r=F,c(r.object)),z=f(w,L,y,R),z&&m(w,L,y,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(w,C,y,L),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,C,y){let L=y.wireframe===!0,R=n[w.id];R===void 0&&(R={},n[w.id]=R);let z=R[C.id];z===void 0&&(z={},R[C.id]=z);let F=z[L];return F===void 0&&(F=d(l()),z[L]=F),F}function d(w){let C=[],y=[],L=[];for(let R=0;R<e;R++)C[R]=0,y[R]=0,L[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:y,attributeDivisors:L,object:w,attributes:{},index:null}}function f(w,C,y,L){let R=r.attributes,z=C.attributes,F=0,W=y.getAttributes();for(let k in W)if(W[k].location>=0){let et=R[k],nt=z[k];if(nt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),et===void 0||et.attribute!==nt||nt&&et.data!==nt.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function m(w,C,y,L){let R={},z=C.attributes,F=0,W=y.getAttributes();for(let k in W)if(W[k].location>=0){let et=z[k];et===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));let nt={};nt.attribute=et,et&&et.data&&(nt.data=et.data),R[k]=nt,F++}r.attributes=R,r.attributesNum=F,r.index=L}function g(){let w=r.newAttributes;for(let C=0,y=w.length;C<y;C++)w[C]=0}function x(w){p(w,0)}function p(w,C){let y=r.newAttributes,L=r.enabledAttributes,R=r.attributeDivisors;y[w]=1,L[w]===0&&(i.enableVertexAttribArray(w),L[w]=1),R[w]!==C&&(i.vertexAttribDivisor(w,C),R[w]=C)}function M(){let w=r.newAttributes,C=r.enabledAttributes;for(let y=0,L=C.length;y<L;y++)C[y]!==w[y]&&(i.disableVertexAttribArray(y),C[y]=0)}function b(w,C,y,L,R,z,F){F===!0?i.vertexAttribIPointer(w,C,y,R,z):i.vertexAttribPointer(w,C,y,L,R,z)}function _(w,C,y,L){g();let R=L.attributes,z=y.getAttributes(),F=C.defaultAttributeValues;for(let W in z){let k=z[W];if(k.location>=0){let q=R[W];if(q===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let et=q.normalized,nt=q.itemSize,ot=t.get(q);if(ot===void 0)continue;let ht=ot.buffer,V=ot.type,Q=ot.bytesPerElement,ft=V===i.INT||V===i.UNSIGNED_INT||q.gpuType===qh;if(q.isInterleavedBufferAttribute){let it=q.data,pt=it.stride,ut=q.offset;if(it.isInstancedInterleavedBuffer){for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt,it.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let lt=0;lt<k.locationSize;lt++)x(k.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let lt=0;lt<k.locationSize;lt++)b(k.location+lt,nt/k.locationSize,V,et,pt*Q,(ut+nt/k.locationSize*lt)*Q,ft)}else{if(q.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)p(k.location+it,q.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<k.locationSize;it++)x(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let it=0;it<k.locationSize;it++)b(k.location+it,nt/k.locationSize,V,et,nt*Q,nt/k.locationSize*it*Q,ft)}}else if(F!==void 0){let et=F[W];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(k.location,et);break;case 3:i.vertexAttrib3fv(k.location,et);break;case 4:i.vertexAttrib4fv(k.location,et);break;default:i.vertexAttrib1fv(k.location,et)}}}}M()}function A(){D();for(let w in n){let C=n[w];for(let y in C){let L=C[y];for(let R in L)h(L[R].object),delete L[R];delete C[y]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let y in C){let L=C[y];for(let R in L)h(L[R].object),delete L[R];delete C[y]}delete n[w.id]}function P(w){for(let C in n){let y=n[C];if(y[w.id]===void 0)continue;let L=y[w.id];for(let R in L)h(L[R].object),delete L[R];delete y[w.id]}}function D(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:x,disableUnusedAttributes:M}}function bx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==An&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let D=P===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Di&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==si&&!D)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function wx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ri,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,b=M*4,_=p.clippingState||null;l.value=_,_=h(m,d,b,f);for(let A=0;A!==b;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=f+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,_=f;b!==g;++b,_+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Tx(i){let t=new WeakMap;function e(a,o){return o===Tc?a.mapping=ir:o===Ac&&(a.mapping=sr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Tc||o===Ac)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ki=class extends So{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,Mf=[.125,.215,.35,.446,.526,.582],_s=20,sc=new Ki,bf=new Ft,rc=null,ac=0,oc=0,lc=!1,xs=(1+Math.sqrt(5))/2,$s=1/xs,Sf=[new N(-xs,$s,0),new N(xs,$s,0),new N(-$s,0,xs),new N($s,0,xs),new N(0,xs,-$s),new N(0,xs,$s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=lc,t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:_n,format:An,colorSpace:ji,depthBuffer:!1},s=wf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(r)),this._blurMaterial=Ex(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s){let o=new fn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bf),h.toneMapping=gi,h.autoClear=!1;let f=new Zn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new de(new Ye,f),g=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,g=!0):(f.color.copy(bf),g=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;Qa(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Qa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sf[(s-r-1)%Sf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_s-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):_s;x>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${_s}`);let p=[],M=0;for(let P=0;P<_s;++P){let D=P/g,S=Math.exp(-D*D/2);p.push(S),P===0?M+=S:P<x&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let _=this._sizeLods[s],A=3*_*(s>b-Ks?s-b+Ks:0),E=4*(this._cubeSize-_);Qa(e,A,E,3*_,2*_),l.setRenderTarget(e),l.render(u,sc)}};function Ax(i){let t=[],e=[],n=[],s=i,r=i-Ks+1+Mf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ks?l=Mf[a-i+Ks-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,M=new Float32Array(g*m*f),b=new Float32Array(x*m*f),_=new Float32Array(p*m*f);for(let E=0;E<f;E++){let P=E%3*2/3-1,D=E>2?0:-1,S=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];M.set(S,g*m*E),b.set(d,x*m*E);let w=[E,E,E,E,E,E];_.set(w,p*m*E)}let A=new xe;A.setAttribute("position",new Pe(M,g)),A.setAttribute("uv",new Pe(b,x)),A.setAttribute("faceIndex",new Pe(_,p)),t.push(A),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wf(i,t,e){let n=new Xe(i,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ex(i,t,e){let n=new Float32Array(_s),s=new N(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Tf(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Af(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function Cx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Tc||l===Ac,h=l===ir||l===sr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new hr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new hr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let g=d.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let g=f[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let M=f.array;g=f.version;for(let b=0,_=M.length;b<_;b+=3){let A=M[b+0],E=M[b+1],P=M[b+2];d.push(A,E,E,P,P,A)}}else if(m!==void 0){let M=m.array;g=m.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let A=b+0,E=b+1,P=b+2;d.push(A,E,E,P,P,A)}}else return;let x=new(Ad(d)?bo:Mo)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ix(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*g[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let _=o.attributes.position.count*b,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*A*4*u),P=new yo(E,_,A,u);P.type=si,P.needsUpdate=!0;let D=b*4;for(let w=0;w<u;w++){let C=x[w],y=p[w],L=M[w],R=_*A*4*w;for(let z=0;z<C.count;z++){let F=z*D;f===!0&&(s.fromBufferAttribute(C,z),E[R+F+0]=s.x,E[R+F+1]=s.y,E[R+F+2]=s.z,E[R+F+3]=0),m===!0&&(s.fromBufferAttribute(y,z),E[R+F+4]=s.x,E[R+F+5]=s.y,E[R+F+6]=s.z,E[R+F+7]=0),g===!0&&(s.fromBufferAttribute(L,z),E[R+F+8]=s.x,E[R+F+9]=s.y,E[R+F+10]=s.z,E[R+F+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new _t(_,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ux(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ur=class extends yn{constructor(t,e,n,s,r,a,o,l,c,h=js){if(h!==js&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===js&&(n=Ui),n===void 0&&h===or&&(n=ar),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pd=new yn,Ef=new ur(1,1),Id=new yo,Ld=new ih,Dd=new wo,Cf=[],Rf=[],Pf=new Float32Array(16),If=new Float32Array(9),Lf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cf[s];if(r===void 0&&(r=new Float32Array(s),Cf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),en(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;If.set(n),i.uniformMatrix3fv(this.addr,!1,If),en(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),en(e,n)}}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ef.compareFunction=Td,r=Ef):r=Pd,e.setTexture2D(t||r,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dd,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function t1(i){switch(i){case 5126:return Nx;case 35664:return zx;case 35665:return Fx;case 35666:return kx;case 35674:return Bx;case 35675:return Ox;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return Yx;case 36295:return Zx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}function e1(i,t){i.uniform1fv(this.addr,t)}function n1(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function i1(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function s1(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function r1(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a1(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o1(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l1(i,t){i.uniform1iv(this.addr,t)}function c1(i,t){i.uniform2iv(this.addr,t)}function h1(i,t){i.uniform3iv(this.addr,t)}function u1(i,t){i.uniform4iv(this.addr,t)}function f1(i,t){i.uniform1uiv(this.addr,t)}function d1(i,t){i.uniform2uiv(this.addr,t)}function p1(i,t){i.uniform3uiv(this.addr,t)}function m1(i,t){i.uniform4uiv(this.addr,t)}function g1(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pd,r[a])}function x1(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function v1(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Dd,r[a])}function y1(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function _1(i){switch(i){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_1(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Df(i,t){i.seq.push(t),i.map[t.id]=t}function M1(i,t,e){let n=i.name,s=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Df(e,c===void 0?new ah(o,i,t):new oh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lh(o),Df(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);M1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var b1=37297,S1=0;function w1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nf=new ue;function T1(i){ye._getMatrix(Nf,ye.workingColorSpace,i);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+w1(i.getShaderSource(t),a)}else return s}function A1(i,t){let e=T1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E1(i,t){let e;switch(t){case jp:e="Linear";break;case t0:e="Reinhard";break;case e0:e="Cineon";break;case n0:e="ACESFilmic";break;case s0:e="AgX";break;case r0:e="Neutral";break;case i0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new N;function C1(){ye.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function P1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qr(i){return i!==""}function Ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(L1,U1)}var D1=new Map;function U1(i,t){let e=le[t];if(e===void 0){let n=D1.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(i){return i.replace(N1,z1)}function z1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function F1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function k1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sr&&(t="ENVMAP_MODE_REFRACTION"),t}function O1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case Kp:t="ENVMAP_BLENDING_MIX";break;case Qp:t="ENVMAP_BLENDING_ADD";break}return t}function V1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=F1(e),c=k1(e),h=B1(e),u=O1(e),d=V1(e),f=R1(e),m=P1(r),g=s.createProgram(),x,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(x=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?le.tonemapping_pars_fragment:"",e.toneMapping!==gi?E1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,A1("linearToOutputTexel",e.outputColorSpace),C1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=ch(a),a=Ff(a,e),a=kf(a,e),o=ch(o),o=Ff(o,e),o=kf(o,e),a=Bf(a),o=Bf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Qr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+x+a,_=M+p+o,A=Uf(s,s.VERTEX_SHADER,b),E=Uf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,A),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(C){if(i.debug.checkShaderErrors){let y=s.getProgramInfoLog(g).trim(),L=s.getShaderInfoLog(A).trim(),R=s.getShaderInfoLog(E).trim(),z=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,E);else{let W=zf(s,A,"vertex"),k=zf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+y+`
`+W+`
`+k)}else y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",y):(L===""||R==="")&&(F=!1);F&&(C.diagnostics={runnable:z,programLog:y,vertexShader:{log:L,prefix:x},fragmentShader:{log:R,prefix:p}})}s.deleteShader(A),s.deleteShader(E),D=new er(s,g),S=I1(s,g)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,b1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=E,this}var G1=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=G1++,this.code=t,this.usedTimes=0}};function W1(i,t,e,n,s,r,a){let o=new _o,l=new hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,w,C,y,L){let R=y.fog,z=L.geometry,F=S.isMeshStandardMaterial?y.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),k=W&&W.mapping===Yo?W.image.height:null,q=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=et!==void 0?et.length:0,ot=0;z.morphAttributes.position!==void 0&&(ot=1),z.morphAttributes.normal!==void 0&&(ot=2),z.morphAttributes.color!==void 0&&(ot=3);let ht,V,Q,ft;if(q){let _e=fi[q];ht=_e.vertexShader,V=_e.fragmentShader}else ht=S.vertexShader,V=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);let it=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),ut=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,bt=!!S.map,dt=!!S.matcap,Ut=!!W,B=!!S.aoMap,It=!!S.lightMap,Gt=!!S.bumpMap,ee=!!S.normalMap,Lt=!!S.displacementMap,ne=!!S.emissiveMap,Tt=!!S.metalnessMap,U=!!S.roughnessMap,T=S.anisotropy>0,Y=S.clearcoat>0,st=S.dispersion>0,ct=S.iridescence>0,X=S.sheen>0,vt=S.transmission>0,mt=T&&!!S.anisotropyMap,yt=Y&&!!S.clearcoatMap,ie=Y&&!!S.clearcoatNormalMap,gt=Y&&!!S.clearcoatRoughnessMap,Dt=ct&&!!S.iridescenceMap,jt=ct&&!!S.iridescenceThicknessMap,at=X&&!!S.sheenColorMap,xt=X&&!!S.sheenRoughnessMap,qt=!!S.specularMap,kt=!!S.specularColorMap,pe=!!S.specularIntensityMap,O=vt&&!!S.transmissionMap,Et=vt&&!!S.thicknessMap,J=!!S.gradientMap,rt=!!S.alphaMap,At=S.alphaTest>0,Rt=!!S.alphaHash,se=!!S.extensions,ze=gi;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ze=i.toneMapping);let Qe={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:V,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:ut,instancingColor:ut&&L.instanceColor!==null,instancingMorph:ut&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ji,alphaToCoverage:!!S.alphaToCoverage,map:bt,matcap:dt,envMap:Ut,envMapMode:Ut&&W.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:It,bumpMap:Gt,normalMap:ee,displacementMap:d&&Lt,emissiveMap:ne,normalMapObjectSpace:ee&&S.normalMapType===c0,normalMapTangentSpace:ee&&S.normalMapType===wd,metalnessMap:Tt,roughnessMap:U,anisotropy:T,anisotropyMap:mt,clearcoat:Y,clearcoatMap:yt,clearcoatNormalMap:ie,clearcoatRoughnessMap:gt,dispersion:st,iridescence:ct,iridescenceMap:Dt,iridescenceThicknessMap:jt,sheen:X,sheenColorMap:at,sheenRoughnessMap:xt,specularMap:qt,specularColorMap:kt,specularIntensityMap:pe,transmission:vt,transmissionMap:O,thicknessMap:Et,gradientMap:J,opaque:S.transparent===!1&&S.blending===Qs&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:At,alphaHash:Rt,combine:S.combine,mapUv:bt&&g(S.map.channel),aoMapUv:B&&g(S.aoMap.channel),lightMapUv:It&&g(S.lightMap.channel),bumpMapUv:Gt&&g(S.bumpMap.channel),normalMapUv:ee&&g(S.normalMap.channel),displacementMapUv:Lt&&g(S.displacementMap.channel),emissiveMapUv:ne&&g(S.emissiveMap.channel),metalnessMapUv:Tt&&g(S.metalnessMap.channel),roughnessMapUv:U&&g(S.roughnessMap.channel),anisotropyMapUv:mt&&g(S.anisotropyMap.channel),clearcoatMapUv:yt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&g(S.sheenRoughnessMap.channel),specularMapUv:qt&&g(S.specularMap.channel),specularColorMapUv:kt&&g(S.specularColorMap.channel),specularIntensityMapUv:pe&&g(S.specularIntensityMap.channel),transmissionMapUv:O&&g(S.transmissionMap.channel),thicknessMapUv:Et&&g(S.thicknessMap.channel),alphaMapUv:rt&&g(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ee||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(bt||rt),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:bt&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Ie,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&ye.getTransfer(S.emissiveMap.colorSpace)===Ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Re,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&S.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)w.push(C),w.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(w,S),b(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let w=m[S.type],C;if(w){let y=fi[w];C=xr.clone(y.uniforms)}else C=S.uniforms;return C}function A(S,w){let C;for(let y=0,L=h.length;y<L;y++){let R=h[y];if(R.cacheKey===w){C=R,++C.usedTimes;break}}return C===void 0&&(C=new H1(i,w,S,r),h.push(C)),C}function E(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:D}}function q1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function X1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function o(u,d,f,m,g,x){let p=a(u,d,f,m,g,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,g,x){let p=a(u,d,f,m,g,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||X1),n.length>1&&n.sort(d||Vf),s.length>1&&s.sort(d||Vf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hf,i.set(n,[a])):s>=r.length?(a=new Hf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J1=0;function K1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q1(i){let t=new Z1,e=$1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Kt,a=new Kt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,M=0,b=0,_=0,A=0,E=0,P=0;c.sort(K1);for(let S=0,w=c.length;S<w;S++){let C=c[S],y=C.color,L=C.intensity,R=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=y.r*L,u+=y.g*L,d+=y.b*L;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],L);P++}else if(C.isDirectionalLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,k=e.get(C);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=F,f++}else if(C.isSpotLight){let F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(y).multiplyScalar(L),F.distance=R,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[g]=F;let W=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,W.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[g]=W.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=z,_++}g++}else if(C.isRectAreaLight){let F=t.get(C);F.color.copy(y).multiplyScalar(L),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=F,x++}else if(C.isPointLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let W=C.shadow,k=e.get(C);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,b++}n.point[m]=F,m++}else if(C.isHemisphereLight){let F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(L),F.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=F,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==g||D.rectAreaLength!==x||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==A||D.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,D.directionalLength=f,D.pointLength=m,D.spotLength=g,D.rectAreaLength=x,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=A,D.numLightProbes=P,n.version=J1++)}function l(c,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Gf(i){let t=new Q1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function j1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(i),t.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fr=class extends Ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fh=class extends Ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`;function nv(i,t,e){let n=new ta,s=new _t,r=new _t,a=new Se,o=new fr({depthPacking:Zo}),l=new fh,c={},h=e.maxTextureSize,u={[Zi]:gn,[gn]:Zi,[Re]:Re},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xe;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new de(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fd;let p=this.type;this.render=function(E,P,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),y=i.state;y.setBlending(mi),y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let L=p!==Ci&&this.type===Ci,R=p===Ci&&this.type!==Ci;for(let z=0,F=E.length;z<F;z++){let W=E[z],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();if(s.multiply(q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,k.mapSize.y=r.y)),k.map===null||L===!0||R===!0){let nt=this.type!==Ci?{minFilter:Un,magFilter:Un}:{};k.map!==null&&k.map.dispose(),k.map=new Xe(s.x,s.y,nt),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let et=k.getViewportCount();for(let nt=0;nt<et;nt++){let ot=k.getViewport(nt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),y.viewport(a),k.updateMatrices(W,nt),n=k.getFrustum(),_(P,D,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Ci&&M(k,D),k.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,w,C)};function M(E,P){let D=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xe(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,D,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,D,f,g,null)}function b(E,P,D,S){let w=null,C=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)w=C;else if(w=D.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let y=w.uuid,L=P.uuid,R=c[y];R===void 0&&(R={},c[y]=R);let z=R[L];z===void 0&&(z=w.clone(),R[L]=z,P.addEventListener("dispose",A)),w=z}if(w.visible=P.visible,w.wireframe=P.wireframe,S===Ci?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let y=i.properties.get(w);y.light=D}return w}function _(E,P,D,S,w){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Ci)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let L=t.update(E),R=E.material;if(Array.isArray(R)){let z=L.groups;for(let F=0,W=z.length;F<W;F++){let k=z[F],q=R[k.materialIndex];if(q&&q.visible){let et=b(E,q,S,w);E.onBeforeShadow(i,E,P,D,L,et,k),i.renderBufferDirect(D,null,L,et,E,k),E.onAfterShadow(i,E,P,D,L,et,k)}}}else if(R.visible){let z=b(E,R,S,w);E.onBeforeShadow(i,E,P,D,L,z,null),i.renderBufferDirect(D,null,L,z,E,null),E.onAfterShadow(i,E,P,D,L,z,null)}}let y=E.children;for(let L=0,R=y.length;L<R;L++)_(y[L],P,D,S,w)}function A(E){E.target.removeEventListener("dispose",A);for(let D in c){let S=c[D],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var iv={[vc]:yc,[_c]:Sc,[Mc]:wc,[nr]:bc,[yc]:vc,[Sc]:_c,[wc]:Mc,[bc]:nr};function sv(i,t){function e(){let O=!1,Et=new Se,J=null,rt=new Se(0,0,0,0);return{setMask:function(At){J!==At&&!O&&(i.colorMask(At,At,At,At),J=At)},setLocked:function(At){O=At},setClear:function(At,Rt,se,ze,Qe){Qe===!0&&(At*=ze,Rt*=ze,se*=ze),Et.set(At,Rt,se,ze),rt.equals(Et)===!1&&(i.clearColor(At,Rt,se,ze),rt.copy(Et))},reset:function(){O=!1,J=null,rt.set(-1,0,0,0)}}}function n(){let O=!1,Et=!1,J=null,rt=null,At=null;return{setReversed:function(Rt){if(Et!==Rt){let se=t.get("EXT_clip_control");Et?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let ze=At;At=null,this.setClear(ze)}Et=Rt},getReversed:function(){return Et},setTest:function(Rt){Rt?it(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Rt){J!==Rt&&!O&&(i.depthMask(Rt),J=Rt)},setFunc:function(Rt){if(Et&&(Rt=iv[Rt]),rt!==Rt){switch(Rt){case vc:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){At!==Rt&&(Et&&(Rt=1-Rt),i.clearDepth(Rt),At=Rt)},reset:function(){O=!1,J=null,rt=null,At=null,Et=!1}}}function s(){let O=!1,Et=null,J=null,rt=null,At=null,Rt=null,se=null,ze=null,Qe=null;return{setTest:function(_e){O||(_e?it(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(_e){Et!==_e&&!O&&(i.stencilMask(_e),Et=_e)},setFunc:function(_e,Sn,qe){(J!==_e||rt!==Sn||At!==qe)&&(i.stencilFunc(_e,Sn,qe),J=_e,rt=Sn,At=qe)},setOp:function(_e,Sn,qe){(Rt!==_e||se!==Sn||ze!==qe)&&(i.stencilOp(_e,Sn,qe),Rt=_e,se=Sn,ze=qe)},setLocked:function(_e){O=_e},setClear:function(_e){Qe!==_e&&(i.clearStencil(_e),Qe=_e)},reset:function(){O=!1,Et=null,J=null,rt=null,At=null,Rt=null,se=null,ze=null,Qe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,M=null,b=null,_=null,A=null,E=null,P=new Ft(0,0,0),D=0,S=!1,w=null,C=null,y=null,L=null,R=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=W>=2);let q=null,et={},nt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),ht=new Se().fromArray(nt),V=new Se().fromArray(ot);function Q(O,Et,J,rt){let At=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(O,Rt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<J;se++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Et+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Rt}let ft={};ft[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(nr),Gt(!1),ee(qu),it(i.CULL_FACE),B(mi);function it(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function pt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ut(O,Et){return u[O]!==Et?(i.bindFramebuffer(O,Et),u[O]=Et,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function lt(O,Et){let J=f,rt=!1;if(O){J=d.get(Et),J===void 0&&(J=[],d.set(Et,J));let At=O.textures;if(J.length!==At.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,se=At.length;Rt<se;Rt++)J[Rt]=i.COLOR_ATTACHMENT0+Rt;J.length=At.length,rt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,rt=!0);rt&&i.drawBuffers(J)}function bt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let dt={[vs]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[Fp]:i.FUNC_REVERSE_SUBTRACT};dt[kp]=i.MIN,dt[Bp]=i.MAX;let Ut={[Gh]:i.ZERO,[Wh]:i.ONE,[Op]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[Xp]:i.SRC_ALPHA_SATURATE,[Wp]:i.DST_COLOR,[Hp]:i.DST_ALPHA,[Vp]:i.ONE_MINUS_SRC_COLOR,[Jr]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[Yp]:i.CONSTANT_COLOR,[Zp]:i.ONE_MINUS_CONSTANT_COLOR,[$p]:i.CONSTANT_ALPHA,[Jp]:i.ONE_MINUS_CONSTANT_ALPHA};function B(O,Et,J,rt,At,Rt,se,ze,Qe,_e){if(O===mi){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),O!==Hh){if(O!==x||_e!==S){if((p!==vs||_!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,_=vs),_e)switch(O){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,b=null,A=null,E=null,P.set(0,0,0),D=0,x=O,S=_e}return}At=At||Et,Rt=Rt||J,se=se||rt,(Et!==p||At!==_)&&(i.blendEquationSeparate(dt[Et],dt[At]),p=Et,_=At),(J!==M||rt!==b||Rt!==A||se!==E)&&(i.blendFuncSeparate(Ut[J],Ut[rt],Ut[Rt],Ut[se]),M=J,b=rt,A=Rt,E=se),(ze.equals(P)===!1||Qe!==D)&&(i.blendColor(ze.r,ze.g,ze.b,Qe),P.copy(ze),D=Qe),x=O,S=!1}function It(O,Et){O.side===Re?pt(i.CULL_FACE):it(i.CULL_FACE);let J=O.side===gn;Et&&(J=!J),Gt(J),O.blending===Qs&&O.transparent===!1?B(mi):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let rt=O.stencilWrite;o.setTest(rt),rt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function ee(O){O!==Up?(it(i.CULL_FACE),O!==C&&(O===qu?i.cullFace(i.BACK):O===Np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),C=O}function Lt(O){O!==y&&(F&&i.lineWidth(O),y=O)}function ne(O,Et,J){O?(it(i.POLYGON_OFFSET_FILL),(L!==Et||R!==J)&&(i.polygonOffset(Et,J),L=Et,R=J)):pt(i.POLYGON_OFFSET_FILL)}function Tt(O){O?it(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function U(O){O===void 0&&(O=i.TEXTURE0+z-1),q!==O&&(i.activeTexture(O),q=O)}function T(O,Et,J){J===void 0&&(q===null?J=i.TEXTURE0+z-1:J=q);let rt=et[J];rt===void 0&&(rt={type:void 0,texture:void 0},et[J]=rt),(rt.type!==O||rt.texture!==Et)&&(q!==J&&(i.activeTexture(J),q=J),i.bindTexture(O,Et||ft[O]),rt.type=O,rt.texture=Et)}function Y(){let O=et[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(O){ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function xt(O){V.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function qt(O,Et){let J=c.get(Et);J===void 0&&(J=new WeakMap,c.set(Et,J));let rt=J.get(O);rt===void 0&&(rt=i.getUniformBlockIndex(Et,O.name),J.set(O,rt))}function kt(O,Et){let rt=c.get(Et).get(O);l.get(Et)!==rt&&(i.uniformBlockBinding(Et,rt,O.__bindingPointIndex),l.set(Et,rt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,et={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,M=null,b=null,_=null,A=null,E=null,P=new Ft(0,0,0),D=0,S=!1,w=null,C=null,y=null,L=null,R=null,ht.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:pt,bindFramebuffer:ut,drawBuffers:lt,useProgram:bt,setBlending:B,setMaterial:It,setFlipSided:Gt,setCullFace:ee,setLineWidth:Lt,setPolygonOffset:ne,setScissorTest:Tt,activeTexture:U,bindTexture:T,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:ct,texImage2D:Dt,texImage3D:jt,updateUBOMapping:qt,uniformBlockBinding:kt,texStorage2D:ie,texStorage3D:gt,texSubImage2D:X,texSubImage3D:vt,compressedTexSubImage2D:mt,compressedTexSubImage3D:yt,scissor:at,viewport:xt,reset:pe}}function Wf(i,t,e,n){let s=rv(n);switch(e){case vd:return i*t;case _d:return i*t;case Md:return i*t*2;case Zh:return i*t/s.components*s.byteLength;case $h:return i*t/s.components*s.byteLength;case bd:return i*t*2/s.components*s.byteLength;case Jh:return i*t*2/s.components*s.byteLength;case yd:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Kh:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Pc:return Math.max(i,8)*Math.max(t,8)/2;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case $c:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sd:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rv(i){switch(i){case Di:case md:return{byteLength:1,components:1};case Kr:case gd:case _n:return{byteLength:2,components:1};case Xh:case Yh:return{byteLength:2,components:4};case Ui:case qh:case si:return{byteLength:4,components:1};case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function av(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,T){return f?new OffscreenCanvas(U,T):jr("canvas")}function g(U,T,Y){let st=1,ct=Tt(U);if((ct.width>Y||ct.height>Y)&&(st=Y/Math.max(ct.width,ct.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let X=Math.floor(st*ct.width),vt=Math.floor(st*ct.height);u===void 0&&(u=m(X,vt));let mt=T?m(X,vt):u;return mt.width=X,mt.height=vt,mt.getContext("2d").drawImage(U,0,0,X,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+X+"x"+vt+")."),mt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,T,Y,st,ct=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let X=T;if(T===i.RED&&(Y===i.FLOAT&&(X=i.R32F),Y===i.HALF_FLOAT&&(X=i.R16F),Y===i.UNSIGNED_BYTE&&(X=i.R8)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.R8UI),Y===i.UNSIGNED_SHORT&&(X=i.R16UI),Y===i.UNSIGNED_INT&&(X=i.R32UI),Y===i.BYTE&&(X=i.R8I),Y===i.SHORT&&(X=i.R16I),Y===i.INT&&(X=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(X=i.RG32F),Y===i.HALF_FLOAT&&(X=i.RG16F),Y===i.UNSIGNED_BYTE&&(X=i.RG8)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RG8UI),Y===i.UNSIGNED_SHORT&&(X=i.RG16UI),Y===i.UNSIGNED_INT&&(X=i.RG32UI),Y===i.BYTE&&(X=i.RG8I),Y===i.SHORT&&(X=i.RG16I),Y===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(X=i.RGB16UI),Y===i.UNSIGNED_INT&&(X=i.RGB32UI),Y===i.BYTE&&(X=i.RGB8I),Y===i.SHORT&&(X=i.RGB16I),Y===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),Y===i.UNSIGNED_INT&&(X=i.RGBA32UI),Y===i.BYTE&&(X=i.RGBA8I),Y===i.SHORT&&(X=i.RGBA16I),Y===i.INT&&(X=i.RGBA32I)),T===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),T===i.RGBA){let vt=ct?$o:ye.getTransfer(st);Y===i.FLOAT&&(X=i.RGBA32F),Y===i.HALF_FLOAT&&(X=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(X=vt===Ie?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(U,T){let Y;return U?T===null||T===Ui||T===ar?Y=i.DEPTH24_STENCIL8:T===si?Y=i.DEPTH32F_STENCIL8:T===Kr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ui||T===ar?Y=i.DEPTH_COMPONENT24:T===si?Y=i.DEPTH_COMPONENT32F:T===Kr&&(Y=i.DEPTH_COMPONENT16),Y}function A(U,T){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Un&&U.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function E(U){let T=U.target;T.removeEventListener("dispose",E),D(T),T.isVideoTexture&&h.delete(T)}function P(U){let T=U.target;T.removeEventListener("dispose",P),w(T)}function D(U){let T=n.get(U);if(T.__webglInit===void 0)return;let Y=U.source,st=d.get(Y);if(st){let ct=st[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(U),Object.keys(st).length===0&&d.delete(Y)}n.remove(U)}function S(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let Y=U.source,st=d.get(Y);delete st[T.__cacheKey],a.memory.textures--}function w(U){let T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let ct=0;ct<T.__webglFramebuffer[st].length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[st][ct]);else i.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)i.deleteFramebuffer(T.__webglFramebuffer[st]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=U.textures;for(let st=0,ct=Y.length;st<ct;st++){let X=n.get(Y[st]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(Y[st])}n.remove(U)}let C=0;function y(){C=0}function L(){let U=C;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),C+=1,U}function R(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function z(U,T){let Y=n.get(U);if(U.isVideoTexture&&Lt(U),U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){let st=U.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,U,T);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function F(U,T){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){V(Y,U,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function W(U,T){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){V(Y,U,T);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function k(U,T){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){Q(Y,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let q={[rr]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},et={[Un]:i.NEAREST,[o0]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},nt={[h0]:i.NEVER,[g0]:i.ALWAYS,[u0]:i.LESS,[Td]:i.LEQUAL,[f0]:i.EQUAL,[m0]:i.GEQUAL,[d0]:i.GREATER,[p0]:i.NOTEQUAL};function ot(U,T){if(T.type===si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===Ul||T.magFilter===Da||T.magFilter===pi||T.minFilter===Yn||T.minFilter===Ul||T.minFilter===Da||T.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,q[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,et[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Da&&T.minFilter!==pi||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ht(U,T){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",E));let st=T.source,ct=d.get(st);ct===void 0&&(ct={},d.set(st,ct));let X=R(T);if(X!==U.__cacheKey){ct[X]===void 0&&(ct[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[X].usedTimes++;let vt=ct[U.__cacheKey];vt!==void 0&&(ct[U.__cacheKey].usedTimes--,vt.usedTimes===0&&S(T)),U.__cacheKey=X,U.__webglTexture=ct[X].texture}return Y}function V(U,T,Y){let st=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=i.TEXTURE_3D);let ct=ht(U,T),X=T.source;e.bindTexture(st,U.__webglTexture,i.TEXTURE0+Y);let vt=n.get(X);if(X.version!==vt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let mt=ye.getPrimaries(ye.workingColorSpace),yt=T.colorSpace===di?null:ye.getPrimaries(T.colorSpace),ie=T.colorSpace===di||mt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let gt=g(T.image,!1,s.maxTextureSize);gt=ne(T,gt);let Dt=r.convert(T.format,T.colorSpace),jt=r.convert(T.type),at=b(T.internalFormat,Dt,jt,T.colorSpace,T.isVideoTexture);ot(st,T);let xt,qt=T.mipmaps,kt=T.isVideoTexture!==!0,pe=vt.__version===void 0||ct===!0,O=X.dataReady,Et=A(T,gt);if(T.isDepthTexture)at=_(T.format===or,T.type),pe&&(kt?e.texStorage2D(i.TEXTURE_2D,1,at,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,at,gt.width,gt.height,0,Dt,jt,null));else if(T.isDataTexture)if(qt.length>0){kt&&pe&&e.texStorage2D(i.TEXTURE_2D,Et,at,qt[0].width,qt[0].height);for(let J=0,rt=qt.length;J<rt;J++)xt=qt[J],kt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,xt.width,xt.height,Dt,jt,xt.data):e.texImage2D(i.TEXTURE_2D,J,at,xt.width,xt.height,0,Dt,jt,xt.data);T.generateMipmaps=!1}else kt?(pe&&e.texStorage2D(i.TEXTURE_2D,Et,at,gt.width,gt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Dt,jt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,at,gt.width,gt.height,0,Dt,jt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,at,qt[0].width,qt[0].height,gt.depth);for(let J=0,rt=qt.length;J<rt;J++)if(xt=qt[J],T.format!==An)if(Dt!==null)if(kt){if(O)if(T.layerUpdates.size>0){let At=Wf(xt.width,xt.height,T.format,T.type);for(let Rt of T.layerUpdates){let se=xt.data.subarray(Rt*At/xt.data.BYTES_PER_ELEMENT,(Rt+1)*At/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Rt,xt.width,xt.height,1,Dt,se)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,xt.width,xt.height,gt.depth,Dt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,at,xt.width,xt.height,gt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,xt.width,xt.height,gt.depth,Dt,jt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,at,xt.width,xt.height,gt.depth,0,Dt,jt,xt.data)}else{kt&&pe&&e.texStorage2D(i.TEXTURE_2D,Et,at,qt[0].width,qt[0].height);for(let J=0,rt=qt.length;J<rt;J++)xt=qt[J],T.format!==An?Dt!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,xt.width,xt.height,Dt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,at,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,xt.width,xt.height,Dt,jt,xt.data):e.texImage2D(i.TEXTURE_2D,J,at,xt.width,xt.height,0,Dt,jt,xt.data)}else if(T.isDataArrayTexture)if(kt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,at,gt.width,gt.height,gt.depth),O)if(T.layerUpdates.size>0){let J=Wf(gt.width,gt.height,T.format,T.type);for(let rt of T.layerUpdates){let At=gt.data.subarray(rt*J/gt.data.BYTES_PER_ELEMENT,(rt+1)*J/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,gt.width,gt.height,1,Dt,jt,At)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,jt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,gt.width,gt.height,gt.depth,0,Dt,jt,gt.data);else if(T.isData3DTexture)kt?(pe&&e.texStorage3D(i.TEXTURE_3D,Et,at,gt.width,gt.height,gt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,jt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,at,gt.width,gt.height,gt.depth,0,Dt,jt,gt.data);else if(T.isFramebufferTexture){if(pe)if(kt)e.texStorage2D(i.TEXTURE_2D,Et,at,gt.width,gt.height);else{let J=gt.width,rt=gt.height;for(let At=0;At<Et;At++)e.texImage2D(i.TEXTURE_2D,At,at,J,rt,0,Dt,jt,null),J>>=1,rt>>=1}}else if(qt.length>0){if(kt&&pe){let J=Tt(qt[0]);e.texStorage2D(i.TEXTURE_2D,Et,at,J.width,J.height)}for(let J=0,rt=qt.length;J<rt;J++)xt=qt[J],kt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Dt,jt,xt):e.texImage2D(i.TEXTURE_2D,J,at,Dt,jt,xt);T.generateMipmaps=!1}else if(kt){if(pe){let J=Tt(gt);e.texStorage2D(i.TEXTURE_2D,Et,at,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,jt,gt)}else e.texImage2D(i.TEXTURE_2D,0,at,Dt,jt,gt);x(T)&&p(st),vt.__version=X.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Q(U,T,Y){if(T.image.length!==6)return;let st=ht(U,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Y);let X=n.get(ct);if(ct.version!==X.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);let vt=ye.getPrimaries(ye.workingColorSpace),mt=T.colorSpace===di?null:ye.getPrimaries(T.colorSpace),yt=T.colorSpace===di||vt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ie=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,Dt=[];for(let rt=0;rt<6;rt++)!ie&&!gt?Dt[rt]=g(T.image[rt],!0,s.maxCubemapSize):Dt[rt]=gt?T.image[rt].image:T.image[rt],Dt[rt]=ne(T,Dt[rt]);let jt=Dt[0],at=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),qt=b(T.internalFormat,at,xt,T.colorSpace),kt=T.isVideoTexture!==!0,pe=X.__version===void 0||st===!0,O=ct.dataReady,Et=A(T,jt);ot(i.TEXTURE_CUBE_MAP,T);let J;if(ie){kt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,qt,jt.width,jt.height);for(let rt=0;rt<6;rt++){J=Dt[rt].mipmaps;for(let At=0;At<J.length;At++){let Rt=J[At];T.format!==An?at!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,Rt.width,Rt.height,at,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,qt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,0,0,Rt.width,Rt.height,at,xt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At,qt,Rt.width,Rt.height,0,at,xt,Rt.data)}}}else{if(J=T.mipmaps,kt&&pe){J.length>0&&Et++;let rt=Tt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(gt){kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Dt[rt].width,Dt[rt].height,at,xt,Dt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,Dt[rt].width,Dt[rt].height,0,at,xt,Dt[rt].data);for(let At=0;At<J.length;At++){let se=J[At].image[rt].image;kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,se.width,se.height,at,xt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,qt,se.width,se.height,0,at,xt,se.data)}}else{kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,at,xt,Dt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,at,xt,Dt[rt]);for(let At=0;At<J.length;At++){let Rt=J[At];kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,0,0,at,xt,Rt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,At+1,qt,at,xt,Rt.image[rt])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),X.__version=ct.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ft(U,T,Y,st,ct,X){let vt=r.convert(Y.format,Y.colorSpace),mt=r.convert(Y.type),yt=b(Y.internalFormat,vt,mt,Y.colorSpace),ie=n.get(T),gt=n.get(Y);if(gt.__renderTarget=T,!ie.__hasExternalTextures){let Dt=Math.max(1,T.width>>X),jt=Math.max(1,T.height>>X);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,X,yt,Dt,jt,T.depth,0,vt,mt,null):e.texImage2D(ct,X,yt,Dt,jt,0,vt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ct,gt.__webglTexture,0,Gt(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ct,gt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(U,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let st=T.depthTexture,ct=st&&st.isDepthTexture?st.type:null,X=_(T.stencilBuffer,ct),vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Gt(T);ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,X,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,X,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,X,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,U)}else{let st=T.textures;for(let ct=0;ct<st.length;ct++){let X=st[ct],vt=r.convert(X.format,X.colorSpace),mt=r.convert(X.type),yt=b(X.internalFormat,vt,mt,X.colorSpace),ie=Gt(T);Y&&ee(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,yt,T.width,T.height):ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(T.depthTexture);st.__renderTarget=T,(!st.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);let ct=st.__webglTexture,X=Gt(T);if(T.depthTexture.format===js)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(T.depthTexture.format===or)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ut(U){let T=n.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let st=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",ct)};st.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=st}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");pt(T.__webglFramebuffer,U)}else if(Y){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=i.createRenderbuffer(),it(T.__webglDepthbuffer[st],U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),it(T.__webglDepthbuffer,U,!1);else{let st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(U,T,Y){let st=n.get(U);T!==void 0&&ft(st.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ut(U)}function bt(U){let T=U.texture,Y=n.get(U),st=n.get(T);U.addEventListener("dispose",P);let ct=U.textures,X=U.isWebGLCubeRenderTarget===!0,vt=ct.length>1;if(vt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=T.version,a.memory.textures++),X){Y.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[mt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)Y.__webglFramebuffer[mt][yt]=i.createFramebuffer()}else Y.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)Y.__webglFramebuffer[mt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(vt)for(let mt=0,yt=ct.length;mt<yt;mt++){let ie=n.get(ct[mt]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&ee(U)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let mt=0;mt<ct.length;mt++){let yt=ct[mt];Y.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[mt]);let ie=r.convert(yt.format,yt.colorSpace),gt=r.convert(yt.type),Dt=b(yt.internalFormat,ie,gt,yt.colorSpace,U.isXRRenderTarget===!0),jt=Gt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Dt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)ft(Y.__webglFramebuffer[mt][yt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else ft(Y.__webglFramebuffer[mt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);x(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let mt=0,yt=ct.length;mt<yt;mt++){let ie=ct[mt],gt=n.get(ie);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),ot(i.TEXTURE_2D,ie),ft(Y.__webglFramebuffer,U,ie,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),x(ie)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(mt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),ot(mt,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)ft(Y.__webglFramebuffer[yt],U,T,i.COLOR_ATTACHMENT0,mt,yt);else ft(Y.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,mt,0);x(T)&&p(mt),e.unbindTexture()}U.depthBuffer&&ut(U)}function dt(U){let T=U.textures;for(let Y=0,st=T.length;Y<st;Y++){let ct=T[Y];if(x(ct)){let X=M(U),vt=n.get(ct).__webglTexture;e.bindTexture(X,vt),p(X),e.unbindTexture()}}}let Ut=[],B=[];function It(U){if(U.samples>0){if(ee(U)===!1){let T=U.textures,Y=U.width,st=U.height,ct=i.COLOR_BUFFER_BIT,X=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(U),mt=T.length>1;if(mt)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let ie=n.get(T[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,Y,st,0,0,Y,st,ct,i.NEAREST),l===!0&&(Ut.length=0,B.length=0,Ut.push(i.COLOR_ATTACHMENT0+yt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ut.push(X),B.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);let ie=n.get(T[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Gt(U){return Math.min(s.maxSamples,U.samples)}function ee(U){let T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Lt(U){let T=a.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function ne(U,T){let Y=U.colorSpace,st=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==ji&&Y!==di&&(ye.getTransfer(Y)===Ie?(st!==An||ct!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Tt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=y,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=lt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ee}function ov(i,t){function e(n,s=di){let r,a=ye.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===md)return i.BYTE;if(n===gd)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===qh)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===yd)return i.RGB;if(n===An)return i.RGBA;if(n===_d)return i.LUMINANCE;if(n===Md)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Zh)return i.RED;if(n===$h)return i.RED_INTEGER;if(n===bd)return i.RG;if(n===Jh)return i.RG_INTEGER;if(n===Kh)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===zc||n===Fc||n===kc||n===Bc||n===Oc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===$c||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sd||n===Kc||n===Qc||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dh=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,g=new ph,x=e.getContextAttributes(),p=null,M=null,b=[],_=[],A=new _t,E=null,P=new fn;P.viewport=new Se;let D=new fn;D.viewport=new Se;let S=[P,D],w=new dh,C=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=b[V];return Q===void 0&&(Q=new Xr,b[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=b[V];return Q===void 0&&(Q=new Xr,b[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=b[V];return Q===void 0&&(Q=new Xr,b[V]=Q),Q.getHandSpace()};function L(V){let Q=_.indexOf(V.inputSource);if(Q===-1)return;let ft=b[Q];ft!==void 0&&(ft.update(V.inputSource,V.frame,c||a),ft.dispatchEvent({type:V.type,data:V.inputSource}))}function R(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",z);for(let V=0;V<b.length;V++){let Q=_[V];Q!==null&&(_[V]=null,b[V].disconnect(Q))}C=null,y=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",R),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xe(f.framebufferWidth,f.framebufferHeight,{format:An,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Q=null,ft=null,it=null;x.depth&&(it=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=x.stencil?or:js,ft=x.stencil?ar:Ui);let pt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Xe(d.textureWidth,d.textureHeight,{format:An,type:Di,depthTexture:new ur(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(V){for(let Q=0;Q<V.removed.length;Q++){let ft=V.removed[Q],it=_.indexOf(ft);it>=0&&(_[it]=null,b[it].disconnect(ft))}for(let Q=0;Q<V.added.length;Q++){let ft=V.added[Q],it=_.indexOf(ft);if(it===-1){for(let ut=0;ut<b.length;ut++)if(ut>=_.length){_.push(ft),it=ut;break}else if(_[ut]===null){_[ut]=ft,it=ut;break}if(it===-1)break}let pt=b[it];pt&&pt.connect(ft)}}let F=new N,W=new N;function k(V,Q,ft){F.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(ft.matrixWorld);let it=F.distanceTo(W),pt=Q.projectionMatrix.elements,ut=ft.projectionMatrix.elements,lt=pt[14]/(pt[10]-1),bt=pt[14]/(pt[10]+1),dt=(pt[9]+1)/pt[5],Ut=(pt[9]-1)/pt[5],B=(pt[8]-1)/pt[0],It=(ut[8]+1)/ut[0],Gt=lt*B,ee=lt*It,Lt=it/(-B+It),ne=Lt*-B;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ne),V.translateZ(Lt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),pt[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Tt=lt+Lt,U=bt+Lt,T=Gt-ne,Y=ee+(it-ne),st=dt*bt/U*Tt,ct=Ut*bt/U*Tt;V.projectionMatrix.makePerspective(T,Y,st,ct,Tt,U),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function q(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Q=V.near,ft=V.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),w.near=D.near=P.near=Q,w.far=D.far=P.far=ft,(C!==w.near||y!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,y=w.far),P.layers.mask=V.layers.mask|2,D.layers.mask=V.layers.mask|4,w.layers.mask=P.layers.mask|D.layers.mask;let it=V.parent,pt=w.cameras;q(w,it);for(let ut=0;ut<pt.length;ut++)q(pt[ut],it);pt.length===2?k(w,P,D):w.projectionMatrix.copy(P.projectionMatrix),et(V,w,it)};function et(V,Q,ft){ft===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(ft.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=xo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)};let nt=null;function ot(V,Q){if(h=Q.getViewerPose(c||a),m=Q,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,it=!0);for(let ut=0;ut<ft.length;ut++){let lt=ft[ut],bt=null;if(f!==null)bt=f.getViewport(lt);else{let Ut=u.getViewSubImage(d,lt);bt=Ut.viewport,ut===0&&(t.setRenderTargetTextures(M,Ut.colorTexture,d.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(M))}let dt=S[ut];dt===void 0&&(dt=new fn,dt.layers.enable(ut),dt.viewport=new Se,S[ut]=dt),dt.matrix.fromArray(lt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(lt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(bt.x,bt.y,bt.width,bt.height),ut===0&&(w.matrix.copy(dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),it===!0&&w.cameras.push(dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let ut=u.getDepthInformation(ft[0]);ut&&ut.isValid&&ut.texture&&g.init(t,ut,s.renderState)}}for(let ft=0;ft<b.length;ft++){let it=_[ft],pt=b[ft];it!==null&&pt!==void 0&&pt.update(it,Q,c||a)}nt&&nt(V,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let ht=new Rd;ht.setAnimationLoop(ot),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}},gs=new xn,uv=new Kt;function fv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Cd(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,M,b):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===gn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===gn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,_=M.envMapRotation;b&&(x.envMap.value=b,gs.copy(_),gs.x*=-1,gs.y*=-1,gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),x.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(gs)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,M,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=b*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",x));let A=b.program;n.updateUBOMapping(M,A);let E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let b=u();M.__bindingPointIndex=b;let _=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,P=_.length;E<P;E++){let D=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,w=D.length;S<w;S++){let C=D[S];if(f(C,E,S,A)===!0){let y=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],R=0;for(let z=0;z<L.length;z++){let F=L[z],W=g(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,y+R,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,R),R+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,y,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,_,A){let E=M.value,P=b+"_"+_;if(A[P]===void 0)return typeof E=="number"||typeof E=="boolean"?A[P]=E:A[P]=E.clone(),!0;{let D=A[P];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return A[P]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(M){let b=M.uniforms,_=0,A=16;for(let P=0,D=b.length;P<D;P++){let S=Array.isArray(b[P])?b[P]:[b[P]];for(let w=0,C=S.length;w<C;w++){let y=S[w],L=Array.isArray(y.value)?y.value:[y.value];for(let R=0,z=L.length;R<z;R++){let F=L[R],W=g(F),k=_%A,q=k%W.boundary,et=k+q;_+=q,et!==0&&A-et<W.storage&&(_+=A-et),y.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=_,_+=W.storage}}}let E=_%A;return E>0&&(_+=A-E),M.__size=_,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function x(M){let b=M.target;b.removeEventListener("dispose",x);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var To=class{constructor(t={}){let{canvas:e=v0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=gi,this.toneMappingExposure=1;let _=this,A=!1,E=0,P=0,D=null,S=-1,w=null,C=new Se,y=new Se,L=null,R=new Ft(0),z=0,F=e.width,W=e.height,k=1,q=null,et=null,nt=new Se(0,0,F,W),ot=new Se(0,0,F,W),ht=!1,V=new ta,Q=!1,ft=!1,it=new Kt,pt=new Kt,ut=new N,lt=new Se,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Ut(){return D===null?k:1}let B=n;function It(I,H){return e.getContext(I,H)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),B===null){let H="webgl2";if(B=It(H,I),B===null)throw It(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Gt,ee,Lt,ne,Tt,U,T,Y,st,ct,X,vt,mt,yt,ie,gt,Dt,jt,at,xt,qt,kt,pe,O;function Et(){Gt=new Rx(B),Gt.init(),kt=new ov(B,Gt),ee=new Sx(B,Gt,t,kt),Lt=new sv(B,Gt),ee.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),ne=new Lx(B),Tt=new q1,U=new av(B,Gt,Lt,Tt,ee,kt,ne),T=new Tx(_),Y=new Cx(_),st=new B0(B),pe=new Mx(B,st),ct=new Px(B,st,ne,pe),X=new Ux(B,ct,st,ne),at=new Dx(B,ee,U),gt=new wx(Tt),vt=new W1(_,T,Y,Gt,ee,pe,gt),mt=new fv(_,Tt),yt=new Y1,ie=new j1(Gt),jt=new _x(_,T,Y,Lt,X,f,l),Dt=new nv(_,X,ee),O=new dv(B,ne,ee,Lt),xt=new bx(B,Gt,ne),qt=new Ix(B,Gt,ne),ne.programs=vt.programs,_.capabilities=ee,_.extensions=Gt,_.properties=Tt,_.renderLists=yt,_.shadowMap=Dt,_.state=Lt,_.info=ne}Et();let J=new mh(_,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(F,W,!1))},this.getSize=function(I){return I.set(F,W)},this.setSize=function(I,H,Z=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,W=H,e.width=Math.floor(I*k),e.height=Math.floor(H*k),Z===!0&&(e.style.width=I+"px",e.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(F*k,W*k).floor()},this.setDrawingBufferSize=function(I,H,Z){F=I,W=H,k=Z,e.width=Math.floor(I*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(nt)},this.setViewport=function(I,H,Z,$){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,H,Z,$),Lt.viewport(C.copy(nt).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(ot)},this.setScissor=function(I,H,Z,$){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,H,Z,$),Lt.scissor(y.copy(ot).multiplyScalar(k).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(I){Lt.setScissorTest(ht=I)},this.setOpaqueSort=function(I){q=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(I=!0,H=!0,Z=!0){let $=0;if(I){let G=!1;if(D!==null){let Mt=D.texture.format;G=Mt===Kh||Mt===Jh||Mt===$h}if(G){let Mt=D.texture.type,zt=Mt===Di||Mt===Ui||Mt===Kr||Mt===ar||Mt===Xh||Mt===Yh,Zt=jt.getClearColor(),$t=jt.getClearAlpha(),oe=Zt.r,he=Zt.g,Jt=Zt.b;zt?(m[0]=oe,m[1]=he,m[2]=Jt,m[3]=$t,B.clearBufferuiv(B.COLOR,0,m)):(g[0]=oe,g[1]=he,g[2]=Jt,g[3]=$t,B.clearBufferiv(B.COLOR,0,g))}else $|=B.COLOR_BUFFER_BIT}H&&($|=B.DEPTH_BUFFER_BIT),Z&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),yt.dispose(),ie.dispose(),Tt.dispose(),T.dispose(),Y.dispose(),X.dispose(),pe.dispose(),O.dispose(),vt.dispose(),J.dispose(),J.removeEventListener("sessionstart",ci),J.removeEventListener("sessionend",hs),hi.stop()};function rt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=ne.autoReset,H=Dt.enabled,Z=Dt.autoUpdate,$=Dt.needsUpdate,G=Dt.type;Et(),ne.autoReset=I,Dt.enabled=H,Dt.autoUpdate=Z,Dt.needsUpdate=$,Dt.type=G}function Rt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let H=I.target;H.removeEventListener("dispose",se),ze(H)}function ze(I){Qe(I),Tt.remove(I)}function Qe(I){let H=Tt.get(I).programs;H!==void 0&&(H.forEach(function(Z){vt.releaseProgram(Z)}),I.isShaderMaterial&&vt.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,Z,$,G,Mt){H===null&&(H=bt);let zt=G.isMesh&&G.matrixWorld.determinant()<0,Zt=Ip(I,H,Z,$,G);Lt.setMaterial($,zt);let $t=Z.index,oe=1;if($.wireframe===!0){if($t=ct.getWireframeAttribute(Z),$t===void 0)return;oe=2}let he=Z.drawRange,Jt=Z.attributes.position,Me=he.start*oe,Fe=(he.start+he.count)*oe;Mt!==null&&(Me=Math.max(Me,Mt.start*oe),Fe=Math.min(Fe,(Mt.start+Mt.count)*oe)),$t!==null?(Me=Math.max(Me,0),Fe=Math.min(Fe,$t.count)):Jt!=null&&(Me=Math.max(Me,0),Fe=Math.min(Fe,Jt.count));let Be=Fe-Me;if(Be<0||Be===1/0)return;pe.setup(G,$,Zt,Z,$t);let wn,Ae=xt;if($t!==null&&(wn=st.get($t),Ae=qt,Ae.setIndex(wn)),G.isMesh)$.wireframe===!0?(Lt.setLineWidth($.wireframeLinewidth*Ut()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(G.isLine){let te=$.linewidth;te===void 0&&(te=1),Lt.setLineWidth(te*Ut()),G.isLineSegments?Ae.setMode(B.LINES):G.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else G.isPoints?Ae.setMode(B.POINTS):G.isSprite&&Ae.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let te=G._multiDrawStarts,bi=G._multiDrawCounts,Ee=G._multiDrawCount,ti=$t?st.get($t).bytesPerElement:1,Ns=Tt.get($).currentProgram.getUniforms();for(let In=0;In<Ee;In++)Ns.setValue(B,"_gl_DrawID",In),Ae.render(te[In]/ti,bi[In])}else if(G.isInstancedMesh)Ae.renderInstances(Me,Be,G.count);else if(Z.isInstancedBufferGeometry){let te=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,bi=Math.min(Z.instanceCount,te);Ae.renderInstances(Me,Be,bi)}else Ae.render(Me,Be)};function _e(I,H,Z){I.transparent===!0&&I.side===Re&&I.forceSinglePass===!1?(I.side=gn,I.needsUpdate=!0,La(I,H,Z),I.side=Zi,I.needsUpdate=!0,La(I,H,Z),I.side=Re):La(I,H,Z)}this.compile=function(I,H,Z=null){Z===null&&(Z=I),p=ie.get(Z),p.init(H),b.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),I!==Z&&I.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let $=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let Zt=Mt[zt];_e(Zt,Z,G),$.add(Zt)}else _e(Mt,Z,G),$.add(Mt)}),b.pop(),p=null,$},this.compileAsync=function(I,H,Z=null){let $=this.compile(I,H,Z);return new Promise(G=>{function Mt(){if($.forEach(function(zt){Tt.get(zt).currentProgram.isReady()&&$.delete(zt)}),$.size===0){G(I);return}setTimeout(Mt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Sn=null;function qe(I){Sn&&Sn(I)}function ci(){hi.stop()}function hs(){hi.start()}let hi=new Rd;hi.setAnimationLoop(qe),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(I){Sn=I,J.setAnimationLoop(I),I===null?hi.stop():hi.start()},J.addEventListener("sessionstart",ci),J.addEventListener("sessionend",hs),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,H,D),p=ie.get(I,b.length),p.init(H),b.push(p),pt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V.setFromProjectionMatrix(pt),ft=this.localClippingEnabled,Q=gt.init(this.clippingPlanes,ft),x=yt.get(I,M.length),x.init(),M.push(x),J.enabled===!0&&J.isPresenting===!0){let Mt=_.xr.getDepthSensingMesh();Mt!==null&&Dl(Mt,H,-1/0,_.sortObjects)}Dl(I,H,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(q,et),dt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,dt&&jt.addToRenderList(x,I),this.info.render.frame++,Q===!0&&gt.beginShadows();let Z=p.state.shadowsArray;Dt.render(Z,I,H),Q===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=x.opaque,G=x.transmissive;if(p.setupLights(),H.isArrayCamera){let Mt=H.cameras;if(G.length>0)for(let zt=0,Zt=Mt.length;zt<Zt;zt++){let $t=Mt[zt];Ou($,G,I,$t)}dt&&jt.render(I);for(let zt=0,Zt=Mt.length;zt<Zt;zt++){let $t=Mt[zt];Bu(x,I,$t,$t.viewport)}}else G.length>0&&Ou($,G,I,H),dt&&jt.render(I),Bu(x,I,H);D!==null&&(U.updateMultisampleRenderTarget(D),U.updateRenderTargetMipmap(D)),I.isScene===!0&&I.onAfterRender(_,I,H),pe.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Q===!0&&gt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Dl(I,H,Z,$){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||V.intersectsSprite(I)){$&&lt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);let zt=X.update(I),Zt=I.material;Zt.visible&&x.push(I,zt,Zt,Z,lt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||V.intersectsObject(I))){let zt=X.update(I),Zt=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),lt.copy(I.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),lt.copy(zt.boundingSphere.center)),lt.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(Zt)){let $t=zt.groups;for(let oe=0,he=$t.length;oe<he;oe++){let Jt=$t[oe],Me=Zt[Jt.materialIndex];Me&&Me.visible&&x.push(I,zt,Me,Z,lt.z,Jt)}}else Zt.visible&&x.push(I,zt,Zt,Z,lt.z,null)}}let Mt=I.children;for(let zt=0,Zt=Mt.length;zt<Zt;zt++)Dl(Mt[zt],H,Z,$)}function Bu(I,H,Z,$){let G=I.opaque,Mt=I.transmissive,zt=I.transparent;p.setupLightsView(Z),Q===!0&&gt.setGlobalState(_.clippingPlanes,Z),$&&Lt.viewport(C.copy($)),G.length>0&&Ia(G,H,Z),Mt.length>0&&Ia(Mt,H,Z),zt.length>0&&Ia(zt,H,Z),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Ou(I,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Xe(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?_n:Di,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[$.id],zt=$.viewport||C;Mt.setSize(zt.z,zt.w);let Zt=_.getRenderTarget();_.setRenderTarget(Mt),_.getClearColor(R),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),dt&&jt.render(Z);let $t=_.toneMapping;_.toneMapping=gi;let oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Q===!0&&gt.setGlobalState(_.clippingPlanes,$),Ia(I,Z,$),U.updateMultisampleRenderTarget(Mt),U.updateRenderTargetMipmap(Mt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Jt=0,Me=H.length;Jt<Me;Jt++){let Fe=H[Jt],Be=Fe.object,wn=Fe.geometry,Ae=Fe.material,te=Fe.group;if(Ae.side===Re&&Be.layers.test($.layers)){let bi=Ae.side;Ae.side=gn,Ae.needsUpdate=!0,Vu(Be,Z,$,wn,Ae,te),Ae.side=bi,Ae.needsUpdate=!0,he=!0}}he===!0&&(U.updateMultisampleRenderTarget(Mt),U.updateRenderTargetMipmap(Mt))}_.setRenderTarget(Zt),_.setClearColor(R,z),oe!==void 0&&($.viewport=oe),_.toneMapping=$t}function Ia(I,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,Mt=I.length;G<Mt;G++){let zt=I[G],Zt=zt.object,$t=zt.geometry,oe=$===null?zt.material:$,he=zt.group;Zt.layers.test(Z.layers)&&Vu(Zt,H,Z,$t,oe,he)}}function Vu(I,H,Z,$,G,Mt){I.onBeforeRender(_,H,Z,$,G,Mt),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(_,H,Z,$,I,Mt),G.transparent===!0&&G.side===Re&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,_.renderBufferDirect(Z,H,$,G,I,Mt),G.side=Zi,G.needsUpdate=!0,_.renderBufferDirect(Z,H,$,G,I,Mt),G.side=Re):_.renderBufferDirect(Z,H,$,G,I,Mt),I.onAfterRender(_,H,Z,$,G,Mt)}function La(I,H,Z){H.isScene!==!0&&(H=bt);let $=Tt.get(I),G=p.state.lights,Mt=p.state.shadowsArray,zt=G.state.version,Zt=vt.getParameters(I,G.state,Mt,H,Z),$t=vt.getProgramCacheKey(Zt),oe=$.programs;$.environment=I.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(I.isMeshStandardMaterial?Y:T).get(I.envMap||$.environment),$.envMapRotation=$.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",se),oe=new Map,$.programs=oe);let he=oe.get($t);if(he!==void 0){if($.currentProgram===he&&$.lightsStateVersion===zt)return Gu(I,Zt),he}else Zt.uniforms=vt.getUniforms(I),I.onBeforeCompile(Zt,_),he=vt.acquireProgram(Zt,$t),oe.set($t,he),$.uniforms=Zt.uniforms;let Jt=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=gt.uniform),Gu(I,Zt),$.needsLights=Dp(I),$.lightsStateVersion=zt,$.needsLights&&(Jt.ambientLightColor.value=G.state.ambient,Jt.lightProbe.value=G.state.probe,Jt.directionalLights.value=G.state.directional,Jt.directionalLightShadows.value=G.state.directionalShadow,Jt.spotLights.value=G.state.spot,Jt.spotLightShadows.value=G.state.spotShadow,Jt.rectAreaLights.value=G.state.rectArea,Jt.ltc_1.value=G.state.rectAreaLTC1,Jt.ltc_2.value=G.state.rectAreaLTC2,Jt.pointLights.value=G.state.point,Jt.pointLightShadows.value=G.state.pointShadow,Jt.hemisphereLights.value=G.state.hemi,Jt.directionalShadowMap.value=G.state.directionalShadowMap,Jt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Jt.spotShadowMap.value=G.state.spotShadowMap,Jt.spotLightMatrix.value=G.state.spotLightMatrix,Jt.spotLightMap.value=G.state.spotLightMap,Jt.pointShadowMap.value=G.state.pointShadowMap,Jt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=he,$.uniformsList=null,he}function Hu(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=er.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Gu(I,H){let Z=Tt.get(I);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Ip(I,H,Z,$,G){H.isScene!==!0&&(H=bt),U.resetTextureUnits();let Mt=H.fog,zt=$.isMeshStandardMaterial?H.environment:null,Zt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ji,$t=($.isMeshStandardMaterial?Y:T).get($.envMap||zt),oe=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,he=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Jt=!!Z.morphAttributes.position,Me=!!Z.morphAttributes.normal,Fe=!!Z.morphAttributes.color,Be=gi;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Be=_.toneMapping);let wn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ae=wn!==void 0?wn.length:0,te=Tt.get($),bi=p.state.lights;if(Q===!0&&(ft===!0||I!==w)){let qn=I===w&&$.id===S;gt.setState($,I,qn)}let Ee=!1;$.version===te.__version?(te.needsLights&&te.lightsStateVersion!==bi.state.version||te.outputColorSpace!==Zt||G.isBatchedMesh&&te.batching===!1||!G.isBatchedMesh&&te.batching===!0||G.isBatchedMesh&&te.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&te.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&te.instancing===!1||!G.isInstancedMesh&&te.instancing===!0||G.isSkinnedMesh&&te.skinning===!1||!G.isSkinnedMesh&&te.skinning===!0||G.isInstancedMesh&&te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&te.instancingMorph===!1&&G.morphTexture!==null||te.envMap!==$t||$.fog===!0&&te.fog!==Mt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==gt.numPlanes||te.numIntersection!==gt.numIntersection)||te.vertexAlphas!==oe||te.vertexTangents!==he||te.morphTargets!==Jt||te.morphNormals!==Me||te.morphColors!==Fe||te.toneMapping!==Be||te.morphTargetsCount!==Ae)&&(Ee=!0):(Ee=!0,te.__version=$.version);let ti=te.currentProgram;Ee===!0&&(ti=La($,H,G));let Ns=!1,In=!1,Dr=!1,Oe=ti.getUniforms(),ui=te.uniforms;if(Lt.useProgram(ti.program)&&(Ns=!0,In=!0,Dr=!0),$.id!==S&&(S=$.id,In=!0),Ns||w!==I){Lt.buffers.depth.getReversed()?(it.copy(I.projectionMatrix),_0(it),M0(it),Oe.setValue(B,"projectionMatrix",it)):Oe.setValue(B,"projectionMatrix",I.projectionMatrix),Oe.setValue(B,"viewMatrix",I.matrixWorldInverse);let Oi=Oe.map.cameraPosition;Oi!==void 0&&Oi.setValue(B,ut.setFromMatrixPosition(I.matrixWorld)),ee.logarithmicDepthBuffer&&Oe.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Oe.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,In=!0,Dr=!0)}if(G.isSkinnedMesh){Oe.setOptional(B,G,"bindMatrix"),Oe.setOptional(B,G,"bindMatrixInverse");let qn=G.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Oe.setValue(B,"boneTexture",qn.boneTexture,U))}G.isBatchedMesh&&(Oe.setOptional(B,G,"batchingTexture"),Oe.setValue(B,"batchingTexture",G._matricesTexture,U),Oe.setOptional(B,G,"batchingIdTexture"),Oe.setValue(B,"batchingIdTexture",G._indirectTexture,U),Oe.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&Oe.setValue(B,"batchingColorTexture",G._colorsTexture,U));let Ur=Z.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&at.update(G,Z,ti),(In||te.receiveShadow!==G.receiveShadow)&&(te.receiveShadow=G.receiveShadow,Oe.setValue(B,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ui.envMap.value=$t,ui.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(ui.envMapIntensity.value=H.environmentIntensity),In&&(Oe.setValue(B,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&Lp(ui,Dr),Mt&&$.fog===!0&&mt.refreshFogUniforms(ui,Mt),mt.refreshMaterialUniforms(ui,$,k,W,p.state.transmissionRenderTarget[I.id]),er.upload(B,Hu(te),ui,U)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(er.upload(B,Hu(te),ui,U),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Oe.setValue(B,"center",G.center),Oe.setValue(B,"modelViewMatrix",G.modelViewMatrix),Oe.setValue(B,"normalMatrix",G.normalMatrix),Oe.setValue(B,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let qn=$.uniformsGroups;for(let Oi=0,Vi=qn.length;Oi<Vi;Oi++){let Wu=qn[Oi];O.update(Wu,ti),O.bind(Wu,ti)}}return ti}function Lp(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function Dp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(I,H,Z){Tt.get(I.texture).__webglTexture=H,Tt.get(I.depthTexture).__webglTexture=Z;let $=Tt.get(I);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,H){let Z=Tt.get(I);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,Z=0){D=I,E=H,P=Z;let $=!0,G=null,Mt=!1,zt=!1;if(I){let $t=Tt.get(I);if($t.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if($t.__webglFramebuffer===void 0)U.setupRenderTarget(I);else if($t.__hasExternalTextures)U.rebindTextures(I,Tt.get(I.texture).__webglTexture,Tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Jt=I.depthTexture;if($t.__boundDepthTexture!==Jt){if(Jt!==null&&Tt.has(Jt)&&(I.width!==Jt.image.width||I.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(I)}}let oe=I.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(zt=!0);let he=Tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(he[H])?G=he[H][Z]:G=he[H],Mt=!0):I.samples>0&&U.useMultisampledRTT(I)===!1?G=Tt.get(I).__webglMultisampledFramebuffer:Array.isArray(he)?G=he[Z]:G=he,C.copy(I.viewport),y.copy(I.scissor),L=I.scissorTest}else C.copy(nt).multiplyScalar(k).floor(),y.copy(ot).multiplyScalar(k).floor(),L=ht;if(Lt.bindFramebuffer(B.FRAMEBUFFER,G)&&$&&Lt.drawBuffers(I,G),Lt.viewport(C),Lt.scissor(y),Lt.setScissorTest(L),Mt){let $t=Tt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,$t.__webglTexture,Z)}else if(zt){let $t=Tt.get(I.texture),oe=H||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,Z||0,oe)}S=-1},this.readRenderTargetPixels=function(I,H,Z,$,G,Mt,zt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(Zt=Zt[zt]),Zt){Lt.bindFramebuffer(B.FRAMEBUFFER,Zt);try{let $t=I.texture,oe=$t.format,he=$t.type;if(!ee.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-$&&Z>=0&&Z<=I.height-G&&B.readPixels(H,Z,$,G,kt.convert(oe),kt.convert(he),Mt)}finally{let $t=D!==null?Tt.get(D).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,H,Z,$,G,Mt,zt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(Zt=Zt[zt]),Zt){let $t=I.texture,oe=$t.format,he=$t.type;if(!ee.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=I.width-$&&Z>=0&&Z<=I.height-G){Lt.bindFramebuffer(B.FRAMEBUFFER,Zt);let Jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(H,Z,$,G,kt.convert(oe),kt.convert(he),0);let Me=D!==null?Tt.get(D).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,Me);let Fe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await y0(B,Fe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.deleteBuffer(Jt),B.deleteSync(Fe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,H=null,Z=0){I.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,I=arguments[1]);let $=Math.pow(2,-Z),G=Math.floor(I.image.width*$),Mt=Math.floor(I.image.height*$),zt=H!==null?H.x:0,Zt=H!==null?H.y:0;U.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,zt,Zt,G,Mt),Lt.unbindTexture()},this.copyTextureToTexture=function(I,H,Z=null,$=null,G=0){I.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,I=arguments[1],H=arguments[2],G=arguments[3]||0,Z=null);let Mt,zt,Zt,$t,oe,he,Jt,Me,Fe,Be=I.isCompressedTexture?I.mipmaps[G]:I.image;Z!==null?(Mt=Z.max.x-Z.min.x,zt=Z.max.y-Z.min.y,Zt=Z.isBox3?Z.max.z-Z.min.z:1,$t=Z.min.x,oe=Z.min.y,he=Z.isBox3?Z.min.z:0):(Mt=Be.width,zt=Be.height,Zt=Be.depth||1,$t=0,oe=0,he=0),$!==null?(Jt=$.x,Me=$.y,Fe=$.z):(Jt=0,Me=0,Fe=0);let wn=kt.convert(H.format),Ae=kt.convert(H.type),te;H.isData3DTexture?(U.setTexture3D(H,0),te=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(U.setTexture2DArray(H,0),te=B.TEXTURE_2D_ARRAY):(U.setTexture2D(H,0),te=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let bi=B.getParameter(B.UNPACK_ROW_LENGTH),Ee=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ti=B.getParameter(B.UNPACK_SKIP_PIXELS),Ns=B.getParameter(B.UNPACK_SKIP_ROWS),In=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Be.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Be.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,he);let Dr=I.isDataArrayTexture||I.isData3DTexture,Oe=H.isDataArrayTexture||H.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ui=Tt.get(I),Ur=Tt.get(H),qn=Tt.get(ui.__renderTarget),Oi=Tt.get(Ur.__renderTarget);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,qn.__webglFramebuffer),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Vi=0;Vi<Zt;Vi++)Dr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,G,he+Vi),I.isDepthTexture?(Oe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(H).__webglTexture,G,Fe+Vi),B.blitFramebuffer($t,oe,Mt,zt,Jt,Me,Mt,zt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Oe?B.copyTexSubImage3D(te,G,Jt,Me,Fe+Vi,$t,oe,Mt,zt):B.copyTexSubImage2D(te,G,Jt,Me,Fe+Vi,$t,oe,Mt,zt);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Oe?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(te,G,Jt,Me,Fe,Mt,zt,Zt,wn,Ae,Be.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(te,G,Jt,Me,Fe,Mt,zt,Zt,wn,Be.data):B.texSubImage3D(te,G,Jt,Me,Fe,Mt,zt,Zt,wn,Ae,Be):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,G,Jt,Me,Mt,zt,wn,Ae,Be.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,G,Jt,Me,Be.width,Be.height,wn,Be.data):B.texSubImage2D(B.TEXTURE_2D,G,Jt,Me,Mt,zt,wn,Ae,Be);B.pixelStorei(B.UNPACK_ROW_LENGTH,bi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ti),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ns),B.pixelStorei(B.UNPACK_SKIP_IMAGES,In),G===0&&H.generateMipmaps&&B.generateMipmap(te),Lt.unbindTexture()},this.copyTextureToTexture3D=function(I,H,Z=null,$=null,G=0){return I.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,I=arguments[2],H=arguments[3],G=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,H,Z,$,G)},this.initRenderTarget=function(I){Tt.get(I).__webglFramebuffer===void 0&&U.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?U.setTextureCube(I,0):I.isData3DTexture?U.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?U.setTexture2DArray(I,0):U.setTexture2D(I,0),Lt.unbindTexture()},this.resetState=function(){E=0,P=0,D=null,Lt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}},Ao=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ms=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qf=new N,Xf=new Se,Yf=new Se,pv=new N,Zf=new Kt,to=new N,hc=new Nn,$f=new Kt,uc=new lr,Eo=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(s),t.ray.intersectsSphere(hc)!==!1&&($f.copy(s).invert(),uc.copy(t.ray).applyMatrix4($f),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Xf.fromBufferAttribute(s.attributes.skinIndex,t),Yf.fromBufferAttribute(s.attributes.skinWeight,t),qf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Yf.getComponent(r);if(a!==0){let o=Xf.getComponent(r);Zf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(pv.copy(qf).applyMatrix4(Zf),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ea=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends yn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Un,h=Un,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new Kt,mv=new Kt,Co=class i{constructor(t=[],e=[]){this.uuid=gr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:mv;Jf.multiplyMatrices(o,e[r]),Jf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Qi(e,t,t,An,si);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ea),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},dr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new Kt,Kf=new Kt,eo=[],Qf=new xi,gv=new Kt,Or=new de,Vr=new Nn,zn=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Qf.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Vr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Kf.multiplyMatrices(n,Js),Or.matrixWorld=Kf,Or.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let l=eo[a];l.instanceId=r,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Zh,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var na=class extends Ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ro=new N,Po=new N,jf=new Kt,Hr=new lr,no=new Nn,fc=new N,td=new N,gh=class extends je{constructor(t=new xe,e=new na){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ro.fromBufferAttribute(e,s-1),Po.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ro.distanceTo(Po);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;jf.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(jf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,x=m-1;g<x;g+=c){let p=h.getX(g),M=h.getX(g+1),b=io(this,t,Hr,l,p,M);b&&e.push(b)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(f),p=io(this,t,Hr,l,g,x);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,x=m-1;g<x;g+=c){let p=io(this,t,Hr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=io(this,t,Hr,l,m-1,f);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function io(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ro.fromBufferAttribute(a,s),Po.fromBufferAttribute(a,r),e.distanceSqToSegment(Ro,Po,fc,td)>n)return;fc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fc);if(!(l<t.near||l>t.far))return{distance:l,point:td.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ed=new N,nd=new N,Io=class extends gh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ed.fromBufferAttribute(e,s),nd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(nd);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xh=class extends Ni{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},id=new Kt,vh=new lr,so=new Nn,ro=new N,ia=class extends je{constructor(t=new xe,e=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;id.copy(s).invert(),vh.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,g=f;m<g;m++){let x=c.getX(m);ro.fromBufferAttribute(u,x),sd(ro,x,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,g=f;m<g;m++)ro.fromBufferAttribute(u,m),sd(ro,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sd(i,t,e,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<e){let l=new N;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var bs=class extends yn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],a=[],o=new N,l=new Kt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(un(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(un(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sa=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yh=class extends sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ao=new N,dc=new jh,pc=new jh,mc=new jh,_h=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),c=ao);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,g,x),pc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,g,x),mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function xv(i,t){let e=1-i;return e*e*t}function vv(i,t){return 2*(1-i)*i*t}function yv(i,t){return i*i*t}function Yr(i,t,e,n){return xv(i,t)+vv(i,e)+yv(i,n)}function _v(i,t){let e=1-i;return e*e*e*t}function Mv(i,t){let e=1-i;return 3*e*e*i*t}function bv(i,t){return 3*(1-i)*i*i*t}function Sv(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return _v(i,t)+Mv(i,e)+bv(i,n)+Sv(i,s)}var Lo=class extends $n{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends $n{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends $n{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends $n{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends $n{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends $n{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y),Yr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(rd(o,l.x,c.x,h.x,u.x),rd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:_h,CubicBezierCurve:Lo,CubicBezierCurve3:Mh,EllipseCurve:sa,LineCurve:Do,LineCurve3:bh,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Sh,SplineCurve:No}),wh=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ad[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ad[s.type]().fromJSON(s))}return this}},Th=class extends wh{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Do(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Uo(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Lo(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new No(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new sa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ah=class i extends xe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=un(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new _t,f=new N,m=new N,g=new N,x=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:x=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:x=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-x,f.z=p*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(m)}for(let M=0;M<=e;M++){let b=n+M*h*s,_=Math.sin(b),A=Math.cos(b);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*A,a.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),o.push(d.x,d.y);let P=l[3*E+0]*_,D=l[3*E+1],S=l[3*E+0]*A;c.push(P,D,S)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,A=_,E=_+t.length,P=_+t.length+1,D=_+1;r.push(A,E,D),r.push(P,D,E)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ra=class i extends Ah{constructor(t=1,e=1,n=4,s=8){let r=new Th;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},pr=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=n/2,p=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function M(){let _=new N,A=new N,E=0,P=(e-t)/n;for(let D=0;D<=r;D++){let S=[],w=D/r,C=w*(e-t)+t;for(let y=0;y<=s;y++){let L=y/s,R=L*l+o,z=Math.sin(R),F=Math.cos(R);A.x=C*z,A.y=-w*n+x,A.z=C*F,u.push(A.x,A.y,A.z),_.set(z,P,F).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-w),S.push(m++)}g.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let w=g[S][D],C=g[S+1][D],y=g[S+1][D+1],L=g[S][D+1];(t>0||S!==0)&&(h.push(w,C,L),E+=3),(e>0||S!==r-1)&&(h.push(C,y,L),E+=3)}c.addGroup(p,E,0),p+=E}function b(_){let A=m,E=new _t,P=new N,D=0,S=_===!0?t:e,w=_===!0?1:-1;for(let y=1;y<=s;y++)u.push(0,x*w,0),d.push(0,w,0),f.push(.5,.5),m++;let C=m;for(let y=0;y<=s;y++){let R=y/s*l+o,z=Math.cos(R),F=Math.sin(R);P.x=S*F,P.y=x*w,P.z=S*z,u.push(P.x,P.y,P.z),d.push(0,w,0),E.x=z*.5+.5,E.y=F*.5*w+.5,f.push(E.x,E.y),m++}for(let y=0;y<s;y++){let L=A+y,R=C+y;_===!0?h.push(R,R+1,L):h.push(R+1,R,L),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class i extends Jn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eh=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new N,_=new N,A=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],_),f(e[E+2],A),l(b,_,A,M)}function l(M,b,_,A){let E=A+1,P=[];for(let D=0;D<=E;D++){P[D]=[];let S=M.clone().lerp(_,D/E),w=b.clone().lerp(_,D/E),C=E-D;for(let y=0;y<=C;y++)y===0&&D===E?P[D][y]=S:P[D][y]=S.clone().lerp(w,y/C)}for(let D=0;D<E;D++)for(let S=0;S<2*(E-D)-1;S++){let w=Math.floor(S/2);S%2===0?(d(P[D][w+1]),d(P[D+1][w]),d(P[D][w])):(d(P[D][w+1]),d(P[D+1][w+1]),d(P[D+1][w]))}}function c(M){let b=new N;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let M=new N;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=x(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(_,1-A)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let b=a[M+0],_=a[M+2],A=a[M+4],E=Math.max(b,_,A),P=Math.min(b,_,A);E>.9&&P<.1&&(b<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function m(){let M=new N,b=new N,_=new N,A=new N,E=new _t,P=new _t,D=new _t;for(let S=0,w=0;S<r.length;S+=9,w+=6){M.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(a[w+0],a[w+1]),P.set(a[w+2],a[w+3]),D.set(a[w+4],a[w+5]),A.copy(M).add(b).add(_).divideScalar(3);let C=x(A);g(E,w+0,M,C),g(P,w+2,b,C),g(D,w+4,_,C)}}function g(M,b,_,A){A<0&&M.x===1&&(a[b]=M.x-1),_.x===0&&_.z===0&&(a[b]=A/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fo=class i extends Eh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ko=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new N,m=new _t;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let p=r+x/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let x=g*(n+1);for(let p=0;p<n;p++){let M=p+x,b=M,_=M+n+1,A=M+n+2,E=M+1;o.push(b,_,E),o.push(_,A,E)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bo=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let M=[],b=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(E+_,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],_=h[p][M],A=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(b,_,E),(p!==n-1||l<Math.PI)&&f.push(_,A,E)}this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oo=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;a.push(g,x,M),a.push(x,p,M)}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ne=class extends Ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wd,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends mr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ju:r=t,o=2*e-n;break;case Ku:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:a=t,l=2*n-e;break;case Ku:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,M=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,b=(-1-f)*x+(1.5+f)*g+.5*m,_=f*x-f*g;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+M*a[c+A]+b*a[l+A]+_*a[u+A];return r}},Rh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ph=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=th;var Ss=class extends ri{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=mo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends ri{};Ih.prototype.ValueTypeName="color";var Lh=class extends ri{};Lh.prototype.ValueTypeName="number";var Dh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)me.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vo=class extends ri{InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ri{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=mo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends ri{};Uh.prototype.ValueTypeName="vector";var od={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Tv=new Nh,aa=class{constructor(t){this.manager=t!==void 0?t:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var zh=class extends aa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=od.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=jr("img");function l(){h(),od.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Ho=class extends aa{constructor(t){super(t)}load(t,e,n,s){let r=new yn,a=new zh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},oa=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var gc=new Kt,ld=new N,cd=new N,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fh=class extends la{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=xo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Go=class extends oa{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hd=new Kt,Gr=new N,xc=new N,kh=class extends la{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),xc.copy(n.position),xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd)}},Wo=class extends oa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bh=class extends la{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qo=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ud(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ud();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ud(){return performance.now()}var tu="\\[\\]\\.:\\/",Av=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",Ev="[^"+tu.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",eu),Rv=/(WCOD+)?/.source.replace("WCOD",Ev),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),Lv=new RegExp("^"+Cv+Rv+Pv+Iv+"$"),Dv=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(t){let e=Lv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Oh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ko={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uv=new Ki(-1,1,1,-1,0,1),nu=class extends xe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},Nv=new nu,ts=class{constructor(t){this._mesh=new de(Nv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Uv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yr=class extends Fn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xr.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ua=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qo=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var jo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yr(Ko),this.copyPass.material.blending=mi,this.clock=new Xo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ua!==void 0&&(a instanceof ua?n=!0:a instanceof Qo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tl=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ud={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _r=class i extends Fn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new Ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Xe(r,a,{type:_n});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Xe(r,a,{type:_n});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Ud;this.highPassUniforms=xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _t(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ko;this.copyUniforms=xr.clone(h.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:po,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ft,this.oldClearAlpha=1,this.basic=new Zn,this.fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_r.BlurDirectionX=new _t(1,0);_r.BlurDirectionY=new _t(0,1);var re={uTime:{value:0},uSun:{value:new N(0,1,0)},uSunCol:{value:new Ft},uFogSun:{value:new Ft},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uRkD:{value:null},uRkN:{value:null},uSnN:{value:null},uRid:{value:new N},uWind:{value:.3}},ai=le;ai.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;ai.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;ai.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;
#endif`;ai.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float hf=clamp(1.-fv.y*1.5,.35,1.4);
float ff=1.-exp(-pow(fd*fogDensity*hf,1.15));
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;ai.lights_fragment_begin=ai.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #endif
`);function Ve(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,re),t&&t(e),i.isMeshStandardMaterial&&!i.alphaToCoverage&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var As=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,As[t]=i/4294967296}var Mn=(i,t,e=0)=>As[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function an(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return(As[a|l]*(1-s)+As[o|l]*s)*(1-r)+(As[a|c]*(1-s)+As[o|c]*s)*r}var Le=(i,t=0,e=1)=>i<t?t:i>e?e:i,kn=(i,t,e)=>(e=Le((e-i)/(t-i)),e*e*(3-2*e));function Nd(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*l,d=c/i*l,f=u|0,m=d|0,g=u-f,x=d-m;g=g*g*(3-2*g),x=x*x*(3-2*x);let p=(M,b)=>Mn(M%l,b%l,n+o*7);s[c*i+h]+=r*((p(f,m)*(1-g)+p(f+1,m)*g)*(1-x)+(p(f,m+1)*(1-g)+p(f+1,m+1)*g)*x)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function fa(i,t,e){let n=new Qi(i,t,t,An);return n.wrapS=n.wrapT=rr,n.magFilter=Yn,n.minFilter=pi,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=rn),n.needsUpdate=!0,n}async function zd(){let i=new Ho,t=async(e,n)=>{let s=await i.loadAsync("tex/"+e);return s.wrapS=s.wrapT=rr,s.anisotropy=8,s.colorSpace=n?rn:di,s};[re.uRkD.value,re.uRkN.value,re.uSnN.value]=await Promise.all([t("rock_d.webp",1),t("rock_n.webp"),t("snow_n.webp")])}function Fd(i){i&&(ai.shadowmap_pars_fragment=ai.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),ai.lights_fragment_begin=ai.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var kd=null;function Bd(){let t=Nd(256,4,6,1),e=Nd(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);kd=[t.map(r=>Le((r-.5)*1.9+.5)),e.map(r=>Le((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Le((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Le((e[r]-.5)*1.8+.5)*255,n[r*4+2]=As[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,c=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,h=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Le(.5+c*.5)*255,s[r*4+1]=Le(.5+h*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}re.uNoise.value=fa(n,256),re.uBump.value=fa(s,256)}var zv=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",ai.fog_pars_fragment.replace("uniform vec3 uSun;","")).replace("varying vec3 vW;uniform","varying vec3 vW;uniform vec3 uSun;uniform")},el=i=>{let t=new Ne({roughness:.65,metalness:0});return t.defines={STANDARD:"",...i},Ve(t,zv)},nl=class{constructor(t,e){this.scene=t,this.q=e,this.g=new dn,t.add(this.g),this.mat=el({}),this.kmat=el({KICK:1}),this.kmat.side=Re,this.fmat=el({FAR:1}),this.bmat=el({BLD:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,c=o+33,h=c+1;e.push(o,c,l,l,c,h)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,c=s+(r+1)%128;e.push(a,o,l,o,c,l)}this.index=new Pe(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(b=>b.json()),fetch(`data/${t}.bin`).then(b=>b.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),this.clear(),this.sg=null,this.fg=null,Object.assign(this,s),re.uFS.value=this.FS,this.id=t;for(let b of this.routes){let _=[];this.each(b.p,8,(A,E)=>{let P=_[_.length-1];(!P||Math.hypot(A-P[0],E-P[1])>3)&&_.push([A,E])}),_.push(b.p[b.p.length-1]),b.p=_}let o=this.N,l=o*o,c=this.FN**2,h=(b,_,A,E)=>{let P=new Float32Array(_*_),D=(E-A)/65535;for(let S=0;S<_;S++){let w=0;for(let C=0;C<_;C++){let y=S*_+C;w=w+(a[b+y]|a[b+_*_+y]<<8)&65535,P[y]=A+w*D}}return P};this.H=h(0,o,this.lo,this.hi),this.F=h(2*l,this.FN,this.flo,this.fhi);let u=2*l+2*c;this.mp=a.slice(u,u+l),this.mf=a.slice(u+l,u+2*l),this.mg=a.slice(u+2*l,u+3*l),this.noise=kd,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let b of this.routes)this.each(b.p,3,(_,A)=>this.mark(_,A,7));for(let b of this.b)this.mark(b[0],b[1],Math.max(b[2],b[3])*.6+3);for(let b of this.lifts)this.each(b.p,4,(_,A)=>this.mark(_,A,7));this.setupPark(e);let d=this.HS=this.H.slice();{let b=this.S/(o-1);for(let _=0;_<o;_++)for(let A=0;A<o;A++){let E=this.sculpt(A*b-this.hd,_*b-this.hd);E&&(d[_*o+A]+=E)}}let f=new Uint8Array(l*4),m=new Uint8Array(l*4),g=2*this.S/o;for(let b=0;b<o;b++)for(let _=0;_<o;_++){let A=b*o+_,E=_?A-1:A,P=_<o-1?A+1:A,D=b?A-o:A,S=b<o-1?A+o:A,w=(d[E]-d[P])/g,C=(d[D]-d[S])/g,y=1/Math.hypot(w,1,C);m[A*4]=(w*y*.5+.5)*255,m[A*4+1]=(y*.5+.5)*255,m[A*4+2]=(C*y*.5+.5)*255,m[A*4+3]=255,f[A*4]=this.mp[A],f[A*4+1]=this.clr[A]?this.mf[A]*.25:this.mf[A],f[A*4+2]=this.mg[A],f[A*4+3]=255}this.M=f,this.Qd=m;let x=fa(f,o),p=fa(m,o);x.wrapS=x.wrapT=p.wrapS=p.wrapT=Pi,re.uMask.value?.dispose(),re.uNrm.value?.dispose(),re.uMask.value=x,re.uNrm.value=p,re.uS.value=this.S;let M=[];for(let b=0;b<l;b+=37)this.mf[b]>128&&M.push(d[b]);M.sort((b,_)=>b-_),re.uTreeY.value=M.length>50?M[M.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let b of this.placed||[])this.addObj(b);this.buildFeatures(),this.buildFar(),this.buildVillage(),this.buildLifts(),this.buildExtras(),this.cells=new Map,n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=Math.hypot(o-r,l-a),h=Math.ceil(c/e);for(let u=0;u<h;u++)n(r+(o-r)*u/h,a+(l-a)*u/h)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),c=Math.floor((e+n+this.hd)/r);for(let h=Math.max(0,l);h<=Math.min(s-1,c);h++)for(let u=Math.max(0,a);u<=Math.min(s-1,o);u++)this.clr[h*s+u]=1}samp(t,e,n){let s=this.N,r=Le((e/this.S+.5)*s-.5,0,s-1.001),a=Le((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,c=r-o,h=a-l,u=l*s+o;return((t[u]*(1-c)+t[u+1]*c)*(1-h)+(t[u+s]*(1-c)+t[u+s+1]*c)*h)/255}piste(t,e){return kn(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Le(n,1,e-2.001),s=Le(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,c=1-o,h=1-l,u=c*c*c/6,d=(3*o*o*o-6*o*o+4)/6,f=o*o*o/6,m=1-u-d-f,g=h*h*h/6,x=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,M=1-g-x-p,b=(a-1)*e+r-1,_=A=>t[A]*u+t[A+1]*d+t[A+2]*m+t[Math.min(A+3,t.length-1)]*f;return _(b)*g+_(b+e)*x+_(b+2*e)*M+_(Math.min(b+3*e,t.length-4))*p}raw(t,e){let n=this.piste(t,e),s=n*(an(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((an(t/23,e/23)-.5)*1.5+(an(t/7,e/7)-.5)*.42+(an(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}base(t,e){let n=this.raw(t,e);return this.sg?n+this.sculpt(t,e,n):n}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.7?0:t.h*Math.pow(a/t.L,1.9)*(1-kn(t.w/2,t.w/2+.7,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e,n){let s=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!s)return 0;let r=0;for(let a of s){let o=e-a.z,l=Math.abs(t-a.x);if(a.k=="jump"){if(o<=0||o>a.T+a.Ld)continue;n??=this.raw(t,e);let c=a.h*.9,h=c+a.dr*.74,u=o<a.T?Math.max(0,a.B0+c-a.dr*.26*o/a.T-n):h*(1-kn(0,a.Ld,o-a.T));u*=kn(0,.5,o),r+=u*(1-kn(a.w/2+.6,a.w/2+.8+h*1.5,l))}else if(a.k=="pipe"){if(e<a.z0-24||e>a.z1+24||l>32)continue;let c=kn(a.z0-24,a.z0,e)*(1-kn(a.z1,a.z1+24,e)),h=l<3.5?0:l<10?6.62-Math.sqrt(Math.max(0,43.8-(l-3.5)**2)):l<14.5?5.75:5.75*(1-kn(14.5,32,l));r+=h*c}else if(a.k=="dome"){let c=(o*o+l*l)/(a.r*a.r);c<1&&(r+=a.h*(1-c)*(1-c))}else if(a.k=="cone"){let c=Math.sqrt(o*o+l*l)/a.r;c<1&&(r+=a.h*Math.pow(1-c,1.55))}else if(a.k=="roller"){if(o<0||o>a.len)continue;let c=Math.sin(o/a.len*Math.PI);r+=a.h*c*c*(1-kn(a.w/2,a.w/2+3,l))}else if(a.k=="cliff"){if(o<-a.run||o>1.3)continue;r+=a.h*(o<0?kn(-a.run,-2,o):1-o/1.3)*(1-kn(a.w/2-3,a.w/2+3,l+an(e*.2,t*.2)*2))}else if(a.k=="stairs"){if(o<-a.run||o>a.len)continue;r+=a.h*(o<0?(o+a.run)/a.run:1-o/a.len)*(1-kn(a.w/2,a.w/2+1.2,l))}}return r}setupPark(t){this.park=t;let e=new Map;this.sg=e;for(let n of t.sc){n.z??=(n.z0+n.z1)/2;let s=this.grad(n.x,n.z,20);if(n.sl=Math.max(.05,-s[1]),n.k=="jump"){let r=0,a=0;for(let o of[-3,0,3])r+=this.raw(n.x+o,n.z)/3,a+=this.raw(n.x+o,n.z+n.T)/3;n.B0=r,n.dr=Math.max(n.T*.05,r-a)}}for(let n of t.sc){let s=n.k=="pipe"?33:n.r||n.w/2+(n.h||0)*3.5+4,r=n.k=="pipe"?n.z0-25:n.z-(n.run||n.r||0)-1,a=n.k=="pipe"?n.z1+25:n.z+(n.k=="jump"?n.T+n.Ld:n.len||n.r||2)+1;for(let o=n.x-s+1024>>5;o<=n.x+s+1024>>5;o++)for(let l=r+1024>>5;l<=a+1024>>5;l++){let c=o*4096+l;e.has(c)||e.set(c,[]),e.get(c).push(n)}this.each([[n.x,r-20],[n.x,a+25]],5,(o,l)=>this.mark(o,l,(n.w||n.r||30)*.6+4))}this.pipes=t.sc.filter(n=>n.k=="pipe");for(let n of t.lifts)this.lifts.push({n:null,c:n[0],p:n[1]});for(let n of t.b||[])this.b.push([...n]),this.mark(n[0],n[1],Math.max(n[2],n[3])*.6+3);for(let n of this.lifts)this.each(n.p,4,(s,r)=>this.mark(s,r,8));this.spots=t.spots.map(n=>({n:n[0],x:n[1],z:n[2],sp:n[3],yaw:0}));for(let n of this.spots)this.each([[n.x,n.z],[n.x,n.z+60]],5,(s,r)=>this.mark(s,r,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(M,b)=>[t.x+n*M+s*b,t.z+s*M-n*b],a=(M,b=0)=>this.base(...r(M,b));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,c=a(0)+o,h=a(l)+o,u=h-c,d=[],f=M=>d.push(M);if(t.t=="kink")for(let[M,b]of[[0,0],[.35,.47],[.65,.53],[1,1]])f([M,c+u*b]);else if(t.t=="flatdown")for(let[M,b]of[[0,0],[.45,.06],[1,1]])f([M,c+u*b]);else if(t.t=="up")for(let[M,b]of[[0,0],[.38,1],[.62,1],[1,0]])f([M,c+u*M+b]);else if(t.t=="rainbow")for(let M=0;M<=20;M++)f([M/20,c+u*M/20+Math.sin(M/20*Math.PI)*(t.A||1.6)]);else{let M=t.t=="s"?20:6;for(let b=0;b<=M;b++)f([b/M,c+u*b/M])}let m=d.map(([M,b])=>{let _=t.t=="s"?Math.sin(M*6.283)*.5:0,A=r(M*l,_);return[A[0],Math.max(b,this.base(...A)+o*.6),A[1]]}),g=[0];for(let M=1;M<m.length;M++)g.push(g[M-1]+Math.hypot(...[0,1,2].map(b=>m[M][b]-m[M-1][b])));let x={type:t.t,pts:m,cum:g,len:g[g.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(x),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let p=r(l/2,0);return this.mark(p[0],p[1],l*.5+5),x}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x,z:e.z-e.R,s:0,c:1,L:e.R,w:e.w,h:e.h,big:e.h>3});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new N(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new N((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(f=>f.geometry?.dispose()));let t=this.fg=new dn;this.g.add(t);let e=[],n=[],s=[],r=[];for(let f of this.features){let m=Math.ceil(f.L/.35),g=Math.ceil((f.w+1.4)/.35),x=e.length/3,p=(b,_)=>{let A=f.x+f.s*b+f.c*_,E=f.z+f.c*b-f.s*_;return[A,this.base(A,E)+this.kick(f,A,E)+.03,E]};for(let b=0;b<=m;b++)for(let _=0;_<=g;_++){let A=b/m*f.L*.9999,E=(_/g-.5)*(f.w+1.4),P=p(A,E),D=p(Math.max(0,A-.2),E),S=p(A,E+.1),w=p(A,E-.1),C=new N(P[0]-D[0],P[1]-D[1],P[2]-D[2]);A<.2&&C.set(f.s,0,f.c);let y=new N(S[0]-w[0],S[1]-w[1],S[2]-w[2]),L=C.cross(y).normalize();L.y<0&&L.negate(),(_==0||_==g||b==0)&&(P[1]-=.25),e.push(...P),n.push(L.x,L.y,L.z);let R=f.w/2-Math.abs(E);s.push(f.L>5&&(A>f.L-.35&&R>-.1||R>.1&&R<.32&&A>f.L*.55)?.75:0)}for(let b=0;b<m;b++)for(let _=0;_<g;_++){let A=x+b*(g+1)+_,E=A+1,P=A+g+1,D=P+1;r.push(A,P,E,E,P,D)}let M=e.length/3;for(let b=0;b<=g;b++){let _=(b/g-.5)*(f.w+1.4),A=p(f.L*.9999,_),E=[A[0]+f.s*.2,this.base(A[0]+f.s*.2,A[2]+f.c*.2)-.4,A[2]+f.c*.2];e.push(...A,...E),n.push(f.s,.2,f.c,f.s,.2,f.c),s.push(0,0)}for(let b=0;b<g;b++){let _=M+b*2;r.push(_,_+1,_+2,_+2,_+1,_+3)}}let a=new xe;a.setAttribute("position",new Xt(e,3)),a.setAttribute("normal",new Xt(n,3)),a.setAttribute("dye",new Xt(s,1)),a.setIndex(r);let o=new de(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.rm||(this.rm={steel:Ve(new Ne({color:1513757,metalness:.75,roughness:.26,side:Re})),box:Ve(new Ne({color:2106411,roughness:.35,metalness:.2,side:Re})),top:Ve(new Ne({color:15328470,roughness:.22,side:Re})),skirt:Ve(new Ne({color:791088,roughness:.38,metalness:.1,side:Re})),log:Ve(new Ne({color:5913638,roughness:.9,side:Re})),con:Ve(new Ne({color:9277330,roughness:.85,side:Re}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;uniform sampler2D uNoise;`).replace("#include <normal_fragment_maps>","diffuseColor.rgb*=.72+.5*texture2D(uNoise,vC.xz*.35+vC.yy*.4).x;")})}),c={},h=(f,m,g,x)=>{let p=c[f]||(c[f]={p:[],n:[],i:[]}),M=m.map((_,A)=>{let E=m[Math.max(0,A-1)],P=m[Math.min(m.length-1,A+1)],D=new N(P[0]-E[0],P[1]-E[1],P[2]-E[2]).normalize(),S=new N(0,1,0).cross(D).normalize();return[_,S,D.clone().cross(S)]}),b=(_,A)=>[0,1,2].map(E=>_[0][E]+_[1].getComponent(E)*A[0]+_[2].getComponent(E)*A[1]);for(let _=0;_<g.length;_++){let A=g[_],E=g[(_+1)%g.length],P=Math.hypot(E[0]-A[0],E[1]-A[1]),D=-(E[1]-A[1])/P,S=(E[0]-A[0])/P,w=p.p.length/3;for(let C of M)for(let y of[A,E]){p.p.push(...b(C,y));let L=g.length>6?[y[0],y[1]-g.cy]:[D,S],R=Math.hypot(...L)||1;for(let z=0;z<3;z++)p.n.push((C[1].getComponent(z)*L[0]+C[2].getComponent(z)*L[1])/R)}for(let C=0;C<M.length-1;C++){let y=w+C*2;p.i.push(y,y+2,y+1,y+1,y+2,y+3)}}if(x)for(let _ of[M[0],M[M.length-1]]){let A=p.p.length/3,E=_[1].clone().cross(_[2]);_==M[0]&&E.negate();for(let P of g)p.p.push(...b(_,P)),p.n.push(E.x,E.y,E.z);for(let P=1;P<g.length-1;P++)p.i.push(A,A+P,A+P+1)}},u=(f,m,g=12)=>{let x=Array.from({length:g},(p,M)=>[Math.sin(-M/g*6.283)*f,Math.cos(M/g*6.283)*f+m]);return x.cy=m,x},d=(f,m,g=0)=>[[-f/2,g],[f/2,g],[f/2,g-m],[-f/2,g-m]];for(let f of this.rails){let m=f.pts;if(f.type=="box"?(h("box",m,d(.62,.2,-.012),1),h("top",m,d(.52,.012,0))):f.type=="log"?h("log",m,u(.2,-.2),1):f.type=="ledge"?h("con",m,d(.85,1.6),1):(h("steel",m,u(.095,-.095,16),1),/rail|kink|flatdown|up/.test(f.type)&&h("skirt",m,[[-.045,-.12],[.045,-.12],[.13,-1.35],[-.13,-1.35]],1)),f.type!="ledge"){let g=Math.max(2,Math.round(f.len/4.5));for(let x=0;x<=g;x++){let p=this.railAt(f,Le(x/g,.03,.97)*f.len).p,M=this.base(p.x,p.z);p.y-M>.15&&h(f.type=="log"?"log":"steel",[[p.x,p.y-.08,p.z],[p.x+.001,M-.4,p.z+5e-4]],u(.055,0,9))}}}if(this.park.stairRails){for(let f of this.park.sc)if(f.k=="stairs"){let m=Math.round(f.h/.17);for(let g=0;g<m;g++){let x=(g+.5)/m*f.len,p=f.z+x,M=this.base(f.x,f.z)+(this.base(f.x,f.z+f.len)-this.base(f.x,f.z))*(g+1)/m+.1;h("con",[[f.x,M,p-f.len/m/2],[f.x,M,p+f.len/m/2]],d(f.w-1,.5),1)}}}for(let f in c){let m=new xe;m.setAttribute("position",new Xt(c[f].p,3)),m.setAttribute("normal",new Xt(c[f].n,3)),m.setIndex(c[f].i);let g=new de(m,l[f]);g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,t.add(g)}}buildFlags(){let t=[];for(let a of this.park.sc)if(a.k=="jump")for(let o of[-1,1])t.push([a.x+o*(a.w/2+.5),a.z-.3,0]),t.push([a.x+o*(a.w/2+1.6),a.z+a.T,1]);for(let a=-this.L+20;a<this.L;a+=34)for(let o of[-1,1]){let l=o*(this.hw-9);this.samp(this.mf,l,a)<.4&&t.push([l,a,2])}for(let a of this.rails){let o=a.pts[0];t.push([o[0]+1.5,o[2]-1,1])}if(!t.length||this.mp.every(a=>a<9)&&this.park.sc.length>25)return;let e=new Kt,n=[16730652,1866720,15774720].map(a=>new Ft(a)),s=new zn(new Jn(.018,.026,2.1,6).translate(0,.95,0),Ve(new Ne({color:13280874,roughness:.7})),t.length),r=new zn(new Ji(.55,.34,4,1).translate(.29,1.8,0),Ve(new Ne({color:16777215,roughness:.7,side:Re}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*9.-uTime*8.+instanceMatrix[3].z)*.07*position.x*2.;`)}),t.length);t.forEach(([a,o,l],c)=>{e.makeTranslation(a,this.base(a,o),o),s.setMatrixAt(c,e),r.setMatrixAt(c,e),r.setColorAt(c,n[l])});for(let a of[s,r])a.castShadow=!0,a.frustumCulled=!1,this.g.add(a)}buildBoulders(){this.bl=new Map;let t=5,e=[];for(let c=0;c<t;c++){let h=new Fo(1,3),u=h.attributes.position,d=new N;for(let f=0;f<u.count;f++){d.fromBufferAttribute(u,f);let m=c*9.7,x=.58+(an(d.x*1.3+m+7,d.z*1.3+d.y*1.1+m+7)*.75+an(d.x*3.1+m+d.y*2.3+20,d.z*3.1-d.y*1.7+20)*.3+an(d.x*7+m+d.y*5+40,d.z*7+40)*.1)*.62,p=d.y*x*.78;d.multiplyScalar(x),u.setXYZ(f,Math.round(d.x*4+.2)/4*.35+d.x*.65,p,Math.round(d.z*4)/4*.35+d.z*.65)}h.computeVertexNormals(),e.push(h)}let n=e.map(()=>[]),s=this.id=="ridge"||this.id=="dropside",r=s?17:15,a=this.hw+(s?70:46),o=new Kt,l=new me;for(let c=-this.L+40;c<this.L+60;c+=r)for(let h=-a;h<a;h+=r){let u=Math.round(h/r)+300,d=Math.round(c/r)+300;if(Mn(u,d,21)>(s?.3:.42))continue;let f=h+(Mn(u,d,22)-.5)*r,m=c+(Mn(u,d,23)-.5)*r;if(this.samp(this.mp,f,m)>.12||an(f/40+9,m/40)<.38)continue;let g=this.N,x=Le((f+this.hd)/this.S*g|0,2,g-3),p=Le((m+this.hd)/this.S*g|0,2,g-3),M=0;for(let[P,D]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])M|=this.clr[(p+D)*g+x+P];if(M||this.gy&&Math.abs(f-this.gy(m))<24)continue;let b=.7+Mn(u,d,24)**2.2*3,_=Mn(u,d,25)*t|0,A=this.base(f,m)+b*.02;l.setFromEuler(new xn((Mn(u,d,26)-.5)*.5,Mn(u,d,27)*6.28,(Mn(u,d,28)-.5)*.5)),n[_].push(o.compose(new N(f,A,m),l,new N(b*(1+Mn(u,d,29)*.5),b,b)).clone());let E=(f+1024>>5)*4096+(m+1024>>5);this.bl.has(E)||this.bl.set(E,[]),this.bl.get(E).push([f,A,m,b*.86])}n.forEach((c,h)=>{if(!c.length)return;let u=new zn(e[h],this.bmat,c.length);c.forEach((d,f)=>u.setMatrixAt(f,d)),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,this.g.add(u)})}hitRock(t,e,n){if(!this.bl)return null;for(let s=-1;s<2;s++)for(let r=-1;r<2;r++){let a=this.bl.get(((t+1024>>5)+s)*4096+(n+1024>>5)+r);if(a)for(let o of a){let l=o[0]-t,c=o[2]-n;if(l*l+c*c<o[3]*o[3]&&e<o[1]+o[3]*.62)return[l,c]}}return null}buildPads(){let t=[];for(let o of this.towers||[])for(let l of o[5]?[-2.55,2.55]:[0])t.push([o[0]+Math.cos(o[4])*l,o[2]-Math.sin(o[4])*l,o[5]?.3:.52]);for(let[o,l]of this.park.lamps||[])t.push([o,l,.24]);if(t.length){let o=new Jn(1,1,2.1,14).translate(0,1.05,0),l=new zn(o,Ve(new Ne({color:13638164,roughness:.55})),t.length),c=new Kt;t.forEach(([h,u,d],f)=>{c.makeScale(d,1,d).setPosition(h,this.base(h,u)-.15,u),l.setMatrixAt(f,c)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.g.add(l)}if(this.mp.every(o=>o<9)||this.park.sc.length&&this.id=="dropside"||this.id=="ridge")return;let e=[],n=[],s=[];for(let o of[-1,1]){let l=0,c=!1;for(let h=-this.L+30;h<this.L*.8;h+=3){let u=o*(this.hw-4+Math.sin(h*.05)*2),d=this.base(u,h),f=Math.floor((h+this.L)/90)%3==2,m=e.length/3;if(f||this.samp(this.mf,u,h)>.5){c=!1;continue}e.push(u,d-.1,h,u,d+1.25,h),n.push(l,0,l,1),l+=3,c&&s.push(m-2,m-1,m,m,m-1,m+1),c=!0}}if(!s.length)return;let r=new xe;r.setAttribute("position",new Xt(e,3)),r.setAttribute("uv",new Xt(n,2)),r.setIndex(s),r.computeVertexNormals();let a=new de(r,Ve(new Ne({color:15222812,roughness:.8,side:Re,defines:{USE_UV:""}}),o=>{o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>","{vec2 q=fract(vec2(vUv.x*9.,vUv.y*11.)),w=fwidth(vec2(vUv.x*9.,vUv.y*11.));float a=max(step(q.x,.24),step(q.y,.24));a=max(a,step(.95,vUv.y));float f=clamp(max(w.x,w.y),0.,1.);if(f<.55?a<.5:fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))<.5)discard;}")}));a.frustumCulled=!1,this.g.add(a)}buildExtras(){this.gy=this.id=="ridge"?e=>34*Math.sin(e/95)+11*Math.sin(e/41+1):null,this.buildFlags(),this.buildPads(),this.buildBoulders(),this.lampP=[];let t=this.park.lamps||[];if(t.length){let e=[],n=[];for(let[o,l]of t){let c=this.base(o,l),h=this.park.stairRails?5.4:9;this.lampP.push(new N(o-Math.sign(o)*.9,c+h-.35,l));let u=-Math.sign(o)||1,d=!this.park.stairRails;if(e.push(new Jn(d?.09:.06,d?.16:.1,h+1,10).translate(o,c+h/2-.5,l)),d){e.push(new Ye(.1,.1,2.7).translate(o+u*.12,c+h,l),new Ye(.1,.1,2.7).translate(o+u*.12,c+h-.62,l));for(let f of[0,1])for(let m=0;m<4;m++){let g=new Ye(.16,.44,.52).rotateZ(-u*.45).translate(o+u*.3,c+h-f*.62,l-.99+m*.66);n.push(g)}e.push(new Ye(.5,.8,.4).translate(o,c+1.1,l))}else e.push(new Ye(1.3,.08,.08).translate(o+u*.55,c+h,l)),n.push(new Ye(.7,.12,.4).translate(o+u*.9,c+h-.08,l))}let s=o=>{let l=[],c=[],h=[];for(let d of o){let f=l.length/3;l.push(...d.attributes.position.array),c.push(...d.attributes.normal.array);for(let m of d.index.array)h.push(m+f)}let u=new xe;return u.setAttribute("position",new Xt(l,3)),u.setAttribute("normal",new Xt(c,3)),u.setIndex(h),u},r=new de(s(e),Ve(new Ne({color:2764081,metalness:.6,roughness:.5})));r.castShadow=!0;let a=this.lampH=new de(s(n),Ve(new Ne({color:8947848,emissive:16767392,emissiveIntensity:0})));for(let o of[r,a])o.frustumCulled=!1,this.g.add(o)}else this.lampH=null;if(this.lake){let[e,n,s,,r]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],a=new de(new pr(s*1.5,64).rotateX(-Math.PI/2),Ve(new Ne({color:401466,roughness:.07,metalness:0,envMapIntensity:1.5}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform sampler2D uBump;uniform float uTime;`).replace("#include <normal_fragment_maps>","{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}")}));a.position.set(e,r,n),this.g.add(a)}}farH(t,e){let n=this.FS,s=this.FN,r=(t/n+.5)*s-.5,a=(e/n+.5)*s-.5,o=Le(Math.floor(r),0,s-2),l=Le(Math.floor(a),0,s-2),c=Le(r-o),h=Le(a-l),u=this.F,d=l*s+o,f=u[d],m=u[d+1],g=u[d+s],x=u[d+s+1],p=(f*(1-c)+m*c)*(1-h)+(g*(1-c)+x*c)*h,M=this.spl(u,s,r,a)*.45+p*.55,b=Math.min(1,Math.hypot(m-f,g-f)/(n/s)*1.15),_=n/49152,A=(E,P)=>1-Math.abs(an(t/E+P,e/E-P)*2-1);return M+b*b*_*((A(310*_,3)-.5)*70+(A(140*_,9)-.5)*40*A(310*_,3)+(A(63*_,1)-.5)*16)}buildFar(){let t=this.FS,e=this.q.farn,n=new Ji(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=t/e,a=this.hd;for(let d=0;d<s.count;d++){let f=s.getX(d),m=s.getZ(d),g=Math.max(Math.abs(f),Math.abs(m)),x;g<a-10?x=this.spl(this.H,this.N,(f+a)*this.k,(m+a)*this.k)-40-r*.6:(x=this.farH(f,m),g<a+r*1.3&&(x=Math.min(x,this.base(Le(f,5-a,a-5),Le(m,5-a,a-5)))-10)),s.setY(d,x)}n.computeVertexNormals();let o=new de(n,this.fmat);o.frustumCulled=!1,this.g.add(o);let l=1024,c=new Float32Array(l*l),h=new Uint8Array(l*l*4),u=t/l;for(let d=0;d<l;d++)for(let f=0;f<l;f++)c[d*l+f]=this.farH((f+.5)*u-t/2,(d+.5)*u-t/2);for(let d=0;d<l;d++)for(let f=0;f<l;f++){let m=d*l+f,g=c[f?m-1:m],x=c[f<l-1?m+1:m],p=c[d?m-l:m],M=c[d<l-1?m+l:m],b=(g-x)/(2*u)*1.15,_=(p-M)/(2*u)*1.15,A=1/Math.hypot(b,1,_);h[m*4]=(b*A*.5+.5)*255,h[m*4+1]=(A*.5+.5)*255,h[m*4+2]=(_*A*.5+.5)*255,h[m*4+3]=255}re.uNrmF.value?.dispose(),re.uNrmF.value=fa(h,l)}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let d=0;d<a;d++)for(let f=0;f<a;f++)o[d*a+f]=this.base(t.x+(f-1)*n,t.z+(d-1)*n);let l=o[a+1];for(let d=0;d<33;d++)for(let f=0;f<33;f++){let m=(d*33+f)*3,g=(d+1)*a+f+1;s[m]=f*n,s[m+1]=o[g]-l,s[m+2]=d*n;let x=o[g-1]-o[g+1],p=o[g-a]-o[g+a],M=1/Math.hypot(x,2*n,p);r[m]=x*M,r[m+1]=2*n*M,r[m+2]=p*M}let c=t.size*.05+1;this.ring.forEach((d,f)=>{let m=(1089+f)*3;for(let g=0;g<3;g++)s[m+g]=s[d*3+g],r[m+g]=r[d*3+g];s[m+1]-=c});let h=new xe;h.setAttribute("position",new Pe(s,3)),h.setAttribute("normal",new Pe(r,3)),h.setIndex(this.index),h.computeBoundingSphere();let u=new de(h,this.mat);u.position.set(t.x,l,t.z),u.receiveShadow=!0,u.castShadow=t.size<=64,u.updateMatrixWorld(),u.matrixAutoUpdate=!1,u.visible=!1,t.mesh=u,this.g.add(u)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let c=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],h=!0;for(let u of c)u.mesh||(h=!1,s.push([o,u]));if(h||e>1e3){for(let u of c)r(u);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,c=r/o,h=a/o,u=this.S/e,d=new Float32Array(512*512);for(let f=0;f<512;f++)for(let m=0;m<512;m++){let g=m*2+.5,x=f*2+.5,p=n[(x|0)*e+(g|0)]+1.5,M=1,b=3;for(;b<420;){let _=g+c*b,A=x+h*b;if(_<0||A<0||_>=e||A>=e)break;let E=p+b*u*l-n[(A|0)*e+(_|0)];if(E<0&&(M=Math.min(M,Le(1+E/(b*u*.035+2))),M<=0))break;b*=1.13}d[f*512+m]=M}this.sh=d,this.traceGI();for(let f=0;f<e;f++)for(let m=0;m<e;m++){let g=Le(m/2-.25,0,510.9),x=Le(f/2-.25,0,510.9),p=g|0,M=x|0,b=g-p,_=x-M,A=M*512+p;s[(f*e+m)*4+3]=255*((d[A]*(1-b)+d[A+1]*b)*(1-_)+(d[A+512]*(1-b)+d[A+513]*b)*_)}re.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),c=new Float32Array(t*t),h=[];for(let d=0;d<8;d++)h.push([Math.cos(d*.7854+.2),Math.sin(d*.7854+.2)]);for(let d=0;d<t;d++)for(let f=0;f<t;f++){let m=(f+.5)*a,g=(d+.5)*a,x=n[(g|0)*e+(m|0)]+1,p=0,M=0;for(let[b,_]of h){let A=0,E=0,P=0;for(let S=2.5;S<170;S*=1.55){let w=m+b*S,C=g+_*S;if(w<0||C<0||w>=e||C>=e)break;let y=(n[(C|0)*e+(w|0)]-x)/(S*o);y>A&&(A=y,E=w,P=C)}let D=A*A/(1+A*A);p+=1-D,D>0&&(M+=D*s[(P>>1)*512+(E>>1)])}l[d*t+f]=p/8,c[d*t+f]=M/8}let u=(d,f,m)=>{let g=Le(f/a-.5,0,t-1.001),x=Le(m/a-.5,0,t-1.001),p=g|0,M=x|0,b=g-p,_=x-M,A=M*t+p;return(d[A]*(1-b)+d[A+1]*b)*(1-_)+(d[A+t]*(1-b)+d[A+t+1]*b)*_};for(let d=0;d<e;d++)for(let f=0;f<e;f++){let m=(d*e+f)*4;r[m+1]=Math.min(255,u(c,f,d)*255*1.6),r[m+3]=u(l,f,d)*255}re.uNrm.value.needsUpdate=!0}initTrees(t){let e=()=>{let C=document.createElement("canvas");return C.width=C.height=256,C},n=e(),s=n.getContext("2d");s.lineCap="round";let r=(()=>{let C=77;return()=>(C=C*16807%2147483647)/2147483647})(),a=(C,y,L,R,z)=>{s.strokeStyle=`rgb(${18+z*26},${34+z*38},${26+z*22})`,s.lineWidth=1.7,s.beginPath(),s.moveTo(C,y),s.lineTo(C+Math.cos(L)*R,y+Math.sin(L)*R),s.stroke()},o=(C,y,L,R)=>{s.strokeStyle="#2b2118",s.lineWidth=2,s.beginPath(),s.moveTo(C,y),s.lineTo(C+Math.cos(L)*R,y+Math.sin(L)*R),s.stroke();for(let z=0;z<R;z+=1.5){let F=C+Math.cos(L)*z,W=y+Math.sin(L)*z;for(let k of[-1,1])a(F,W,L+k*(.75+r()*.4),7+r()*6,r())}};s.strokeStyle="#33261a",s.lineWidth=5,s.beginPath(),s.moveTo(128,254),s.lineTo(128,16),s.stroke();for(let C=246;C>14;C-=11)for(let y of[-1,1]){let L=Math.min(112,(C+8)*.62)*(.75+r()*.3)*(C>215?.6:1);o(128,C,-Math.PI/2+y*(.95+r()*.15),L)}s.globalCompositeOperation="source-atop";for(let C=0;C<420;C++){let y=r()*256,L=r()*256,R=4+r()*13,z=s.createRadialGradient(y,L,0,y,L,R);z.addColorStop(0,`rgba(236,243,250,${.55+r()*.4})`),z.addColorStop(1,"rgba(236,243,250,0)"),s.fillStyle=z,s.fillRect(y-R,L-R,2*R,2*R)}let l=new bs(n);l.colorSpace=rn,l.anisotropy=8;let c=[],h=[],u=[],d=[],f=[],m=(C,y,L,R,z,F,W)=>{let k=c.length/3;for(let q of[C,y,L,R])c.push(q.x,q.y,q.z);for(let q=0;q<4;q++)h.push(z[q].x,z[q].y,z[q].z),d.push(...W);u.push(...F),f.push(k,k+1,k+2,k+2,k+1,k+3)},g=(C,y,L)=>new N(C,y,L);for(let C=0;C<6;C++){let y=C/6*6.283,L=(C+1)/6*6.283,R=.0135;m(g(Math.cos(y)*R,-.08,Math.sin(y)*R),g(Math.cos(L)*R,-.08,Math.sin(L)*R),g(Math.cos(y)*.003,.96,Math.sin(y)*.003),g(Math.cos(L)*.003,.96,Math.sin(L)*.003),[g(Math.cos(y),0,Math.sin(y)),g(Math.cos(L),0,Math.sin(L)),g(Math.cos(y),0,Math.sin(y)),g(Math.cos(L),0,Math.sin(L))],[.49,.02,.51,.02,.49,.5,.51,.5],[.45,.33,.25])}let x=19;for(let C=0;C<x;C++){let y=C/(x-1),L=.11+y*.845+(r()-.5)*.02,R=(.185*Math.pow(1-y,.72)*(y<.12?.72:1)+.02)*(.62+r()*.62),z=Math.round(6.4-y*2+r()*1.4);for(let F=0;F<z;F++){let W=(F+r()*.5)/z*6.283+C*2.4,k=Math.cos(W),q=Math.sin(W),et=R*.5,nt=R*(.55-y*.62+r()*.12),ot=R*(.62+r()*.72),ht=-q*et,V=k*et,Q=(r()-.5)*.03,ft=g(k*.004,L,q*.004),it=g(k*ot*.55,L-nt*.35,q*ot*.55),pt=g(k*ot,L-nt,q*ot),ut=g(ht,Q,V),lt=g(k*.4,.8,q*.4).normalize(),bt=g(k*.75,.6,q*.75).normalize(),dt=.5+.5*y,Ut=[dt*.55,dt*.55,dt*.55],B=g(0,-et*.38,0),It=(Tt,U)=>[Tt.clone().addScaledVector(ut,U).add(B.clone().multiplyScalar(U)),Tt.clone(),Tt.clone().addScaledVector(ut,-U).add(B.clone().multiplyScalar(U))],Gt=It(ft,.8),ee=It(it,1),Lt=It(pt,.9),ne=c.length/3;[[Gt,0,lt,Ut],[ee,.5,bt,[.85*dt+.15,.85*dt+.15,.85*dt+.15]],[Lt,1,bt,[1.15,1.15,1.15]]].forEach(([Tt,U,T,Y])=>Tt.forEach((st,ct)=>{c.push(st.x,st.y,st.z),h.push(T.x,T.y,T.z),u.push(ct/2,U),d.push(...Y)}));for(let Tt=0;Tt<2;Tt++)for(let U=0;U<2;U++){let T=ne+Tt*3+U;f.push(T,T+3,T+1,T+1,T+3,T+4)}}}let p=new xe;p.setAttribute("position",new Xt(c,3)),p.setAttribute("normal",new Xt(h,3)),p.setAttribute("uv",new Xt(u,2)),p.setAttribute("color",new Xt(d,3)),p.setIndex(f);let M=256,b=new Xe(M,M*2,{generateMipmaps:!0,minFilter:pi}),_=new Ms,A=new Zn({map:l,vertexColors:!0,alphaTest:.3,side:Re}),E=new de(p,A);_.add(E);let P=new Ki(-.26,.26,1,-.02,.1,10);P.position.z=5;let D=t.getClearColor(new Ft),S=t.getClearAlpha();t.setClearColor(2767412,0),t.setRenderTarget(b),t.clear(),t.render(_,P),t.setRenderTarget(null),t.setClearColor(D,S),this.nearMat=Ve(new Ne({alphaToCoverage:!this.q.L?.ssr,map:l,vertexColors:!0,alphaTest:.38,side:Re,roughness:.85}),C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}`).replace("#include <project_vertex>","#include <project_vertex>"),C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}").replace("#include <common>",`#include <common>
uniform float uNear;`)}),this.near=new zn(p,this.nearMat,this.q.near),this.near.castShadow=!0,this.near.receiveShadow=!0,this.near.frustumCulled=!1,this.near.userData.keep=1,this.near.customDepthMaterial=new fr({depthPacking:Zo,map:l,alphaTest:.38,side:Re});let w=new Ji(1,1,1,1);this.pg=w,this.bbMat=Ve(new Ne({alphaToCoverage:!this.q.L?.ssr,map:b.texture,alphaTest:.33,roughness:.9,side:Re}),C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;`).replace("#include <beginnormal_vertex>","vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);").replace("#include <begin_vertex>","float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;"),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;uniform float uNear;`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;`)}),this.bbD=new fr({depthPacking:Zo,map:b.texture,alphaTest:.33,side:Re}),this.bbD.onBeforeCompile=C=>{Object.assign(C.uniforms,re),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;`).replace("#include <begin_vertex>","vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;")},this.nearPos=new N(1e9,0,0)}cell(t,e){let n=t*64+e,s=this.cells.get(n);if(s)return s;let r=128,a=-this.hd+t*r,o=-this.hd+e*r,l=this.q.tstep,c=Math.floor(r/l),h=[],u=-1e9,d=1e9;for(let f=0;f<c;f++)for(let m=0;m<c;m++){let g=t*c+m,x=e*c+f,p=a+(m+.15+Mn(g,x,1)*.7)*l,M=o+(f+.15+Mn(g,x,2)*.7)*l,b=this.samp(this.mf,p,M);if(b<.1||Mn(g,x,3)>b*(.35+.75*an(p/34,M/34)))continue;let _=this.N,A=Le((p+this.hd)/this.S*_|0,0,_-1),E=Le((M+this.hd)/this.S*_|0,0,_-1);if(this.clr[E*_+A]||this.mp[E*_+A]>60)continue;let P=this.grad(p,M);if(P[0]*P[0]+P[1]*P[1]>1.3)continue;let D=this.base(p,M),S=Le((re.uTreeY.value-D)/220+.35,.35,1);h.push(p,D-.15,M,(6+Mn(g,x,4)**1.5*13)*S),u=Math.max(u,D),d=Math.min(d,D)}if(s={a:new Float32Array(h),n:h.length/4,mesh:null},s.n){let f=new qo;f.index=this.pg.index,f.setAttribute("position",this.pg.attributes.position),f.setAttribute("normal",this.pg.attributes.normal),f.setAttribute("uv",this.pg.attributes.uv),f.setAttribute("ins",new dr(s.a,4)),f.instanceCount=s.n,f.boundingSphere=new Nn(new N(a+64,(u+d)/2+8,o+64),100+(u-d)/2);let m=new de(f,this.bbMat);m.receiveShadow=!1,m.castShadow=!0,m.customDepthMaterial=this.bbD,m.matrixAutoUpdate=!1,this.g.add(m),s.mesh=m}return this.cells.set(n,s),s}updateTrees(t){if(!this.near)return;this.near.parent||this.g.add(this.near);let e=this.q.far,n=128,s=this.S/n,r=(t.x+this.hd)/n,a=(t.z+this.hd)/n,o=Math.ceil(e/n),l=0,c=this.boot?1e9:2,h=[];for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=Math.hypot(d+.5-r,u+.5-a)*n,m=d*64+u,g=this.cells.get(m);f<e?g?g.mesh&&(g.mesh.visible=!0,g.mesh.geometry.instanceCount=f>700?Math.ceil(g.n*.6):g.n):h.push([f,d,u]):g?.mesh&&(g.mesh.visible=!1)}h.sort((u,d)=>u[0]-d[0]);for(let[,u,d]of h){if(l++>=c)break;this.cell(u,d)}if(this.nearPos.distanceTo(t)>6||l){this.nearPos.copy(t);let u=[],d=re.uNear.value+7;for(let b=Math.floor(a-1);b<=a+1;b++)for(let _=Math.floor(r-1);_<=r+1;_++){if(_<0||b<0||_>=s||b>=s)continue;let A=this.cells.get(_*64+b);if(A)for(let E=0;E<A.n;E++){let P=Math.hypot(A.a[E*4]-t.x,A.a[E*4+2]-t.z);P<d&&u.push([P,A.a,E*4])}}u.sort((b,_)=>b[0]-_[0]);let f=new Kt,m=new me,g=new N(0,1,0),x=new N,p=new N,M=Math.min(u.length,this.q.near);for(let b=0;b<M;b++){let[,_,A]=u[b],E=_[A+3];m.setFromAxisAngle(g,_[A]*7.3),f.compose(x.set(_[A],_[A+1],_[A+2]),m,p.set(E*1.05,E,E*1.05)),this.near.setMatrixAt(b,f)}this.near.count=M,this.near.instanceMatrix.needsUpdate=!0}}hitTree(t,e,n,s){let r=Math.floor((t+this.hd)/128),a=Math.floor((n+this.hd)/128);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.cells.get(o*64+l);if(!c||o<0||l<0)continue;let h=c.a;for(let u=0;u<h.length;u+=4){let d=h[u]-t,f=h[u+2]-n;if(d*d+f*f<s*s&&e<h[u+1]+h[u+3]*.75)return[d,f]}}return null}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),c=r*o+a*l,h=-r*l+a*o;if(Math.abs(c)<s[2]/2+.3&&Math.abs(h)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildVillage(){let t=[],e=[],n=[],s=[],r=[],a=f=>new Ft(f).toArray(),o=[7029798,8213040,4993568,9071178,13616306,12102296].map(a),l=[.93,.95,.98],c=(f,m,g,x)=>{let p=t.length/3,M=new N(...f[1]).sub(new N(...f[0])),b=new N(...f[3]).sub(new N(...f[0])),_=M.cross(b).normalize();for(let A of f)t.push(...A),e.push(_.x,_.y,_.z),n.push(...m);s.push(0,0,g,0,g,x,0,x),r.push(p,p+1,p+2,p,p+2,p+3)};if(this.b.forEach((f,m)=>{let[g,x,p,M,b,_]=f;_||(_=Math.min(p,M)>25?10:6.5);let A=Math.cos(b),E=Math.sin(b),P=(ut,lt,bt)=>[g+ut*A-lt*E,bt,x+ut*E+lt*A],D=1e9,S=-1e9;for(let[ut,lt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let bt=P(ut*p/2,lt*M/2,0),dt=this.base(bt[0],bt[2]);D=Math.min(D,dt),S=Math.max(S,dt)}let w=D-1,C=Math.max(D+_,S+2.6),y=o[Math.floor(Mn(m,3)*6)],L=p/2,R=M/2,z=p>=M,F=Math.min((z?M:p)*.28,6);f.top=C+F;let W=C-w,k=P(-L,-R,w),q=P(L,-R,w),et=P(L,R,w),nt=P(-L,R,w),ot=ut=>[ut[0],C,ut[2]];c([q,k,ot(k),ot(q)],y,p,W),c([et,q,ot(q),ot(et)],y,M,W),c([nt,et,ot(et),ot(nt)],y,p,W),c([k,nt,ot(nt),ot(k)],y,M,W);let ht=.9,V=C-.25,Q=C+F,ft=.45,it=(ut,lt)=>{let bt=(dt,Ut,B)=>P(dt,Ut,B+ut);if(z){let dt=L+ht,Ut=R+ht;c([bt(dt,-Ut,V),bt(-dt,-Ut,V),bt(-dt,0,Q),bt(dt,0,Q)],lt,0,0),c([bt(-dt,Ut,V),bt(dt,Ut,V),bt(dt,0,Q),bt(-dt,0,Q)],lt,0,0)}else{let dt=R+ht,Ut=L+ht;c([bt(-Ut,-dt,V),bt(-Ut,dt,V),bt(0,dt,Q),bt(0,-dt,Q)],lt,0,0),c([bt(Ut,dt,V),bt(Ut,-dt,V),bt(0,-dt,Q),bt(0,dt,Q)],lt,0,0)}};it(0,[.13,.1,.08]),it(ft,l);let pt=(ut,lt,bt,dt)=>{c([ut,lt,bt,bt],dt,0,0)};if(z)for(let ut of[-1,1]){let lt=P(ut*L,-R,C),bt=P(ut*L,R,C),dt=P(ut*L,0,Q);ut>0?pt(bt,lt,dt,y):pt(lt,bt,dt,y)}else for(let ut of[-1,1]){let lt=P(-L,ut*R,C),bt=P(L,ut*R,C),dt=P(0,ut*R,Q);ut>0?pt(lt,bt,dt,y):pt(bt,lt,dt,y)}if(z)for(let ut of[-1,1]){let lt=P(-L-ht,ut*(R+ht),V),bt=P(L+ht,ut*(R+ht),V),dt=Ut=>[Ut[0],Ut[1]+ft,Ut[2]];ut>0?c([lt,bt,dt(bt),dt(lt)],l,0,0):c([bt,lt,dt(lt),dt(bt)],l,0,0)}else for(let ut of[-1,1]){let lt=P(ut*(L+ht),-R-ht,V),bt=P(ut*(L+ht),R+ht,V),dt=Ut=>[Ut[0],Ut[1]+ft,Ut[2]];ut>0?c([bt,lt,dt(lt),dt(bt)],l,0,0):c([lt,bt,dt(bt),dt(lt)],l,0,0)}}),!t.length)return;let h=new xe;h.setAttribute("position",new Xt(t,3)),h.setAttribute("normal",new Xt(e,3)),h.setAttribute("color",new Xt(n,3)),h.setAttribute("wuv",new Xt(s,2)),h.setIndex(r);let u=Ve(new Ne({vertexColors:!0,roughness:.85,side:Re}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=wuv;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}`)}),d=new de(h,u);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,this.g.add(d)}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let M of this.lifts){let b=M.c||"",_=b=="cable_car",A=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(b);if(/magic|rope|zip|goods/.test(b))continue;let E=[];if(this.each(M.p,8,(L,R)=>E.push([L,R])),E.length<8)continue;let P=_?60:A?8:12,D=_?22:A?6:11,S=[];for(let L=0;L<E.length;L+=P)S.push(L);S[S.length-1]!=E.length-1&&S.push(E.length-1);let w=S.map(L=>this.base(...E[L])+D),C=[];for(let L=0;L<S.length-1;L++){let R=S[L],z=S[L+1],F=0;for(let W=R;W<=z;W++){let k=(W-R)/(z-R);F=Math.max(F,this.base(...E[W])+5-(w[L]*(1-k)+w[L+1]*k-k*(1-k)*(z-R)*.35))}w[L]+=F*.5,w[L+1]+=F*.6}for(let L=0;L<S.length-1;L++){let R=S[L],z=S[L+1];for(let F=R;F<z;F++){let W=(F-R)/(z-R);C.push(new N(E[F][0],w[L]*(1-W)+w[L+1]*W-W*(1-W)*(z-R)*.35,E[F][1]))}}if(!_){let L=C.length,R=A?3.7:3;for(let z=0;z<6;z++){let F=kn(0,6,z);for(let W of[z,L-1-z]){let k=C[W],q=this.base(k.x,k.z)+R;k.y=q+(k.y-q)*F}}w[0]=this.base(...E[0])+R+.3,w[w.length-1]=this.base(...E[E.length-1])+R+.3}S.forEach((L,R)=>{let z=Math.min(L,E.length-2),F=Math.atan2(E[z+1][0]-E[z][0],E[z+1][1]-E[z][1]),W=this.base(...E[L]);t.push([E[L][0],W,E[L][1],w[R]-W,F,A])});let y=_?4:2.2;for(let L of[-1,1])for(let R=0;R<C.length-1;R++){let z=C[R],F=C[R+1],W=F.x-z.x,k=F.z-z.z,q=Math.hypot(W,k)||1;e.push(z.x+k/q*y*L,z.y,z.z-W/q*y*L,F.x+k/q*y*L,F.y,F.z-W/q*y*L)}A?this.tl.push({path:C,wd:y,len:C.length,n:Math.floor(C.length/2.2)}):this.lf.push({path:C,wd:y,gap:_?1e4:/chair/.test(b)?3:8,cabin:!/chair/.test(b),len:C.length})}if(!t.length)return;let n=Ve(new Ne({color:8226188,metalness:.7,roughness:.45})),s=new zn(new Jn(.28,.45,1,10),n,t.length*2),r=new zn(new Ye(5.4,.35,.5),n,t.length),a=new Kt,o=new me,l=new N(0,1,0);t.forEach((M,b)=>{o.setFromAxisAngle(l,M[4]);for(let _ of[0,1]){let A=M[5]?_?2.55:-2.55:0,E=M[5]?.5:1;a.compose(new N(M[0]+Math.cos(M[4])*A,M[1]+M[3]/2-1+(_&&!M[5]?-500:0),M[2]-Math.sin(M[4])*A),o,new N(E,M[3]+2.4,E)),s.setMatrixAt(b*2+_,a)}a.compose(new N(M[0],M[1]+M[3]+.2,M[2]),o,new N(1,1,1)),r.setMatrixAt(b,a)});for(let M of[s,r])M.frustumCulled=!1,M.castShadow=!0,this.g.add(M);this.towers=t;let c=new xe;c.setAttribute("position",new Xt(e,3));let h=new Io(c,Ve(new na({color:1711392})));h.frustumCulled=!1,this.g.add(h);let u=M=>{let b=[],_=[],A=[],E=[];for(let[D,S]of M){let w=b.length/3,C=new Ft(S);b.push(...D.attributes.position.array),_.push(...D.attributes.normal.array);for(let y=0;y<D.attributes.position.count;y++)A.push(C.r,C.g,C.b);for(let y of D.index.array)E.push(y+w)}let P=new xe;return P.setAttribute("position",new Xt(b,3)),P.setAttribute("normal",new Xt(_,3)),P.setAttribute("color",new Xt(A,3)),P.setIndex(E),P},d=(M,b,_,A,E,P)=>new Ye(M,b,_).translate(A,E,P),f=u([[d(.08,1.9,.08,0,-.95,0),3355443],[d(1.75,.75,1.9,0,-3.35,0),12855324],[d(1.7,1,1.85,0,-2.5,0),791576],[d(1.8,.14,1.95,0,-1.95,0),15331058]]),m=u([[d(.09,1.35,.09,0,-.7,0),9080982],[d(.34,.3,.26,0,-.08,0),6120296],[d(2.5,.1,.1,0,-1.38,-.02),9080982],[d(.08,1.35,.08,-1.22,-2,-.05),9080982],[d(.08,1.35,.08,1.22,-2,-.05),9080982],[d(2.4,.1,.52,0,-2.62,.1),1447964],[d(2.4,.62,.09,0,-2.24,-.17),1447964],[d(2.5,.06,.06,0,-2.3,.42),9080982],[d(.06,.06,.62,-1.22,-2.3,.12),9080982],[d(.06,.06,.62,1.22,-2.3,.12),9080982],[d(.05,.62,.05,0,-2.66,.5),9080982],[d(1.5,.05,.05,0,-2.98,.52),9080982]]),g=Ve(new Ne({vertexColors:!0,roughness:.3,metalness:.2}));this.tl.length&&(this.tb=new zn(u([[d(.05,3.6,.05,0,-1.8,0),15250432],[d(.26,.34,.26,0,-.25,0),2105893],[d(1.15,.07,.07,0,-3.6,0),2105893]]),g,this.tl.reduce((M,b)=>M+b.n*2,0)),this.tb.frustumCulled=!1,this.tb.castShadow=!0,this.g.add(this.tb));let x=0,p=0;for(let M of this.lf){let b=Math.min(70,Math.max(1,Math.floor(M.len/M.gap)));M.n=b,M.cabin?x+=b*2:p+=b*2}this.cab=new zn(f,g,Math.max(1,x)),this.chr=new zn(m,g,Math.max(1,p));for(let M of[this.cab,this.chr])M.frustumCulled=!1,M.castShadow=!0,this.g.add(M)}liftPos(t,e,n,s){let r=re.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],c=t.path[o+1],h=c.x-l.x,u=c.z-l.z,d=Math.hypot(h,u)||1,f=new N().lerpVectors(l,c,a-o);return f.x+=u/d*t.wd*n,f.z-=h/d*t.wd*n,{p:f,yaw:Math.atan2(h*n,u*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let c=this.liftPos(a,l,o,r),h=c.p.y-(r?3.6:2.55)-t.y;if(c.left<8||h>2.2||h<-2)continue;let u=Math.hypot(c.p.x-t.x,c.p.z-t.z);u<n&&(n=u,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let c=0,h=new Kt,u=new me,d=new N(0,1,0),f=new N(1,1,1),m=re.uTime.value*.42;for(let g of this.tl)for(let x=0;x<g.n;x++)for(let p of[-1,1]){let M=((x/g.n*(g.len-2)+m*p)%(g.len-2)+g.len-2)%(g.len-2),b=M|0,_=g.path[b],A=g.path[b+1],E=A.x-_.x,P=A.z-_.z,D=Math.hypot(E,P)||1,S=new N().lerpVectors(_,A,M-b);S.x+=P/D*g.wd*p,S.z-=E/D*g.wd*p,u.setFromAxisAngle(d,Math.atan2(E*p,P*p)),h.compose(S,u,f),this.tb.setMatrixAt(c++,h)}this.tb.instanceMatrix.needsUpdate=!0}let n=new Kt,s=new me,r=new N(0,1,0),a=new N(1,1,1),o=new N,l=re.uTime.value*.5;for(let c of this.lf)for(let h=0;h<c.n;h++)for(let u of[-1,1]){let d=((h/c.n*(c.len-2)+l*u)%(c.len-2)+c.len-2)%(c.len-2),f=d|0,m=c.path[f],g=c.path[f+1],x=g.x-m.x,p=g.z-m.z,M=Math.hypot(x,p)||1;o.lerpVectors(m,g,d-f),o.x+=p/M*c.wd*u,o.z-=x/M*c.wd*u,s.setFromAxisAngle(r,Math.atan2(x*u,p*u)),n.compose(o,s,a),c.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};var Od="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Vd=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,il=class extends Fn{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new Xe(4,4,{count:2,type:_n,depthBuffer:!1}),this.black=new Qi(new Uint8Array([255,255,255,255]),1,1),this.black.needsUpdate=!0;let n=()=>({tD:{value:null},tC:{value:null},P:{value:new Kt},uR:{value:new _t}});this.a=new ke({glslVersion:Qr,depthTest:!1,depthWrite:!1,defines:{AO:e.ao,VOL:e.vol},uniforms:{...n(),...re,VI:{value:new Kt},sV:{value:new N},cam:{value:new N},S0:{value:null},S1:{value:null},M0:{value:new Kt},M1:{value:new Kt},uDen:{value:.001},uVC:{value:new Ft}},vertexShader:Od,fragmentShader:Vd+`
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
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`}),this.b=new ke({glslVersion:Qr,depthTest:!1,depthWrite:!1,defines:{SSR:e.ssr},uniforms:{...n(),t0:{value:null},t1:{value:null},hR:{value:new _t},uK:{value:1}},vertexShader:Od,fragmentShader:Vd+`
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`}),this.q=new ts(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let l of[r,a])l.tD.value=n.depthTexture,l.tC.value=n.texture,l.P.value.copy(s.projectionMatrix);r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.VI.value.copy(s.matrixWorld),r.cam.value.copy(s.position),r.sV.value.copy(re.uSun.value).transformDirection(s.matrixWorldInverse);let o=this.lights;r.S0.value=o[0].shadow.map?.texture||this.black,r.S1.value=o[1].shadow.map?.texture||this.black,r.M0.value.copy(o[0].shadow.matrix),r.M1.value.copy(o[1].shadow.matrix),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.textures[0],a.t1.value=this.rt.textures[1],this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var ru={blending:Hh,blendSrc:$r,blendDst:Jr,blendSrcAlpha:Gh,blendDstAlpha:Wh},Yt=(i,t,e)=>new N(i,t,e),su=(i,t=0,e=1)=>i<t?t:i>e?e:i,Es=.185,da=.095,Mr=[["hips",Yt(0,.9,0),Yt(0,1.12,0),Yt(0,0,1)],["chest",Yt(0,1.12,0),Yt(0,1.46,0),Yt(0,0,1)],["head",Yt(0,1.5,0),Yt(0,1.72,0),Yt(0,0,1)]];for(let i of[1,-1])Mr.push(["ua",Yt(Es*i,1.42,0),Yt((Es+.2)*i,1.21,0),Yt(0,0,1)],["la",Yt((Es+.2)*i,1.21,0),Yt((Es+.385)*i,1.025,.02),Yt(0,0,1)],["ha",Yt((Es+.385)*i,1.025,.02),Yt((Es+.47)*i,.94,.03),Yt(0,0,1)],["th",Yt(da*i,.9,0),Yt((da+.025)*i,.5,.02),Yt(0,0,1)],["sh",Yt((da+.025)*i,.5,.02),Yt((da+.03)*i,.1,-.01),Yt(0,0,1)]);var Wd=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new Kt().makeBasis(n,s,e)},Fv=Mr.map(i=>Wd(i[2].clone().sub(i[1]),i[3]).invert()),qd={};async function Xd(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new xe,l=new Int16Array(t,s+a.p,a.nv*3),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;o.setAttribute("position",new Pe(c,3)),o.setAttribute("normal",new Pe(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new Pe(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new Pe(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new Pe(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new Pe(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}qd[i]=r}))}var rl=[1052948,3816771,9278104,15657696,7031349,12159573,8134436,13647914,15239470,15319610,5008188,2050618,2781071,2047898,5913478,14256808],ma={gear:["Skis","Snowboard"],top:["Hoodie","Knit","Tee and thermal"],pants:["Cargo","Denim","Camo","Cord"],head:["Beanie","Helmet","No hat"],eye:["Shades","Goggles","None"],skis:["Black","Stripes","Flame","Wood"]},al=[{n:"Blackout",top:0,tc:0,ac:3,pants:1,pc:12,head:0,hc:0,eye:0,skis:0},{n:"Woodland",top:0,tc:0,ac:9,pants:2,pc:10,head:0,hc:10,eye:0,skis:0},{n:"Knitwear",top:1,tc:2,ac:3,pants:0,pc:4,head:0,hc:12,eye:2,skis:1},{n:"Skate dad",top:2,tc:1,ac:3,pants:1,pc:13,head:2,hc:4,eye:0,skis:3},{n:"Contest",top:0,tc:7,ac:0,pants:0,pc:0,head:1,hc:3,eye:1,skis:2},{n:"Lavender",top:0,tc:14,ac:3,pants:3,pc:5,head:0,hc:9,eye:0,skis:1}];function Hd(i){let e=i?1.56:1.78,n=[],s=[],r=[],a=[];for(let c=0;c<=44;c++){let h=c/44,u=(h-.47)*e,d=Math.abs(h-.5)*2,f=i?.124+.026*d*d:.053+.013*d*d;f*=Math.pow(su(Math.min(h,1-h)/(i?.13:.075)),.5)*.96+.04;let m=Math.max(0,(h-.84)/.16),g=Math.max(0,(.16-h)/.16),x=.15*Math.pow(m,1.9)+.145*Math.pow(g,1.9)+.012*(1-d*d);for(let[p,M]of[[-1,1],[1,1],[1,-1],[-1,-1]])n.push(p*f,x+(M>0?.014:0),u),r.push(p*.5+.5,M>0?h:-1)}let o=[];for(let c=0;c<44;c++)for(let h=0;h<4;h++){let u=c*4+h,d=c*4+(h+1)%4,f=u+4,m=d+4;a.push(u,f,d,d,f,m)}let l=new xe;return l.setAttribute("position",new Xt(n,3)),l.setAttribute("uv",new Xt(r,2)),l.setIndex(a),l=l.toNonIndexed(),l.computeVertexNormals(),l}var iu=null;function kv(){if(iu)return iu;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),iu=new bs(i)}var Gd=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},br=class{constructor(t=0,e=!1){let n=qd[e?"rider_lo":"rider"];this.root=new dn,this.bones=Mr.map(()=>{let D=new ea;return this.root.add(D),D});let s=Mr.map(D=>new Kt().makeTranslation(-D[1].x,-D[1].y,-D[1].z));this.uj={value:new Ft},this.up={value:new Ft},this.ua={value:new Ft},this.uf={value:0},this.us={value:new _t};let r=Ve(new Ne({roughness:.8,envMapIntensity:.95}),D=>{Gd(".6",!0,"uniform vec3 cJ,cP,cA;uniform vec2 uSty;uniform sampler2D tBack;")(D),Object.assign(D.uniforms,{cJ:this.uj,cP:this.up,cA:this.ua,uFlap:this.uf,uSty:this.us,tBack:{value:kv()}}),D.fragmentShader=D.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   normal=normalize(normal+vec3((b1.xy-.5)*.20+(wv.xy-.5)*.22,0.)+bn*.55*(1.-glove)*smoothstep(9.,2.5,length(vViewPosition)));}`)}),a=this.body=new Eo(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new Co(this.bones,s),new Kt);let o={value:0},l=(D,S=.5,w=0,C=".25")=>Ve(new Ne({color:D,roughness:S,metalness:w}),y=>{Gd(C,!1)(y),y.uniforms.uFlap=o}),c=(D,S=.5,w=0)=>Ve(new Ne({color:D,roughness:S,metalness:w}));this.accent=l(16777215,.55),this.acc2=c(16777215,.35);let h=(D,S,w,C=0,y=0,L=0)=>{let R=new de(S,w);return R.position.set(C,y,L),R.castShadow=!0,R.receiveShadow=!0,D.add(R),R},u=this.head=new dn;this.root.add(u);let d=l(1184534,.55),f=c(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let m=l(16742946,.05,1),g=l(723725,.08,.6);m.envMapIntensity=1.7,g.envMapIntensity=1.4,this.skin=l(12156767,.55,0,".4"),this.hair=l(3810327,.75,0,".5"),this.knit=l(2236962,.95,0,".8");let x=this.hm={};for(let[D,S]of[["face",this.skin],["hair",this.hair],["beanie",this.knit],["helmet",this.helm],["pads",d],["buff",this.buff],["strap",this.accent],["frame",d],["lens",m],["shades",g]])x[D]=h(u,n[D],S);this.flex={value:new _t},this.fv=new _t,this.skis=[],this.boots=[],this.skP=[],this.bdP=[];let p=document.createElement("canvas");p.width=64,p.height=1024,this.cv=p,this.skTex=new bs(p),this.skTex.colorSpace=rn,this.skTex.anisotropy=8,this.flex={value:new _t},this.fv=new _t;let M=Ve(new Ne({map:this.skTex,roughness:.5}),D=>{D.uniforms.uFx=this.flex,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uFx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}`)}),b=Hd(1),_=Hd(),A=this.boot=l(2303531,.34),E=l(12830925,.28,.95),P=c(12107202,.3,.9);for(let D of[1,-1]){let S=new dn;this.root.add(S);let w=S.children.length;h(S,_,M),h(S,new Ye(.062,.016,.34),f,0,.026,-.01),h(S,new ra(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),h(S,new Ye(.046,.03,.06),f,0,.04,.196),h(S,new Ye(.05,.026,.05),P,0,.066,.15),h(S,new ra(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),h(S,new Ye(.046,.05,.058),f,0,.046,-.196),h(S,new Ye(.03,.018,.085),f,0,.102,-.205).rotation.x=.35;for(let y=w;y<S.children.length;y++)this.skP.push(S.children[y]);if(D>0){this.bdP.push(h(S,b,M));for(let y of[-1,1]){this.bdP.push(h(S,new Ye(.2,.022,.14),f,0,.036,y*.25));let L=h(S,new Oo(.085,.012,6,14,Math.PI*1.15),f,.055,.12,y*.25);L.rotation.set(0,Math.PI/2,.2),this.bdP.push(L)}}let C=new dn;this.root.add(C),h(C,n.shell,A),h(C,n.sole,d),h(C,n.buckle,E),this.boots.push(C),this.skis.push(S)}this.poles=[1,-1].map(()=>{let D=new dn;return this.root.add(D),h(D,new Jn(.008,.005,1.12,8).translate(0,-.5,0),P),h(D,new Jn(.015,.013,.13,10),f,0,.02,0),h(D,new Jn(.043,.03,.012,14),this.acc2,0,-.97,0),D}),this.pose=null,this.setFit(t),this.hv=[Yt(0,0,0),Yt(0,0,0)]}setFit(t){this.bd=t.gear==1;for(let h of this.skP)h.visible=!this.bd;for(let h of this.bdP)h.visible=this.bd;for(let h of this.poles)h.visible=!this.bd;let e=h=>rl[h];this.uj.value.set(e(t.tc)),this.up.value.set(e(t.pc)),this.ua.value.set(e(t.ac)),this.us.value.set(t.top,t.pants),this.knit.color.set(e(t.hc)),this.helm.color.set(e(t.hc)),this.hair.color.set(t.head==2?e(t.hc):2890256),this.accent.color.set(e(t.ac)),this.acc2.color.set(2764082),this.buff.color.set(e(t.pc)).lerp(new Ft(2236962),.4);let n=this.hm;n.beanie.visible=t.head==0,n.helmet.visible=n.pads.visible=t.head==1,n.hair.visible=t.head!=1,n.buff.visible=t.head==1,n.shades.visible=t.eye==0,n.frame.visible=n.lens.visible=n.strap.visible=t.eye==1;let s=t.head==1?1:t.head==0?.945:.86;n.strap.scale.set(s,1,s),n.strap.position.y=0;let r=this.cv.getContext("2d"),a=64,o=1024,l=(h,u,d)=>{r.fillStyle=d,r.fillRect(0,h,a,u)};l(0,o,"#0c0d0f");let c=(h,u,d=44)=>{r.save(),r.translate(47,u),r.rotate(-Math.PI/2),r.font=`900 ${d}px Fam,Arial`,r.fillStyle=h,r.fillText("FALL LINE",0,0),r.restore()};if(t.skis==0)l(0,60,"#e9e7e0"),l(o-60,60,"#e9e7e0"),c("#e9e7e0",930),r.fillStyle="#e9e7e0",r.beginPath(),r.moveTo(6,190),r.lineTo(26,120),r.lineTo(35,145),r.lineTo(42,130),r.lineTo(58,190),r.lineTo(47,190),r.lineTo(40,162),r.lineTo(33,176),r.lineTo(26,152),r.lineTo(16,190),r.fill();else if(t.skis==1){r.fillStyle="#f2f1ec";for(let h of[6,24,42])r.fillRect(h,0,10,o);l(430,190,"#0c0d0f")}else if(t.skis==2){let h=r.createLinearGradient(0,0,0,420);h.addColorStop(0,"#ffd23f"),h.addColorStop(.5,"#ff5a1f"),h.addColorStop(1,"#0c0d0f"),l(0,420,h),r.fillStyle="#0c0d0f";for(let u=0;u<7;u++)r.beginPath(),r.moveTo(u*11-6,430),r.quadraticCurveTo(u*11+3,250,u*11+1+u%2*4,120+u%3*50),r.quadraticCurveTo(u*11+7,270,u*11+9,430),r.fill();c("#ff5a1f",930)}else{l(0,o,"#b98a55"),r.strokeStyle="#7d5630",r.lineWidth=1.4;for(let h=0;h<13;h++)r.beginPath(),r.moveTo(h*5.4,0),r.bezierCurveTo(h*5.4+9,300,h*5.4-9,640,h*5.4+3,o),r.stroke();c("#2a1a0e",930)}this.skTex.needsUpdate=!0}static P(t={}){return{by:0,abs:0,c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e,n=1/60){if(t.raw)return this.pose=t,this.apply(t);let s=this.pose||(this.pose=JSON.parse(JSON.stringify(t))),r=this.pv||(this.pv={}),a=Math.max(1,Math.ceil(n*120)),o=n/a,l=(c,h,u,d,f)=>{let m=h.id,g=c[h.k],x=r[m]||0;for(let p=0;p<a;p++)x+=((u-g)*d*d-2*f*d*x)*o,g+=x*o;r[m]=x,c[h.k]=g};for(let c in t){let h=c=="L"||c=="R"?[15,.52]:c=="tw"||c=="head"?[13,.62]:c=="pl"||c=="pr"?[12,.45]:c=="lx"||c=="fw"||c=="hx"?[17,.72]:null;if(c=="abs"){s.abs=t.abs;continue}if(typeof t[c]=="number")s[c]===void 0&&(s[c]=t[c]),h?l(s,{k:c,id:c},t[c],...h):s[c]+=(t[c]-s[c])*e;else if(t[c].length)for(let u=0;u<t[c].length;u++)h?l(s[c],{k:u,id:c+u},t[c][u],...h):s[c][u]+=(t[c][u]-s[c][u])*e}this.apply(s)}bend(t,e,n){let s=this.flex.value,r=this.fv,a=Math.max(1,Math.ceil(n*240)),o=n/a;for(let l=0;l<a;l++)r.x+=((t-s.x)*1500-r.x*17)*o,r.y+=((e-s.y)*1500-r.y*17)*o,s.x+=r.x*o,s.y+=r.y*o;s.x=su(s.x,-.25,.55),s.y=su(s.y,-.25,.55)}kick(t,e=0){let n=this.pv;n&&(n.L1=(n.L1||0)+t,n.R1=(n.R1||0)+t,n.L2=(n.L2||0)+e,n.R2=(n.R2||0)+e,n.fw=(n.fw||0)-t*.35,n.pl1=(n.pl1||0)+t,n.pr1=(n.pr1||0)+t)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(Wd(n,s).multiply(Fv[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let c=a.clone().divideScalar(o||1),h=(n*n-s*s+o*o)/(2*o),u=Math.sqrt(Math.max(0,n*n-h*h)),d=r.clone().addScaledVector(c,-r.dot(c)).normalize();return[t.clone().addScaledVector(c,h).addScaledVector(d,u),e,d]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>Yt(0,0,0).copy(e(r)).add(Mr[r][2].clone().sub(Mr[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix,l=this.boots[r].matrix,c=this.bd?r?-.08:.08:0;s[13+r]=Yt(0,.17,-.05).applyMatrix4(l),s[15+r]=Yt(0,.09,.115).applyMatrix4(l),s[17+r*2]=Yt(c,.06,this.bd?.74:.86).applyMatrix4(o),s[18+r*2]=Yt(c,.05,this.bd?-.74:-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=g=>e[g].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=Yt(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),c=s(9).sub(s(10)),h=l.clone().cross(o).normalize(),u=c.clone().cross(o).normalize();this.bone(0,r,o,u),this.bone(1,a.clone().multiplyScalar(.37),o,h);let d=s(2).sub(a).normalize();this.bone(2,a,d,h);let f=d.clone().cross(h).normalize(),m=f.clone().cross(d);this.head.position.copy(a).addScaledVector(d,.012),this.head.quaternion.setFromRotationMatrix(new Kt().makeBasis(f,d,m));for(let g=0;g<2;g++){let x=3+g*5,p=s(3+g),M=s(5+g),b=s(7+g),_=s(9+g),A=s(11+g),E=s(13+g),P=s(15+g),D=(k,q)=>{let et=k.clone().normalize(),nt=q.clone().addScaledVector(o,1.7*et.dot(q));return nt.addScaledVector(et,-nt.dot(et))},S=M.clone().sub(p),w=b.clone().sub(M),C=A.clone().sub(_),y=E.clone().sub(A);this.bone(x,p,S,D(S,h)),this.bone(x+1,M,w,D(w,h)),this.bone(x+2,b,w,D(w,h)),this.bone(x+3,_,C,D(C,u)),this.bone(x+4,A,y,D(y,u));let L=(k,q)=>{let et=k.clone().normalize(),nt=q.clone().addScaledVector(et,-q.dot(et)).normalize(),ot=nt.clone().cross(et);return new me().setFromRotationMatrix(new Kt().makeBasis(ot,nt,et))},R=L(P.clone().sub(E).addScaledVector(A.clone().sub(E).normalize(),.05),A.clone().sub(E)),z=this.boots[g];z.quaternion.copy(R),z.position.copy(E).sub(Yt(0,.17,-.05).applyQuaternion(R));let F=this.skis[g];if(this.bd){let k=s(17).add(s(19)).multiplyScalar(.5),q=s(18).add(s(20)).multiplyScalar(.5),et=s(11).add(s(12)).sub(s(13)).sub(s(14));F.quaternion.copy(L(k.clone().sub(q),et)),F.position.copy(k).lerp(q,.5).sub(Yt(0,.05,0).applyQuaternion(F.quaternion))}else if(t.ej[g]){let k=s(17+g*2),q=s(18+g*2);F.quaternion.copy(L(k.clone().sub(q),Yt(0,1,0))),F.position.copy(k).lerp(q,.52).sub(Yt(0,.02,0).applyQuaternion(F.quaternion))}else F.position.copy(z.position),F.quaternion.copy(R);F.updateMatrix();let W=this.poles[g];W.position.copy(b).addScaledVector(w.normalize(),.07);{let k=Yt(-t.vel.x,0,-t.vel.z);k.length()<.5&&k.copy(h).negate(),k.normalize();let q=t.w.height(e[7+g].x+k.x,e[7+g].z+k.z)+.03-e[7+g].y;k.y=Math.max(-.9,Math.min(.5,q)),W.quaternion.slerp(new me().setFromUnitVectors(Yt(0,-1,0),k.normalize()),.14)}}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition(Yt(0,0,0)),q:t.getWorldQuaternion(new me)}))}blend(t,e=t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let n=this.root.quaternion.clone().invert(),s=this.root.position,r=this.bones.length+1,a=t;this.parts().forEach((o,l)=>{let c=l>=r&&l<r+2?e:a,h=this.sn[l],u=h.p.clone().sub(s).applyQuaternion(n),d=n.clone().multiply(h.q);o.position.lerpVectors(u,o.position.clone(),c),o.quaternion.copy(d.slerp(o.quaternion,c))}),t>=1&&e>=1&&(this.sn=null)}apply(t){let e=new xn,n=new me,s=this.bd,r=new me().setFromAxisAngle(Yt(0,1,0),s?-1.28+(t.by||0):0),a=[t.sl,t.sr];for(let m=0;m<2;m++){let g=a[m],x=this.skis[m];x.position.set(g[0],g[1],g[2]),x.rotation.set(g[3],g[4],g[5],"YXZ"),x.updateMatrix(),this.boots[m].position.copy(x.position),this.boots[m].quaternion.copy(x.quaternion)}if(s){let m=x=>(t.sl[x]+t.sr[x])/2,g=this.skis[0];g.position.set(0,Math.min(t.sl[1],t.sr[1])*.5+m(1)*.5,m(2)),g.rotation.set(m(3),m(4),m(5),"YXZ"),g.updateMatrix(),this.skis[1].position.copy(g.position),this.skis[1].quaternion.copy(g.quaternion),this.skis[1].updateMatrix();for(let x=0;x<2;x++){let p=this.boots[x];p.position.copy(Yt(0,.012,x?-.25:.25).applyMatrix4(g.matrix)),p.quaternion.copy(g.quaternion).multiply(n.setFromAxisAngle(Yt(0,1,0),x?-1.72:-1.3))}}for(let m of this.boots)m.updateMatrix();let o=Yt(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz).applyQuaternion(r),l=new me().setFromEuler(e.set(t.fw*(s?.72:1),t.tw,t.lx*-.5,"YXZ")).premultiply(r),c=new me().setFromEuler(e.set(t.fw*.55*(s?.72:1)+(t.hp||0),t.tw*.35+(t.hw||0),t.lx*-.2+(t.hl||0),"YXZ")).premultiply(r),h=Yt(0,1,0),u=Yt(0,0,1);this.bone(0,o,h.clone().applyQuaternion(c),u.clone().applyQuaternion(c));let d=o.clone().add(Yt(0,.22,0).applyQuaternion(c));this.bone(1,d,h.clone().applyQuaternion(l),u.clone().applyQuaternion(l));let f=d.clone().add(Yt(0,.38,0).applyQuaternion(l));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head+(s?.95:0),t.lx*-.2+(t.hroll||0),"YXZ")).premultiply(r),this.head.position.copy(f).add(Yt(0,.012,.012).applyQuaternion(l)),this.head.quaternion.copy(n),this.bone(2,f,h.clone().applyQuaternion(n),u.clone().applyQuaternion(n));for(let m=0;m<2;m++){let g=m?-1:1,x=3+m*5,p=(m?t.cr:t.cl)||[0,0,0],M=(m?t.er:t.el)||[0,0,0],b=d.clone().add(Yt(Es*g+p[0],.3+p[1],p[2]).applyQuaternion(l)),[_,A]=this.ik(b,s&&!t.abs?Yt(...m?t.R:t.L).applyQuaternion(r):Yt(...m?t.R:t.L),.29,.262,Yt(.75*g+M[0],-.6+M[1],-.55+M[2]).applyQuaternion(l)),E=Yt(0,-.4,1).applyQuaternion(l);this.bone(x,b,_.clone().sub(b),E);let P=A.clone().sub(_);this.bone(x+1,_,P,E),this.bone(x+2,A,P,E),this.hv[m].copy(A);let D=o.clone().add(Yt(da*g,0,0).applyQuaternion(c)),S=Yt(0,.17,-.05).applyMatrix4(this.boots[m].matrix),w=Yt(.18*g+((m?t.kr:t.kl)||0),.15,1).applyQuaternion(c).add(Yt(0,0,.6).applyQuaternion(this.boots[m].quaternion)),[C,y]=this.ik(D,S,.401,.36,w),L=w.clone();this.bone(x+3,D,C.clone().sub(D),L),this.bone(x+4,C,y.clone().sub(C),L);let R=this.poles[m],z=Yt(...m?t.pr:t.pl).normalize();R.position.copy(A).addScaledVector(P.normalize(),.078),R.quaternion.setFromUnitVectors(Yt(0,-1,0),z)}}},Yd=()=>new ke({side:gn,depthWrite:!1,uniforms:{...re,cZ:{value:new Ft},cM:{value:new Ft},cC:{value:new Ft(1,1,1)},cH:{value:new Ft},cS:{value:new Ft},uCl:{value:.5},uStar:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 cZ,cH,cM,cC,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(cH,cM,smoothstep(0.,.26,y)),cZ,smoothstep(.16,.85,y));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+(uStar>0.?0.:smoothstep(.99985,.99993,s)*60.*uDisc));if(uStar>0.){vec3 mx=normalize(cross(uSun,vec3(0.,1.,0.))),my=cross(mx,uSun);vec2 q=vec2(dot(v,mx),dot(v,my))/.034;if(s>.9){float dm=length(q),d2=length(q-vec2(.42,.22));c+=vec3(1.5,1.55,1.7)*smoothstep(1.,.93,dm)*smoothstep(.80,.92,d2)*1.6;}}
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.115,.040)+uTime*.0011).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl+.02,1.13-uCl*.70,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*.7+cM*.3,cC,.72)*1.15+cS*pow(s,10.)*.8;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`}),sl=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3),this.d.fill(0);let n=this.g=new xe;n.setAttribute("position",new Pe(this.p,3).setUsage(ha)),n.setAttribute("dat",new Pe(this.d,3).setUsage(ha)),this.m=new ia(n,new ke({transparent:!0,depthWrite:!1,...ru,uniforms:{...re,uAmb:{value:new Ft(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:"attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",fragmentShader:"varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}"})),this.m.frustumCulled=!1,t.add(this.m)}emit(t,e,n,s,r,a,o,l){let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=a,this.d[h]=o,this.d[h+1]=o,this.d[h+2]=l}update(t,e=0){for(let n=0;n<this.n*3;n+=3){if(this.d[n]<=0)continue;this.d[n]-=t;let s=this.d[n+2]>.08,r=Math.exp(-(s?2.4:.7)*t);this.v[n]*=r,this.v[n+2]*=r,this.v[n+1]=this.v[n+1]*r-(this.d[n+2]>1?-1.5:s?1.6:8.5)*t,this.d[n+2]>1&&(this.v[n]+=e*1.4*t),this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t}this.g.attributes.position.needsUpdate=this.g.attributes.dat.needsUpdate=!0}};function Zd(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new xe;e.setAttribute("position",new Pe(t,3));let n=new ia(e,new ke({transparent:!0,depthWrite:!1,...ru,uniforms:{...re,uA:{value:1},uC:{value:new N},uCol:{value:new Ft(1,1,1)},uH:{value:800},uV:{value:new N}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.85*smoothstep(1.,.2,d));}"}));return n.frustumCulled=!1,n}var pa=class{constructor(t,e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+2,a+1,a+1,a+2,a+3)}let s=this.g=new xe;s.setAttribute("position",new Pe(this.p,3).setUsage(ha)),s.setAttribute("q",new Pe(this.a,2).setUsage(ha)),s.setIndex(n),this.m=new de(s,new ke({transparent:!0,depthWrite:!1,...ru,side:Re,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{...re,uD:{value:new Ft(.42,.56,.8)}},vertexShader:"attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}add(t,e,n,s,r,a,o,l){let c=this.i,h=c*6;this.p.set([t+s*o,e+r*o,n+a*o,t-s*o,e-r*o,n-a*o],h),this.a.set([0,l,1,l],c*4);let u=(c+1)%this.n;this.p.set(this.p.subarray(h,h+6),u*6),this.a[u*4+1]=this.a[u*4+3]=0,this.a[u*4+2]=1,this.i=u==this.n-1?0:u,this.i==0&&(this.a[1]=this.a[3]=0),this.g.attributes.position.needsUpdate=this.g.attributes.q.needsUpdate=!0}reset(){this.a.fill(0),this.p.fill(0),this.g.attributes.q.needsUpdate=!0}};var He=window.FallNative,ol=i=>{let t=Math.abs(i);return t<.16?0:Math.sign(i)*(t-.16)/.84},ll=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(He&&He.pad){let e=He.pad();if(e){let n=e.split(",").map(Number),s=n[6],r=[];for(let a=0;a<17;a++)r.push({pressed:!!(s>>a&1),value:s>>a&1});return r[6]={value:n[4],pressed:n[4]>.2},r[7]={value:n[5],pressed:n[5]>.2},{axes:n.slice(0,4),buttons:r}}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(c=>t[c])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,c=g=>e.buttons[g]?.pressed?1:0,h=g=>e.buttons[g]?.value||0,u=ol(l[0]||0),d=-ol(l[1]||0),f=ol(l[2]||0),m=-ol(l[3]||0);(Math.abs(u)+Math.abs(d)+Math.abs(f)+Math.abs(m)>.1||e.buttons.some(g=>g.pressed))&&(this.kind="pad"),(u||d)&&(a.lx=u,a.ly=d),(f||m)&&(a.rx=f,a.ry=m),a.lt=Math.max(a.lt,h(6)),a.rt=Math.max(a.rt,h(7)),a.lb|=c(4),a.rb|=c(5),a.a|=c(0),a.b|=c(1),a.x|=c(2),a.y|=c(3),a.resp|=c(3),a.start|=c(9),a.f4|=c(8),a.r3|=c(11),a.up|=c(12),a.down|=c(13),a.left|=c(14),a.right|=c(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let c=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=c&&this.prev[l]!==c?c:0,this.prev[l]=c}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,c=0;s.addEventListener("pointerdown",u=>{o==null&&(this.kind="touch",o=u.pointerId,s.setPointerCapture(o),l=u.clientX,c=u.clientY,r.style.left=l+"px",r.style.top=c+"px",r.style.opacity=1)}),s.addEventListener("pointermove",u=>{if(u.pointerId!=o)return;let d=(u.clientX-l)/54,f=(u.clientY-c)/54,m=Math.hypot(d,f);m>1&&(d/=m,f/=m),e[n+"x"]=Math.abs(d)<.12?0:d,e[n+"y"]=Math.abs(f)<.16?0:-f,a.style.transform=`translate(${d*38}px,${f*38}px)`});let h=u=>{u.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},cl=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(He&&He.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",He&&He.send?He.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},hl=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,c,h)=>{let u=e.createBufferSource();u.buffer=n,u.loop=!0,u.start(0,Math.random()*2);let d=e.createBiquadFilter();d.type=l,d.frequency.value=c,d.Q.value=h;let f=e.createGain();return f.gain.value=0,u.connect(d).connect(f).connect(this.m),{f:d.frequency,g:f.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(h,u)=>h.setTargetAtTime(u,a,.06),l=this.on?1:0,c=Math.min(t/32,1);o(this.wind.f,260+c*900),o(this.wind.g,l*(.02+c*c*.42)),o(this.gl.f,300+c*1500),o(this.gl.g,l*(e?c*.32:0)),o(this.edge.f,1700+c*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],c=(u,d,f,m,g,x=0)=>{let p=t.createOscillator(),M=t.createBiquadFilter(),b=t.createGain();p.type=u,p.frequency.value=d,p.detune.value=x,M.type="lowpass",M.frequency.setValueAtTime(g,r),M.frequency.exponentialRampToValueAtTime(Math.max(90,g*.3),r+m),b.gain.setValueAtTime(0,r),b.gain.linearRampToValueAtTime(f,r+.008),b.gain.exponentialRampToValueAtTime(8e-4,r+m),p.connect(M).connect(b).connect(this.mg),p.start(r),p.stop(r+m+.02)},h=(u,d,f,m)=>{let g=t.createBufferSource(),x=t.createBiquadFilter(),p=t.createGain();g.buffer=this.n,x.type=u,x.frequency.value=d,p.gain.setValueAtTime(f,r),p.gain.exponentialRampToValueAtTime(8e-4,r+m),g.connect(x).connect(p).connect(this.mg),g.start(r,Math.random()*2),g.stop(r+m+.02)};if(a%4==0||e>.6&&a==14){let u=t.createOscillator(),d=t.createGain();u.frequency.setValueAtTime(140,r),u.frequency.exponentialRampToValueAtTime(42,r+.11),d.gain.setValueAtTime(.95,r),d.gain.exponentialRampToValueAtTime(.001,r+.26),u.connect(d).connect(this.mg),u.start(r),u.stop(r+.28)}if((a==4||a==12)&&h("bandpass",1900,.42,.17),(a%2==0||e>.45)&&h("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&c("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let u of l)for(let d of[-7,7])c("sawtooth",n(u+24),.034,1.85,700+e*1600,d);if(e>.22){let u=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&c("square",n(u+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}ui(t){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;for(let[s,r,a]of t?[[520,.09,.1],[780,.14,.08]]:[[1250,.035,.035]]){let o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*(t?1.5:.8),n+r),l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(8e-4,n+r),o.connect(l).connect(this.m),o.start(n),o.stop(n+r+.02)}}hit(t=1,e=260){if(!this.c||!this.on||document.body.dataset.v=="menu")return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var $d=()=>new N,Sr=30,Bv=Sr*40,ul=class{constructor(t){this.sk=t,this.f=[],this.acc=0,this.tp=$d(),this.tq=new me,this.keys=[]}clear(){this.f=[],this.keys=[]}rec(t,e){if(this.acc+=t,this.acc<1/Sr)return;this.acc=Math.min(this.acc-1/Sr,1/Sr);let n=this.sk,s=n.parts(),r=new Float32Array(s.length*7);n.root.updateMatrixWorld(!0),s.forEach((a,o)=>{a.getWorldPosition(this.tp).toArray(r,o*7),a.getWorldQuaternion(this.tq).toArray(r,o*7+3)}),this.f.push({a:r,fx:[n.flex.value.x,n.flex.value.y],...e}),this.f.length>Bv&&this.f.shift()}get len(){return Math.max(0,(this.f.length-1)/Sr)}show(t){let e=this.f.length;if(!e)return null;let n=Math.max(0,Math.min(e-1.001,t*Sr)),s=n|0,r=n-s,a=this.f[s],o=this.f[Math.min(e-1,s+1)],l=this.sk,c=l.parts(),h=new me,u=$d(),d=Math.hypot(a.p[0]-o.p[0],a.p[2]-o.p[2])>4;l.root.position.set(0,0,0),l.root.quaternion.identity(),c.forEach((m,g)=>{m.position.fromArray(a.a,g*7),m.quaternion.fromArray(a.a,g*7+3),d||(m.position.lerp(u.fromArray(o.a,g*7),r),m.quaternion.slerp(h.fromArray(o.a,g*7+3),r))}),l.flex.value.set(a.fx[0]+(o.fx[0]-a.fx[0])*r,a.fx[1]+(o.fx[1]-a.fx[1])*r);let f=(m,g)=>d?m.slice():m.map((x,p)=>x+(g[p]-x)*r);return{...a,p:f(a.p,o.p),v:f(a.v,o.v)}}addKey(t,e){this.keys=this.keys.filter(n=>Math.abs(n.t-t)>.15),this.keys.push({t,p:e.position.clone(),q:e.quaternion.clone(),f:e.fov}),this.keys.sort((n,s)=>n.t-s.t)}path(t,e){let n=this.keys;if(!n.length)return!1;let s=0;for(;s<n.length-1&&n[s+1].t<=t;)s++;let r=n[s],a=n[Math.min(n.length-1,s+1)],o=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+2)];if(r==a||t<=r.t)return e.position.copy(r.p),e.quaternion.copy(r.q),e.fov=r.f,!0;let c=(t-r.t)/(a.t-r.t),h=c*c,u=h*c,d=m=>.5*(2*r.p[m]+(a.p[m]-o.p[m])*c+(2*o.p[m]-5*r.p[m]+4*a.p[m]-l.p[m])*h+(3*r.p[m]-o.p[m]-3*a.p[m]+l.p[m])*u),f=h*(3-2*c);return e.position.set(d("x"),d("y"),d("z")),e.quaternion.slerpQuaternions(r.q,a.q,f),e.fov=r.f+(a.f-r.f)*f,!0}};var au=(i=0,t=0,e=0)=>new N(i,t,e),Ov=(i,t=0,e=1)=>i<t?t:i>e?e:i;var ou=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],Jd=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],Kd=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),Vv=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],jd=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),tp=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],lu=jd,cu=tp,Hv=[[5,0,.24],[6,0,.24],[7,0,.2],[8,0,.2],[7,2,.17],[8,2,.17],[11,1,.36],[12,1,.36],[11,2,.27],[12,2,.27],[13,14,.17],[11,12,.16],[13,0,.3],[14,0,.3],[7,8,.1],[5,1,.24],[6,1,.24]].map(i=>[i[0],i[1],i[2],9,.8]),Qd={air:{ha:[.62,.62,.22],el:[.44,.54,-.02],kn:[.17,-.3,.24],ft:[.2,-.62,.02]},brace:{ha:[.2,.62,.52],el:[.34,.42,.22],kn:[.15,-.2,.34],ft:[.15,-.48,.1]},curl:{ha:[.12,.62,.3],el:[.27,.38,.24],kn:[.12,.1,.38],ft:[.12,-.22,.22]},slide:{ha:[.66,.52,.16],el:[.44,.44,.04],kn:[.22,-.34,.18],ft:[.3,-.68,.02]}},fl=class{constructor(t){this.w=t,this.k=1,this.p=ou.map(()=>au()),this.o=ou.map(()=>au()),this.on=!1,this.hits=[],this.pose=JSON.parse(JSON.stringify(Qd.air))}start(t,e,n,s,r){let a=(c,h)=>t[c].distanceTo(t[h]);if(r){let c=(h,u,d=1)=>[h,u,a(h,u),a(h,u),d];lu=[c(17,18),c(19,20),c(17,19),c(18,20),c(17,20),c(18,19)],cu=[c(13,17),c(13,18),c(15,17,.8),c(14,19),c(14,20),c(16,19,.8),c(13,19),c(14,18)]}else lu=jd,cu=tp;this.bd=r;let o=t[0];t.forEach((c,h)=>{this.p[h].copy(c);let u=c.clone().sub(o),d=e.clone().add(n.clone().cross(u));this.o[h].copy(c).addScaledVector(d,-1/120)}),this.ej=[!1,!1],this.hard=s,this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.touch=0,this.first=0,this.air=0,this.seed=Math.random()*9;let l=o;this.rails=this.w.rails.filter(c=>c.pts.some(h=>Math.abs(h[0]-l.x)<26&&Math.abs(h[2]-l.z)<34))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],c=l.x-o.x,h=l.y-o.y,u=l.z-o.z,d=Math.hypot(c,h,u)||1e-5,f=d<s?s:d>r?r:d;if(f==d)return;let m=Jd[e],g=Jd[n],x=(d-f)/d*a/(m+g);o.x+=c*x*m,o.y+=h*x*m,o.z+=u*x*m,l.x-=c*x*g,l.y-=h*x*g,l.z-=u*x*g}frame(){let t=this.p,e=t[1].clone().sub(t[0]).normalize(),n=t[9].clone().sub(t[10]);return n.addScaledVector(e,-n.dot(e)).normalize(),{u:e,s:n,f:n.clone().cross(e)}}muscles(t){let e=this.p,n=this.vel.length(),s=this.om||0,r=this.touch<=0?s>5?"curl":this.t<.12?"air":"brace":n>3.2?s>4.5?"curl":"slide":null,a=this.frame();if(r){let h=Qd[r],u=1-Math.exp(-7*t);for(let d in h)for(let f=0;f<3;f++)this.pose[d][f]+=(h[d][f]-this.pose[d][f])*u}let o=(r?this.touch>0?.02:.03:.004*Math.max(0,1-this.rest))*this.k*Math.max(.25,1-this.hurt*.55);if(o<=0)return;let l=this.t*9+this.seed;for(let[h,u,d]of[["ha",7,8],["el",5,6],["kn",11,12],["ft",13,14]])for(let f=0;f<2;f++){let m=f?d:u,g=f?-1:1,x=this.pose[h],p=h=="ha"||h=="el",M=this.touch<=0&&p?Math.sin(l+(f?2.6:0))*.22:this.touch>0&&n>3?Math.sin(l*.8+f*2+(p?0:1.6))*.1:0,b=x[0]*g,_=x[1]+M,A=x[2]+(this.touch<=0&&p?Math.cos(l+(f?2.6:0))*.22:M*.6),E=e[0].clone().addScaledVector(a.s,b).addScaledVector(a.u,_).addScaledVector(a.f,A),P=E.sub(e[m]),D=P.length();D>.5&&P.multiplyScalar(.5/D),e[m].addScaledVector(P,o);let S=h=="ha"||h=="el"?1:0;e[S].addScaledVector(P,-o*.28)}let c=e[1].clone().addScaledVector(a.u,.185).addScaledVector(a.f,.05).sub(e[2]);e[2].addScaledVector(c,.05*(.35+.65*this.k))}spine(){let t=this.p,e=this.frame(),n=t[3].clone().sub(t[4]);n.addScaledVector(e.u,-n.dot(e.u));let s=n.dot(e.s),r=n.dot(e.f),a=Math.atan2(r,s),o=.62;if(Math.abs(a)>o){let h=(Math.abs(a)-o)*Math.sign(a)*.35,u=.185;for(let[d,f]of[[3,1],[4,-1]]){let m=e.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.f,Math.sin(a)),g=m.clone().applyAxisAngle(e.u,h).sub(m);t[d].addScaledVector(g,f*u)}for(let[d,f]of[[9,1],[10,-1]])t[d].addScaledVector(e.f,f*h*.05)}let l=t[11].clone().add(t[12]).multiplyScalar(.5).sub(t[0]),c=l.dot(e.f);if(c<-.1){let h=(-.1-c)*.35;t[11].addScaledVector(e.f,h),t[12].addScaledVector(e.f,h),t[0].addScaledVector(e.f,-h*.5)}}step(t,e){this.t+=t;let n=this.p,s=this.o;this.hits.length=0;let r=this.up0||au(0,1,0);for(let l=0;l<n.length;l++){let c=n[l],h=s[l],u=(c.x-h.x)*.9993,d=(c.y-h.y)*.9993,f=(c.z-h.z)*.9993,m=Math.hypot(u,d,f);m>.36&&(u*=.36/m,d*=.36/m,f*=.36/m),h.copy(c),c.x+=u,c.y+=d-e*t*t,c.z+=f}this.hurt=Math.max(0,(this.hurt||0)-t*.7),this.touch-=t,this.muscles(t);for(let l=0;l<10;l++){for(let h of Kd)this.con(h);for(let h of Vv)this.con(h);for(let h of Hv)this.con(h);for(let h of lu)this.con(h);cu.forEach((h,u)=>{let d=u<3||u==6?0:1;(this.bd||!this.ej[d])&&this.con(h)}),this.spine();let c=this.frame();for(let[h,u,d,f]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let m=(n[h].x+n[d].x)/2,g=(n[h].y+n[d].y)/2,x=(n[h].z+n[d].z)/2,p=(n[u].x-m)*c.f.x+(n[u].y-g)*c.f.y+(n[u].z-x)*c.f.z-(f>0?.02:0);if(p*f<0){let M=-p*.5;n[u].addScaledVector(c.f,M),n[h].addScaledVector(c.f,-M*.4),n[d].addScaledVector(c.f,-M*.4)}}(l%3==2||l==9)&&this.collide()}for(let l of Kd)this.con(l);this.imp>2.5&&(this.hurt=Math.min(1,Math.max(this.hurt,this.imp/13))),this.touch>0&&!this.first&&(this.first=this.t),this.vel.set(n[0].x-s[0].x,n[0].y-s[0].y,n[0].z-s[0].z).divideScalar(t);let a=this.frame();this.om=(this.om||0)*.9+.1*Math.min(20,r.angleTo(a.u)/t),this.up0=a.u;let o=0;for(let l=0;l<17;l++)o+=n[l].distanceTo(s[l]);this.rest=o/17/t<.5?this.rest+t:0}collide(){let t=this.w,e=this.p,n=this.o,s=Math.hypot(e[0].x-n[0].x,e[0].z-n[0].z)*120;for(let r=0;r<e.length;r++){let a=e[r],o=n[r],l=ou[r],c=t.height(a.x,a.z)+l;if(a.y<c){let u=-(t.height(a.x+.25,a.z)-t.height(a.x-.25,a.z))/.5,d=-(t.height(a.x,a.z+.25)-t.height(a.x,a.z-.25))/(2*.25),f=1/Math.hypot(u,1,d),m=(c-a.y)*f,g=u*f,x=f,p=d*f,M=a.x-o.x,b=a.y-o.y,_=a.z-o.z,A=M*g+b*x+_*p;if(r<17&&(this.touch=.1,-A*120>1.4?(this.imp=Math.max(this.imp,-A*120),this.hits.push([a.x,c-l,a.z,-A*120])):this.hits.push([a.x,c-l,a.z,0])),this.hard&&!this.bd&&-A*120>4.2)for(let R=0;R<2;R++)(r==13+R||r==15+R||r==17+R*2||r==18+R*2)&&!this.ej[R]&&(this.ej[R]=!0,this.pop=1);if(m>.04){let R=m-.04;o.x+=g*R,o.y+=x*R,o.z+=p*R}a.x+=g*m,a.y+=x*m,a.z+=p*m;let E=M-g*A,P=b-x*A,D=_-p*A,S=Math.hypot(E,P,D)||1e-6,w=r>16,C=r>12&&r<17,y=w?.035:C?.62:r==2?.22:r==7||r==8?.5:s>7?.24:.44,L=Math.min(1,(Math.max(0,-A)*y*1.5+m*y*.9)/S);o.x+=E*L+g*A*.9,o.y+=P*L+x*A*.9,o.z+=D*L+p*A*.9}if(r<17){let h=t.hitTree(a.x,a.y,a.z,.22+l);if(h){let u=Math.hypot(...h)||1,d=.22+l-u;a.x-=h[0]/u*d,a.z-=h[1]/u*d;let f=((a.x-o.x)*h[0]+(a.z-o.z)*h[1])/u;f>.02&&(this.imp=Math.max(this.imp,f*120),o.x+=h[0]/u*f*.92,o.z+=h[1]/u*f*.92)}for(let u of this.rails)for(let d=1;d<u.pts.length;d++){let f=u.pts[d-1],m=u.pts[d],g=m[0]-f[0],x=m[1]-f[1],p=m[2]-f[2],M=Ov(((a.x-f[0])*g+(a.y-f[1])*x+(a.z-f[2])*p)/(g*g+x*x+p*p)),b=a.x-f[0]-g*M,_=a.y-f[1]-x*M,A=a.z-f[2]-p*M,E=Math.hypot(b,_,A),P=l+.09+(u.w>.3?.2:0);if(E<P&&E>1e-4){let D=(P-E)/E,S=((a.x-o.x)*b+(a.y-o.y)*_+(a.z-o.z)*A)/E;a.x+=b*D,a.y+=_*D,a.z+=A*D,S<0&&(this.imp=Math.max(this.imp,-S*120),o.x+=b/E*S*.85,o.y+=_/E*S*.85,o.z+=A/E*S*.85)}}if(r<3){let u=t.hitHouse(a.x,a.y,a.z);if(u){for(let d of e)d.x-=u[0]*.002,d.z-=u[1]*.002;o.copy(a)}}}}}};var ve=(i=0,t=0,e=0)=>new N(i,t,e),Ct=(i,t=0,e=1)=>i<t?t:i>e?e:i,we=(i,t,e)=>i+(t-i)*e,on=(i,t,e)=>(e=Ct((e-i)/(t-i)),e*e*(3-2*e)),Cs=(i,t)=>1-Math.exp(-i*t),ga=i=>(i=(i+Math.PI)%(Math.PI*2),i<0?i+Math.PI:i-Math.PI),ep=(i,t)=>t*Math.tanh(i/t),dl=(i,t,e)=>new me().setFromEuler(new xn(i,t,e,"YXZ")),Gv=ve(0,1,0),xa=.401,hu=.36,wr=1.03,np={c:[15,.68],hx:[13,.72],hy:[14,.8],hz:[12,.7],hp:[11,.7],hw:[11,.65],hl:[11,.7],fw:[8.6,.5],lx:[8.4,.5],tw:[7.8,.5],hY:[12,.78],hP:[11,.72],hR:[12,.8],kl:[20,.7],kr:[18,.7]},Tr={inf:.89,hips:[.11,.35],chest:[.24,.45],twist:[.3,.55],low:[.4,.5],high:[.58,.65]},Wv={safety:{fw:1.05,lx:.5,tw:.18,sl:[.13,0,0,.08,.05,.16],sr:[-.12,.03,-.05,.12,0,.1],at:[0,.07,.03,.02],f:[.5,.42,-.3]},mute:{fw:1.12,lx:.1,tw:-.5,sl:[.13,.07,.02,-.18,-.34,.1],sr:[-.1,0,0,-.12,.34,-.08],at:[1,-.03,.04,.36],f:[.56,.2,-.36]},japan:{fw:.8,lx:.45,tw:.6,hz:.12,sl:[.15,.04,-.14,.42,-.25,.34],sr:[-.13,.02,-.1,.34,-.25,.26],at:[0,.07,.03,-.24],f:[.5,.5,.2]},nose:{fw:1.3,lx:.22,tw:.05,hz:-.1,sl:[.13,.05,.12,-.62,0,.05],sr:[-.13,0,.04,-.3,0,0],at:[0,.05,.1,.66],f:[.6,.16,-.4]},tail:{fw:.5,lx:.35,tw:.8,hz:.14,sl:[.13,.05,-.1,.62,0,0],sr:[-.13,.02,.02,.3,0,0],at:[0,.05,.1,-.62],f:[.52,.3,.42]},blunt:{fw:.55,lx:.2,tw:.85,hz:.12,sl:[.06,.02,0,.36,.34,0],sr:[-.04,.08,-.06,.52,-.34,0],at:[1,.04,.1,-.58],f:[.52,.36,.4]},method:{fw:.12,lx:.55,tw:.3,hz:.1,hy:.06,sl:[.24,.1,-.26,.62,.2,.5],sr:[.02,.08,-.26,.62,.2,.5],at:[0,.07,.03,.02],f:[.44,.62,-.1]},truck:{fw:1.38,hz:-.12,sl:[.13,.05,.1,-.56,0,0],sr:[-.13,.05,.1,-.56,0,0],at:[0,.03,.1,.64],at2:[1,-.03,.1,.64]}},qv=i=>{let t=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]],e=n=>n&&[1-n[0],-n[1],n[2],n[3]];return{...i,lx:-(i.lx||0),tw:-(i.tw||0),sl:t(i.sr),sr:t(i.sl),at:e(i.at),at2:e(i.at2)}},bn=(i,t,e,n)=>({sl:[0,i,0,t,e,n],sr:[0,i,0,t,e,n]}),uu={L:{safety:{fw:.75,L:[.15,.1,.06],R:[-.35,1.25,-.62],...bn(.1,-.05,0,.25)},mute:{fw:1.15,L:[-.15,.11,.1],R:[-.2,1.2,-.7],...bn(.08,-.05,0,-.2)},japan:{fw:.6,tw:.3,L:[-.15,.12,.14],R:[-.2,1.3,-.6],...bn(.14,.25,.2,-.5)},nose:{fw:.9,L:[-.02,.44,.56],R:[-.3,1.2,-.66],...bn(.1,-.5,0,0)},tail:{fw:.7,tw:-.5,L:[.02,.4,-.5],R:[-.5,1.2,-.3],...bn(.1,.5,0,0)},blunt:{fw:1.1,L:[-.12,.36,.44],R:[-.3,1.2,-.6],...bn(.1,-.42,0,-.15)},method:{fw:-.15,hz:.1,L:[.16,.18,.1],R:[-.62,1.42,-.42],...bn(.22,.12,.35,.75)}},R:{safety:{fw:1.1,R:[-.15,.1,-.05],L:[-.1,1.25,.66],...bn(.08,.05,0,-.2)},mute:{fw:.75,R:[.15,.12,-.12],L:[-.2,1.3,.62],...bn(.12,.05,0,.3)},japan:{fw:.8,R:[.14,.14,.02],L:[-.2,1.2,.62],...bn(.12,.1,0,.2)},nose:{fw:.9,tw:.5,R:[-.02,.42,.5],L:[-.5,1.2,.4],...bn(.1,-.5,0,0)},tail:{fw:.9,R:[-.02,.44,-.56],L:[-.2,1.25,.62],...bn(.1,.5,0,0)},blunt:{fw:1.1,R:[-.13,.32,-.42],L:[-.2,1.25,.6],...bn(.1,.4,0,-.15)},method:{fw:.4,R:[.16,.2,-.12],L:[-.4,1.4,.5],...bn(.2,.05,-.4,.6)}}};uu.L.truck=uu.R.truck={fw:1.1,L:[.05,.46,.55],R:[-.08,.46,.55],...bn(.1,-.52,0,0)};var Xv=[[0,{c:1.18,hy:.02,hz:-.04,fw:1.38,hY:0,hP:.5,L:[.29,.05,.66],R:[-.25,.05,.56],sl:[.17,.1,-.46,1.05,0,0],sr:[-.13,.1,-.42,1,0,0]}],[.55,{c:1.12,hz:0,fw:1.2,hY:.35,hP:.35,L:[.29,.05,.6],R:[-.25,.05,.5],sl:[.17,.1,-.44,1,0,0],sr:[-.13,.1,-.42,1,0,0]}],[1,{c:.98,hz:.02,hx:.04,fw:.85,tw:-.22,lx:.2,hY:.1,hP:.45,L:[.2,.55,.32],R:[-.28,.1,.44],sl:[.17,0,.16,0,.06,0],sr:[-.14,.1,-.44,1,0,0]}],[1.5,{c:.55,hz:-.02,hx:.05,fw:.92,tw:.1,lx:.15,hY:0,hP:.4,L:[.21,.56,.26],R:[-.24,.46,.24],sl:[.17,0,.05,0,.05,0],sr:[-.15,0,-.1,0,-.05,0]}],[1.9,{c:.16,fw:.42,tw:-.25,lx:-.2,hY:-.2,hP:.55,L:[.3,.86,.16],R:[-.24,.66,.2],sl:[.15,0,0,0,0,0],sr:[-.16,0,-.04,0,0,0]}],[2.2,{c:.2,fw:.3,tw:.12,hY:.15,hP:.12,L:[.42,.88,.26],R:[-.4,.8,.16],sl:[.14,0,0,0,0,0],sr:[-.14,0,-.02,0,0,0]}]],Yv=[[0,{c:1.05,hy:-.16,hz:-.4,fw:.1,hP:.3,L:[.34,.12,-.55],R:[-.34,.12,-.55]}],[.9,{c:1.05,hy:-.1,hz:-.36,fw:.45,hP:.3,L:[.3,.35,.25],R:[-.34,.1,-.5]}],[1.35,{c:.95,hz:-.05,fw:.95,hP:.3,L:[.36,.6,.4],R:[-.36,.6,.4]}],[1.8,{c:.25,fw:.3,hP:.15,L:[.45,1,.2],R:[-.45,1,.2]}]];function ip(i){let t={s:{},h:[],hv:[],p:[],pw:[],hw:[],hvw:[],d:0,dv:0,roll:0,cy:0,ph:0,sw:1,fresh:1,tip:0,lift:0,st:"",gk:0,sl:0,tone:1,ab:{t:9,s:1,k:0}},e=ve(),n=new me,s=ve(),r=ve(),a=1,o=1/240,l=(y,L,R,z)=>{let F=t.s[y]||(t.s[y]={x:L,v:0});if(t.fresh)return F.x=L,F.v=0,L;for(let W=0;W<a;W++)F.v+=((L-F.x)*R*R-2*z*R*F.v)*o,F.x+=F.v*o;return F.x},c=(y,L)=>t.s[y]&&(t.s[y].v+=L),h=(y,L)=>an(y+40,L*17.3)-.5,u=y=>{let L=ve((y.hx||0)+(y.lx||0)*.1,.93-y.c*.46+(y.hy||0),-.03-y.c*.2+(y.hz||0)),R=dl(y.fw,y.tw||0,(y.lx||0)*-.5),z=dl(y.fw*.55+(y.hp||0),(y.tw||0)*.35+(y.hw||0),(y.lx||0)*-.2+(y.hl||0)),F=L.clone().add(ve(0,.22,0).applyQuaternion(z));return{H:L,tq:R,hq:z,C:F}},d=(y,L,R)=>ve((L?-.185:.185)+(R?R[0]:0),.3+(R?R[1]:0),R?R[2]:0).applyQuaternion(y.tq).add(y.C),f=(y,L)=>ve(L[1],L[2],L[3]).applyQuaternion(dl(y[3],y[4],y[5])).add(ve(y[0],y[1],y[2])),m=y=>Math.asin(Ct((.045+.25*y)/.36,0,.9)),g=(y,L,R)=>(y.hl0=L,y.hr0=R);function x(y,L,R){let{P:z,K:F}=i,W=z.vel.length(),k=Ct((z.N??F.grav)/F.grav,0,3),q=z.tilt||0,et=Math.abs(q),nt=Ct(z.lean||0,-1,1),ot=z.wind||0,ht=z.stop||0,V=z.press||0,Q=z.bf||0,ft=z.arm==1?Ct(z.low||0):0,it=ft*on(.45,1,z.held||0),pt=Ct(Math.abs(z.tv||0)/3)*Ct(1-et*1.3),ut=Math.sign(z.tv||0),lt=t.wob,bt=W>1.5?Math.atan2(z.vel.x,z.vel.z):z.yaw,dt=ga(bt-z.yaw),Ut=Math.abs(dt)>Math.PI/2,B=h(R*.35,1),It=h(R*.3,2),Gt=Math.sin(R*71)*Ct(((z.slip||0)-1.5)*.004,0,.018)+Math.sin(R*53)*Ct(W/30)*.004,ee=.17+et*.46+Ct(k-1.15,0,1.4)*.2*et+ht*.2+Ct(W/30)*.08+B*.05;y.c=Math.max(ee,ft?z.crouch*.9:0)+pt*.3;let Lt=i.world.grad(z.pos.x,z.pos.z,7),ne=Math.hypot(Lt[0],Lt[1])>.04?Math.atan2(-Lt[0],-Lt[1]):bt,Tt=bt+Ct(ga(ne-bt),-.9,.9)*.45;(t.fresh||Ut)&&(t.cy=z.yaw),t.cy+=ga(Tt-t.cy)*Cs(3.6,L);let U=Ct(ga(t.cy-z.yaw),-1.05,1.05);Ut&&Math.abs(nt)>.3&&(t.sw=nt>0?-1:1),y.tw=(Ut?.42*t.sw:U*.85)-ot*.82+(z.sv||0)*.13+.05+It*.12,y.hw=(Ut?.1*t.sw:U*.12)-ot*.14,y.lx=q*1.15+It*.1+pt*ut*.75,y.hl=-q*.1-pt*ut*.08,y.hx=-q*.17-pt*ut*.15,y.fw=m(y.c)*(.84-ft*.1)+.02+et*.1+ht*.1+Ct(W/30)*.1,y.hz=-.02-.05*y.c+ft*.05+pt*.05,y.hp=-.06+ft*.08,y.kl=-(nt*.42+q*.35)-.06,y.kr=-(nt*.42+q*.35)+.06,y.hY=Ut?1.75*t.sw:Ct(dt+U*.25-nt*.42-ot*.5,-1.2,1.2)+h(R*.23,5)*.25,y.hP=.1+ft*.02-t.sl*.8,y.hR=-q*.72;let T=.1+et*.05+Math.max(0,y.c)*.035+ht*.03,Y=Ct(Math.tan(Ct(t.roll,-.95,.95))*T,-.24,.24);y.sl=[T,-Y+Gt,-q*.15+.015,0,-nt*.035,0],y.sr=[-T,Y-Gt,q*.15-.015,0,-nt*.035,0];let st=X=>{let vt=X>0?0:1,mt=Ct(-X*q*1.5),yt=Ct(X*q*1.5),ie=Ct(X*-ot),gt=Ct(X*ot),Dt=ut==-X?pt:0;return[.42+mt*.1+yt*.08+ie*.06-gt*.34+ft*(vt?.02:-.03)+it*.1,-.23+(vt?-.03:.04)+mt*.02+yt*.17+ft*(vt?-.06:.04)-it*.1+ie*.12+gt*.12+Dt*.08+h(R*.4,7+vt)*.1,.29+(vt?-.06:.05)-mt*.24+yt*.08+ft*(vt?.08:.2)-it*(vt?.52:.4)-ie*.42+gt*.02+Dt*.18+h(R*.33,9+vt)*.12]};if(g(y,st(1),st(-1)),y.pd=[[.12,-.34-ft*.16,-1],[-.16,-.42+ft*.1,-1]],y.el=[.1+ft*.5,.25+ft*.7,0],y.er=[-.1-ft*.5,.2+ft*.7,0],t.ab.t<1.6){let{s:X,k:vt,t:mt}=t.ab,yt=kt=>(1-on(kt[0],kt[0]+kt[1],mt))*vt*Tr.inf,ie=yt(Tr.hips),gt=yt(Tr.chest),Dt=yt(Tr.twist),jt=yt(Tr.low),at=yt(Tr.high),xt=X>0?y.hl0:y.hr0,qt=X>0?y.hr0:y.hl0;y.c+=.2*ie,y.fw+=.3*gt,y.tw+=X*.42*Dt,y.hw-=X*.1*Dt,y.lx+=X*.3*Dt,xt[0]+=.08*jt,xt[1]-=.14*jt,xt[2]-=.34*jt,qt[0]+=.16*at,qt[1]+=.36*at,qt[2]+=.08*at}if(Math.abs(Q)>.02){let X=Ct(Q,-1.1,1.1),vt=Math.max(0,X),mt=Math.max(0,-X);y.hz+=X*.27,y.c+=mt*.42-vt*.12,y.fw+=mt*.12+vt*.62,y.hp+=vt*.22-mt*.32,y.hP+=-mt*.1-vt*.25;for(let ie of[y.hl0,y.hr0])ie[0]+=Math.abs(X)*.16,ie[1]+=mt*.42+vt*.34,ie[2]+=mt*.36-vt*.62;y.hl0[1]+=mt*.1,y.hr0[2]-=vt*.12;let yt=Ct(Math.abs(X)-.45,0,.6);y.sl[3]+=Math.sign(X)*yt*.2,y.sr[3]+=Math.sign(X)*yt*.34,y.sl[1]+=yt*.03,y.sr[1]+=yt*.05}if((z.imb||0)>.03){let X=Ct(z.imb*2.4),vt=q>0?-1:1,mt=vt>0?y.hl0:y.hr0,yt=vt>0?y.hr0:y.hl0;mt[0]+=.12*X,mt[1]-=.16*X,yt[1]+=.62*X,yt[0]+=.12*X,y.lx+=q*.5*X,y.c+=.18*X}if(lt>.05){let X=R*11.5,vt=R*9.2+2.1;y.hl0[0]=we(y.hl0[0],.52,lt*.8),y.hr0[0]=we(y.hr0[0],.52,lt*.8),y.hl0[1]+=(.26+Math.sin(X)*.3)*lt,y.hl0[2]+=Math.cos(X)*.3*lt,y.hr0[1]+=(.14+Math.sin(vt)*.34)*lt,y.hr0[2]+=Math.cos(vt)*.28*lt,y.tw+=Math.sin(R*7.3)*.2*lt,y.lx+=Math.sin(R*8.9)*.3*lt,y.c+=(.1+Math.sin(R*10.7)*.05)*lt}if(Math.abs(V)>.08){let X=Math.abs(V),vt=V>0?1:0;y.sl[1]+=.075*X,y.sr[1]+=.06*X,y.sl[3]+=.28*V,y.sr[3]+=.25*V,y.sl[4]+=.04*V,y.sr[4]-=.04*V,y.hz+=V*.2,y.c=we(y.c,.42,X),y.fw=we(y.fw,vt?.5:.62,X),y.hp-=(1-vt)*.2*X;let mt=(yt,ie)=>yt.map((gt,Dt)=>we(gt,ie[Dt],X));g(y,mt(y.hl0,vt?[.56,.05,-.2]:[.56,.12,.4]),mt(y.hr0,vt?[.6,.22,.12]:[.6,-.02,.22]))}if(ht>.1){let X=nt>0?-1:1;y.sl[5]=y.sr[5]=-X*.36*ht,y.hl=-q*.1+X*.05*ht;let vt=X<0?y.hr0:y.hl0,mt=X<0?y.hl0:y.hr0;vt[1]+=.2*ht,vt[0]+=.12*ht,mt[2]+=.12*ht}let ct=Ct(((z.skate||0)-.12)*2);ct>0&&!i.sk.bd?p(y,L,ct,W):t.ph=0}function p(y,L,R,z){t.ph=(t.ph+L*we(.62,.85,Ct(z/3)))%1;let F=(ht,V)=>{let Q=on(.38,.72,V)*(1-on(.74,1,V)),ft=Math.sin(Ct((V-.72)/.28)*Math.PI);return[ht*(.09+Q*.26),ft*.075,.06-Q*.3+(1-on(0,.3,V))*.05,ft*.12,ht*(.13+Q*.27),ht*Q*.2]},W=t.ph,k=F(1,W),q=F(-1,(W+.5)%1),et=Math.sin((W+.03)*Math.PI*2),nt=Math.sin((W-.06)*Math.PI*2);for(let ht=0;ht<6;ht++)y.sl[ht]=we(y.sl[ht],k[ht],R),y.sr[ht]=we(y.sr[ht],q[ht],R);let ot={hx:et*.12,c:.34-.1*Math.cos((W*2-.1)*Math.PI*2),fw:.56+.05*Math.cos(W*4*Math.PI),lx:et*.18,tw:et*.24,hw:-et*.1,hY:et*.05,hP:.08};for(let ht in ot)y[ht]=we(y[ht],ot[ht],R);g(y,[.33,-.26+Math.max(0,-nt)*.12,we(y.hl0[2],.12-nt*.34,R)],[.35,-.28+Math.max(0,nt)*.12,we(y.hr0[2],.1+nt*.32,R)]),y.pd=[[.12,-.62,-.8-nt*.1],[-.12,-.62,-.8+nt*.1]]}function M(y,L,R){let{P:z,world:F}=i,W=ve(1,0,0).applyQuaternion(z.rot),k=Q=>F.height(z.pos.x+W.x*Q,z.pos.z+W.z*Q)-z.pos.y-W.y*Q,q=k(.16),et=k(-.15),nt=Math.atan2(q-et,.31),ot=on(.42,.58,an(R*.13+9,3.7))*2-1,ht=Math.sin(R*1.5)*.5+.5,V=on(.55,.75,an(R*.17,8.1))-on(.55,.75,an(R*.17+30,8.1));y.c=.1+ht*.012,y.hx=ot*.055,y.hl=ot*.09,y.lx=-ot*.12,y.hz=-.005,y.fw=.17+ht*.025+Math.abs(V)*.04,y.hp=-.04,y.tw=V*.2-ot*.06,y.hY=V*.75+h(R*.3,5)*.3,y.hP=.06+h(R*.21,6)*.22,y.hR=-ot*.03,y.kl=ot<0?.12:-.02,y.kr=ot>0?-.12:.02,y.sl=[.16,q+.045,.03,0,.05,nt],y.sr=[-.15,et+.045,-.04,0,-.07,nt],g(y,[.3,-.11,.24],[.27,-.13,.2]),y.plant=[[.44,.3],[-.4,.17]],y.sw=[6,.8]}function b(y,L,R){let{P:z,G:F,inp:W,ttl:k}=i,q=z.wy||0,et=z.wx||0,nt=Ct(q/4.6,-1,1),ot=Math.abs(nt),ht=F.air,V=k.t,Q=Ct((ht+V)/1.1,.35,1),ft=Ct(ht/Math.max(ht+V,.3)),it=Math.sin(Ct((ft-.1)/.84)*Math.PI)**1.2,pt=(z.popped?1:.35)*(1-on(.1,.36,ht)),ut=Ct((z.tk[0]+z.tk[1])/2),lt=F.grab?1-on(.06,.2,V):1-on(.1,.36,V),bt=ve(0,1,0).applyQuaternion(z.rot).y,dt=Ct(Math.abs(et)/3)*(1-ot*.5),Ut=[Math.sin(R*3.3+1.2),Math.sin(R*4.1)];y.c=we(we(.1+(.3*it+ot*.16+Ut[0]*.05)*Q+.55*ut+dt*.2,-.06,pt),.05,lt),y.fw=we(we(.06+.3*it*Q+ut*.55+Ct(et*.05,-.12,.35)*(1-ut),.02,pt),.36,lt)+W.ry*.2,y.hz=we(-.03+.07*it*(1-ut),.05,pt)-.03*lt,y.hp=we(-.1,.06,pt)-.12*ut,et<-1.5&&ht<.4&&(y.fw-=.3*(1-ht/.4)),y.tw=nt*.55*(1-lt*.8)-(z.wind||0)*.25-z.sh*.6+(1-ot)*Q*(1-lt)*(.38*Math.cos(ft*4.4-.6)),y.hw=nt*.02+z.sh*.1,y.lx=nt*.34+Ut[1]*.06+(z.wz||0)*.06-(1-ot)*Q*(1-lt)*.42*Math.sin(ft*4.4+.2),y.hl=nt*.12;{let ne=k.p.clone().sub(z.pos).add(ve(0,-.9,0)).normalize().applyQuaternion(z.rot.clone().invert()),Tt=Math.atan2(ne.x,ne.z),U=1-on(1.35,2,Math.abs(Tt));y.hY=we(nt-z.sh*.3,Ct(Tt,-1.25,1.25),U*(ot>.25||lt>.2?1:.6)),y.hP=we(dt>.3?Ct(et*.2,-.75,.6):.12,Ct(Math.asin(Ct(-ne.y,-1,1))*.75,-.6,.75),bt>.2?U:0),y.hR=-y.lx*.1}let B=z.sh*.95-nt*.3*(1-lt),It=(.05+ot*.04+Ut[1]*.03)*Q*(1-lt),Gt=it*Q*(1-lt)*(1-ut),ee=W.ly*.26+(.12+.4*Gt)*(1-lt)-.1*lt;y.sl=[.09+lt*.03,.26*z.tk[0]*(1-z.tk[1]),It-.26*Gt+.06*lt,ee-It*.6,B+.05,nt*.06],y.sr=[-.09-lt*.03,.26*z.tk[1]*(1-z.tk[0]),-It-.3*Gt+.02*lt,ee+It*.8,B-.03,nt*.06],y.kl=-.04,y.kr=.04;let Lt=ne=>{let Tt=ne>0?0:1,U=Ct(ne*nt),T=Ct(-ne*nt),Y=1-ot,st=Tt?[.52,-.02,.2]:[.5,.26,.34],ct=Math.cos(ft*5.2+(Tt?2.5:0)),X=Math.sin(ft*5.2+(Tt?2.5:0)),vt=Tt?[.24,-.42,.34]:[.28,-.34,.4],mt=Tt?[.52,-.08,.22]:[.48,.04,.36];return[.5-T*.12+X*.05*Y+Ut[Tt]*.03,(.05+ct*.24)*Y-U*.14+T*.32+Ut[1-Tt]*.07,(.06-X*.3)*Y-U*.26+T*.3+Ut[Tt]*.06].map((yt,ie)=>we(we(we(yt,vt[ie],ut*.85),st[ie],pt),mt[ie],lt*.85))};g(y,Lt(1),Lt(-1)),y.pd=[[.55,-.25,-.6],[-.65,-.35,-.35]],y.pk=3.4,y.hk=pt>.3?[11.5,.6]:[7.6,.5],ht<.2&&(y.ck=[30,.8]),F.grab&&_(y,R)}function _(y,L){let{G:R,sk:z}=i;if(z.bd){Object.assign(y,uu[R.grab.s>0?"L":"R"][R.grab.g],{abs:1,c:1.05});return}let F=Wv[R.grab.g],W=R.grab.s<0,k=W?1:0;W&&(F=qv(F)),y.c=1.04,y.fw=F.fw,y.lx=F.lx||0,y.tw=F.tw||0,y.hw=0,y.hz=F.hz||0,y.hy=F.hy||0,y.hp=-.1,y.sl=F.sl.slice(),y.sr=F.sr.slice();for(let nt=0;nt<7;nt++){let ot=u(y),ht=d(ot,k).distanceTo(f(F.at[0]?y.sr:y.sl,F.at))-.47;if(ht<.005)break;y.sl[1]+=ht*.55,y.sr[1]+=ht*.5,R.grab.g!="method"&&(y.fw=Math.min(1.5,y.fw+ht*.5)),y.lx+=(W?-1:1)*ht*(F.at2?0:.5)}y.at=[],y.at[k]=F.at,F.at2&&(y.at[1-k]=F.at2);let q=F.f||[.5,.3,0],et=[q[0],q[1]+Math.sin(L*3.7)*.05,q[2]+Math.cos(L*3.1)*.05];W?y.hl0=et:y.hr0=et,y.hY=(W?-1:1)*.35+y.tw*.6,y.hP=Ct(y.fw*.45,0,.6),y.pd=[[.5,.1,-1],[-.5,.1,-1]],y.pk=5,y.el=[.4,.4,0],y.er=[-.4,.4,0]}function A(y,L,R){let{P:z}=i,F=ga(z.yaw-Math.atan2(z.vel.x,z.vel.z)),W=Math.cos(F),k=Math.sin(F),q=Math.abs(k),et=Ct(z.bx||0,-1.15,1.15),nt=Ct(et+Ct(z.bxv||0,-2.5,2.5)*.16,-1.2,1.2),ot=Ct(Math.abs(nt)-.25,0,.9),ht=z.arm==1&&z.low||0,V=z.wind||0,Q=z.rs||0,ft=h(R*.9,1),it=h(R*.8,2);y.c=.36+q*.06+ht*.6+ot*.22,y.fw=.34+q*.08+ht*.35+nt*k*.62+ot*.1,y.lx=nt*W*1.25+ft*.1,y.hx=-nt*W*.13,y.hz=-.02-nt*k*.12,y.hl=nt*W*.16,y.hp=-.06;let pt=-F;y.tw=Ct(pt,-1.5,1.5)*.5*(Math.abs(F)>2.2?.5:1)-V*.7+Ct(Q*.09,-.5,.5),y.hw=Ct(pt,-1.5,1.5)*.12,y.hY=Math.abs(pt)>2.2?1.7*Math.sign(pt||1):Ct(pt,-1.35,1.35),y.hP=.3,y.hR=nt*W*.2;let ut=we(.105,.17,q);y.sl=[ut,0,.03*W,0,.03,0],y.sr=[-ut,0,-.03*W,0,-.05,0],y.kl=.12*q,y.kr=-.12*q;let lt=-Math.sign(k||1),bt=dt=>{let Ut=dt>0?0:1,B=q*(lt*dt>0?1:0),It=q-B,Gt=R*10.5+(Ut?2.3:0);return[.56+B*.02-It*.04+ot*.06,.02+(Ut?-.05:.06)+B*.08+It*.14-dt*nt*W*.52+Math.abs(nt)*q*.24+(Ut?ft:it)*.16+Math.sin(Gt)*.26*ot,.12+B*.08-It*.06-nt*k*.42+dt*it*.1+Math.cos(Gt)*.26*ot-ht*.25]};g(y,bt(1),bt(-1)),y.pd=[[.75,-.5,-.3],[-.7,-.6,-.35]],y.pk=3.6,y.hk=[9,.5],t.want=-et*.17,t.tx=ve(-k,0,W)}function E(y,L,R){let{P:z}=i,F=Math.sin(R*1.3)*.05;if(z.lift?.tb){Object.assign(y,{c:.18,fw:.02,hz:-.06,tw:.15,hY:.2+h(R*.3,5)*.8,hP:.05}),y.sl=[.13,0,.03,0,0,0],y.sr=[-.13,0,-.03,0,0,0],g(y,[.3,-.12,.3],[.32,-.34,.2]),y.pd=[[.1,-.5,-.9],[-.1,-.5,-.9]];return}Object.assign(y,{c:.92,hz:-.12,hy:.06,hp:-.05,lx:.12}),y.fw=.1+h(R*.25,3)*.12,y.tw=.1+h(R*.2,4)*.3,y.hY=h(R*.22,5)*1.8,y.hP=.12+h(R*.3,6)*.4,y.sl=[.17,.02,.24,.14+F,.05,0],y.sr=[-.15,.03,.2,.08-F*.7,-.08,0],g(y,[.24,-.36,.3],[.44,-.16,.16]),y.pd=[[.1,-.5,.7],[.35,-.4,.7]]}function P(y){let{P:L,sk:R}=i,z=R.bd?Yv:Xv,F=0;for(;F<z.length-1&&L.ut>=z[F+1][0];)F++;let W=z[F][1],k=z[Math.min(z.length-1,F+1)][1],q=F<z.length-1?on(.35,1,(L.ut-z[F][0])/(z[F+1][0]-z[F][0])):0;for(let et in k){let nt=W[et]??(Array.isArray(k[et])?k[et]:0);y[et]=Array.isArray(k[et])?k[et].map((ot,ht)=>we(nt[ht],ot,q)):we(nt,k[et],q)}y.abs=1,y.pd=[[.4,-.15,-1],[-.45,-.1,-1]]}function D(y,L){let{P:R,G:z,S:F,K:W,DM:k,rag:q,world:et,RP:nt,sk:ot,ttl:ht}=i,V=R.vel.length(),Q=F.state=="menu"&&!k.on,ft=Math.max(y,.001);if(R.st=="crash"&&q.on){ot.uf.value=Ct(V/20,.05,1),ot.bend(Ct(q.imp*.03,0,.3),Ct(q.imp*.03,0,.3),y),ot.drive(q),t.fresh=1,t.st="crash";return}(s.distanceTo(R.pos)>4||t.st=="still"!=Q)&&(t.fresh=1),s.copy(R.pos);let it=Q?"still":R.st,pt=t.st;t.st=it,a=Math.max(1,Math.ceil(y*240)),o=y/a,t.fresh&&(e.copy(R.vel),t.d=t.dv=t.lift=t.tip=t.sl=t.gk=0,t.roll=R.tilt||0,t.ab.t=9);let ut=R.vel.clone().sub(e).clampLength(0,14);e.copy(R.vel);let lt=it=="ground"||it=="rail",bt=it=="rail"?Gv:R.n,dt=lt&&!Q?Ct(ut.dot(bt),-5,9):0;t.wob=lt?Math.min(1,Math.max((R.wob||0)*1.6,Ct((Math.abs(R.bf||0)-.4)*1.7),Ct((R.imb||0)*2.6))):0,t.tone=we(t.tone,(.7+.3*W.brace)*(1-.4*t.wob),t.fresh?1:Cs(8,y));let Ut=Math.sqrt(Ct(t.tone,.3,1.4));t.dv+=dt*.9;{let at=Math.abs(R.tilt||0);it=="ground"&&pt=="ground"&&(t.dv+=Ct(at-(t.at0??at),-.2,.2)*1.4),t.at0=at}{let at=lt?7.6*Ut:20,xt=lt?.56:1;for(let qt=0;qt<a;qt++)t.dv+=(-t.d*at*at-2*xt*at*t.dv)*o,t.d+=t.dv*o}let B=t.d>0?ep(t.d,.4):ep(t.d,.12);{let at=Math.asin(Ct(ve(0,0,1).applyQuaternion(R.rot).y,-1,1));t.sp0=t.fresh?at:we(t.sp0,at,Cs(1.6,y)),t.sl=lt?Ct(t.sp0-at,-.5,.5):0}if(t.ab.t+=y,it=="ground"&&pt=="air"&&z.air>.3&&!t.fresh){let at=Math.abs(R.wy)>1?Math.sign(R.wy):t.ab.s=-t.ab.s;t.ab={t:0,s:at,k:Ct(.35+dt*.09,0,1)}}let It={c:.2,fw:.3,lx:0,tw:0,hx:0,hy:0,hz:0,hp:0,hw:0,hl:0,hY:0,hP:0,hR:0,kl:0,kr:0};t.want=0,Q?M(It,y,L):it=="ground"?x(It,y,L):it=="air"?b(It,y,L):it=="rail"?A(It,y,L):it=="lift"?E(It,y,L):P(It),It.sl||=[.13,0,0,0,0,0],It.sr||=[-.13,0,0,0,0,0];let Gt=R.rot.clone();t.roll=Q?0:lt?we(t.roll,(R.tilt||0)*(R.stop>.2?.5:1),Cs(it=="rail"?9:40,y)):t.roll*Math.exp(-5*y),t.tip=we(t.tip,t.want,Cs(10,y)),Math.abs(t.tip)>.001&&t.tx&&Gt.multiply(new me().setFromAxisAngle(t.tx,t.tip)),Math.abs(t.roll)>1e-4&&Gt.multiply(new me().setFromAxisAngle(ve(0,0,1),t.roll));let ee=Gt.clone().invert(),Lt=n.clone().invert().multiply(Gt);Lt.w<0&&Lt.set(-Lt.x,-Lt.y,-Lt.z,-Lt.w),n.copy(Gt);let ne=r.clone();r.set(Lt.x,Lt.y,Lt.z).multiplyScalar(t.fresh?0:2/ft).clampLength(0,9);let Tt=t.fresh?ve():r.clone().sub(ne).clampLength(0,4),U=ut.clone().applyQuaternion(ee);if(!Q&&it!="up"&&t.s.fw){let at=u({...It,c:t.s.c.x,fw:t.s.fw.x,tw:t.s.tw.x,lx:t.s.lx.x}),xt=at.C.sub(at.H).add(ve(0,.2,0).applyQuaternion(at.tq)),qt=xt.clone().cross(U.clone().negate()).divideScalar(.19),kt=it=="air"?.12:.34;c("fw",Ct(qt.x*kt,-4,4)),c("lx",Ct(-2*qt.z*kt*.8,-4,4)),c("tw",Ct(qt.y*kt-(lt?Tt.y*.35:0),-3,3)),c("hP",Ct(qt.x*kt*.5,-2,2)),it=="air"&&(c("sl4",-Tt.y*.5),c("sr4",-Tt.y*.42),c("sl3",-Tt.x*.2),c("sr3",-Tt.x*.24))}if(it=="ground"&&pt=="air"&&ot.fv&&(ot.fv.x+=dt*.9,ot.fv.y+=dt*.7),it=="air"&&pt=="ground"&&R.popped&&!t.fresh){c("c",-7),c("fw",-1.2);for(let at=0;at<2;at++)t.hv[at].y+=at?1.2:2.6,t.hv[at].z+=at?2.2:3}R.lk=0;let T={};for(let at in np){let xt=at=="c"&&It.ck||It.sw||np[at];T[at]=l(at,It[at]||0,xt[0]*Ut,xt[1])}T.c=Ct(T.c+B/.46,-.1,1.16),T.fw+=l("ff",lt?Ct(B,0,.4)*1.5:0,lt?7:6,lt?.6:.9);let Y=lt?[34,.9]:it=="up"?[9,.9]:[11,.55];for(let at of["sl","sr"])T[at]=It[at].map((xt,qt)=>l(at+qt,xt,Y[0]*(at=="sr"?.9:1),Y[1]));let st=nt.clone();if(it=="air"){let at=1-Math.exp(-z.air*5);t.lift=we(t.lift,Ct(T.c,0,1.1)*.34*on(0,.28,ht.t),Cs(8,y)),st.add(ve(0,.92*at,0)).sub(ve(0,.92*at-t.lift,0).applyQuaternion(R.rot)),ht.t<.25&&st.lerp(nt,1-ht.t/.25)}else t.lift=we(t.lift,0,Cs(20,y)),t.lift>.001&&st.add(ve(0,t.lift,0).applyQuaternion(R.rot));ot.root.quaternion.copy(Gt),ot.root.position.copy(st);let ct=[0,0];if(it=="ground"&&!ot.bd){let at=ve(0,1,0).applyQuaternion(Gt),xt=R.n.y/Math.max(.5,at.dot(R.n)),qt=(kt,pe)=>{let O=ve(kt[0],kt[1],kt[2]+pe).applyQuaternion(Gt).add(st);return Ct((et.height(O.x,O.z)+.012-O.y)*xt,-.03,.22)};for(let kt of[T.sl,T.sr]){let pe=qt(kt,.8),O=qt(kt,0),Et=qt(kt,-.7),J=Ct((pe-Et)/1.5,-.12,.12),rt=1-Math.min(1,Math.abs(R.press));kt[1]+=O*rt,kt[3]-=J*rt,ct[0]+=Ct((pe-O-J*.8)/.41,-.05,.4)*rt/2,ct[1]+=Ct((Et-O+J*.7)/.29,-.05,.4)*rt/2}}let X=u(T),vt=dl(T.fw*.62,T.tw,T.lx*-.34),mt=[],yt=it=="air"&&It.at?1:0;t.gk=yt?Math.min(1,t.gk+y/.24):Math.max(0,t.gk-y/.16),yt&&(t.at=It.at);for(let at=0;at<2;at++){let xt=at?-1:1,qt=at?It.hr0:It.hl0,kt=[0,0,0],pe=It.abs?ve(...(at?It.R:It.L)||[xt*.4,.8,.2]):ve(qt[0]*xt,qt[1],qt[2]).applyQuaternion(vt).add(X.C),[O,Et]=It.sw||It.hk||(at?[8.4,.5]:[9.4,.46]),J=O*Ut;(t.fresh||!t.h[at])&&(t.h[at]=pe.clone(),t.hv[at]=ve());let rt=t.h[at],At=t.hv[at],Rt=ve();!Q&&it!="up"&&(At.addScaledVector(U,-.3),At.addScaledVector(Tt.clone().cross(rt.clone().sub(X.C)),-.35),Rt.copy(r).cross(r.clone().cross(ve(rt.x,0,rt.z))).multiplyScalar(-.45));for(let qe=0;qe<a;qe++)At.x+=((pe.x-rt.x)*J*J-2*Et*J*At.x+Rt.x)*o,At.y+=((pe.y-rt.y)*J*J-2*Et*J*At.y+Rt.y)*o,At.z+=((pe.z-rt.z)*J*J-2*Et*J*At.z+Rt.z)*o,rt.addScaledVector(At,o);let se=rt.clone(),ze=t.at&&t.at[at];if(ze&&t.gk>0){let qe=on(0,1,t.gk),ci=f(ze[0]?T.sr:T.sl,ze);se.lerp(ci,qe),se.x+=xt*Math.sin(qe*Math.PI)*.12,yt&&qe>=1&&(rt.copy(ci),At.multiplyScalar(.5)),kt[0]=.02*xt*qe,kt[1]=-.03*qe,kt[2]=.05*qe}else{let qe=ve(0,1,0).applyQuaternion(X.tq),ci=se.clone().sub(X.H);ci.addScaledVector(qe,-Ct(ci.dot(qe),0,.62));let hs=ci.length();if(hs<.23&&se.addScaledVector(hs>.001?ci.divideScalar(hs):ve(xt,0,0),.23-hs),!It.abs){let hi=S(T,at,X);w(se,hi[0],hi[1],.14,xt)}kt[1]=Ct((se.y-d(X,at).y)*.35,-.02,.06)}let Qe=d(X,at,kt),_e=se.clone().sub(Qe),Sn=_e.length();Sn>.535&&se.copy(Qe).addScaledVector(_e,.535/Sn),mt[at]=se,T[at?"cr":"cl"]=kt}T.el=(It.el||[.1,.1,0]).map((at,xt)=>l("el"+xt,at,9,.8)),T.er=(It.er||[-.1,.1,0]).map((at,xt)=>l("er"+xt,at,9,.8));let ie=C(It,T,X,mt,Gt,ee,st,y);if(it=="ground"||it=="rail"||it=="air"){let at=it=="ground"?R.press:0,xt=R.arm==1&&it=="ground"&&R.low||0,qt=it=="ground"?Math.abs(R.tilt||0)*.15+Ct(((R.N??W.grav)/W.grav-1)*.08,-.03,.2):it=="rail"?-.03:0;ot.bend(qt*.7+ct[0]+Math.max(0,at)*.42+xt*.04-Math.max(0,-at)*.03,qt*.7+ct[1]+Math.max(0,-at)*.46+xt*.03,y)}else ot.bend(0,0,y);ot.uf.value=Ct(V/24,.06,1.2);let gt=T.tw+Ct(T.hY-T.tw,-1.3,1.3),Dt=Ct(T.hP,T.fw-1.15,T.fw+.55),jt=ot.bd&&It.abs&&it!="up";if(ot.set(br.P({raw:1,...T,hY:void 0,head:gt-T.tw*.5,hpitch:Dt-T.fw*.32+.08,hroll:T.hR+T.lx*.2,L:jt?It.L:mt[0].toArray(),R:jt?It.R:mt[1].toArray(),abs:jt?1:0,pl:ie[0],pr:ie[1]}),1,y),t.e=T,t.fresh=0,it=="up")ot.blend(on(0,.65,R.ut),ot.bd?on(0,.65,R.ut):on(1.2,1.7,R.ut));else if(ot.sn&&(ot.sn=null),!Q){let at=ot.points(),xt=q.pre;q.pre={p:at,v:xt&&xt.p.length==at.length&&pt==it?at.map((qt,kt)=>qt.clone().sub(xt.p[kt]).divideScalar(ft)):null,t:L}}}function S(y,L,R){let z=L?-1:1,F=ve(.095*z,0,0).applyQuaternion(R.hq).add(R.H),W=f(L?y.sr:y.sl,[0,0,.17,-.05]),k=W.clone().sub(F),q=Math.min(k.length(),(xa+hu)*.998),et=k.normalize(),nt=(xa*xa-hu*hu+q*q)/(2*q),ot=Math.sqrt(Math.max(0,xa*xa-nt*nt)),ht=ve(.18*z+(L?y.kr:y.kl),.15,1.6);return ht.addScaledVector(et,-ht.dot(et)).normalize(),[F,F.clone().addScaledVector(et,nt).addScaledVector(ht,ot),W]}function w(y,L,R,z,F){let W=R.clone().sub(L),k=Ct(y.clone().sub(L).dot(W)/(W.lengthSq()||1)),q=y.clone().sub(L).addScaledVector(W,-k),et=q.length();et>=z||(q.x+=F*.05,y.addScaledVector(q.normalize(),z-et))}function C(y,L,R,z,F,W,k,q){let{P:et,world:nt,sk:ot}=i,ht=[];for(let V=0;V<2;V++){let Q=V?-1:1,ft=z[V].clone().applyQuaternion(F).add(k),it=ve(...y.pd?y.pd[V]:[.18*Q,-.55,-.8]).normalize().applyQuaternion(F);(t.fresh||!t.p[V])&&(t.p[V]=it.clone(),t.pw[V]=ve(),t.hw[V]=ft.clone(),t.hvw[V]=et.vel.clone());let pt=t.p[V],ut=t.pw[V],lt=ft.clone().sub(t.hw[V]).divideScalar(Math.max(q,.001)),bt=lt.clone().sub(t.hvw[V]).clampLength(0,2.2);if(t.hw[V].copy(ft),t.hvw[V].copy(lt),y.plant&&!ot.bd){let B=ve(y.plant[V][0],0,y.plant[V][1]).applyQuaternion(F).add(k);B.y=nt.height(B.x,B.z)+.02,pt.copy(B.sub(ft).normalize()),ut.set(0,0,0)}else{ut.addScaledVector(bt,-.7);let B=y.pk||6.5,It=ve();for(let ee=0;ee<a;ee++)It.copy(it).sub(pt).multiplyScalar(B*B),It.y-=6.7,It.addScaledVector(pt,-It.dot(pt)).addScaledVector(ut,-.64*B),ut.addScaledVector(It,o),ut.addScaledVector(pt,-ut.dot(pt)).clampLength(0,9),pt.addScaledVector(ut,o).normalize();let Gt=nt.height(ft.x+pt.x*wr,ft.z+pt.z*wr)+.04;if(ft.y+pt.y*wr<Gt){let ee=Ct((Gt-ft.y)/wr,-.98,.9),Lt=Math.sqrt(1-ee*ee)/(Math.hypot(pt.x,pt.z)||1);pt.set(pt.x*Lt,ee,pt.z*Lt),ut.y<0&&(ut.y*=-.15)}}let dt=pt.clone().applyQuaternion(W),Ut=S(L,V,R);for(let B of[.35,.6,.85]){let It=z[V].clone().addScaledVector(dt,B*wr),Gt=It.clone();w(It,Ut[0],Ut[1],.13,Q),w(It,Ut[1],Ut[2],.11,Q),It.x*Q<.1&&It.y<.75&&(It.x=Q*.1),dt.addScaledVector(It.sub(Gt),1/(B*wr)).normalize()}ht[V]=dt.toArray()}return ht}return D.M=t,D}var En=(i,t,e,n,s,r,a)=>({k:"jump",x:i,z:t,R:e,h:n,T:s,Ld:r,w:a}),Vt=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),ln=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),Bn={cloudline:{n:"Cloudline Park",d:"Three jump lines, rail garden, superpipe",time:"cycle",sc:[...ln(-112,-385,8,100,(i,t)=>En(i,t,7,1.5,8,19,7)),...ln(-70,-370,6,128,(i,t)=>En(i,t,10,2.5,13,25,8)),...ln(-18,-330,4,198,(i,t)=>En(i,t,16,4.6,24,40,11)),{k:"pipe",x:112,z0:-330,z1:-60},{k:"dome",x:112,z:30,r:13,h:2.6},{k:"roller",x:112,z:90,w:16,h:1.5,len:16},{k:"roller",x:112,z:120,w:16,h:1.7,len:16},{k:"cone",x:46,z:94,r:7,h:2.2},{k:"cone",x:58,z:-121,r:5.5,h:1.6},...ln(84,-20,2,110,(i,t)=>({k:"cone",x:i,z:t,r:8,h:3.4})),{k:"dome",x:-40,z:420,r:18,h:3.6},{k:"dome",x:30,z:440,r:14,h:2.8}],rails:[Vt("box",34,-400,9),Vt("box",58,-400,12),Vt("rail",34,-350,11),Vt("flatdown",58,-350,13),Vt("kink",34,-298,15),Vt("rainbow",58,-298,11,{A:1.5}),Vt("s",34,-242,14),Vt("up",58,-242,12),Vt("kink",34,-186,18),Vt("box",58,-186,10,{h:.7}),Vt("rail",34,-128,20),Vt("rainbow",58,-128,14,{A:2.1}),Vt("flatdown",34,-64,17),Vt("ledge",58,-64,14),Vt("kink",34,8,22),Vt("s",58,8,18),Vt("rainbow",46,85,18,{A:2.7}),Vt("rail",34,150,24),Vt("kink",58,150,20),Vt("ledge",112,180,16),Vt("rail",100,240,14),Vt("rainbow",124,240,12,{A:1.6}),Vt("box",5,330,16),Vt("kink",46,240,18),Vt("rainbow",46,320,14,{A:1.8}),...ln(12,-392,9,82,(i,t,e)=>Vt(["rail","flatdown","rainbow","box","kink","up","rail","s","rainbow"][e],i,t,12+e%3*3,{A:1.3+e%3*.4})),...ln(82,150,3,80,(i,t,e)=>Vt(["s","flatdown","rainbow"][e],i,t,14,{A:2}))],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["XL line",-18,-425,74],["Rail garden",46,-440,34],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[14,-380],[14,-300],[74,-340],[74,-180],[14,-160],[14,-60],[74,-60],[74,60],[14,90],[14,190],[74,200],[74,300],[-92,-330],[-92,-200],[-92,-80],[-92,40],[-92,160],[-92,260],[96,-280],[96,-200],[96,-110]],b:[[-148,-452,14,10,.2,5],[140,452,20,12,-.2,6],[-128,455,13,10,.3,5],[96,470,12,9,.1,5]]},crown:{n:"Crown Slopestyle",d:"Contest course: rails, giant kickers, pipe finish",time:"teal",sc:[...[-215,-55,110].flatMap(i=>[En(-40,i,11,2.9,15,29,9),En(2,i,16,4.4,23,40,11),En(48,i,19,5.5,30,48,12)]),{k:"pipe",x:0,z0:275,z1:500},{k:"cone",x:-52,z:235,r:11,h:4},{k:"cone",x:54,z:240,r:11,h:4}],rails:[Vt("flatdown",-36,-455,16),Vt("rainbow",0,-455,18,{A:2.4}),Vt("kink",36,-455,19),Vt("box",-18,-455,14),Vt("rail",18,-455,16),Vt("up",-36,-385,17),Vt("s",0,-385,20),Vt("flatdown",36,-385,18),Vt("ledge",18,-385,15),Vt("rail",-18,-385,18),Vt("kink",-36,-318,24),Vt("rail",0,-318,26),Vt("rainbow",36,-318,22,{A:3.2}),Vt("box",18,-318,16,{h:.75}),Vt("log",-18,-318,16)],spots:[["Course start",0,-505,30],["Kicker row, medium",-40,-275,52],["Kicker row, big",2,-285,64],["Kicker row, giant",48,-290,74],["Pipe finish",0,215,46]],lifts:[["chair_lift",[[-94,500],[-94,-510]]]],lamps:[-440,-340,-240,-130,-20,90,200,310,420].flatMap(i=>[[-72,i],[80,i+30]]),b:[[-60,-528,16,9,.1,5],[62,-532,14,9,-.15,5],[70,520,22,12,.1,6]]},ridge:{n:"Wolf Ridge",d:"Natural gully, spines, cliffs, tight trees",time:"violet",sc:[...ln(0,-420,7,140,(i,t,e)=>({k:"cliff",x:[-70,62,-64,78,-82,58,-70][e],z:t,w:[26,30,24,32,28,30,34][e],h:[2.8,3.8,4.6,5.2,3.6,6,7.2][e],run:22})),...ln(0,-470,22,46,(i,t,e)=>({k:"dome",x:(e%2?1:-1)*(58+Math.sin(e*2.7)*26),z:t+Math.cos(e*3.1)*12,r:5+e%3*1.8,h:1.6+e%4*.5}))],rails:[Vt("log",60,-380,14),Vt("log",-58,-150,17),Vt("log",64,90,18),Vt("log",-66,330,20)],spots:[["The gully",3,-575,34],["Spine face",70,-540,30],["Cliff bands",-70,-520,32],["Lower gully",27,60,40]],lifts:[["chair_lift",[[150,540],[150,-590]]]],lamps:[]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...ln(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...ln(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),En(-60,-250,9,2.2,9,26,8),En(58,60,11,2.8,12,32,9),En(-50,260,12,3,14,34,9)],rails:[Vt("log",6,-330,13),Vt("log",-22,-90,16),Vt("log",30,170,15),Vt("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...ln(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...ln(0,-318,7,96,(i,t,e)=>[Vt("ledge",-5,t,11),Vt("ledge",6,t+3,9,{h:.75}),Vt("kink",-1,t+14,13)][e%3]),...ln(0,-300,6,110,(i,t,e)=>Vt(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:ln(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...ln(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...ln(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...ln(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.2,len:20})),En(0,-300,8,1.8,9,20,8),En(0,-200,9,2.1,10,22,8),En(0,-95,10,2.5,12,25,9),En(0,30,12,3.1,15,30,10),En(0,165,14,3.8,19,36,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...ln(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[Vt("rainbow",50,-330,12,{A:1.4}),Vt("rainbow",50,-265,15,{A:2}),Vt("box",50,-205,14),Vt("rainbow",48,-90,20,{A:3}),Vt("s",48,-20,20),Vt("rail",48,110,18),Vt("rainbow",46,170,24,{A:3.6}),Vt("kink",-62,60,18),Vt("flatdown",-62,120,15),Vt("box",-62,185,18),Vt("rail",-62,250,22),Vt("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var wt=i=>document.getElementById(i),Nt=(i,t=0,e=1)=>i<t?t:i>e?e:i,ge=(i,t,e)=>i+(t-i)*e,Ht=(i=0,t=0,e=0)=>new N(i,t,e),Kn=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),ce=(i,t)=>1-Math.exp(-i*t),Ce={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},jn={day:{n:"Midday",el:36,az:-38,sun:[1,.95,.86],si:4.7,z:[.018,.13,.47],m:[.09,.36,.74],h:[.5,.75,.92],c:[1.05,1.05,1.08],s:[1,.88,.66],env:.72,fog:1/17e3,fs:[.95,.92,.85],cl:.5,snow:0,ex:.74,vol:5e-5,night:0,wind:.35},teal:{n:"Morning",el:25,az:-58,sun:[1,.8,.6],si:5.8,z:[.018,.14,.36],m:[.13,.42,.62],h:[.86,.72,.62],c:[1.15,.8,.7],s:[1,.66,.4],env:.72,fog:1/16e3,fs:[1.05,.74,.52],cl:.56,snow:0,ex:.96,vol:11e-5,night:0,wind:.3},sunset:{n:"Sunset",el:11,az:14,sun:[1,.6,.38],si:6,z:[.035,.075,.25],m:[.26,.24,.44],h:[1.05,.52,.36],c:[1.3,.66,.52],s:[1,.5,.24],env:.76,fog:1/13e3,fs:[1.1,.5,.3],cl:.58,snow:0,ex:.92,vol:9e-5,night:0,wind:.3},violet:{n:"Dusk",el:24,az:-105,sun:[1,.62,.46],si:5.8,z:[.06,.11,.29],m:[.3,.33,.5],h:[.95,.62,.6],c:[.92,.74,.86],s:[.95,.52,.42],env:.82,fog:1/16e3,fs:[.95,.52,.55],cl:.54,snow:0,ex:1.12,vol:1e-4,night:0,wind:.3},haze:{n:"Pink haze",el:14,az:6,sun:[1,.6,.5],si:3.4,z:[.82,.42,.48],m:[.95,.46,.52],h:[1.02,.52,.55],c:[1.05,.6,.62],s:[1,.5,.4],env:.85,fog:1/520,fs:[1.3,.72,.62],cl:.2,snow:0,ex:.98,vol:6e-4,night:0,wind:.6},night:{n:"Night",el:40,az:30,sun:[.5,.66,1],si:.85,z:[.004,.007,.03],m:[.007,.012,.045],h:[.016,.026,.075],c:[.05,.06,.11],s:[.08,.11,.2],env:.8,fog:1/9e3,fs:[.03,.05,.1],cl:.36,snow:0,ex:1.7,vol:3e-4,night:1,wind:.25},storm:{n:"Snowfall",el:40,az:20,sun:[.86,.92,1],si:1.05,z:[.42,.48,.55],m:[.5,.56,.63],h:[.62,.68,.75],c:[.7,.75,.8],s:[.4,.4,.4],env:1.25,fog:1/520,fs:[.7,.75,.8],cl:.98,snow:1,ex:.92,vol:.0011,night:0,wind:1.6}},gu={low:{hp:640,ms:2,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{hp:900,ms:4,sh:2048,near:260,nr:66,far:1500,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6,vol:7,ssr:0},npc:3,soft:0},high:{hp:1080,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,vol:14,ssr:20,hq:1},npc:5,soft:16},ultra:{hp:1600,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:20,vol:26,ssr:34,hq:1},npc:6,soft:20}},_l=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),K={place:Ce.get("park","cloudline"),spot:0,sky:null,q:Ce.get("q",_l?"medium":"high"),look:{gear:0,...al[0],...Ce.get("look",{})},snd:Ce.get("snd",!0),cam:Ce.get("cam",0),mus:Ce.get("mus",!0),ov:Ce.get("ov2",!1),state:"boot"};Bn[K.place]||(K.place="cloudline");var _i=new URLSearchParams(location.search);_i.get("q")&&(K.q=_i.get("q"));_i.get("sky")&&(K.sky=_i.get("sky"));_i.get("place")&&(K.place=_i.get("place"));var hn={...gu[K.q]||gu.medium},Mi=new To({canvas:wt("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});Mi.shadowMap.enabled=!0;Mi.shadowMap.type=Vh;Mi.toneMapping=gi;Mi.outputColorSpace=ji;var $e=new Ms;$e.fog=new Ao(16777215,1e-5);var Ot=new fn(62,1,.12,6e4),Pn=new ca(16777215,4);Pn.castShadow=!0;Pn.shadow.mapSize.set(hn.sh,hn.sh);var ba=34;Object.assign(Pn.shadow.camera,{left:-ba,right:ba,top:ba,bottom:-ba,near:1,far:420});Pn.shadow.bias=-4e-4;Pn.shadow.normalBias=.05;Pn.shadow.radius=2.2;$e.add(Pn,Pn.target);var Wn=new ca(16777215,0);Wn.castShadow=!0;Wn.shadow.mapSize.set(hn.sh2,hn.sh2);var pl=190;Object.assign(Wn.shadow.camera,{left:-pl,right:pl,top:pl,bottom:-pl,near:1,far:1100});Wn.shadow.bias=-9e-4;Wn.shadow.normalBias=.35;Wn.shadow.autoUpdate=!1;Wn.shadow.needsUpdate=!0;$e.add(Wn,Wn.target);var xu=Ht(1e9,0,0);Fd(hn.soft);Bd();var Ml=Yd(),El=new de(new Bo(100,48,32),Ml);El.frustumCulled=!1;El.renderOrder=5;$e.add(El);var Rr=Zd(_l?2200:5e3);$e.add(Rr);var tt=new nl($e,hn);tt.initTrees(Mi);var Qn=new sl($e,hn.spray),rs=new pa($e),Pr=new pa($e),Te=null,On=new ll,be=new hl;be.on=K.snd;be.mus=K.mus;var Zv=new Xe(4,4,{type:_n,samples:hn.ms}),oi=new jo(Mi,Zv);oi.renderToScreen=!0;var $v=new tl($e,Ot);oi.addPass($v);var Vn=null;if(hn.L){for(let i of[oi.renderTarget1,oi.renderTarget2])i.depthTexture=new ur(4,4,Ui);Vn=new il(Ot,hn.L),Vn.lights=[Pn,Wn],oi.addPass(Vn)}var bl=new _r(new _t(256,256),.22,.55,1.15);bl.enabled=!!hn.bloom;oi.addPass(bl);var ki=new yr({uniforms:{tDiffuse:{value:null},uEx:{value:1},uSp:{value:0},uSunP:{value:new N},uSunC:{value:new Ft},uT:{value:0},uA:{value:1},uN:{value:0},uFl:{value:0},uPx:{value:new _t(.001,.001)},uShp:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl,uShp;uniform vec2 uPx;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
{vec3 a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo*.92,hi*1.08);}
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
if(uSunP.z>0.&&uSunP.x>0.&&uSunP.x<1.&&uSunP.y>0.&&uSunP.y<1.){float vis=smoothstep(2.5,8.,dot(texture2D(tDiffuse,uSunP.xy).rgb,vec3(.33)));vec2 q=(u-uSunP.xy)*vec2(uA,1.);float rr=length(q),an=atan(q.y,q.x);float st=pow(abs(cos(an*3.+.4)),60.)*exp(-rr*9.)+pow(abs(cos(an*7.+1.)),90.)*exp(-rr*16.)*.7;c+=uSunC*vis*(st*2.2+exp(-rr*26.)*1.6);}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.42);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`});oi.addPass(ki);var vi=1;function Cl(){let i=innerWidth,t=innerHeight,e=Math.min(i,t),n=devicePixelRatio||1,s=Math.min(n,Math.max(1080,hn.hp)/e),r=Math.min(s,hn.hp/e)*vi;Mi.setPixelRatio(s),Mi.setSize(i,t,!1),oi.setPixelRatio(r),oi.setSize(i,t),Ot.aspect=i/t,Ot.updateProjectionMatrix(),Qn.m.material.uniforms.uH.value=Rr.material.uniforms.uH.value=t*r,ki.uniforms.uA.value=i/t,ki.uniforms.uPx.value.set(1/(i*r),1/(t*r)),ki.uniforms.uShp.value=ge(.85,.45,Nt((r/s-.6)/.4))}addEventListener("resize",Cl);Cl();var Jv=hn.L?hn.L.hq?5:3:2,as=new Go(16773336,0,60,.62,.65,1.4),Tu=Array.from({length:Jv},()=>new Wo(16763274,0,46,1.5));as.visible=!1;$e.add(as,as.target);for(let i of Tu)i.visible=!1,$e.add(i);function Kv(i){as.visible=!!i;for(let t of Tu)t.visible=!!i;as.intensity=60*Nt(i*1.6),tt.lampH&&(tt.lampH.material.emissiveIntensity=9*i)}var fu=null,Qv=new hr(Mi),Ea=jn.day;for(let i in jn)jn[i].k=i;var De={h:16.6,last:0,ev:0,busy:!1,w:null,sun:null},Rs=[[0,"night"],[4.9,"night"],[6.1,"teal"],[8.6,"day"],[15.8,"day"],[17.9,"sunset"],[19,"violet"],[20.3,"night"],[24,"night"]];function Au(i){let t=0;for(;t<Rs.length-2&&i>=Rs[t+1][0];)t++;let e=jn[Rs[t][1]],n=jn[Rs[t+1][1]],s=Nt((i-Rs[t][0])/(Rs[t+1][0]-Rs[t][0])),r={};for(let c in e)r[c]=typeof e[c]=="number"?ge(e[c],n[c],s):Array.isArray(e[c])?e[c].map((h,u)=>ge(h,n[c][u],s)):(s<.5?e:n)[c];let a=i>5.3&&i<19.7,o=a?(i-5.3)/14.4:(i+4.3)%24/9.6,l=Nt(Math.min(o,1-o)*(a?14:9));return r.el=Math.max(2.5,(a?43:46)*Math.sin(Math.PI*o)),r.az=a?ge(-98,64,o):ge(-60,70,o),r.sun=a?r.sun:jn.night.sun,r.si=(a?ge(5.2,4.2,Nt(r.el/30)):.85)*l*l*(3-2*l),r.night=a?Nt(1-(r.el-1)/9)*.6*(i>12||i<7?1:0):1,r.k="cycle",r}function Ra(i){if(K.sky=i,Ce.set("sky",i),i=="cycle"){De.sun=null,vu(Au(De.h),"cycle",1);return}vu(jn[i]||jn.day,i,1)}function jv(i){if(K.sky!="cycle"||(De.h=(De.h+i*24/780)%24,(De.last+=i)<.2))return;De.last=0,vu(Au(De.h),"cycle",0),(De.ev+=.2)>4&&(De.ev=0,dp());let t=re.uSun.value;De.w&&!De.busy&&(!De.sun||De.sun.angleTo(t)>.035)&&(De.busy=!0,De.sun=t.clone(),De.w.postMessage({sun:t.toArray()}))}function ty(){if(!De.w){try{De.w=new Worker("bake.js")}catch{return}De.w.onmessage=i=>{if(De.busy=!1,K.sky!="cycle"||De.id!=K.place)return;let{a:t,b:e}=i.data,n=tt.M,s=tt.Qd;for(let r=0,a=0;r<t.length;r++,a+=4)n[a+3]=t[r],s[a+1]=e[r];re.uMask.value.needsUpdate=!0,re.uNrm.value.needsUpdate=!0}}De.id=K.place,De.busy=!1,De.w.postMessage({H:tt.HS,N:tt.N,S:tt.S,n:tt.q.gi})}function vu(i,t,e){Ea=i;let n=i.el*Math.PI/180,s=i.az*Math.PI/180+Math.PI;re.uSun.value.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n)).normalize(),Pn.color.setRGB(...i.sun),Pn.intensity=i.si,re.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.si/4),re.uFogSun.value.setRGB(...i.fs),re.uNight.value=i.night,re.uWind.value=i.wind,re.uCloud.value=t=="day"?.5:t=="storm"||t=="haze"?0:.35,Kv(t=="cycle"?Math.max(.001,i.night):i.night),$e.fog.color.setRGB(...i.h),$e.fog.density=i.fog;let r=Ml.uniforms;r.cZ.value.setRGB(...i.z),r.cM.value.setRGB(...i.m),r.cC.value.setRGB(...i.c),r.cH.value.setRGB(...i.h),r.cS.value.setRGB(...i.s),r.uCl.value=i.cl,r.uStar.value=i.night,r.uDisc.value=0,ki.uniforms.uEx.value=i.ex,ki.uniforms.uSunC.value.setRGB(...i.s).multiplyScalar(t=="storm"?0:t=="sunset"?.22:Vn?.5:1),Vn&&(Vn.a.uniforms.uDen.value=i.vol,Vn.a.uniforms.uVC.value.setRGB(...i.sun).multiplyScalar(i.si),Vn.b.uniforms.uK.value=t=="storm"?.2:1),e&&(xu.x=1e9),Qn.m.material.uniforms.uAmb.value.setRGB(...i.h).multiplyScalar(.7).addScalar(i.night?.02:.12),Rr.visible=!0,Rr.material.uniforms.uA.value=i.snow?1:.1,Rr.material.uniforms.uCol.value.setRGB(...i.h).multiplyScalar(1.35),r.uDisc.value=t=="storm"?0:1;for(let[a]of[[rs],[Pr]])a.m.material.uniforms.uD.value.setRGB(i.h[0]*.42+i.m[0]*.25,i.h[1]*.46+i.m[1]*.3,i.h[2]*.5+i.m[2]*.4);e&&(dp(),tt.H&&tt.bakeSun(re.uSun.value))}function dp(){let i=Ea,t=Ml.uniforms;t.uDisc.value=0;let e=new Ms,n=new de(El.geometry,Ml);e.add(n);let s=new Ft(...i.h).lerp(new Ft(...i.sun),.25).multiplyScalar(i.night?.7:.62),r=new de(new pr(90,32).rotateX(-Math.PI/2),new Zn({color:s}));r.position.y=-6,e.add(r),fu?.dispose(),fu=Qv.fromScene(e,.02,.1,200),$e.environment=fu.texture,$e.environmentIntensity=i.env,t.uDisc.value=1,t.uDisc.value=i.k=="storm"?0:1}var Hn={grav:["Gravity",9.8,5,18,.1],air:["Air drag",1,0,2,.05],slow:["Time scale",1,.2,1,.05],tough:["Knockout force",1,.4,2.5,.05],brace:["Strength",1,0,2,.05],drag:["Base friction",1,.2,2,.05],grip:["Edge hold",1,.4,2,.05],turn:["Turn speed",1,.5,1.8,.05],stab:["Takeoff stabilizer",1,0,1,1],mag:["Magnet strength",.85,.3,2,.05],jib:["Turn speed on rails",1,.3,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Assist",.25,0,1,.05]},sp=[["General",["grav","air","slow"]],["Ragdoll",["brace","tough"]],["Ski",["drag","grip"]],["Steering",["turn"]],["Stabilizer",["stab"]],["Jib",["mag","jib"]],["Jump",["pop","spin","flip"]],["Landing assistant",["land"]]],yu={Realistic:{},Easy:{land:1,tough:1.7,brace:1.8,mag:1.6,pop:1.25,spin:1.15,flip:1.1},"No assists":{land:0,tough:.85,stab:0,mag:.6},Floaty:{grav:7,pop:1.3,land:.6,tough:1.4,air:.4},Street:{grav:11,pop:1.2,mag:1.2,jib:1.2,drag:.7}},Qt=Object.fromEntries(Object.entries(Hn).map(([i,t])=>[i,t[1]]));Object.assign(Qt,Ce.get("tw5",{}));var Cn=Ce.get("pn5","Realistic"),v={pos:Ht(),vel:Ht(),yaw:0,rot:new me,st:"ground",lean:0,slip:0,crouch:0,prev:Ht(),n:Ht(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},j={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},ae={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},Ze=On.read(),Ls=Ht(0,1,0),Pa=(i=v.rot)=>Ht(0,0,1).applyQuaternion(i);function Sa(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(v.yaw),o=Math.cos(v.yaw));let l=tt.height(i,t),c=(l-tt.height(i-a*r,t-o*r))/r,h=(tt.height(i+o*.4,t-a*.4)-tt.height(i-o*.4,t+a*.4))/.8;return{h:l,n:Ht(-a*c-o*h,1,-o*c+a*h).normalize()}}function Is(i,t){let e=Ht(Math.sin(t),0,Math.cos(t));e.addScaledVector(i,-e.dot(i)).normalize();let n=i.clone().cross(e);return new me().setFromRotationMatrix(new Kt().makeBasis(n,i,e))}function cs(){tt.boot=1,tt.warm(v.pos),tt.boot=0}function Rn(){let i=ae.sp/3.6;v.pos.set(ae.x,tt.height(ae.x,ae.z),ae.z),v.prev.copy(v.pos),cn.copy(v.pos),v.yaw=ae.yaw+(ae.sw?Math.PI:0),v.vel.set(Math.sin(ae.yaw)*i,0,Math.cos(ae.yaw)*i),We.on=!1,Te&&(Te.sn=null,Ds(0)),v.st="ground",v.rail=null,v.n=Sa(ae.x,ae.z,v.vel.x,v.vel.z).n,v.rot.copy(Is(v.n,v.yaw)),v.bf=v.bfv=v.imb=v.cat=v.sv=v.wz=v.bx=v.bxv=0,v.N=Qt.grav,v.pp=null,v.lean=v.wind=v.sh=v.slip=v.press=v.pr=v.wx=v.wy=v.tilt=v.tv=v.vw=0,v.hd=null,v.arm=v.held=v.low=0,j.butter=j.butT=0,j.line=[],rs.reset(),Pr.reset(),Bt.yaw=ae.yaw,Bt.init=1,yi("")}var _u=0;function li(i,t=""){wt("n1").textContent=i,wt("n2").textContent=t,wt("note").className="on",_u=1.8}var Er=0;function yi(i,t){let e=wt("trick");if(!i){!t&&Er<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(Er=2.2,ls.send({t:"trick",n:i,p:""}))}function Eu(i,t){try{if(He&&He.rumble)He.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function pp(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();Qn.emit(v.pos.x+Math.cos(n)*s*.5,v.pos.y+.05,v.pos.z+Math.sin(n)*s*.5,v.vel.x*.55+Math.cos(n)*s*3.4*t,v.vel.y*.3+(1+Math.random()*2.6)*t,v.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var We=new fl(tt),ey=2.5;function es(i="fall",t=0){if(v.st=="crash"||!Te)return;let e=v.vel,n=e.length(),s=v.rot,r=Ht(v.wx||0,v.wy||0,0).applyQuaternion(s),a=Ht(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=Ls.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(Ht(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),v.st="crash",v.ct=0,v.rail=null,We.k=Qt.brace;let l=t+n*.45;We.start(Te.points(),e,r,l>7/Math.max(.5,Qt.tough),Te.bd),v.big=l>10,v.slo=0,Ds(0),v.pos.copy(We.p[0]),v.prev.copy(v.pos),yi(nn&&i!="solid"&&i!="rail"?"Bail: "+nn.toLowerCase():"Bail",1),nn="",j.grab=null;for(let c of[rs,Pr])c.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0)}var Ke={o:null,v:Ht()};function Ds(i){if(i==0){Ke.o&&($e.remove(Ke.o),Ke.o=null,Te.hm.beanie.visible=K.look.head==0);return}if(Ke.o||K.look.head!=0)return;let t=Te.hm.beanie;t.updateWorldMatrix(!0,!1);let e=Ke.o=new de(t.geometry,t.material);t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.castShadow=!0,$e.add(e),t.visible=!1,Ke.v.copy(We.vel).multiplyScalar(.7).add(Ht(Math.random()*2-1,2.6,Math.random()*2-1)),Ke.w=Ht(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4)}function ny(i){let t=Ke.o;if(!t||Ke.v.lengthSq()<.01)return;Ke.v.y-=9*i,Ke.v.multiplyScalar(Math.exp(-.5*i)),t.position.addScaledVector(Ke.v,i);let e=Ht(0,.2,0).applyQuaternion(t.quaternion).add(t.position),n=tt.height(e.x,e.z)+.07;e.y<n&&(t.position.y+=n-e.y,Ke.v.y=Math.abs(Ke.v.y)*.2,Ke.v.multiplyScalar(Math.exp(-6*i)),Ke.w.multiplyScalar(Math.exp(-7*i)),Ke.v.length()<.25&&Ke.v.set(0,0,0));let s=Ke.w.length();s>.05&&t.quaternion.premultiply(new me().setFromAxisAngle(Ke.w.clone().divideScalar(s),s*i))}function mp(){let i=We.p[0],t=tt.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);Te.snap(),We.on=!1,v.pos.set(i.x,tt.height(i.x,i.z),i.z),v.prev.copy(v.pos),cn.copy(v.pos),v.yaw=e,v.st="up",v.ut=0,v.vel.set(0,0,0),v.n=Sa(i.x,i.z,Math.sin(e),Math.cos(e)).n,v.rot.copy(Is(v.n,e)),v.wind=v.sh=v.lean=v.wy=v.wx=v.press=v.bf=v.bfv=v.imb=v.cat=v.sv=v.tilt=v.tv=0,v.N=Qt.grav,v.pp=null,v.arm=2,Bt.yaw=e,rs.reset(),Pr.reset()}var iy={safety:["Melon","Indy"],mute:["Mute","Stalefish"],japan:["Japan","Roast Beef"],nose:["Nose","Nose"],tail:["Tail","Tail"],blunt:["Nose Mute","Tail Indy"],method:["Method","Stale Tweak"],truck:["Rocket","Rocket"]},sy={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function ry(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function Rl(){let i=j.nf>0&&Math.abs(j.spin)>1.4,t=Math.round(Math.abs(i?j.tot:j.spin)/Math.PI)*180,e=j.nf||0,n=["","","Double ","Triple ","Quad "][e]||"",s=[];e&&t>=180?s.push(`${n}${j.flip>0?"Rodeo":"Cork"} ${t}`):e?s.push(`${n}${j.flip>0?"Frontflip":"Backflip"}`):t&&s.push(`${j.spin>0?"Left":"Right"} ${t}`),j.shT>.35&&!t&&s.push("Shifty");let r=[...new Set(j.grabs)].map(a=>Te.bd?iy[a][j.gs>0?0:1]:sy[a]);return r.length&&s.push(r.join(" to ")),s.length||s.push("Straight Air"),(j.sw?"Switch ":"")+s.join(" ")}var zi={L:Ht(),I:Ht(13,3.1,13)};function gp(i){let t=i?0:Nt((v.tk[0]+v.tk[1])/2+(j.grab?.3:0));return zi.I.set(13-6.8*t,3.1-1.55*t,13-6.8*t),zi.I}function Mu(){let i=gp(1);zi.L.set(v.wx*i.x,v.wy*i.y,(v.wz||0)*i.z).applyQuaternion(v.rot);let t=v.wy*i.y;if(Math.abs(t)>1&&v.st=="air"){let e=Ls.clone().applyQuaternion(v.rot),n=e.clone().lerp(Ls,.12).normalize();zi.L.addScaledVector(n,t).addScaledVector(e,-t)}}function va(i=0){let t=v.vel,e=Ze,n=Nt(v.wind,-1.3,1.3),s=Math.sign(n),r=Nt(s*e.lx),a=e.ry*.95+(Math.abs(n)>.35?0:e.ly*.35),o=.62+.38*i;v.st="air",v.popped=i?1:0,j.air=0,j.spin=j.flip=j.tot=0,j.nf=0,j.inv=0,j.top=v.pos.y,j.y0=v.pos.y,j.grab=null,j.grabs=[],j.shT=0,j.sw=Pa().dot(t)<0&&Math.hypot(t.x,t.z)>2;let l=Nt((v.N-xp())/Math.max(7,t.length()),0,2)*(Qt.stab?.25:1)*(j.sw?-1:1);v.wy=-n*(2.9+1.25*r)*Qt.spin*o,v.wx=(Math.abs(a)>.3?a*3.5*Qt.flip*o:0)-l,v.wz=0,Math.abs(n)>.4&&s*e.lx>.2&&e.ly<-.3&&(v.wx-=2.7*Math.min(1,(s*e.lx-e.ly)*.75)*Qt.flip),v.trm=Ht(),Mu();for(let c of tt.pipes||[]){let h=v.pos.x-c.x;v.pos.z>c.z0-10&&v.pos.z<c.z1+10&&Math.abs(h)>7.5&&Math.abs(h)<12.5&&t.y>1.5&&(t.x=-Math.sign(h)*(.35+t.y*.03),v.pipe=1)}}var xp=()=>Qt.grav*.97,nn="";function ay(i){let t=i.n,e=v.rot.clone().invert(),n=t.clone().applyQuaternion(e),s=-Math.atan2(n.z,n.y),r=Math.atan2(n.x,n.y),a=Pa(),o=Math.hypot(v.vel.x,v.vel.z),l=Math.atan2(a.x,a.z),c=Math.atan2(v.vel.x,v.vel.z),h=Kn(l-c),u=Math.abs(h)>Math.PI/2,d=u?Kn(h+Math.PI):h,f=-v.vel.dot(t),m=Qt.tough,g=v.pipe?1.7:1,x=1-.3*Nt((v.tk[0]+v.tk[1])/2+(j.grab?.6:0)),p=s*(u?-1:1),M=v.wy||0;v.pos.y=i.h;let b={t:"land",p:+(p*57.3).toFixed(0),r:+(r*57.3).toFixed(0),y:+(d*57.3).toFixed(0),i:+f.toFixed(1),a:+j.air.toFixed(2),h:+((j.top||0)-v.pos.y).toFixed(1),n:"",ok:1};if(j.rep=b,j.air>.3){let E=Rl();if(b.n=E,nn="",n.y<.35?nn="Landed upside down":p<-.5*m*g?nn="Too far back":p>.46*m*g?nn="Over the front":Math.abs(r)>.44*m*g?nn="Leaning sideways":o>4&&Math.abs(d)>.6*m*g&&j.air>.4?nn=Math.abs(M)>1.2?Math.sign(d)==Math.sign(M)?"Over-rotated":"Under-rotated":"Skis sideways":f>8.8*m*x*(1.35-.35*tt.piste(v.pos.x,v.pos.z))?nn="Landed too hard":Math.abs(M)>6.4*m?nn="Still spinning":j.grab&&j.air>.6&&ns.t>0&&f>3.2&&(nn="Still holding the grab"),nn)return v.yaw=l,b.ok=0,b.w=nn,ls.send(b),es(/rotated|sideways$/.test(nn)?"edge":"fall",f*.6);yi(E,1),j.tr=E,b.w=Math.abs(p)<.16&&Math.abs(r)<.14&&Math.abs(d)<.16?"Clean":p<-.16?"Backseat":p>.16?"Weight forward":Math.abs(d)>=.16?"Skidded":"Off balance",ls.send(b)}v.st="ground",v.pipe=0,v.vel.addScaledVector(t,f),v.vel.multiplyScalar(1-Nt((f-3)*.018,0,.12)),v.yaw=l,v.n=t,v.land=Nt(f/7.5,.12,1),v.lk=v.land*(j.air>.25?1:0);let _=Math.min(1,j.air*1.6);v.bf=Nt(p*1.25*_,-.8,.8),v.bfv=p*(2.6+f*.32)*_,v.tilt=Nt(r,-.7,.7),v.tv=0,v.sv=Nt(M*.85,-5,5)*_,v.N=xp()+f*4,v.hd=null;let A=Math.max(Math.abs(p)/.5,Math.abs(r)/.44,Math.abs(d)/.6);v.wob=A>.45&&j.air>.35?A*.9:0,j.air>.22&&(be.hit(Nt(f/10,.12,.9),220),pp(Math.round(Nt(f*6,6,90)),Nt(f/7,.4,1.4)),Eu(90+f*10,Nt(f/11,.1,1)),Bt.shake=Math.max(Bt.shake,Nt(f/20,0,.5))),v.wind*=.3,v.sh=0,j.grab=null}var ns={t:9,p:Ht()},rp=0;function oy(){let i=v.pos.clone(),t=v.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=Qt.grav*.08,i.y<tt.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function ap(){if(v.vel.y>3.2)return!1;let i=v.pos;for(let t of tt.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,c=(a[1]-r[1])/o,h=(a[2]-r[2])/o,u=(i.x-r[0])*l+(i.y-r[1])*c+(i.z-r[2])*h;if(u<-.25||u>o+.05)continue;let d=i.x-r[0]-l*u,f=i.y-r[1]-c*u,m=i.z-r[2]-h*u,g=Math.hypot(d,m),x=(.27+t.w*.8)*(.5+.5*Qt.mag);if(g>x||f<-.42||f>.2||v.vel.y>.9&&f>.02)continue;let p=v.vel.x*l+v.vel.y*c+v.vel.z*h;if(Math.abs(p)<1.2)continue;let M=t.cum[s-1]+u;if(p>0&&M>t.len-.7||p<0&&M<.7)continue;j.on=j.air>.35&&Math.abs(j.spin)>1.2?Math.round(Math.abs(j.spin)/(Math.PI/2))*90:0,j.onS=Math.sign(j.spin),v.st="rail",v.rail={r:t,s:Nt(M,.02,t.len-.02),v:p},j.railT=0,j.sws=0;let b=Pa();v.yaw=Math.atan2(b.x,b.z);let _=Math.atan2(l*Math.sign(p),h*Math.sign(p)),A=Kn(v.yaw-_);v.rk=Math.round(A/(Math.PI/2));{let E=d*Math.cos(_)-m*Math.sin(_),P=v.vel.x*Math.cos(_)-v.vel.z*Math.sin(_);v.bx=Nt(-E/x*.42,-.6,.6),v.bxv=Nt(-P*.3,-1.6,1.6),v.bal=Math.abs(v.bx)}return v.rs=0,be.hit(.5,900),Eu(60,.4),!0}}return!1}function Sl(){let i=(v.rk%4+4)%4;return(j.on?j.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(j.sws?`, ${j.sws>1?j.sws+" ":""}Switch-up`:"")}function ly(i,t){let e=Math.max(i.lt,i.rt,i.hold?1:0),n=0;return v.arm==2?(e<.1&&(v.arm=0),v.held=0,0):(e>.1?(v.arm||(v.arm=1,v.held=0,v.dep=0),v.held=Math.min(1,v.held+t/.42),v.dep=Math.max(e,v.dep*(1-1.5*t)),v.low=e*(.42+.58*v.held)):v.arm==1&&(n=Nt(v.dep*(.38+.62*v.held),.12,1),v.arm=0,v.held=0,v.low=0),n)}function Cu(i){let t=Ze,e=v.pos,n=v.vel,s=Qt.grav;if(v.prev.copy(e),v.tk[0]=ge(v.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),ce(14,i)),v.tk[1]=ge(v.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),ce(14,i)),v.st=="crash"){v.ct+=i,We.imp=0,We.step(i,s),e.copy(We.p[0]),n.copy(We.vel),We.pop&&(We.pop=0,be.hit(.8,1400)),We.imp>7&&v.big&&!v.slo&&(v.slo=1,Ds(1));{let l=n.length();for(let c of We.hits)if(Math.random()<Math.min(.5,c[3]*.1+l*.018)){let h=c[3]>2?1.5:1,u=Math.random()*6.28;Qn.emit(c[0],c[1]+.04,c[2],n.x*.55+Math.cos(u)*h,.7+Math.random()*(.8+l*.16+c[3]*.16),n.z*.55+Math.sin(u)*h,.35+Math.random()*.7,Math.random()<.5?.02+Math.random()*.035:.18+Math.random()*.28)}if(We.touch>0&&l>1.2&&(v.tr=(v.tr||0)+l*i)>.22){v.tr=0;let c=Math.hypot(n.x,n.z)||1;rs.add(e.x,tt.height(e.x,e.z)+.025,e.z,n.z/c,0,-n.x/c,.24+Math.random()*.1,.9)}}if(ny(i),We.imp>1.6&&(v.hc=(v.hc||0)-i)<=0){v.hc=.09;let l=Nt(We.imp/9);be.hit(.12+l*.7,180+120*Math.random()),pp(3+l*26|0,.35+l*.7),l>.4&&(Eu(80,l),Bt.shake=Math.max(Bt.shake,l*.3))}else v.hc>0&&(v.hc-=i);let o=tt.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||v.ct>14)return Rn();if(tt.lake&&e.y<tt.lake[3]-.1&&Math.hypot(e.x-tt.lake[0],e.z-tt.lake[1])<tt.lake[2]*1.4)return li("Splash"),Rn();(We.rest>1.1||v.ct>1&&We.vel.length()<4&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&mp();return}if(v.st=="up"){if(v.ut+=i*(Math.abs(t.lx)+t.lt+t.rt+(t.hold?1:0)>.4?1.7:1),v.ut>=ey){v.st="ground",v.arm=2,v.held=0,Ds(0);let o=v.yaw;n.set(Math.sin(o)*.6,0,Math.cos(o)*.6)}return}let r=ly(t,i);if(v.st=="lift"){let o=v.lift,l=tt.liftPos(o.l,o.i,o.s,o.tb);v.yaw+=Kn(l.yaw-v.yaw)*ce(6,i);let c=o.tb?tt.height(l.p.x,l.p.z):l.p.y-3.18;v.lt=Math.min(1,v.lt+i*1.6),e.lerp(Ht(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),c+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),ce(4+v.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let h=o.tb?Sa(e.x,e.z,n.x,n.z).n:Ls;v.rot.slerp(Is(h,v.yaw),ce(8,i)),v.n=h,(v.lt>=1&&(r||t.e.x)||l.left<3)&&(v.lift=null,o.tb||e.y<tt.height(e.x,e.z)+1.2?(v.st="ground",e.y=tt.height(e.x,e.z)):(va(),n.y=.5),li("Off the lift"));return}if(v.st=="rail"){let o=v.rail,l=o.r;j.railT+=i;let c=tt.railAt(l,o.s),h=Math.sign(o.v);o.v+=(-c.d.y*s-h*.085*s)*i,o.s+=o.v*i,c=tt.railAt(l,Nt(o.s,0,l.len)),e.lerp(c.p,ce(30,i)),n.copy(c.d).multiplyScalar(o.v);let u=Math.atan2(n.x,n.z),d=4.9*Qt.jib;v.rs=ge(v.rs||0,-t.lx*d,ce(7,i)),v.yaw+=v.rs*i;let f=Kn(v.yaw-u),m=Math.round(f/(Math.PI/2));m!=v.rk&&(Math.abs(m-v.rk)>=1&&(m-v.rk)%4&&j.sws++,v.rk=m);let g=Math.abs(f-m*Math.PI/2);Math.abs(t.lx)<.3&&(v.yaw-=(f-m*Math.PI/2)*ce(13*Qt.mag,i));{let p=-Nt(v.bx*22+v.bxv*6.5,-2.4*Qt.mag,2.4*Qt.mag),M=(an(j.railT*2.3+l.len,o.s*.35)-.5)*3;v.bxv+=(v.bx*6.2+p-t.rx*6+M+Math.sign(v.bx||1)*Math.max(0,g-.3)*1.5+v.rs*.1)*i,v.bx+=v.bxv*i,v.bal=Math.abs(v.bx)}let x=Ls.clone().addScaledVector(c.d,-c.d.y).normalize();if(v.rot.slerp(Is(x,v.yaw),ce(20,i)),v.wind=ge(v.wind,t.rx*1.25,ce(5,i)),v.crouch=ge(v.crouch,.45,ce(8,i)),v.bal>1){let p=Math.sign(v.bx),M=Math.hypot(n.x,n.z)||1,b=e.y-tt.height(e.x,e.z);n.x+=n.z/M*p*1.7,n.z-=n.x/M*p*1.7,yi(Sl()+", lost balance",1),e.y+=.04,va(),v.wz=-p*1.6,Mu(),v.rcd=.6,v.rail=null,(Math.abs(o.v)>6.5||b>.95)&&es("rail");return}if(r||(o.v>0?o.s>=l.len:o.s<=0)||Math.abs(o.v)<.4){let p=Sl();j.pend=p,e.y+=.05;let M=j.onS,b=j.on;va(r),r&&(n.y+=(.7+1.9*r)*Qt.pop),v.wy+=v.rs*.55,Mu(),v.rail=null,v.rcd=.4,yi(p,1),v.pz=b?M:0}return}if(v.rcd=Math.max(0,(v.rcd||0)-i),v.st=="air"){r&&j.air<.12&&!v.popped&&(n.y+=(.5+1.3*r)*Qt.pop,v.popped=1,be.hit(.12+.2*r,500)),j.air+=i,j.top=Math.max(j.top,e.y),n.y-=s*i,n.multiplyScalar(1-.0034*Qt.air*n.length()*i),(rp-=i)<0?(ns=oy(),rp=.08):ns.t-=i;let o=ry(t);o&&j.air>.12?((!j.grab||j.grab.g!=o.g||j.grab.s!=o.s)&&(j.grab=o,j.gH=0,j.gs=o.s),j.gH+=i,j.gH>.2&&j.grabs[j.grabs.length-1]!=o.g&&j.grabs.push(o.g)):j.grab=null;let l=(v.tk[0]+v.tk[1])/2,c=t.lx*t.rx<-.12;v.sh=ge(v.sh,c?Nt(t.lx-t.rx,-1.6,1.6)*.75:0,ce(7,i)),c&&(j.shT+=i),v.wind=ge(v.wind,t.rx,ce(5,i));let h=gp(),u=v.rot.clone().invert(),d=zi.L.clone().applyQuaternion(u);!c&&!j.grab&&(d.y-=t.rx*1.5*Qt.spin*h.y*i,d.x+=t.ry*1.25*Qt.flip*h.x*i),d.multiplyScalar(Math.exp(-.03*i)),zi.L.copy(d).applyQuaternion(v.rot);let f=Ht(d.x/h.x,d.y/h.y,d.z/h.z),m=tt.grad(ns.p.x,ns.p.z,1.2),g=Ht(-m[0],1,-m[1]).normalize(),x=Math.atan2(n.x,n.z),p=Pa(),M=Math.atan2(p.x,p.z),b=Is(g,x+(Math.abs(Kn(M-x))>Math.PI/2?Math.PI:0)),_=u.clone().multiply(b);_.w<0&&(_.x*=-1,_.y*=-1,_.z*=-1,_.w*=-1);let A=2*Math.acos(Math.min(1,_.w)),E=Math.sqrt(1-_.w*_.w)||1,P=Ht();{let C=(1.7+(ns.t<.5?.7:0))*Qt.land*(j.grab?.6:1),y=g.clone().applyQuaternion(u),L=Math.acos(Nt(y.y,-1,1));if(L<1&&Math.abs(f.x)<2&&Math.abs(t.ry)<.25){let R=Math.hypot(y.x,y.z)||1;P.x=y.z/R*L*3.2-f.x,P.z=-y.x/R*L*3.2-f.z}A<1.15&&Math.abs(t.rx)<.25&&Math.abs(f.y)<2.4&&(P.y=_.y/E*A*3.2-f.y),P.clampLength(0,C)}let D=j.grab?0:1;if(c||(P.y-=t.lx*1.05*D),D&&Math.abs(t.ly)>.05){let C=Math.hypot(n.x,n.z)||1;P.add(Ht(n.z/C,0,-n.x/C).applyQuaternion(u).multiplyScalar(t.ly*1.25))}v.trm.lerp(P.applyQuaternion(v.rot),ce(8,i)),f.add(v.trm.clone().applyQuaternion(u));{let C=v.trm.length();C>.001&&zi.L.applyQuaternion(new me().setFromAxisAngle(v.trm.clone().divideScalar(C),C*i))}v.wx=f.x,v.wy=f.y,v.wz=f.z;let S=f.length();S>1e-4&&v.rot.multiply(new me().setFromAxisAngle(f.clone().divideScalar(S),S*i)).normalize(),j.spin+=f.y*i,j.flip+=f.x*i,j.tot+=zi.L.lengthSq()>1?f.clone().applyQuaternion(v.rot).dot(zi.L.clone().normalize())*i:f.y*i;{let C=Ls.clone().applyQuaternion(v.rot).y;C<-.25?j.inv=1:C>.25&&j.inv&&(j.inv=0,j.nf++)}if(e.addScaledVector(n,i),v.crouch=ge(v.crouch,j.grab?1.06:j.air<.22&&v.popped?-.04:.2+.85*l,ce(7,i)),v.tilt=(v.tilt||0)*Math.exp(-5*i),v.hd=null,!v.rcd&&ap())return;let w=tt.height(e.x,e.z);if(e.y<=w){ay(Sa(e.x,e.z,n.x,n.z));return}}else{let o=Sa(e.x,e.z,n.x,n.z),l=o.n,c=Math.asin(Nt(v.n.dot(n.clone().normalize()),-1,1));v.n.lerp(l,ce(34,i)).normalize();let h=e.y<=o.h+.02,u=n.length(),d=Ht(Math.sin(v.yaw),0,Math.cos(v.yaw));d.addScaledVector(l,-d.dot(l)).normalize();let f=l.clone().cross(d),m=tt.piste(e.x,e.z);v.wind=ge(v.wind,t.rx*1.3,ce(3.6,i));let g=Math.abs(t.lx)>.55&&t.ly<-.55,x=!g&&Math.abs(t.ly)>.5&&Math.abs(t.lx)<.75?t.ly:0,p=Te.bd;v.press=ge(v.press,x,ce(9,i)),v.stop=ge(v.stop||0,g?1:0,ce(9,i)),n.y-=s*i;let M=0;if(h){let A=n.dot(l);if(A<-6.8*Qt.tough&&u>6){nn="",es("solid",-A*.6);return}if(A<0){M=-A/i;let E=n.length();n.addScaledVector(l,-A);let P=n.length();P>1&&-A<3&&n.multiplyScalar(Math.min(1,1+(E-P)/P*.8))}}if(v.N=ge(v.N??s,Math.min(M,55),ce(22,i)),h){let A=n.dot(d),E=n.dot(f),P=u;v.lean=ge(v.lean,t.lx,ce(12,i));let D=v.lean,S=Math.abs(D),w=Math.sign(D),C=Math.abs(v.press)>.4,y=Math.atan2(n.x,n.z),L=u>1?Kn(v.yaw-y):0,R=Math.abs(L)>Math.PI/2,z=R?Kn(L+Math.PI):L,F=Math.abs(z),W=p?9:14,k=Math.min(.92,Math.asin(Math.min(.8,u*u/(s*W)))),q=D*k*(C?.3:1),et=p?34:46;v.tv=(v.tv||0)+((q-(v.tilt||0))*et-(v.tv||0)*(p?9.6:11.4))*i,v.tilt=Nt((v.tilt||0)+v.tv*i,-1.15,1.15);let nt=v.tilt,ot=Math.abs(nt);if(Math.abs(v.sv||0)>.02&&(v.yaw+=v.sv*i,v.sv*=Math.exp(-4.6*i)),C){if(v.wy=ge(v.wy||0,-(t.rx*3.9+t.lx*1.9),ce(5,i)),v.yaw+=v.wy*i,j.butter=(j.butter||0)+v.wy*i,j.butT=(j.butT||0)+i,j.butT>.3){let ne=Math.round(Math.abs(j.butter)/Math.PI)*180;yi((v.press>0?"Nose":"Tail")+" Butter"+(ne?" "+ne:""))}}else{if(j.butT>.3){let ne=Math.round(Math.abs(j.butter)/Math.PI)*180;yi("Butter"+(ne?" "+ne:""),1)}j.butT=j.butter=0,v.wy=0}let ht=Math.max(Nt((S-.74)/.26)*(1-v.stop),v.stop),V=v.stop>.3?1.35:.62,Q=C?0:s*Math.tan(nt)/Math.max(u,4.5)*Qt.turn*(v.stop>.3?1:Nt((.98-(-Math.sign(nt)*z>0?F:0))/.4));C||(Q+=w*ht*(v.stop>.3?4.2:1.7)*Nt(1-(-w*z>0?F:0)/V),Q+=D*1.25*Nt(1-u/6)),v.yaw-=Q*i,S<.12&&u>1.5&&!C&&(v.yaw-=z*ce(3.8,i));let ft=C?.1:ge(.3,ge(.86,1.24,m)*Qt.grip,Nt(ot/.16+F*.5))*(1-.52*ht)+v.stop*.1,it=ft*v.N,pt=Math.min(Math.abs(E),it*i);E-=Math.sign(E)*pt;let ut=s*Math.tan(ot),lt=pt/i;if(ot>.42&&!C&&v.stop<.3?v.imb=Math.max(0,(v.imb||0)+((ut-lt)/s-.5)*i*1.5):v.imb=Math.max(0,(v.imb||0)-i*2),v.imb>.42*Qt.tough){v.imb=0,nn="Edge washed out",es("fall",2);return}if(F>1.02&&u>8&&v.stop<.3&&!C?v.cat=(v.cat||0)+i:v.cat=0,v.cat>.34*Qt.tough){v.cat=0,nn="Caught an edge",es("edge",3);return}v.slip=ge(v.slip,Math.abs(E)+ot*u*.06,ce(12,i)),n.copy(d).multiplyScalar(A).addScaledVector(f,E),u=n.length();let bt=Nt(v.crouch),dt=(.004-.0019*bt)*u*u*Qt.air+(.043*v.N+(1-m)*(.22+u*.03))*Qt.drag;if(u>0&&n.multiplyScalar(Math.max(0,1-dt*i/Math.max(u,.3))),u<4&&v.stop<.2&&!C){let ne=(1-u/4)*2.2+Math.max(0,d.y*(R?-1:1))*s;n.addScaledVector(d,ne*(R?-1:1)*i),v.skate=1-u/4}else v.skate=0;if(u<1.2&&v.stop<.2){let ne=tt.grad(e.x,e.z,4);v.yaw+=Kn(Math.atan2(-ne[0],-ne[1])-v.yaw)*ce(t.lx?0:1.2,i)}let Ut=Math.asin(Nt(d.y*(R?-1:1),-1,1)),B=Nt((Ut-(v.pp??Ut))/i,-6,6),It=Nt((P-n.length())/i,-8,16);v.pp=Ut,v.bf=v.bf||0;let Gt=g?0:t.ly*.5,ee=(6.4+3.2*Math.abs(t.ly))*(.35+.65*Qt.brace),Lt=Nt((Gt-v.bf)*24-(v.bfv||0)*7,-ee,ee);if(v.bfv=(v.bfv||0)+(v.bf*5.2+Lt+It*.13-B*.9*Math.min(1,u/8))*i,v.bf+=v.bfv*i,Math.abs(v.bf)>1&&u>3){nn=v.bf<0?"Lost it backwards":"Went over the front",v.bfv=0;let ne=v.bf;v.bf=0,v.wx=ne*2.4,es("fall",2);return}Math.abs(v.bf)>.55&&(v.wob=Math.max(v.wob||0,(Math.abs(v.bf)-.4)*1.2))}v.land=Math.max(0,(v.land||0)-i*2.6),v.wob=Math.max(0,(v.wob||0)-i);let b=v.arm==1;v.crouch=ge(v.crouch,Math.max(b?.1+.92*(v.low||0):0,.06+v.land*.95,Math.abs(v.tilt||0)*.34,Math.abs(v.wind)*.16),ce(b?15:11,i)),v.rot.slerp(Is(v.n,v.yaw),ce(30,i)),e.addScaledVector(n,i);let _=tt.height(e.x,e.z);if(r&&e.y<_+.35){let A=(.6+2.2*r)*Qt.pop;n.addScaledVector(v.n,A*.78),n.y+=A*.24,e.y=Math.max(e.y,_)+.05,va(r),v.crouch=-.06,Te.kick(3.6*r,.4),Te.fv.set(-3*r,-6*r),be.hit(.12+.2*r,500);return}e.y<_?e.y=_:e.y>_+.12&&va(),v.st=="air"&&!v.rcd&&ap()}if(v.st!="crash"&&v.st!="rail"){let o=n.length(),l=tt.hitTree(e.x,e.y,e.z,.5)||tt.hitRock(e.x,e.y,e.z)||tt.hitHouse(e.x,e.y,e.z);if(l){let c=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/c*3,n.z=n.z*.1-l[1]/c*3,n.multiplyScalar(1),es("solid",o*.6)):(e.x-=l[0]/c*.3,e.z-=l[1]/c*.3,n.multiplyScalar(.5))}}tt.lake&&e.y<tt.lake[3]+.05&&Math.hypot(e.x-tt.lake[0],e.z-tt.lake[1])<tt.lake[2]*1.4&&(li("Splash"),be.hit(.8,150),Rn());let a=tt.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&Rn()}var wa=ip({P:v,G:j,S:K,K:Qt,DM:{get on(){return fe.on}},rag:We,world:tt,get RP(){return cn},get inp(){return Ze},get sk(){return Te},get ttl(){return ns}}),ya=0;function vp(i){let t=v.vel.length();if(v.st=="ground"&&v.pos.y<tt.height(v.pos.x,v.pos.z)+.06){let n=Pa(),s=Ht(1,0,0).applyQuaternion(v.rot),r=tt.piste(v.pos.x,v.pos.z);if(ya+=t*i,ya>.28){ya=0;let c=(Te.bd?.09:.055)+Math.min(.1,v.slip*.012)+(1-r)*.07,h=.65+.35*(1-r)+v.slip*.03;for(let[u,d]of Te.bd?[[rs,0]]:[[rs,.1],[Pr,-.1]]){let f=v.pos.x+s.x*d,m=v.pos.z+s.z*d;u.add(f,Math.max(tt.height(f,m),v.pos.y-.05)+.022,m,s.x,s.y,s.z,c,h)}}let o=(v.slip*.3+(v.stop||0)*t*.5+Math.abs(v.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7)*i*44;o=Math.floor(o)+(Math.random()<o%1?1:0);let l=(v.tilt||0)>.08?1:(v.tilt||0)<-.08?-1:0;for(let c=0;c<Math.min(o,14);c++){let h=Math.random()-.55,u=l||(Math.random()<.5?1:-1),d=.2*(Math.random()<.5?1:-1),f=Math.random();Qn.emit(v.pos.x+n.x*h*1.3+s.x*d,v.pos.y+.03,v.pos.z+n.z*h*1.3+s.z*d,v.vel.x*(.35+f*.4)+s.x*u*t*.24*f,v.vel.y*.4+.5+f*Math.min(t*.17,3.2),v.vel.z*(.35+f*.4)+s.z*u*t*.24*f,.35+Math.random()*.75,Math.random()<.5?.02+Math.random()*.03:.16+Math.random()*.26)}}else if(ya<9){for(let n of[rs,Pr])n.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0);ya=10}if(v.st=="rail"&&!/box|log/.test(v.rail.r.type)&&Math.random()<i*50){let n=v.pos;Qn.emit(n.x,n.y+.02,n.z,v.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,v.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=tt.N,s=Nt((v.pos.x/tt.S+.5)*n|0,0,n-1),r=Nt((v.pos.z/tt.S+.5)*n|0,0,n-1),a=Qn.m.material.uniforms.uLit;a.value=ge(a.value,tt.M[(r*n+s)*4+3]/255,ce(6,i))}let e=Ea.wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=v.pos.x+v.vel.x+Math.cos(n)*s,a=v.pos.z+v.vel.z+Math.sin(n)*s;Qn.emit(r,tt.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}Qn.update(i,e)}function cy(){if(!Ea.night)return;K.state=="menu"&&(Bt.yaw=0);let i=K.state=="drone"?Ht(0,0,-1).applyQuaternion(Ot.quaternion):Ht(Math.sin(Bt.yaw),0,Math.cos(Bt.yaw)),t=K.state=="drone"?Ot.position:cn;as.position.copy(t).add(Ht(0,1.5,0)).addScaledVector(i,.3),as.target.position.copy(t).addScaledVector(i,12).add(Ht(0,-1.2,0)),as.target.updateMatrixWorld();let e=(tt.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);Tu.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150*Nt(Ea.night*1.5):0,r&&n.position.copy(r[1])})}var Bt={yaw:0,pos:Ht(),look:Ht(),init:1,shake:0,fov:62},cn=Ht(),hy=["Follow","Low and close","Wide","Rider view"];function uy(i,t){let e=v.vel,n=Math.hypot(e.x,e.z),s=e.length();n>(v.st=="crash"?3:1.5)&&!v.pipe&&(Bt.yaw+=Kn(Math.atan2(e.x,e.z)-Bt.yaw)*ce(v.st=="air"?1.4:v.st=="crash"?.8:4,i));let r=K.cam,a=Bt.yaw,o=v.st=="air"?Math.min(1,j.air*1.2):0,[l,c,h]=[[4.1,1.55,.92],[2.9,.65,.85],[8,3.6,1],[0,0,0]][r],u=Ot.aspect<1?1.35:1,d=Ht(Math.sin(a),0,Math.cos(a)),f=cn.clone();if(r==3){Te.root.updateMatrixWorld();let g=Te.head.getWorldPosition(Ht()),x=Te.root.quaternion;g.add(Ht(0,.17,.14).applyQuaternion(x)),Ot.position.copy(g),Ot.up.copy(Ls).applyQuaternion(x),Ot.lookAt(g.clone().add(Ht(0,-.22,1).applyQuaternion(x))),Te.head.visible=!1}else{let g=f.clone().addScaledVector(d,-(l+o*.8+s*.025)*u);g.y=f.y+(c+o*.2)*u-Nt(e.y/Math.max(n,3),-.75,.3)*l*.55;let x=tt.height(g.x,g.z)+.45;g.y<x&&(g.y=x),Te.head.visible=!0,Ot.up.set(0,1,0);let p=f.clone().add(Ht(0,h,0)).addScaledVector(d,1+s*.03);Bt.init&&(Bt.pos.copy(g),Bt.look.copy(p),Bt.init=0),Bt.pos.x=ge(Bt.pos.x,g.x,ce(13,i)),Bt.pos.z=ge(Bt.pos.z,g.z,ce(13,i)),Bt.pos.y=ge(Bt.pos.y,g.y,ce(v.st=="air"?5:10,i)),Bt.look.lerp(p,ce(18,i));let M=tt.height(Bt.pos.x,Bt.pos.z)+.35;Bt.pos.y<M&&(Bt.pos.y=M),Ot.position.copy(Bt.pos),Ot.lookAt(Bt.look),Ot.rotateZ(-(v.tilt||0)*.05)}Bt.shake*=Math.exp(-5*i);let m=Bt.shake*.12+Nt((s-22)/40)*.012;Ot.position.x+=Math.sin(t*47)*m,Ot.position.y+=Math.sin(t*59)*m,Bt.fov=ge(Bt.fov,(r==3?84:62)+Nt(s/32)*20,ce(3,i)),Ot.fov=Bt.fov*(Ot.aspect<1?1.12:1),Ot.updateProjectionMatrix()}var Ps={y:0,c:0};function fy(i,t){let e=K.page=="cust"?1:0;Ps.c=ge(Ps.c,e,ce(5,t)),Ps.y+=-(Ze.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=v.pos,r=re.uSun.value,a=v.yaw+Nt(Kn(Math.atan2(r.x,r.z)-v.yaw),-.95,.95)+Ps.y+(e?0:Math.sin(i*.09)*.22),o=ge(n?3.7:4.6,n?3:3.8,Ps.c),l=ge(.62,1.02,Ps.c);Ot.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let c=tt.height(Ot.position.x,Ot.position.z)+.35;Ot.position.y<c&&(Ot.position.y=c),Ot.up.set(0,1,0),Ot.lookAt(s.x,s.y+ge(1.22,1,Ps.c),s.z),Ot.fov=n?46:58,Ot.updateProjectionMatrix(),n?Ot.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):Ot.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),Te.head.visible=!0}var fe={i:-1,c:null,t:0,on:!1,L:[]},dy={spin:(i,t,e)=>({rx:i.st=="ground"&&i.pos.z>t-15?e:0,lx:i.st=="ground"&&i.pos.z>t-3?e:0,...i.st=="air"&&j.air>1?{rx:-e*.4}:{},rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&j.air>.35&&j.air<1.3?{lb:1,ly:0}:{}}),flip:(i,t,e)=>({ry:i.st=="ground"&&i.pos.z>t-3?e:0,rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&j.air>.5&&j.air<1.3?{rb:1}:{}}),grab:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&j.air>.22&&j.air<1.45?e>0?{lb:1,lx:-1}:{rb:1,ly:-1}:{}}),cork:(i,t,e)=>{let n=i.st=="ground";return{rx:n&&i.pos.z>t-12?e:0,lx:n&&i.pos.z>t-3?.7*e:0,ly:n&&i.pos.z>t-3?-.8:0,lt:n&&i.pos.z>t-9&&i.pos.z<t-1?1:0}},shifty:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&j.air>.3&&j.air<1.2?{lx:e,rx:-e}:{}}),rail:(i,t,e)=>i.st=="rail"?{lx:j.railT>.12&&j.railT<.42?.85*e:0}:{},none:()=>({})};function py(){let i=[],t=tt.park.sc.filter(l=>l.k=="jump"&&l.h>2),e=tt.rails.filter(l=>/rainbow|kink|s|flatdown/.test(l.type)&&l.len>11),n=tt.park.sc.filter(l=>l.k=="cliff"),s=[["cork",1],["grab",1],["flip",-1],["spin",-1],["shifty",1],["grab",-1],["spin",1]];t.forEach((l,c)=>i.push({x:l.x,z:l.z-l.R-(l.h>4?52:42),l:l.z,sp:l.h>4?62:l.h>3?53:46,m:s[c%7][0],a:s[c%7][1],e:[l.x+(c%2?1:-1)*(l.w/2+4.5),l.z+l.T*.75],big:1})),e.slice(0,8).forEach((l,c)=>{let h=l.pts[0],u=l.pts[l.pts.length-1];i.push({x:h[0],z:h[2]-25,l:h[2],sp:31,m:"rail",a:c%2?1:-1,e:[h[0]+(c%2?3.4:-3.4),(h[2]+u[2])/2+3]})}),n.forEach((l,c)=>i.push({x:l.x,z:l.z-38,l:l.z,sp:36,m:c%2?"grab":"none",a:1,e:[l.x+5,l.z+13],big:1}));let r=[],a=i.filter(l=>l.big),o=i.filter(l=>!l.big);for(let l=0;l<Math.max(a.length,o.length);l++)a[l*3%a.length]&&r.push(a[l*3%a.length]),o[l]&&r.push(o[l]);return r}function bu(i){fe.on=i,i?(fe.L=py(),fe.t=99,fe.i=-1,yp()):wt("fade").className=""}function yp(){fe.i++;let i=fe.c=fe.L[fe.i%fe.L.length];if(!i)return;let t={...ae};Object.assign(ae,{x:i.x,z:i.z,yaw:0,sp:i.sp,sw:!1}),Rn(),Object.assign(ae,t),fe.t=0,fe.cam=fe.i%3,fe.land=0,fe.s=1,Bt.init=1,cs()}function my(i,t){let e=fe.c;if(!e)return;fe.t+=i;let n=Ze,s=v.st=="air"&&j.air>.15,r=v.st=="crash"?.75:s?.55:1;fe.s=ge(fe.s,r,ce(6,i)),Ze={...Rp,...v.st=="ground"?{lx:Nt((v.pos.x-e.x)*.1+v.vel.x*.16,-.5,.5)}:v.st=="air"&&j.air>.25&&e.m!="flip"&&e.m!="cork"?{ly:.35}:{},...fe.t>.1?dy[e.m](v,e.l,e.a):{},e:{}},is+=i*fe.s;{let g={land:Qt.land,tough:Qt.tough,mag:Qt.mag};for(Qt.land=1.3,Qt.tough=1.6,Qt.mag=1.6;is>=ss;)Cu(ss),is-=ss;Object.assign(Qt,g)}cn.lerpVectors(v.prev,v.pos,is/ss),v.pos.distanceTo(v.prev)>3&&cn.copy(v.pos),wa(i*fe.s,t),vp(i*fe.s),Ze=n,v.pos.z>e.l+6&&(v.st=="ground"||v.st=="crash")&&(fe.land+=i);let a=v.st=="crash"?3.6:1.5,o=fe.land>a||fe.t>11;wt("fade").className=o||fe.t<.18?"on":"",(fe.land>a+.32||fe.t>11.4)&&yp();let l=cn,c=innerWidth>innerHeight,h=c?1:1.3,u;fe.cam==0||v.pos.z<e.l-26?(u=Ht(l.x+(fe.i%2?4.2:-4.2)*h,l.y+1,l.z+2.6),Bt.pos.lerp(u,Bt.init?1:ce(7,i))):fe.cam==1?(u=Ht(e.e[0],tt.height(e.e[0],e.e[1])+1.1,e.e[1]),Bt.pos.lerp(u,1)):(u=Ht(l.x+2.2,l.y+2.4,l.z-5.4*h),Bt.pos.lerp(u,Bt.init?1:ce(5,i))),Bt.init=0;let d=tt.height(Bt.pos.x,Bt.pos.z)+.4;Bt.pos.y<d&&(Bt.pos.y=d),Ot.position.copy(Bt.pos),Ot.up.set(0,1,0),Bt.look.lerp(l.clone().add(Ht(0,.95,0)),ce(16,i)),fe.t<.05&&Bt.look.copy(l),Ot.lookAt(Bt.look);let f=Ot.position.distanceTo(l);Ot.fov=Nt(2*Math.atan(2.5*h/f)*57.3,17,62),Ot.updateProjectionMatrix(),c?Ot.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):Ot.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),Te.head.visible=!0;let m=v.st=="crash"?"Bail":v.st=="rail"?Sl():j.air>.75?Rl():"";m&&(wt("dtr").textContent=m)}var Ue=null,St={t:0,play:!0,sp:1,cam:0,ui:!0,rec:null,tri:Ht()},wl=["Follow","Side","Front","Tripod","Free camera","Keyframes"],Cr=[.1,.25,.5,1,2];function Ru(){if(!Ue||Ue.len<1){li("Ride first, then replay");return}Bi("hud"),K.state="replay",document.body.dataset.v="replay",wt("hud").hidden=!0,wt("rep").hidden=!1,Ds(0),Object.assign(St,{t:Math.max(0,Ue.len-8),play:!0,sp:3,cam:0,ui:!0,rec:null});let i=Ue.show(St.t);St.tri.fromArray(i.p).add(Ht(4,1.6,7)),Wt.p.copy(St.tri),Us()}function Pu(){St.rec&&St.rec.stop(),wt("rep").hidden=!0,K.state="pause",Te.head.visible=!0,Aa(),Bi("pause")}function Us(){wt("rpl").textContent=St.play?"Pause":"Play",wt("rsp").textContent=Cr[St.sp]+"x",wt("rcm").textContent=wl[St.cam],wt("rky").textContent=Ue.keys.length?`Keyframe (${Ue.keys.length})`:"Keyframe",wt("rtl").max=Ue.len,wt("rkm").innerHTML=Ue.keys.map(i=>`<i style="left:${i.t/Ue.len*100}%"></i>`).join(""),wt("rep").className=St.ui?"":"off"}var Fi={play(){St.play=!St.play,St.t>=Ue.len-.05&&(St.t=0)},speed(){St.sp=(St.sp+1)%Cr.length},cam(i=1){if(St.cam=(St.cam+i+wl.length)%wl.length,St.cam==3&&St.tri.copy(Ot.position),St.cam==4){Wt.p.copy(Ot.position);let t=Ht(0,0,-1).applyQuaternion(Ot.quaternion);Wt.yaw=Math.atan2(t.x,t.z),Wt.pit=Math.asin(Nt(t.y,-1,1))}},key(){Ue.addKey(St.t,Ot),be.ui(1)},clear(){Ue.keys=[]},hide(){St.ui=!St.ui},close:Pu,save:gy};function gy(){if(St.rec)return;let i=wt("c");if(!i.captureStream||!window.MediaRecorder){wt("rst").textContent="This device cannot record video";return}let t=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(r=>MediaRecorder.isTypeSupported(r))||"",e=i.captureStream(60),n=[],s=St.rec=new MediaRecorder(e,{mimeType:t||void 0,videoBitsPerSecond:14e6});s.ondataavailable=r=>r.data.size&&n.push(r.data),s.onstop=()=>{St.rec=null,St.ui=!0,Us();let r=/mp4/.test(t),a=new Blob(n,{type:r?"video/mp4":"video/webm"}),o=`fall-line-${Date.now()}.${r?"mp4":"webm"}`;if(He&&He.saveChunk){let l=new FileReader;l.onload=()=>{let c=l.result.split(",")[1];for(let h=0;h<c.length;h+=7e5)He.saveChunk(o,c.slice(h,h+7e5),h+7e5>=c.length)},l.readAsDataURL(a)}else{let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}wt("rst").textContent="Saved "+o},St.end=(St.t<Ue.len-1,Ue.len),St.t>Ue.len-1&&(St.t=0),St.play=!0,St.ui=!1,Us(),s.start(500)}function xy(i,t){let e=Ze.e;if(!St.rec){if(e.start||e.b)return Pu();(e.a||e.hold)&&Fi.play(),e.x&&Fi.key(),e.y&&Fi.hide(),e.right&&Fi.cam(1),e.left&&Fi.cam(-1),e.up&&(St.sp=Math.min(4,St.sp+1)),e.down&&(St.sp=Math.max(0,St.sp-1));let d=Ze.rt-Ze.lt;Math.abs(d)>.1&&(St.t+=d*i*6,St.play=!1),(e.a||e.hold||e.x||e.y||e.nx||e.ny||e.rt||e.lt||e.left||e.right||e.up||e.down)&&Us()}St.play&&(St.t+=i*Cr[St.sp]),St.t>=Ue.len&&(St.rec?St.rec.stop():St.t=0),St.t=Nt(St.t,0,Ue.len);let n=Ue.show(St.t);cn.fromArray(n.p);let s=cn,r=Ht().fromArray(n.v),a=Math.hypot(r.x,r.z),o=a>1?Math.atan2(r.x,r.z):Bt.yaw;Bt.yaw+=Kn(o-Bt.yaw)*ce(5,i);let l=Ht(Math.sin(Bt.yaw),0,Math.cos(Bt.yaw)),c=Ht(l.z,0,-l.x),h=s.clone().add(Ht(0,.95,0));Te.head.visible=!0,Ot.up.set(0,1,0);let u=null;if(St.cam==0?u=s.clone().addScaledVector(l,-4.6).add(Ht(0,1.9,0)):St.cam==1?u=s.clone().addScaledVector(c,4.4).addScaledVector(l,.6).add(Ht(0,.95,0)):St.cam==2?u=s.clone().addScaledVector(l,4.4).addScaledVector(c,1.2).add(Ht(0,.8,0)):St.cam==3&&(u=St.tri.clone()),!(St.cam==5&&Ue.path(St.t,Ot)))if(St.cam==4||St.cam==5){St.cam==5&&(wt("rst").textContent="Add keyframes with the free camera first");let d=Ze,f=Ht(Math.sin(Wt.yaw),0,Math.cos(Wt.yaw)),m=Ht(-f.z,0,f.x),g=9*i;Wt.yaw-=d.rx*1.7*i,Wt.pit=Nt(Wt.pit+d.ry*1.2*i,-1.45,1.2),Wt.p.addScaledVector(f,d.ly*g).addScaledVector(m,d.lx*g),Wt.p.y+=((d.rb||d.kup?1:0)-(d.lb||d.kdn?1:0))*g*.7;let x=tt.height(Wt.p.x,Wt.p.z)+.3;Wt.p.y<x&&(Wt.p.y=x),Ot.position.copy(Wt.p),Ot.lookAt(Wt.p.clone().add(Ht(Math.sin(Wt.yaw)*Math.cos(Wt.pit),Math.sin(Wt.pit),Math.cos(Wt.yaw)*Math.cos(Wt.pit)))),Ot.fov=50}else{let d=tt.height(u.x,u.z)+.35;u.y<d&&(u.y=d),u.distanceTo(Bt.pos)>25&&Bt.pos.copy(u),Bt.pos.lerp(u,St.cam==3?1:ce(8,i)),Ot.position.copy(Bt.pos),Ot.lookAt(h),Ot.fov=St.cam==3?Nt(2*Math.atan(2.6/Ot.position.distanceTo(s))*57.3,12,60):54}if(Ot.updateProjectionMatrix(),St.play&&n.st!="air"){let d=r.length(),f=(n.sl*.3+(n.st=="crash"?1:.1))*Math.min(1,d/7)*i*40*Cr[St.sp];for(let m=0;m<Math.min(12,f+(Math.random()<f%1?1:0));m++)Qn.emit(s.x+Math.random()*.6-.3,s.y+(n.st=="crash"?-.1:.04),s.z+Math.random()*.6-.3,r.x*.5+Math.random()*2-1,.6+Math.random()*2,r.z*.5+Math.random()*2-1,.4+Math.random()*.7,Math.random()<.5?.03:.2+Math.random()*.25)}Qn.update(St.play?i*Cr[St.sp]:0,0),(document.activeElement!=wt("rtl")||St.play)&&(wt("rtl").value=St.t),wt("rtm").textContent=`${St.t.toFixed(1)} / ${Ue.len.toFixed(1)} s`,wt("rnm").textContent=n.tr||"",(St.lk=(St.lk||0)-i)<0&&(St.lk=.1,ls.send({t:"rep",tm:St.t,len:Ue.len,play:St.play,sp:Cr[St.sp]+"x",cam:wl[St.cam],keys:Ue.keys.length,tr:n.tr||"",msg:wt("rst").textContent}))}var Wt={p:Ht(),yaw:0,pit:-.35,obj:0},Ir=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],os=new dn;{let i=new de(new ko(.55,.8,40).rotateX(-Math.PI/2),new Zn({color:16734751,transparent:!0,opacity:.9,side:Re,depthTest:!1})),t=new de(new zo(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new Zn({color:16734751,depthTest:!1}));os.add(i,t),os.visible=!1,$e.add(os)}function Lr(i){i?(K.state="drone",Wt.p.copy(v.pos).add(Ht(-Math.sin(Bt.yaw)*7,5,-Math.cos(Bt.yaw)*7)),Wt.yaw=Bt.yaw,Wt.pit=-.35,os.visible=!0,wt("drone").hidden=!1,_p()):(K.state="play",os.visible=!1,wt("drone").hidden=!0,Bt.init=1)}var _p=()=>{wt("dobj").textContent=Ir[Wt.obj][0]};function Mp(i,t){let e=Ht(Math.sin(Wt.yaw),0,Math.cos(Wt.yaw)),n=Ht(-e.z,0,e.x),s=(10+Math.max(0,Wt.p.y-tt.height(Wt.p.x,Wt.p.z))*.8)*i;Wt.yaw-=t.rx*1.9*i,Wt.pit=Nt(Wt.pit+t.ry*1.3*i,-1.45,.7),Wt.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),Wt.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=tt.hd-45;Wt.p.x=Nt(Wt.p.x,-r,r),Wt.p.z=Nt(Wt.p.z,-r,r);let a=tt.height(Wt.p.x,Wt.p.z)+1;Wt.p.y<a&&(Wt.p.y=a),Ot.position.copy(Wt.p),Ot.up.set(0,1,0);let o=Ht(Math.sin(Wt.yaw)*Math.cos(Wt.pit),Math.sin(Wt.pit),Math.cos(Wt.yaw)*Math.cos(Wt.pit));Ot.lookAt(Wt.p.clone().add(o)),Ot.fov=62,Ot.updateProjectionMatrix();let l=Wt.p.clone();for(let h=0;h<160&&(l.addScaledVector(o,.6),!(l.y<tt.height(l.x,l.z)));h++);Wt.t=l,os.position.set(l.x,tt.height(l.x,l.z)+.06,l.z),os.rotation.y=Wt.yaw;let c=t.e;(c.a||c.x)&&Tl(l.x,l.z,Wt.yaw,c.a),c.y&&(Wt.obj=(Wt.obj+1)%Ir.length,_p()),(c.rt||c.hold)&&vy(),(c.lt||c.b)&&Su(),(c.up||c.start)&&Lr(!1)}function Tl(i,t,e,n){Object.assign(ae,{x:i,z:t,yaw:e,n:"Session marker"}),li(n?"Spawn set":"Session marker set"),be.ping(1),n&&(Lr(!1),Rn(),cs())}function bp(i,t,e,n){tt.placed.push({...i,x:+t.toFixed(2),z:+e.toFixed(2),a:+n.toFixed(3)}),Ce.set("ob."+K.place,tt.placed),tt.addObj(tt.placed[tt.placed.length-1]),tt.buildFeatures(),be.ping(2),wp()}function vy(){let i=Wt.t;i&&bp(Ir[Wt.obj][1],i.x,i.z,Wt.yaw)}function Su(){if(tt.placed.length){tt.placed.pop(),Ce.set("ob."+K.place,tt.placed),tt.features=[],tt.rails=[],tt.placeFeatures();for(let i of tt.placed)tt.addObj(i);tt.buildFeatures(),be.hit(.3,300),wp()}}var ls=new cl("game",i=>{if(i.t=="hello"&&(Iu(),Al()),i.t!="cmd")return;be.init();let t=i.a,e=()=>{K.state=="drone"&&Lr(!1),(K.state=="pause"||K.state=="tweak"&&!K.tm)&&Gn(),K.state=="replay"&&(Pu(),Gn()),K.state=="menu"&&tt.H&&Fu()};if(t=="reset"){let n=K.state;e(),n!="menu"&&K.state=="play"&&Rn()}if(t=="mark"&&K.state=="play"&&Tl(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),t=="cam"&&ku(),t=="sky"&&tt.H&&(Ra(i.k),K.state=="menu"&&Lu()),t=="pause"&&Gn(),t=="spot"&&tt.H&&(Il(i.i),e(),Rn(),cs(),li(ae.n)),t=="tp"&&tt.H){let n=tt.grad(i.x,i.z,8);e(),Tl(Nt(i.x,-960,960),Nt(i.z,-960,960),Math.atan2(-n[0],-n[1]),1)}t=="park"&&Bn[i.k]&&i.k!=K.place&&K.state!="load"&&Ll(i.k),t=="put"&&tt.H&&Ir[i.o]&&bp(Ir[i.o][1],Nt(i.x,-960,960),Nt(i.z,-960,960),i.r),t=="undo"&&tt.H&&Su(),t=="clear"&&tt.H&&(tt.placed.length=1,tt.placed[0]?Su():tt.placed.length=0),t=="speed"&&(ae.sp=Nt(ae.sp+i.d,0,110)),t=="stance"&&(ae.sw=!ae.sw),t=="preset"&&(Cn=i.k,yl(0)),t=="tw"&&Hn[i.k]&&(Qt[i.k]=Nt(+i.v,Hn[i.k][2],Hn[i.k][3]),Ce.set("tw5",Qt),Ce.set("mine5",{...Qt}),Cn="My setup",Ce.set("pn5",Cn),K.state=="tweak"&&Ca()),t=="rep"&&(i.k=="open"?(K.state=="play"&&Gn(),K.state=="pause"&&Ru()):K.state=="replay"&&(i.k=="seek"?(St.t=Nt(+i.v,0,Ue.len),St.play=!1):Fi[i.k]&&Fi[i.k](),K.state=="replay"&&Us())),Al()});function Al(){ls.send({t:"v",v:K.state,park:K.place,parks:Object.entries(Bn).map(([i,t])=>[i,t.n]),spots:(tt.spots||[]).map(i=>i.n),sky:K.sky,skies:[["cycle","Full day"],...Object.entries(jn).map(([i,t])=>[i,t.n])],pn:Cn,pre:Object.keys(yu),tw:Object.keys(Hn).filter(i=>i!="stab").map(i=>[i,Hn[i][0],Hn[i][2],Hn[i][3],Hn[i][4],Qt[i]]),obj:Ir.map(i=>i[0]),sp:ae.sp,sw:ae.sw,bd:!!Te?.bd,np:(tt.placed||[]).length})}function Iu(){if(!tt.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*tt.S*.995,a=(n/(i-1)-.5)*tt.S*.995;t[n*i+s]=Math.round(tt.base(r,a)*4)/4,e[n*i+s]=+tt.samp(tt.mf,r,a).toFixed(1)}ls.send({t:"map",n:i,h:t,f:e,S:tt.S,place:Bn[K.place].n,runs:[],lifts:tt.lifts.map(n=>n.p),route:null,lake:tt.lake,hw:tt.hw,L:tt.L,...Sp()})}function Sp(){return{kick:tt.features.filter(i=>i.L>5).map(i=>[i.x,i.z,i.s,i.c,i.L,i.w]),rails:tt.rails.map(i=>i.pts.filter((t,e,n)=>e%3==0||e==n.length-1).map(t=>[+t[0].toFixed(1),+t[2].toFixed(1)]))}}var wp=()=>{ls.send({t:"obj",...Sp()}),Al()};function Bi(i){for(let t of["menu","hud","pause","tweak","load"])wt(t).hidden=t!=i;i!="hud"&&(wt("drone").hidden=!0,os.visible=!1),wt("rep").hidden=!0,document.body.dataset.v=i,setTimeout(Al,0),setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):Tp()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var Tp=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function yy(i){let t=Tp();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){Uu(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,u=c.y+c.height/2-r,d=h*i.nx+u*(i.nx?0:i.ny),f=Math.abs(i.nx?u:h);if(d<=4)continue;let m=d+f*2.4;m<o&&(o=m,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&On.kind=="pad"&&e.click()}var ml=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function Pl(i){let t=K.page;K.page=i,i=="cust"?(bu(!1),Nu(),cn.copy(v.pos),cs()):(!fe.on||t=="cust")&&bu(!0);for(let n of document.querySelectorAll("#menu [data-pg]"))n.hidden=n.dataset.pg!=i;wt("go").hidden=i!="park",document.querySelector(".foot").hidden=i!="main",wt("dem").hidden=i=="cust",document.body.dataset.pg=i;let e=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>(document.querySelector(`#menu [data-pg="${i}"] [aria-pressed=true]`)||e)?.focus({preventScroll:!0}),30)}function Lu(){wt("mpark").textContent=Bn[K.place].n,wt("dpk").textContent=Bn[K.place].n,wt("places").innerHTML=Object.entries(Bn).map(([i,t])=>ml("p",i,i==K.place,`<img src="img/${i}.jpg" alt=""><b>${t.n}</b><span>${t.d}</span>`)).join(""),wt("spots").innerHTML=(tt.spots||[]).map((i,t)=>ml("r",t,t==K.spot,i.n)).join(""),wt("skies").innerHTML=[["cycle",{n:"Full day"}],...Object.entries(jn)].map(([i,t])=>ml("s",i,i==K.sky,t.n)).join(""),wt("quals").innerHTML=Object.keys(gu).map(i=>ml("q",i,i==K.q,i[0].toUpperCase()+i.slice(1))).join(""),Du()}var du=i=>"#"+rl[i].toString(16).padStart(6,"0"),_y=[["gear","Ride"],["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Graphic"]];function Du(){wt("fits").innerHTML=al.map((i,t)=>`<button data-f="${t}"><u style="background:${du(i.tc)}"></u><u style="background:${du(i.pc)}"></u>${i.n}</button>`).join(""),wt("cust").innerHTML=_y.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${ma[i]?ma[i][K.look[i]]:`<em style="background:${du(K.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function Uu(i,t){let e=ma[i]?ma[i].length:rl.length;K.look[i]=(K.look[i]+t+e)%e,Ce.set("look",K.look),Te.setFit(K.look),Du(),document.querySelector(`[data-c=${i}]`)?.focus()}var Ta="General";function Ca(){wt("pn").textContent=Cn,wt("tws").innerHTML=sp.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==Ta}">${i}</button>`+(i==Ta?t.map(e=>{let[n,,s,r,a]=Hn[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${Qt[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of sp)i==Ta&&t.forEach(Ap)}var Ap=i=>{wt("o_"+i).textContent=i=="stab"?Qt[i]?"On":"Off":(+Qt[i]).toFixed(i=="grav"?1:2)};function yl(i){let t=Ce.get("mine5",null),e=[...Object.keys(yu),...t?["My setup"]:[]];Cn=e[(Math.max(0,e.indexOf(Cn))+i+e.length)%e.length];for(let n in Hn)Qt[n]=Hn[n][1];Object.assign(Qt,Cn=="My setup"?t:yu[Cn]),Ce.set("tw5",Qt),Ce.set("pn5",Cn),Ca()}document.addEventListener("input",i=>{if(i.target.id=="rtl"){St.t=+i.target.value,St.play=!1,Us();return}let t=i.target.dataset?.t;t&&(Qt[t]=+i.target.value,Ap(t),Ce.set("tw5",Qt),Cn!="My setup"&&(Cn="My setup",wt("pn").textContent=Cn),Ce.set("mine5",{...Qt}))});function Il(i){K.spot=i;let t=tt.spots[i];Object.assign(ae,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}var op=1;async function Ll(i){fe.on=!1,wt("load").style.backgroundImage=`linear-gradient(#0b142499,#0b1424e6),url(img/${i}.jpg)`,K.state="load",K.place=i,Ce.set("park",i),Bi("load"),wt("ln").textContent=Bn[i].n;let t=e=>{wt("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),tt.placed=Ce.get("ob."+i,[]);try{await tt.load(i,structuredClone(Bn[i]),t)}catch(e){wt("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}ty(),t(.8),await new Promise(e=>setTimeout(e,20)),i=="nightshift"?De.h=21.5:De.h>19.5&&(De.h=8.5),Ra(_i.get("sky")||Bn[i].time),Il(0),zu(op?"main":"park"),op=0,Iu()}function Nu(){Rn(),v.vel.set(0,0,0);let i=tt.grad(v.pos.x,v.pos.z,4);v.yaw=Math.atan2(-i[0],-i[1])+1.45,v.rot.copy(Is(Ht(-i[0]*.12,1,-i[1]*.12).normalize(),v.yaw))}function zu(i="main"){K.state="menu",fe.on=!1,K.page="",We.on=!1,Nu(),cn.copy(v.pos),cs(),Lu(),Bi("menu"),Pl(i)}function Fu(){fe.on=!1,Ue.clear(),wt("fade").className="",Ds(0),Rn(),cs(),K.state="play",j.time=0,j.maxv=0,Bi("hud"),li(Bn[K.place].n,ae.n),be.music(!0),Iu()}function Gn(){K.state=="play"||K.state=="drone"?(K.state="pause",Aa(),Bi("pause")):K.state=="tweak"&&K.tm?(K.tm=0,zu()):/pause|tweak/.test(K.state)&&(K.state="play",Bi("hud"),Bt.init=1)}function Aa(){wt("pspd").textContent=ae.sp+" km/h",wt("pstn").textContent=ae.sw?"Switch":"Regular"}function Ep(){if(K.state=="tweak")return Gn();/play|pause/.test(K.state)&&(K.state="tweak",Ca(),Bi("tweak"))}function ku(){K.cam=(K.cam+1)%4,Ce.set("cam",K.cam),Bt.init=1,li(hy[K.cam])}function My(){let i=["cycle",...Object.keys(jn)];Ra(i[(i.indexOf(K.sky)+1)%i.length]),li(K.sky=="cycle"?"Full day":jn[K.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;be.init();let e=t.dataset,n=s=>{Lu(),document.querySelector(s)?.focus()};if(e.p&&e.p!=K.place)Ll(e.p);else if(e.r!=null)Il(+e.r),n(`[data-r="${e.r}"]`);else if(e.s)Ra(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign(K.look,al[+e.f],{gear:K.look.gear}),Ce.set("look",K.look),Te.setFit(K.look),Du(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)Uu(e.c,+(i.target.dataset.step||1));else if(e.o)Ta=Ta==e.o?"":e.o,Ca(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)Pl(e.go);else if(e.q)Ce.set("q",e.q),location.reload();else if(e.w)Fi[e.w](),K.state=="replay"&&Us();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};Mp(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:Fu,resume:Gn,pause:Gn,tweak:Ep,menu(){zu()},reset(){Rn(),Gn()},cam:ku,sky:My,drone(){K.state=="pause"&&Gn(),K.state=="play"&&Lr(!0)},slow(){ae.sp=Nt(ae.sp-4,0,110),Aa()},fast(){ae.sp=Nt(ae.sp+4,0,110),Aa()},stance(){ae.sw=!ae.sw,Aa()},replay:Ru,mark(){Tl(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),K.state=="pause"&&Gn()},twreset(){Cn="Realistic",yl(0)},pprev(){yl(-1)},pnext(){yl(1)},tweakm(){fe.on=!1,wt("fade").className="",Rn(),v.vel.set(0,0,0),Nu(),cn.copy(v.pos),cs(),K.state="tweak",K.tm=1,Ca(),Bi("tweak")},ride(){let s=tt.nearLift(v.pos)},ov(){K.ov=!K.ov,Ce.set("ov2",K.ov)},mus(){K.mus=be.mus=!K.mus,Ce.set("mus",K.mus),K.mus||be.music(!1),t.textContent=K.mus?"Music on":"Music off"},snd(){K.snd=be.on=!be.on,Ce.set("snd",K.snd),t.textContent=K.snd?"Sound on":"Sound off"},deck(){He&&He.toggleDeck?He.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){wt("help").hidden=!wt("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});wt("lift").addEventListener("pointerdown",()=>{On.kind="touch",On.t.x=1});var lp=null;document.addEventListener("focusin",i=>{i.target!=lp&&/BUTTON|INPUT/.test(i.target.tagName)&&(lp=i.target,be.ui(0))});document.addEventListener("click",i=>{i.target.closest("button:not([data-k])")&&be.ui(1)});He&&setTimeout(()=>be.init(),300);document.addEventListener("visibilitychange",()=>{document.hidden&&K.state=="play"&&Gn()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||He)&&(wt("inst").hidden=!0);(!document.documentElement.requestFullscreen||He)&&(wt("fullb").hidden=!0);wt("sndb").textContent=K.snd?"Sound on":"Sound off";wt("musb").textContent=K.mus?"Music on":"Music off";var wu=0,gl=1,pu=0,_a=null,cp=0,is=0,Ar=16,hp=0,xl=0,Ma=0,ss=1/120;function Cp(i){let t=i/1e3,e=Math.min(.05,t-cp||.016);if(cp=t,Pp(e,t),oi.render(e),K.state=="play"&&!window.__lock&&(Ar=ge(Ar,e*1e3,.05),++hp>90)){hp=0;let n=vi,s=Vn?.enabled;Ar>20.5?vi>.86?vi-=.07:Vn&&Vn.enabled?Vn.enabled=!1:bl.enabled&&Ar>24?bl.enabled=!1:vi>.7&&(vi-=.06):Ar<13.5&&vi<1&&(vi=Math.min(1,vi+.05)),n!=vi&&Cl(),s&&!Vn.enabled&&(Ar=16)}requestAnimationFrame(Cp)}var Rp={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function Pp(i,t){re.uTime.value=t,jv(i),Ze=On.read(),window.__inp&&(Ze={...Ze,...Rp,...window.__inp,e:{...Ze.e,...window.__inp.e}});let e=Ze.e;if(e.f1&&(K.ov=!K.ov,Ce.set("ov2",K.ov)),e.f4&&Ep(),K.state=="play"){e.start?Gn():e.up&&Lr(!0),e.r3&&ku(),(pu=(pu||0)-i)<0&&(pu=.25,_a=v.st=="ground"&&v.vel.length()<9?tt.nearLift(v.pos):null,wt("lift").hidden=!_a,wt("lift").textContent=On.kind=="key"?"Press 2 to ride the lift":On.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),On.t.x&&(e.x=1,On.t.x=0),e.x&&_a&&v.st=="ground"&&(v.st="lift",v.lift=_a,v.lt=0,wt("lift").hidden=!0,_a=null,j.butT=0,li(v.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(ae.sp=Nt(ae.sp+(e.right?2:-2),0,110),wu=3),e.down&&(ae.sw=!ae.sw,wu=3,li(ae.sw?"Switch":"Regular")),Ze.resp?(Ma+=i,Ma>.28&&Ma<9&&(Ma=9,Rn(),tt.update(Ot.position,20))):Ma=0;{let o=v.st=="crash"&&v.slo>0&&v.slo<1.5?.34:1;v.slo&&(v.slo+=i),gl=ge(gl,o,ce(o<1?30:4,i))}for(is+=i*Qt.slow*gl;is>=ss&&K.state=="play";)Cu(ss),Ze.e={...Ze.e,hold:0,lt:0,rt:0,a:0},is-=ss;cn.lerpVectors(v.prev,v.pos,is/ss),v.pos.distanceTo(v.prev)>3&&cn.copy(v.pos);let r=v.vel.length(),a=i*Qt.slow*gl;j.time+=i,j.maxv=Math.max(j.maxv,r),v.st=="air"&&j.air>.4?(Er=0,yi(Rl())):v.st=="rail"?(Er=0,yi(Sl())):Er>0&&(Er-=i)<=0&&yi(""),wa(a,t),vp(a),uy(i,t),Ue.rec(a,{p:cn.toArray(),v:v.vel.toArray(),st:v.st,sl:v.slip+(v.stop||0)*8,tr:wt("trick").className?wt("trick").textContent:""}),be.upd(r,v.st=="ground",v.slip*.12+(v.stop||0)*.8,v.st=="rail"),be.flow=.35+Nt(r/30)*.5,(xl-=i)<0&&(xl=.05,fp(r))}else K.state=="replay"?xy(i,t):K.state=="drone"?(Mp(i,Ze),be.upd(0,0,0,0),wa(i,t),(xl-=i)<0&&(xl=.1,fp(0))):(K.state!="load"&&K.state!="boot"&&(/pause|tweak/.test(K.state)&&(e.start||e.b)?Gn():K.state=="menu"&&e.b&&K.page!="main"?Pl("main"):yy(e)),be.upd(0,0,0,0),K.state=="menu"&&(fe.on?my(i,t):(v.wy=0,wa(i,t),fy(t,i),Qn.update(i)),be.c&&!be.play&&K.mus&&be.music(!0),be.flow=.12));if(K.state!="menu"&&Ot.view&&Ot.clearViewOffset(),tt.H){cy();let r=K.state=="menu"?cn:K.state=="drone"?Wt.t||v.pos:cn;tt.update(Ot.position),re.uNear.value=hn.nr,re.uRid.value.copy(r);let a=re.uSun.value,o=ba*2/hn.sh,l=K.state=="drone"?Wt.yaw:K.state=="menu"&&fe.on?0:Bt.yaw,c=r.clone().addScaledVector(Ht(Math.sin(l),0,Math.cos(l)),K.state=="drone"?0:14);Pn.target.position.set(Math.round(c.x/o/4)*o*4,Math.round(c.y/o/4)*o*4,Math.round(c.z/o/4)*o*4),Pn.position.copy(Pn.target.position).addScaledVector(a,200);let h=r.clone().addScaledVector(Ht(Math.sin(l),0,Math.cos(l)),95);xu.distanceTo(h)>16&&(xu.copy(h),Wn.target.position.copy(h),Wn.position.copy(h).addScaledVector(a,550),Wn.shadow.needsUpdate=!0)}Rr.material.uniforms.uC.value.copy(Ot.position),Ot.updateMatrixWorld();let n=Ot.position.clone().addScaledVector(re.uSun.value,1e4).project(Ot),s=Ht(0,0,-1).applyQuaternion(Ot.quaternion).dot(re.uSun.value);ki.uniforms.uSunP.value.set(n.x*.5+.5,n.y*.5+.5,s>0?Nt(s*2):0),ki.uniforms.uT.value=t%10,ki.uniforms.uSp.value=K.state=="play"?Nt((v.vel.length()-13)/22):0,_u>0&&(_u-=i)<=0&&(wt("note").className="")}var mu=0,up=!1;function vl(){let i=performance.now();if(i-mu>1500||!mu){mu=i;try{up=!!(He&&He.hasPad&&He.hasPad())||[...navigator.getGamepads?.()||[]].some(t=>t&&t.connected)}catch{}}return up}function fp(i){wt("sp").className=j.time<5||K.state=="drone"||(wu-=.05)>0?"":"dim",wt("kmh").textContent=Math.round(i*3.6),wt("sn").textContent=ae.n,wt("sst").textContent=ae.sw?"Switch":"Regular",wt("ssp").textContent=ae.sp+" km/h";let t=Ze,e=wt("ov");e.hidden=!K.ov,K.ov&&(wt("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,wt("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,wt("olt").className=t.lt>.1||t.tl||t.hold?"on":"",wt("ort").className=t.rt>.1||t.tr||t.hold?"on":"",wt("olg").className=t.lb?"on":"",wt("org").className=t.rb?"on":""),wt("touch").hidden=!(On.kind=="touch"&&!vl()||_l&&On.kind=="key"&&!vl()),wt("dbt").hidden=(On.kind!="touch"||vl())&&!(_l&&On.kind=="key"&&!vl()),ls.send({t:"s",x:v.pos.x,z:v.pos.z,y:Math.atan2(v.vel.x,v.vel.z),al:v.pos.y,sp:i*3.6,st:v.st,tm:j.time,mx:j.maxv*3.6,mk:[ae.x,ae.z],sw:ae.sw,ss:ae.sp,ti:+(v.tilt||0).toFixed(2),bf:+(v.bf||0).toFixed(2),bx:+(v.bx||0).toFixed(2),n:+((v.st=="air"?0:v.N||0)/9.8).toFixed(1),im:+(v.imb||0).toFixed(2),air:v.st=="air"?+j.air.toFixed(1):0,ht:v.st=="air"?+(v.pos.y-tt.height(v.pos.x,v.pos.z)).toFixed(1):0,rot:v.st=="air"?Math.round(Math.abs(j.nf&&Math.abs(j.spin)>1.4?j.tot:j.spin)*57.3):0,lo:+(v.low||0).toFixed(2),gr:Math.round(Math.atan(Math.hypot(...tt.grad(v.pos.x,v.pos.z,6)))*57.3)})}window.__g={animate:wa,ttl:()=>ns,RS:St,get rp(){return Ue},replayOpen:Ru,repDo:Fi,DC:De,mixSky:Au,DM:fe,demo:bu,hat:Ds,rag:We,crash:es,getUp:mp,look:Uu,page:Pl,TW:Hn,P:v,G:j,S:K,Q:hn,K:Qt,SP:ae,DR:Wt,world:tt,cam:Ot,cs:Bt,step:Cu,tick:Pp,comp:oi,start:Fu,spawn:Rn,setSpot:Il,applySky:Ra,R:Mi,loadPlace:Ll,resize:Cl,snd:be,scene:$e,warm:cs,drone:Lr,airName:Rl};"serviceWorker"in navigator&&location.protocol=="https:"&&!He&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([zd(),Xd(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>(Te=new br(K.look),Ue=new ul(Te),$e.add(Te.root),window.__g.sk=Te,Ll(_i.get("place")&&Bn[_i.get("place")]?_i.get("place"):K.place))).then(()=>requestAnimationFrame(Cp));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
