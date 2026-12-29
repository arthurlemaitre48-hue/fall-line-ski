(()=>{var B0=0,Af=1,O0=2;var Xd=1,uu=2,Bi=3,ls=0,yn=1,Pe=2,Si=0,cr=1,Uo=2,Ef=3,Cf=4,fu=5,Ps=100,V0=101,H0=102,G0=103,W0=104,du=200,pu=201,q0=202,X0=203,oa=204,la=205,Y0=206,$0=207,Z0=208,J0=209,K0=210,Q0=211,j0=212,tm=213,em=214,Hc=0,Gc=1,Wc=2,dr=3,qc=4,Xc=5,Yc=6,$c=7,Yd=0,nm=1,im=2,Ti=0,sm=1,rm=2,am=3,om=4,lm=5,cm=6,hm=7,Rf="attached",um="detached",$d=300,pr=301,mr=302,Zc=303,Jc=304,dl=306,gr=1e3,Vi=1001,Kc=1002,Wn=1003,fm=1004;var ja=1005;var ti=1006,sc=1007;var wi=1008;var Wi=1009,Zd=1010,Jd=1011,ca=1012,mu=1013,qi=1014,di=1015,An=1016,gu=1017,xu=1018,xr=1020,Kd=35902,Qd=1021,jd=1022,Ln=1023,tp=1024,ep=1025,hr=1026,vr=1027,vu=1028,yu=1029,np=1030,_u=1031;var Mu=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,Qc=35840,jc=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37808,ah=37809,oh=37810,lh=37811,ch=37812,hh=37813,uh=37814,fh=37815,dh=37816,ph=37817,mh=37818,gh=37819,xh=37820,vh=37821,Do=36492,yh=36494,_h=36495,ip=36283,Mh=36284,bh=36285,wh=36286;var zo=2300,Sh=2301,rc=2302,Pf=2400,If=2401,Lf=2402;var dm=3200,Ar=3201;var sp=0,pm=1,bi="",cn="srgb",ps="srgb-linear",pl="linear",De="srgb";var Ys=7680;var Df=519,mm=512,gm=513,xm=514,rp=515,vm=516,ym=517,_m=518,Mm=519,Uf=35044,ba=35048;var ha="300 es",Hi=2e3,No=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,Fo=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function bm(i,t){return(i%t+t)%t}function oc(i,t,e){return(1-e)*i+e*t}function Yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],v=s[0],x=s[3],p=s[6],y=s[1],_=s[4],M=s[7],A=s[2],E=s[5],C=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*x+o*_+l*E,r[6]=a*p+o*M+l*C,r[1]=c*v+h*y+f*A,r[4]=c*x+h*_+f*E,r[7]=c*p+h*M+f*C,r[2]=d*v+u*y+m*A,r[5]=d*x+u*_+m*E,r[8]=d*p+u*M+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new ue;function ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){let i=ua("canvas");return i.style.display="block",i}var zf={};function na(i){i in zf||(zf[i]=!0,console.warn(i))}function Sm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Am(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?pl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nf=[.64,.33,.3,.6,.15,.06],Ff=[.2126,.7152,.0722],kf=[.3127,.329],Bf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[ps]:{primaries:Nf,whitePoint:kf,transfer:pl,toXYZ:Bf,fromXYZ:Of,luminanceCoefficients:Ff,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:Nf,whitePoint:kf,transfer:De,toXYZ:Bf,fromXYZ:Of,luminanceCoefficients:Ff,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});var $s,Th=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=ua("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cm=0,Tn=class i extends cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=ti,a=wi,o=Ln,l=Wi,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Er(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=$d;Tn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(u+1)/2,A=(p+1)/2,E=(h+d)/4,C=(f+v)/4,D=(m+x)/4;return _>M&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=C/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=D/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ah=class extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eh=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==d||c!==u||h!==m){let x=1-o,p=l*d+c*u+h*m+f*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,p*y);x=Math.sin(x*E)/A,o=Math.sin(o*E)/A}let M=o*y;if(l=l*x+d*M,c=c*x+u*M,h=h*x+m*M,f=f*x+v*M,x===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new z,Vf=new pe,Ai=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),eo.subVectors(this.max,$r),Zs.subVectors(t.a,$r),Js.subVectors(t.b,$r),Ks.subVectors(t.c,$r),ns.subVectors(Js,Zs),is.subVectors(Ks,Js),ws.subVectors(Zs,Ks);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ws.z,ws.y,ns.z,0,-ns.x,is.z,0,-is.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return!uc(e,Zs,Js,Ks,eo)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Zs,Js,Ks,eo))?!1:(no.crossVectors(ns,is),e=[no.x,no.y,no.z],uc(e,Zs,Js,Ks,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ui=[new z,new z,new z,new z,new z,new z,new z,new z],hi=new z,to=new Ai,Zs=new z,Js=new z,Ks=new z,ns=new z,is=new z,ws=new z,$r=new z,eo=new z,no=new z,Ss=new z;function uc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rm=new Ai,Zr=new z,fc=new z,qn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(fc)),this.expandByPoint(Zr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new z,dc=new z,io=new z,ss=new z,pc=new z,so=new z,mc=new z,yr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=ss.dot(this.direction),l=-ss.dot(io),c=ss.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let v=1/h;f*=v,d*=v,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(dc).addScaledVector(io,d),u}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){pc.subVectors(e,t),so.subVectors(n,t),mc.crossVectors(pc,so);let a=this.direction.dot(mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ss.subVectors(this.origin,t);let l=o*this.direction.dot(so.crossVectors(ss,so));if(l<0)return null;let c=o*this.direction.dot(pc.cross(ss));if(c<0||l+c>a)return null;let h=-o*ss.dot(mc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,x)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,v,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d+v*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pm,t,Im)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),rs.crossVectors(n,Hn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),rs.crossVectors(n,Hn)),rs.normalize(),ro.crossVectors(Hn,rs),s[0]=rs.x,s[4]=ro.x,s[8]=Hn.x,s[1]=rs.y,s[5]=ro.y,s[9]=Hn.y,s[2]=rs.z,s[6]=ro.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],v=n[6],x=n[10],p=n[14],y=n[3],_=n[7],M=n[11],A=n[15],E=s[0],C=s[4],D=s[8],S=s[12],T=s[1],R=s[5],b=s[9],I=s[13],P=s[2],N=s[6],F=s[10],W=s[14],k=s[3],H=s[7],J=s[11],it=s[15];return r[0]=a*E+o*T+l*P+c*k,r[4]=a*C+o*R+l*N+c*H,r[8]=a*D+o*b+l*F+c*J,r[12]=a*S+o*I+l*W+c*it,r[1]=h*E+f*T+d*P+u*k,r[5]=h*C+f*R+d*N+u*H,r[9]=h*D+f*b+d*F+u*J,r[13]=h*S+f*I+d*W+u*it,r[2]=m*E+v*T+x*P+p*k,r[6]=m*C+v*R+x*N+p*H,r[10]=m*D+v*b+x*F+p*J,r[14]=m*S+v*I+x*W+p*it,r[3]=y*E+_*T+M*P+A*k,r[7]=y*C+_*R+M*N+A*H,r[11]=y*D+_*b+M*F+A*J,r[15]=y*S+_*I+M*W+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],x=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+v*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+x*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],x=t[14],p=t[15],y=f*x*c-v*d*c+v*l*u-o*x*u-f*l*p+o*d*p,_=m*d*c-h*x*c-m*l*u+a*x*u+h*l*p-a*d*p,M=h*v*c-m*f*c+m*o*u-a*v*u-h*o*p+a*f*p,A=m*f*l-h*v*l-m*o*d+a*v*d+h*o*x-a*f*x,E=e*y+n*_+s*M+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=y*C,t[1]=(v*d*r-f*x*r-v*s*u+n*x*u+f*s*p-n*d*p)*C,t[2]=(o*x*r-v*l*r+v*s*c-n*x*c-o*s*p+n*l*p)*C,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*C,t[4]=_*C,t[5]=(h*x*r-m*d*r+m*s*u-e*x*u-h*s*p+e*d*p)*C,t[6]=(m*l*r-a*x*r-m*s*c+e*x*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*C,t[8]=M*C,t[9]=(m*f*r-h*v*r-m*n*u+e*v*u+h*n*p-e*f*p)*C,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*C,t[12]=A*C,t[13]=(h*v*s-m*f*s+m*n*d-e*v*d-h*n*x+e*f*x)*C,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*x-e*o*x)*C,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,v=a*h,x=a*f,p=o*f,y=l*c,_=l*h,M=l*f,A=n.x,E=n.y,C=n.z;return s[0]=(1-(v+p))*A,s[1]=(u+M)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(d+p))*E,s[6]=(x+y)*E,s[7]=0,s[8]=(m+_)*C,s[9]=(x-y)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),o=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);let c=1/r,h=1/a,f=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Hi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,m;if(o===Hi)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===No)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,u=(n+s)*h,m,v;if(o===Hi)m=(a+r)*f,v=-2*f;else if(o===No)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new z,ui=new Zt,Pm=new z(0,0,0),Im=new z(1,1,1),rs=new z,ro=new z,Hn=new z,Hf=new Zt,Gf=new pe,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lm=0,Wf=new z,js=new pe,Ni=new Zt,ao=new z,Jr=new z,Dm=new z,Um=new pe,qf=new z(1,0,0),Xf=new z(0,1,0),Yf=new z(0,0,1),$f={type:"added"},zm={type:"removed"},tr={type:"childadded",child:null},gc={type:"childremoved",child:null},sn=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new _n,n=new pe,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ue}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Jr,ao,this.up):Ni.lookAt(ao,Jr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ni),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($f),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($f),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new z,Fi=new z,xc=new z,ki=new z,er=new z,nr=new z,Zf=new z,vc=new z,yc=new z,_c=new z,Mc=new Se,bc=new Se,wc=new Se,Is=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Fi.subVectors(n,e),xc.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Fi),l=fi.dot(xc),c=Fi.dot(Fi),h=Fi.dot(xc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mc.setScalar(0),bc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(wc,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Fi.subVectors(t,e),fi.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),fi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,n),nr.subVectors(r,n),vc.subVectors(t,n);let l=er.dot(vc),c=nr.dot(vc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,s);let h=er.dot(yc),f=nr.dot(yc);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(er,a);_c.subVectors(t,r);let u=er.dot(_c),m=nr.dot(_c);if(m>=0&&u<=m)return e.copy(r);let v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(nr,o);let x=h*m-u*f;if(x<=0&&f-h>=0&&u-m>=0)return Zf.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Zf,o);let p=1/(x+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=bm(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sc(a,r,t+1/3),this.g=Sc(a,r,t),this.b=Sc(a,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return _e.fromWorkingColorSpace(vn.copy(this),t),Math.round(pn(vn.r*255,0,255))*65536+Math.round(pn(vn.g*255,0,255))*256+Math.round(pn(vn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=cn){_e.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(oo);let n=oc(as.h,oo.h,e),s=oc(as.s,oo.s,e),r=oc(as.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ft;Ft.NAMES=op;var Nm=0,Xi=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Er(),this.name="",this.blending=cr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=la,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ei=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new z,lo=new bt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uf&&(t.usage=this.usage),t}};var Vo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fm=0,jn=new Zt,Tc=new sn,ir=new z,Gn=new Ai,Kr=new Ai,ln=new z,xe=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?Ho:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Gn.min,Kr.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,Kr.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(Kr.min),Gn.expandByPoint(Kr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),ln.add(ir)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let c=new z,h=new z,f=new z,d=new bt,u=new bt,m=new bt,v=new z,x=new z;function p(D,S,T){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,D),u.fromBufferAttribute(r,S),m.fromBufferAttribute(r,T),h.sub(c),f.sub(c),u.sub(d),m.sub(d);let R=1/(u.x*m.y-m.x*u.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(R),x.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(R),o[D].add(v),o[S].add(v),o[T].add(v),l[D].add(x),l[S].add(x),l[T].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,S=y.length;D<S;++D){let T=y[D],R=T.start,b=T.count;for(let I=R,P=R+b;I<P;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new z,M=new z,A=new z,E=new z;function C(D){A.fromBufferAttribute(s,D),E.copy(A);let S=o[D];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(E,S);let R=M.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,R)}for(let D=0,S=y.length;D<S;++D){let T=y[D],R=T.start,b=T.count;for(let I=R,P=R+b;I<P;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),v=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new Ie(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new Zt,Ts=new yr,co=new qn,Kf=new z,ho=new z,uo=new z,fo=new z,Ac=new z,po=new z,Qf=new z,mo=new z,fe=class extends sn{constructor(t=new xe,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ac.fromBufferAttribute(f,t),a?po.addScaledVector(Ac,h):po.addScaledVector(Ac.sub(e),h))}e.add(po)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(co.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(co,Kf)===null||Ts.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let x=d[m],p=a[x.materialIndex],y=Math.max(x.start,u.start),_=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let M=y,A=_;M<A;M+=3){let E=o.getX(M),C=o.getX(M+1),D=o.getX(M+2);s=go(this,p,t,n,c,h,f,E,C,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let x=m,p=v;x<p;x+=3){let y=o.getX(x),_=o.getX(x+1),M=o.getX(x+2);s=go(this,a,t,n,c,h,f,y,_,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let x=d[m],p=a[x.materialIndex],y=Math.max(x.start,u.start),_=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let M=y,A=_;M<A;M+=3){let E=M,C=M+1,D=M+2;s=go(this,p,t,n,c,h,f,E,C,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let x=m,p=v;x<p;x+=3){let y=x,_=x+1,M=x+2;s=go(this,a,t,n,c,h,f,y,_,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function km(i,t,e,n,s,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let h=km(i,t,e,n,ho,uo,fo,Qf);if(h){let f=new z;Is.getBarycoord(Qf,ho,uo,fo,f),s&&(h.uv=Is.getInterpolatedAttribute(s,o,l,c,f,new bt)),r&&(h.uv1=Is.getInterpolatedAttribute(r,o,l,c,f,new bt)),a&&(h.normal=Is.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Is.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=f}return h}var Qe=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function m(v,x,p,y,_,M,A,E,C,D,S){let T=M/C,R=A/D,b=M/2,I=A/2,P=E/2,N=C+1,F=D+1,W=0,k=0,H=new z;for(let J=0;J<F;J++){let it=J*R-I;for(let lt=0;lt<N;lt++){let ht=lt*T-b;H[v]=ht*y,H[x]=it*_,H[p]=P,c.push(H.x,H.y,H.z),H[v]=0,H[x]=0,H[p]=E>0?1:-1,h.push(H.x,H.y,H.z),f.push(lt/C),f.push(1-J/D),W+=1}}for(let J=0;J<D;J++)for(let it=0;it<C;it++){let lt=d+it+N*J,ht=d+it+N*(J+1),V=d+(it+1)+N*(J+1),tt=d+(it+1)+N*J;l.push(lt,ht,tt),l.push(ht,V,tt),k+=6}o.addGroup(u,k,S),u+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function Bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Cr={clone:_r,merge:Sn},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Go=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new z,jf=new bt,td=new bt,mn=class extends Go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,jf,td),e.subVectors(td,jf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,Ch=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new mn(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new mn(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new mn(sr,rr,t,e);o.layers=this.layers,this.add(o);let l=new mn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new mn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wo=class extends Tn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rh=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Si});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=ti),new Ch(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ec=new z,Hm=new z,Gm=new ue,Oi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new qn,xo=new z,fa=class{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],v=s[10],x=s[11],p=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,x-u,M-p).normalize(),n[1].setComponents(l+r,d+c,x+u,M+p).normalize(),n[2].setComponents(l+a,d+h,x+m,M+y).normalize(),n[3].setComponents(l-a,d-h,x-m,M-y).normalize(),n[4].setComponents(l-o,d-f,x-v,M-_).normalize(),e===Hi)n[5].setComponents(l+o,d+f,x+v,M+_).normalize();else if(e===No)n[5].setComponents(o,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hs=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],v=[],x=[];for(let p=0;p<h;p++){let y=p*d-a;for(let _=0;_<c;_++){let M=_*f-r;m.push(M,-y,0),v.push(0,0,1),x.push(_/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let _=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),E=y+1+c*p;u.push(_,M,E),u.push(M,A,E)}this.setIndex(u),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Wg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tx=`#if defined( USE_POINTS_UV )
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
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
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
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rx=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,f1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,x1=`#define TOON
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
}`,v1=`uniform float size;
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,M1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,w1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:qm,alphahash_pars_fragment:Xm,alphamap_fragment:Ym,alphamap_pars_fragment:$m,alphatest_fragment:Zm,alphatest_pars_fragment:Jm,aomap_fragment:Km,aomap_pars_fragment:Qm,batching_pars_vertex:jm,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:vg,emissivemap_fragment:yg,emissivemap_pars_fragment:_g,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:wg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Fg,envmap_vertex:Eg,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:zg,lights_pars_begin:Ng,lights_toon_fragment:kg,lights_toon_pars_fragment:Bg,lights_phong_fragment:Og,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:qg,lights_fragment_end:Xg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Jg,map_fragment:Kg,map_pars_fragment:Qg,map_particle_fragment:jg,map_particle_pars_fragment:tx,metalnessmap_fragment:ex,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:sx,morphnormal_vertex:rx,morphtarget_pars_vertex:ax,morphtarget_vertex:ox,normal_fragment_begin:lx,normal_fragment_maps:cx,normal_pars_fragment:hx,normal_pars_vertex:ux,normal_vertex:fx,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:xx,opaque_fragment:vx,packing:yx,premultiplied_alpha_fragment:_x,project_vertex:Mx,dithering_fragment:bx,dithering_pars_fragment:wx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Ex,shadowmap_vertex:Cx,shadowmask_pars_fragment:Rx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Ux,specularmap_pars_fragment:zx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Fx,transmission_fragment:kx,transmission_pars_fragment:Bx,uv_pars_fragment:Ox,uv_pars_vertex:Vx,uv_vertex:Hx,worldpos_vertex:Gx,background_vert:Wx,background_frag:qx,backgroundCube_vert:Xx,backgroundCube_frag:Yx,cube_vert:$x,cube_frag:Zx,depth_vert:Jx,depth_frag:Kx,distanceRGBA_vert:Qx,distanceRGBA_frag:jx,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:x1,points_vert:v1,points_frag:y1,shadow_vert:_1,shadow_frag:M1,sprite_vert:b1,sprite_frag:w1},Ut={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Mi={basic:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Sn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Sn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Sn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Sn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Sn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Sn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Sn([Ut.common,Ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Sn([Ut.lights,Ut.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Mi.physical={uniforms:Sn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var vo={r:0,b:0,g:0},Es=new _n,S1=new Zt;function T1(i,t,e,n,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,M=m(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===dl)?(h===void 0&&(h=new fe(new Qe(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:_r(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(_.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Es)),h.material.toneMapped=_e.getTransfer(M.colorSpace)!==De,(f!==M||d!==M.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new fe(new hs(2,2),new Oe({name:"BackgroundMaterial",uniforms:_r(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=_e.getTransfer(M.colorSpace)!==De,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(vo,lp(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:x}}function A1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,R,b,I,P){let N=!1,F=f(I,b,R);r!==F&&(r=F,c(r.object)),N=u(T,I,b,P),N&&m(T,I,b,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(T,R,b,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,R,b){let I=b.wireframe===!0,P=n[T.id];P===void 0&&(P={},n[T.id]=P);let N=P[R.id];N===void 0&&(N={},P[R.id]=N);let F=N[I];return F===void 0&&(F=d(l()),N[I]=F),F}function d(T){let R=[],b=[],I=[];for(let P=0;P<e;P++)R[P]=0,b[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:b,attributeDivisors:I,object:T,attributes:{},index:null}}function u(T,R,b,I){let P=r.attributes,N=R.attributes,F=0,W=b.getAttributes();for(let k in W)if(W[k].location>=0){let J=P[k],it=N[k];if(it===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(it=T.instanceColor)),J===void 0||J.attribute!==it||it&&J.data!==it.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function m(T,R,b,I){let P={},N=R.attributes,F=0,W=b.getAttributes();for(let k in W)if(W[k].location>=0){let J=N[k];J===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let it={};it.attribute=J,J&&J.data&&(it.data=J.data),P[k]=it,F++}r.attributes=P,r.attributesNum=F,r.index=I}function v(){let T=r.newAttributes;for(let R=0,b=T.length;R<b;R++)T[R]=0}function x(T){p(T,0)}function p(T,R){let b=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;b[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),P[T]!==R&&(i.vertexAttribDivisor(T,R),P[T]=R)}function y(){let T=r.newAttributes,R=r.enabledAttributes;for(let b=0,I=R.length;b<I;b++)R[b]!==T[b]&&(i.disableVertexAttribArray(b),R[b]=0)}function _(T,R,b,I,P,N,F){F===!0?i.vertexAttribIPointer(T,R,b,P,N):i.vertexAttribPointer(T,R,b,I,P,N)}function M(T,R,b,I){v();let P=I.attributes,N=b.getAttributes(),F=R.defaultAttributeValues;for(let W in N){let k=N[W];if(k.location>=0){let H=P[W];if(H===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let J=H.normalized,it=H.itemSize,lt=t.get(H);if(lt===void 0)continue;let ht=lt.buffer,V=lt.type,tt=lt.bytesPerElement,ut=V===i.INT||V===i.UNSIGNED_INT||H.gpuType===mu;if(H.isInterleavedBufferAttribute){let st=H.data,dt=st.stride,ft=H.offset;if(st.isInstancedInterleavedBuffer){for(let rt=0;rt<k.locationSize;rt++)p(k.location+rt,st.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<k.locationSize;rt++)x(k.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let rt=0;rt<k.locationSize;rt++)_(k.location+rt,it/k.locationSize,V,J,dt*tt,(ft+it/k.locationSize*rt)*tt,ut)}else{if(H.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)p(k.location+st,H.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let st=0;st<k.locationSize;st++)x(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let st=0;st<k.locationSize;st++)_(k.location+st,it/k.locationSize,V,J,it*tt,it/k.locationSize*st*tt,ut)}}else if(F!==void 0){let J=F[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}y()}function A(){D();for(let T in n){let R=n[T];for(let b in R){let I=R[b];for(let P in I)h(I[P].object),delete I[P];delete R[b]}delete n[T]}}function E(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let b in R){let I=R[b];for(let P in I)h(I[P].object),delete I[P];delete R[b]}delete n[T.id]}function C(T){for(let R in n){let b=n[R];if(b[T.id]===void 0)continue;let I=b[T.id];for(let P in I)h(I[P].object),delete I[P];delete b[T.id]}}function D(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function E1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function C1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Wi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==di&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:A,maxSamples:E}}function R1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Oi,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,_=y*4,M=p.clippingState||null;l.value=M,M=h(m,d,_,u);for(let A=0;A!==_;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,m!==!0||x===null){let p=u+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,M=u;_!==v;++_,M+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function P1(i){let t=new WeakMap;function e(a,o){return o===Zc?a.mapping=pr:o===Jc&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Zc||o===Jc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var us=class extends Go{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lr=4,ed=[.125,.215,.35,.446,.526,.582],Ls=20,Cc=new us,nd=new Ft,Rc=null,Pc=0,Ic=0,Lc=!1,Rs=(1+Math.sqrt(5))/2,ar=1/Rs,id=[new z(-Rs,ar,0),new z(Rs,ar,0),new z(-ar,0,Rs),new z(ar,0,Rs),new z(0,Rs,-ar),new z(0,Rs,ar),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Pc,Ic),this._renderer.xr.enabled=Lc,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:An,format:Ln,colorSpace:ps,depthBuffer:!1},s=sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(r)),this._blurMaterial=L1(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s){let o=new mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(nd),h.toneMapping=Ti,h.autoClear=!1;let u=new ei({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new fe(new Qe,u),v=!1,x=t.background;x?x.isColor&&(u.color.copy(x),t.background=null,v=!0):(u.color.copy(nd),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;yo(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Cc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=id[(s-r-1)%id.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new fe(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ls-1),v=r/m,x=isFinite(r)?1+Math.floor(h*v):Ls;x>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ls}`);let p=[],y=0;for(let C=0;C<Ls;++C){let D=C/v,S=Math.exp(-D*D/2);p.push(S),C===0?y+=S:C<x&&(y+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let M=this._sizeLods[s],A=3*M*(s>_-lr?s-_+lr:0),E=4*(this._cubeSize-M);yo(e,A,E,3*M,2*M),l.setRenderTarget(e),l.render(f,Cc)}};function I1(i){let t=[],e=[],n=[],s=i,r=i-lr+1+ed.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-lr?l=ed[a-i+lr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,x=2,p=1,y=new Float32Array(v*m*u),_=new Float32Array(x*m*u),M=new Float32Array(p*m*u);for(let E=0;E<u;E++){let C=E%3*2/3-1,D=E>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(S,v*m*E),_.set(d,x*m*E);let T=[E,E,E,E,E,E];M.set(T,p*m*E)}let A=new xe;A.setAttribute("position",new Ie(y,v)),A.setAttribute("uv",new Ie(_,x)),A.setAttribute("faceIndex",new Ie(M,p)),t.push(A),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sd(i,t,e){let n=new Ke(i,t,e);return n.texture.mapping=dl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function L1(i,t,e){let n=new Float32Array(Ls),s=new z(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function rd(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ad(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function D1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Zc||l===Jc,h=l===pr||l===mr;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Mr(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Mr(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function U1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function z1(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let x=0,p=v.length;x<p;x++)t.remove(v[x])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let v=u[m];for(let x=0,p=v.length;x<p;x++)t.update(v[x],i.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,m=f.attributes.position,v=0;if(u!==null){let y=u.array;v=u.version;for(let _=0,M=y.length;_<M;_+=3){let A=y[_+0],E=y[_+1],C=y[_+2];d.push(A,E,E,C,C,A)}}else if(m!==void 0){let y=m.array;v=m.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let A=_+0,E=_+1,C=_+2;d.push(A,E,E,C,C,A)}}else return;let x=new(ap(d)?Ho:Vo)(d,1);x.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,x)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function N1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=u[p];e.update(x,n,1)}function f(d,u,m,v){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function F1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k1(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*A*4*f),C=new Bo(E,M,A,f);C.type=di,C.needsUpdate=!0;let D=_*4;for(let T=0;T<f;T++){let R=x[T],b=p[T],I=y[T],P=M*A*4*T;for(let N=0;N<R.count;N++){let F=N*D;u===!0&&(s.fromBufferAttribute(R,N),E[P+F+0]=s.x,E[P+F+1]=s.y,E[P+F+2]=s.z,E[P+F+3]=0),m===!0&&(s.fromBufferAttribute(b,N),E[P+F+4]=s.x,E[P+F+5]=s.y,E[P+F+6]=s.z,E[P+F+7]=0),v===!0&&(s.fromBufferAttribute(I,N),E[P+F+8]=s.x,E[P+F+9]=s.y,E[P+F+10]=s.z,E[P+F+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new bt(M,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var br=class extends Tn{constructor(t,e,n,s,r,a,o,l,c,h=hr){if(h!==hr&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hr&&(n=qi),n===void 0&&h===vr&&(n=xr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hp=new Tn,od=new br(1,1),up=new Bo,fp=new Eh,dp=new Wo,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ml(i,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),an(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),an(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),an(e,n)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(od.compareFunction=rp,r=od):r=hp,e.setTexture2D(t||r,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fp,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dp,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||up,s)}function rv(i){switch(i){case 5126:return O1;case 35664:return V1;case 35665:return H1;case 35666:return G1;case 35674:return W1;case 35675:return q1;case 35676:return X1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function av(i,t){i.uniform1fv(this.addr,t)}function ov(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function lv(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function cv(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function hv(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uv(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fv(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dv(i,t){i.uniform1iv(this.addr,t)}function pv(i,t){i.uniform2iv(this.addr,t)}function mv(i,t){i.uniform3iv(this.addr,t)}function gv(i,t){i.uniform4iv(this.addr,t)}function xv(i,t){i.uniform1uiv(this.addr,t)}function vv(i,t){i.uniform2uiv(this.addr,t)}function yv(i,t){i.uniform3uiv(this.addr,t)}function _v(i,t){i.uniform4uiv(this.addr,t)}function Mv(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hp,r[a])}function bv(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fp,r[a])}function wv(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||dp,r[a])}function Sv(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||up,r[a])}function Tv(i){switch(i){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Sv}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rv(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tv(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function dd(i,t){i.seq.push(t),i.map[t.id]=t}function Av(i,t,e){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dd(e,c===void 0?new Ph(o,i,t):new Ih(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Lh(o),dd(e,f)),e=f}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Av(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ev=37297,Cv=0;function Rv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var md=new ue;function Pv(i){_e._getMatrix(md,_e.workingColorSpace,i);let t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case pl:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rv(i.getShaderSource(t),a)}else return s}function Iv(i,t){let e=Pv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lv(i,t){let e;switch(t){case sm:e="Linear";break;case rm:e="Reinhard";break;case am:e="Cineon";break;case om:e="ACESFilmic";break;case cm:e="AgX";break;case hm:e="Neutral";break;case lm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new z;function Dv(){_e.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ia(i){return i!==""}function xd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(Fv,Bv)}var kv=new Map;function Bv(i,t){let e=ce[t];if(e===void 0){let n=kv.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dh(e)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(Ov,Vv)}function Vv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===mr&&(t="ENVMAP_MODE_REFRACTION"),t}function qv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yd:t="ENVMAP_BLENDING_MULTIPLY";break;case nm:t="ENVMAP_BLENDING_MIX";break;case im:t="ENVMAP_BLENDING_ADD";break}return t}function Xv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hv(e),c=Gv(e),h=Wv(e),f=qv(e),d=Xv(e),u=Uv(e),m=zv(r),v=s.createProgram(),x,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ia).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(x=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Iv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=Dh(a),a=xd(a,e),a=vd(a,e),o=Dh(o),o=xd(o,e),o=vd(o,e),a=yd(a),o=yd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+x+a,M=y+p+o,A=pd(s,s.VERTEX_SHADER,_),E=pd(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(A).trim(),P=s.getShaderInfoLog(E).trim(),N=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{let W=gd(s,A,"vertex"),k=gd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+b+`
`+W+`
`+k)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(I===""||P==="")&&(F=!1);F&&(R.diagnostics={runnable:N,programLog:b,vertexShader:{log:I,prefix:x},fragmentShader:{log:P,prefix:p}})}s.deleteShader(A),s.deleteShader(E),D=new fr(s,v),S=Nv(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Ev)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}var $v=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zh(t),e.set(t,n)),n}},zh=class{constructor(t){this.id=$v++,this.code=t,this.usedTimes=0}};function Zv(i,t,e,n,s,r,a){let o=new Oo,l=new Uh,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,T,R,b,I){let P=b.fog,N=I.geometry,F=S.isMeshStandardMaterial?b.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),k=W&&W.mapping===dl?W.image.height:null,H=m[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=J!==void 0?J.length:0,lt=0;N.morphAttributes.position!==void 0&&(lt=1),N.morphAttributes.normal!==void 0&&(lt=2),N.morphAttributes.color!==void 0&&(lt=3);let ht,V,tt,ut;if(H){let be=Mi[H];ht=be.vertexShader,V=be.fragmentShader}else ht=S.vertexShader,V=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),ut=l.getFragmentShaderID(S);let st=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),ft=I.isInstancedMesh===!0,rt=I.isBatchedMesh===!0,wt=!!S.map,pt=!!S.matcap,Lt=!!W,B=!!S.aoMap,It=!!S.lightMap,Ot=!!S.bumpMap,Jt=!!S.normalMap,Et=!!S.displacementMap,se=!!S.emissiveMap,Mt=!!S.metalnessMap,U=!!S.roughnessMap,w=S.anisotropy>0,Y=S.clearcoat>0,Z=S.dispersion>0,ct=S.iridescence>0,X=S.sheen>0,gt=S.transmission>0,mt=w&&!!S.anisotropyMap,_t=Y&&!!S.clearcoatMap,te=Y&&!!S.clearcoatNormalMap,vt=Y&&!!S.clearcoatRoughnessMap,zt=ct&&!!S.iridescenceMap,Qt=ct&&!!S.iridescenceThicknessMap,ot=X&&!!S.sheenColorMap,yt=X&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,kt=!!S.specularColorMap,de=!!S.specularIntensityMap,O=gt&&!!S.transmissionMap,Rt=gt&&!!S.thicknessMap,j=!!S.gradientMap,at=!!S.alphaMap,Ct=S.alphaTest>0,Dt=!!S.alphaHash,ee=!!S.extensions,ke=Ti;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ke=i.toneMapping);let nn={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:V,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:rt,batchingColor:rt&&I._colorsTexture!==null,instancing:ft,instancingColor:ft&&I.instanceColor!==null,instancingMorph:ft&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:wt,matcap:pt,envMap:Lt,envMapMode:Lt&&W.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:It,bumpMap:Ot,normalMap:Jt,displacementMap:d&&Et,emissiveMap:se,normalMapObjectSpace:Jt&&S.normalMapType===pm,normalMapTangentSpace:Jt&&S.normalMapType===sp,metalnessMap:Mt,roughnessMap:U,anisotropy:w,anisotropyMap:mt,clearcoat:Y,clearcoatMap:_t,clearcoatNormalMap:te,clearcoatRoughnessMap:vt,dispersion:Z,iridescence:ct,iridescenceMap:zt,iridescenceThicknessMap:Qt,sheen:X,sheenColorMap:ot,sheenRoughnessMap:yt,specularMap:Gt,specularColorMap:kt,specularIntensityMap:de,transmission:gt,transmissionMap:O,thicknessMap:Rt,gradientMap:j,opaque:S.transparent===!1&&S.blending===cr&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:Ct,alphaHash:Dt,combine:S.combine,mapUv:wt&&v(S.map.channel),aoMapUv:B&&v(S.aoMap.channel),lightMapUv:It&&v(S.lightMap.channel),bumpMapUv:Ot&&v(S.bumpMap.channel),normalMapUv:Jt&&v(S.normalMap.channel),displacementMapUv:Et&&v(S.displacementMap.channel),emissiveMapUv:se&&v(S.emissiveMap.channel),metalnessMapUv:Mt&&v(S.metalnessMap.channel),roughnessMapUv:U&&v(S.roughnessMap.channel),anisotropyMapUv:mt&&v(S.anisotropyMap.channel),clearcoatMapUv:_t&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:kt&&v(S.specularColorMap.channel),specularIntensityMapUv:de&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:Rt&&v(S.thicknessMap.channel),alphaMapUv:at&&v(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Jt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(wt||at),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:wt&&S.map.isVideoTexture===!0&&_e.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&_e.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)T.push(R),T.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(T,S),_(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function y(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function _(S,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let T=m[S.type],R;if(T){let b=Mi[T];R=Cr.clone(b.uniforms)}else R=S.uniforms;return R}function A(S,T){let R;for(let b=0,I=h.length;b<I;b++){let P=h[b];if(P.cacheKey===T){R=P,++R.usedTimes;break}}return R===void 0&&(R=new Yv(i,T,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:D}}function Jv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,m,v,x){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:x},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=x),t++,p}function o(f,d,u,m,v,x){let p=a(f,d,u,m,v,x);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,m,v,x){let p=a(f,d,u,m,v,x);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Kv),n.length>1&&n.sort(d||Md),s.length>1&&s.sort(d||Md)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new bd,i.set(n,[a])):s>=r.length?(a=new bd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ey=0;function ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iy(i){let t=new jv,e=ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Zt,a=new Zt;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,v=0,x=0,p=0,y=0,_=0,M=0,A=0,E=0,C=0;c.sort(ny);for(let S=0,T=c.length;S<T;S++){let R=c[S],b=R.color,I=R.intensity,P=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=b.r*I,f+=b.g*I,d+=b.b*I;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],I);C++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,k=e.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=N,n.directionalShadowMatrix[u]=R.shadow.matrix,y++}n.directional[u]=F,u++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(b).multiplyScalar(I),F.distance=P,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[v]=F;let W=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,W.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=N,M++}v++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(b).multiplyScalar(I),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=F,x++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let W=R.shadow,k=e.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=R.shadow.matrix,_++}n.point[m]=F,m++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(I),F.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==u||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==x||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==_||D.numSpotShadows!==M||D.numSpotMaps!==A||D.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,D.directionalLength=u,D.pointLength=m,D.spotLength=v,D.rectAreaLength=x,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=_,D.numSpotShadows=M,D.numSpotMaps=A,D.numLightProbes=C,n.version=ey++)}function l(c,h){let f=0,d=0,u=0,m=0,v=0,x=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(_.isSpotLight){let M=n.spot[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(_.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),v++}}}return{setup:o,setupView:l,state:n}}function wd(i){let t=new iy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function sy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wd(i),t.set(s,[o])):r>=a.length?(o=new wd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fs=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nh=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`;function oy(i,t,e){let n=new fa,s=new bt,r=new bt,a=new Se,o=new fs({depthPacking:Ar}),l=new Nh,c={},h=e.maxTextureSize,f={[ls]:yn,[yn]:ls,[Pe]:Pe},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:ry,fragmentShader:ay}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new xe;m.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xd;let p=this.type;this.render=function(E,C,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),b=i.state;b.setBlending(Si),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let I=p!==Bi&&this.type===Bi,P=p===Bi&&this.type!==Bi;for(let N=0,F=E.length;N<F;N++){let W=E[N],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let H=k.getFrameExtents();if(s.multiply(H),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,k.mapSize.y=r.y)),k.map===null||I===!0||P===!0){let it=this.type!==Bi?{minFilter:Wn,magFilter:Wn}:{};k.map!==null&&k.map.dispose(),k.map=new Ke(s.x,s.y,it),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let J=k.getViewportCount();for(let it=0;it<J;it++){let lt=k.getViewport(it);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),b.viewport(a),k.updateMatrices(W,it),n=k.getFrustum(),M(C,D,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Bi&&y(k,D),k.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,T,R)};function y(E,C){let D=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ke(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,D,u,v,null)}function _(E,C,D,S){let T=null,R=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)T=R;else if(T=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let b=T.uuid,I=C.uuid,P=c[b];P===void 0&&(P={},c[b]=P);let N=P[I];N===void 0&&(N=T.clone(),P[I]=N,C.addEventListener("dispose",A)),T=N}if(T.visible=C.visible,T.wireframe=C.wireframe,S===Bi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:f[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let b=i.properties.get(T);b.light=D}return T}function M(E,C,D,S,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Bi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let I=t.update(E),P=E.material;if(Array.isArray(P)){let N=I.groups;for(let F=0,W=N.length;F<W;F++){let k=N[F],H=P[k.materialIndex];if(H&&H.visible){let J=_(E,H,S,T);E.onBeforeShadow(i,E,C,D,I,J,k),i.renderBufferDirect(D,null,I,J,E,k),E.onAfterShadow(i,E,C,D,I,J,k)}}}else if(P.visible){let N=_(E,P,S,T);E.onBeforeShadow(i,E,C,D,I,N,null),i.renderBufferDirect(D,null,I,N,E,null),E.onAfterShadow(i,E,C,D,I,N,null)}}let b=E.children;for(let I=0,P=b.length;I<P;I++)M(b[I],C,D,S,T)}function A(E){E.target.removeEventListener("dispose",A);for(let D in c){let S=c[D],T=E.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var ly={[Hc]:Gc,[Wc]:Yc,[qc]:$c,[dr]:Xc,[Gc]:Hc,[Yc]:Wc,[$c]:qc,[Xc]:dr};function cy(i,t){function e(){let O=!1,Rt=new Se,j=null,at=new Se(0,0,0,0);return{setMask:function(Ct){j!==Ct&&!O&&(i.colorMask(Ct,Ct,Ct,Ct),j=Ct)},setLocked:function(Ct){O=Ct},setClear:function(Ct,Dt,ee,ke,nn){nn===!0&&(Ct*=ke,Dt*=ke,ee*=ke),Rt.set(Ct,Dt,ee,ke),at.equals(Rt)===!1&&(i.clearColor(Ct,Dt,ee,ke),at.copy(Rt))},reset:function(){O=!1,j=null,at.set(-1,0,0,0)}}}function n(){let O=!1,Rt=!1,j=null,at=null,Ct=null;return{setReversed:function(Dt){if(Rt!==Dt){let ee=t.get("EXT_clip_control");Rt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let ke=Ct;Ct=null,this.setClear(ke)}Rt=Dt},getReversed:function(){return Rt},setTest:function(Dt){Dt?st(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Dt){j!==Dt&&!O&&(i.depthMask(Dt),j=Dt)},setFunc:function(Dt){if(Rt&&(Dt=ly[Dt]),at!==Dt){switch(Dt){case Hc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=Dt}},setLocked:function(Dt){O=Dt},setClear:function(Dt){Ct!==Dt&&(Rt&&(Dt=1-Dt),i.clearDepth(Dt),Ct=Dt)},reset:function(){O=!1,j=null,at=null,Ct=null,Rt=!1}}}function s(){let O=!1,Rt=null,j=null,at=null,Ct=null,Dt=null,ee=null,ke=null,nn=null;return{setTest:function(be){O||(be?st(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(be){Rt!==be&&!O&&(i.stencilMask(be),Rt=be)},setFunc:function(be,Rn,Je){(j!==be||at!==Rn||Ct!==Je)&&(i.stencilFunc(be,Rn,Je),j=be,at=Rn,Ct=Je)},setOp:function(be,Rn,Je){(Dt!==be||ee!==Rn||ke!==Je)&&(i.stencilOp(be,Rn,Je),Dt=be,ee=Rn,ke=Je)},setLocked:function(be){O=be},setClear:function(be){nn!==be&&(i.clearStencil(be),nn=be)},reset:function(){O=!1,Rt=null,j=null,at=null,Ct=null,Dt=null,ee=null,ke=null,nn=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,v=!1,x=null,p=null,y=null,_=null,M=null,A=null,E=null,C=new Ft(0,0,0),D=0,S=!1,T=null,R=null,b=null,I=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=W>=2);let H=null,J={},it=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),ht=new Se().fromArray(it),V=new Se().fromArray(lt);function tt(O,Rt,j,at){let Ct=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(O,Dt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<j;ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(Rt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Dt}let ut={};ut[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(dr),Ot(!1),Jt(Af),st(i.CULL_FACE),B(Si);function st(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function dt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ft(O,Rt){return f[O]!==Rt?(i.bindFramebuffer(O,Rt),f[O]=Rt,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function rt(O,Rt){let j=u,at=!1;if(O){j=d.get(Rt),j===void 0&&(j=[],d.set(Rt,j));let Ct=O.textures;if(j.length!==Ct.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ee=Ct.length;Dt<ee;Dt++)j[Dt]=i.COLOR_ATTACHMENT0+Dt;j.length=Ct.length,at=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,at=!0);at&&i.drawBuffers(j)}function wt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let pt={[Ps]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[H0]:i.FUNC_REVERSE_SUBTRACT};pt[G0]=i.MIN,pt[W0]=i.MAX;let Lt={[du]:i.ZERO,[pu]:i.ONE,[q0]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[K0]:i.SRC_ALPHA_SATURATE,[Z0]:i.DST_COLOR,[Y0]:i.DST_ALPHA,[X0]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[J0]:i.ONE_MINUS_DST_COLOR,[$0]:i.ONE_MINUS_DST_ALPHA,[Q0]:i.CONSTANT_COLOR,[j0]:i.ONE_MINUS_CONSTANT_COLOR,[tm]:i.CONSTANT_ALPHA,[em]:i.ONE_MINUS_CONSTANT_ALPHA};function B(O,Rt,j,at,Ct,Dt,ee,ke,nn,be){if(O===Si){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(st(i.BLEND),v=!0),O!==fu){if(O!==x||be!==S){if((p!==Ps||M!==Ps)&&(i.blendEquation(i.FUNC_ADD),p=Ps,M=Ps),be)switch(O){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,A=null,E=null,C.set(0,0,0),D=0,x=O,S=be}return}Ct=Ct||Rt,Dt=Dt||j,ee=ee||at,(Rt!==p||Ct!==M)&&(i.blendEquationSeparate(pt[Rt],pt[Ct]),p=Rt,M=Ct),(j!==y||at!==_||Dt!==A||ee!==E)&&(i.blendFuncSeparate(Lt[j],Lt[at],Lt[Dt],Lt[ee]),y=j,_=at,A=Dt,E=ee),(ke.equals(C)===!1||nn!==D)&&(i.blendColor(ke.r,ke.g,ke.b,nn),C.copy(ke),D=nn),x=O,S=!1}function It(O,Rt){O.side===Pe?dt(i.CULL_FACE):st(i.CULL_FACE);let j=O.side===yn;Rt&&(j=!j),Ot(j),O.blending===cr&&O.transparent===!1?B(Si):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let at=O.stencilWrite;o.setTest(at),at&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),se(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function Jt(O){O!==B0?(st(i.CULL_FACE),O!==R&&(O===Af?i.cullFace(i.BACK):O===O0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=O}function Et(O){O!==b&&(F&&i.lineWidth(O),b=O)}function se(O,Rt,j){O?(st(i.POLYGON_OFFSET_FILL),(I!==Rt||P!==j)&&(i.polygonOffset(Rt,j),I=Rt,P=j)):dt(i.POLYGON_OFFSET_FILL)}function Mt(O){O?st(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function U(O){O===void 0&&(O=i.TEXTURE0+N-1),H!==O&&(i.activeTexture(O),H=O)}function w(O,Rt,j){j===void 0&&(H===null?j=i.TEXTURE0+N-1:j=H);let at=J[j];at===void 0&&(at={type:void 0,texture:void 0},J[j]=at),(at.type!==O||at.texture!==Rt)&&(H!==j&&(i.activeTexture(j),H=j),i.bindTexture(O,Rt||ut[O]),at.type=O,at.texture=Rt)}function Y(){let O=J[H];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(O){ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function yt(O){V.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function Gt(O,Rt){let j=c.get(Rt);j===void 0&&(j=new WeakMap,c.set(Rt,j));let at=j.get(O);at===void 0&&(at=i.getUniformBlockIndex(Rt,O.name),j.set(O,at))}function kt(O,Rt){let at=c.get(Rt).get(O);l.get(Rt)!==at&&(i.uniformBlockBinding(Rt,at,O.__bindingPointIndex),l.set(Rt,at))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,J={},f={},d=new WeakMap,u=[],m=null,v=!1,x=null,p=null,y=null,_=null,M=null,A=null,E=null,C=new Ft(0,0,0),D=0,S=!1,T=null,R=null,b=null,I=null,P=null,ht.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:dt,bindFramebuffer:ft,drawBuffers:rt,useProgram:wt,setBlending:B,setMaterial:It,setFlipSided:Ot,setCullFace:Jt,setLineWidth:Et,setPolygonOffset:se,setScissorTest:Mt,activeTexture:U,bindTexture:w,unbindTexture:Y,compressedTexImage2D:Z,compressedTexImage3D:ct,texImage2D:zt,texImage3D:Qt,updateUBOMapping:Gt,uniformBlockBinding:kt,texStorage2D:te,texStorage3D:vt,texSubImage2D:X,texSubImage3D:gt,compressedTexSubImage2D:mt,compressedTexSubImage3D:_t,scissor:ot,viewport:yt,reset:de}}function Sd(i,t,e,n){let s=hy(n);switch(e){case Qd:return i*t;case tp:return i*t;case ep:return i*t*2;case vu:return i*t/s.components*s.byteLength;case yu:return i*t/s.components*s.byteLength;case np:return i*t*2/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case jd:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Mu:return i*t*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:case eh:return Math.max(i,16)*Math.max(t,8)/4;case Qc:case th:return Math.max(i,8)*Math.max(t,8)/2;case nh:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Do:case yh:case _h:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ip:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hy(i){switch(i){case Wi:case Zd:return{byteLength:1,components:1};case ca:case Jd:case An:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case qi:case mu:case di:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function uy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,w){return u?new OffscreenCanvas(U,w):ua("canvas")}function v(U,w,Y){let Z=1,ct=Mt(U);if((ct.width>Y||ct.height>Y)&&(Z=Y/Math.max(ct.width,ct.height)),Z<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let X=Math.floor(Z*ct.width),gt=Math.floor(Z*ct.height);f===void 0&&(f=m(X,gt));let mt=w?m(X,gt):f;return mt.width=X,mt.height=gt,mt.getContext("2d").drawImage(U,0,0,X,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+X+"x"+gt+")."),mt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,w,Y,Z,ct=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let X=w;if(w===i.RED&&(Y===i.FLOAT&&(X=i.R32F),Y===i.HALF_FLOAT&&(X=i.R16F),Y===i.UNSIGNED_BYTE&&(X=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.R8UI),Y===i.UNSIGNED_SHORT&&(X=i.R16UI),Y===i.UNSIGNED_INT&&(X=i.R32UI),Y===i.BYTE&&(X=i.R8I),Y===i.SHORT&&(X=i.R16I),Y===i.INT&&(X=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(X=i.RG32F),Y===i.HALF_FLOAT&&(X=i.RG16F),Y===i.UNSIGNED_BYTE&&(X=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RG8UI),Y===i.UNSIGNED_SHORT&&(X=i.RG16UI),Y===i.UNSIGNED_INT&&(X=i.RG32UI),Y===i.BYTE&&(X=i.RG8I),Y===i.SHORT&&(X=i.RG16I),Y===i.INT&&(X=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(X=i.RGB16UI),Y===i.UNSIGNED_INT&&(X=i.RGB32UI),Y===i.BYTE&&(X=i.RGB8I),Y===i.SHORT&&(X=i.RGB16I),Y===i.INT&&(X=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),Y===i.UNSIGNED_INT&&(X=i.RGBA32UI),Y===i.BYTE&&(X=i.RGBA8I),Y===i.SHORT&&(X=i.RGBA16I),Y===i.INT&&(X=i.RGBA32I)),w===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),w===i.RGBA){let gt=ct?pl:_e.getTransfer(Z);Y===i.FLOAT&&(X=i.RGBA32F),Y===i.HALF_FLOAT&&(X=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(X=gt===De?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(U,w){let Y;return U?w===null||w===qi||w===xr?Y=i.DEPTH24_STENCIL8:w===di?Y=i.DEPTH32F_STENCIL8:w===ca&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qi||w===xr?Y=i.DEPTH_COMPONENT24:w===di?Y=i.DEPTH_COMPONENT32F:w===ca&&(Y=i.DEPTH_COMPONENT16),Y}function A(U,w){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Wn&&U.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function E(U){let w=U.target;w.removeEventListener("dispose",E),D(w),w.isVideoTexture&&h.delete(w)}function C(U){let w=U.target;w.removeEventListener("dispose",C),T(w)}function D(U){let w=n.get(U);if(w.__webglInit===void 0)return;let Y=U.source,Z=d.get(Y);if(Z){let ct=Z[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(U),Object.keys(Z).length===0&&d.delete(Y)}n.remove(U)}function S(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let Y=U.source,Z=d.get(Y);delete Z[w.__cacheKey],a.memory.textures--}function T(U){let w=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let ct=0;ct<w.__webglFramebuffer[Z].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[Z][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=U.textures;for(let Z=0,ct=Y.length;Z<ct;Z++){let X=n.get(Y[Z]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(Y[Z])}n.remove(U)}let R=0;function b(){R=0}function I(){let U=R;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function P(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function N(U,w){let Y=n.get(U);if(U.isVideoTexture&&Et(U),U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){let Z=U.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,U,w);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function F(U,w){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){V(Y,U,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function W(U,w){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){V(Y,U,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function k(U,w){let Y=n.get(U);if(U.version>0&&Y.__version!==U.version){tt(Y,U,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let H={[gr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Kc]:i.MIRRORED_REPEAT},J={[Wn]:i.NEAREST,[fm]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},it={[mm]:i.NEVER,[Mm]:i.ALWAYS,[gm]:i.LESS,[rp]:i.LEQUAL,[xm]:i.EQUAL,[_m]:i.GEQUAL,[vm]:i.GREATER,[ym]:i.NOTEQUAL};function lt(U,w){if(w.type===di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ti||w.magFilter===sc||w.magFilter===ja||w.magFilter===wi||w.minFilter===ti||w.minFilter===sc||w.minFilter===ja||w.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,H[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Wn||w.minFilter!==ja&&w.minFilter!==wi||w.type===di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(U,w){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",E));let Z=w.source,ct=d.get(Z);ct===void 0&&(ct={},d.set(Z,ct));let X=P(w);if(X!==U.__cacheKey){ct[X]===void 0&&(ct[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[X].usedTimes++;let gt=ct[U.__cacheKey];gt!==void 0&&(ct[U.__cacheKey].usedTimes--,gt.usedTimes===0&&S(w)),U.__cacheKey=X,U.__webglTexture=ct[X].texture}return Y}function V(U,w,Y){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);let ct=ht(U,w),X=w.source;e.bindTexture(Z,U.__webglTexture,i.TEXTURE0+Y);let gt=n.get(X);if(X.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let mt=_e.getPrimaries(_e.workingColorSpace),_t=w.colorSpace===bi?null:_e.getPrimaries(w.colorSpace),te=w.colorSpace===bi||mt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let vt=v(w.image,!1,s.maxTextureSize);vt=se(w,vt);let zt=r.convert(w.format,w.colorSpace),Qt=r.convert(w.type),ot=_(w.internalFormat,zt,Qt,w.colorSpace,w.isVideoTexture);lt(Z,w);let yt,Gt=w.mipmaps,kt=w.isVideoTexture!==!0,de=gt.__version===void 0||ct===!0,O=X.dataReady,Rt=A(w,vt);if(w.isDepthTexture)ot=M(w.format===vr,w.type),de&&(kt?e.texStorage2D(i.TEXTURE_2D,1,ot,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,ot,vt.width,vt.height,0,zt,Qt,null));else if(w.isDataTexture)if(Gt.length>0){kt&&de&&e.texStorage2D(i.TEXTURE_2D,Rt,ot,Gt[0].width,Gt[0].height);for(let j=0,at=Gt.length;j<at;j++)yt=Gt[j],kt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,zt,Qt,yt.data):e.texImage2D(i.TEXTURE_2D,j,ot,yt.width,yt.height,0,zt,Qt,yt.data);w.generateMipmaps=!1}else kt?(de&&e.texStorage2D(i.TEXTURE_2D,Rt,ot,vt.width,vt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,zt,Qt,vt.data)):e.texImage2D(i.TEXTURE_2D,0,ot,vt.width,vt.height,0,zt,Qt,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){kt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,ot,Gt[0].width,Gt[0].height,vt.depth);for(let j=0,at=Gt.length;j<at;j++)if(yt=Gt[j],w.format!==Ln)if(zt!==null)if(kt){if(O)if(w.layerUpdates.size>0){let Ct=Sd(yt.width,yt.height,w.format,w.type);for(let Dt of w.layerUpdates){let ee=yt.data.subarray(Dt*Ct/yt.data.BYTES_PER_ELEMENT,(Dt+1)*Ct/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Dt,yt.width,yt.height,1,zt,ee)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,vt.depth,zt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ot,yt.width,yt.height,vt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,vt.depth,zt,Qt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,ot,yt.width,yt.height,vt.depth,0,zt,Qt,yt.data)}else{kt&&de&&e.texStorage2D(i.TEXTURE_2D,Rt,ot,Gt[0].width,Gt[0].height);for(let j=0,at=Gt.length;j<at;j++)yt=Gt[j],w.format!==Ln?zt!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,zt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,ot,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,zt,Qt,yt.data):e.texImage2D(i.TEXTURE_2D,j,ot,yt.width,yt.height,0,zt,Qt,yt.data)}else if(w.isDataArrayTexture)if(kt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,ot,vt.width,vt.height,vt.depth),O)if(w.layerUpdates.size>0){let j=Sd(vt.width,vt.height,w.format,w.type);for(let at of w.layerUpdates){let Ct=vt.data.subarray(at*j/vt.data.BYTES_PER_ELEMENT,(at+1)*j/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,vt.width,vt.height,1,zt,Qt,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,zt,Qt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,vt.width,vt.height,vt.depth,0,zt,Qt,vt.data);else if(w.isData3DTexture)kt?(de&&e.texStorage3D(i.TEXTURE_3D,Rt,ot,vt.width,vt.height,vt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,zt,Qt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,ot,vt.width,vt.height,vt.depth,0,zt,Qt,vt.data);else if(w.isFramebufferTexture){if(de)if(kt)e.texStorage2D(i.TEXTURE_2D,Rt,ot,vt.width,vt.height);else{let j=vt.width,at=vt.height;for(let Ct=0;Ct<Rt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,ot,j,at,0,zt,Qt,null),j>>=1,at>>=1}}else if(Gt.length>0){if(kt&&de){let j=Mt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,ot,j.width,j.height)}for(let j=0,at=Gt.length;j<at;j++)yt=Gt[j],kt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,zt,Qt,yt):e.texImage2D(i.TEXTURE_2D,j,ot,zt,Qt,yt);w.generateMipmaps=!1}else if(kt){if(de){let j=Mt(vt);e.texStorage2D(i.TEXTURE_2D,Rt,ot,j.width,j.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Qt,vt)}else e.texImage2D(i.TEXTURE_2D,0,ot,zt,Qt,vt);x(w)&&p(Z),gt.__version=X.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function tt(U,w,Y){if(w.image.length!==6)return;let Z=ht(U,w),ct=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Y);let X=n.get(ct);if(ct.version!==X.__version||Z===!0){e.activeTexture(i.TEXTURE0+Y);let gt=_e.getPrimaries(_e.workingColorSpace),mt=w.colorSpace===bi?null:_e.getPrimaries(w.colorSpace),_t=w.colorSpace===bi||gt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let te=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,zt=[];for(let at=0;at<6;at++)!te&&!vt?zt[at]=v(w.image[at],!0,s.maxCubemapSize):zt[at]=vt?w.image[at].image:w.image[at],zt[at]=se(w,zt[at]);let Qt=zt[0],ot=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),Gt=_(w.internalFormat,ot,yt,w.colorSpace),kt=w.isVideoTexture!==!0,de=X.__version===void 0||Z===!0,O=ct.dataReady,Rt=A(w,Qt);lt(i.TEXTURE_CUBE_MAP,w);let j;if(te){kt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Gt,Qt.width,Qt.height);for(let at=0;at<6;at++){j=zt[at].mipmaps;for(let Ct=0;Ct<j.length;Ct++){let Dt=j[Ct];w.format!==Ln?ot!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,0,0,Dt.width,Dt.height,ot,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,Gt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,0,0,Dt.width,Dt.height,ot,yt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct,Gt,Dt.width,Dt.height,0,ot,yt,Dt.data)}}}else{if(j=w.mipmaps,kt&&de){j.length>0&&Rt++;let at=Mt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Gt,at.width,at.height)}for(let at=0;at<6;at++)if(vt){kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,zt[at].width,zt[at].height,ot,yt,zt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Gt,zt[at].width,zt[at].height,0,ot,yt,zt[at].data);for(let Ct=0;Ct<j.length;Ct++){let ee=j[Ct].image[at].image;kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,0,0,ee.width,ee.height,ot,yt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,Gt,ee.width,ee.height,0,ot,yt,ee.data)}}else{kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ot,yt,zt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Gt,ot,yt,zt[at]);for(let Ct=0;Ct<j.length;Ct++){let Dt=j[Ct];kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,0,0,ot,yt,Dt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ct+1,Gt,ot,yt,Dt.image[at])}}}x(w)&&p(i.TEXTURE_CUBE_MAP),X.__version=ct.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function ut(U,w,Y,Z,ct,X){let gt=r.convert(Y.format,Y.colorSpace),mt=r.convert(Y.type),_t=_(Y.internalFormat,gt,mt,Y.colorSpace),te=n.get(w),vt=n.get(Y);if(vt.__renderTarget=w,!te.__hasExternalTextures){let zt=Math.max(1,w.width>>X),Qt=Math.max(1,w.height>>X);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,X,_t,zt,Qt,w.depth,0,gt,mt,null):e.texImage2D(ct,X,_t,zt,Qt,0,gt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ct,vt.__webglTexture,0,Ot(w)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ct,vt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(U,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let Z=w.depthTexture,ct=Z&&Z.isDepthTexture?Z.type:null,X=M(w.stencilBuffer,ct),gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Ot(w);Jt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,X,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,X,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,X,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,U)}else{let Z=w.textures;for(let ct=0;ct<Z.length;ct++){let X=Z[ct],gt=r.convert(X.format,X.colorSpace),mt=r.convert(X.type),_t=_(X.internalFormat,gt,mt,X.colorSpace),te=Ot(w);Y&&Jt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,_t,w.width,w.height):Jt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,_t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_t,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(U,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let ct=Z.__webglTexture,X=Ot(w);if(w.depthTexture.format===hr)Jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(w.depthTexture.format===vr)Jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ft(U){let w=n.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let Z=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",ct)};Z.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=Z}if(U.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");dt(w.__webglFramebuffer,U)}else if(Y){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),st(w.__webglDepthbuffer[Z],U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,U,!1);else{let Z=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(U,w,Y){let Z=n.get(U);w!==void 0&&ut(Z.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ft(U)}function wt(U){let w=U.texture,Y=n.get(U),Z=n.get(w);U.addEventListener("dispose",C);let ct=U.textures,X=U.isWebGLCubeRenderTarget===!0,gt=ct.length>1;if(gt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,a.memory.textures++),X){Y.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[mt]=[];for(let _t=0;_t<w.mipmaps.length;_t++)Y.__webglFramebuffer[mt][_t]=i.createFramebuffer()}else Y.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)Y.__webglFramebuffer[mt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(gt)for(let mt=0,_t=ct.length;mt<_t;mt++){let te=n.get(ct[mt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Jt(U)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let mt=0;mt<ct.length;mt++){let _t=ct[mt];Y.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[mt]);let te=r.convert(_t.format,_t.colorSpace),vt=r.convert(_t.type),zt=_(_t.internalFormat,te,vt,_t.colorSpace,U.isXRRenderTarget===!0),Qt=Ot(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,zt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),st(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),lt(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ut(Y.__webglFramebuffer[mt][_t],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,_t);else ut(Y.__webglFramebuffer[mt],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);x(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let mt=0,_t=ct.length;mt<_t;mt++){let te=ct[mt],vt=n.get(te);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),lt(i.TEXTURE_2D,te),ut(Y.__webglFramebuffer,U,te,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),x(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(mt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),lt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)ut(Y.__webglFramebuffer[_t],U,w,i.COLOR_ATTACHMENT0,mt,_t);else ut(Y.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,mt,0);x(w)&&p(mt),e.unbindTexture()}U.depthBuffer&&ft(U)}function pt(U){let w=U.textures;for(let Y=0,Z=w.length;Y<Z;Y++){let ct=w[Y];if(x(ct)){let X=y(U),gt=n.get(ct).__webglTexture;e.bindTexture(X,gt),p(X),e.unbindTexture()}}}let Lt=[],B=[];function It(U){if(U.samples>0){if(Jt(U)===!1){let w=U.textures,Y=U.width,Z=U.height,ct=i.COLOR_BUFFER_BIT,X=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(U),mt=w.length>1;if(mt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[_t]);let te=n.get(w[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,Y,Z,0,0,Y,Z,ct,i.NEAREST),l===!0&&(Lt.length=0,B.length=0,Lt.push(i.COLOR_ATTACHMENT0+_t),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Lt.push(X),B.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,gt.__webglColorRenderbuffer[_t]);let te=n.get(w[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ot(U){return Math.min(s.maxSamples,U.samples)}function Jt(U){let w=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Et(U){let w=a.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function se(U,w){let Y=U.colorSpace,Z=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==ps&&Y!==bi&&(_e.getTransfer(Y)===De?(Z!==Ln||ct!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Mt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=b,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=rt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Jt}function fy(i,t){function e(n,s=bi){let r,a=_e.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.BYTE;if(n===Jd)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Qd)return i.ALPHA;if(n===jd)return i.RGB;if(n===Ln)return i.RGBA;if(n===tp)return i.LUMINANCE;if(n===ep)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===vu)return i.RED;if(n===yu)return i.RED_INTEGER;if(n===np)return i.RG;if(n===_u)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Io||n===Lo)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===jc||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ch)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===yh||n===_h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ip||n===Mh||n===bh||n===wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fh=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},gn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dy={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends cs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,v=new kh,x=e.getContextAttributes(),p=null,y=null,_=[],M=[],A=new bt,E=null,C=new mn;C.viewport=new Se;let D=new mn;D.viewport=new Se;let S=[C,D],T=new Fh,R=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let tt=_[V];return tt===void 0&&(tt=new sa,_[V]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(V){let tt=_[V];return tt===void 0&&(tt=new sa,_[V]=tt),tt.getGripSpace()},this.getHand=function(V){let tt=_[V];return tt===void 0&&(tt=new sa,_[V]=tt),tt.getHandSpace()};function I(V){let tt=M.indexOf(V.inputSource);if(tt===-1)return;let ut=_[tt];ut!==void 0&&(ut.update(V.inputSource,V.frame,c||a),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function P(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",N);for(let V=0;V<_.length;V++){let tt=M[V];tt!==null&&(M[V]=null,_[V].disconnect(tt))}R=null,b=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,y=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",P),s.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ke(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let tt=null,ut=null,st=null;x.depth&&(st=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?vr:hr,ut=x.stencil?xr:qi);let dt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ke(d.textureWidth,d.textureHeight,{format:Ln,type:Wi,depthTexture:new br(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(V){for(let tt=0;tt<V.removed.length;tt++){let ut=V.removed[tt],st=M.indexOf(ut);st>=0&&(M[st]=null,_[st].disconnect(ut))}for(let tt=0;tt<V.added.length;tt++){let ut=V.added[tt],st=M.indexOf(ut);if(st===-1){for(let ft=0;ft<_.length;ft++)if(ft>=M.length){M.push(ut),st=ft;break}else if(M[ft]===null){M[ft]=ut,st=ft;break}if(st===-1)break}let dt=_[st];dt&&dt.connect(ut)}}let F=new z,W=new z;function k(V,tt,ut){F.setFromMatrixPosition(tt.matrixWorld),W.setFromMatrixPosition(ut.matrixWorld);let st=F.distanceTo(W),dt=tt.projectionMatrix.elements,ft=ut.projectionMatrix.elements,rt=dt[14]/(dt[10]-1),wt=dt[14]/(dt[10]+1),pt=(dt[9]+1)/dt[5],Lt=(dt[9]-1)/dt[5],B=(dt[8]-1)/dt[0],It=(ft[8]+1)/ft[0],Ot=rt*B,Jt=rt*It,Et=st/(-B+It),se=Et*-B;if(tt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(se),V.translateZ(Et),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),dt[10]===-1)V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Mt=rt+Et,U=wt+Et,w=Ot-se,Y=Jt+(st-se),Z=pt*wt/U*Mt,ct=Lt*wt/U*Mt;V.projectionMatrix.makePerspective(w,Y,Z,ct,Mt,U),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function H(V,tt){tt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(tt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let tt=V.near,ut=V.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),T.near=D.near=C.near=tt,T.far=D.far=C.far=ut,(R!==T.near||b!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,b=T.far),C.layers.mask=V.layers.mask|2,D.layers.mask=V.layers.mask|4,T.layers.mask=C.layers.mask|D.layers.mask;let st=V.parent,dt=T.cameras;H(T,st);for(let ft=0;ft<dt.length;ft++)H(dt[ft],st);dt.length===2?k(T,C,D):T.projectionMatrix.copy(C.projectionMatrix),J(V,T,st)};function J(V,tt,ut){ut===null?V.matrix.copy(tt.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(tt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Fo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)};let it=null;function lt(V,tt){if(h=tt.getViewerPose(c||a),m=tt,h!==null){let ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let st=!1;ut.length!==T.cameras.length&&(T.cameras.length=0,st=!0);for(let ft=0;ft<ut.length;ft++){let rt=ut[ft],wt=null;if(u!==null)wt=u.getViewport(rt);else{let Lt=f.getViewSubImage(d,rt);wt=Lt.viewport,ft===0&&(t.setRenderTargetTextures(y,Lt.colorTexture,d.ignoreDepthValues?void 0:Lt.depthStencilTexture),t.setRenderTarget(y))}let pt=S[ft];pt===void 0&&(pt=new mn,pt.layers.enable(ft),pt.viewport=new Se,S[ft]=pt),pt.matrix.fromArray(rt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(rt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(wt.x,wt.y,wt.width,wt.height),ft===0&&(T.matrix.copy(pt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),st===!0&&T.cameras.push(pt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){let ft=f.getDepthInformation(ut[0]);ft&&ft.isValid&&ft.texture&&v.init(t,ft,s.renderState)}}for(let ut=0;ut<_.length;ut++){let st=M[ut],dt=_[ut];st!==null&&dt!==void 0&&dt.update(st,tt,c||a)}it&&it(V,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let ht=new cp;ht.setAnimationLoop(lt),this.setAnimationLoop=function(V){it=V},this.dispose=function(){}}},Cs=new _n,gy=new Zt;function xy(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,lp(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&u(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,y,_):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===yn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===yn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,M=y.envMapRotation;_&&(x.envMap.value=_,Cs.copy(M),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),x.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(Cs)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=_*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function c(y,_){let M=s[y.id];M===void 0&&(m(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",x));let A=_.program;n.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let _=f();y.__bindingPointIndex=_;let M=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,C=M.length;E<C;E++){let D=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,T=D.length;S<T;S++){let R=D[S];if(u(R,E,S,A)===!0){let b=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],P=0;for(let N=0;N<I.length;N++){let F=I[N],W=v(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,b+P,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,b,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,_,M,A){let E=y.value,C=_+"_"+M;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:A[C]=E.clone(),!0;{let D=A[C];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return A[C]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(y){let _=y.uniforms,M=0,A=16;for(let C=0,D=_.length;C<D;C++){let S=Array.isArray(_[C])?_[C]:[_[C]];for(let T=0,R=S.length;T<R;T++){let b=S[T],I=Array.isArray(b.value)?b.value:[b.value];for(let P=0,N=I.length;P<N;P++){let F=I[P],W=v(F),k=M%A,H=k%W.boundary,J=k+H;M+=H,J!==0&&A-J<W.storage&&(M+=A-J),b.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=M,M+=W.storage}}}let E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var qo=class{constructor(t={}){let{canvas:e=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=Ti,this.toneMappingExposure=1;let M=this,A=!1,E=0,C=0,D=null,S=-1,T=null,R=new Se,b=new Se,I=null,P=new Ft(0),N=0,F=e.width,W=e.height,k=1,H=null,J=null,it=new Se(0,0,F,W),lt=new Se(0,0,F,W),ht=!1,V=new fa,tt=!1,ut=!1,st=new Zt,dt=new Zt,ft=new z,rt=new Se,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Lt(){return D===null?k:1}let B=n;function It(L,G){return e.getContext(L,G)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),B===null){let G="webgl2";if(B=It(G,L),B===null)throw It(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ot,Jt,Et,se,Mt,U,w,Y,Z,ct,X,gt,mt,_t,te,vt,zt,Qt,ot,yt,Gt,kt,de,O;function Rt(){Ot=new U1(B),Ot.init(),kt=new fy(B,Ot),Jt=new C1(B,Ot,t,kt),Et=new cy(B,Ot),Jt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),se=new F1(B),Mt=new Jv,U=new uy(B,Ot,Et,Mt,Jt,kt,se),w=new P1(M),Y=new D1(M),Z=new Wm(B),de=new A1(B,Z),ct=new z1(B,Z,se,de),X=new B1(B,ct,Z,se),ot=new k1(B,Jt,U),vt=new R1(Mt),gt=new Zv(M,w,Y,Ot,Jt,de,vt),mt=new xy(M,Mt),_t=new Qv,te=new sy(Ot),Qt=new T1(M,w,Y,Et,X,u,l),zt=new oy(M,X,Jt),O=new vy(B,se,Jt,Et),yt=new E1(B,Ot,se),Gt=new N1(B,Ot,se),se.programs=gt.programs,M.capabilities=Jt,M.extensions=Ot,M.properties=Mt,M.renderLists=_t,M.shadowMap=zt,M.state=Et,M.info=se}Rt();let j=new Bh(M,B);this.xr=j,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let L=Ot.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ot.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(F,W,!1))},this.getSize=function(L){return L.set(F,W)},this.setSize=function(L,G,K=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,W=G,e.width=Math.floor(L*k),e.height=Math.floor(G*k),K===!0&&(e.style.width=L+"px",e.style.height=G+"px"),this.setViewport(0,0,L,G)},this.getDrawingBufferSize=function(L){return L.set(F*k,W*k).floor()},this.setDrawingBufferSize=function(L,G,K){F=L,W=G,k=K,e.width=Math.floor(L*K),e.height=Math.floor(G*K),this.setViewport(0,0,L,G)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(it)},this.setViewport=function(L,G,K,Q){L.isVector4?it.set(L.x,L.y,L.z,L.w):it.set(L,G,K,Q),Et.viewport(R.copy(it).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(lt)},this.setScissor=function(L,G,K,Q){L.isVector4?lt.set(L.x,L.y,L.z,L.w):lt.set(L,G,K,Q),Et.scissor(b.copy(lt).multiplyScalar(k).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(L){Et.setScissorTest(ht=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){J=L},this.getClearColor=function(L){return L.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(L=!0,G=!0,K=!0){let Q=0;if(L){let q=!1;if(D!==null){let St=D.texture.format;q=St===Mu||St===_u||St===yu}if(q){let St=D.texture.type,Nt=St===Wi||St===qi||St===ca||St===xr||St===gu||St===xu,Xt=Qt.getClearColor(),Yt=Qt.getClearAlpha(),oe=Xt.r,he=Xt.g,$t=Xt.b;Nt?(m[0]=oe,m[1]=he,m[2]=$t,m[3]=Yt,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=oe,v[1]=he,v[2]=$t,v[3]=Yt,B.clearBufferiv(B.COLOR,0,v))}else Q|=B.COLOR_BUFFER_BIT}G&&(Q|=B.DEPTH_BUFFER_BIT),K&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),_t.dispose(),te.dispose(),Mt.dispose(),w.dispose(),Y.dispose(),X.dispose(),de.dispose(),O.dispose(),gt.dispose(),j.dispose(),j.removeEventListener("sessionstart",vi),j.removeEventListener("sessionend",bs),yi.stop()};function at(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=se.autoReset,G=zt.enabled,K=zt.autoUpdate,Q=zt.needsUpdate,q=zt.type;Rt(),se.autoReset=L,zt.enabled=G,zt.autoUpdate=K,zt.needsUpdate=Q,zt.type=q}function Dt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ee(L){let G=L.target;G.removeEventListener("dispose",ee),ke(G)}function ke(L){nn(L),Mt.remove(L)}function nn(L){let G=Mt.get(L).programs;G!==void 0&&(G.forEach(function(K){gt.releaseProgram(K)}),L.isShaderMaterial&&gt.releaseShaderCache(L))}this.renderBufferDirect=function(L,G,K,Q,q,St){G===null&&(G=wt);let Nt=q.isMesh&&q.matrixWorld.determinant()<0,Xt=N0(L,G,K,Q,q);Et.setMaterial(Q,Nt);let Yt=K.index,oe=1;if(Q.wireframe===!0){if(Yt=ct.getWireframeAttribute(K),Yt===void 0)return;oe=2}let he=K.drawRange,$t=K.attributes.position,we=he.start*oe,Be=(he.start+he.count)*oe;St!==null&&(we=Math.max(we,St.start*oe),Be=Math.min(Be,(St.start+St.count)*oe)),Yt!==null?(we=Math.max(we,0),Be=Math.min(Be,Yt.count)):$t!=null&&(we=Math.max(we,0),Be=Math.min(Be,$t.count));let Ve=Be-we;if(Ve<0||Ve===1/0)return;de.setup(q,Q,Xt,K,Yt);let Pn,Ee=yt;if(Yt!==null&&(Pn=Z.get(Yt),Ee=Gt,Ee.setIndex(Pn)),q.isMesh)Q.wireframe===!0?(Et.setLineWidth(Q.wireframeLinewidth*Lt()),Ee.setMode(B.LINES)):Ee.setMode(B.TRIANGLES);else if(q.isLine){let jt=Q.linewidth;jt===void 0&&(jt=1),Et.setLineWidth(jt*Lt()),q.isLineSegments?Ee.setMode(B.LINES):q.isLineLoop?Ee.setMode(B.LINE_LOOP):Ee.setMode(B.LINE_STRIP)}else q.isPoints?Ee.setMode(B.POINTS):q.isSprite&&Ee.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ee.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let jt=q._multiDrawStarts,Di=q._multiDrawCounts,Ce=q._multiDrawCount,ci=Yt?Z.get(Yt).bytesPerElement:1,Xs=Mt.get(Q).currentProgram.getUniforms();for(let Vn=0;Vn<Ce;Vn++)Xs.setValue(B,"_gl_DrawID",Vn),Ee.render(jt[Vn]/ci,Di[Vn])}else if(q.isInstancedMesh)Ee.renderInstances(we,Ve,q.count);else if(K.isInstancedBufferGeometry){let jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Di=Math.min(K.instanceCount,jt);Ee.renderInstances(we,Ve,Di)}else Ee.render(we,Ve)};function be(L,G,K){L.transparent===!0&&L.side===Pe&&L.forceSinglePass===!1?(L.side=yn,L.needsUpdate=!0,Qa(L,G,K),L.side=ls,L.needsUpdate=!0,Qa(L,G,K),L.side=Pe):Qa(L,G,K)}this.compile=function(L,G,K=null){K===null&&(K=L),p=te.get(K),p.init(G),_.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),L!==K&&L.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let Q=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){let Xt=St[Nt];be(Xt,K,q),Q.add(Xt)}else be(St,K,q),Q.add(St)}),_.pop(),p=null,Q},this.compileAsync=function(L,G,K=null){let Q=this.compile(L,G,K);return new Promise(q=>{function St(){if(Q.forEach(function(Nt){Mt.get(Nt).currentProgram.isReady()&&Q.delete(Nt)}),Q.size===0){q(L);return}setTimeout(St,10)}Ot.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Rn=null;function Je(L){Rn&&Rn(L)}function vi(){yi.stop()}function bs(){yi.start()}let yi=new cp;yi.setAnimationLoop(Je),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(L){Rn=L,j.setAnimationLoop(L),L===null?yi.stop():yi.start()},j.addEventListener("sessionstart",vi),j.addEventListener("sessionend",bs),this.render=function(L,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(G),G=j.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,G,D),p=te.get(L,_.length),p.init(G),_.push(p),dt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V.setFromProjectionMatrix(dt),ut=this.localClippingEnabled,tt=vt.init(this.clippingPlanes,ut),x=_t.get(L,y.length),x.init(),y.push(x),j.enabled===!0&&j.isPresenting===!0){let St=M.xr.getDepthSensingMesh();St!==null&&ic(St,G,-1/0,M.sortObjects)}ic(L,G,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(H,J),pt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,pt&&Qt.addToRenderList(x,L),this.info.render.frame++,tt===!0&&vt.beginShadows();let K=p.state.shadowsArray;zt.render(K,L,G),tt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=x.opaque,q=x.transmissive;if(p.setupLights(),G.isArrayCamera){let St=G.cameras;if(q.length>0)for(let Nt=0,Xt=St.length;Nt<Xt;Nt++){let Yt=St[Nt];Mf(Q,q,L,Yt)}pt&&Qt.render(L);for(let Nt=0,Xt=St.length;Nt<Xt;Nt++){let Yt=St[Nt];_f(x,L,Yt,Yt.viewport)}}else q.length>0&&Mf(Q,q,L,G),pt&&Qt.render(L),_f(x,L,G);D!==null&&(U.updateMultisampleRenderTarget(D),U.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(M,L,G),de.resetDefaultState(),S=-1,T=null,_.pop(),_.length>0?(p=_[_.length-1],tt===!0&&vt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function ic(L,G,K,Q){if(L.visible===!1)return;if(L.layers.test(G.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(G);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||V.intersectsSprite(L)){Q&&rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(dt);let Nt=X.update(L),Xt=L.material;Xt.visible&&x.push(L,Nt,Xt,K,rt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||V.intersectsObject(L))){let Nt=X.update(L),Xt=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),rt.copy(L.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),rt.copy(Nt.boundingSphere.center)),rt.applyMatrix4(L.matrixWorld).applyMatrix4(dt)),Array.isArray(Xt)){let Yt=Nt.groups;for(let oe=0,he=Yt.length;oe<he;oe++){let $t=Yt[oe],we=Xt[$t.materialIndex];we&&we.visible&&x.push(L,Nt,we,K,rt.z,$t)}}else Xt.visible&&x.push(L,Nt,Xt,K,rt.z,null)}}let St=L.children;for(let Nt=0,Xt=St.length;Nt<Xt;Nt++)ic(St[Nt],G,K,Q)}function _f(L,G,K,Q){let q=L.opaque,St=L.transmissive,Nt=L.transparent;p.setupLightsView(K),tt===!0&&vt.setGlobalState(M.clippingPlanes,K),Q&&Et.viewport(R.copy(Q)),q.length>0&&Ka(q,G,K),St.length>0&&Ka(St,G,K),Nt.length>0&&Ka(Nt,G,K),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Mf(L,G,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Ke(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?An:Wi,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let St=p.state.transmissionRenderTarget[Q.id],Nt=Q.viewport||R;St.setSize(Nt.z,Nt.w);let Xt=M.getRenderTarget();M.setRenderTarget(St),M.getClearColor(P),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),pt&&Qt.render(K);let Yt=M.toneMapping;M.toneMapping=Ti;let oe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),tt===!0&&vt.setGlobalState(M.clippingPlanes,Q),Ka(L,K,Q),U.updateMultisampleRenderTarget(St),U.updateRenderTargetMipmap(St),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let $t=0,we=G.length;$t<we;$t++){let Be=G[$t],Ve=Be.object,Pn=Be.geometry,Ee=Be.material,jt=Be.group;if(Ee.side===Pe&&Ve.layers.test(Q.layers)){let Di=Ee.side;Ee.side=yn,Ee.needsUpdate=!0,bf(Ve,K,Q,Pn,Ee,jt),Ee.side=Di,Ee.needsUpdate=!0,he=!0}}he===!0&&(U.updateMultisampleRenderTarget(St),U.updateRenderTargetMipmap(St))}M.setRenderTarget(Xt),M.setClearColor(P,N),oe!==void 0&&(Q.viewport=oe),M.toneMapping=Yt}function Ka(L,G,K){let Q=G.isScene===!0?G.overrideMaterial:null;for(let q=0,St=L.length;q<St;q++){let Nt=L[q],Xt=Nt.object,Yt=Nt.geometry,oe=Q===null?Nt.material:Q,he=Nt.group;Xt.layers.test(K.layers)&&bf(Xt,G,K,Yt,oe,he)}}function bf(L,G,K,Q,q,St){L.onBeforeRender(M,G,K,Q,q,St),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(M,G,K,Q,L,St),q.transparent===!0&&q.side===Pe&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,M.renderBufferDirect(K,G,Q,q,L,St),q.side=ls,q.needsUpdate=!0,M.renderBufferDirect(K,G,Q,q,L,St),q.side=Pe):M.renderBufferDirect(K,G,Q,q,L,St),L.onAfterRender(M,G,K,Q,q,St)}function Qa(L,G,K){G.isScene!==!0&&(G=wt);let Q=Mt.get(L),q=p.state.lights,St=p.state.shadowsArray,Nt=q.state.version,Xt=gt.getParameters(L,q.state,St,G,K),Yt=gt.getProgramCacheKey(Xt),oe=Q.programs;Q.environment=L.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(L.isMeshStandardMaterial?Y:w).get(L.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&L.envMap===null?G.environmentRotation:L.envMapRotation,oe===void 0&&(L.addEventListener("dispose",ee),oe=new Map,Q.programs=oe);let he=oe.get(Yt);if(he!==void 0){if(Q.currentProgram===he&&Q.lightsStateVersion===Nt)return Sf(L,Xt),he}else Xt.uniforms=gt.getUniforms(L),L.onBeforeCompile(Xt,M),he=gt.acquireProgram(Xt,Yt),oe.set(Yt,he),Q.uniforms=Xt.uniforms;let $t=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&($t.clippingPlanes=vt.uniform),Sf(L,Xt),Q.needsLights=k0(L),Q.lightsStateVersion=Nt,Q.needsLights&&($t.ambientLightColor.value=q.state.ambient,$t.lightProbe.value=q.state.probe,$t.directionalLights.value=q.state.directional,$t.directionalLightShadows.value=q.state.directionalShadow,$t.spotLights.value=q.state.spot,$t.spotLightShadows.value=q.state.spotShadow,$t.rectAreaLights.value=q.state.rectArea,$t.ltc_1.value=q.state.rectAreaLTC1,$t.ltc_2.value=q.state.rectAreaLTC2,$t.pointLights.value=q.state.point,$t.pointLightShadows.value=q.state.pointShadow,$t.hemisphereLights.value=q.state.hemi,$t.directionalShadowMap.value=q.state.directionalShadowMap,$t.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$t.spotShadowMap.value=q.state.spotShadowMap,$t.spotLightMatrix.value=q.state.spotLightMatrix,$t.spotLightMap.value=q.state.spotLightMap,$t.pointShadowMap.value=q.state.pointShadowMap,$t.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=he,Q.uniformsList=null,he}function wf(L){if(L.uniformsList===null){let G=L.currentProgram.getUniforms();L.uniformsList=fr.seqWithValue(G.seq,L.uniforms)}return L.uniformsList}function Sf(L,G){let K=Mt.get(L);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function N0(L,G,K,Q,q){G.isScene!==!0&&(G=wt),U.resetTextureUnits();let St=G.fog,Nt=Q.isMeshStandardMaterial?G.environment:null,Xt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ps,Yt=(Q.isMeshStandardMaterial?Y:w).get(Q.envMap||Nt),oe=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,he=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$t=!!K.morphAttributes.position,we=!!K.morphAttributes.normal,Be=!!K.morphAttributes.color,Ve=Ti;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ve=M.toneMapping);let Pn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ee=Pn!==void 0?Pn.length:0,jt=Mt.get(Q),Di=p.state.lights;if(tt===!0&&(ut===!0||L!==T)){let Qn=L===T&&Q.id===S;vt.setState(Q,L,Qn)}let Ce=!1;Q.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Di.state.version||jt.outputColorSpace!==Xt||q.isBatchedMesh&&jt.batching===!1||!q.isBatchedMesh&&jt.batching===!0||q.isBatchedMesh&&jt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&jt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&jt.instancing===!1||!q.isInstancedMesh&&jt.instancing===!0||q.isSkinnedMesh&&jt.skinning===!1||!q.isSkinnedMesh&&jt.skinning===!0||q.isInstancedMesh&&jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&jt.instancingMorph===!1&&q.morphTexture!==null||jt.envMap!==Yt||Q.fog===!0&&jt.fog!==St||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==vt.numPlanes||jt.numIntersection!==vt.numIntersection)||jt.vertexAlphas!==oe||jt.vertexTangents!==he||jt.morphTargets!==$t||jt.morphNormals!==we||jt.morphColors!==Be||jt.toneMapping!==Ve||jt.morphTargetsCount!==Ee)&&(Ce=!0):(Ce=!0,jt.__version=Q.version);let ci=jt.currentProgram;Ce===!0&&(ci=Qa(Q,G,q));let Xs=!1,Vn=!1,qr=!1,He=ci.getUniforms(),_i=jt.uniforms;if(Et.useProgram(ci.program)&&(Xs=!0,Vn=!0,qr=!0),Q.id!==S&&(S=Q.id,Vn=!0),Xs||T!==L){Et.buffers.depth.getReversed()?(st.copy(L.projectionMatrix),Tm(st),Am(st),He.setValue(B,"projectionMatrix",st)):He.setValue(B,"projectionMatrix",L.projectionMatrix),He.setValue(B,"viewMatrix",L.matrixWorldInverse);let ts=He.map.cameraPosition;ts!==void 0&&ts.setValue(B,ft.setFromMatrixPosition(L.matrixWorld)),Jt.logarithmicDepthBuffer&&He.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&He.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,Vn=!0,qr=!0)}if(q.isSkinnedMesh){He.setOptional(B,q,"bindMatrix"),He.setOptional(B,q,"bindMatrixInverse");let Qn=q.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),He.setValue(B,"boneTexture",Qn.boneTexture,U))}q.isBatchedMesh&&(He.setOptional(B,q,"batchingTexture"),He.setValue(B,"batchingTexture",q._matricesTexture,U),He.setOptional(B,q,"batchingIdTexture"),He.setValue(B,"batchingIdTexture",q._indirectTexture,U),He.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&He.setValue(B,"batchingColorTexture",q._colorsTexture,U));let Xr=K.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&ot.update(q,K,ci),(Vn||jt.receiveShadow!==q.receiveShadow)&&(jt.receiveShadow=q.receiveShadow,He.setValue(B,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(_i.envMap.value=Yt,_i.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(_i.envMapIntensity.value=G.environmentIntensity),Vn&&(He.setValue(B,"toneMappingExposure",M.toneMappingExposure),jt.needsLights&&F0(_i,qr),St&&Q.fog===!0&&mt.refreshFogUniforms(_i,St),mt.refreshMaterialUniforms(_i,Q,k,W,p.state.transmissionRenderTarget[L.id]),fr.upload(B,wf(jt),_i,U)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(fr.upload(B,wf(jt),_i,U),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&He.setValue(B,"center",q.center),He.setValue(B,"modelViewMatrix",q.modelViewMatrix),He.setValue(B,"normalMatrix",q.normalMatrix),He.setValue(B,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Qn=Q.uniformsGroups;for(let ts=0,es=Qn.length;ts<es;ts++){let Tf=Qn[ts];O.update(Tf,ci),O.bind(Tf,ci)}}return ci}function F0(L,G){L.ambientLightColor.needsUpdate=G,L.lightProbe.needsUpdate=G,L.directionalLights.needsUpdate=G,L.directionalLightShadows.needsUpdate=G,L.pointLights.needsUpdate=G,L.pointLightShadows.needsUpdate=G,L.spotLights.needsUpdate=G,L.spotLightShadows.needsUpdate=G,L.rectAreaLights.needsUpdate=G,L.hemisphereLights.needsUpdate=G}function k0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,G,K){Mt.get(L.texture).__webglTexture=G,Mt.get(L.depthTexture).__webglTexture=K;let Q=Mt.get(L);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,G){let K=Mt.get(L);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(L,G=0,K=0){D=L,E=G,C=K;let Q=!0,q=null,St=!1,Nt=!1;if(L){let Yt=Mt.get(L);if(Yt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(Yt.__webglFramebuffer===void 0)U.setupRenderTarget(L);else if(Yt.__hasExternalTextures)U.rebindTextures(L,Mt.get(L.texture).__webglTexture,Mt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let $t=L.depthTexture;if(Yt.__boundDepthTexture!==$t){if($t!==null&&Mt.has($t)&&(L.width!==$t.image.width||L.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(L)}}let oe=L.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Nt=!0);let he=Mt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(he[G])?q=he[G][K]:q=he[G],St=!0):L.samples>0&&U.useMultisampledRTT(L)===!1?q=Mt.get(L).__webglMultisampledFramebuffer:Array.isArray(he)?q=he[K]:q=he,R.copy(L.viewport),b.copy(L.scissor),I=L.scissorTest}else R.copy(it).multiplyScalar(k).floor(),b.copy(lt).multiplyScalar(k).floor(),I=ht;if(Et.bindFramebuffer(B.FRAMEBUFFER,q)&&Q&&Et.drawBuffers(L,q),Et.viewport(R),Et.scissor(b),Et.setScissorTest(I),St){let Yt=Mt.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Yt.__webglTexture,K)}else if(Nt){let Yt=Mt.get(L.texture),oe=G||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.__webglTexture,K||0,oe)}S=-1},this.readRenderTargetPixels=function(L,G,K,Q,q,St,Nt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Xt=Xt[Nt]),Xt){Et.bindFramebuffer(B.FRAMEBUFFER,Xt);try{let Yt=L.texture,oe=Yt.format,he=Yt.type;if(!Jt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=L.width-Q&&K>=0&&K<=L.height-q&&B.readPixels(G,K,Q,q,kt.convert(oe),kt.convert(he),St)}finally{let Yt=D!==null?Mt.get(D).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(L,G,K,Q,q,St,Nt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Xt=Xt[Nt]),Xt){let Yt=L.texture,oe=Yt.format,he=Yt.type;if(!Jt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=L.width-Q&&K>=0&&K<=L.height-q){Et.bindFramebuffer(B.FRAMEBUFFER,Xt);let $t=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),B.readPixels(G,K,Q,q,kt.convert(oe),kt.convert(he),0);let we=D!==null?Mt.get(D).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,we);let Be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Sm(B,Be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.deleteBuffer($t),B.deleteSync(Be),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,G=null,K=0){L.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,L=arguments[1]);let Q=Math.pow(2,-K),q=Math.floor(L.image.width*Q),St=Math.floor(L.image.height*Q),Nt=G!==null?G.x:0,Xt=G!==null?G.y:0;U.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Nt,Xt,q,St),Et.unbindTexture()},this.copyTextureToTexture=function(L,G,K=null,Q=null,q=0){L.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,L=arguments[1],G=arguments[2],q=arguments[3]||0,K=null);let St,Nt,Xt,Yt,oe,he,$t,we,Be,Ve=L.isCompressedTexture?L.mipmaps[q]:L.image;K!==null?(St=K.max.x-K.min.x,Nt=K.max.y-K.min.y,Xt=K.isBox3?K.max.z-K.min.z:1,Yt=K.min.x,oe=K.min.y,he=K.isBox3?K.min.z:0):(St=Ve.width,Nt=Ve.height,Xt=Ve.depth||1,Yt=0,oe=0,he=0),Q!==null?($t=Q.x,we=Q.y,Be=Q.z):($t=0,we=0,Be=0);let Pn=kt.convert(G.format),Ee=kt.convert(G.type),jt;G.isData3DTexture?(U.setTexture3D(G,0),jt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(U.setTexture2DArray(G,0),jt=B.TEXTURE_2D_ARRAY):(U.setTexture2D(G,0),jt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Di=B.getParameter(B.UNPACK_ROW_LENGTH),Ce=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ci=B.getParameter(B.UNPACK_SKIP_PIXELS),Xs=B.getParameter(B.UNPACK_SKIP_ROWS),Vn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ve.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ve.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),B.pixelStorei(B.UNPACK_SKIP_ROWS,oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,he);let qr=L.isDataArrayTexture||L.isData3DTexture,He=G.isDataArrayTexture||G.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let _i=Mt.get(L),Xr=Mt.get(G),Qn=Mt.get(_i.__renderTarget),ts=Mt.get(Xr.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let es=0;es<Xt;es++)qr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,q,he+es),L.isDepthTexture?(He&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.get(G).__webglTexture,q,Be+es),B.blitFramebuffer(Yt,oe,St,Nt,$t,we,St,Nt,B.DEPTH_BUFFER_BIT,B.NEAREST)):He?B.copyTexSubImage3D(jt,q,$t,we,Be+es,Yt,oe,St,Nt):B.copyTexSubImage2D(jt,q,$t,we,Be+es,Yt,oe,St,Nt);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else He?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(jt,q,$t,we,Be,St,Nt,Xt,Pn,Ee,Ve.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(jt,q,$t,we,Be,St,Nt,Xt,Pn,Ve.data):B.texSubImage3D(jt,q,$t,we,Be,St,Nt,Xt,Pn,Ee,Ve):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,q,$t,we,St,Nt,Pn,Ee,Ve.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,q,$t,we,Ve.width,Ve.height,Pn,Ve.data):B.texSubImage2D(B.TEXTURE_2D,q,$t,we,St,Nt,Pn,Ee,Ve);B.pixelStorei(B.UNPACK_ROW_LENGTH,Di),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ci),B.pixelStorei(B.UNPACK_SKIP_ROWS,Xs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vn),q===0&&G.generateMipmaps&&B.generateMipmap(jt),Et.unbindTexture()},this.copyTextureToTexture3D=function(L,G,K=null,Q=null,q=0){return L.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,L=arguments[2],G=arguments[3],q=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,G,K,Q,q)},this.initRenderTarget=function(L){Mt.get(L).__webglFramebuffer===void 0&&U.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),Et.unbindTexture()},this.resetState=function(){E=0,C=0,D=null,Et.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}},Xo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Td=new z,Ad=new Se,Ed=new Se,yy=new z,Cd=new Zt,Mo=new z,Uc=new qn,Rd=new Zt,zc=new yr,Yo=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rf,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(s),t.ray.intersectsSphere(Uc)!==!1&&(Rd.copy(s).invert(),zc.copy(t.ray).applyMatrix4(Rd),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ad.fromBufferAttribute(s.attributes.skinIndex,t),Ed.fromBufferAttribute(s.attributes.skinWeight,t),Td.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Ed.getComponent(r);if(a!==0){let o=Ad.getComponent(r);Cd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(yy.copy(Td).applyMatrix4(Cd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},da=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ds=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Wn,h=Wn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pd=new Zt,_y=new Zt,$o=class i{constructor(t=[],e=[]){this.uuid=Er(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:_y;Pd.multiplyMatrices(o,e[r]),Pd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ds(e,t,t,Ln,di);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new da),this.bones.push(a),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},wr=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Zt,Id=new Zt,bo=[],Ld=new Ai,My=new Zt,Qr=new fe,jr=new qn,Xn=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,My)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Ld.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),jr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Id.multiplyMatrices(n,or),Qr.matrixWorld=Id,Qr.raycast(t,bo);for(let a=0,o=bo.length;a<o;a++){let l=bo[a];l.instanceId=r,l.object=this,e.push(l)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,vu,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pa=class extends Xi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new z,Jo=new z,Dd=new Zt,ta=new yr,wo=new qn,Nc=new z,Ud=new z,Oh=class extends sn{constructor(t=new xe,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zo.fromBufferAttribute(e,s-1),Jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Dd.copy(s).invert(),ta.copy(t.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,x=m-1;v<x;v+=c){let p=h.getX(v),y=h.getX(v+1),_=So(this,t,ta,l,p,y);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(m-1),x=h.getX(u),p=So(this,t,ta,l,v,x);p&&e.push(p)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=u,x=m-1;v<x;v+=c){let p=So(this,t,ta,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=So(this,t,ta,l,m-1,u);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Zo.fromBufferAttribute(a,s),Jo.fromBufferAttribute(a,r),e.distanceSqToSegment(Zo,Jo,Nc,Ud)>n)return;Nc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Nc);if(!(l<t.near||l>t.far))return{distance:l,point:Ud.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var zd=new z,Nd=new z,Ko=class extends Oh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zd.fromBufferAttribute(e,s),Nd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zd.distanceTo(Nd);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vh=class extends Xi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new Zt,Hh=new yr,To=new qn,Ao=new z,ma=class extends sn{constructor(t=new xe,e=new Vh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;Fd.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(Fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,v=u;m<v;m++){let x=c.getX(m);Ao.fromBufferAttribute(f,x),kd(Ao,x,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,v=u;m<v;m++)Ao.fromBufferAttribute(f,m),kd(Ao,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,t,e,n,s,r,a){let o=Hh.distanceSqToPoint(i);if(o<e){let l=new z;Hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Us=class extends Tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],a=[],o=new z,l=new Zt;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(pn(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ga=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gh=class extends ga{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Eo=new z,Fc=new wu,kc=new wu,Bc=new wu,Wh=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Fc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,v,x),kc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,v,x),Bc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,v,x)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Bc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Fc.calc(l),kc.calc(l),Bc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function by(i,t){let e=1-i;return e*e*t}function wy(i,t){return 2*(1-i)*i*t}function Sy(i,t){return i*i*t}function ra(i,t,e,n){return by(i,t)+wy(i,e)+Sy(i,n)}function Ty(i,t){let e=1-i;return e*e*e*t}function Ay(i,t){let e=1-i;return 3*e*e*i*t}function Ey(i,t){return 3*(1-i)*i*i*t}function Cy(i,t){return i*i*i*t}function aa(i,t,e,n,s){return Ty(i,t)+Ay(i,e)+Ey(i,n)+Cy(i,s)}var Qo=class extends ni{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(t,s.x,r.x,a.x,o.x),aa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qh=class extends ni{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(t,s.x,r.x,a.x,o.x),aa(t,s.y,r.y,a.y,o.y),aa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends ni{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends ni{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends ni{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ra(t,s.x,r.x,a.x),ra(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yh=class extends ni{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ra(t,s.x,r.x,a.x),ra(t,s.y,r.y,a.y),ra(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Bd(o,l.x,c.x,h.x,f.x),Bd(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Od=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Wh,CubicBezierCurve:Qo,CubicBezierCurve3:qh,EllipseCurve:ga,LineCurve:jo,LineCurve3:Xh,QuadraticBezierCurve:tl,QuadraticBezierCurve3:Yh,SplineCurve:el}),$h=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Od[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Od[s.type]().fromJSON(s))}return this}},Zh=class extends $h{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new tl(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qo(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new el(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ga(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jh=class i extends xe{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new z,d=new bt,u=new z,m=new z,v=new z,x=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-x,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-x,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let y=0;y<=e;y++){let _=n+y*h*s,M=Math.sin(_),A=Math.cos(_);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*M,f.y=t[E].y,f.z=t[E].x*A,a.push(f.x,f.y,f.z),d.x=y/e,d.y=E/(t.length-1),o.push(d.x,d.y);let C=l[3*E+0]*M,D=l[3*E+1],S=l[3*E+0]*A;c.push(C,D,S)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,A=M,E=M+t.length,C=M+t.length+1,D=M+1;r.push(A,E,D),r.push(C,D,E)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},xa=class i extends Jh{constructor(t=1,e=1,n=4,s=8){let r=new Zh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Sr=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ii=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,v=[],x=n/2,p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(u,2));function y(){let M=new z,A=new z,E=0,C=(e-t)/n;for(let D=0;D<=r;D++){let S=[],T=D/r,R=T*(e-t)+t;for(let b=0;b<=s;b++){let I=b/s,P=I*l+o,N=Math.sin(P),F=Math.cos(P);A.x=R*N,A.y=-T*n+x,A.z=R*F,f.push(A.x,A.y,A.z),M.set(N,C,F).normalize(),d.push(M.x,M.y,M.z),u.push(I,1-T),S.push(m++)}v.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let T=v[S][D],R=v[S+1][D],b=v[S+1][D+1],I=v[S][D+1];(t>0||S!==0)&&(h.push(T,R,I),E+=3),(e>0||S!==r-1)&&(h.push(R,b,I),E+=3)}c.addGroup(p,E,0),p+=E}function _(M){let A=m,E=new bt,C=new z,D=0,S=M===!0?t:e,T=M===!0?1:-1;for(let b=1;b<=s;b++)f.push(0,x*T,0),d.push(0,T,0),u.push(.5,.5),m++;let R=m;for(let b=0;b<=s;b++){let P=b/s*l+o,N=Math.cos(P),F=Math.sin(P);C.x=S*F,C.y=x*T,C.z=S*N,f.push(C.x,C.y,C.z),d.push(0,T,0),E.x=N*.5+.5,E.y=F*.5*T+.5,u.push(E.x,E.y),m++}for(let b=0;b<s;b++){let I=A+b,P=R+b;M===!0?h.push(P,P+1,I):h.push(P+1,P,I),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class i extends ii{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kh=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new z,M=new z,A=new z;for(let E=0;E<e.length;E+=3)u(e[E+0],_),u(e[E+1],M),u(e[E+2],A),l(_,M,A,y)}function l(y,_,M,A){let E=A+1,C=[];for(let D=0;D<=E;D++){C[D]=[];let S=y.clone().lerp(M,D/E),T=_.clone().lerp(M,D/E),R=E-D;for(let b=0;b<=R;b++)b===0&&D===E?C[D][b]=S:C[D][b]=S.clone().lerp(T,b/R)}for(let D=0;D<E;D++)for(let S=0;S<2*(E-D)-1;S++){let T=Math.floor(S/2);S%2===0?(d(C[D][T+1]),d(C[D+1][T]),d(C[D][T])):(d(C[D][T+1]),d(C[D+1][T+1]),d(C[D+1][T]))}}function c(y){let _=new z;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new z;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=x(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(M,1-A)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],A=a[y+4],E=Math.max(_,M,A),C=Math.min(_,M,A);E>.9&&C<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let y=new z,_=new z,M=new z,A=new z,E=new bt,C=new bt,D=new bt;for(let S=0,T=0;S<r.length;S+=9,T+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),E.set(a[T+0],a[T+1]),C.set(a[T+2],a[T+3]),D.set(a[T+4],a[T+5]),A.copy(y).add(_).add(M).divideScalar(3);let R=x(A);v(E,T+0,y,R),v(C,T+2,_,R),v(D,T+4,M,R)}}function v(y,_,M,A){A<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=A/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var il=class i extends Kh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var sl=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new z,m=new bt;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let p=r+x/n*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let v=0;v<s;v++){let x=v*(n+1);for(let p=0;p<n;p++){let y=p+x,_=y,M=y+n+1,A=y+n+2,E=y+1;o.push(_,M,E),o.push(M,A,E)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rl=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,d=new z,u=[],m=[],v=[],x=[];for(let p=0;p<=n;p++){let y=[],_=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let E=A/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),x.push(E+M,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],M=h[p][y],A=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&u.push(_,M,E),(p!==n-1||l<Math.PI)&&u.push(M,A,E)}this.setIndex(u),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var al=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,f=new z,d=new z;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let v=m/s*r,x=u/n*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let v=(s+1)*u+m-1,x=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,y=(s+1)*u+m;a.push(v,x,y),a.push(x,p,y)}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fe=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sp,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Co(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ry(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qh=class extends Tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pf,endingEnd:Pf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case If:r=t,o=2*e-n;break;case Lf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case If:a=t,l=2*n-e;break;case Lf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),v=m*m,x=v*m,p=-d*x+2*d*v-d*m,y=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-u)*x+(1.5+u)*v+.5*m,M=u*x-u*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+_*a[l+A]+M*a[f+A];return r}},jh=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},tu=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case Sh:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Sh;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ry(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[d+m]||v!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Sh;var zs=class extends pi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=zo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends pi{};eu.prototype.ValueTypeName="color";var nu=class extends pi{};nu.prototype.ValueTypeName="number";var iu=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pe.slerpFlat(r,0,a,c-o,a,c,l);return r}},ol=class extends pi{InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends pi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=zo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends pi{};su.prototype.ValueTypeName="vector";var Vd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ru=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},Py=new ru,va=class{constructor(t){this.manager=t!==void 0?t:Py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var au=class extends va{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Vd.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=ua("img");function l(){h(),Vd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var ll=class extends va{constructor(t){super(t)}load(t,e,n,s){let r=new Tn,a=new au(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ya=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Oc=new Zt,Hd=new z,Gd=new z,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gd),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ou=class extends _a{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},cl=class extends ya{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Wd=new Zt,ea=new z,Vc=new z,lu=class extends _a{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ea.setFromMatrixPosition(t.matrixWorld),n.position.copy(ea),Vc.copy(n.position),Vc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Vc),n.updateMatrixWorld(),s.makeTranslation(-ea.x,-ea.y,-ea.z),Wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd)}},hl=class extends ya{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},cu=class extends _a{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new cu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ul=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=qd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function qd(){return performance.now()}var Su="\\[\\]\\.:\\/",Iy=new RegExp("["+Su+"]","g"),Tu="[^"+Su+"]",Ly="[^"+Su.replace("\\.","")+"]",Dy=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Uy=/(WCOD+)?/.source.replace("WCOD",Ly),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Fy=new RegExp("^"+Dy+Uy+zy+Ny+"$"),ky=["material","materials","bones","map"],hu=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(t){let e=Fy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ky.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=hu;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var gl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},By=new us(-1,1,1,-1,0,1),Au=class extends xe{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},Oy=new Au,ms=class{constructor(t){this._mesh=new fe(Oy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,By)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Pr=class extends Yn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cr.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ms(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wa=class extends Yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xl=class extends Yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(gl),this.copyPass.material.blending=Si,this.clock=new fl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}wa!==void 0&&(a instanceof wa?n=!0:a instanceof xl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yl=class extends Yn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var pp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ir=class i extends Yn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new Ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Ke(r,a,{type:An});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ke(r,a,{type:An});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=pp;this.highPassUniforms=Cr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new bt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=gl;this.copyUniforms=Cr.clone(h.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Uo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ft,this.oldClearAlpha=1,this.basic=new ei,this.fsQuad=new ms(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ir.BlurDirectionX=new bt(1,0);Ir.BlurDirectionY=new bt(0,1);var ie={uTime:{value:0},uSun:{value:new z(0,1,0)},uSunCol:{value:new Ft},uFogSun:{value:new Ft},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uRkD:{value:null},uRkN:{value:null},uSnN:{value:null},uRid:{value:new z},uWind:{value:.3}},mi=ce;mi.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;mi.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;mi.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;
#endif`;mi.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float hf=clamp(1.-fv.y*1.5,.35,1.4);
float ff=1.-exp(-pow(fd*fogDensity*hf,1.15));
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;mi.lights_fragment_begin=mi.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #endif
`);function Ge(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,ie),t&&t(e),i.isMeshStandardMaterial&&!i.alphaToCoverage&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var Fs=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,Fs[t]=i/4294967296}var En=(i,t,e=0)=>Fs[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function Mn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return(Fs[a|l]*(1-s)+Fs[o|l]*s)*(1-r)+(Fs[a|c]*(1-s)+Fs[o|c]*s)*r}var Ue=(i,t=0,e=1)=>i<t?t:i>e?e:i,$n=(i,t,e)=>(e=Ue((e-i)/(t-i)),e*e*(3-2*e));function mp(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let f=h/i*l,d=c/i*l,u=f|0,m=d|0,v=f-u,x=d-m;v=v*v*(3-2*v),x=x*x*(3-2*x);let p=(y,_)=>En(y%l,_%l,n+o*7);s[c*i+h]+=r*((p(u,m)*(1-v)+p(u+1,m)*v)*(1-x)+(p(u,m+1)*(1-v)+p(u+1,m+1)*v)*x)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function Sa(i,t,e){let n=new ds(i,t,t,Ln);return n.wrapS=n.wrapT=gr,n.magFilter=ti,n.minFilter=wi,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=cn),n.needsUpdate=!0,n}async function gp(){let i=new ll,t=async(e,n)=>{let s=await i.loadAsync("tex/"+e);return s.wrapS=s.wrapT=gr,s.anisotropy=8,s.colorSpace=n?cn:bi,s};[ie.uRkD.value,ie.uRkN.value,ie.uSnN.value]=await Promise.all([t("rock_d.webp",1),t("rock_n.webp"),t("snow_n.webp")])}function xp(i){i&&(mi.shadowmap_pars_fragment=mi.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),mi.lights_fragment_begin=mi.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var vp=null;function yp(){let t=mp(256,4,6,1),e=mp(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);vp=[t.map(r=>Ue((r-.5)*1.9+.5)),e.map(r=>Ue((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Ue((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Ue((e[r]-.5)*1.8+.5)*255,n[r*4+2]=Fs[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,c=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,h=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Ue(.5+c*.5)*255,s[r*4+1]=Ue(.5+h*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}ie.uNoise.value=Sa(n,256),ie.uBump.value=Sa(s,256)}var Vy=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",mi.fog_pars_fragment.replace("uniform vec3 uSun;","")).replace("varying vec3 vW;uniform","varying vec3 vW;uniform vec3 uSun;uniform")},_l=i=>{let t=new Fe({roughness:.65,metalness:0});return t.defines={STANDARD:"",...i},Ge(t,Vy)},Ml=class{constructor(t,e){this.scene=t,this.q=e,this.g=new gn,t.add(this.g),this.mat=_l({}),this.kmat=_l({KICK:1}),this.kmat.side=Pe,this.fmat=_l({FAR:1}),this.bmat=_l({BLD:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,c=o+33,h=c+1;e.push(o,c,l,l,c,h)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,c=s+(r+1)%128;e.push(a,o,l,o,c,l)}this.index=new Ie(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(_=>_.json()),fetch(`data/${t}.bin`).then(_=>_.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),this.clear(),this.sg=null,this.fg=null,Object.assign(this,s),ie.uFS.value=this.FS,this.id=t;for(let _ of this.routes){let M=[];this.each(_.p,8,(A,E)=>{let C=M[M.length-1];(!C||Math.hypot(A-C[0],E-C[1])>3)&&M.push([A,E])}),M.push(_.p[_.p.length-1]),_.p=M}let o=this.N,l=o*o,c=this.FN**2,h=(_,M,A,E)=>{let C=new Float32Array(M*M),D=(E-A)/65535;for(let S=0;S<M;S++){let T=0;for(let R=0;R<M;R++){let b=S*M+R;T=T+(a[_+b]|a[_+M*M+b]<<8)&65535,C[b]=A+T*D}}return C};this.H=h(0,o,this.lo,this.hi),this.F=h(2*l,this.FN,this.flo,this.fhi);let f=2*l+2*c;this.mp=a.slice(f,f+l),this.mf=a.slice(f+l,f+2*l),this.mg=a.slice(f+2*l,f+3*l),this.noise=vp,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let _ of this.routes)this.each(_.p,3,(M,A)=>this.mark(M,A,7));for(let _ of this.b)this.mark(_[0],_[1],Math.max(_[2],_[3])*.6+3);for(let _ of this.lifts)this.each(_.p,4,(M,A)=>this.mark(M,A,7));this.setupPark(e);let d=this.HS=this.H.slice();{let _=this.S/(o-1);for(let M=0;M<o;M++)for(let A=0;A<o;A++){let E=this.sculpt(A*_-this.hd,M*_-this.hd);E&&(d[M*o+A]+=E)}}let u=new Uint8Array(l*4),m=new Uint8Array(l*4),v=2*this.S/o;for(let _=0;_<o;_++)for(let M=0;M<o;M++){let A=_*o+M,E=M?A-1:A,C=M<o-1?A+1:A,D=_?A-o:A,S=_<o-1?A+o:A,T=(d[E]-d[C])/v,R=(d[D]-d[S])/v,b=1/Math.hypot(T,1,R);m[A*4]=(T*b*.5+.5)*255,m[A*4+1]=(b*.5+.5)*255,m[A*4+2]=(R*b*.5+.5)*255,m[A*4+3]=255,u[A*4]=this.mp[A],u[A*4+1]=this.clr[A]?this.mf[A]*.25:this.mf[A],u[A*4+2]=this.mg[A],u[A*4+3]=255}this.M=u,this.Qd=m;let x=Sa(u,o),p=Sa(m,o);x.wrapS=x.wrapT=p.wrapS=p.wrapT=Vi,ie.uMask.value?.dispose(),ie.uNrm.value?.dispose(),ie.uMask.value=x,ie.uNrm.value=p,ie.uS.value=this.S;let y=[];for(let _=0;_<l;_+=37)this.mf[_]>128&&y.push(d[_]);y.sort((_,M)=>_-M),ie.uTreeY.value=y.length>50?y[y.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let _ of this.placed||[])this.addObj(_);this.buildFeatures(),this.buildFar(),this.buildVillage(),this.buildLifts(),this.buildExtras(),this.cells=new Map,n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=Math.hypot(o-r,l-a),h=Math.ceil(c/e);for(let f=0;f<h;f++)n(r+(o-r)*f/h,a+(l-a)*f/h)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),c=Math.floor((e+n+this.hd)/r);for(let h=Math.max(0,l);h<=Math.min(s-1,c);h++)for(let f=Math.max(0,a);f<=Math.min(s-1,o);f++)this.clr[h*s+f]=1}samp(t,e,n){let s=this.N,r=Ue((e/this.S+.5)*s-.5,0,s-1.001),a=Ue((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,c=r-o,h=a-l,f=l*s+o;return((t[f]*(1-c)+t[f+1]*c)*(1-h)+(t[f+s]*(1-c)+t[f+s+1]*c)*h)/255}piste(t,e){return $n(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Ue(n,1,e-2.001),s=Ue(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,c=1-o,h=1-l,f=c*c*c/6,d=(3*o*o*o-6*o*o+4)/6,u=o*o*o/6,m=1-f-d-u,v=h*h*h/6,x=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,y=1-v-x-p,_=(a-1)*e+r-1,M=A=>t[A]*f+t[A+1]*d+t[A+2]*m+t[Math.min(A+3,t.length-1)]*u;return M(_)*v+M(_+e)*x+M(_+2*e)*y+M(Math.min(_+3*e,t.length-4))*p}raw(t,e){let n=this.piste(t,e),s=n*(Mn(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((Mn(t/23,e/23)-.5)*1.5+(Mn(t/7,e/7)-.5)*.42+(Mn(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}base(t,e){let n=this.raw(t,e);return this.sg?n+this.sculpt(t,e,n):n}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.7?0:t.h*Math.pow(a/t.L,1.9)*(1-$n(t.w/2,t.w/2+.7,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e,n){let s=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!s)return 0;let r=0;for(let a of s){let o=e-a.z,l=Math.abs(t-a.x);if(a.k=="jump"){if(o<=0||o>a.T+a.Ld)continue;n??=this.raw(t,e);let c=a.h*.9,h=c+a.dr*.74,f=o<a.T?Math.max(0,a.B0+c-a.dr*.26*o/a.T-n):h*(1-$n(0,a.Ld,o-a.T));f*=$n(0,.5,o),r+=f*(1-$n(a.w/2+.6,a.w/2+.8+h*1.5,l))}else if(a.k=="pipe"){if(e<a.z0-24||e>a.z1+24||l>32)continue;let c=$n(a.z0-24,a.z0,e)*(1-$n(a.z1,a.z1+24,e)),h=l<3.5?0:l<10?6.62-Math.sqrt(Math.max(0,43.8-(l-3.5)**2)):l<14.5?5.75:5.75*(1-$n(14.5,32,l));r+=h*c}else if(a.k=="dome"){let c=(o*o+l*l)/(a.r*a.r);c<1&&(r+=a.h*(1-c)*(1-c))}else if(a.k=="cone"){let c=Math.sqrt(o*o+l*l)/a.r;c<1&&(r+=a.h*Math.pow(1-c,1.55))}else if(a.k=="roller"){if(o<0||o>a.len)continue;let c=Math.sin(o/a.len*Math.PI);r+=a.h*c*c*(1-$n(a.w/2,a.w/2+3,l))}else if(a.k=="cliff"){if(o<-a.run||o>1.3)continue;r+=a.h*(o<0?$n(-a.run,-2,o):1-o/1.3)*(1-$n(a.w/2-3,a.w/2+3,l+Mn(e*.2,t*.2)*2))}else if(a.k=="stairs"){if(o<-a.run||o>a.len)continue;r+=a.h*(o<0?(o+a.run)/a.run:1-o/a.len)*(1-$n(a.w/2,a.w/2+1.2,l))}}return r}setupPark(t){this.park=t;let e=new Map;this.sg=e;for(let n of t.sc){n.z??=(n.z0+n.z1)/2;let s=this.grad(n.x,n.z,20);if(n.sl=Math.max(.05,-s[1]),n.k=="jump"){let r=0,a=0;for(let o of[-3,0,3])r+=this.raw(n.x+o,n.z)/3,a+=this.raw(n.x+o,n.z+n.T)/3;n.B0=r,n.dr=Math.max(n.T*.05,r-a)}}for(let n of t.sc){let s=n.k=="pipe"?33:n.r||n.w/2+(n.h||0)*3.5+4,r=n.k=="pipe"?n.z0-25:n.z-(n.run||n.r||0)-1,a=n.k=="pipe"?n.z1+25:n.z+(n.k=="jump"?n.T+n.Ld:n.len||n.r||2)+1;for(let o=n.x-s+1024>>5;o<=n.x+s+1024>>5;o++)for(let l=r+1024>>5;l<=a+1024>>5;l++){let c=o*4096+l;e.has(c)||e.set(c,[]),e.get(c).push(n)}this.each([[n.x,r-20],[n.x,a+25]],5,(o,l)=>this.mark(o,l,(n.w||n.r||30)*.6+4))}this.pipes=t.sc.filter(n=>n.k=="pipe");for(let n of t.lifts)this.lifts.push({n:null,c:n[0],p:n[1]});for(let n of t.b||[])this.b.push([...n]),this.mark(n[0],n[1],Math.max(n[2],n[3])*.6+3);for(let n of this.lifts)this.each(n.p,4,(s,r)=>this.mark(s,r,8));this.spots=t.spots.map(n=>({n:n[0],x:n[1],z:n[2],sp:n[3],yaw:0}));for(let n of this.spots)this.each([[n.x,n.z],[n.x,n.z+60]],5,(s,r)=>this.mark(s,r,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(y,_)=>[t.x+n*y+s*_,t.z+s*y-n*_],a=(y,_=0)=>this.base(...r(y,_));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,c=a(0)+o,h=a(l)+o,f=h-c,d=[],u=y=>d.push(y);if(t.t=="kink")for(let[y,_]of[[0,0],[.35,.47],[.65,.53],[1,1]])u([y,c+f*_]);else if(t.t=="flatdown")for(let[y,_]of[[0,0],[.45,.06],[1,1]])u([y,c+f*_]);else if(t.t=="up")for(let[y,_]of[[0,0],[.38,1],[.62,1],[1,0]])u([y,c+f*y+_]);else if(t.t=="rainbow")for(let y=0;y<=20;y++)u([y/20,c+f*y/20+Math.sin(y/20*Math.PI)*(t.A||1.6)]);else{let y=t.t=="s"?20:6;for(let _=0;_<=y;_++)u([_/y,c+f*_/y])}let m=d.map(([y,_])=>{let M=t.t=="s"?Math.sin(y*6.283)*.5:0,A=r(y*l,M);return[A[0],Math.max(_,this.base(...A)+o*.6),A[1]]}),v=[0];for(let y=1;y<m.length;y++)v.push(v[y-1]+Math.hypot(...[0,1,2].map(_=>m[y][_]-m[y-1][_])));let x={type:t.t,pts:m,cum:v,len:v[v.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(x),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let p=r(l/2,0);return this.mark(p[0],p[1],l*.5+5),x}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x,z:e.z-e.R,s:0,c:1,L:e.R,w:e.w,h:e.h,big:e.h>3});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new z(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new z((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(u=>u.geometry?.dispose()));let t=this.fg=new gn;this.g.add(t);let e=[],n=[],s=[],r=[];for(let u of this.features){let m=Math.ceil(u.L/.35),v=Math.ceil((u.w+1.4)/.35),x=e.length/3,p=(_,M)=>{let A=u.x+u.s*_+u.c*M,E=u.z+u.c*_-u.s*M;return[A,this.base(A,E)+this.kick(u,A,E)+.03,E]};for(let _=0;_<=m;_++)for(let M=0;M<=v;M++){let A=_/m*u.L*.9999,E=(M/v-.5)*(u.w+1.4),C=p(A,E),D=p(Math.max(0,A-.2),E),S=p(A,E+.1),T=p(A,E-.1),R=new z(C[0]-D[0],C[1]-D[1],C[2]-D[2]);A<.2&&R.set(u.s,0,u.c);let b=new z(S[0]-T[0],S[1]-T[1],S[2]-T[2]),I=R.cross(b).normalize();I.y<0&&I.negate(),(M==0||M==v||_==0)&&(C[1]-=.25),e.push(...C),n.push(I.x,I.y,I.z);let P=u.w/2-Math.abs(E);s.push(u.L>5&&(A>u.L-.35&&P>-.1||P>.1&&P<.32&&A>u.L*.55)?.75:0)}for(let _=0;_<m;_++)for(let M=0;M<v;M++){let A=x+_*(v+1)+M,E=A+1,C=A+v+1,D=C+1;r.push(A,C,E,E,C,D)}let y=e.length/3;for(let _=0;_<=v;_++){let M=(_/v-.5)*(u.w+1.4),A=p(u.L*.9999,M),E=[A[0]+u.s*.2,this.base(A[0]+u.s*.2,A[2]+u.c*.2)-.4,A[2]+u.c*.2];e.push(...A,...E),n.push(u.s,.2,u.c,u.s,.2,u.c),s.push(0,0)}for(let _=0;_<v;_++){let M=y+_*2;r.push(M,M+1,M+2,M+2,M+1,M+3)}}let a=new xe;a.setAttribute("position",new Wt(e,3)),a.setAttribute("normal",new Wt(n,3)),a.setAttribute("dye",new Wt(s,1)),a.setIndex(r);let o=new fe(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.rm||(this.rm={steel:Ge(new Fe({color:1513757,metalness:.75,roughness:.26,side:Pe})),box:Ge(new Fe({color:2106411,roughness:.35,metalness:.2,side:Pe})),top:Ge(new Fe({color:15328470,roughness:.22,side:Pe})),skirt:Ge(new Fe({color:791088,roughness:.38,metalness:.1,side:Pe})),log:Ge(new Fe({color:5913638,roughness:.9,side:Pe})),con:Ge(new Fe({color:9277330,roughness:.85,side:Pe}),u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;uniform sampler2D uNoise;`).replace("#include <normal_fragment_maps>","diffuseColor.rgb*=.72+.5*texture2D(uNoise,vC.xz*.35+vC.yy*.4).x;")})}),c={},h=(u,m,v,x)=>{let p=c[u]||(c[u]={p:[],n:[],i:[]}),y=m.map((M,A)=>{let E=m[Math.max(0,A-1)],C=m[Math.min(m.length-1,A+1)],D=new z(C[0]-E[0],C[1]-E[1],C[2]-E[2]).normalize(),S=new z(0,1,0).cross(D).normalize();return[M,S,D.clone().cross(S)]}),_=(M,A)=>[0,1,2].map(E=>M[0][E]+M[1].getComponent(E)*A[0]+M[2].getComponent(E)*A[1]);for(let M=0;M<v.length;M++){let A=v[M],E=v[(M+1)%v.length],C=Math.hypot(E[0]-A[0],E[1]-A[1]),D=-(E[1]-A[1])/C,S=(E[0]-A[0])/C,T=p.p.length/3;for(let R of y)for(let b of[A,E]){p.p.push(..._(R,b));let I=v.length>6?[b[0],b[1]-v.cy]:[D,S],P=Math.hypot(...I)||1;for(let N=0;N<3;N++)p.n.push((R[1].getComponent(N)*I[0]+R[2].getComponent(N)*I[1])/P)}for(let R=0;R<y.length-1;R++){let b=T+R*2;p.i.push(b,b+2,b+1,b+1,b+2,b+3)}}if(x)for(let M of[y[0],y[y.length-1]]){let A=p.p.length/3,E=M[1].clone().cross(M[2]);M==y[0]&&E.negate();for(let C of v)p.p.push(..._(M,C)),p.n.push(E.x,E.y,E.z);for(let C=1;C<v.length-1;C++)p.i.push(A,A+C,A+C+1)}},f=(u,m,v=12)=>{let x=Array.from({length:v},(p,y)=>[Math.sin(-y/v*6.283)*u,Math.cos(y/v*6.283)*u+m]);return x.cy=m,x},d=(u,m,v=0)=>[[-u/2,v],[u/2,v],[u/2,v-m],[-u/2,v-m]];for(let u of this.rails){let m=u.pts;if(u.type=="box"?(h("box",m,d(.62,.2,-.012),1),h("top",m,d(.52,.012,0))):u.type=="log"?h("log",m,f(.2,-.2),1):u.type=="ledge"?h("con",m,d(.85,1.6),1):(h("steel",m,f(.095,-.095,16),1),/rail|kink|flatdown|up/.test(u.type)&&h("skirt",m,[[-.045,-.12],[.045,-.12],[.13,-1.35],[-.13,-1.35]],1)),u.type!="ledge"){let v=Math.max(2,Math.round(u.len/4.5));for(let x=0;x<=v;x++){let p=this.railAt(u,Ue(x/v,.03,.97)*u.len).p,y=this.base(p.x,p.z);p.y-y>.15&&h(u.type=="log"?"log":"steel",[[p.x,p.y-.08,p.z],[p.x+.001,y-.4,p.z+5e-4]],f(.055,0,9))}}}if(this.park.stairRails){for(let u of this.park.sc)if(u.k=="stairs"){let m=Math.round(u.h/.17);for(let v=0;v<m;v++){let x=(v+.5)/m*u.len,p=u.z+x,y=this.base(u.x,u.z)+(this.base(u.x,u.z+u.len)-this.base(u.x,u.z))*(v+1)/m+.1;h("con",[[u.x,y,p-u.len/m/2],[u.x,y,p+u.len/m/2]],d(u.w-1,.5),1)}}}for(let u in c){let m=new xe;m.setAttribute("position",new Wt(c[u].p,3)),m.setAttribute("normal",new Wt(c[u].n,3)),m.setIndex(c[u].i);let v=new fe(m,l[u]);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,t.add(v)}}buildFlags(){let t=[];for(let a of this.park.sc)if(a.k=="jump")for(let o of[-1,1])t.push([a.x+o*(a.w/2+.5),a.z-.3,0]),t.push([a.x+o*(a.w/2+1.6),a.z+a.T,1]);for(let a=-this.L+20;a<this.L;a+=34)for(let o of[-1,1]){let l=o*(this.hw-9);this.samp(this.mf,l,a)<.4&&t.push([l,a,2])}for(let a of this.rails){let o=a.pts[0];t.push([o[0]+1.5,o[2]-1,1])}if(!t.length||this.mp.every(a=>a<9)&&this.park.sc.length>25)return;let e=new Zt,n=[16730652,1866720,15774720].map(a=>new Ft(a)),s=new Xn(new ii(.018,.026,2.1,6).translate(0,.95,0),Ge(new Fe({color:13280874,roughness:.7})),t.length),r=new Xn(new hs(.55,.34,4,1).translate(.29,1.8,0),Ge(new Fe({color:16777215,roughness:.7,side:Pe}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*9.-uTime*8.+instanceMatrix[3].z)*.07*position.x*2.;`)}),t.length);t.forEach(([a,o,l],c)=>{e.makeTranslation(a,this.base(a,o),o),s.setMatrixAt(c,e),r.setMatrixAt(c,e),r.setColorAt(c,n[l])});for(let a of[s,r])a.castShadow=!0,a.frustumCulled=!1,this.g.add(a)}buildBoulders(){this.bl=new Map;let t=5,e=[];for(let c=0;c<t;c++){let h=new il(1,3),f=h.attributes.position,d=new z;for(let u=0;u<f.count;u++){d.fromBufferAttribute(f,u);let m=c*9.7,x=.58+(Mn(d.x*1.3+m+7,d.z*1.3+d.y*1.1+m+7)*.75+Mn(d.x*3.1+m+d.y*2.3+20,d.z*3.1-d.y*1.7+20)*.3+Mn(d.x*7+m+d.y*5+40,d.z*7+40)*.1)*.62,p=d.y*x*.78;d.multiplyScalar(x),f.setXYZ(u,Math.round(d.x*4+.2)/4*.35+d.x*.65,p,Math.round(d.z*4)/4*.35+d.z*.65)}h.computeVertexNormals(),e.push(h)}let n=e.map(()=>[]),s=this.id=="ridge"||this.id=="dropside",r=s?17:15,a=this.hw+(s?70:46),o=new Zt,l=new pe;for(let c=-this.L+40;c<this.L+60;c+=r)for(let h=-a;h<a;h+=r){let f=Math.round(h/r)+300,d=Math.round(c/r)+300;if(En(f,d,21)>(s?.3:.42))continue;let u=h+(En(f,d,22)-.5)*r,m=c+(En(f,d,23)-.5)*r;if(this.samp(this.mp,u,m)>.12||Mn(u/40+9,m/40)<.38)continue;let v=this.N,x=Ue((u+this.hd)/this.S*v|0,2,v-3),p=Ue((m+this.hd)/this.S*v|0,2,v-3),y=0;for(let[C,D]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])y|=this.clr[(p+D)*v+x+C];if(y||this.gy&&Math.abs(u-this.gy(m))<24)continue;let _=.7+En(f,d,24)**2.2*3,M=En(f,d,25)*t|0,A=this.base(u,m)+_*.02;l.setFromEuler(new _n((En(f,d,26)-.5)*.5,En(f,d,27)*6.28,(En(f,d,28)-.5)*.5)),n[M].push(o.compose(new z(u,A,m),l,new z(_*(1+En(f,d,29)*.5),_,_)).clone());let E=(u+1024>>5)*4096+(m+1024>>5);this.bl.has(E)||this.bl.set(E,[]),this.bl.get(E).push([u,A,m,_*.86])}n.forEach((c,h)=>{if(!c.length)return;let f=new Xn(e[h],this.bmat,c.length);c.forEach((d,u)=>f.setMatrixAt(u,d)),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,this.g.add(f)})}hitRock(t,e,n){if(!this.bl)return null;for(let s=-1;s<2;s++)for(let r=-1;r<2;r++){let a=this.bl.get(((t+1024>>5)+s)*4096+(n+1024>>5)+r);if(a)for(let o of a){let l=o[0]-t,c=o[2]-n;if(l*l+c*c<o[3]*o[3]&&e<o[1]+o[3]*.62)return[l,c]}}return null}buildPads(){let t=[];for(let o of this.towers||[])for(let l of o[5]?[-2.55,2.55]:[0])t.push([o[0]+Math.cos(o[4])*l,o[2]-Math.sin(o[4])*l,o[5]?.3:.52]);for(let[o,l]of this.park.lamps||[])t.push([o,l,.24]);if(t.length){let o=new ii(1,1,2.1,14).translate(0,1.05,0),l=new Xn(o,Ge(new Fe({color:13638164,roughness:.55})),t.length),c=new Zt;t.forEach(([h,f,d],u)=>{c.makeScale(d,1,d).setPosition(h,this.base(h,f)-.15,f),l.setMatrixAt(u,c)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.g.add(l)}if(this.mp.every(o=>o<9)||this.park.sc.length&&this.id=="dropside"||this.id=="ridge")return;let e=[],n=[],s=[];for(let o of[-1,1]){let l=0,c=!1;for(let h=-this.L+30;h<this.L*.8;h+=3){let f=o*(this.hw-4+Math.sin(h*.05)*2),d=this.base(f,h),u=Math.floor((h+this.L)/90)%3==2,m=e.length/3;if(u||this.samp(this.mf,f,h)>.5){c=!1;continue}e.push(f,d-.1,h,f,d+1.25,h),n.push(l,0,l,1),l+=3,c&&s.push(m-2,m-1,m,m,m-1,m+1),c=!0}}if(!s.length)return;let r=new xe;r.setAttribute("position",new Wt(e,3)),r.setAttribute("uv",new Wt(n,2)),r.setIndex(s),r.computeVertexNormals();let a=new fe(r,Ge(new Fe({color:15222812,roughness:.8,side:Pe,defines:{USE_UV:""}}),o=>{o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>","{vec2 q=fract(vec2(vUv.x*9.,vUv.y*11.)),w=fwidth(vec2(vUv.x*9.,vUv.y*11.));float a=max(step(q.x,.24),step(q.y,.24));a=max(a,step(.95,vUv.y));float f=clamp(max(w.x,w.y),0.,1.);if(f<.55?a<.5:fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))<.5)discard;}")}));a.frustumCulled=!1,this.g.add(a)}buildExtras(){this.gy=this.id=="ridge"?e=>34*Math.sin(e/95)+11*Math.sin(e/41+1):null,this.buildFlags(),this.buildPads(),this.buildBoulders(),this.lampP=[];let t=this.park.lamps||[];if(t.length){let e=[],n=[];for(let[o,l]of t){let c=this.base(o,l),h=this.park.stairRails?5.4:9;this.lampP.push(new z(o-Math.sign(o)*.9,c+h-.35,l));let f=-Math.sign(o)||1,d=!this.park.stairRails;if(e.push(new ii(d?.09:.06,d?.16:.1,h+1,10).translate(o,c+h/2-.5,l)),d){e.push(new Qe(.1,.1,2.7).translate(o+f*.12,c+h,l),new Qe(.1,.1,2.7).translate(o+f*.12,c+h-.62,l));for(let u of[0,1])for(let m=0;m<4;m++){let v=new Qe(.16,.44,.52).rotateZ(-f*.45).translate(o+f*.3,c+h-u*.62,l-.99+m*.66);n.push(v)}e.push(new Qe(.5,.8,.4).translate(o,c+1.1,l))}else e.push(new Qe(1.3,.08,.08).translate(o+f*.55,c+h,l)),n.push(new Qe(.7,.12,.4).translate(o+f*.9,c+h-.08,l))}let s=o=>{let l=[],c=[],h=[];for(let d of o){let u=l.length/3;l.push(...d.attributes.position.array),c.push(...d.attributes.normal.array);for(let m of d.index.array)h.push(m+u)}let f=new xe;return f.setAttribute("position",new Wt(l,3)),f.setAttribute("normal",new Wt(c,3)),f.setIndex(h),f},r=new fe(s(e),Ge(new Fe({color:2764081,metalness:.6,roughness:.5})));r.castShadow=!0;let a=this.lampH=new fe(s(n),Ge(new Fe({color:8947848,emissive:16767392,emissiveIntensity:0})));for(let o of[r,a])o.frustumCulled=!1,this.g.add(o)}else this.lampH=null;if(this.lake){let[e,n,s,,r]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],a=new fe(new Sr(s*1.5,64).rotateX(-Math.PI/2),Ge(new Fe({color:401466,roughness:.07,metalness:0,envMapIntensity:1.5}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform sampler2D uBump;uniform float uTime;`).replace("#include <normal_fragment_maps>","{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}")}));a.position.set(e,r,n),this.g.add(a)}}farH(t,e){let n=this.FS,s=this.FN,r=(t/n+.5)*s-.5,a=(e/n+.5)*s-.5,o=Ue(Math.floor(r),0,s-2),l=Ue(Math.floor(a),0,s-2),c=Ue(r-o),h=Ue(a-l),f=this.F,d=l*s+o,u=f[d],m=f[d+1],v=f[d+s],x=f[d+s+1],p=(u*(1-c)+m*c)*(1-h)+(v*(1-c)+x*c)*h,y=this.spl(f,s,r,a)*.45+p*.55,_=Math.min(1,Math.hypot(m-u,v-u)/(n/s)*1.15),M=n/49152,A=(E,C)=>1-Math.abs(Mn(t/E+C,e/E-C)*2-1);return y+_*_*M*((A(310*M,3)-.5)*70+(A(140*M,9)-.5)*40*A(310*M,3)+(A(63*M,1)-.5)*16)}buildFar(){let t=this.FS,e=this.q.farn,n=new hs(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=t/e,a=this.hd;for(let d=0;d<s.count;d++){let u=s.getX(d),m=s.getZ(d),v=Math.max(Math.abs(u),Math.abs(m)),x;v<a-10?x=this.spl(this.H,this.N,(u+a)*this.k,(m+a)*this.k)-40-r*.6:(x=this.farH(u,m),v<a+r*1.3&&(x=Math.min(x,this.base(Ue(u,5-a,a-5),Ue(m,5-a,a-5)))-10)),s.setY(d,x)}n.computeVertexNormals();let o=new fe(n,this.fmat);o.frustumCulled=!1,this.g.add(o);let l=1024,c=new Float32Array(l*l),h=new Uint8Array(l*l*4),f=t/l;for(let d=0;d<l;d++)for(let u=0;u<l;u++)c[d*l+u]=this.farH((u+.5)*f-t/2,(d+.5)*f-t/2);for(let d=0;d<l;d++)for(let u=0;u<l;u++){let m=d*l+u,v=c[u?m-1:m],x=c[u<l-1?m+1:m],p=c[d?m-l:m],y=c[d<l-1?m+l:m],_=(v-x)/(2*f)*1.15,M=(p-y)/(2*f)*1.15,A=1/Math.hypot(_,1,M);h[m*4]=(_*A*.5+.5)*255,h[m*4+1]=(A*.5+.5)*255,h[m*4+2]=(M*A*.5+.5)*255,h[m*4+3]=255}ie.uNrmF.value?.dispose(),ie.uNrmF.value=Sa(h,l)}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let d=0;d<a;d++)for(let u=0;u<a;u++)o[d*a+u]=this.base(t.x+(u-1)*n,t.z+(d-1)*n);let l=o[a+1];for(let d=0;d<33;d++)for(let u=0;u<33;u++){let m=(d*33+u)*3,v=(d+1)*a+u+1;s[m]=u*n,s[m+1]=o[v]-l,s[m+2]=d*n;let x=o[v-1]-o[v+1],p=o[v-a]-o[v+a],y=1/Math.hypot(x,2*n,p);r[m]=x*y,r[m+1]=2*n*y,r[m+2]=p*y}let c=t.size*.05+1;this.ring.forEach((d,u)=>{let m=(1089+u)*3;for(let v=0;v<3;v++)s[m+v]=s[d*3+v],r[m+v]=r[d*3+v];s[m+1]-=c});let h=new xe;h.setAttribute("position",new Ie(s,3)),h.setAttribute("normal",new Ie(r,3)),h.setIndex(this.index),h.computeBoundingSphere();let f=new fe(h,this.mat);f.position.set(t.x,l,t.z),f.receiveShadow=!0,f.castShadow=t.size<=64,f.updateMatrixWorld(),f.matrixAutoUpdate=!1,f.visible=!1,t.mesh=f,this.g.add(f)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let c=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],h=!0;for(let f of c)f.mesh||(h=!1,s.push([o,f]));if(h||e>1e3){for(let f of c)r(f);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,c=r/o,h=a/o,f=this.S/e,d=new Float32Array(512*512);for(let u=0;u<512;u++)for(let m=0;m<512;m++){let v=m*2+.5,x=u*2+.5,p=n[(x|0)*e+(v|0)]+1.5,y=1,_=3;for(;_<420;){let M=v+c*_,A=x+h*_;if(M<0||A<0||M>=e||A>=e)break;let E=p+_*f*l-n[(A|0)*e+(M|0)];if(E<0&&(y=Math.min(y,Ue(1+E/(_*f*.035+2))),y<=0))break;_*=1.13}d[u*512+m]=y}this.sh=d,this.traceGI();for(let u=0;u<e;u++)for(let m=0;m<e;m++){let v=Ue(m/2-.25,0,510.9),x=Ue(u/2-.25,0,510.9),p=v|0,y=x|0,_=v-p,M=x-y,A=y*512+p;s[(u*e+m)*4+3]=255*((d[A]*(1-_)+d[A+1]*_)*(1-M)+(d[A+512]*(1-_)+d[A+513]*_)*M)}ie.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),c=new Float32Array(t*t),h=[];for(let d=0;d<8;d++)h.push([Math.cos(d*.7854+.2),Math.sin(d*.7854+.2)]);for(let d=0;d<t;d++)for(let u=0;u<t;u++){let m=(u+.5)*a,v=(d+.5)*a,x=n[(v|0)*e+(m|0)]+1,p=0,y=0;for(let[_,M]of h){let A=0,E=0,C=0;for(let S=2.5;S<170;S*=1.55){let T=m+_*S,R=v+M*S;if(T<0||R<0||T>=e||R>=e)break;let b=(n[(R|0)*e+(T|0)]-x)/(S*o);b>A&&(A=b,E=T,C=R)}let D=A*A/(1+A*A);p+=1-D,D>0&&(y+=D*s[(C>>1)*512+(E>>1)])}l[d*t+u]=p/8,c[d*t+u]=y/8}let f=(d,u,m)=>{let v=Ue(u/a-.5,0,t-1.001),x=Ue(m/a-.5,0,t-1.001),p=v|0,y=x|0,_=v-p,M=x-y,A=y*t+p;return(d[A]*(1-_)+d[A+1]*_)*(1-M)+(d[A+t]*(1-_)+d[A+t+1]*_)*M};for(let d=0;d<e;d++)for(let u=0;u<e;u++){let m=(d*e+u)*4;r[m+1]=Math.min(255,f(c,u,d)*255*1.6),r[m+3]=f(l,u,d)*255}ie.uNrm.value.needsUpdate=!0}initTrees(t){let e=()=>{let R=document.createElement("canvas");return R.width=R.height=256,R},n=e(),s=n.getContext("2d");s.lineCap="round";let r=(()=>{let R=77;return()=>(R=R*16807%2147483647)/2147483647})(),a=(R,b,I,P,N)=>{s.strokeStyle=`rgb(${18+N*26},${34+N*38},${26+N*22})`,s.lineWidth=1.7,s.beginPath(),s.moveTo(R,b),s.lineTo(R+Math.cos(I)*P,b+Math.sin(I)*P),s.stroke()},o=(R,b,I,P)=>{s.strokeStyle="#2b2118",s.lineWidth=2,s.beginPath(),s.moveTo(R,b),s.lineTo(R+Math.cos(I)*P,b+Math.sin(I)*P),s.stroke();for(let N=0;N<P;N+=1.5){let F=R+Math.cos(I)*N,W=b+Math.sin(I)*N;for(let k of[-1,1])a(F,W,I+k*(.75+r()*.4),7+r()*6,r())}};s.strokeStyle="#33261a",s.lineWidth=5,s.beginPath(),s.moveTo(128,254),s.lineTo(128,16),s.stroke();for(let R=246;R>14;R-=11)for(let b of[-1,1]){let I=Math.min(112,(R+8)*.62)*(.75+r()*.3)*(R>215?.6:1);o(128,R,-Math.PI/2+b*(.95+r()*.15),I)}s.globalCompositeOperation="source-atop";for(let R=0;R<420;R++){let b=r()*256,I=r()*256,P=4+r()*13,N=s.createRadialGradient(b,I,0,b,I,P);N.addColorStop(0,`rgba(236,243,250,${.55+r()*.4})`),N.addColorStop(1,"rgba(236,243,250,0)"),s.fillStyle=N,s.fillRect(b-P,I-P,2*P,2*P)}let l=new Us(n);l.colorSpace=cn,l.anisotropy=8;let c=[],h=[],f=[],d=[],u=[],m=(R,b,I,P,N,F,W)=>{let k=c.length/3;for(let H of[R,b,I,P])c.push(H.x,H.y,H.z);for(let H=0;H<4;H++)h.push(N[H].x,N[H].y,N[H].z),d.push(...W);f.push(...F),u.push(k,k+1,k+2,k+2,k+1,k+3)},v=(R,b,I)=>new z(R,b,I);for(let R=0;R<6;R++){let b=R/6*6.283,I=(R+1)/6*6.283,P=.0135;m(v(Math.cos(b)*P,-.08,Math.sin(b)*P),v(Math.cos(I)*P,-.08,Math.sin(I)*P),v(Math.cos(b)*.003,.96,Math.sin(b)*.003),v(Math.cos(I)*.003,.96,Math.sin(I)*.003),[v(Math.cos(b),0,Math.sin(b)),v(Math.cos(I),0,Math.sin(I)),v(Math.cos(b),0,Math.sin(b)),v(Math.cos(I),0,Math.sin(I))],[.49,.02,.51,.02,.49,.5,.51,.5],[.45,.33,.25])}let x=19;for(let R=0;R<x;R++){let b=R/(x-1),I=.11+b*.845+(r()-.5)*.02,P=(.185*Math.pow(1-b,.72)*(b<.12?.72:1)+.02)*(.62+r()*.62),N=Math.round(6.4-b*2+r()*1.4);for(let F=0;F<N;F++){let W=(F+r()*.5)/N*6.283+R*2.4,k=Math.cos(W),H=Math.sin(W),J=P*.5,it=P*(.55-b*.62+r()*.12),lt=P*(.62+r()*.72),ht=-H*J,V=k*J,tt=(r()-.5)*.03,ut=v(k*.004,I,H*.004),st=v(k*lt*.55,I-it*.35,H*lt*.55),dt=v(k*lt,I-it,H*lt),ft=v(ht,tt,V),rt=v(k*.4,.8,H*.4).normalize(),wt=v(k*.75,.6,H*.75).normalize(),pt=.5+.5*b,Lt=[pt*.55,pt*.55,pt*.55],B=v(0,-J*.38,0),It=(Mt,U)=>[Mt.clone().addScaledVector(ft,U).add(B.clone().multiplyScalar(U)),Mt.clone(),Mt.clone().addScaledVector(ft,-U).add(B.clone().multiplyScalar(U))],Ot=It(ut,.8),Jt=It(st,1),Et=It(dt,.9),se=c.length/3;[[Ot,0,rt,Lt],[Jt,.5,wt,[.85*pt+.15,.85*pt+.15,.85*pt+.15]],[Et,1,wt,[1.15,1.15,1.15]]].forEach(([Mt,U,w,Y])=>Mt.forEach((Z,ct)=>{c.push(Z.x,Z.y,Z.z),h.push(w.x,w.y,w.z),f.push(ct/2,U),d.push(...Y)}));for(let Mt=0;Mt<2;Mt++)for(let U=0;U<2;U++){let w=se+Mt*3+U;u.push(w,w+3,w+1,w+1,w+3,w+4)}}}let p=new xe;p.setAttribute("position",new Wt(c,3)),p.setAttribute("normal",new Wt(h,3)),p.setAttribute("uv",new Wt(f,2)),p.setAttribute("color",new Wt(d,3)),p.setIndex(u);let y=256,_=new Ke(y,y*2,{generateMipmaps:!0,minFilter:wi}),M=new Ds,A=new ei({map:l,vertexColors:!0,alphaTest:.3,side:Pe}),E=new fe(p,A);M.add(E);let C=new us(-.26,.26,1,-.02,.1,10);C.position.z=5;let D=t.getClearColor(new Ft),S=t.getClearAlpha();t.setClearColor(2767412,0),t.setRenderTarget(_),t.clear(),t.render(M,C),t.setRenderTarget(null),t.setClearColor(D,S),this.nearMat=Ge(new Fe({alphaToCoverage:!this.q.L?.ssr,map:l,vertexColors:!0,alphaTest:.38,side:Pe,roughness:.85}),R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}`).replace("#include <project_vertex>","#include <project_vertex>"),R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}").replace("#include <common>",`#include <common>
uniform float uNear;`)}),this.near=new Xn(p,this.nearMat,this.q.near),this.near.castShadow=!0,this.near.receiveShadow=!0,this.near.frustumCulled=!1,this.near.userData.keep=1,this.near.customDepthMaterial=new fs({depthPacking:Ar,map:l,alphaTest:.38,side:Pe});let T=new hs(1,1,1,1);this.pg=T,this.bbMat=Ge(new Fe({alphaToCoverage:!this.q.L?.ssr,map:_.texture,alphaTest:.33,roughness:.9,side:Pe}),R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;`).replace("#include <beginnormal_vertex>","vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);").replace("#include <begin_vertex>","float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;"),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;uniform float uNear;`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;`)}),this.bbD=new fs({depthPacking:Ar,map:_.texture,alphaTest:.33,side:Pe}),this.bbD.onBeforeCompile=R=>{Object.assign(R.uniforms,ie),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;`).replace("#include <begin_vertex>","vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;")},this.nearPos=new z(1e9,0,0)}cell(t,e){let n=t*64+e,s=this.cells.get(n);if(s)return s;let r=128,a=-this.hd+t*r,o=-this.hd+e*r,l=this.q.tstep,c=Math.floor(r/l),h=[],f=-1e9,d=1e9;for(let u=0;u<c;u++)for(let m=0;m<c;m++){let v=t*c+m,x=e*c+u,p=a+(m+.15+En(v,x,1)*.7)*l,y=o+(u+.15+En(v,x,2)*.7)*l,_=this.samp(this.mf,p,y);if(_<.1||En(v,x,3)>_*(.35+.75*Mn(p/34,y/34)))continue;let M=this.N,A=Ue((p+this.hd)/this.S*M|0,0,M-1),E=Ue((y+this.hd)/this.S*M|0,0,M-1);if(this.clr[E*M+A]||this.mp[E*M+A]>60)continue;let C=this.grad(p,y);if(C[0]*C[0]+C[1]*C[1]>1.3)continue;let D=this.base(p,y),S=Ue((ie.uTreeY.value-D)/220+.35,.35,1);h.push(p,D-.15,y,(6+En(v,x,4)**1.5*13)*S),f=Math.max(f,D),d=Math.min(d,D)}if(s={a:new Float32Array(h),n:h.length/4,mesh:null},s.n){let u=new ul;u.index=this.pg.index,u.setAttribute("position",this.pg.attributes.position),u.setAttribute("normal",this.pg.attributes.normal),u.setAttribute("uv",this.pg.attributes.uv),u.setAttribute("ins",new wr(s.a,4)),u.instanceCount=s.n,u.boundingSphere=new qn(new z(a+64,(f+d)/2+8,o+64),100+(f-d)/2);let m=new fe(u,this.bbMat);m.receiveShadow=!1,m.castShadow=!0,m.customDepthMaterial=this.bbD,m.matrixAutoUpdate=!1,this.g.add(m),s.mesh=m}return this.cells.set(n,s),s}updateTrees(t){if(!this.near)return;this.near.parent||this.g.add(this.near);let e=this.q.far,n=128,s=this.S/n,r=(t.x+this.hd)/n,a=(t.z+this.hd)/n,o=Math.ceil(e/n),l=0,c=this.boot?1e9:2,h=[];for(let f=0;f<s;f++)for(let d=0;d<s;d++){let u=Math.hypot(d+.5-r,f+.5-a)*n,m=d*64+f,v=this.cells.get(m);u<e?v?v.mesh&&(v.mesh.visible=!0,v.mesh.geometry.instanceCount=u>700?Math.ceil(v.n*.6):v.n):h.push([u,d,f]):v?.mesh&&(v.mesh.visible=!1)}h.sort((f,d)=>f[0]-d[0]);for(let[,f,d]of h){if(l++>=c)break;this.cell(f,d)}if(this.nearPos.distanceTo(t)>6||l){this.nearPos.copy(t);let f=[],d=ie.uNear.value+7;for(let _=Math.floor(a-1);_<=a+1;_++)for(let M=Math.floor(r-1);M<=r+1;M++){if(M<0||_<0||M>=s||_>=s)continue;let A=this.cells.get(M*64+_);if(A)for(let E=0;E<A.n;E++){let C=Math.hypot(A.a[E*4]-t.x,A.a[E*4+2]-t.z);C<d&&f.push([C,A.a,E*4])}}f.sort((_,M)=>_[0]-M[0]);let u=new Zt,m=new pe,v=new z(0,1,0),x=new z,p=new z,y=Math.min(f.length,this.q.near);for(let _=0;_<y;_++){let[,M,A]=f[_],E=M[A+3];m.setFromAxisAngle(v,M[A]*7.3),u.compose(x.set(M[A],M[A+1],M[A+2]),m,p.set(E*1.05,E,E*1.05)),this.near.setMatrixAt(_,u)}this.near.count=y,this.near.instanceMatrix.needsUpdate=!0}}hitTree(t,e,n,s){let r=Math.floor((t+this.hd)/128),a=Math.floor((n+this.hd)/128);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.cells.get(o*64+l);if(!c||o<0||l<0)continue;let h=c.a;for(let f=0;f<h.length;f+=4){let d=h[f]-t,u=h[f+2]-n;if(d*d+u*u<s*s&&e<h[f+1]+h[f+3]*.75)return[d,u]}}return null}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),c=r*o+a*l,h=-r*l+a*o;if(Math.abs(c)<s[2]/2+.3&&Math.abs(h)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildVillage(){let t=[],e=[],n=[],s=[],r=[],a=u=>new Ft(u).toArray(),o=[7029798,8213040,4993568,9071178,13616306,12102296].map(a),l=[.93,.95,.98],c=(u,m,v,x)=>{let p=t.length/3,y=new z(...u[1]).sub(new z(...u[0])),_=new z(...u[3]).sub(new z(...u[0])),M=y.cross(_).normalize();for(let A of u)t.push(...A),e.push(M.x,M.y,M.z),n.push(...m);s.push(0,0,v,0,v,x,0,x),r.push(p,p+1,p+2,p,p+2,p+3)};if(this.b.forEach((u,m)=>{let[v,x,p,y,_,M]=u;M||(M=Math.min(p,y)>25?10:6.5);let A=Math.cos(_),E=Math.sin(_),C=(ft,rt,wt)=>[v+ft*A-rt*E,wt,x+ft*E+rt*A],D=1e9,S=-1e9;for(let[ft,rt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let wt=C(ft*p/2,rt*y/2,0),pt=this.base(wt[0],wt[2]);D=Math.min(D,pt),S=Math.max(S,pt)}let T=D-1,R=Math.max(D+M,S+2.6),b=o[Math.floor(En(m,3)*6)],I=p/2,P=y/2,N=p>=y,F=Math.min((N?y:p)*.28,6);u.top=R+F;let W=R-T,k=C(-I,-P,T),H=C(I,-P,T),J=C(I,P,T),it=C(-I,P,T),lt=ft=>[ft[0],R,ft[2]];c([H,k,lt(k),lt(H)],b,p,W),c([J,H,lt(H),lt(J)],b,y,W),c([it,J,lt(J),lt(it)],b,p,W),c([k,it,lt(it),lt(k)],b,y,W);let ht=.9,V=R-.25,tt=R+F,ut=.45,st=(ft,rt)=>{let wt=(pt,Lt,B)=>C(pt,Lt,B+ft);if(N){let pt=I+ht,Lt=P+ht;c([wt(pt,-Lt,V),wt(-pt,-Lt,V),wt(-pt,0,tt),wt(pt,0,tt)],rt,0,0),c([wt(-pt,Lt,V),wt(pt,Lt,V),wt(pt,0,tt),wt(-pt,0,tt)],rt,0,0)}else{let pt=P+ht,Lt=I+ht;c([wt(-Lt,-pt,V),wt(-Lt,pt,V),wt(0,pt,tt),wt(0,-pt,tt)],rt,0,0),c([wt(Lt,pt,V),wt(Lt,-pt,V),wt(0,-pt,tt),wt(0,pt,tt)],rt,0,0)}};st(0,[.13,.1,.08]),st(ut,l);let dt=(ft,rt,wt,pt)=>{c([ft,rt,wt,wt],pt,0,0)};if(N)for(let ft of[-1,1]){let rt=C(ft*I,-P,R),wt=C(ft*I,P,R),pt=C(ft*I,0,tt);ft>0?dt(wt,rt,pt,b):dt(rt,wt,pt,b)}else for(let ft of[-1,1]){let rt=C(-I,ft*P,R),wt=C(I,ft*P,R),pt=C(0,ft*P,tt);ft>0?dt(rt,wt,pt,b):dt(wt,rt,pt,b)}if(N)for(let ft of[-1,1]){let rt=C(-I-ht,ft*(P+ht),V),wt=C(I+ht,ft*(P+ht),V),pt=Lt=>[Lt[0],Lt[1]+ut,Lt[2]];ft>0?c([rt,wt,pt(wt),pt(rt)],l,0,0):c([wt,rt,pt(rt),pt(wt)],l,0,0)}else for(let ft of[-1,1]){let rt=C(ft*(I+ht),-P-ht,V),wt=C(ft*(I+ht),P+ht,V),pt=Lt=>[Lt[0],Lt[1]+ut,Lt[2]];ft>0?c([wt,rt,pt(rt),pt(wt)],l,0,0):c([rt,wt,pt(wt),pt(rt)],l,0,0)}}),!t.length)return;let h=new xe;h.setAttribute("position",new Wt(t,3)),h.setAttribute("normal",new Wt(e,3)),h.setAttribute("color",new Wt(n,3)),h.setAttribute("wuv",new Wt(s,2)),h.setIndex(r);let f=Ge(new Fe({vertexColors:!0,roughness:.85,side:Pe}),u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=wuv;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}`)}),d=new fe(h,f);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,this.g.add(d)}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let y of this.lifts){let _=y.c||"",M=_=="cable_car",A=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(_);if(/magic|rope|zip|goods/.test(_))continue;let E=[];if(this.each(y.p,8,(I,P)=>E.push([I,P])),E.length<8)continue;let C=M?60:A?8:12,D=M?22:A?6:11,S=[];for(let I=0;I<E.length;I+=C)S.push(I);S[S.length-1]!=E.length-1&&S.push(E.length-1);let T=S.map(I=>this.base(...E[I])+D),R=[];for(let I=0;I<S.length-1;I++){let P=S[I],N=S[I+1],F=0;for(let W=P;W<=N;W++){let k=(W-P)/(N-P);F=Math.max(F,this.base(...E[W])+5-(T[I]*(1-k)+T[I+1]*k-k*(1-k)*(N-P)*.35))}T[I]+=F*.5,T[I+1]+=F*.6}for(let I=0;I<S.length-1;I++){let P=S[I],N=S[I+1];for(let F=P;F<N;F++){let W=(F-P)/(N-P);R.push(new z(E[F][0],T[I]*(1-W)+T[I+1]*W-W*(1-W)*(N-P)*.35,E[F][1]))}}if(!M){let I=R.length,P=A?3.7:3;for(let N=0;N<6;N++){let F=$n(0,6,N);for(let W of[N,I-1-N]){let k=R[W],H=this.base(k.x,k.z)+P;k.y=H+(k.y-H)*F}}T[0]=this.base(...E[0])+P+.3,T[T.length-1]=this.base(...E[E.length-1])+P+.3}S.forEach((I,P)=>{let N=Math.min(I,E.length-2),F=Math.atan2(E[N+1][0]-E[N][0],E[N+1][1]-E[N][1]),W=this.base(...E[I]);t.push([E[I][0],W,E[I][1],T[P]-W,F,A])});let b=M?4:2.2;for(let I of[-1,1])for(let P=0;P<R.length-1;P++){let N=R[P],F=R[P+1],W=F.x-N.x,k=F.z-N.z,H=Math.hypot(W,k)||1;e.push(N.x+k/H*b*I,N.y,N.z-W/H*b*I,F.x+k/H*b*I,F.y,F.z-W/H*b*I)}A?this.tl.push({path:R,wd:b,len:R.length,n:Math.floor(R.length/2.2)}):this.lf.push({path:R,wd:b,gap:M?1e4:/chair/.test(_)?3:8,cabin:!/chair/.test(_),len:R.length})}if(!t.length)return;let n=Ge(new Fe({color:8226188,metalness:.7,roughness:.45})),s=new Xn(new ii(.28,.45,1,10),n,t.length*2),r=new Xn(new Qe(5.4,.35,.5),n,t.length),a=new Zt,o=new pe,l=new z(0,1,0);t.forEach((y,_)=>{o.setFromAxisAngle(l,y[4]);for(let M of[0,1]){let A=y[5]?M?2.55:-2.55:0,E=y[5]?.5:1;a.compose(new z(y[0]+Math.cos(y[4])*A,y[1]+y[3]/2-1+(M&&!y[5]?-500:0),y[2]-Math.sin(y[4])*A),o,new z(E,y[3]+2.4,E)),s.setMatrixAt(_*2+M,a)}a.compose(new z(y[0],y[1]+y[3]+.2,y[2]),o,new z(1,1,1)),r.setMatrixAt(_,a)});for(let y of[s,r])y.frustumCulled=!1,y.castShadow=!0,this.g.add(y);this.towers=t;let c=new xe;c.setAttribute("position",new Wt(e,3));let h=new Ko(c,Ge(new pa({color:1711392})));h.frustumCulled=!1,this.g.add(h);let f=y=>{let _=[],M=[],A=[],E=[];for(let[D,S]of y){let T=_.length/3,R=new Ft(S);_.push(...D.attributes.position.array),M.push(...D.attributes.normal.array);for(let b=0;b<D.attributes.position.count;b++)A.push(R.r,R.g,R.b);for(let b of D.index.array)E.push(b+T)}let C=new xe;return C.setAttribute("position",new Wt(_,3)),C.setAttribute("normal",new Wt(M,3)),C.setAttribute("color",new Wt(A,3)),C.setIndex(E),C},d=(y,_,M,A,E,C)=>new Qe(y,_,M).translate(A,E,C),u=f([[d(.08,1.9,.08,0,-.95,0),3355443],[d(1.75,.75,1.9,0,-3.35,0),12855324],[d(1.7,1,1.85,0,-2.5,0),791576],[d(1.8,.14,1.95,0,-1.95,0),15331058]]),m=f([[d(.09,1.35,.09,0,-.7,0),9080982],[d(.34,.3,.26,0,-.08,0),6120296],[d(2.5,.1,.1,0,-1.38,-.02),9080982],[d(.08,1.35,.08,-1.22,-2,-.05),9080982],[d(.08,1.35,.08,1.22,-2,-.05),9080982],[d(2.4,.1,.52,0,-2.62,.1),1447964],[d(2.4,.62,.09,0,-2.24,-.17),1447964],[d(2.5,.06,.06,0,-2.3,.42),9080982],[d(.06,.06,.62,-1.22,-2.3,.12),9080982],[d(.06,.06,.62,1.22,-2.3,.12),9080982],[d(.05,.62,.05,0,-2.66,.5),9080982],[d(1.5,.05,.05,0,-2.98,.52),9080982]]),v=Ge(new Fe({vertexColors:!0,roughness:.3,metalness:.2}));this.tl.length&&(this.tb=new Xn(f([[d(.05,3.6,.05,0,-1.8,0),15250432],[d(.26,.34,.26,0,-.25,0),2105893],[d(1.15,.07,.07,0,-3.6,0),2105893]]),v,this.tl.reduce((y,_)=>y+_.n*2,0)),this.tb.frustumCulled=!1,this.tb.castShadow=!0,this.g.add(this.tb));let x=0,p=0;for(let y of this.lf){let _=Math.min(70,Math.max(1,Math.floor(y.len/y.gap)));y.n=_,y.cabin?x+=_*2:p+=_*2}this.cab=new Xn(u,v,Math.max(1,x)),this.chr=new Xn(m,v,Math.max(1,p));for(let y of[this.cab,this.chr])y.frustumCulled=!1,y.castShadow=!0,this.g.add(y)}liftPos(t,e,n,s){let r=ie.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],c=t.path[o+1],h=c.x-l.x,f=c.z-l.z,d=Math.hypot(h,f)||1,u=new z().lerpVectors(l,c,a-o);return u.x+=f/d*t.wd*n,u.z-=h/d*t.wd*n,{p:u,yaw:Math.atan2(h*n,f*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let c=this.liftPos(a,l,o,r),h=c.p.y-(r?3.6:2.55)-t.y;if(c.left<8||h>2.2||h<-2)continue;let f=Math.hypot(c.p.x-t.x,c.p.z-t.z);f<n&&(n=f,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let c=0,h=new Zt,f=new pe,d=new z(0,1,0),u=new z(1,1,1),m=ie.uTime.value*.42;for(let v of this.tl)for(let x=0;x<v.n;x++)for(let p of[-1,1]){let y=((x/v.n*(v.len-2)+m*p)%(v.len-2)+v.len-2)%(v.len-2),_=y|0,M=v.path[_],A=v.path[_+1],E=A.x-M.x,C=A.z-M.z,D=Math.hypot(E,C)||1,S=new z().lerpVectors(M,A,y-_);S.x+=C/D*v.wd*p,S.z-=E/D*v.wd*p,f.setFromAxisAngle(d,Math.atan2(E*p,C*p)),h.compose(S,f,u),this.tb.setMatrixAt(c++,h)}this.tb.instanceMatrix.needsUpdate=!0}let n=new Zt,s=new pe,r=new z(0,1,0),a=new z(1,1,1),o=new z,l=ie.uTime.value*.5;for(let c of this.lf)for(let h=0;h<c.n;h++)for(let f of[-1,1]){let d=((h/c.n*(c.len-2)+l*f)%(c.len-2)+c.len-2)%(c.len-2),u=d|0,m=c.path[u],v=c.path[u+1],x=v.x-m.x,p=v.z-m.z,y=Math.hypot(x,p)||1;o.lerpVectors(m,v,d-u),o.x+=p/y*c.wd*f,o.z-=x/y*c.wd*f,s.setFromAxisAngle(r,Math.atan2(x*f,p*f)),n.compose(o,s,a),c.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};var _p="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Mp=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,bl=class extends Yn{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new Ke(4,4,{count:2,type:An,depthBuffer:!1}),this.black=new ds(new Uint8Array([255,255,255,255]),1,1),this.black.needsUpdate=!0;let n=()=>({tD:{value:null},tC:{value:null},P:{value:new Zt},uR:{value:new bt}});this.a=new Oe({glslVersion:ha,depthTest:!1,depthWrite:!1,defines:{AO:e.ao,VOL:e.vol},uniforms:{...n(),...ie,VI:{value:new Zt},sV:{value:new z},cam:{value:new z},S0:{value:null},S1:{value:null},M0:{value:new Zt},M1:{value:new Zt},uDen:{value:.001},uVC:{value:new Ft}},vertexShader:_p,fragmentShader:Mp+`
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
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`}),this.b=new Oe({glslVersion:ha,depthTest:!1,depthWrite:!1,defines:{SSR:e.ssr},uniforms:{...n(),t0:{value:null},t1:{value:null},hR:{value:new bt},uK:{value:1}},vertexShader:_p,fragmentShader:Mp+`
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`}),this.q=new ms(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let l of[r,a])l.tD.value=n.depthTexture,l.tC.value=n.texture,l.P.value.copy(s.projectionMatrix);r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.VI.value.copy(s.matrixWorld),r.cam.value.copy(s.position),r.sV.value.copy(ie.uSun.value).transformDirection(s.matrixWorldInverse);let o=this.lights;r.S0.value=o[0].shadow.map?.texture||this.black,r.S1.value=o[1].shadow.map?.texture||this.black,r.M0.value.copy(o[0].shadow.matrix),r.M1.value.copy(o[1].shadow.matrix),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.textures[0],a.t1.value=this.rt.textures[1],this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var Ru={blending:fu,blendSrc:oa,blendDst:la,blendSrcAlpha:du,blendDstAlpha:pu},qt=(i,t,e)=>new z(i,t,e),Cu=(i,t=0,e=1)=>i<t?t:i>e?e:i,ks=.185,Ta=.095,Lr=[["hips",qt(0,.9,0),qt(0,1.12,0),qt(0,0,1)],["chest",qt(0,1.12,0),qt(0,1.46,0),qt(0,0,1)],["head",qt(0,1.5,0),qt(0,1.72,0),qt(0,0,1)]];for(let i of[1,-1])Lr.push(["ua",qt(ks*i,1.42,0),qt((ks+.2)*i,1.21,0),qt(0,0,1)],["la",qt((ks+.2)*i,1.21,0),qt((ks+.385)*i,1.025,.02),qt(0,0,1)],["ha",qt((ks+.385)*i,1.025,.02),qt((ks+.47)*i,.94,.03),qt(0,0,1)],["th",qt(Ta*i,.9,0),qt((Ta+.025)*i,.5,.02),qt(0,0,1)],["sh",qt((Ta+.025)*i,.5,.02),qt((Ta+.03)*i,.1,-.01),qt(0,0,1)]);var Sp=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new Zt().makeBasis(n,s,e)},Hy=Lr.map(i=>Sp(i[2].clone().sub(i[1]),i[3]).invert()),Tp={};async function Ap(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new xe,l=new Int16Array(t,s+a.p,a.nv*3),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;o.setAttribute("position",new Ie(c,3)),o.setAttribute("normal",new Ie(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new Ie(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new Ie(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new Ie(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new Ie(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}Tp[i]=r}))}var Sl=[1052948,3816771,9278104,15657696,7031349,12159573,8134436,13647914,15239470,15319610,5008188,2050618,2781071,2047898,5913478,14256808],Ea={gear:["Skis","Snowboard"],top:["Hoodie","Knit","Tee and thermal"],pants:["Cargo","Denim","Camo","Cord"],head:["Beanie","Helmet","No hat"],eye:["Shades","Goggles","None"],skis:["Black","Stripes","Flame","Wood"]},Tl=[{n:"Blackout",top:0,tc:0,ac:3,pants:1,pc:12,head:0,hc:0,eye:0,skis:0},{n:"Woodland",top:0,tc:0,ac:9,pants:2,pc:10,head:0,hc:10,eye:0,skis:0},{n:"Knitwear",top:1,tc:2,ac:3,pants:0,pc:4,head:0,hc:12,eye:2,skis:1},{n:"Skate dad",top:2,tc:1,ac:3,pants:1,pc:13,head:2,hc:4,eye:0,skis:3},{n:"Contest",top:0,tc:7,ac:0,pants:0,pc:0,head:1,hc:3,eye:1,skis:2},{n:"Lavender",top:0,tc:14,ac:3,pants:3,pc:5,head:0,hc:9,eye:0,skis:1}];function bp(i){let e=i?1.56:1.78,n=[],s=[],r=[],a=[];for(let c=0;c<=44;c++){let h=c/44,f=(h-.47)*e,d=Math.abs(h-.5)*2,u=i?.124+.026*d*d:.053+.013*d*d;u*=Math.pow(Cu(Math.min(h,1-h)/(i?.13:.075)),.5)*.96+.04;let m=Math.max(0,(h-.84)/.16),v=Math.max(0,(.16-h)/.16),x=.15*Math.pow(m,1.9)+.145*Math.pow(v,1.9)+.012*(1-d*d);for(let[p,y]of[[-1,1],[1,1],[1,-1],[-1,-1]])n.push(p*u,x+(y>0?.014:0),f),r.push(p*.5+.5,y>0?h:-1)}let o=[];for(let c=0;c<44;c++)for(let h=0;h<4;h++){let f=c*4+h,d=c*4+(h+1)%4,u=f+4,m=d+4;a.push(f,u,d,d,u,m)}let l=new xe;return l.setAttribute("position",new Wt(n,3)),l.setAttribute("uv",new Wt(r,2)),l.setIndex(a),l=l.toNonIndexed(),l.computeVertexNormals(),l}var Eu=null;function Gy(){if(Eu)return Eu;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),Eu=new Us(i)}var wp=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},Dr=class{constructor(t=0,e=!1){let n=Tp[e?"rider_lo":"rider"];this.root=new gn,this.bones=Lr.map(()=>{let D=new da;return this.root.add(D),D});let s=Lr.map(D=>new Zt().makeTranslation(-D[1].x,-D[1].y,-D[1].z));this.uj={value:new Ft},this.up={value:new Ft},this.ua={value:new Ft},this.uf={value:0},this.us={value:new bt};let r=Ge(new Fe({roughness:.8,envMapIntensity:.95}),D=>{wp(".6",!0,"uniform vec3 cJ,cP,cA;uniform vec2 uSty;uniform sampler2D tBack;")(D),Object.assign(D.uniforms,{cJ:this.uj,cP:this.up,cA:this.ua,uFlap:this.uf,uSty:this.us,tBack:{value:Gy()}}),D.fragmentShader=D.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   normal=normalize(normal+vec3((b1.xy-.5)*.20+(wv.xy-.5)*.22,0.)+bn*.55*(1.-glove)*smoothstep(9.,2.5,length(vViewPosition)));}`)}),a=this.body=new Yo(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new $o(this.bones,s),new Zt);let o={value:0},l=(D,S=.5,T=0,R=".25")=>Ge(new Fe({color:D,roughness:S,metalness:T}),b=>{wp(R,!1)(b),b.uniforms.uFlap=o}),c=(D,S=.5,T=0)=>Ge(new Fe({color:D,roughness:S,metalness:T}));this.accent=l(16777215,.55),this.acc2=c(16777215,.35);let h=(D,S,T,R=0,b=0,I=0)=>{let P=new fe(S,T);return P.position.set(R,b,I),P.castShadow=!0,P.receiveShadow=!0,D.add(P),P},f=this.head=new gn;this.root.add(f);let d=l(1184534,.55),u=c(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let m=l(16742946,.05,1),v=l(723725,.08,.6);m.envMapIntensity=1.7,v.envMapIntensity=1.4,this.skin=l(12156767,.55,0,".4"),this.hair=l(3810327,.75,0,".5"),this.knit=l(2236962,.95,0,".8");let x=this.hm={};for(let[D,S]of[["face",this.skin],["hair",this.hair],["beanie",this.knit],["helmet",this.helm],["pads",d],["buff",this.buff],["strap",this.accent],["frame",d],["lens",m],["shades",v]])x[D]=h(f,n[D],S);this.flex={value:new bt},this.fv=new bt,this.skis=[],this.boots=[],this.skP=[],this.bdP=[];let p=document.createElement("canvas");p.width=64,p.height=1024,this.cv=p,this.skTex=new Us(p),this.skTex.colorSpace=cn,this.skTex.anisotropy=8,this.flex={value:new bt},this.fv=new bt;let y=Ge(new Fe({map:this.skTex,roughness:.5}),D=>{D.uniforms.uFx=this.flex,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uFx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}`)}),_=bp(1),M=bp(),A=this.boot=l(2303531,.34),E=l(12830925,.28,.95),C=c(12107202,.3,.9);for(let D of[1,-1]){let S=new gn;this.root.add(S);let T=S.children.length;h(S,M,y),h(S,new Qe(.062,.016,.34),u,0,.026,-.01),h(S,new xa(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),h(S,new Qe(.046,.03,.06),u,0,.04,.196),h(S,new Qe(.05,.026,.05),C,0,.066,.15),h(S,new xa(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),h(S,new Qe(.046,.05,.058),u,0,.046,-.196),h(S,new Qe(.03,.018,.085),u,0,.102,-.205).rotation.x=.35;for(let b=T;b<S.children.length;b++)this.skP.push(S.children[b]);if(D>0){this.bdP.push(h(S,_,y));for(let b of[-1,1]){this.bdP.push(h(S,new Qe(.2,.022,.14),u,0,.036,b*.25));let I=h(S,new al(.085,.012,6,14,Math.PI*1.15),u,.055,.12,b*.25);I.rotation.set(0,Math.PI/2,.2),this.bdP.push(I)}}let R=new gn;this.root.add(R),h(R,n.shell,A),h(R,n.sole,d),h(R,n.buckle,E),this.boots.push(R),this.skis.push(S)}this.poles=[1,-1].map(()=>{let D=new gn;return this.root.add(D),h(D,new ii(.008,.005,1.12,8).translate(0,-.5,0),C),h(D,new ii(.015,.013,.13,10),u,0,.02,0),h(D,new ii(.043,.03,.012,14),this.acc2,0,-.97,0),D}),this.pose=null,this.setFit(t),this.hv=[qt(0,0,0),qt(0,0,0)]}setFit(t){this.bd=t.gear==1;for(let h of this.skP)h.visible=!this.bd;for(let h of this.bdP)h.visible=this.bd;for(let h of this.poles)h.visible=!this.bd;let e=h=>Sl[h];this.uj.value.set(e(t.tc)),this.up.value.set(e(t.pc)),this.ua.value.set(e(t.ac)),this.us.value.set(t.top,t.pants),this.knit.color.set(e(t.hc)),this.helm.color.set(e(t.hc)),this.hair.color.set(t.head==2?e(t.hc):2890256),this.accent.color.set(e(t.ac)),this.acc2.color.set(2764082),this.buff.color.set(e(t.pc)).lerp(new Ft(2236962),.4);let n=this.hm;n.beanie.visible=t.head==0,n.helmet.visible=n.pads.visible=t.head==1,n.hair.visible=t.head!=1,n.buff.visible=t.head==1,n.shades.visible=t.eye==0,n.frame.visible=n.lens.visible=n.strap.visible=t.eye==1;let s=t.head==1?1:t.head==0?.945:.86;n.strap.scale.set(s,1,s),n.strap.position.y=0;let r=this.cv.getContext("2d"),a=64,o=1024,l=(h,f,d)=>{r.fillStyle=d,r.fillRect(0,h,a,f)};l(0,o,"#0c0d0f");let c=(h,f,d=44)=>{r.save(),r.translate(47,f),r.rotate(-Math.PI/2),r.font=`900 ${d}px Fam,Arial`,r.fillStyle=h,r.fillText("FALL LINE",0,0),r.restore()};if(t.skis==0)l(0,60,"#e9e7e0"),l(o-60,60,"#e9e7e0"),c("#e9e7e0",930),r.fillStyle="#e9e7e0",r.beginPath(),r.moveTo(6,190),r.lineTo(26,120),r.lineTo(35,145),r.lineTo(42,130),r.lineTo(58,190),r.lineTo(47,190),r.lineTo(40,162),r.lineTo(33,176),r.lineTo(26,152),r.lineTo(16,190),r.fill();else if(t.skis==1){r.fillStyle="#f2f1ec";for(let h of[6,24,42])r.fillRect(h,0,10,o);l(430,190,"#0c0d0f")}else if(t.skis==2){let h=r.createLinearGradient(0,0,0,420);h.addColorStop(0,"#ffd23f"),h.addColorStop(.5,"#ff5a1f"),h.addColorStop(1,"#0c0d0f"),l(0,420,h),r.fillStyle="#0c0d0f";for(let f=0;f<7;f++)r.beginPath(),r.moveTo(f*11-6,430),r.quadraticCurveTo(f*11+3,250,f*11+1+f%2*4,120+f%3*50),r.quadraticCurveTo(f*11+7,270,f*11+9,430),r.fill();c("#ff5a1f",930)}else{l(0,o,"#b98a55"),r.strokeStyle="#7d5630",r.lineWidth=1.4;for(let h=0;h<13;h++)r.beginPath(),r.moveTo(h*5.4,0),r.bezierCurveTo(h*5.4+9,300,h*5.4-9,640,h*5.4+3,o),r.stroke();c("#2a1a0e",930)}this.skTex.needsUpdate=!0}static P(t={}){return{by:0,abs:0,c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e,n=1/60){if(t.raw)return this.pose=t,this.apply(t);let s=this.pose||(this.pose=JSON.parse(JSON.stringify(t))),r=this.pv||(this.pv={}),a=Math.max(1,Math.ceil(n*120)),o=n/a,l=(c,h,f,d,u)=>{let m=h.id,v=c[h.k],x=r[m]||0;for(let p=0;p<a;p++)x+=((f-v)*d*d-2*u*d*x)*o,v+=x*o;r[m]=x,c[h.k]=v};for(let c in t){let h=c=="L"||c=="R"?[15,.52]:c=="tw"||c=="head"?[13,.62]:c=="pl"||c=="pr"?[12,.45]:c=="lx"||c=="fw"||c=="hx"?[17,.72]:null;if(c=="abs"){s.abs=t.abs;continue}if(typeof t[c]=="number")s[c]===void 0&&(s[c]=t[c]),h?l(s,{k:c,id:c},t[c],...h):s[c]+=(t[c]-s[c])*e;else if(t[c].length)for(let f=0;f<t[c].length;f++)h?l(s[c],{k:f,id:c+f},t[c][f],...h):s[c][f]+=(t[c][f]-s[c][f])*e}this.apply(s)}bend(t,e,n){let s=this.flex.value,r=this.fv,a=Math.max(1,Math.ceil(n*240)),o=n/a;for(let l=0;l<a;l++)r.x+=((t-s.x)*1500-r.x*17)*o,r.y+=((e-s.y)*1500-r.y*17)*o,s.x+=r.x*o,s.y+=r.y*o;s.x=Cu(s.x,-.25,.55),s.y=Cu(s.y,-.25,.55)}kick(t,e=0){let n=this.pv;n&&(n.L1=(n.L1||0)+t,n.R1=(n.R1||0)+t,n.L2=(n.L2||0)+e,n.R2=(n.R2||0)+e,n.fw=(n.fw||0)-t*.35,n.pl1=(n.pl1||0)+t,n.pr1=(n.pr1||0)+t)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(Sp(n,s).multiply(Hy[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let c=a.clone().divideScalar(o||1),h=(n*n-s*s+o*o)/(2*o),f=Math.sqrt(Math.max(0,n*n-h*h)),d=r.clone().addScaledVector(c,-r.dot(c)).normalize();return[t.clone().addScaledVector(c,h).addScaledVector(d,f),e,d]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>qt(0,0,0).copy(e(r)).add(Lr[r][2].clone().sub(Lr[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix,l=this.boots[r].matrix,c=this.bd?r?-.08:.08:0;s[13+r]=qt(0,.17,-.05).applyMatrix4(l),s[15+r]=qt(0,.09,.115).applyMatrix4(l),s[17+r*2]=qt(c,.06,this.bd?.74:.86).applyMatrix4(o),s[18+r*2]=qt(c,.05,this.bd?-.74:-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=v=>e[v].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=qt(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),c=s(9).sub(s(10)),h=l.clone().cross(o).normalize(),f=c.clone().cross(o).normalize();this.bone(0,r,o,f),this.bone(1,a.clone().multiplyScalar(.37),o,h);let d=s(2).sub(a).normalize();this.bone(2,a,d,h);let u=d.clone().cross(h).normalize(),m=u.clone().cross(d);this.head.position.copy(a).addScaledVector(d,.012),this.head.quaternion.setFromRotationMatrix(new Zt().makeBasis(u,d,m));for(let v=0;v<2;v++){let x=3+v*5,p=s(3+v),y=s(5+v),_=s(7+v),M=s(9+v),A=s(11+v),E=s(13+v),C=s(15+v),D=(k,H)=>{let J=k.clone().normalize(),it=H.clone().addScaledVector(o,1.7*J.dot(H));return it.addScaledVector(J,-it.dot(J))},S=y.clone().sub(p),T=_.clone().sub(y),R=A.clone().sub(M),b=E.clone().sub(A);this.bone(x,p,S,D(S,h)),this.bone(x+1,y,T,D(T,h)),this.bone(x+2,_,T,D(T,h)),this.bone(x+3,M,R,D(R,f)),this.bone(x+4,A,b,D(b,f));let I=(k,H)=>{let J=k.clone().normalize(),it=H.clone().addScaledVector(J,-H.dot(J)).normalize(),lt=it.clone().cross(J);return new pe().setFromRotationMatrix(new Zt().makeBasis(lt,it,J))},P=I(C.clone().sub(E).addScaledVector(A.clone().sub(E).normalize(),.05),A.clone().sub(E)),N=this.boots[v];N.quaternion.copy(P),N.position.copy(E).sub(qt(0,.17,-.05).applyQuaternion(P));let F=this.skis[v];if(this.bd){let k=s(17).add(s(19)).multiplyScalar(.5),H=s(18).add(s(20)).multiplyScalar(.5),J=s(11).add(s(12)).sub(s(13)).sub(s(14));F.quaternion.copy(I(k.clone().sub(H),J)),F.position.copy(k).lerp(H,.5).sub(qt(0,.05,0).applyQuaternion(F.quaternion))}else if(t.ej[v]){let k=s(17+v*2),H=s(18+v*2);F.quaternion.copy(I(k.clone().sub(H),qt(0,1,0))),F.position.copy(k).lerp(H,.52).sub(qt(0,.02,0).applyQuaternion(F.quaternion))}else F.position.copy(N.position),F.quaternion.copy(P);F.updateMatrix();let W=this.poles[v];W.position.copy(_).addScaledVector(T.normalize(),.07);{let k=qt(-t.vel.x,0,-t.vel.z);k.length()<.5&&k.copy(h).negate(),k.normalize();let H=t.w.height(e[7+v].x+k.x,e[7+v].z+k.z)+.03-e[7+v].y;k.y=Math.max(-.9,Math.min(.5,H)),W.quaternion.slerp(new pe().setFromUnitVectors(qt(0,-1,0),k.normalize()),.14)}}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition(qt(0,0,0)),q:t.getWorldQuaternion(new pe)}))}blend(t,e=t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let n=this.root.quaternion.clone().invert(),s=this.root.position,r=this.bones.length+1,a=t;this.parts().forEach((o,l)=>{let c=l>=r&&l<r+2?e:a,h=this.sn[l],f=h.p.clone().sub(s).applyQuaternion(n),d=n.clone().multiply(h.q);o.position.lerpVectors(f,o.position.clone(),c),o.quaternion.copy(d.slerp(o.quaternion,c))}),t>=1&&e>=1&&(this.sn=null)}apply(t){let e=new _n,n=new pe,s=this.bd,r=new pe().setFromAxisAngle(qt(0,1,0),s?-1.28+(t.by||0):0),a=[t.sl,t.sr];for(let m=0;m<2;m++){let v=a[m],x=this.skis[m];x.position.set(v[0],v[1],v[2]),x.rotation.set(v[3],v[4],v[5],"YXZ"),x.updateMatrix(),this.boots[m].position.copy(x.position),this.boots[m].quaternion.copy(x.quaternion)}if(s){let m=x=>(t.sl[x]+t.sr[x])/2,v=this.skis[0];v.position.set(0,Math.min(t.sl[1],t.sr[1])*.5+m(1)*.5,m(2)),v.rotation.set(m(3),m(4),m(5),"YXZ"),v.updateMatrix(),this.skis[1].position.copy(v.position),this.skis[1].quaternion.copy(v.quaternion),this.skis[1].updateMatrix();for(let x=0;x<2;x++){let p=this.boots[x];p.position.copy(qt(0,.012,x?-.25:.25).applyMatrix4(v.matrix)),p.quaternion.copy(v.quaternion).multiply(n.setFromAxisAngle(qt(0,1,0),x?-1.72:-1.3))}}for(let m of this.boots)m.updateMatrix();let o=qt(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz).applyQuaternion(r),l=new pe().setFromEuler(e.set(t.fw*(s?.72:1),t.tw,t.lx*-.5,"YXZ")).premultiply(r),c=new pe().setFromEuler(e.set(t.fw*.55*(s?.72:1)+(t.hp||0),t.tw*.35+(t.hw||0),t.lx*-.2+(t.hl||0),"YXZ")).premultiply(r),h=qt(0,1,0),f=qt(0,0,1);this.bone(0,o,h.clone().applyQuaternion(c),f.clone().applyQuaternion(c));let d=o.clone().add(qt(0,.22,0).applyQuaternion(c));this.bone(1,d,h.clone().applyQuaternion(l),f.clone().applyQuaternion(l));let u=d.clone().add(qt(0,.38,0).applyQuaternion(l));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head+(s?.95:0),t.lx*-.2+(t.hroll||0),"YXZ")).premultiply(r),this.head.position.copy(u).add(qt(0,.012,.012).applyQuaternion(l)),this.head.quaternion.copy(n),this.bone(2,u,h.clone().applyQuaternion(n),f.clone().applyQuaternion(n));for(let m=0;m<2;m++){let v=m?-1:1,x=3+m*5,p=(m?t.cr:t.cl)||[0,0,0],y=(m?t.er:t.el)||[0,0,0],_=d.clone().add(qt(ks*v+p[0],.3+p[1],p[2]).applyQuaternion(l)),[M,A]=this.ik(_,s&&!t.abs?qt(...m?t.R:t.L).applyQuaternion(r):qt(...m?t.R:t.L),.29,.262,qt(.75*v+y[0],-.6+y[1],-.55+y[2]).applyQuaternion(l)),E=qt(0,-.4,1).applyQuaternion(l);this.bone(x,_,M.clone().sub(_),E);let C=A.clone().sub(M);this.bone(x+1,M,C,E),this.bone(x+2,A,C,E),this.hv[m].copy(A);let D=o.clone().add(qt(Ta*v,0,0).applyQuaternion(c)),S=qt(0,.17,-.05).applyMatrix4(this.boots[m].matrix),T=qt(.18*v+((m?t.kr:t.kl)||0),.15,1).applyQuaternion(c).add(qt(0,0,.6).applyQuaternion(this.boots[m].quaternion)),[R,b]=this.ik(D,S,.401,.36,T),I=T.clone();this.bone(x+3,D,R.clone().sub(D),I),this.bone(x+4,R,b.clone().sub(R),I);let P=this.poles[m],N=qt(...m?t.pr:t.pl).normalize();P.position.copy(A).addScaledVector(C.normalize(),.078),P.quaternion.setFromUnitVectors(qt(0,-1,0),N)}}},Ep=()=>new Oe({side:yn,depthWrite:!1,uniforms:{...ie,cZ:{value:new Ft},cM:{value:new Ft},cC:{value:new Ft(1,1,1)},cH:{value:new Ft},cS:{value:new Ft},uCl:{value:.5},uStar:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 cZ,cH,cM,cC,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(cH,cM,smoothstep(0.,.26,y)),cZ,smoothstep(.16,.85,y));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+(uStar>0.?0.:smoothstep(.99985,.99993,s)*60.*uDisc));if(uStar>0.){vec3 mx=normalize(cross(uSun,vec3(0.,1.,0.))),my=cross(mx,uSun);vec2 q=vec2(dot(v,mx),dot(v,my))/.034;if(s>.9){float dm=length(q),d2=length(q-vec2(.42,.22));c+=vec3(1.5,1.55,1.7)*smoothstep(1.,.93,dm)*smoothstep(.80,.92,d2)*1.6;}}
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.115,.040)+uTime*.0011).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl+.02,1.13-uCl*.70,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*.7+cM*.3,cC,.72)*1.15+cS*pow(s,10.)*.8;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`}),wl=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3),this.d.fill(0);let n=this.g=new xe;n.setAttribute("position",new Ie(this.p,3).setUsage(ba)),n.setAttribute("dat",new Ie(this.d,3).setUsage(ba)),this.m=new ma(n,new Oe({transparent:!0,depthWrite:!1,...Ru,uniforms:{...ie,uAmb:{value:new Ft(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:"attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",fragmentShader:"varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}"})),this.m.frustumCulled=!1,t.add(this.m)}emit(t,e,n,s,r,a,o,l){let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=a,this.d[h]=o,this.d[h+1]=o,this.d[h+2]=l}update(t,e=0){for(let n=0;n<this.n*3;n+=3){if(this.d[n]<=0)continue;this.d[n]-=t;let s=this.d[n+2]>.08,r=Math.exp(-(s?2.4:.7)*t);this.v[n]*=r,this.v[n+2]*=r,this.v[n+1]=this.v[n+1]*r-(this.d[n+2]>1?-1.5:s?1.6:8.5)*t,this.d[n+2]>1&&(this.v[n]+=e*1.4*t),this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t}this.g.attributes.position.needsUpdate=this.g.attributes.dat.needsUpdate=!0}};function Cp(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new xe;e.setAttribute("position",new Ie(t,3));let n=new ma(e,new Oe({transparent:!0,depthWrite:!1,...Ru,uniforms:{...ie,uA:{value:1},uC:{value:new z},uCol:{value:new Ft(1,1,1)},uH:{value:800},uV:{value:new z}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.85*smoothstep(1.,.2,d));}"}));return n.frustumCulled=!1,n}var Aa=class{constructor(t,e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+2,a+1,a+1,a+2,a+3)}let s=this.g=new xe;s.setAttribute("position",new Ie(this.p,3).setUsage(ba)),s.setAttribute("q",new Ie(this.a,2).setUsage(ba)),s.setIndex(n),this.m=new fe(s,new Oe({transparent:!0,depthWrite:!1,...Ru,side:Pe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{...ie,uD:{value:new Ft(.42,.56,.8)}},vertexShader:"attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}add(t,e,n,s,r,a,o,l){let c=this.i,h=c*6;this.p.set([t+s*o,e+r*o,n+a*o,t-s*o,e-r*o,n-a*o],h),this.a.set([0,l,1,l],c*4);let f=(c+1)%this.n;this.p.set(this.p.subarray(h,h+6),f*6),this.a[f*4+1]=this.a[f*4+3]=0,this.a[f*4+2]=1,this.i=f==this.n-1?0:f,this.i==0&&(this.a[1]=this.a[3]=0),this.g.attributes.position.needsUpdate=this.g.attributes.q.needsUpdate=!0}reset(){this.a.fill(0),this.p.fill(0),this.g.attributes.q.needsUpdate=!0}};var Te=window.FallNative;function Rp(i,t){let e=Math.hypot(i,t);if(e<.07)return[0,0];let n=Math.min(1,(e-.07)/.88),s=n*(.8+.2*n)/e,r=[i*s,t*s],a=(o,l)=>Math.sign(o)*Math.max(0,Math.abs(o)-.1*Math.abs(l))*(1+.1*Math.abs(l));return[a(r[0],r[1]),a(r[1],r[0])]}var Pp=i=>Math.min(1,Math.max(0,(i-.04)/.9)),Al=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(Te&&Te.pad){let e=Te.pad();if(e){let n=this.np??={axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:!1,value:0}))},s=e.split(","),r=n.buttons,a=this.bits=+s[6];for(let o=0;o<4;o++)n.axes[o]=+s[o];for(let o=0;o<17;o++)r[o].pressed=!!(r[o].value=a>>o&1);for(let o=6;o<8;o++)r[o].pressed=(r[o].value=+s[o-2])>.2;return n}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return this.bits=t?t.buttons.reduce((e,n,s)=>e|n.pressed<<s,0):0,t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(c=>t[c])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,c=v=>e.buttons[v]?.pressed?1:0,h=v=>e.buttons[v]?.value||0,[f,d]=Rp(l[0]||0,-(l[1]||0)),[u,m]=Rp(l[2]||0,-(l[3]||0));(Math.abs(f)+Math.abs(d)+Math.abs(u)+Math.abs(m)>.1||e.buttons.some(v=>v.pressed))&&(this.kind="pad"),(f||d)&&(a.lx=f,a.ly=d),(u||m)&&(a.rx=u,a.ry=m),a.lt=Math.max(a.lt,Pp(h(6))),a.rt=Math.max(a.rt,Pp(h(7))),a.lb|=c(4),a.rb|=c(5),a.a|=c(0),a.b|=c(1),a.x|=c(2),a.y|=c(3),a.resp|=c(3),a.start|=c(9),a.f4|=c(8),a.r3|=c(11)&!c(10),a.up|=c(12),a.down|=c(13),a.left|=c(14),a.right|=c(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let c=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=c&&this.prev[l]!==c?c:0,this.prev[l]=c}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,c=0;s.addEventListener("pointerdown",f=>{o==null&&(this.kind="touch",o=f.pointerId,s.setPointerCapture(o),l=f.clientX,c=f.clientY,r.style.left=l+"px",r.style.top=c+"px",r.style.opacity=1)}),s.addEventListener("pointermove",f=>{if(f.pointerId!=o)return;let d=(f.clientX-l)/54,u=(f.clientY-c)/54,m=Math.hypot(d,u);m>1&&(d/=m,u/=m),e[n+"x"]=Math.abs(d)<.12?0:d,e[n+"y"]=Math.abs(u)<.16?0:-u,a.style.transform=`translate(${d*38}px,${u*38}px)`});let h=f=>{f.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},El=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(Te&&Te.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",Te&&Te.send?Te.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},Cl=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,c,h)=>{let f=e.createBufferSource();f.buffer=n,f.loop=!0,f.start(0,Math.random()*2);let d=e.createBiquadFilter();d.type=l,d.frequency.value=c,d.Q.value=h;let u=e.createGain();return u.gain.value=0,f.connect(d).connect(u).connect(this.m),{f:d.frequency,g:u.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(h,f)=>h.setTargetAtTime(f,a,.06),l=this.on?1:0,c=Math.min(t/32,1);o(this.wind.f,260+c*900),o(this.wind.g,l*(.02+c*c*.42)),o(this.gl.f,300+c*1500),o(this.gl.g,l*(e?c*.32:0)),o(this.edge.f,1700+c*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],c=(f,d,u,m,v,x=0)=>{let p=t.createOscillator(),y=t.createBiquadFilter(),_=t.createGain();p.type=f,p.frequency.value=d,p.detune.value=x,y.type="lowpass",y.frequency.setValueAtTime(v,r),y.frequency.exponentialRampToValueAtTime(Math.max(90,v*.3),r+m),_.gain.setValueAtTime(0,r),_.gain.linearRampToValueAtTime(u,r+.008),_.gain.exponentialRampToValueAtTime(8e-4,r+m),p.connect(y).connect(_).connect(this.mg),p.start(r),p.stop(r+m+.02)},h=(f,d,u,m)=>{let v=t.createBufferSource(),x=t.createBiquadFilter(),p=t.createGain();v.buffer=this.n,x.type=f,x.frequency.value=d,p.gain.setValueAtTime(u,r),p.gain.exponentialRampToValueAtTime(8e-4,r+m),v.connect(x).connect(p).connect(this.mg),v.start(r,Math.random()*2),v.stop(r+m+.02)};if(a%4==0||e>.6&&a==14){let f=t.createOscillator(),d=t.createGain();f.frequency.setValueAtTime(140,r),f.frequency.exponentialRampToValueAtTime(42,r+.11),d.gain.setValueAtTime(.95,r),d.gain.exponentialRampToValueAtTime(.001,r+.26),f.connect(d).connect(this.mg),f.start(r),f.stop(r+.28)}if((a==4||a==12)&&h("bandpass",1900,.42,.17),(a%2==0||e>.45)&&h("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&c("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let f of l)for(let d of[-7,7])c("sawtooth",n(f+24),.034,1.85,700+e*1600,d);if(e>.22){let f=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&c("square",n(f+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}ui(t){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;for(let[s,r,a]of t?[[520,.09,.1],[780,.14,.08]]:[[1250,.035,.035]]){let o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*(t?1.5:.8),n+r),l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(8e-4,n+r),o.connect(l).connect(this.m),o.start(n),o.stop(n+r+.02)}}hit(t=1,e=260){if(!this.c||!this.on||document.body.dataset.v=="menu")return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var Wy=[30,48,50,60,72,75,90,120,144,165,240],Ip=i=>{let t=Float64Array.from(i).sort();return t[t.length>>1]||0},Rl=class{constructor(t=60){this.d=new Float64Array(24),this.n=0,this.last=0,this.lastF=0,this.want=60,this.hz=t,this.miss=0}set hz(t){this._hz=Wy.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e,60),this.plan()}get hz(){return this._hz}plan(){this.div=Math.max(1,Math.floor(this._hz/(this.want*.97))),this.step=this.div/this._hz}aim(t){this.want=t,this.plan()}tick(t){let e=t-this.last;if(this.last=t,e>2&&e<60&&(this.d[this.n++%24]=e,this.n%24==0)){let o=Float64Array.from(this.d).sort(),l=1e3/o[5];o[8]-o[3]<1.2&&Math.abs(l-this._hz)>this._hz*.12?((l>this._hz||this.idle>6)&&(this.sure=(this.sure||0)+1),this.sure>1&&(this.hz=l,this.sure=0)):this.sure=0,this.idle=0}let n=t-this.lastF,s=1e3/this._hz;if(n<(this.div-.5)*s)return this.idle=(this.idle||0)+1,0;this.lastF=t,this.gap=n;let r=Math.round(n/s),a=Math.abs(n-r*s)<s*.22?r*1e3/this._hz:n;return Math.min(.05,a/1e3)}};function Lp(i,t=720,e=!0,n=!0){let s=Math.min(1,t/i),r=Math.max(s,.92),a=Math.max(s,.86),o=[{s:1,L:e,B:n},{s:r,L:e,B:n},{s:r,L:!1,B:n},{s:a,L:!1,B:!1},{s,L:!1,B:!1}];return o.filter((l,c)=>!c||JSON.stringify(l)!=JSON.stringify(o[c-1]))}var qy=36,Pl=class{constructor(t,{lv:e=0,cpu:n=0,ban:s=99,fast:r=!0}={}){this.n=t,this.lv=Math.max(0,Math.min(t-1,e)),this.cpu=n,this.top=0,s<99&&(this.top=Math.min(s,this.lv)),this.fast=r,this.w=[],this.g=[],this.c=[],this.hold=12,this.t=0,this.good=0,this.since=0,this.heat=0,this.slow=0,this.rose=!1}reset(t=12){this.w.length=this.g.length=this.c.length=this.t=0,this.hold=t}frame(t,e,n,s){if(this.hold>0)return this.hold--,null;if(t<=120)this.slow=0;else if(++this.slow<5)return null;if(this.t+=t,this.w.push(t),this.c.push(s),n>0&&this.g.push(n),this.since+=t,this.w.length<qy&&(this.t<900||this.w.length<8))return null;let r=this.w.filter(h=>h>e*1.35).length/this.w.length,a=this.t,o=this.g.length>5?Ip(this.g):0,l=Ip(this.c);this.stat={miss:r,G:o,C:l},this.w.length=this.g.length=this.c.length=this.t=0;let c=l>e*.72&&(!o||o<e*.8);if(r>.28||o>e*.97){if(this.good=0,e<10)return this.fast=!1,this.set("rate60");if(c&&this.cpu<2)return this.cpu++,this.set("cpu");if(c&&o)return null;if(this.lv>=this.n-1)return this.cpu<2?(this.cpu++,this.set("cpu")):null;let h=!this.rose&&(o>e*1.5||!o&&r>.9)?2:1;return this.top=Math.max(this.top,Math.min(this.n-1,this.lv+1)),this.rose=!1,this.lv=Math.min(this.n-1,this.lv+h),this.set("level")}return r>.06?(this.good=0,null):(this.good+=a,this.good>8e3&&(this.rose=!1),this.heat>=3?null:this.lv>this.top&&(o?o<e*.6&&this.good>4e3:this.good>25e3)?(this.good=0,this.rose=!0,this.lv--,this.set("level")):this.fast&&e>15&&this.lv==0&&this.cpu==0&&o>0&&o<5.2&&l<4.2&&this.good>8e3?(this.good=0,this.set("rate120")):null)}set(t){return this.reset(24),this.since=0,t}save(){return{lv:this.lv,cpu:this.cpu,ban:this.top,fast:this.fast}}};Math.hypot=function(i=0,t=0,e=0){let n=arguments.length;if(n<4)return Math.sqrt(i*i+t*t+e*e);let s=0;for(let r=0;r<n;r++)s+=arguments[r]*arguments[r];return Math.sqrt(s)};var Ur=[],Ca=i=>{i=String(i).slice(0,220),Ur[Ur.length-1]!=i&&Ur.push(i),Ur.length>6&&Ur.shift()};addEventListener("error",i=>Ca(`${i.message} @${i.lineno}:${i.colno}`));addEventListener("unhandledrejection",i=>Ca(i.reason?.stack||i.reason));var Dp=i=>{let t=i.getExtension("WEBGL_debug_renderer_info");return String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)).replace(/ANGLE \((.*)\)/,"$1")},Up=i=>{let t=/Adreno[^0-9]*(\d)(\d)/.exec(i);return t?t[1]>=7?0:t[1]==6&&t[2]>=5?2:3:/Mali-G(6|5|3)|Mali-T|PowerVR/.test(i)?3:0},Il=class{constructor(t){this.gl=t,this.x=t.getExtension("EXT_disjoint_timer_query_webgl2"),this.free=[],this.wait=[],this.ms=0,this.n=0}begin(){if(!this.x||this.wait.length>5)return;let t=this.free.pop()||this.gl.createQuery();this.gl.beginQuery(this.x.TIME_ELAPSED_EXT,t),this.on=t}end(){if(!this.x)return 0;let t=this.gl;this.on&&(t.endQuery(this.x.TIME_ELAPSED_EXT),this.wait.push(this.on),this.on=null);let e=0;for(;this.wait.length&&t.getQueryParameter(this.wait[0],t.QUERY_RESULT_AVAILABLE);){let n=this.wait.shift(),s=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;this.free.push(n),s>.05&&s<1e3&&!t.getParameter(this.x.GPU_DISJOINT_EXT)&&(e=this.ms=s)}return this.wait.length>5&&++this.n>300&&(this.x=null,this.ms=0),e}};function zp(i,t){let e=i.renderTarget1,n=i.renderTarget2,s=i.render,r=t.getContext();e.samples=0,e.depthBuffer=!1,e.depthTexture&&(e.depthTexture.dispose(),e.depthTexture=null),i.render=function(l){this.readBuffer=n,this.writeBuffer=e,s.call(this,l)};let a=i.passes[0],o=a.render;a.render=function(l,c,h,...f){o.call(this,l,c,h,...f);let d=i.passes.find((m,v)=>v&&m.enabled),u=n.samples>0&&d?.needsSwap&&t.properties.get(n).__webglMultisampledFramebuffer;u&&(t.state.bindFramebuffer(r.READ_FRAMEBUFFER,u),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT]),t.state.bindFramebuffer(r.READ_FRAMEBUFFER,null))}}var Xy={};function Pu(i){i.traverse(t=>{if(!t.isMesh||!t.castShadow||t.customDepthMaterial||Array.isArray(t.material))return;let e=t.material;if(e.alphaTest>0||e.displacementMap||e.map||e.alphaMap||t.geometry.morphAttributes.position)return;let n=t.isInstancedMesh?t.instanceColor?"ic":"i":t.isSkinnedMesh?"s":t.isBatchedMesh?null:"m";!n||n=="m"||(t.customDepthMaterial=Xy[n+e.side]??=new fs({depthPacking:Ar}))})}async function Np(i,t,e,n){Pu(t);let s=(o,l)=>Promise.race([o,new Promise(c=>setTimeout(c,l))]);try{await s(i.compileAsync(t,e),9e3)}catch(o){Ca(o)}let r=[];t.traverse(o=>{o.isLight||o.isCamera||(r.push([o,o.visible,o.frustumCulled]),o.visible=!0,o.frustumCulled=!1)});try{n()}finally{for(let[o,l,c]of r)o.visible=l,o.frustumCulled=c}let a=i.getContext();for(let o of i.info.programs||[])a.getProgramParameter(o.program,a.LINK_STATUS)===!1&&Ca(`shader ${o.name}: ${a.getProgramInfoLog(o.program)}`);await new Promise(o=>setTimeout(o,60))}function Fp(i){i.addEventListener("webglcontextlost",t=>{t.preventDefault();let e=[];try{e=JSON.parse(sessionStorage.getItem("fl.lost")||"[]").filter(s=>Date.now()-s<12e4),e.push(Date.now()),sessionStorage.setItem("fl.lost",JSON.stringify(e))}catch{}if(Ca(`GPU context lost (${e.length})`),e.length>3)return Ra.show(!0);let n=()=>{if(document.hidden)return document.addEventListener("visibilitychange",n,{once:!0});let s=new URL(location.href);e.length>1&&s.searchParams.set("safe",1),location.replace(s)};setTimeout(n,400)})}var Ra={el:null,on:!1,held:0,show(i=!this.on){this.on=i,this.el||(this.el=document.body.appendChild(document.createElement("pre")),this.el.style.cssText="position:fixed;left:0;top:0;right:0;margin:0;padding:10px 14px;z-index:99;pointer-events:none;white-space:pre-wrap;color:#fff;background:#000c;font:12px/1.35 monospace"),this.el.hidden=!i,this.t=0},tick(i,t,e){let n=t>>10&t>>11&1;if(this.held=n?this.held+i:0,this.held>2&&(this.held=-1e9,this.show()),!this.on||(this.t-=i)>0)return;this.t=.25;let s=e();try{s+=Te?.diag?Te.diag():[...navigator.getGamepads?.()||[]].filter(Boolean).map(r=>`${r.id} ${r.mapping} axes ${r.axes.map(a=>a.toFixed(2)).join(" ")} keys ${r.buttons.map((a,o)=>a.value?o+":"+a.value.toFixed(2):"").join(" ")}`).join(`
`)+`
${navigator.userAgent}
`}catch(r){s+=r+`
`}this.el.textContent=s+Ur.map(r=>"! "+r).join(`
`)}};addEventListener("keydown",i=>i.code=="F8"&&Ra.show());var kp=()=>new z,zr=30,Yy=zr*40,Ll=class{constructor(t){this.sk=t,this.f=[],this.acc=0,this.tp=kp(),this.tq=new pe,this.keys=[]}clear(){this.f=[],this.keys=[]}rec(t,e){if(this.acc+=t,this.acc<1/zr)return;this.acc=Math.min(this.acc-1/zr,1/zr);let n=this.sk,s=n.parts(),r=new Float32Array(s.length*7);n.root.updateMatrixWorld(!0),s.forEach((a,o)=>{a.getWorldPosition(this.tp).toArray(r,o*7),a.getWorldQuaternion(this.tq).toArray(r,o*7+3)}),this.f.push({a:r,fx:[n.flex.value.x,n.flex.value.y],...e}),this.f.length>Yy&&this.f.shift()}get len(){return Math.max(0,(this.f.length-1)/zr)}show(t){let e=this.f.length;if(!e)return null;let n=Math.max(0,Math.min(e-1.001,t*zr)),s=n|0,r=n-s,a=this.f[s],o=this.f[Math.min(e-1,s+1)],l=this.sk,c=l.parts(),h=new pe,f=kp(),d=Math.hypot(a.p[0]-o.p[0],a.p[2]-o.p[2])>4;l.root.position.set(0,0,0),l.root.quaternion.identity(),c.forEach((m,v)=>{m.position.fromArray(a.a,v*7),m.quaternion.fromArray(a.a,v*7+3),d||(m.position.lerp(f.fromArray(o.a,v*7),r),m.quaternion.slerp(h.fromArray(o.a,v*7+3),r))}),l.flex.value.set(a.fx[0]+(o.fx[0]-a.fx[0])*r,a.fx[1]+(o.fx[1]-a.fx[1])*r);let u=(m,v)=>d?m.slice():m.map((x,p)=>x+(v[p]-x)*r);return{...a,p:u(a.p,o.p),v:u(a.v,o.v)}}addKey(t,e){this.keys=this.keys.filter(n=>Math.abs(n.t-t)>.15),this.keys.push({t,p:e.position.clone(),q:e.quaternion.clone(),f:e.fov}),this.keys.sort((n,s)=>n.t-s.t)}path(t,e){let n=this.keys;if(!n.length)return!1;let s=0;for(;s<n.length-1&&n[s+1].t<=t;)s++;let r=n[s],a=n[Math.min(n.length-1,s+1)],o=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+2)];if(r==a||t<=r.t)return e.position.copy(r.p),e.quaternion.copy(r.q),e.fov=r.f,!0;let c=(t-r.t)/(a.t-r.t),h=c*c,f=h*c,d=m=>.5*(2*r.p[m]+(a.p[m]-o.p[m])*c+(2*o.p[m]-5*r.p[m]+4*a.p[m]-l.p[m])*h+(3*r.p[m]-o.p[m]-3*a.p[m]+l.p[m])*f),u=h*(3-2*c);return e.position.set(d("x"),d("y"),d("z")),e.quaternion.slerpQuaternions(r.q,a.q,u),e.fov=r.f+(a.f-r.f)*u,!0}};var Iu=(i=0,t=0,e=0)=>new z(i,t,e),$y=(i,t=0,e=1)=>i<t?t:i>e?e:i;var Lu=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],Bp=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],Op=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),Zy=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],Hp=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),Gp=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],Du=Hp,Uu=Gp,Jy=[[5,0,.24],[6,0,.24],[7,0,.2],[8,0,.2],[7,2,.17],[8,2,.17],[11,1,.36],[12,1,.36],[11,2,.27],[12,2,.27],[13,14,.17],[11,12,.16],[13,0,.3],[14,0,.3],[7,8,.1],[5,1,.24],[6,1,.24]].map(i=>[i[0],i[1],i[2],9,.8]),Vp={air:{ha:[.62,.62,.22],el:[.44,.54,-.02],kn:[.17,-.3,.24],ft:[.2,-.62,.02]},brace:{ha:[.2,.62,.52],el:[.34,.42,.22],kn:[.15,-.2,.34],ft:[.15,-.48,.1]},curl:{ha:[.12,.62,.3],el:[.27,.38,.24],kn:[.12,.1,.38],ft:[.12,-.22,.22]},slide:{ha:[.66,.52,.16],el:[.44,.44,.04],kn:[.22,-.34,.18],ft:[.3,-.68,.02]}},Dl=class{constructor(t){this.w=t,this.k=1,this.p=Lu.map(()=>Iu()),this.o=Lu.map(()=>Iu()),this.on=!1,this.hits=[],this.pose=JSON.parse(JSON.stringify(Vp.air))}start(t,e,n,s,r){let a=(c,h)=>t[c].distanceTo(t[h]);if(r){let c=(h,f,d=1)=>[h,f,a(h,f),a(h,f),d];Du=[c(17,18),c(19,20),c(17,19),c(18,20),c(17,20),c(18,19)],Uu=[c(13,17),c(13,18),c(15,17,.8),c(14,19),c(14,20),c(16,19,.8),c(13,19),c(14,18)]}else Du=Hp,Uu=Gp;this.bd=r;let o=t[0];t.forEach((c,h)=>{this.p[h].copy(c);let f=c.clone().sub(o),d=e.clone().add(n.clone().cross(f));this.o[h].copy(c).addScaledVector(d,-1/120)}),this.ej=[!1,!1],this.hard=s,this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.touch=0,this.first=0,this.air=0,this.seed=Math.random()*9;let l=o;this.rails=this.w.rails.filter(c=>c.pts.some(h=>Math.abs(h[0]-l.x)<26&&Math.abs(h[2]-l.z)<34))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],c=l.x-o.x,h=l.y-o.y,f=l.z-o.z,d=Math.hypot(c,h,f)||1e-5,u=d<s?s:d>r?r:d;if(u==d)return;let m=Bp[e],v=Bp[n],x=(d-u)/d*a/(m+v);o.x+=c*x*m,o.y+=h*x*m,o.z+=f*x*m,l.x-=c*x*v,l.y-=h*x*v,l.z-=f*x*v}frame(){let t=this.p,e=t[1].clone().sub(t[0]).normalize(),n=t[9].clone().sub(t[10]);return n.addScaledVector(e,-n.dot(e)).normalize(),{u:e,s:n,f:n.clone().cross(e)}}muscles(t){let e=this.p,n=this.vel.length(),s=this.om||0,r=this.touch<=0?s>5?"curl":this.t<.12?"air":"brace":n>3.2?s>4.5?"curl":"slide":null,a=this.frame();if(r){let h=Vp[r],f=1-Math.exp(-7*t);for(let d in h)for(let u=0;u<3;u++)this.pose[d][u]+=(h[d][u]-this.pose[d][u])*f}let o=(r?this.touch>0?.02:.03:.004*Math.max(0,1-this.rest))*this.k*Math.max(.25,1-this.hurt*.55);if(o<=0)return;let l=this.t*9+this.seed;for(let[h,f,d]of[["ha",7,8],["el",5,6],["kn",11,12],["ft",13,14]])for(let u=0;u<2;u++){let m=u?d:f,v=u?-1:1,x=this.pose[h],p=h=="ha"||h=="el",y=this.touch<=0&&p?Math.sin(l+(u?2.6:0))*.22:this.touch>0&&n>3?Math.sin(l*.8+u*2+(p?0:1.6))*.1:0,_=x[0]*v,M=x[1]+y,A=x[2]+(this.touch<=0&&p?Math.cos(l+(u?2.6:0))*.22:y*.6),E=e[0].clone().addScaledVector(a.s,_).addScaledVector(a.u,M).addScaledVector(a.f,A),C=E.sub(e[m]),D=C.length();D>.5&&C.multiplyScalar(.5/D),e[m].addScaledVector(C,o);let S=h=="ha"||h=="el"?1:0;e[S].addScaledVector(C,-o*.28)}let c=e[1].clone().addScaledVector(a.u,.185).addScaledVector(a.f,.05).sub(e[2]);e[2].addScaledVector(c,.05*(.35+.65*this.k))}spine(){let t=this.p,e=this.frame(),n=t[3].clone().sub(t[4]);n.addScaledVector(e.u,-n.dot(e.u));let s=n.dot(e.s),r=n.dot(e.f),a=Math.atan2(r,s),o=.62;if(Math.abs(a)>o){let h=(Math.abs(a)-o)*Math.sign(a)*.35,f=.185;for(let[d,u]of[[3,1],[4,-1]]){let m=e.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.f,Math.sin(a)),v=m.clone().applyAxisAngle(e.u,h).sub(m);t[d].addScaledVector(v,u*f)}for(let[d,u]of[[9,1],[10,-1]])t[d].addScaledVector(e.f,u*h*.05)}let l=t[11].clone().add(t[12]).multiplyScalar(.5).sub(t[0]),c=l.dot(e.f);if(c<-.1){let h=(-.1-c)*.35;t[11].addScaledVector(e.f,h),t[12].addScaledVector(e.f,h),t[0].addScaledVector(e.f,-h*.5)}}step(t,e){this.t+=t;let n=this.p,s=this.o;this.hits.length=0;let r=this.up0||Iu(0,1,0);for(let l=0;l<n.length;l++){let c=n[l],h=s[l],f=(c.x-h.x)*.9993,d=(c.y-h.y)*.9993,u=(c.z-h.z)*.9993,m=Math.hypot(f,d,u);m>.36&&(f*=.36/m,d*=.36/m,u*=.36/m),h.copy(c),c.x+=f,c.y+=d-e*t*t,c.z+=u}this.hurt=Math.max(0,(this.hurt||0)-t*.7),this.touch-=t,this.muscles(t);for(let l=0;l<10;l++){for(let h of Op)this.con(h);for(let h of Zy)this.con(h);for(let h of Jy)this.con(h);for(let h of Du)this.con(h);Uu.forEach((h,f)=>{let d=f<3||f==6?0:1;(this.bd||!this.ej[d])&&this.con(h)}),this.spine();let c=this.frame();for(let[h,f,d,u]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let m=(n[h].x+n[d].x)/2,v=(n[h].y+n[d].y)/2,x=(n[h].z+n[d].z)/2,p=(n[f].x-m)*c.f.x+(n[f].y-v)*c.f.y+(n[f].z-x)*c.f.z-(u>0?.02:0);if(p*u<0){let y=-p*.5;n[f].addScaledVector(c.f,y),n[h].addScaledVector(c.f,-y*.4),n[d].addScaledVector(c.f,-y*.4)}}(l%3==2||l==9)&&this.collide()}for(let l of Op)this.con(l);this.imp>2.5&&(this.hurt=Math.min(1,Math.max(this.hurt,this.imp/13))),this.touch>0&&!this.first&&(this.first=this.t),this.vel.set(n[0].x-s[0].x,n[0].y-s[0].y,n[0].z-s[0].z).divideScalar(t);let a=this.frame();this.om=(this.om||0)*.9+.1*Math.min(20,r.angleTo(a.u)/t),this.up0=a.u;let o=0;for(let l=0;l<17;l++)o+=n[l].distanceTo(s[l]);this.rest=o/17/t<.5?this.rest+t:0}collide(){let t=this.w,e=this.p,n=this.o,s=Math.hypot(e[0].x-n[0].x,e[0].z-n[0].z)*120;for(let r=0;r<e.length;r++){let a=e[r],o=n[r],l=Lu[r],c=t.height(a.x,a.z)+l;if(a.y<c){let f=-(t.height(a.x+.25,a.z)-t.height(a.x-.25,a.z))/.5,d=-(t.height(a.x,a.z+.25)-t.height(a.x,a.z-.25))/(2*.25),u=1/Math.hypot(f,1,d),m=(c-a.y)*u,v=f*u,x=u,p=d*u,y=a.x-o.x,_=a.y-o.y,M=a.z-o.z,A=y*v+_*x+M*p;if(r<17&&(this.touch=.1,-A*120>1.4?(this.imp=Math.max(this.imp,-A*120),this.hits.push([a.x,c-l,a.z,-A*120])):this.hits.push([a.x,c-l,a.z,0])),this.hard&&!this.bd&&-A*120>4.2)for(let P=0;P<2;P++)(r==13+P||r==15+P||r==17+P*2||r==18+P*2)&&!this.ej[P]&&(this.ej[P]=!0,this.pop=1);if(m>.04){let P=m-.04;o.x+=v*P,o.y+=x*P,o.z+=p*P}a.x+=v*m,a.y+=x*m,a.z+=p*m;let E=y-v*A,C=_-x*A,D=M-p*A,S=Math.hypot(E,C,D)||1e-6,T=r>16,R=r>12&&r<17,b=T?.035:R?.62:r==2?.22:r==7||r==8?.5:s>7?.24:.44,I=Math.min(1,(Math.max(0,-A)*b*1.5+m*b*.9)/S);o.x+=E*I+v*A*.9,o.y+=C*I+x*A*.9,o.z+=D*I+p*A*.9}if(r<17){let h=t.hitTree(a.x,a.y,a.z,.22+l);if(h){let f=Math.hypot(...h)||1,d=.22+l-f;a.x-=h[0]/f*d,a.z-=h[1]/f*d;let u=((a.x-o.x)*h[0]+(a.z-o.z)*h[1])/f;u>.02&&(this.imp=Math.max(this.imp,u*120),o.x+=h[0]/f*u*.92,o.z+=h[1]/f*u*.92)}for(let f of this.rails)for(let d=1;d<f.pts.length;d++){let u=f.pts[d-1],m=f.pts[d],v=m[0]-u[0],x=m[1]-u[1],p=m[2]-u[2],y=$y(((a.x-u[0])*v+(a.y-u[1])*x+(a.z-u[2])*p)/(v*v+x*x+p*p)),_=a.x-u[0]-v*y,M=a.y-u[1]-x*y,A=a.z-u[2]-p*y,E=Math.hypot(_,M,A),C=l+.09+(f.w>.3?.2:0);if(E<C&&E>1e-4){let D=(C-E)/E,S=((a.x-o.x)*_+(a.y-o.y)*M+(a.z-o.z)*A)/E;a.x+=_*D,a.y+=M*D,a.z+=A*D,S<0&&(this.imp=Math.max(this.imp,-S*120),o.x+=_/E*S*.85,o.y+=M/E*S*.85,o.z+=A/E*S*.85)}}if(r<3){let f=t.hitHouse(a.x,a.y,a.z);if(f){for(let d of e)d.x-=f[0]*.002,d.z-=f[1]*.002;o.copy(a)}}}}}};var ve=(i=0,t=0,e=0)=>new z(i,t,e),Pt=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ae=(i,t,e)=>i+(t-i)*e,hn=(i,t,e)=>(e=Pt((e-i)/(t-i)),e*e*(3-2*e)),Bs=(i,t)=>1-Math.exp(-i*t),Pa=i=>(i=(i+Math.PI)%(Math.PI*2),i<0?i+Math.PI:i-Math.PI),Wp=(i,t)=>t*Math.tanh(i/t),Ul=(i,t,e)=>new pe().setFromEuler(new _n(i,t,e,"YXZ")),Ky=ve(0,1,0),Ia=.401,zu=.36,Nr=1.03,qp={c:[15,.68],hx:[13,.72],hy:[14,.8],hz:[12,.7],hp:[11,.7],hw:[11,.65],hl:[11,.7],fw:[8.6,.5],lx:[8.4,.5],tw:[7.8,.5],hY:[12,.78],hP:[11,.72],hR:[12,.8],kl:[20,.7],kr:[18,.7]},Fr={inf:.89,hips:[.11,.35],chest:[.24,.45],twist:[.3,.55],low:[.4,.5],high:[.58,.65]},Qy={safety:{fw:1.05,lx:.5,tw:.18,sl:[.13,0,0,.08,.05,.16],sr:[-.12,.03,-.05,.12,0,.1],at:[0,.07,.03,.02],f:[.5,.42,-.3]},mute:{fw:1.12,lx:.1,tw:-.5,sl:[.13,.07,.02,-.18,-.34,.1],sr:[-.1,0,0,-.12,.34,-.08],at:[1,-.03,.04,.36],f:[.56,.2,-.36]},japan:{fw:.8,lx:.45,tw:.6,hz:.12,sl:[.15,.04,-.14,.42,-.25,.34],sr:[-.13,.02,-.1,.34,-.25,.26],at:[0,.07,.03,-.24],f:[.5,.5,.2]},nose:{fw:1.3,lx:.22,tw:.05,hz:-.1,sl:[.13,.05,.12,-.62,0,.05],sr:[-.13,0,.04,-.3,0,0],at:[0,.05,.1,.66],f:[.6,.16,-.4]},tail:{fw:.5,lx:.35,tw:.8,hz:.14,sl:[.13,.05,-.1,.62,0,0],sr:[-.13,.02,.02,.3,0,0],at:[0,.05,.1,-.62],f:[.52,.3,.42]},blunt:{fw:.55,lx:.2,tw:.85,hz:.12,sl:[.06,.02,0,.36,.34,0],sr:[-.04,.08,-.06,.52,-.34,0],at:[1,.04,.1,-.58],f:[.52,.36,.4]},method:{fw:.12,lx:.55,tw:.3,hz:.1,hy:.06,sl:[.24,.1,-.26,.62,.2,.5],sr:[.02,.08,-.26,.62,.2,.5],at:[0,.07,.03,.02],f:[.44,.62,-.1]},truck:{fw:1.38,hz:-.12,sl:[.13,.05,.1,-.56,0,0],sr:[-.13,.05,.1,-.56,0,0],at:[0,.03,.1,.64],at2:[1,-.03,.1,.64]}},jy=i=>{let t=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]],e=n=>n&&[1-n[0],-n[1],n[2],n[3]];return{...i,lx:-(i.lx||0),tw:-(i.tw||0),sl:t(i.sr),sr:t(i.sl),at:e(i.at),at2:e(i.at2)}},Cn=(i,t,e,n)=>({sl:[0,i,0,t,e,n],sr:[0,i,0,t,e,n]}),Nu={L:{safety:{fw:.75,L:[.15,.1,.06],R:[-.35,1.25,-.62],...Cn(.1,-.05,0,.25)},mute:{fw:1.15,L:[-.15,.11,.1],R:[-.2,1.2,-.7],...Cn(.08,-.05,0,-.2)},japan:{fw:.6,tw:.3,L:[-.15,.12,.14],R:[-.2,1.3,-.6],...Cn(.14,.25,.2,-.5)},nose:{fw:.9,L:[-.02,.44,.56],R:[-.3,1.2,-.66],...Cn(.1,-.5,0,0)},tail:{fw:.7,tw:-.5,L:[.02,.4,-.5],R:[-.5,1.2,-.3],...Cn(.1,.5,0,0)},blunt:{fw:1.1,L:[-.12,.36,.44],R:[-.3,1.2,-.6],...Cn(.1,-.42,0,-.15)},method:{fw:-.15,hz:.1,L:[.16,.18,.1],R:[-.62,1.42,-.42],...Cn(.22,.12,.35,.75)}},R:{safety:{fw:1.1,R:[-.15,.1,-.05],L:[-.1,1.25,.66],...Cn(.08,.05,0,-.2)},mute:{fw:.75,R:[.15,.12,-.12],L:[-.2,1.3,.62],...Cn(.12,.05,0,.3)},japan:{fw:.8,R:[.14,.14,.02],L:[-.2,1.2,.62],...Cn(.12,.1,0,.2)},nose:{fw:.9,tw:.5,R:[-.02,.42,.5],L:[-.5,1.2,.4],...Cn(.1,-.5,0,0)},tail:{fw:.9,R:[-.02,.44,-.56],L:[-.2,1.25,.62],...Cn(.1,.5,0,0)},blunt:{fw:1.1,R:[-.13,.32,-.42],L:[-.2,1.25,.6],...Cn(.1,.4,0,-.15)},method:{fw:.4,R:[.16,.2,-.12],L:[-.4,1.4,.5],...Cn(.2,.05,-.4,.6)}}};Nu.L.truck=Nu.R.truck={fw:1.1,L:[.05,.46,.55],R:[-.08,.46,.55],...Cn(.1,-.52,0,0)};var t_=[[0,{c:1.18,hy:.02,hz:-.04,fw:1.38,hY:0,hP:.5,L:[.29,.05,.66],R:[-.25,.05,.56],sl:[.17,.1,-.46,1.05,0,0],sr:[-.13,.1,-.42,1,0,0]}],[.55,{c:1.12,hz:0,fw:1.2,hY:.35,hP:.35,L:[.29,.05,.6],R:[-.25,.05,.5],sl:[.17,.1,-.44,1,0,0],sr:[-.13,.1,-.42,1,0,0]}],[1,{c:.98,hz:.02,hx:.04,fw:.85,tw:-.22,lx:.2,hY:.1,hP:.45,L:[.2,.55,.32],R:[-.28,.1,.44],sl:[.17,0,.16,0,.06,0],sr:[-.14,.1,-.44,1,0,0]}],[1.5,{c:.55,hz:-.02,hx:.05,fw:.92,tw:.1,lx:.15,hY:0,hP:.4,L:[.21,.56,.26],R:[-.24,.46,.24],sl:[.17,0,.05,0,.05,0],sr:[-.15,0,-.1,0,-.05,0]}],[1.9,{c:.16,fw:.42,tw:-.25,lx:-.2,hY:-.2,hP:.55,L:[.3,.86,.16],R:[-.24,.66,.2],sl:[.15,0,0,0,0,0],sr:[-.16,0,-.04,0,0,0]}],[2.2,{c:.2,fw:.3,tw:.12,hY:.15,hP:.12,L:[.42,.88,.26],R:[-.4,.8,.16],sl:[.14,0,0,0,0,0],sr:[-.14,0,-.02,0,0,0]}]],e_=[[0,{c:1.05,hy:-.16,hz:-.4,fw:.1,hP:.3,L:[.34,.12,-.55],R:[-.34,.12,-.55]}],[.9,{c:1.05,hy:-.1,hz:-.36,fw:.45,hP:.3,L:[.3,.35,.25],R:[-.34,.1,-.5]}],[1.35,{c:.95,hz:-.05,fw:.95,hP:.3,L:[.36,.6,.4],R:[-.36,.6,.4]}],[1.8,{c:.25,fw:.3,hP:.15,L:[.45,1,.2],R:[-.45,1,.2]}]];function Xp(i){let t={s:{},h:[],hv:[],p:[],pw:[],hw:[],hvw:[],d:0,dv:0,roll:0,cy:0,ph:0,sw:1,fresh:1,tip:0,lift:0,st:"",gk:0,sl:0,tone:1,ab:{t:9,s:1,k:0}},e=ve(),n=new pe,s=ve(),r=ve(),a=1,o=1/240,l=(b,I,P,N)=>{let F=t.s[b]||(t.s[b]={x:I,v:0});if(t.fresh)return F.x=I,F.v=0,I;for(let W=0;W<a;W++)F.v+=((I-F.x)*P*P-2*N*P*F.v)*o,F.x+=F.v*o;return F.x},c=(b,I)=>t.s[b]&&(t.s[b].v+=I),h=(b,I)=>Mn(b+40,I*17.3)-.5,f=b=>{let I=ve((b.hx||0)+(b.lx||0)*.1,.93-b.c*.46+(b.hy||0),-.03-b.c*.2+(b.hz||0)),P=Ul(b.fw,b.tw||0,(b.lx||0)*-.5),N=Ul(b.fw*.55+(b.hp||0),(b.tw||0)*.35+(b.hw||0),(b.lx||0)*-.2+(b.hl||0)),F=I.clone().add(ve(0,.22,0).applyQuaternion(N));return{H:I,tq:P,hq:N,C:F}},d=(b,I,P)=>ve((I?-.185:.185)+(P?P[0]:0),.3+(P?P[1]:0),P?P[2]:0).applyQuaternion(b.tq).add(b.C),u=(b,I)=>ve(I[1],I[2],I[3]).applyQuaternion(Ul(b[3],b[4],b[5])).add(ve(b[0],b[1],b[2])),m=b=>Math.asin(Pt((.045+.25*b)/.36,0,.9)),v=(b,I,P)=>(b.hl0=I,b.hr0=P);function x(b,I,P){let{P:N,K:F}=i,W=N.vel.length(),k=Pt((N.N??F.grav)/F.grav,0,3),H=N.tilt||0,J=Math.abs(H),it=Pt(N.lean||0,-1,1),lt=N.wind||0,ht=N.stop||0,V=N.press||0,tt=N.bf||0,ut=N.arm==1?Pt(N.low||0):0,st=ut*hn(.45,1,N.held||0),dt=Pt(Math.abs(N.tv||0)/3)*Pt(1-J*1.3),ft=Math.sign(N.tv||0),rt=t.wob,wt=W>1.5?Math.atan2(N.vel.x,N.vel.z):N.yaw,pt=Pa(wt-N.yaw),Lt=Math.abs(pt)>Math.PI/2,B=h(P*.35,1),It=h(P*.3,2),Ot=Math.sin(P*71)*Pt(((N.slip||0)-1.5)*.004,0,.018)+Math.sin(P*53)*Pt(W/30)*.004,Jt=.17+J*.46+Pt(k-1.15,0,1.4)*.2*J+ht*.2+Pt(W/30)*.08+B*.05;b.c=Math.max(Jt,ut?N.crouch*.9:0)+dt*.3;let Et=i.world.grad(N.pos.x,N.pos.z,7),se=Math.hypot(Et[0],Et[1])>.04?Math.atan2(-Et[0],-Et[1]):wt,Mt=wt+Pt(Pa(se-wt),-.9,.9)*.45;(t.fresh||Lt)&&(t.cy=N.yaw),t.cy+=Pa(Mt-t.cy)*Bs(3.6,I);let U=Pt(Pa(t.cy-N.yaw),-1.05,1.05);Lt&&Math.abs(it)>.3&&(t.sw=it>0?-1:1),b.tw=(Lt?.42*t.sw:U*.85)-lt*.82+(N.sv||0)*.13+.05+It*.12,b.hw=(Lt?.1*t.sw:U*.12)-lt*.14,b.lx=H*1.15+It*.1+dt*ft*.75,b.hl=-H*.1-dt*ft*.08,b.hx=-H*.17-dt*ft*.15,b.fw=m(b.c)*(.84-ut*.1)+.02+J*.1+ht*.1+Pt(W/30)*.1,b.hz=-.02-.05*b.c+ut*.05+dt*.05,b.hp=-.06+ut*.08,b.kl=-(it*.42+H*.35)-.06,b.kr=-(it*.42+H*.35)+.06,b.hY=Lt?1.75*t.sw:Pt(pt+U*.25-it*.42-lt*.5,-1.2,1.2)+h(P*.23,5)*.25,b.hP=.1+ut*.02-t.sl*.8,b.hR=-H*.72;let w=.1+J*.05+Math.max(0,b.c)*.035+ht*.03,Y=Pt(Math.tan(Pt(t.roll,-.95,.95))*w,-.24,.24);b.sl=[w,-Y+Ot,-H*.15+.015,0,-it*.035,0],b.sr=[-w,Y-Ot,H*.15-.015,0,-it*.035,0];let Z=X=>{let gt=X>0?0:1,mt=Pt(-X*H*1.5),_t=Pt(X*H*1.5),te=Pt(X*-lt),vt=Pt(X*lt),zt=ft==-X?dt:0;return[.42+mt*.1+_t*.08+te*.06-vt*.34+ut*(gt?.02:-.03)+st*.1,-.23+(gt?-.03:.04)+mt*.02+_t*.17+ut*(gt?-.06:.04)-st*.1+te*.12+vt*.12+zt*.08+h(P*.4,7+gt)*.1,.29+(gt?-.06:.05)-mt*.24+_t*.08+ut*(gt?.08:.2)-st*(gt?.52:.4)-te*.42+vt*.02+zt*.18+h(P*.33,9+gt)*.12]};if(v(b,Z(1),Z(-1)),b.pd=[[.12,-.34-ut*.16,-1],[-.16,-.42+ut*.1,-1]],b.el=[.1+ut*.5,.25+ut*.7,0],b.er=[-.1-ut*.5,.2+ut*.7,0],t.ab.t<1.6){let{s:X,k:gt,t:mt}=t.ab,_t=kt=>(1-hn(kt[0],kt[0]+kt[1],mt))*gt*Fr.inf,te=_t(Fr.hips),vt=_t(Fr.chest),zt=_t(Fr.twist),Qt=_t(Fr.low),ot=_t(Fr.high),yt=X>0?b.hl0:b.hr0,Gt=X>0?b.hr0:b.hl0;b.c+=.2*te,b.fw+=.3*vt,b.tw+=X*.42*zt,b.hw-=X*.1*zt,b.lx+=X*.3*zt,yt[0]+=.08*Qt,yt[1]-=.14*Qt,yt[2]-=.34*Qt,Gt[0]+=.16*ot,Gt[1]+=.36*ot,Gt[2]+=.08*ot}if(Math.abs(tt)>.02){let X=Pt(tt,-1.1,1.1),gt=Math.max(0,X),mt=Math.max(0,-X);b.hz+=X*.27,b.c+=mt*.42-gt*.12,b.fw+=mt*.12+gt*.62,b.hp+=gt*.22-mt*.32,b.hP+=-mt*.1-gt*.25;for(let te of[b.hl0,b.hr0])te[0]+=Math.abs(X)*.16,te[1]+=mt*.42+gt*.34,te[2]+=mt*.36-gt*.62;b.hl0[1]+=mt*.1,b.hr0[2]-=gt*.12;let _t=Pt(Math.abs(X)-.45,0,.6);b.sl[3]+=Math.sign(X)*_t*.2,b.sr[3]+=Math.sign(X)*_t*.34,b.sl[1]+=_t*.03,b.sr[1]+=_t*.05}if((N.imb||0)>.03){let X=Pt(N.imb*2.4),gt=H>0?-1:1,mt=gt>0?b.hl0:b.hr0,_t=gt>0?b.hr0:b.hl0;mt[0]+=.12*X,mt[1]-=.16*X,_t[1]+=.62*X,_t[0]+=.12*X,b.lx+=H*.5*X,b.c+=.18*X}if(rt>.05){let X=P*11.5,gt=P*9.2+2.1;b.hl0[0]=Ae(b.hl0[0],.52,rt*.8),b.hr0[0]=Ae(b.hr0[0],.52,rt*.8),b.hl0[1]+=(.26+Math.sin(X)*.3)*rt,b.hl0[2]+=Math.cos(X)*.3*rt,b.hr0[1]+=(.14+Math.sin(gt)*.34)*rt,b.hr0[2]+=Math.cos(gt)*.28*rt,b.tw+=Math.sin(P*7.3)*.2*rt,b.lx+=Math.sin(P*8.9)*.3*rt,b.c+=(.1+Math.sin(P*10.7)*.05)*rt}if(Math.abs(V)>.08){let X=Math.abs(V),gt=V>0?1:0;b.sl[1]+=.075*X,b.sr[1]+=.06*X,b.sl[3]+=.28*V,b.sr[3]+=.25*V,b.sl[4]+=.04*V,b.sr[4]-=.04*V,b.hz+=V*.2,b.c=Ae(b.c,.42,X),b.fw=Ae(b.fw,gt?.5:.62,X),b.hp-=(1-gt)*.2*X;let mt=(_t,te)=>_t.map((vt,zt)=>Ae(vt,te[zt],X));v(b,mt(b.hl0,gt?[.56,.05,-.2]:[.56,.12,.4]),mt(b.hr0,gt?[.6,.22,.12]:[.6,-.02,.22]))}if(ht>.1){let X=it>0?-1:1;b.sl[5]=b.sr[5]=-X*.36*ht,b.hl=-H*.1+X*.05*ht;let gt=X<0?b.hr0:b.hl0,mt=X<0?b.hl0:b.hr0;gt[1]+=.2*ht,gt[0]+=.12*ht,mt[2]+=.12*ht}let ct=Pt(((N.skate||0)-.12)*2);ct>0&&!i.sk.bd?p(b,I,ct,W):t.ph=0}function p(b,I,P,N){t.ph=(t.ph+I*Ae(.62,.85,Pt(N/3)))%1;let F=(ht,V)=>{let tt=hn(.38,.72,V)*(1-hn(.74,1,V)),ut=Math.sin(Pt((V-.72)/.28)*Math.PI);return[ht*(.09+tt*.26),ut*.075,.06-tt*.3+(1-hn(0,.3,V))*.05,ut*.12,ht*(.13+tt*.27),ht*tt*.2]},W=t.ph,k=F(1,W),H=F(-1,(W+.5)%1),J=Math.sin((W+.03)*Math.PI*2),it=Math.sin((W-.06)*Math.PI*2);for(let ht=0;ht<6;ht++)b.sl[ht]=Ae(b.sl[ht],k[ht],P),b.sr[ht]=Ae(b.sr[ht],H[ht],P);let lt={hx:J*.12,c:.34-.1*Math.cos((W*2-.1)*Math.PI*2),fw:.56+.05*Math.cos(W*4*Math.PI),lx:J*.18,tw:J*.24,hw:-J*.1,hY:J*.05,hP:.08};for(let ht in lt)b[ht]=Ae(b[ht],lt[ht],P);v(b,[.33,-.26+Math.max(0,-it)*.12,Ae(b.hl0[2],.12-it*.34,P)],[.35,-.28+Math.max(0,it)*.12,Ae(b.hr0[2],.1+it*.32,P)]),b.pd=[[.12,-.62,-.8-it*.1],[-.12,-.62,-.8+it*.1]]}function y(b,I,P){let{P:N,world:F}=i,W=ve(1,0,0).applyQuaternion(N.rot),k=tt=>F.height(N.pos.x+W.x*tt,N.pos.z+W.z*tt)-N.pos.y-W.y*tt,H=k(.16),J=k(-.15),it=Math.atan2(H-J,.31),lt=hn(.42,.58,Mn(P*.13+9,3.7))*2-1,ht=Math.sin(P*1.5)*.5+.5,V=hn(.55,.75,Mn(P*.17,8.1))-hn(.55,.75,Mn(P*.17+30,8.1));b.c=.1+ht*.012,b.hx=lt*.055,b.hl=lt*.09,b.lx=-lt*.12,b.hz=-.005,b.fw=.17+ht*.025+Math.abs(V)*.04,b.hp=-.04,b.tw=V*.2-lt*.06,b.hY=V*.75+h(P*.3,5)*.3,b.hP=.06+h(P*.21,6)*.22,b.hR=-lt*.03,b.kl=lt<0?.12:-.02,b.kr=lt>0?-.12:.02,b.sl=[.16,H+.045,.03,0,.05,it],b.sr=[-.15,J+.045,-.04,0,-.07,it],v(b,[.3,-.11,.24],[.27,-.13,.2]),b.plant=[[.44,.3],[-.4,.17]],b.sw=[6,.8]}function _(b,I,P){let{P:N,G:F,inp:W,ttl:k}=i,H=N.wy||0,J=N.wx||0,it=Pt(H/4.6,-1,1),lt=Math.abs(it),ht=F.air,V=k.t,tt=Pt((ht+V)/1.1,.35,1),ut=Pt(ht/Math.max(ht+V,.3)),st=Math.sin(Pt((ut-.1)/.84)*Math.PI)**1.2,dt=(N.popped?1:.35)*(1-hn(.1,.36,ht)),ft=Pt((N.tk[0]+N.tk[1])/2),rt=F.grab?1-hn(.06,.2,V):1-hn(.1,.36,V),wt=ve(0,1,0).applyQuaternion(N.rot).y,pt=Pt(Math.abs(J)/3)*(1-lt*.5),Lt=[Math.sin(P*3.3+1.2),Math.sin(P*4.1)];b.c=Ae(Ae(.1+(.3*st+lt*.16+Lt[0]*.05)*tt+.55*ft+pt*.2,-.06,dt),.05,rt),b.fw=Ae(Ae(.06+.3*st*tt+ft*.55+Pt(J*.05,-.12,.35)*(1-ft),.02,dt),.36,rt)+W.ry*.2,b.hz=Ae(-.03+.07*st*(1-ft),.05,dt)-.03*rt,b.hp=Ae(-.1,.06,dt)-.12*ft,J<-1.5&&ht<.4&&(b.fw-=.3*(1-ht/.4)),b.tw=it*.55*(1-rt*.8)-(N.wind||0)*.25-N.sh*.6+(1-lt)*tt*(1-rt)*(.38*Math.cos(ut*4.4-.6)),b.hw=it*.02+N.sh*.1,b.lx=it*.34+Lt[1]*.06+(N.wz||0)*.06-(1-lt)*tt*(1-rt)*.42*Math.sin(ut*4.4+.2),b.hl=it*.12;{let se=k.p.clone().sub(N.pos).add(ve(0,-.9,0)).normalize().applyQuaternion(N.rot.clone().invert()),Mt=Math.atan2(se.x,se.z),U=1-hn(1.35,2,Math.abs(Mt));b.hY=Ae(it-N.sh*.3,Pt(Mt,-1.25,1.25),U*(lt>.25||rt>.2?1:.6)),b.hP=Ae(pt>.3?Pt(J*.2,-.75,.6):.12,Pt(Math.asin(Pt(-se.y,-1,1))*.75,-.6,.75),wt>.2?U:0),b.hR=-b.lx*.1}let B=N.sh*.95-it*.3*(1-rt),It=(.05+lt*.04+Lt[1]*.03)*tt*(1-rt),Ot=st*tt*(1-rt)*(1-ft),Jt=W.ly*.26+(.12+.4*Ot)*(1-rt)-.1*rt;b.sl=[.09+rt*.03,.26*N.tk[0]*(1-N.tk[1]),It-.26*Ot+.06*rt,Jt-It*.6,B+.05,it*.06],b.sr=[-.09-rt*.03,.26*N.tk[1]*(1-N.tk[0]),-It-.3*Ot+.02*rt,Jt+It*.8,B-.03,it*.06],b.kl=-.04,b.kr=.04;let Et=se=>{let Mt=se>0?0:1,U=Pt(se*it),w=Pt(-se*it),Y=1-lt,Z=Mt?[.52,-.02,.2]:[.5,.26,.34],ct=Math.cos(ut*5.2+(Mt?2.5:0)),X=Math.sin(ut*5.2+(Mt?2.5:0)),gt=Mt?[.24,-.42,.34]:[.28,-.34,.4],mt=Mt?[.52,-.08,.22]:[.48,.04,.36];return[.5-w*.12+X*.05*Y+Lt[Mt]*.03,(.05+ct*.24)*Y-U*.14+w*.32+Lt[1-Mt]*.07,(.06-X*.3)*Y-U*.26+w*.3+Lt[Mt]*.06].map((_t,te)=>Ae(Ae(Ae(_t,gt[te],ft*.85),Z[te],dt),mt[te],rt*.85))};v(b,Et(1),Et(-1)),b.pd=[[.55,-.25,-.6],[-.65,-.35,-.35]],b.pk=3.4,b.hk=dt>.3?[11.5,.6]:[7.6,.5],ht<.2&&(b.ck=[30,.8]),F.grab&&M(b,P)}function M(b,I){let{G:P,sk:N}=i;if(N.bd){Object.assign(b,Nu[P.grab.s>0?"L":"R"][P.grab.g],{abs:1,c:1.05});return}let F=Qy[P.grab.g],W=P.grab.s<0,k=W?1:0;W&&(F=jy(F)),b.c=1.04,b.fw=F.fw,b.lx=F.lx||0,b.tw=F.tw||0,b.hw=0,b.hz=F.hz||0,b.hy=F.hy||0,b.hp=-.1,b.sl=F.sl.slice(),b.sr=F.sr.slice();for(let it=0;it<7;it++){let lt=f(b),ht=d(lt,k).distanceTo(u(F.at[0]?b.sr:b.sl,F.at))-.47;if(ht<.005)break;b.sl[1]+=ht*.55,b.sr[1]+=ht*.5,P.grab.g!="method"&&(b.fw=Math.min(1.5,b.fw+ht*.5)),b.lx+=(W?-1:1)*ht*(F.at2?0:.5)}b.at=[],b.at[k]=F.at,F.at2&&(b.at[1-k]=F.at2);let H=F.f||[.5,.3,0],J=[H[0],H[1]+Math.sin(I*3.7)*.05,H[2]+Math.cos(I*3.1)*.05];W?b.hl0=J:b.hr0=J,b.hY=(W?-1:1)*.35+b.tw*.6,b.hP=Pt(b.fw*.45,0,.6),b.pd=[[.5,.1,-1],[-.5,.1,-1]],b.pk=5,b.el=[.4,.4,0],b.er=[-.4,.4,0]}function A(b,I,P){let{P:N}=i,F=Pa(N.yaw-Math.atan2(N.vel.x,N.vel.z)),W=Math.cos(F),k=Math.sin(F),H=Math.abs(k),J=Pt(N.bx||0,-1.15,1.15),it=Pt(J+Pt(N.bxv||0,-2.5,2.5)*.16,-1.2,1.2),lt=Pt(Math.abs(it)-.25,0,.9),ht=N.arm==1&&N.low||0,V=N.wind||0,tt=N.rs||0,ut=h(P*.9,1),st=h(P*.8,2);b.c=.36+H*.06+ht*.6+lt*.22,b.fw=.34+H*.08+ht*.35+it*k*.62+lt*.1,b.lx=it*W*1.25+ut*.1,b.hx=-it*W*.13,b.hz=-.02-it*k*.12,b.hl=it*W*.16,b.hp=-.06;let dt=-F;b.tw=Pt(dt,-1.5,1.5)*.5*(Math.abs(F)>2.2?.5:1)-V*.7+Pt(tt*.09,-.5,.5),b.hw=Pt(dt,-1.5,1.5)*.12,b.hY=Math.abs(dt)>2.2?1.7*Math.sign(dt||1):Pt(dt,-1.35,1.35),b.hP=.3,b.hR=it*W*.2;let ft=Ae(.105,.17,H);b.sl=[ft,0,.03*W,0,.03,0],b.sr=[-ft,0,-.03*W,0,-.05,0],b.kl=.12*H,b.kr=-.12*H;let rt=-Math.sign(k||1),wt=pt=>{let Lt=pt>0?0:1,B=H*(rt*pt>0?1:0),It=H-B,Ot=P*10.5+(Lt?2.3:0);return[.56+B*.02-It*.04+lt*.06,.02+(Lt?-.05:.06)+B*.08+It*.14-pt*it*W*.52+Math.abs(it)*H*.24+(Lt?ut:st)*.16+Math.sin(Ot)*.26*lt,.12+B*.08-It*.06-it*k*.42+pt*st*.1+Math.cos(Ot)*.26*lt-ht*.25]};v(b,wt(1),wt(-1)),b.pd=[[.75,-.5,-.3],[-.7,-.6,-.35]],b.pk=3.6,b.hk=[9,.5],t.want=-J*.17,t.tx=ve(-k,0,W)}function E(b,I,P){let{P:N}=i,F=Math.sin(P*1.3)*.05;if(N.lift?.tb){Object.assign(b,{c:.18,fw:.02,hz:-.06,tw:.15,hY:.2+h(P*.3,5)*.8,hP:.05}),b.sl=[.13,0,.03,0,0,0],b.sr=[-.13,0,-.03,0,0,0],v(b,[.3,-.12,.3],[.32,-.34,.2]),b.pd=[[.1,-.5,-.9],[-.1,-.5,-.9]];return}Object.assign(b,{c:.92,hz:-.12,hy:.06,hp:-.05,lx:.12}),b.fw=.1+h(P*.25,3)*.12,b.tw=.1+h(P*.2,4)*.3,b.hY=h(P*.22,5)*1.8,b.hP=.12+h(P*.3,6)*.4,b.sl=[.17,.02,.24,.14+F,.05,0],b.sr=[-.15,.03,.2,.08-F*.7,-.08,0],v(b,[.24,-.36,.3],[.44,-.16,.16]),b.pd=[[.1,-.5,.7],[.35,-.4,.7]]}function C(b){let{P:I,sk:P}=i,N=P.bd?e_:t_,F=0;for(;F<N.length-1&&I.ut>=N[F+1][0];)F++;let W=N[F][1],k=N[Math.min(N.length-1,F+1)][1],H=F<N.length-1?hn(.35,1,(I.ut-N[F][0])/(N[F+1][0]-N[F][0])):0;for(let J in k){let it=W[J]??(Array.isArray(k[J])?k[J]:0);b[J]=Array.isArray(k[J])?k[J].map((lt,ht)=>Ae(it[ht],lt,H)):Ae(it,k[J],H)}b.abs=1,b.pd=[[.4,-.15,-1],[-.45,-.1,-1]]}function D(b,I){let{P,G:N,S:F,K:W,DM:k,rag:H,world:J,RP:it,sk:lt,ttl:ht}=i,V=P.vel.length(),tt=F.state=="menu"&&!k.on,ut=Math.max(b,.001);if(P.st=="crash"&&H.on){lt.uf.value=Pt(V/20,.05,1),lt.bend(Pt(H.imp*.03,0,.3),Pt(H.imp*.03,0,.3),b),lt.drive(H),t.fresh=1,t.st="crash";return}(s.distanceTo(P.pos)>4||t.st=="still"!=tt)&&(t.fresh=1),s.copy(P.pos);let st=tt?"still":P.st,dt=t.st;t.st=st,a=Math.max(1,Math.ceil(b*240)),o=b/a,t.fresh&&(e.copy(P.vel),t.d=t.dv=t.lift=t.tip=t.sl=t.gk=0,t.roll=P.tilt||0,t.ab.t=9);let ft=P.vel.clone().sub(e).clampLength(0,14);e.copy(P.vel);let rt=st=="ground"||st=="rail",wt=st=="rail"?Ky:P.n,pt=rt&&!tt?Pt(ft.dot(wt),-5,9):0;t.wob=rt?Math.min(1,Math.max((P.wob||0)*1.6,Pt((Math.abs(P.bf||0)-.4)*1.7),Pt((P.imb||0)*2.6))):0,t.tone=Ae(t.tone,(.7+.3*W.brace)*(1-.4*t.wob),t.fresh?1:Bs(8,b));let Lt=Math.sqrt(Pt(t.tone,.3,1.4));t.dv+=pt*.9;{let ot=Math.abs(P.tilt||0);st=="ground"&&dt=="ground"&&(t.dv+=Pt(ot-(t.at0??ot),-.2,.2)*1.4),t.at0=ot}{let ot=rt?7.6*Lt:20,yt=rt?.56:1;for(let Gt=0;Gt<a;Gt++)t.dv+=(-t.d*ot*ot-2*yt*ot*t.dv)*o,t.d+=t.dv*o}let B=t.d>0?Wp(t.d,.4):Wp(t.d,.12);{let ot=Math.asin(Pt(ve(0,0,1).applyQuaternion(P.rot).y,-1,1));t.sp0=t.fresh?ot:Ae(t.sp0,ot,Bs(1.6,b)),t.sl=rt?Pt(t.sp0-ot,-.5,.5):0}if(t.ab.t+=b,st=="ground"&&dt=="air"&&N.air>.3&&!t.fresh){let ot=Math.abs(P.wy)>1?Math.sign(P.wy):t.ab.s=-t.ab.s;t.ab={t:0,s:ot,k:Pt(.35+pt*.09,0,1)}}let It={c:.2,fw:.3,lx:0,tw:0,hx:0,hy:0,hz:0,hp:0,hw:0,hl:0,hY:0,hP:0,hR:0,kl:0,kr:0};t.want=0,tt?y(It,b,I):st=="ground"?x(It,b,I):st=="air"?_(It,b,I):st=="rail"?A(It,b,I):st=="lift"?E(It,b,I):C(It),It.sl||=[.13,0,0,0,0,0],It.sr||=[-.13,0,0,0,0,0];let Ot=P.rot.clone();t.roll=tt?0:rt?Ae(t.roll,(P.tilt||0)*(P.stop>.2?.5:1),Bs(st=="rail"?9:40,b)):t.roll*Math.exp(-5*b),t.tip=Ae(t.tip,t.want,Bs(10,b)),Math.abs(t.tip)>.001&&t.tx&&Ot.multiply(new pe().setFromAxisAngle(t.tx,t.tip)),Math.abs(t.roll)>1e-4&&Ot.multiply(new pe().setFromAxisAngle(ve(0,0,1),t.roll));let Jt=Ot.clone().invert(),Et=n.clone().invert().multiply(Ot);Et.w<0&&Et.set(-Et.x,-Et.y,-Et.z,-Et.w),n.copy(Ot);let se=r.clone();r.set(Et.x,Et.y,Et.z).multiplyScalar(t.fresh?0:2/ut).clampLength(0,9);let Mt=t.fresh?ve():r.clone().sub(se).clampLength(0,4),U=ft.clone().applyQuaternion(Jt);if(!tt&&st!="up"&&t.s.fw){let ot=f({...It,c:t.s.c.x,fw:t.s.fw.x,tw:t.s.tw.x,lx:t.s.lx.x}),yt=ot.C.sub(ot.H).add(ve(0,.2,0).applyQuaternion(ot.tq)),Gt=yt.clone().cross(U.clone().negate()).divideScalar(.19),kt=st=="air"?.12:.34;c("fw",Pt(Gt.x*kt,-4,4)),c("lx",Pt(-2*Gt.z*kt*.8,-4,4)),c("tw",Pt(Gt.y*kt-(rt?Mt.y*.35:0),-3,3)),c("hP",Pt(Gt.x*kt*.5,-2,2)),st=="air"&&(c("sl4",-Mt.y*.5),c("sr4",-Mt.y*.42),c("sl3",-Mt.x*.2),c("sr3",-Mt.x*.24))}if(st=="ground"&&dt=="air"&&lt.fv&&(lt.fv.x+=pt*.9,lt.fv.y+=pt*.7),st=="air"&&dt=="ground"&&P.popped&&!t.fresh){c("c",-7),c("fw",-1.2);for(let ot=0;ot<2;ot++)t.hv[ot].y+=ot?1.2:2.6,t.hv[ot].z+=ot?2.2:3}P.lk=0;let w={};for(let ot in qp){let yt=ot=="c"&&It.ck||It.sw||qp[ot];w[ot]=l(ot,It[ot]||0,yt[0]*Lt,yt[1])}w.c=Pt(w.c+B/.46,-.1,1.16),w.fw+=l("ff",rt?Pt(B,0,.4)*1.5:0,rt?7:6,rt?.6:.9);let Y=rt?[34,.9]:st=="up"?[9,.9]:[11,.55];for(let ot of["sl","sr"])w[ot]=It[ot].map((yt,Gt)=>l(ot+Gt,yt,Y[0]*(ot=="sr"?.9:1),Y[1]));let Z=it.clone();if(st=="air"){let ot=1-Math.exp(-N.air*5);t.lift=Ae(t.lift,Pt(w.c,0,1.1)*.34*hn(0,.28,ht.t),Bs(8,b)),Z.add(ve(0,.92*ot,0)).sub(ve(0,.92*ot-t.lift,0).applyQuaternion(P.rot)),ht.t<.25&&Z.lerp(it,1-ht.t/.25)}else t.lift=Ae(t.lift,0,Bs(20,b)),t.lift>.001&&Z.add(ve(0,t.lift,0).applyQuaternion(P.rot));lt.root.quaternion.copy(Ot),lt.root.position.copy(Z);let ct=[0,0];if(st=="ground"&&!lt.bd){let ot=ve(0,1,0).applyQuaternion(Ot),yt=P.n.y/Math.max(.5,ot.dot(P.n)),Gt=(kt,de)=>{let O=ve(kt[0],kt[1],kt[2]+de).applyQuaternion(Ot).add(Z);return Pt((J.height(O.x,O.z)+.012-O.y)*yt,-.03,.22)};for(let kt of[w.sl,w.sr]){let de=Gt(kt,.8),O=Gt(kt,0),Rt=Gt(kt,-.7),j=Pt((de-Rt)/1.5,-.12,.12),at=1-Math.min(1,Math.abs(P.press));kt[1]+=O*at,kt[3]-=j*at,ct[0]+=Pt((de-O-j*.8)/.41,-.05,.4)*at/2,ct[1]+=Pt((Rt-O+j*.7)/.29,-.05,.4)*at/2}}let X=f(w),gt=Ul(w.fw*.62,w.tw,w.lx*-.34),mt=[],_t=st=="air"&&It.at?1:0;t.gk=_t?Math.min(1,t.gk+b/.24):Math.max(0,t.gk-b/.16),_t&&(t.at=It.at);for(let ot=0;ot<2;ot++){let yt=ot?-1:1,Gt=ot?It.hr0:It.hl0,kt=[0,0,0],de=It.abs?ve(...(ot?It.R:It.L)||[yt*.4,.8,.2]):ve(Gt[0]*yt,Gt[1],Gt[2]).applyQuaternion(gt).add(X.C),[O,Rt]=It.sw||It.hk||(ot?[8.4,.5]:[9.4,.46]),j=O*Lt;(t.fresh||!t.h[ot])&&(t.h[ot]=de.clone(),t.hv[ot]=ve());let at=t.h[ot],Ct=t.hv[ot],Dt=ve();!tt&&st!="up"&&(Ct.addScaledVector(U,-.3),Ct.addScaledVector(Mt.clone().cross(at.clone().sub(X.C)),-.35),Dt.copy(r).cross(r.clone().cross(ve(at.x,0,at.z))).multiplyScalar(-.45));for(let Je=0;Je<a;Je++)Ct.x+=((de.x-at.x)*j*j-2*Rt*j*Ct.x+Dt.x)*o,Ct.y+=((de.y-at.y)*j*j-2*Rt*j*Ct.y+Dt.y)*o,Ct.z+=((de.z-at.z)*j*j-2*Rt*j*Ct.z+Dt.z)*o,at.addScaledVector(Ct,o);let ee=at.clone(),ke=t.at&&t.at[ot];if(ke&&t.gk>0){let Je=hn(0,1,t.gk),vi=u(ke[0]?w.sr:w.sl,ke);ee.lerp(vi,Je),ee.x+=yt*Math.sin(Je*Math.PI)*.12,_t&&Je>=1&&(at.copy(vi),Ct.multiplyScalar(.5)),kt[0]=.02*yt*Je,kt[1]=-.03*Je,kt[2]=.05*Je}else{let Je=ve(0,1,0).applyQuaternion(X.tq),vi=ee.clone().sub(X.H);vi.addScaledVector(Je,-Pt(vi.dot(Je),0,.62));let bs=vi.length();if(bs<.23&&ee.addScaledVector(bs>.001?vi.divideScalar(bs):ve(yt,0,0),.23-bs),!It.abs){let yi=S(w,ot,X);T(ee,yi[0],yi[1],.14,yt)}kt[1]=Pt((ee.y-d(X,ot).y)*.35,-.02,.06)}let nn=d(X,ot,kt),be=ee.clone().sub(nn),Rn=be.length();Rn>.535&&ee.copy(nn).addScaledVector(be,.535/Rn),mt[ot]=ee,w[ot?"cr":"cl"]=kt}w.el=(It.el||[.1,.1,0]).map((ot,yt)=>l("el"+yt,ot,9,.8)),w.er=(It.er||[-.1,.1,0]).map((ot,yt)=>l("er"+yt,ot,9,.8));let te=R(It,w,X,mt,Ot,Jt,Z,b);if(st=="ground"||st=="rail"||st=="air"){let ot=st=="ground"?P.press:0,yt=P.arm==1&&st=="ground"&&P.low||0,Gt=st=="ground"?Math.abs(P.tilt||0)*.15+Pt(((P.N??W.grav)/W.grav-1)*.08,-.03,.2):st=="rail"?-.03:0;lt.bend(Gt*.7+ct[0]+Math.max(0,ot)*.42+yt*.04-Math.max(0,-ot)*.03,Gt*.7+ct[1]+Math.max(0,-ot)*.46+yt*.03,b)}else lt.bend(0,0,b);lt.uf.value=Pt(V/24,.06,1.2);let vt=w.tw+Pt(w.hY-w.tw,-1.3,1.3),zt=Pt(w.hP,w.fw-1.15,w.fw+.55),Qt=lt.bd&&It.abs&&st!="up";if(lt.set(Dr.P({raw:1,...w,hY:void 0,head:vt-w.tw*.5,hpitch:zt-w.fw*.32+.08,hroll:w.hR+w.lx*.2,L:Qt?It.L:mt[0].toArray(),R:Qt?It.R:mt[1].toArray(),abs:Qt?1:0,pl:te[0],pr:te[1]}),1,b),t.e=w,t.fresh=0,st=="up")lt.blend(hn(0,.65,P.ut),lt.bd?hn(0,.65,P.ut):hn(1.2,1.7,P.ut));else if(lt.sn&&(lt.sn=null),!tt){let ot=lt.points(),yt=H.pre;H.pre={p:ot,v:yt&&yt.p.length==ot.length&&dt==st?ot.map((Gt,kt)=>Gt.clone().sub(yt.p[kt]).divideScalar(ut)):null,t:I}}}function S(b,I,P){let N=I?-1:1,F=ve(.095*N,0,0).applyQuaternion(P.hq).add(P.H),W=u(I?b.sr:b.sl,[0,0,.17,-.05]),k=W.clone().sub(F),H=Math.min(k.length(),(Ia+zu)*.998),J=k.normalize(),it=(Ia*Ia-zu*zu+H*H)/(2*H),lt=Math.sqrt(Math.max(0,Ia*Ia-it*it)),ht=ve(.18*N+(I?b.kr:b.kl),.15,1.6);return ht.addScaledVector(J,-ht.dot(J)).normalize(),[F,F.clone().addScaledVector(J,it).addScaledVector(ht,lt),W]}function T(b,I,P,N,F){let W=P.clone().sub(I),k=Pt(b.clone().sub(I).dot(W)/(W.lengthSq()||1)),H=b.clone().sub(I).addScaledVector(W,-k),J=H.length();J>=N||(H.x+=F*.05,b.addScaledVector(H.normalize(),N-J))}function R(b,I,P,N,F,W,k,H){let{P:J,world:it,sk:lt}=i,ht=[];for(let V=0;V<2;V++){let tt=V?-1:1,ut=N[V].clone().applyQuaternion(F).add(k),st=ve(...b.pd?b.pd[V]:[.18*tt,-.55,-.8]).normalize().applyQuaternion(F);(t.fresh||!t.p[V])&&(t.p[V]=st.clone(),t.pw[V]=ve(),t.hw[V]=ut.clone(),t.hvw[V]=J.vel.clone());let dt=t.p[V],ft=t.pw[V],rt=ut.clone().sub(t.hw[V]).divideScalar(Math.max(H,.001)),wt=rt.clone().sub(t.hvw[V]).clampLength(0,2.2);if(t.hw[V].copy(ut),t.hvw[V].copy(rt),b.plant&&!lt.bd){let B=ve(b.plant[V][0],0,b.plant[V][1]).applyQuaternion(F).add(k);B.y=it.height(B.x,B.z)+.02,dt.copy(B.sub(ut).normalize()),ft.set(0,0,0)}else{ft.addScaledVector(wt,-.7);let B=b.pk||6.5,It=ve();for(let Jt=0;Jt<a;Jt++)It.copy(st).sub(dt).multiplyScalar(B*B),It.y-=6.7,It.addScaledVector(dt,-It.dot(dt)).addScaledVector(ft,-.64*B),ft.addScaledVector(It,o),ft.addScaledVector(dt,-ft.dot(dt)).clampLength(0,9),dt.addScaledVector(ft,o).normalize();let Ot=it.height(ut.x+dt.x*Nr,ut.z+dt.z*Nr)+.04;if(ut.y+dt.y*Nr<Ot){let Jt=Pt((Ot-ut.y)/Nr,-.98,.9),Et=Math.sqrt(1-Jt*Jt)/(Math.hypot(dt.x,dt.z)||1);dt.set(dt.x*Et,Jt,dt.z*Et),ft.y<0&&(ft.y*=-.15)}}let pt=dt.clone().applyQuaternion(W),Lt=S(I,V,P);for(let B of[.35,.6,.85]){let It=N[V].clone().addScaledVector(pt,B*Nr),Ot=It.clone();T(It,Lt[0],Lt[1],.13,tt),T(It,Lt[1],Lt[2],.11,tt),It.x*tt<.1&&It.y<.75&&(It.x=tt*.1),pt.addScaledVector(It.sub(Ot),1/(B*Nr)).normalize()}ht[V]=pt.toArray()}return ht}return D.M=t,D}var Dn=(i,t,e,n,s,r,a)=>({k:"jump",x:i,z:t,R:e,h:n,T:s,Ld:r,w:a}),Bt=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),un=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),Zn={cloudline:{n:"Cloudline Park",d:"Three jump lines, rail garden, superpipe",time:"cycle",sc:[...un(-112,-385,8,100,(i,t)=>Dn(i,t,7,1.5,8,19,7)),...un(-70,-370,6,128,(i,t)=>Dn(i,t,10,2.5,13,25,8)),...un(-18,-330,4,198,(i,t)=>Dn(i,t,16,4.6,24,40,11)),{k:"pipe",x:112,z0:-330,z1:-60},{k:"dome",x:112,z:30,r:13,h:2.6},{k:"roller",x:112,z:90,w:16,h:1.5,len:16},{k:"roller",x:112,z:120,w:16,h:1.7,len:16},{k:"cone",x:46,z:94,r:7,h:2.2},{k:"cone",x:58,z:-121,r:5.5,h:1.6},...un(84,-20,2,110,(i,t)=>({k:"cone",x:i,z:t,r:8,h:3.4})),{k:"dome",x:-40,z:420,r:18,h:3.6},{k:"dome",x:30,z:440,r:14,h:2.8}],rails:[Bt("box",34,-400,9),Bt("box",58,-400,12),Bt("rail",34,-350,11),Bt("flatdown",58,-350,13),Bt("kink",34,-298,15),Bt("rainbow",58,-298,11,{A:1.5}),Bt("s",34,-242,14),Bt("up",58,-242,12),Bt("kink",34,-186,18),Bt("box",58,-186,10,{h:.7}),Bt("rail",34,-128,20),Bt("rainbow",58,-128,14,{A:2.1}),Bt("flatdown",34,-64,17),Bt("ledge",58,-64,14),Bt("kink",34,8,22),Bt("s",58,8,18),Bt("rainbow",46,85,18,{A:2.7}),Bt("rail",34,150,24),Bt("kink",58,150,20),Bt("ledge",112,180,16),Bt("rail",100,240,14),Bt("rainbow",124,240,12,{A:1.6}),Bt("box",5,330,16),Bt("kink",46,240,18),Bt("rainbow",46,320,14,{A:1.8}),...un(12,-392,9,82,(i,t,e)=>Bt(["rail","flatdown","rainbow","box","kink","up","rail","s","rainbow"][e],i,t,12+e%3*3,{A:1.3+e%3*.4})),...un(82,150,3,80,(i,t,e)=>Bt(["s","flatdown","rainbow"][e],i,t,14,{A:2}))],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["XL line",-18,-425,74],["Rail garden",46,-440,34],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[14,-380],[14,-300],[74,-340],[74,-180],[14,-160],[14,-60],[74,-60],[74,60],[14,90],[14,190],[74,200],[74,300],[-92,-330],[-92,-200],[-92,-80],[-92,40],[-92,160],[-92,260],[96,-280],[96,-200],[96,-110]],b:[[-148,-452,14,10,.2,5],[140,452,20,12,-.2,6],[-128,455,13,10,.3,5],[96,470,12,9,.1,5]]},crown:{n:"Crown Slopestyle",d:"Contest course: rails, giant kickers, pipe finish",time:"teal",sc:[...[-215,-55,110].flatMap(i=>[Dn(-40,i,11,2.9,15,29,9),Dn(2,i,16,4.4,23,40,11),Dn(48,i,19,5.5,30,48,12)]),{k:"pipe",x:0,z0:275,z1:500},{k:"cone",x:-52,z:235,r:11,h:4},{k:"cone",x:54,z:240,r:11,h:4}],rails:[Bt("flatdown",-36,-455,16),Bt("rainbow",0,-455,18,{A:2.4}),Bt("kink",36,-455,19),Bt("box",-18,-455,14),Bt("rail",18,-455,16),Bt("up",-36,-385,17),Bt("s",0,-385,20),Bt("flatdown",36,-385,18),Bt("ledge",18,-385,15),Bt("rail",-18,-385,18),Bt("kink",-36,-318,24),Bt("rail",0,-318,26),Bt("rainbow",36,-318,22,{A:3.2}),Bt("box",18,-318,16,{h:.75}),Bt("log",-18,-318,16)],spots:[["Course start",0,-505,30],["Kicker row, medium",-40,-275,52],["Kicker row, big",2,-285,64],["Kicker row, giant",48,-290,74],["Pipe finish",0,215,46]],lifts:[["chair_lift",[[-94,500],[-94,-510]]]],lamps:[-440,-340,-240,-130,-20,90,200,310,420].flatMap(i=>[[-72,i],[80,i+30]]),b:[[-60,-528,16,9,.1,5],[62,-532,14,9,-.15,5],[70,520,22,12,.1,6]]},ridge:{n:"Wolf Ridge",d:"Natural gully, spines, cliffs, tight trees",time:"violet",sc:[...un(0,-420,7,140,(i,t,e)=>({k:"cliff",x:[-70,62,-64,78,-82,58,-70][e],z:t,w:[26,30,24,32,28,30,34][e],h:[2.8,3.8,4.6,5.2,3.6,6,7.2][e],run:22})),...un(0,-470,22,46,(i,t,e)=>({k:"dome",x:(e%2?1:-1)*(58+Math.sin(e*2.7)*26),z:t+Math.cos(e*3.1)*12,r:5+e%3*1.8,h:1.6+e%4*.5}))],rails:[Bt("log",60,-380,14),Bt("log",-58,-150,17),Bt("log",64,90,18),Bt("log",-66,330,20)],spots:[["The gully",3,-575,34],["Spine face",70,-540,30],["Cliff bands",-70,-520,32],["Lower gully",27,60,40]],lifts:[["chair_lift",[[150,540],[150,-590]]]],lamps:[]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...un(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...un(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),Dn(-60,-250,9,2.2,9,26,8),Dn(58,60,11,2.8,12,32,9),Dn(-50,260,12,3,14,34,9)],rails:[Bt("log",6,-330,13),Bt("log",-22,-90,16),Bt("log",30,170,15),Bt("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...un(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...un(0,-318,7,96,(i,t,e)=>[Bt("ledge",-5,t,11),Bt("ledge",6,t+3,9,{h:.75}),Bt("kink",-1,t+14,13)][e%3]),...un(0,-300,6,110,(i,t,e)=>Bt(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:un(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...un(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...un(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...un(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.2,len:20})),Dn(0,-300,8,1.8,9,20,8),Dn(0,-200,9,2.1,10,22,8),Dn(0,-95,10,2.5,12,25,9),Dn(0,30,12,3.1,15,30,10),Dn(0,165,14,3.8,19,36,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...un(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[Bt("rainbow",50,-330,12,{A:1.4}),Bt("rainbow",50,-265,15,{A:2}),Bt("box",50,-205,14),Bt("rainbow",48,-90,20,{A:3}),Bt("s",48,-20,20),Bt("rail",48,110,18),Bt("rainbow",46,170,24,{A:3.6}),Bt("kink",-62,60,18),Bt("flatdown",-62,120,15),Bt("box",-62,185,18),Bt("rail",-62,250,22),Bt("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var fn=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ei=(i,t,e)=>i+(t-i)*e,si=(i,t,e)=>(e=fn((e-i)/(t-i)),e*e*(3-2*e)),Yp=i=>Math.atan2(Math.sin(i),Math.cos(i)),gs=Math.PI/180,zl=class{constructor(t=0){this.x=t,this.v=0}to(t,e,n,s=0){let r=this.x-t+s*n,a=this.v-s+e*r,o=Math.exp(-e*n);return this.x=t+(r+a*n)*o,this.v=s+(a-e*(r+a*n))*o,this.x}},La=[{n:"Follow",low:[2.6,10,5.5],high:[2.95,18.5,1],fov:69,off:1,gain:.55},{n:"Far",low:[5.4,14,4],high:[6,20,1],fov:58,off:1.3,gain:.6},{n:"Low",low:[2.3,3,8],high:[2.5,8,5],fov:80,off:1.1,gain:.8}],$p=.92,Nl=class{constructor(t,e,n){this.cam=t,this.w=e,this.o=n,this.s={};for(let s of["x","y","z","yaw","th","D","off","side","fov","roll","lift","push","dip","ny","nt","orb","aim","need"])this.s[s]=new zl;this.k={air:0,rail:0,fall:0,lift:0,slow:0},this.sd=1,this.near=[],this.nt=0,this.live=!1,this.hit=0}ahead(t,e,n,s,r,a){let o=l=>this.w.height(t+s*l,n+r*l)-e;return Math.atan((o(a*.5)*2+o(a))/(a*2))}feature(t,e,n,s,r){let a=fn(r*2.9,24,62),o=a*.45,l=0,c=0,h=0,f=0,d=(u,m,v)=>{let x=(u-t)*n+(m-e)*s,p=(u-t)*-s+(m-e)*n;if(x<1||x>a)return 0;let y=si(a,o,x)*si(1,4,x)*si(v+5,v,Math.abs(p));return y>f&&(f=y,h=p),y};for(let u of this.w.rails||[])l=Math.max(l,d(u.pts[0][0],u.pts[0][2],1));for(let u of this.w.park?.sc||[])u.k=="jump"&&(c=Math.max(c,d(u.x,u.z,u.w/2)));return[l,c,h]}gather(t,e){let n=this.w,s=[];for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let c=n.cells?.get?.((Math.floor((t+n.hd)/128)+o)*64+Math.floor((e+n.hd)/128)+l);if(c?.a)for(let h=0;h<c.a.length;h+=4){let f=c.a[h]-t,d=c.a[h+2]-e;f*f+d*d<900&&s.push([c.a[h],c.a[h+2],fn(.5+c.a[h+3]*.1,.8,1.7),c.a[h+1]+c.a[h+3]])}}let r=t+1024>>5,a=e+1024>>5;for(let o=-1;o<2;o++)for(let l=-1;l<2;l++)for(let c of n.bl?.get?.((r+o)*4096+a+l)||[])c[3]>.5&&s.push([c[0],c[2],c[3]+.6,c[1]+c[3]]);for(let o of n.towers||[])Math.hypot(o[0]-t,o[2]-e)<30&&s.push([o[0],o[2],o[5]?3:.9,1e9]);for(let o of n.park?.lamps||[])Math.hypot(o[0]-t,o[1]-e)<30&&s.push([o[0],o[1],.75,1e9]);this.near=s}update(t,e){let n=this.s,s=Math.hypot(n.x.x-e.pos.x,n.y.x-$p-e.pos.y,n.z.x-e.pos.z);if(!this.live||this.o.init&&s>1.4||s>9){this.live=!0,n.yaw.x=this.o.yaw,this.last=this.o.yaw,this.hold=null,this.nt=0,this.o.shake=this.hit=0;for(let r=0;r<4;r++)this.solve(20,e);for(let r of["dip","roll","orb"])n[r].x=n[r].v=0}this.o.init=0,t>0&&this.solve(t,e),this.place()}solve(t,e){let n=this.s,s=this.k,r=La[e.view]||La[0],{P:a,G:o,ttl:l,inp:c}=e,h=a.st,f=a.vel,d=e.rate,u=Math.hypot(f.x,f.z),m=f.length(),v=(Z,ct,X)=>s[Z]+=(ct-s[Z])*(1-Math.exp(-X*t)),x=h=="air"?Math.min(l.t,3):0,p=h=="air"?o.air+x:0,y=v("air",h=="air"?si(.25,.8,p):0,7),_=si(.7,2.4,p),M=v("rail",h=="rail"?1:0,5),A=v("fall",h=="crash"||h=="up"?1:0,h=="crash"?4:1.6),E=v("lift",h=="lift"?1:0,2);this.o.yaw!==this.last&&(this.hold=this.o.yaw);let C=n.yaw.x;u>(h=="crash"?5:1.4)&&!a.pipe?(C=Math.atan2(f.x,f.z),this.hold=null):this.hold!=null&&(C=this.hold);let D=Ei(Ei(Ei(4.2,1.8,y),3.4,M),1.3,A)*(this.hold!=null?1:fn((u-.8)/5,.12,1));a.pipe&&(D=1.5);let S=h=="crash"?.5:1.1;n.yaw.to(n.yaw.x+fn(Yp(C-n.yaw.x),-S,S),D,t);let T=n.yaw.x,R=Math.sin(T),b=Math.cos(T),I=e.pos,P=h=="crash"?.12:$p,N=h=="ground"&&a.n?a.n.x*P:0,F=h=="ground"&&a.n?a.n.z*P:0,W=h=="ground"&&a.n?Math.max(.1,a.n.y)*P:P,k=h=="crash"?7:11;n.x.to(I.x+N,k,t,f.x*d),n.z.to(I.z+F,k,t,f.z*d),n.y.to(I.y+W,Ei(Ei(8,7,y),5,A),t,f.y*d);let H=u>1||h=="air"?Math.atan2(f.y,Math.max(u,3)):0,J=fn(u*.75,5,15),it;if(h=="air"&&l.t<3){let Z=Math.max(1.5,Math.hypot(l.p.x-I.x,l.p.z-I.z));it=.5*H+.5*Math.atan2(l.p.y-I.y,Z)}else it=.4*H+.6*this.ahead(I.x,Zp(this.w,I,h),I.z,R,b,J);let[lt,ht,V]=h=="ground"?this.feature(I.x,I.z,R,b,u):[0,0,0],tt=Zp(this.w,I,h),ut=this.w.height(I.x+R*J,I.z+b*J),st=this.w.height(I.x+R*J*2,I.z+b*J*2),dt=h=="ground"?si(.06,.26,(2*ut-tt-st)/J):0,ft=n.need.to(Math.max(lt,ht,dt,y,M,A,E),3,t),rt=[0,1,2].map(Z=>Ei(r.low[Z],r.high[Z],ft)),wt=fn(-(rt[1]+1.5*M+2*y*_+4*A+1*E)*gs+r.gain*it,-46*gs,6*gs);n.th.to(wt,Ei(3.4,2.6,Math.max(y,A)),t);let pt=e.portrait?1.12:1,Lt=si(3,26,m),B=.75*_*y*si(.05,.6,x);n.D.to((rt[0]+.25*Lt*(1-A)+B+A*(.9*si(2,10,m)-.25)+.5*E-.1*M)*pt,3,t),n.aim.to(rt[2]*gs,3,t),n.fov.to(r.fov+5*Lt,1.6,t);let It=fn(-n.yaw.v/Math.max(d,.2)*u*.12,-1,1);n.side.to(It,2.4,t),h=="ground"&&Math.abs(n.side.x)>.3&&(this.sd=Math.sign(n.side.x)),lt>.3&&Math.abs(V)>.7&&Math.abs(n.side.x)<.3&&(this.sd=-Math.sign(V));let Ot=this.sd*(.56+.22*Math.max(lt,M,ht*.8))*(1-.7*A)*(1-E)+.45*It*(1-y);n.off.to(Ot*r.off,2.6,t),n.roll.to(fn(n.yaw.v/Math.max(d,.2)*u*.1,-1,1)*2*gs*(1-y)*(1-A),3,t),this.o.shake>0&&(this.hit=Math.min(2.8,this.hit+fn(this.o.shake,0,.5)*7),this.o.shake=0);let Jt=this.hit*(1-Math.exp(-22*t));this.hit-=Jt,n.dip.v-=Jt,n.dip.to(0,7.5,t);let Et=h=="lift"||h=="crash"||h=="up"||v("slow",h=="ground"&&m<.9?1:0,3)>.7;n.ny.to(Et?-(c?.rx||0)*1.5:0,4,t),n.nt.to(Et?(c?.ry||0)*.35:0,4,t),n.orb.to(h=="crash"?-this.sd*.75:0,h=="crash"?1.7:1.1,t),(this.nt-=t)<=0&&(this.nt=.3,this.gather(I.x,I.z));let se=this.eye(),Mt=this.e,U=0,w=0;for(let Z of[.45,.75,1,1.25]){let ct=n.x.x+(se.x-n.x.x)*Z+f.x*d*.12,X=n.z.x+(se.z-n.z.x)*Z+f.z*d*.12,gt=n.y.x+(se.y-n.lift.x-n.y.x)*Z,mt=this.w.height(ct,X)+.75*Math.min(1,Z);U=Math.max(U,(mt-gt)/Z)}n.lift.to(fn(U,0,5),U>n.lift.x?9:2.5,t);let Y=n.D.x;for(let Z of this.near){if(Z[3]<n.y.x)continue;let ct=Z[0]-n.x.x,X=Z[1]-n.z.x,gt=-(ct*Mt.fx+X*Mt.fz)/Y,mt=ct*Mt.rx+X*Mt.rz-n.push.x*fn(gt);if(gt<-2||gt>1.6)continue;let _t=si(-2,0,gt)*si(1.6,1.15,gt),te=Z[2]-Math.abs(mt-n.off.x*fn(gt));if(te>0){let vt=-Math.sign(mt-n.off.x*fn(gt)||1)*te*_t;Math.abs(vt)>Math.abs(w)&&(w=vt)}}n.push.to(fn(w,-2.4,2.4),6,t),this.o.yaw=this.last=Yp(T),n.yaw.x=this.o.yaw}eye(){let t=this.s,e=t.yaw.x+t.ny.x+t.orb.x,n=fn(t.th.x+t.nt.x,-1.2,.3),s=t.D.x,r=t.off.x+t.push.x,a={fx:Math.sin(e),fz:Math.cos(e)};return a.rx=-a.fz,a.rz=a.fx,this.e=a,this.t=n,(this.c||=new z).set(t.x.x-a.fx*Math.cos(n)*s+a.rx*r,t.y.x-Math.sin(n)*s+t.lift.x+t.dip.x,t.z.x-a.fz*Math.cos(n)*s+a.rz*r)}place(){let t=this.s,e=this.cam,n=this.eye(),s=this.e,r=this.w.height(n.x,n.z)+.35,a=.18,o=n.y-r;o<a&&(n.y=r+(o>-a?(o+a)*(o+a)/(4*a):0));let l=t.D.x,c=t.off.x+t.push.x,h=Math.atan2(c*.3,l),f=t.yaw.x+t.ny.x+t.orb.x+h,d=this.t+t.aim.x-Math.atan2(t.lift.x*.9,l);e.position.set(n.x,n.y+.1,n.z),e.up.set(0,1,0),e.lookAt(e.position.x+Math.sin(f)*Math.cos(d),e.position.y+Math.sin(d),e.position.z+Math.cos(f)*Math.cos(d)),e.rotateZ(t.roll.x),this.o.pos.copy(e.position),this.o.look.set(t.x.x,t.y.x,t.z.x),this.o.fov=n_(t.fov.x,e.aspect),e.fov=this.o.fov,e.updateProjectionMatrix()}},Zp=(i,t,e)=>e=="rail"||e=="lift"?t.y:i.height(t.x,t.z),n_=(i,t)=>t>=1.4?i:fn(2*Math.atan(Math.tan(i*gs/2)*Math.sqrt(Math.min(1.4/t,2.2)))/gs,i,88);function Jp(i,t,e,n){let s=t.big,r=s&&i.park.sc.reduce((u,m)=>Math.hypot(m.x-t.x,m.z-t.l)<Math.hypot((u?.x??1e9)-t.x,(u?.z??1e9)-t.l)?m:u,null),a=r?.T??(t.big?12:0),o=r?.Ld??18,l=(r?.w??2)/2,c=s?["pan","under","ride"][e%3]:e%2?"dolly":"pan",h=s?a*.16:.9,f=[[t.l-9,1],[t.l,1.2],[t.l+a*.5+2,1+h],[t.l+a+5,1.2],[t.l+a+(s?o*.5:9),1],[t.l+a+(s?o:14),1]].map(([u,m])=>new z(t.x,(s&&u>t.l&&u<t.l+a?i.height(t.x,t.l-.4):i.height(t.x,u))+m,u));if(c=="ride"||c=="dolly")return{kind:c,side:Math.sign(n.x||1)};let d=null;for(let u of[-1,1])for(let m of[0,1,2,3])for(let v of c=="pan"&&s?[1.4,2.6,4,5.5,7]:[1.3,2.2,3.4]){let x=new z(t.x+u*(c=="under"?l+3.2+m:l+5+m*1.6),0,c=="under"?t.l+a+o*(.75+m*.12):t.l+(s?a*(.35+m*.15):4+m*2));x.y=i.height(x.x,x.z)+v;let p=-v*.4-m*.1;for(let y of f)for(let _=.12;_<.95;_+=.12){let M=x.y+(y.y-x.y)*_,A=i.height(x.x+(y.x-x.x)*_,x.z+(y.z-x.z)*_);M<A+.25&&(p-=1.2)}(i.hitTree?.(x.x,x.y,x.z,3.5)||i.hitRock?.(x.x,x.y,x.z)||i.hitHouse?.(x.x,x.y,x.z))&&(p-=9);for(let y of i.rails||[])Math.hypot(y.pts[0][0]-x.x,y.pts[0][2]-x.z)<2.5&&(p-=2);p+=1.2*u*Math.sign(n.x||1),(!d||p>d.sc)&&(d={sc:p,p:x,kind:c})}return c=="under"&&(d.lip=f[1]),d}var Fl=class{constructor(t,e){this.cam=t,this.w=e,this.s={};for(let n of["x","y","z","px","py","pz","fov"])this.s[n]=new zl}cut(t,e,n){this.q=t,this.first=!0,this.step(1e-4,e,n,1),this.first=!1}step(t,e,n,s,r=!0){let a=this.s,o=this.q,l=this.cam,c=this.first?60:1,h=this.first?.2:t,f=(E,C,D,S=0)=>{for(let T=0;T<c;T++)a[E].to(C,D,h,S);return a[E].x},d=o.p?o.p.distanceTo(e):4,u=Math.hypot(n.x,n.z)||1,m=Math.min(1.6,d*.07),v=o.lip?si(o.lip.z-10,o.lip.z+1,e.z):1,x=o.lip||e,p=f("x",Ei(x.x,e.x+n.x/u*m,v),8,n.x*s*v),y=f("y",Ei(x.y,e.y+.95,v),5.5,n.y*s*v),_=f("z",Ei(x.z,e.z+n.z/u*m,v),8,n.z*s*v);if(o.kind=="dolly"){let E=n.x/u,C=n.z/u,D=f("px",e.x+E*1.5-C*o.side*3.7,4,n.x*s),S=f("pz",e.z+C*1.5+E*o.side*3.7,4,n.z*s);l.position.set(D,f("py",Math.max(e.y+.75,this.w.height(D,S)+.5),4,n.y*s),S)}else l.position.copy(o.p);let M=Math.max(2,Math.hypot(l.position.x-p,l.position.y-y,l.position.z-_)),A=(o.kind=="under"?.3:.34)*(r?1:.72);l.fov=f("fov",fn(2*Math.atan(1.7/A/2/M)/gs,15,56),2.2),l.up.set(0,1,0),l.lookAt(p,y,_),l.updateProjectionMatrix()}};function Kp(i,t,e){let n=innerWidth,s=innerHeight;i.setViewOffset(n,s,t?-n*e:0,t?0:s*.2,n,s)}var At=i=>document.getElementById(i),xt=(i,t=0,e=1)=>i<t?t:i>e?e:i,le=(i,t,e)=>i+(t-i)*e,Kt=(i=0,t=0,e=0)=>new z(i,t,e),ai=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),Me=(i,t)=>1-Math.exp(-i*t),ge={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},oi={day:{n:"Midday",el:36,az:-38,sun:[1,.95,.86],si:4.7,z:[.018,.13,.47],m:[.09,.36,.74],h:[.5,.75,.92],c:[1.05,1.05,1.08],s:[1,.88,.66],env:.72,fog:1/17e3,fs:[.95,.92,.85],cl:.5,snow:0,ex:.74,vol:5e-5,night:0,wind:.35},teal:{n:"Morning",el:25,az:-58,sun:[1,.8,.6],si:5.8,z:[.018,.14,.36],m:[.13,.42,.62],h:[.86,.72,.62],c:[1.15,.8,.7],s:[1,.66,.4],env:.72,fog:1/16e3,fs:[1.05,.74,.52],cl:.56,snow:0,ex:.96,vol:11e-5,night:0,wind:.3},sunset:{n:"Sunset",el:11,az:14,sun:[1,.6,.38],si:6,z:[.035,.075,.25],m:[.26,.24,.44],h:[1.05,.52,.36],c:[1.3,.66,.52],s:[1,.5,.24],env:.76,fog:1/13e3,fs:[1.1,.5,.3],cl:.58,snow:0,ex:.92,vol:9e-5,night:0,wind:.3},violet:{n:"Dusk",el:24,az:-105,sun:[1,.62,.46],si:5.8,z:[.06,.11,.29],m:[.3,.33,.5],h:[.95,.62,.6],c:[.92,.74,.86],s:[.95,.52,.42],env:.82,fog:1/16e3,fs:[.95,.52,.55],cl:.54,snow:0,ex:1.12,vol:1e-4,night:0,wind:.3},haze:{n:"Pink haze",el:14,az:6,sun:[1,.6,.5],si:3.4,z:[.82,.42,.48],m:[.95,.46,.52],h:[1.02,.52,.55],c:[1.05,.6,.62],s:[1,.5,.4],env:.85,fog:1/520,fs:[1.3,.72,.62],cl:.2,snow:0,ex:.98,vol:6e-4,night:0,wind:.6},night:{n:"Night",el:40,az:30,sun:[.5,.66,1],si:.85,z:[.004,.007,.03],m:[.007,.012,.045],h:[.016,.026,.075],c:[.05,.06,.11],s:[.08,.11,.2],env:.8,fog:1/9e3,fs:[.03,.05,.1],cl:.36,snow:0,ex:1.7,vol:3e-4,night:1,wind:.25},storm:{n:"Snowfall",el:40,az:20,sun:[.86,.92,1],si:1.05,z:[.42,.48,.55],m:[.5,.56,.63],h:[.62,.68,.75],c:[.7,.75,.8],s:[.4,.4,.4],env:1.25,fog:1/520,fs:[.7,.75,.8],cl:.98,snow:1,ex:.92,vol:.0011,night:0,wind:1.6}},Hu={low:{hp:720,ms:4,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{hp:900,ms:4,sh:2048,near:260,nr:66,far:1500,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6,vol:7,ssr:0},npc:3,soft:0},high:{hp:1080,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,vol:14,ssr:20,hq:1},npc:5,soft:16},ultra:{hp:1600,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:20,vol:26,ssr:34,hq:1},npc:6,soft:20}},Ha=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),$={place:ge.get("park","cloudline"),spot:0,sky:null,q:ge.get("q",Ha?"medium":"high"),look:{gear:0,...Tl[0],...ge.get("look",{})},snd:ge.get("snd",!0),cam:ge.get("cam",0)%La.length,mus:ge.get("mus",!0),ov:ge.get("ov2",!1),state:"boot"};Zn[$.place]||($.place="cloudline");var li=new URLSearchParams(location.search);li.get("q")&&($.q=li.get("q"));li.get("safe")&&($.q="low");li.get("sky")&&($.sky=li.get("sky"));li.get("place")&&($.place=li.get("place"));var Ye={...Hu[$.q]||Hu.medium},Le=new qo({canvas:At("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});Le.shadowMap.enabled=!0;Le.shadowMap.type=uu;Le.toneMapping=Ti;Le.outputColorSpace=ps;Le.debug.checkShaderErrors=!1;Fp(Le.domElement);var Ze=new Ds;Ze.fog=new Xo(16777215,1e-5);var ne=new mn(62,1,.12,6e4),wn=new Ma(16777215,4);wn.castShadow=!0;wn.shadow.mapSize.set(Ye.sh,Ye.sh);var Fa=34;Object.assign(wn.shadow.camera,{left:-Fa,right:Fa,top:Fa,bottom:-Fa,near:1,far:420});wn.shadow.bias=-4e-4;wn.shadow.normalBias=.05;wn.shadow.radius=2.2;Ze.add(wn,wn.target);var Bn=new Ma(16777215,0);Bn.castShadow=!0;Bn.shadow.mapSize.set(Ye.sh2,Ye.sh2);var kl=190;Object.assign(Bn.shadow.camera,{left:-kl,right:kl,top:kl,bottom:-kl,near:1,far:1100});Bn.shadow.bias=-9e-4;Bn.shadow.normalBias=.35;Bn.shadow.autoUpdate=!1;Bn.shadow.needsUpdate=!0;Ze.add(Bn,Bn.target);var Gu=Kt(1e9,0,0);xp(Ye.soft);yp();var Wl=Ep(),Jl=new fe(new rl(100,48,32),Wl);Jl.frustumCulled=!1;Jl.renderOrder=5;Ze.add(Jl);var Vr=Cp(Ha?2200:5e3);Ze.add(Vr);var et=new Ml(Ze,Ye);et.initTrees(Le);var Jn=new wl(Ze,Ye.spray),Zi=new Aa(Ze),Hs=new Aa(Ze),We=null,zn=new Al,ye=new Cl;ye.on=$.snd;ye.mus=$.mus;var i_=new Ke(4,4,{type:An,samples:Ye.ms}),On=new vl(Le,i_);On.renderToScreen=!0;var s_=new yl(Ze,ne);On.addPass(s_);var gi=null;if(Ye.L){for(let i of[On.renderTarget1,On.renderTarget2])i.depthTexture=new br(4,4,qi);gi=new bl(ne,Ye.L),gi.lights=[wn,Bn],On.addPass(gi)}var Qu=new Ir(new bt(256,256),.22,.55,1.15);Qu.enabled=!!Ye.bloom;On.addPass(Qu);var Ji=new Pr({uniforms:{tDiffuse:{value:null},uEx:{value:1},uSp:{value:0},uSunP:{value:new z},uSunC:{value:new Ft},uT:{value:0},uA:{value:1},uN:{value:0},uFl:{value:0},uPx:{value:new bt(.001,.001)},uShp:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl,uShp;uniform vec2 uPx;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
{vec3 a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo*.92,hi*1.08);}
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
if(uSunP.z>0.&&uSunP.x>0.&&uSunP.x<1.&&uSunP.y>0.&&uSunP.y<1.){float vis=smoothstep(2.5,8.,dot(texture2D(tDiffuse,uSunP.xy).rgb,vec3(.33)));vec2 q=(u-uSunP.xy)*vec2(uA,1.);float rr=length(q),an=atan(q.y,q.x);float st=pow(abs(cos(an*3.+.4)),60.)*exp(-rr*9.)+pow(abs(cos(an*7.+1.)),90.)*exp(-rr*16.)*.7;c+=uSunC*vis*(st*2.2+exp(-rr*26.)*1.6);}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.42);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`});On.addPass(Ji);zp(On,Le);var Hl=1,kr=null;function Xa(){let i=innerWidth||2,t=innerHeight||2,e=devicePixelRatio||1,n=kr?kr[0]:Math.round(i*e),s=kr?kr[1]:Math.round(t*e),r=Math.min(1,Math.max(1080,Ye.hp)/Math.min(n,s)),a=Math.round(n*r),o=Math.round(s*r),l=Math.min(1,Ye.hp/Math.min(a,o))*Hl,c=Math.round(a*l/2)*2,h=Math.round(o*l/2)*2,f=o/t,d=h/t;Le.setPixelRatio(1),(Le.domElement.width!=a||Le.domElement.height!=o)&&Le.setSize(a,o,!1),On._pixelRatio=1,On.setSize(c,h),ne.aspect=i/t,ne.updateProjectionMatrix(),Jn.m.material.uniforms.uH.value=Vr.material.uniforms.uH.value=t*d,Ji.uniforms.uA.value=i/t,Ji.uniforms.uPx.value.set(1/(i*d),1/(t*d)),Ji.uniforms.uShp.value=le(.85,.45,xt((d/f-.6)/.4))}addEventListener("resize",()=>{kr=null,Xa()});Xa();try{new ResizeObserver(([i])=>{let t=i.devicePixelContentBoxSize?.[0],e=devicePixelRatio||1;!t||Math.abs(t.inlineSize-innerWidth*e)>3||Math.abs(t.blockSize-innerHeight*e)>3||(kr=[t.inlineSize,t.blockSize],Xa())}).observe(Le.domElement,{box:"device-pixel-content-box"})}catch{}var r_=Ye.L?Ye.L.hq?5:3:2,_s=new cl(16773336,0,60,.62,.65,1.4),ju=Array.from({length:r_},()=>new hl(16763274,0,46,1.5));_s.visible=!1;Ze.add(_s,_s.target);for(let i of ju)i.visible=!1,Ze.add(i);function a_(i){_s.visible=!!i;for(let t of ju)t.visible=!!i;_s.intensity=60*xt(i*1.6),et.lampH&&(et.lampH.material.emissiveIntensity=9*i)}var Fu=null,o_=new Mr(Le),Ga=oi.day;for(let i in oi)oi[i].k=i;var ze={h:16.6,last:0,ev:0,busy:!1,w:null,sun:null},Os=[[0,"night"],[4.9,"night"],[6.1,"teal"],[8.6,"day"],[15.8,"day"],[17.9,"sunset"],[19,"violet"],[20.3,"night"],[24,"night"]];function tf(i){let t=0;for(;t<Os.length-2&&i>=Os[t+1][0];)t++;let e=oi[Os[t][1]],n=oi[Os[t+1][1]],s=xt((i-Os[t][0])/(Os[t+1][0]-Os[t][0])),r={};for(let c in e)r[c]=typeof e[c]=="number"?le(e[c],n[c],s):Array.isArray(e[c])?e[c].map((h,f)=>le(h,n[c][f],s)):(s<.5?e:n)[c];let a=i>5.3&&i<19.7,o=a?(i-5.3)/14.4:(i+4.3)%24/9.6,l=xt(Math.min(o,1-o)*(a?14:9));return r.el=Math.max(2.5,(a?43:46)*Math.sin(Math.PI*o)),r.az=a?le(-98,64,o):le(-60,70,o),r.sun=a?r.sun:oi.night.sun,r.si=(a?le(5.2,4.2,xt(r.el/30)):.85)*l*l*(3-2*l),r.night=a?xt(1-(r.el-1)/9)*.6*(i>12||i<7?1:0):1,r.k="cycle",r}function Ya(i){if($.sky=i,ge.set("sky",i),i=="cycle"){ze.sun=null,Wu(tf(ze.h),"cycle",1);return}Wu(oi[i]||oi.day,i,1)}function l_(i){if($.sky!="cycle"||(ze.h=(ze.h+i*24/780)%24,(ze.last+=i)<.2))return;ze.last=0,Wu(tf(ze.h),"cycle",0),(ze.ev+=.2)>4&&(ze.ev=0,h0());let t=ie.uSun.value;ze.w&&!ze.busy&&(!ze.sun||ze.sun.angleTo(t)>.035)&&(ze.busy=!0,ze.sun=t.clone(),ze.w.postMessage({sun:t.toArray()}))}function c_(){if(!ze.w){try{ze.w=new Worker("bake.js")}catch{return}ze.w.onmessage=i=>{if(ze.busy=!1,$.sky!="cycle"||ze.id!=$.place)return;let{a:t,b:e}=i.data,n=et.M,s=et.Qd;for(let r=0,a=0;r<t.length;r++,a+=4)n[a+3]=t[r],s[a+1]=e[r];ie.uMask.value.needsUpdate=!0,ie.uNrm.value.needsUpdate=!0}}ze.id=$.place,ze.busy=!1,ze.w.postMessage({H:et.HS,N:et.N,S:et.S,n:et.q.gi})}function Wu(i,t,e){Ga=i;let n=i.el*Math.PI/180,s=i.az*Math.PI/180+Math.PI;ie.uSun.value.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n)).normalize(),wn.color.setRGB(...i.sun),wn.intensity=i.si,ie.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.si/4),ie.uFogSun.value.setRGB(...i.fs),ie.uNight.value=i.night,ie.uWind.value=i.wind,ie.uCloud.value=t=="day"?.5:t=="storm"||t=="haze"?0:.35,a_(t=="cycle"?Math.max(.001,i.night):i.night),Ze.fog.color.setRGB(...i.h),Ze.fog.density=i.fog;let r=Wl.uniforms;r.cZ.value.setRGB(...i.z),r.cM.value.setRGB(...i.m),r.cC.value.setRGB(...i.c),r.cH.value.setRGB(...i.h),r.cS.value.setRGB(...i.s),r.uCl.value=i.cl,r.uStar.value=i.night,r.uDisc.value=0,Ji.uniforms.uEx.value=i.ex,Ji.uniforms.uSunC.value.setRGB(...i.s).multiplyScalar(t=="storm"?0:t=="sunset"?.22:gi?.5:1),gi&&(gi.a.uniforms.uDen.value=i.vol,gi.a.uniforms.uVC.value.setRGB(...i.sun).multiplyScalar(i.si),gi.b.uniforms.uK.value=t=="storm"?.2:1),e&&(Gu.x=1e9),Jn.m.material.uniforms.uAmb.value.setRGB(...i.h).multiplyScalar(.7).addScalar(i.night?.02:.12),Vr.visible=!0,Vr.material.uniforms.uA.value=i.snow?1:.1,Vr.material.uniforms.uCol.value.setRGB(...i.h).multiplyScalar(1.35),r.uDisc.value=t=="storm"?0:1;for(let[a]of[[Zi],[Hs]])a.m.material.uniforms.uD.value.setRGB(i.h[0]*.42+i.m[0]*.25,i.h[1]*.46+i.m[1]*.3,i.h[2]*.5+i.m[2]*.4);e&&(h0(),et.H&&et.bakeSun(ie.uSun.value))}function h0(){let i=Ga,t=Wl.uniforms;t.uDisc.value=0;let e=new Ds,n=new fe(Jl.geometry,Wl);e.add(n);let s=new Ft(...i.h).lerp(new Ft(...i.sun),.25).multiplyScalar(i.night?.7:.62),r=new fe(new Sr(90,32).rotateX(-Math.PI/2),new ei({color:s}));r.position.y=-6,e.add(r),Fu?.dispose(),Fu=o_.fromScene(e,.02,.1,200),Ze.environment=Fu.texture,Ze.environmentIntensity=i.env,t.uDisc.value=1,t.uDisc.value=i.k=="storm"?0:1}var Nn={grav:["Gravity",10.8,5,18,.1],slow:["Time scale",1,.2,1,.05],turn:["Turn speed",1,.5,1.8,.05],grip:["Edge hold",1,.4,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Balance help",.45,0,1,.05],tough:["Forgiving landings",1,.4,2.5,.05],mag:["Rail magnet",1,0,2,.05],brace:["Strength in a fall",1,0,2,.05]},Qp=[["General",["grav","slow"]],["Skis",["turn","grip"]],["Jump",["pop","spin","flip"]],["Help",["land","tough","mag"]],["Ragdoll",["brace"]]],qu={Realistic:{},Easy:{land:1,tough:1.35,mag:1.7,pop:1.1,spin:1.12,flip:1.1},"No assists":{land:0,tough:.85,mag:.35}},Vt=Object.fromEntries(Object.entries(Nn).map(([i,t])=>[i,t[1]]));if(ge.get("twv",0)!=9){for(let i of["tw5","pn5","mine5"])ge.set(i,null);ge.set("twv",9)}for(let[i,t]of Object.entries(ge.get("tw5",{})))Nn[i]&&(Vt[i]=t);var Fn=ge.get("pn5","Realistic"),g={pos:Kt(),vel:Kt(),yaw:0,rot:new pe,st:"ground",lean:0,slip:0,crouch:0,prev:Kt(),n:Kt(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},nt={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},ae={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},me=zn.read(),Hr=Kt(0,1,0),$a=(i=g.rot)=>Kt(0,0,1).applyQuaternion(i);function Za(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(g.yaw),o=Math.cos(g.yaw));let l=et.height(i,t),c=(l-et.height(i-a*r,t-o*r))/r,h=(et.height(i+o*.4,t-a*.4)-et.height(i-o*.4,t+a*.4))/.8;return{h:l,n:Kt(-a*c-o*h,1,-o*c+a*h).normalize()}}function u0(i,t){let e=Math.sin(t),n=Math.cos(t);return Kt(e,-(i.x*e+i.z*n)/Math.max(i.y,.2),n).normalize()}function Wr(i,t){let e=u0(i,t),n=i.clone().cross(e);return new pe().setFromRotationMatrix(new Zt().makeBasis(n,i,e))}function Qi(){et.boot=1,et.warm(g.pos),et.boot=0}function kn(){let i=ae.sp/3.6;g.pos.set(ae.x,et.height(ae.x,ae.z),ae.z),g.prev.copy(g.pos),je.copy(g.pos),g.yaw=ae.yaw+(ae.sw?Math.PI:0),g.vel.set(Math.sin(ae.yaw)*i,0,Math.cos(ae.yaw)*i),$e.on=!1,We&&(We.sn=null,Gs(0)),g.st="ground",g.rail=null,g.n=Za(ae.x,ae.z,g.vel.x,g.vel.z).n,g.vel.addScaledVector(g.n,-g.vel.dot(g.n)).setLength(i),g.rot.copy(Wr(g.n,g.yaw)),g.bf=g.bfv=g.imb=g.cat=g.sv=g.wz=g.bx=g.bxv=0,g.N=Vt.grav,g.pp=null,g.lean=g.wind=g.sh=g.slip=g.press=g.wx=g.wy=g.tilt=g.tv=0,g.arm=g.held=g.low=0,f0(),nt.butter=nt.butT=0,nt.line=[],Zi.reset(),Hs.reset(),Re.yaw=ae.yaw,Re.init=1,Li("")}function f0(){g.ext=g.q=g.th=g.lb=g.lbv=g.ed=g.om=g.ov=g.stop=g.chg=g.lr=g.pw=g.pth=g.chk=g.kv=g.offr=g.wob=g.land=0,g.pend=null}var Xu=0;function xi(i,t=""){At("n1").textContent=i,At("n2").textContent=t,At("note").className="on",Xu=1.8}var Br=0;function Li(i,t){let e=At("trick");if(!i){!t&&Br<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(Br=2.2,ji.send({t:"trick",n:i,p:""}))}function ef(i,t){try{if(Te&&Te.rumble)Te.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function d0(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();Jn.emit(g.pos.x+Math.cos(n)*s*.5,g.pos.y+.05,g.pos.z+Math.sin(n)*s*.5,g.vel.x*.55+Math.cos(n)*s*3.4*t,g.vel.y*.3+(1+Math.random()*2.6)*t,g.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var $e=new Dl(et),h_=2.5;function Kl(i="fall",t=0){if(g.st=="crash"||!We)return;let e=g.vel,n=e.length(),s=g.rot,r=Kt(g.wx||0,g.wy||0,0).applyQuaternion(s),a=Kt(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=Hr.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(Kt(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),g.st="crash",g.ct=0,g.rail=null,$e.k=Vt.brace;let l=t+n*.45;$e.start(We.points(),e,r,l>7/Math.max(.5,Vt.tough),We.bd),g.big=l>10,g.slo=0,Gs(0),g.pos.copy($e.p[0]),g.prev.copy(g.pos),g.pend&&(g.pend.r.ok=0,Kn&&(g.pend.r.w=Kn),ji.send(g.pend.r),g.pend=null),Li(Kn&&i!="solid"?"Bail: "+Kn.toLowerCase():"Bail",1),Kn="",nt.grab=null;for(let c of[Zi,Hs])c.add(g.pos.x,g.pos.y,g.pos.z,0,0,0,.05,0)}var en={o:null,v:Kt()};function Gs(i){if(i==0){en.o&&(Ze.remove(en.o),en.o=null,We.hm.beanie.visible=$.look.head==0);return}if(en.o||$.look.head!=0)return;let t=We.hm.beanie;t.updateWorldMatrix(!0,!1);let e=en.o=new fe(t.geometry,t.material);t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.castShadow=!0,Ze.add(e),t.visible=!1,en.v.copy($e.vel).multiplyScalar(.7).add(Kt(Math.random()*2-1,2.6,Math.random()*2-1)),en.w=Kt(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4)}function u_(i){let t=en.o;if(!t||en.v.lengthSq()<.01)return;en.v.y-=9*i,en.v.multiplyScalar(Math.exp(-.5*i)),t.position.addScaledVector(en.v,i);let e=Kt(0,.2,0).applyQuaternion(t.quaternion).add(t.position),n=et.height(e.x,e.z)+.07;e.y<n&&(t.position.y+=n-e.y,en.v.y=Math.abs(en.v.y)*.2,en.v.multiplyScalar(Math.exp(-6*i)),en.w.multiplyScalar(Math.exp(-7*i)),en.v.length()<.25&&en.v.set(0,0,0));let s=en.w.length();s>.05&&t.quaternion.premultiply(new pe().setFromAxisAngle(en.w.clone().divideScalar(s),s*i))}function p0(){let i=$e.p[0],t=et.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);We.snap(),$e.on=!1,g.pos.set(i.x,et.height(i.x,i.z),i.z),g.prev.copy(g.pos),je.copy(g.pos),g.yaw=e,g.st="up",g.ut=0,g.vel.set(0,0,0),g.n=Za(i.x,i.z,Math.sin(e),Math.cos(e)).n,g.rot.copy(Wr(g.n,e)),g.wind=g.sh=g.lean=g.wy=g.wx=g.press=g.bf=g.bfv=g.imb=g.cat=g.sv=g.tilt=g.tv=0,f0(),g.N=Vt.grav,g.pp=null,g.arm=2,Re.yaw=e,Zi.reset(),Hs.reset()}var f_={safety:["Melon","Indy"],mute:["Mute","Stalefish"],japan:["Japan","Roast Beef"],nose:["Nose","Nose"],tail:["Tail","Tail"],blunt:["Nose Mute","Tail Indy"],method:["Method","Stale Tweak"],truck:["Rocket","Rocket"]},d_={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function p_(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function Ql(){let i=nt.nf>0&&Math.abs(nt.spin)>1.4,t=Math.round(Math.abs(i?nt.tot:nt.spin)/Math.PI)*180,e=nt.nf||0,n=["","","Double ","Triple ","Quad "][e]||"",s=[];e&&t>=180?s.push(`${n}${nt.fd>0?"Rodeo":"Cork"} ${t}`):e?s.push(`${n}${nt.flip>0?"Frontflip":"Backflip"}`):t&&s.push(`${nt.spin>0?"Left":"Right"} ${t}`),nt.shT>.35&&!t&&s.push("Shifty");let r=[...new Set(nt.grabs)].map(a=>We.bd?f_[a][nt.gs>0?0:1]:d_[a]);return r.length&&s.push(r.join(" to ")),s.length||s.push("Straight Air"),(nt.sw?"Switch ":"")+s.join(" ")}var Xe={I:[13,3.1],tuck:.5,check:1.4,spin:4.3,hold:.6,flip:3.6,drag:.0026,late:.16,trim:1.25,yaw:1.05,look:.8,cone:1.25},nf=()=>.65*Math.max(g.tk[0],g.tk[1])+.35*Math.min(g.tk[0],g.tk[1]),$i={L:Kt(),I:Kt(13,3.1,13)};function m0(i){let t=i?0:xt(nf()+(nt.grab?.3:0)),e=1-(1-Xe.tuck)*t;return $i.I.set(Xe.I[0]*e,Xe.I[1]*e*(i?1:le(1,Xe.check,g.chk||0)),Xe.I[0]*e),$i.I}function Yu(){let i=m0(1);$i.L.set(g.wx*i.x,g.wy*i.y,(g.wz||0)*i.z).applyQuaternion(g.rot);let t=g.wy*i.y;if(Math.abs(t)>1&&g.st=="air"){let e=Hr.clone().applyQuaternion(g.rot),n=e.clone().lerp(Hr,.12).normalize();$i.L.addScaledVector(n,t).addScaledVector(e,-t)}}var sf=(i,t)=>xt((Math.sign(t)*i.lx-.08)*1.5);function Wa(i=0){let t=g.vel,e=me,n=g.st=="ground",s=n&&g.chg||0,r=Math.abs(s),a=Math.max(g.lr||0,sf(e,s)),o=n?(g.pw||0)*.78+xt((g.pth||0)*.35,-.4,.4):0,l=Math.sign(o)*Math.max(0,Math.abs(o)-.12)*1.14,c=.8+.2*i;nt.sw=$a().dot(t)<0&&Math.hypot(t.x,t.z)>2,g.popped=i?1:0,nt.air=0,nt.spin=nt.flip=nt.tot=0,nt.nf=0,nt.inv=0,nt.top=g.pos.y,nt.grab=null,nt.grabs=[],nt.shT=0,g.chk=0;let h=xt((g.N-g0())/Math.max(7,t.length()),0,2)*le(.42,.1,xt(Vt.land))*(nt.sw?-1:1);g.wy=-s*Xe.spin*le(Xe.hold,1,a)*Vt.spin*c+(n?(g.om||0)*(r>.2?.8:.25):0),g.chg=s*(1-a),g.wx=l*Xe.flip*Vt.flip*c-h+(n?xt(g.bf||0,-.6,.6)*.45*(1-.5*xt(Vt.land)):0),g.wz=0,g.wx-=2.3*Vt.flip*xt((r-.3)*2.5)*xt((Math.sign(s)*e.lx-.1)*1.8)*xt((-e.ly-.12)*1.4),nt.fd=g.wx,g.st="air",g.trm=Kt(),Yu();for(let f of et.pipes||[]){let d=g.pos.x-f.x;g.pos.z>f.z0-10&&g.pos.z<f.z1+10&&Math.abs(d)>7.5&&Math.abs(d)<12.5&&t.y>1.5&&(t.x=-Math.sign(d)*(.35+t.y*.03),g.pipe=1)}}var g0=()=>Vt.grav*.97,Kn="",xs={back:.66,front:.56,roll:.52,yaw:.74,hit:9,spin:8.5};function m_(i){let t=i.n,e=g.rot.clone().invert(),n=t.clone().applyQuaternion(e),s=-Math.atan2(n.z,n.y),r=Math.atan2(n.x,n.y),a=$a(),o=Math.hypot(g.vel.x,g.vel.z),l=Math.atan2(a.x,a.z),c=Math.atan2(g.vel.x,g.vel.z),h=ai(l-c),f=Math.abs(h)>Math.PI/2,d=o>2.5?f?ai(h+Math.PI):h:0,u=-g.vel.dot(t),m=Vt.tough*le(.86,1.17,xt(Vt.land))*(g.pipe?1.7:1),v=1-.3*xt(nf()+(nt.grab?.6:0)),x=s*(f?-1:1),p=g.wy||0,y=nt.air>.3||!!g.offr;g.pos.y=i.h;let _={t:"land",p:+(x*57.3).toFixed(0),r:+(r*57.3).toFixed(0),y:+(d*57.3).toFixed(0),i:+u.toFixed(1),a:+nt.air.toFixed(2),h:+((nt.top||0)-g.pos.y).toFixed(1),n:"",ok:1};nt.rep=_;let M=0,A=0,E=0;if(y){let C=Ql(),D=1.35-.35*et.piste(g.pos.x,g.pos.z),S=Math.max(0,u-4)/((xs.hit*v*D-4)*m),T=[[Math.abs(x)/((x<0?xs.back:xs.front)*m),x<0?"Too far back":"Over the front"],[Math.abs(r)/(xs.roll*m),"Leaning sideways"],[Math.abs(d)/(xs.yaw*m)*xt(o/6),Math.abs(p)>1.2?Math.sign(d)==Math.sign(p)?"Over-rotated":"Under-rotated":"Skis sideways"],[S,"Landed too hard"],[Math.max(0,Math.abs(p)-3.5)/((xs.spin-3.5)*m),"Still spinning"],[nt.grab&&nt.air>.6?.45:0,"Still holding the grab"]],R=1+.25*S+T[5][0]*.6;if(A=T[0][0]*R,E=Math.hypot(T[1][0],T[2][0],T[4][0])*R,M=Math.hypot(...T.map(b=>b[0])),T.sort((b,I)=>I[0]-b[0]),Kn=n.y<.3?"Landed upside down":T[0][1],_.n=C,_.e=+M.toFixed(2),_.w=M<.32?"Clean":{"Too far back":"Backseat","Over the front":"Weight forward","Leaning sideways":"Off balance"}[Kn]||(/rotated|Skis|spinning/.test(Kn)?"Skidded":/hard/.test(Kn)?"Heavy":"Off balance"),n.y<.3||Math.max(A,E)>1.7||S>1.25)return g.yaw=l,g.pend={r:_,t:0},Kl(/rotated|sideways$/.test(Kn)?"edge":"fall",u*.6);Li(C,1),nt.tr=C,M<.6?ji.send(_):g.pend={r:_,t:.8}}g.st="ground",g.offr=g.pipe=0,g.yaw=l,g.n=t,g.ext=y?0:(g.ext||0)*.5,g.land=xt(u/7.5,.05,1),g.lk=g.land*(nt.air>.25?1:0),g.bf=xt(g.bf||0,-.3,.3)*.3+Math.sign(x)*A*.5,g.bfv=Math.sign(x)*A*1.75;{let C=Math.abs(r)/xs.roll>Math.abs(d)/xs.yaw?Math.sign(r):Math.sign(d)*(f?-1:1);g.lb=C*E*.5,g.lbv=C*E*1.75}g.th=xt(r+(g.tilt||0),-.9,.9)-(g.lb||0)*y0,g.tv=0,g.q=-u,g.sv=xt(p*.8,-5,5)*Math.min(1,nt.air*1.6),g.N=g0()+u*4,g.ed=0,g.wob=M>.45?Math.min(M,1.2)*.8:0,y&&g.vel.multiplyScalar(1-.12*xt(M-.35)),nt.air>.22&&(ye.hit(xt(u/10,.12,.9),220),d0(Math.round(xt(u*6,6,90)),xt(u/7,.4,1.4)),ef(90+u*10,xt(u/11,.1,1)),Re.shake=Math.max(Re.shake,xt(u/20,0,.5))),y&&(g.wind=g.chg=g.pw=g.pth=g.lr=0),g.sh=0,nt.grab=null}var ri={t:9,p:Kt()},jp=0;function g_(){let i=g.pos.clone(),t=g.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=Vt.grav*.08,i.y<et.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function x0(){let i=g.pos,t=g.vel,e=Math.hypot(t.x,t.z),n=null;if(e>3)for(let s of et.rails){let r=s.pts[0],a=r[0]-i.x,o=r[2]-i.z;if(a*a+o*o>170)continue;let l=t.x/e,c=t.z/e,h=a*l+o*c,f=a*c-o*l,d=s.pts[1],u=Math.hypot(d[0]-r[0],d[2]-r[2]);h<.3||h>e*1.1||Math.abs(f)>.9||((d[0]-r[0])*l+(d[2]-r[2])*c)/u<.92||(!n||h<n.al)&&(n={al:h,la:f,h:e})}return n}function v0(){if(g.vel.y>3.2)return!1;let i=g.pos;for(let t of et.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,c=(a[1]-r[1])/o,h=(a[2]-r[2])/o,f=(i.x-r[0])*l+(i.y-r[1])*c+(i.z-r[2])*h;if(f<-.25||f>o+.05)continue;let d=i.x-r[0]-l*f,u=i.y-r[1]-c*f,m=i.z-r[2]-h*f,v=Math.hypot(d,m),x=.22+t.w*.75+.12*Vt.mag;if(v>x||u<-.42||u>.2||g.vel.y>.9&&u>.02)continue;let p=g.vel.x*l+g.vel.y*c+g.vel.z*h;if(Math.abs(p)<1.2)continue;let y=t.cum[s-1]+f;if(p>0&&y>t.len-.7||p<0&&y<.7)continue;nt.on=nt.air>.35&&Math.abs(nt.spin)>1.2?Math.round(Math.abs(nt.spin)/(Math.PI/2))*90:0,g.st="rail",g.rail={r:t,s:xt(y,.02,t.len-.02),v:p,off:Kt(d,u,m),h:null},nt.railT=0,nt.sws=0;let _=$a(),M=Math.atan2(l*Math.sign(p),h*Math.sign(p));g.yaw=Math.atan2(_.x,_.z),g.rel=ai(g.yaw-M),g.rk=Math.round(g.rel/(Math.PI/2));let A=d*Math.cos(M)-m*Math.sin(M),E=g.vel.x*Math.cos(M)-g.vel.z*Math.sin(M);return g.bx=xt(-A/x*.4,-.45,.45),g.bxv=xt(-E*.5,-1.2,1.2),g.bal=Math.abs(g.bx),g.rs=xt(g.wy*.5,-3,3),g.ext=0,g.wind=g.chg=g.lr=0,ye.hit(.5,900),ef(60,.4),!0}}return!1}function ql(){let i=(g.rk%4+4)%4;return(nt.on?nt.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(nt.sws?`, ${nt.sws>1?nt.sws+" ":""}Switch-up`:"")}function x_(i,t){g.kv=i.hold?Math.min(1,(g.kv||0)+t/.14):0;let e=Math.max(i.lt,i.rt,g.kv);if(g.arm==2)return e<.06&&(g.arm=0),g.held=g.low=0,0;if(g.arm!=1){if(g.low=0,e<.04)return 0;g.arm=1,g.held=g.dep=0}if(g.held+=t,g.dep=Math.max(e,g.dep-1.5*t),g.low=e,e<.6*g.dep){let n=xt(g.dep)*(.4+.6*xt(g.held/.3));return g.arm=e<.06?0:2,g.low=0,Math.max(.08,n)}return e<.04&&(g.arm=g.low=0),0}var on={edge:.05,rMin:6.5,aMax:14,lead:.06,lean:9.5,skid:.52,stop:1.3,follow:5.5,flat:.32,hard:1.55,soft:1.05,glide:.055,air:.0064,airLow:.0026,leg:11,damp:.8,push:80,give:.5},y0=.75,_0=5.2,$u=(i,t,e,n,s)=>t+(i*_0+xt((e-i)*24-t*7,-n,n))*s,Un=(i,t,e)=>(e=xt((e-i)/(t-i)),e*e*(3-2*e));function M0(i,t){g.wind=le(g.wind,i.rx*(.8+.5*Math.abs(g.chg||0)),Me(11,t));let e=i.rx-(g.chg||0),n=i.rx*g.chg>=0&&Math.abs(i.rx)>Math.abs(g.chg);g.chg+=xt(e,-t/(n?.6:.22),t/(n?.6:.22));let s=Math.abs(g.chg)>.1?sf(i,g.chg):0;g.lr=Math.max(s,(g.lr||0)-t/.15),g.lr>=s&&s>.3&&(g.chg*=Math.exp(-1.6*s*t));let r=g.pw||0;g.pw=le(r,i.ry,Me(12,t)),g.pth=((g.pth||0)+g.pw-r)*Math.exp(-t/.25)}function v_(i,t,e){nt.railT<.2&&(t=0);let n=g.pos,s=g.vel,r=Vt.grav,a=g.rail,o=a.r,l=y=>et.railAt(o,xt(y,0,o.len));nt.railT+=e,M0(i,e);let c=l(a.s),h=Math.sign(a.v);a.v+=(-c.d.y*r-h*.06*r)*e,a.s+=a.v*e,c=l(a.s),a.off.multiplyScalar(Math.exp(-11*e)),n.copy(c.p).add(a.off),s.copy(c.d).multiplyScalar(a.v);let f=l(a.s+.6).p.sub(l(a.s-.6).p).multiplyScalar(h),d=Math.atan2(f.x,f.z),u=a.h==null?0:ai(d-a.h)/e;a.h=d,a.b=le(a.b||0,u,Me(12,e));let m=Math.abs(i.lx),v=xt((m-.38)/.62),x=Math.round((g.rel+.09*(g.rs||0))/(Math.PI/2));g.rs=le(g.rs||0,-Math.sign(i.lx)*v*5.2-9*(1-v)*(1-v)*(g.rel-x*Math.PI/2),Me(15,e)),g.rel+=g.rs*e,g.yaw=d+g.rel,x!=g.rk&&((x-g.rk)%4&&nt.sws++,g.rk=x);{let y=Math.sign(i.lx)*xt(m/.38)*(1-v)*3.8+i.rx*2.2,_=1+2.4*xt(Vt.land);g.bxv=$u(g.bx,g.bxv,0,_,e)+(y+.22*a.v*a.b*h+.12*g.rs)*e,g.bx+=g.bxv*e,g.bal=Math.abs(g.bx)}let p=Hr.clone().addScaledVector(c.d,-c.d.y).normalize();if(g.rot.slerp(Wr(p,g.yaw),Me(28,e)),g.crouch=le(g.crouch,Math.max(.36,.1+.9*(g.low||0)),Me(12,e)),g.tilt=g.th=0,g.bal>1){let y=Math.sign(g.bx),_=Math.hypot(s.x,s.z)||1,M=s.x,A=s.z;s.x-=A/_*y*1.3,s.z+=M/_*y*1.3,Li(ql()+", lost balance",1),n.y+=.04,g.chg=0,Wa(),g.wz=y*1.5,Yu(),g.rcd=.6,g.rail=null,g.offr=1;return}if(t||(a.v>0?a.s>=o.len:a.s<=0)||Math.abs(a.v)<.4){let y=ql(),_=g.rs;n.y+=.05,Wa(t),t&&(s.y+=(.7+1.9*t)*Vt.pop),g.wy+=_*.8,Yu(),g.rail=null,g.rcd=.4,Li(y,1)}}function y_(i,t,e){let n=g.pos,s=g.vel,r=Vt.grav;t&&nt.air<Xe.late&&!g.popped&&(s.y+=(.6+2.2*t)*Vt.pop*(1-(nt.air/Xe.late)**2),g.popped=1,ye.hit(.12+.2*t,500)),nt.air+=e,nt.top=Math.max(nt.top,n.y),s.y-=r*e,s.multiplyScalar(1-Xe.drag*s.length()*e),(jp-=e)<0?(ri=g_(),jp=.08):ri.t-=e;let a=p_(i);a&&nt.air>.12?((!nt.grab||nt.grab.g!=a.g||nt.grab.s!=a.s)&&(nt.grab=a,nt.gH=0,nt.gs=a.s),nt.gH+=e,nt.gH>.2&&nt.grabs[nt.grabs.length-1]!=a.g&&nt.grabs.push(a.g)):nt.grab=null;let o=xt((-i.lx*i.rx-.08)*4),l=nt.grab?0:1;g.sh=le(g.sh,o*xt(i.lx-i.rx,-1.6,1.6)*.75,Me(8,e)),o>.4&&(nt.shT+=e),g.wind=le(g.wind,i.rx,Me(6,e));let c=l*Math.max(o,xt(i.rx*g.wy*.5));g.chk=le(g.chk||0,c,Me(10,e));let h=m0(),f=g.rot.clone().invert(),d=$i.L.clone().applyQuaternion(f);if(g.chg&&nt.air<Xe.late){let M=sf(i,g.chg)*(1-nt.air/Xe.late);M>0&&(d.y-=g.chg*M*(1-Xe.hold)*Xe.spin*Vt.spin*Xe.I[1],g.chg*=1-M)}else g.chg=0;l&&(d.y-=i.rx*(i.rx*g.wy>0?4:1.6)*(1-o)*Vt.spin*h.y*e,d.x+=i.ry*(i.ry*g.wx<0?2.6:1.4)*Vt.flip*h.x*e),d.multiplyScalar(Math.exp(-(.03+.9*o)*e)),$i.L.copy(d).applyQuaternion(g.rot);let u=Kt(d.x/h.x,d.y/h.y,d.z/h.z),m=et.grad(ri.p.x,ri.p.z,1.2),v=Kt(-m[0],1,-m[1]).normalize(),x=Math.hypot(s.x,s.z)||1,p=Kt();{let M=Vt.land*(.6+1.7*Un(Xe.look,Xe.look-.4,ri.t))*(l?1:.6),A=v.clone().applyQuaternion(f),E=Math.acos(xt(A.y,-1,1)),C=Un(Xe.cone,Xe.cone-.3,E)*Un(2.6,1.6,Math.abs(u.x))*xt(1.4-3*Math.abs(i.ry)),D=Math.hypot(A.x,A.z)||1;p.x=(A.z/D*E*3.2-u.x)*C,p.z=(-A.x/D*E*3.2-u.z)*C;let S=$a(),T=ai(Math.atan2(S.x,S.z)-Math.atan2(s.x,s.z)),R=Math.abs(T)>Math.PI/2?ai(T+Math.PI):T;A.y>.5&&(p.y=(-R*3.2-u.y)*Un(.95,.6,Math.abs(R))*Un(2.8,1.8,Math.abs(u.y))*xt(1.4-3*Math.abs(i.rx))*Un(Xe.look,Xe.look-.3,ri.t)),p.clampLength(0,M)}p.y-=i.lx*Xe.yaw*l*(1-o),l&&p.add(Kt(s.z/x,0,-s.x/x).applyQuaternion(f).multiplyScalar(i.ly*Xe.trim)),g.trm.lerp(p.applyQuaternion(g.rot),Me(10,e)),u.add(g.trm.clone().applyQuaternion(f));{let M=g.trm.length();M>.001&&$i.L.applyQuaternion(new pe().setFromAxisAngle(g.trm.clone().divideScalar(M),M*e))}g.wx=u.x,g.wy=u.y,g.wz=u.z;let y=u.length();y>1e-4&&g.rot.multiply(new pe().setFromAxisAngle(u.clone().divideScalar(y),y*e)).normalize(),nt.spin+=u.y*e,nt.flip+=u.x*e,nt.tot+=$i.L.lengthSq()>1?u.clone().applyQuaternion(g.rot).dot($i.L.clone().normalize())*e:u.y*e;{let M=Hr.clone().applyQuaternion(g.rot).y;M<-.25?nt.inv=1:M>.25&&nt.inv&&(nt.inv=0,nt.nf++)}if(Vt.mag&&ri.t<.8){let M=x0();if(M){let A=M.al/M.h,E=xt(2*M.la/(A*A),-1,1)*Vt.mag*e;s.x+=s.z/x*E,s.z-=s.x/x*E}}n.addScaledVector(s,e);let _=nf();if(g.crouch=le(g.crouch,nt.grab?1.06:nt.air<.22&&g.popped?-.04:.2+.85*_,Me(7,e)),g.tilt=g.th=(g.tilt||0)*Math.exp(-(.5+7*Un(.1,.5,nt.air))*e),g.N=0,!g.rcd&&v0())return!0;if(n.y<=et.height(n.x,n.z))return m_(Za(n.x,n.z,s.x,s.z)),!0}function __(i,t,e){let n=g.pos,s=g.vel,r=Vt.grav,a=Za(n.x,n.z,s.x,s.z).n,o=We.bd,l=et.piste(n.x,n.z),c=i.lx,h=Math.abs(c),f=(w,Y,Z)=>(Kn=w,Kl(Y,Z),!0);g.n.lerp(a,Me(34,e)).normalize(),M0(i,e);let d=u0(a,g.yaw),u=a.clone().cross(d);s.y-=r*e;let m=s.dot(a);if(m-(g.q||0)<-5.5&&s.length()>6)return f("Hit a wall of snow","solid",-m*.6);let v=on.leg*(m>0?.75:1),x=xt(r*a.y-v*v*(g.ext||0)-2*(m>0?1.1:on.damp)*v*m,0,on.push);if(s.addScaledVector(a,x*e),m=s.dot(a),g.ext<-on.give&&m<0){if(m<-3*Vt.tough)return f("Landed too hard","fall",-m);s.addScaledVector(a,-m),m=0}let p=s.dot(d),y=s.dot(u),_=Math.hypot(p,y),M=_,A=xt(x/r,0,1.6),E=Un(.6,.25,Math.abs(g.chg||0)),C=Un(.4,.75,h)*Un(.4,.75,-i.ly)*E,D=i.ly*Un(.3,.6,Math.abs(i.ly))*(1-Un(.45,.8,h));g.press=le(g.press,D,Me(10,e)),g.stop=le(g.stop||0,C,Me(10,e));let S=Un(.3,.7,Math.abs(g.press)),T=g.ed||0;g.ed=le(T,c,Me(1/on.edge,e)),g.lean=g.ed;let R=g.ed,b=Math.abs(R),I=Math.sign(R),P=Un(.8,1,b)*(1-g.stop)*xt((_-1.5)/7),N=xt(b*3+g.stop+Math.abs(g.th||0)*2),F=le(le(on.flat,le(on.soft,on.hard,l)*Vt.grip,N)*(1-.35*P),.1,S),W=Math.min(Math.abs(y),F*x*e*le(1,Math.abs(y)/Math.max(_,.1),g.stop));y-=Math.sign(y)*W,p-=Math.sign(p)*Math.min(Math.abs(p),F*x*e*g.stop*Math.abs(p)/Math.max(_,.1)),g.N=le(g.N??r,Math.hypot(x,W/e),Me(40,e));let k=Math.atan2(d.x*p+u.x*y,d.z*p+u.z*y),H=_>1?ai(g.yaw-k):0,J=Math.abs(H)>Math.PI/2,it=J?ai(H+Math.PI):H,lt=Math.abs(it),ht=on.aMax*le(.75,1,l)*Math.min(1,Vt.grip),V=1/Math.hypot(on.rMin/Math.max(_,.5),_/ht),tt=-R*(V*Vt.turn*xt(A*1.4)*xt(_/3)+1.4*xt(1-_/5))*(1-S)*(1-.8*g.stop),ut=-I*(P*on.skid+g.stop*on.stop),st=ut?1:xt((Math.PI/2-lt)/.25),dt=tt+xt((ut-it)*on.follow,-3.6,3.6)*st*(1-S)*xt(_/2);if(dt+=(g.sv||0)-S*(i.rx*3.9+c*1.9),Vt.mag&&h<.5){let w=x0();w&&(dt+=xt(w.la/w.al*1.5,-.08,.08)*Vt.mag*(1-2*h))}if(g.sv=(g.sv||0)*Math.exp(-(5+4*A)*e),g.yaw+=dt*e-(R-T)*on.lead*xt(_/4)*(1-S),g.om=le(g.om||0,dt,Me(18,e)),nt.butter=S>.3?(nt.butter||0)+dt*e:nt.butter,S>.3){if(nt.butT=(nt.butT||0)+e,nt.butT>.3){let w=Math.round(Math.abs(nt.butter)/Math.PI)*180;Li((g.press>0?"Nose":"Tail")+" Butter"+(w?" "+w:""))}}else{if(nt.butT>.3){let w=Math.round(Math.abs(nt.butter)/Math.PI)*180;Li("Butter"+(w?" "+w:""),1)}nt.butT=nt.butter=0}g.wy=S>.3?dt:0;let ft=Math.atan(xt(-tt*_/r,-1.25,1.25)*(1-.3*P))+I*g.stop*.3*xt(_/5),rt=on.lean*(o?.86:1);g.tv=(g.tv||0)+((ft*(J?-1:1)-(g.th||0))*rt*rt-(g.tv||0)*1.75*rt)*e,g.th=xt((g.th||0)+g.tv*e,-1.05,1.05);let wt=Math.asin(xt(d.y*(J?-1:1),-1,1)),pt=xt((wt-(g.pp??wt))/e,-6,6),Lt=_0*(.98+.3*xt(Vt.land))*(1+.12*(g.low||0)),B=i.ly*g.bf<0?4*Math.abs(i.ly):0,It=c*(g.lb||0)<0?4*h:0;g.pp=wt,g.bf=g.bf||0,g.bfv=$u(g.bf,g.bfv||0,i.ly*.45*(1-g.stop),Lt+B,e),g.lbv=$u(g.lb||0,g.lbv||0,0,Lt+It,e);let Ot=xt(g.crouch),Jt=le(on.air,on.airLow,Ot)*_*_+on.glide*x+(1-l)*(.22+_*.03);if(p-=Math.sign(p)*Math.min(Math.abs(p),Jt*Math.abs(p)/Math.max(_,.3)*e),y-=Math.sign(y)*Math.min(Math.abs(y),Jt*Math.abs(y)/Math.max(_,.3)*e),g.skate=0,_<4&&g.stop<.2&&S<.3&&(g.skate=1-_/4,p+=(g.skate*2.2+Math.max(0,d.y*(J?-1:1))*r)*(J?-1:1)*e),_<1.2&&g.stop<.2){let w=et.grad(n.x,n.z,4);g.yaw+=ai(Math.atan2(-w[0],-w[1])-g.yaw)*Me(h>.05?0:1.2,e)}_=Math.hypot(p,y),g.bfv+=(xt((M-_)/e,-8,16)*.12-pt*.7*Math.min(1,_/8))*e,g.bf+=g.bfv*e,g.lb=(g.lb||0)+g.lbv*e,s.copy(d).multiplyScalar(p).addScaledVector(u,y).addScaledVector(a,m),g.q=m,g.tilt=xt(g.th+g.lb*y0,-1.3,1.3),g.slip=le(g.slip,Math.abs(y)+Math.abs(g.th)*_*.06,Me(14,e)),g.ov=xt((g.ov||0)+(xt(Math.abs(tt)*_-F*x-3,-6,6)*.16-.25)*e,0,.42),g.cat=lt>1.05&&_>8&&g.stop<.3&&S<.5?(g.cat||0)+e:0,g.imb=Math.max(g.ov,.42*xt(g.cat/(.34*Vt.tough)),.42*xt(Math.abs(g.lb))**1.5);let Et=Math.max(Math.abs(g.bf),Math.abs(g.lb));if(Et>.5&&(g.wob=Math.max(g.wob||0,Et-.35)),g.ov>=.42&&Vt.land<.2)return f("Edge washed out","fall",2);if(g.cat>.34*Vt.tough)return f("Caught an edge","edge",3);if(Et>1&&_>3){let w=Math.abs(g.lb)>Math.abs(g.bf),Y=Kn||(w?"Leaning sideways":g.bf<0?"Too far back":"Over the front");return g.wx=w?0:g.bf*2.4,f(Y,/rotated|sideways$|edge/.test(Y)?"edge":"fall",2)}!g.pend&&Et<.4&&(Kn=""),g.land=Math.max(0,(g.land||0)-e*2.6),g.wob=Math.max(0,(g.wob||0)-e),g.cr=le(g.cr||0,g.arm==1?.08+.92*(g.low||0):0,Me(26,e)),g.crouch=le(g.crouch,Math.max(g.cr,.06,Math.abs(g.th)*.34,Math.abs(g.wind)*.16)+xt(-(g.ext||0)*1.9,-.1,.95),Me(30,e)),g.rot.slerp(Wr(g.n,g.yaw),Me(g.land>.5?26:70,e));let se=g.ext||0,Mt=n.y+se+s.y*e;n.x+=s.x*e,n.z+=s.z*e;let U=et.height(n.x,n.z);if(t){let w=(.6+2.2*t)*Vt.pop;return m<0&&s.addScaledVector(a,-m*t),s.addScaledVector(g.n,w*.78),s.y+=w*.24,n.y=Math.max(Mt-se,U)+.03,Wa(t),g.crouch=-.06,We.kick(3.6*t,.4),We.fv.set(-3*t,-6*t),ye.hit(.12+.2*t,500),!0}g.ext=Math.max(Mt-U,-on.give-.1),g.ext>.1+.22*xt(g.crouch)||g.ext-se>3.2*e?(n.y=Math.max(U,Mt-se),Wa(),g.rcd||v0()):n.y=U}function jl(i){let t=me,e=g.pos,n=g.vel,s=Vt.grav;if(g.prev.copy(e),g.tk[0]=le(g.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),Me(14,i)),g.tk[1]=le(g.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),Me(14,i)),g.st=="crash"){g.ct+=i,$e.imp=0,$e.step(i,s),e.copy($e.p[0]),n.copy($e.vel),$e.pop&&($e.pop=0,ye.hit(.8,1400)),$e.imp>7&&g.big&&!g.slo&&(g.slo=1,Gs(1));{let l=n.length();for(let c of $e.hits)if(Math.random()<Math.min(.5,c[3]*.1+l*.018)){let h=c[3]>2?1.5:1,f=Math.random()*6.28;Jn.emit(c[0],c[1]+.04,c[2],n.x*.55+Math.cos(f)*h,.7+Math.random()*(.8+l*.16+c[3]*.16),n.z*.55+Math.sin(f)*h,.35+Math.random()*.7,Math.random()<.5?.02+Math.random()*.035:.18+Math.random()*.28)}if($e.touch>0&&l>1.2&&(g.tr=(g.tr||0)+l*i)>.22){g.tr=0;let c=Math.hypot(n.x,n.z)||1;Zi.add(e.x,et.height(e.x,e.z)+.025,e.z,n.z/c,0,-n.x/c,.24+Math.random()*.1,.9)}}if(u_(i),$e.imp>1.6&&(g.hc=(g.hc||0)-i)<=0){g.hc=.09;let l=xt($e.imp/9);ye.hit(.12+l*.7,180+120*Math.random()),d0(3+l*26|0,.35+l*.7),l>.4&&(ef(80,l),Re.shake=Math.max(Re.shake,l*.3))}else g.hc>0&&(g.hc-=i);let o=et.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||g.ct>14)return kn();if(et.lake&&e.y<et.lake[3]-.1&&Math.hypot(e.x-et.lake[0],e.z-et.lake[1])<et.lake[2]*1.4)return xi("Splash"),kn();($e.rest>1.1||g.ct>1&&$e.vel.length()<4&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&p0();return}if(g.st=="up"){if(g.ut+=i*(Math.abs(t.lx)+t.lt+t.rt+(t.hold?1:0)>.4?1.7:1),g.ut>=h_){g.st="ground",g.arm=2,g.held=0,Gs(0);let o=g.yaw;n.set(Math.sin(o)*.6,0,Math.cos(o)*.6)}return}let r=x_(t,i);if(g.st=="lift"){let o=g.lift,l=et.liftPos(o.l,o.i,o.s,o.tb);g.yaw+=ai(l.yaw-g.yaw)*Me(6,i);let c=o.tb?et.height(l.p.x,l.p.z):l.p.y-3.18;g.lt=Math.min(1,g.lt+i*1.6),e.lerp(Kt(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),c+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),Me(4+g.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let h=o.tb?Za(e.x,e.z,n.x,n.z).n:Hr;g.rot.slerp(Wr(h,g.yaw),Me(8,i)),g.n=h,(g.lt>=1&&(r||t.e.x)||l.left<3)&&(g.lift=null,o.tb||e.y<et.height(e.x,e.z)+1.2?(g.st="ground",e.y=et.height(e.x,e.z)):(Wa(),n.y=.5),xi("Off the lift"));return}if(g.pend&&(g.pend.t-=i)<=0&&(ji.send(g.pend.r),g.pend=null),g.st=="rail")return v_(t,r,i);if(g.rcd=Math.max(0,(g.rcd||0)-i),g.st=="air"){if(y_(t,r,i))return}else if(__(t,r,i))return;if(g.st!="crash"&&g.st!="rail"){let o=n.length(),l=et.hitTree(e.x,e.y,e.z,.5)||et.hitRock(e.x,e.y,e.z)||et.hitHouse(e.x,e.y,e.z);if(l){let c=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/c*3,n.z=n.z*.1-l[1]/c*3,n.multiplyScalar(1),Kl("solid",o*.6)):(e.x-=l[0]/c*.3,e.z-=l[1]/c*.3,n.multiplyScalar(.5))}}et.lake&&e.y<et.lake[3]+.05&&Math.hypot(e.x-et.lake[0],e.z-et.lake[1])<et.lake[2]*1.4&&(xi("Splash"),ye.hit(.8,150),kn());let a=et.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&kn()}var Ba=Xp({P:g,G:nt,S:$,K:Vt,DM:{get on(){return re.on}},rag:$e,world:et,get RP(){return je},get inp(){return me},get sk(){return We},get ttl(){return ri}}),Da=0;function b0(i){let t=g.vel.length();if(g.st=="ground"&&g.pos.y<et.height(g.pos.x,g.pos.z)+.06){let n=$a(),s=Kt(1,0,0).applyQuaternion(g.rot),r=et.piste(g.pos.x,g.pos.z);if(Da+=t*i,Da>.28){Da=0;let c=(We.bd?.09:.055)+Math.min(.1,g.slip*.012)+(1-r)*.07,h=.65+.35*(1-r)+g.slip*.03;for(let[f,d]of We.bd?[[Zi,0]]:[[Zi,.1],[Hs,-.1]]){let u=g.pos.x+s.x*d,m=g.pos.z+s.z*d;f.add(u,Math.max(et.height(u,m),g.pos.y-.05)+.022,m,s.x,s.y,s.z,c,h)}}let o=(g.slip*.3+(g.stop||0)*t*.5+Math.abs(g.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7)*i*44;o=Math.floor(o)+(Math.random()<o%1?1:0);let l=(g.tilt||0)>.08?1:(g.tilt||0)<-.08?-1:0;for(let c=0;c<Math.min(o,14);c++){let h=Math.random()-.55,f=l||(Math.random()<.5?1:-1),d=.2*(Math.random()<.5?1:-1),u=Math.random();Jn.emit(g.pos.x+n.x*h*1.3+s.x*d,g.pos.y+.03,g.pos.z+n.z*h*1.3+s.z*d,g.vel.x*(.35+u*.4)+s.x*f*t*.24*u,g.vel.y*.4+.5+u*Math.min(t*.17,3.2),g.vel.z*(.35+u*.4)+s.z*f*t*.24*u,.35+Math.random()*.75,Math.random()<.5?.02+Math.random()*.03:.16+Math.random()*.26)}}else if(Da<9){for(let n of[Zi,Hs])n.add(g.pos.x,g.pos.y,g.pos.z,0,0,0,.05,0);Da=10}if(g.st=="rail"&&!/box|log/.test(g.rail.r.type)&&Math.random()<i*50){let n=g.pos;Jn.emit(n.x,n.y+.02,n.z,g.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,g.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=et.N,s=xt((g.pos.x/et.S+.5)*n|0,0,n-1),r=xt((g.pos.z/et.S+.5)*n|0,0,n-1),a=Jn.m.material.uniforms.uLit;a.value=le(a.value,et.M[(r*n+s)*4+3]/255,Me(6,i))}let e=Ga.wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=g.pos.x+g.vel.x+Math.cos(n)*s,a=g.pos.z+g.vel.z+Math.sin(n)*s;Jn.emit(r,et.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}Jn.update(i,e)}function M_(){if(!Ga.night)return;$.state=="menu"&&(Re.yaw=0);let i=$.state=="drone"?Kt(0,0,-1).applyQuaternion(ne.quaternion):Kt(Math.sin(Re.yaw),0,Math.cos(Re.yaw)),t=$.state=="drone"?ne.position:je;_s.position.copy(t).add(Kt(0,1.5,0)).addScaledVector(i,.3),_s.target.position.copy(t).addScaledVector(i,12).add(Kt(0,-1.2,0)),_s.target.updateMatrixWorld();let e=(et.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);ju.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150*xt(Ga.night*1.5):0,r&&n.position.copy(r[1])})}var Re={yaw:0,pos:Kt(),look:Kt(),init:1,shake:0,fov:68},je=Kt(),t0=La.map(i=>i.n),rf=new Nl(ne,et,Re),w0=new Fl(ne,et);function b_(i){rf.update(i,{P:g,G:nt,ttl:ri,inp:me,pos:je,rate:Vt.slow*ka,view:$.cam,portrait:ne.aspect<1})}var Vs={y:0,c:0};function w_(i,t){let e=$.page=="cust"?1:0;Vs.c=le(Vs.c,e,Me(5,t)),Vs.y+=-(me.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=g.pos,r=ie.uSun.value,a=g.yaw+xt(ai(Math.atan2(r.x,r.z)-g.yaw),-.95,.95)+Vs.y+(e?0:Math.sin(i*.09)*.22),o=le(n?3.7:4.6,n?3:3.8,Vs.c),l=le(.62,1.02,Vs.c);ne.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let c=et.height(ne.position.x,ne.position.z)+.35;ne.position.y<c&&(ne.position.y=c),ne.up.set(0,1,0),ne.lookAt(s.x,s.y+le(1.22,1,Vs.c),s.z),ne.fov=n?46:58,ne.updateProjectionMatrix(),n?ne.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):ne.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),We.head.visible=!0}var re={i:-1,c:null,t:0,on:!1,L:[]},e0=(i,t)=>g.st=="air"&&nt.air>.12&&i>.3&&i/Math.max(.1,ri.t)>t?1:0,S_={spin:(i,t,e)=>({rx:i.st=="ground"&&i.pos.z>t-15?e:0,lx:i.st=="ground"&&i.pos.z>t-3?e:0,...i.st=="air"&&nt.air>1?{rx:-e*.4}:{},rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&nt.air>.35&&nt.air<1.3?{lb:1,ly:0}:{}}),flip:(i,t,e)=>{let n=e0(2*Math.PI+.7*e-Math.abs(nt.flip),Math.abs(i.wx));return{ry:i.st=="ground"&&i.pos.z>t-3?e:0,rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1||n?1:0,lt:n,...i.st=="air"&&nt.air>.5&&nt.air<1.3&&!n?{rb:1}:{}}},grab:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&nt.air>.22&&nt.air<1.45?e>0?{lb:1,lx:-1}:{rb:1,ly:-1}:{}}),cork:(i,t,e)=>{let n=i.st=="ground",s=e0(2*Math.PI-re.r,Math.hypot(i.wx,i.wz,i.wy*.24));return{rx:n&&i.pos.z>t-12?.75*e:0,lx:n&&i.pos.z>t-3?.7*e:0,ly:n&&i.pos.z>t-3?-.8:0,lt:n&&i.pos.z>t-9&&i.pos.z<t-1||s?1:0,rt:s}},shifty:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&nt.air>.3&&nt.air<1.2?{lx:e,rx:-e}:{}}),rail:(i,t,e)=>{if(i.st!="rail")return{};let n=(i.rail.r.len-i.rail.s)/Math.max(1,i.rail.v);return{lx:n>.9&&nt.railT>.12&&Math.abs(i.rel)<1?.85*e:n<.45&&Math.abs(i.rel)>.6?-.85*e:0}},none:()=>({})};function T_(){let i=[],t=et.park.sc.filter(l=>l.k=="jump"&&l.h>2),e=et.rails.filter(l=>/rainbow|kink|s|flatdown/.test(l.type)&&l.len>11),n=et.park.sc.filter(l=>l.k=="cliff"),s=[["cork",1],["grab",1],["flip",-1],["spin",-1],["shifty",1],["grab",-1],["spin",1]];t.forEach((l,c)=>i.push({x:l.x,z:l.z-l.R-(l.h>4?52:42),l:l.z,sp:l.h>4?62:l.h>3?53:46,m:s[c%7][0],a:s[c%7][1],e:[l.x+(c%2?1:-1)*(l.w/2+4.5),l.z+l.T*.75],big:1})),e.slice(0,8).forEach((l,c)=>{let h=l.pts[0],f=l.pts[l.pts.length-1];i.push({x:h[0],z:h[2]-25,l:h[2],sp:31,m:"rail",a:c%2?1:-1,e:[h[0]+(c%2?3.4:-3.4),(h[2]+f[2])/2+3]})}),n.forEach((l,c)=>i.push({x:l.x,z:l.z-38,l:l.z,sp:36,m:c%2?"grab":"none",a:1,e:[l.x+5,l.z+13],big:1}));let r=[],a=i.filter(l=>l.big),o=i.filter(l=>!l.big);for(let l=0;l<Math.max(a.length,o.length);l++)a[l*3%a.length]&&r.push(a[l*3%a.length]),o[l]&&r.push(o[l]);return r}function Zu(i){re.on=i,i?(re.L=T_(),re.t=99,re.i=-1,S0()):At("fade").className=""}function S0(){re.i++;let i=re.c=re.L[re.i%re.L.length];if(!i)return;let t={...ae};Object.assign(ae,{x:i.x,z:i.z,yaw:0,sp:i.sp,sw:!1}),kn(),Object.assign(ae,t),re.t=0,re.land=0,re.s=1,Re.init=1,Qi(),re.q=Jp(et,i,re.i>>1,ie.uSun.value);let e=me,n=i.l-i.sp/3.6*(re.q.kind=="ride"?2.2:1.7);for(let s=0;s<700&&g.pos.z<n&&g.st=="ground";s++)me=T0(i),jl(Pi);me=e,je.copy(g.pos),Ri=0,Zi.reset(),Hs.reset(),Re.init=1,re.q.kind!="ride"&&w0.cut(re.q,g.pos,g.vel)}var T0=i=>({...vf,...g.st=="ground"?{lx:xt((g.pos.x-i.x)*.1+g.vel.x*.16,-.5,.5)}:g.st=="air"&&nt.air>.25&&i.m!="flip"&&i.m!="cork"?{ly:.35}:{},...S_[i.m](g,i.l,i.a),e:{}});function A_(i,t){let e=re.c;if(!e)return;re.t+=i;let n=me,s=g.st=="air"&&nt.air>.15,r=g.st=="crash"?.75:s?.55:1;re.s=le(re.s,r,Me(6,i)),re.r=g.st=="air"?(re.r||0)+Math.hypot(g.wx,g.wz,g.wy*.24)*i*re.s:0,me=T0(e),Ri+=i*re.s;{let h={land:Vt.land,tough:Vt.tough,mag:Vt.mag};for(Vt.land=1.3,Vt.tough=1.6,Vt.mag=1.6;Ri>=Pi;)jl(Pi),Ri-=Pi;Object.assign(Vt,h)}je.lerpVectors(g.prev,g.pos,Ri/Pi),g.pos.distanceTo(g.prev)>3&&je.copy(g.pos),Ba(i*re.s,t),b0(i*re.s),me=n,g.pos.z>e.l+6&&(g.st=="ground"||g.st=="crash")&&(re.land+=i);let a=g.st=="crash"?1.6:1.5,o=re.land>a||re.t>11;At("fade").className=o||re.t<.18?"on":"",(re.land>a+.32||re.t>11.4)&&S0();let l=innerWidth>innerHeight;re.q.kind=="ride"?rf.update(i,{P:g,G:nt,ttl:ri,inp:vf,pos:je,rate:re.s,view:0,portrait:!l}):w0.step(i,je,g.vel,re.s,l),Kp(ne,l,.15);let c=g.st=="crash"?"Bail":g.st=="rail"?ql():nt.air>.75?Ql():"";c&&(At("dtr").textContent=c)}var Ne=null,Tt={t:0,play:!0,sp:1,cam:0,ui:!0,rec:null,tri:Kt()},Xl=["Follow","Side","Front","Tripod","Free camera","Keyframes"],Or=[.1,.25,.5,1,2];function af(){if(!Ne||Ne.len<1){xi("Ride first, then replay");return}Ki("hud"),$.state="replay",document.body.dataset.v="replay",At("hud").hidden=!0,At("rep").hidden=!1,Gs(0),Object.assign(Tt,{t:Math.max(0,Ne.len-8),play:!0,sp:3,cam:0,ui:!0,rec:null});let i=Ne.show(Tt.t);Tt.tri.fromArray(i.p).add(Kt(4,1.6,7)),Ht.p.copy(Tt.tri),Ws()}function of(){Tt.rec&&Tt.rec.stop(),At("rep").hidden=!0,$.state="pause",We.head.visible=!0,Va(),Ki("pause")}function Ws(){At("rpl").textContent=Tt.play?"Pause":"Play",At("rsp").textContent=Or[Tt.sp]+"x",At("rcm").textContent=Xl[Tt.cam],At("rky").textContent=Ne.keys.length?`Keyframe (${Ne.keys.length})`:"Keyframe",At("rtl").max=Ne.len,At("rkm").innerHTML=Ne.keys.map(i=>`<i style="left:${i.t/Ne.len*100}%"></i>`).join(""),At("rep").className=Tt.ui?"":"off"}var Ci={play(){Tt.play=!Tt.play,Tt.t>=Ne.len-.05&&(Tt.t=0)},speed(){Tt.sp=(Tt.sp+1)%Or.length},cam(i=1){if(Tt.cam=(Tt.cam+i+Xl.length)%Xl.length,Tt.cam==3&&Tt.tri.copy(ne.position),Tt.cam==4){Ht.p.copy(ne.position);let t=Kt(0,0,-1).applyQuaternion(ne.quaternion);Ht.yaw=Math.atan2(t.x,t.z),Ht.pit=Math.asin(xt(t.y,-1,1))}},key(){Ne.addKey(Tt.t,ne),ye.ui(1)},clear(){Ne.keys=[]},hide(){Tt.ui=!Tt.ui},close:of,save:E_};function E_(){if(Tt.rec)return;let i=At("c");if(!i.captureStream||!window.MediaRecorder){At("rst").textContent="This device cannot record video";return}let t=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(r=>MediaRecorder.isTypeSupported(r))||"",e=i.captureStream(60),n=[],s=Tt.rec=new MediaRecorder(e,{mimeType:t||void 0,videoBitsPerSecond:14e6});s.ondataavailable=r=>r.data.size&&n.push(r.data),s.onstop=()=>{Tt.rec=null,Tt.ui=!0,Ws();let r=/mp4/.test(t),a=new Blob(n,{type:r?"video/mp4":"video/webm"}),o=`fall-line-${Date.now()}.${r?"mp4":"webm"}`;if(Te&&Te.saveChunk){let l=new FileReader;l.onload=()=>{let c=l.result.split(",")[1];for(let h=0;h<c.length;h+=7e5)Te.saveChunk(o,c.slice(h,h+7e5),h+7e5>=c.length)},l.readAsDataURL(a)}else{let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}At("rst").textContent="Saved "+o},Tt.end=(Tt.t<Ne.len-1,Ne.len),Tt.t>Ne.len-1&&(Tt.t=0),Tt.play=!0,Tt.ui=!1,Ws(),s.start(500)}function C_(i,t){let e=me.e;if(!Tt.rec){if(e.start||e.b)return of();(e.a||e.hold)&&Ci.play(),e.x&&Ci.key(),e.y&&Ci.hide(),e.right&&Ci.cam(1),e.left&&Ci.cam(-1),e.up&&(Tt.sp=Math.min(4,Tt.sp+1)),e.down&&(Tt.sp=Math.max(0,Tt.sp-1));let d=me.rt-me.lt;Math.abs(d)>.1&&(Tt.t+=d*i*6,Tt.play=!1),(e.a||e.hold||e.x||e.y||e.nx||e.ny||e.rt||e.lt||e.left||e.right||e.up||e.down)&&Ws()}Tt.play&&(Tt.t+=i*Or[Tt.sp]),Tt.t>=Ne.len&&(Tt.rec?Tt.rec.stop():Tt.t=0),Tt.t=xt(Tt.t,0,Ne.len);let n=Ne.show(Tt.t);je.fromArray(n.p);let s=je,r=Kt().fromArray(n.v),a=Math.hypot(r.x,r.z),o=a>1?Math.atan2(r.x,r.z):Re.yaw;Re.yaw+=ai(o-Re.yaw)*Me(5,i);let l=Kt(Math.sin(Re.yaw),0,Math.cos(Re.yaw)),c=Kt(l.z,0,-l.x),h=s.clone().add(Kt(0,.95,0));We.head.visible=!0,ne.up.set(0,1,0);let f=null;if(Tt.cam==0?f=s.clone().addScaledVector(l,-4.6).add(Kt(0,1.9,0)):Tt.cam==1?f=s.clone().addScaledVector(c,4.4).addScaledVector(l,.6).add(Kt(0,.95,0)):Tt.cam==2?f=s.clone().addScaledVector(l,4.4).addScaledVector(c,1.2).add(Kt(0,.8,0)):Tt.cam==3&&(f=Tt.tri.clone()),!(Tt.cam==5&&Ne.path(Tt.t,ne)))if(Tt.cam==4||Tt.cam==5){Tt.cam==5&&(At("rst").textContent="Add keyframes with the free camera first");let d=me,u=Kt(Math.sin(Ht.yaw),0,Math.cos(Ht.yaw)),m=Kt(-u.z,0,u.x),v=9*i;Ht.yaw-=d.rx*1.7*i,Ht.pit=xt(Ht.pit+d.ry*1.2*i,-1.45,1.2),Ht.p.addScaledVector(u,d.ly*v).addScaledVector(m,d.lx*v),Ht.p.y+=((d.rb||d.kup?1:0)-(d.lb||d.kdn?1:0))*v*.7;let x=et.height(Ht.p.x,Ht.p.z)+.3;Ht.p.y<x&&(Ht.p.y=x),ne.position.copy(Ht.p),ne.lookAt(Ht.p.clone().add(Kt(Math.sin(Ht.yaw)*Math.cos(Ht.pit),Math.sin(Ht.pit),Math.cos(Ht.yaw)*Math.cos(Ht.pit)))),ne.fov=50}else{let d=et.height(f.x,f.z)+.35;f.y<d&&(f.y=d),f.distanceTo(Re.pos)>25&&Re.pos.copy(f),Re.pos.lerp(f,Tt.cam==3?1:Me(8,i)),ne.position.copy(Re.pos),ne.lookAt(h),ne.fov=Tt.cam==3?xt(2*Math.atan(2.6/ne.position.distanceTo(s))*57.3,12,60):54}if(ne.updateProjectionMatrix(),Tt.play&&n.st!="air"){let d=r.length(),u=(n.sl*.3+(n.st=="crash"?1:.1))*Math.min(1,d/7)*i*40*Or[Tt.sp];for(let m=0;m<Math.min(12,u+(Math.random()<u%1?1:0));m++)Jn.emit(s.x+Math.random()*.6-.3,s.y+(n.st=="crash"?-.1:.04),s.z+Math.random()*.6-.3,r.x*.5+Math.random()*2-1,.6+Math.random()*2,r.z*.5+Math.random()*2-1,.4+Math.random()*.7,Math.random()<.5?.03:.2+Math.random()*.25)}Jn.update(Tt.play?i*Or[Tt.sp]:0,0),(document.activeElement!=At("rtl")||Tt.play)&&(At("rtl").value=Tt.t),At("rtm").textContent=`${Tt.t.toFixed(1)} / ${Ne.len.toFixed(1)} s`,At("rnm").textContent=n.tr||"",(Tt.lk=(Tt.lk||0)-i)<0&&(Tt.lk=.1,ji.send({t:"rep",tm:Tt.t,len:Ne.len,play:Tt.play,sp:Or[Tt.sp]+"x",cam:Xl[Tt.cam],keys:Ne.keys.length,tr:n.tr||"",msg:At("rst").textContent}))}var Ht={p:Kt(),yaw:0,pit:-.35,obj:0},Gr=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],Ms=new gn;{let i=new fe(new sl(.55,.8,40).rotateX(-Math.PI/2),new ei({color:16734751,transparent:!0,opacity:.9,side:Pe,depthTest:!1})),t=new fe(new nl(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new ei({color:16734751,depthTest:!1}));Ms.add(i,t),Ms.visible=!1,Ze.add(Ms)}function qs(i){i?($.state="drone",Ht.p.copy(g.pos).add(Kt(-Math.sin(Re.yaw)*7,5,-Math.cos(Re.yaw)*7)),Ht.yaw=Re.yaw,Ht.pit=-.35,Ms.visible=!0,At("drone").hidden=!1,A0()):($.state="play",Ms.visible=!1,At("drone").hidden=!0,Re.init=1)}var A0=()=>{At("dobj").textContent=Gr[Ht.obj][0]};function E0(i,t){let e=Kt(Math.sin(Ht.yaw),0,Math.cos(Ht.yaw)),n=Kt(-e.z,0,e.x),s=(10+Math.max(0,Ht.p.y-et.height(Ht.p.x,Ht.p.z))*.8)*i;Ht.yaw-=t.rx*1.9*i,Ht.pit=xt(Ht.pit+t.ry*1.3*i,-1.45,.7),Ht.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),Ht.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=et.hd-45;Ht.p.x=xt(Ht.p.x,-r,r),Ht.p.z=xt(Ht.p.z,-r,r);let a=et.height(Ht.p.x,Ht.p.z)+1;Ht.p.y<a&&(Ht.p.y=a),ne.position.copy(Ht.p),ne.up.set(0,1,0);let o=Kt(Math.sin(Ht.yaw)*Math.cos(Ht.pit),Math.sin(Ht.pit),Math.cos(Ht.yaw)*Math.cos(Ht.pit));ne.lookAt(Ht.p.clone().add(o)),ne.fov=62,ne.updateProjectionMatrix();let l=Ht.p.clone();for(let h=0;h<160&&(l.addScaledVector(o,.6),!(l.y<et.height(l.x,l.z)));h++);Ht.t=l,Ms.position.set(l.x,et.height(l.x,l.z)+.06,l.z),Ms.rotation.y=Ht.yaw;let c=t.e;(c.a||c.x)&&Yl(l.x,l.z,Ht.yaw,c.a),c.y&&(Ht.obj=(Ht.obj+1)%Gr.length,A0()),(c.rt||c.hold)&&R_(),(c.lt||c.b)&&Ju(),(c.up||c.start)&&qs(!1)}function Yl(i,t,e,n){Object.assign(ae,{x:i,z:t,yaw:e,n:"Session marker"}),xi(n?"Spawn set":"Session marker set"),ye.ping(1),n&&(qs(!1),kn(),Qi())}function C0(i,t,e,n){et.placed.push({...i,x:+t.toFixed(2),z:+e.toFixed(2),a:+n.toFixed(3)}),ge.set("ob."+$.place,et.placed),et.addObj(et.placed[et.placed.length-1]),et.buildFeatures(),ye.ping(2),P0()}function R_(){let i=Ht.t;i&&C0(Gr[Ht.obj][1],i.x,i.z,Ht.yaw)}function Ju(){if(et.placed.length){et.placed.pop(),ge.set("ob."+$.place,et.placed),et.features=[],et.rails=[],et.placeFeatures();for(let i of et.placed)et.addObj(i);et.buildFeatures(),ye.hit(.3,300),P0()}}var ji=new El("game",i=>{if(i.t=="hello"&&(lf(),$l()),i.t!="cmd")return;ye.init();let t=i.a,e=()=>{$.state=="drone"&&qs(!1),($.state=="pause"||$.state=="tweak"&&!$.tm)&&bn(),$.state=="replay"&&(of(),bn()),$.state=="menu"&&et.H&&df()};if(t=="reset"){let n=$.state;e(),n!="menu"&&$.state=="play"&&kn()}if(t=="mark"&&$.state=="play"&&Yl(g.pos.x,g.pos.z,Math.atan2(g.vel.x,g.vel.z)),t=="cam"&&pf(),t=="sky"&&et.H&&(Ya(i.k),$.state=="menu"&&cf()),t=="pause"&&bn(),t=="spot"&&et.H&&(tc(i.i),e(),kn(),Qi(),xi(ae.n)),t=="tp"&&et.H){let n=et.grad(i.x,i.z,8);e(),Yl(xt(i.x,-960,960),xt(i.z,-960,960),Math.atan2(-n[0],-n[1]),1)}t=="park"&&Zn[i.k]&&i.k!=$.place&&$.state!="load"&&ec(i.k),t=="put"&&et.H&&Gr[i.o]&&C0(Gr[i.o][1],xt(i.x,-960,960),xt(i.z,-960,960),i.r),t=="undo"&&et.H&&Ju(),t=="clear"&&et.H&&(et.placed.length=1,et.placed[0]?Ju():et.placed.length=0),t=="speed"&&(ae.sp=xt(ae.sp+i.d,0,110)),t=="stance"&&(ae.sw=!ae.sw),t=="preset"&&(Fn=i.k,Gl(0)),t=="tw"&&Nn[i.k]&&(Vt[i.k]=xt(+i.v,Nn[i.k][2],Nn[i.k][3]),ge.set("tw5",Vt),ge.set("mine5",{...Vt}),Fn="My setup",ge.set("pn5",Fn),$.state=="tweak"&&qa()),t=="rep"&&(i.k=="open"?($.state=="play"&&bn(),$.state=="pause"&&af()):$.state=="replay"&&(i.k=="seek"?(Tt.t=xt(+i.v,0,Ne.len),Tt.play=!1):Ci[i.k]&&Ci[i.k](),$.state=="replay"&&Ws())),$l()});function $l(){ji.send({t:"v",v:$.state,park:$.place,parks:Object.entries(Zn).map(([i,t])=>[i,t.n]),spots:(et.spots||[]).map(i=>i.n),sky:$.sky,skies:[["cycle","Full day"],...Object.entries(oi).map(([i,t])=>[i,t.n])],pn:Fn,pre:Object.keys(qu),tw:Object.keys(Nn).filter(i=>i!="stab").map(i=>[i,Nn[i][0],Nn[i][2],Nn[i][3],Nn[i][4],Vt[i]]),obj:Gr.map(i=>i[0]),sp:ae.sp,sw:ae.sw,bd:!!We?.bd,np:(et.placed||[]).length})}function lf(){if(!et.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*et.S*.995,a=(n/(i-1)-.5)*et.S*.995;t[n*i+s]=Math.round(et.base(r,a)*4)/4,e[n*i+s]=+et.samp(et.mf,r,a).toFixed(1)}ji.send({t:"map",n:i,h:t,f:e,S:et.S,place:Zn[$.place].n,runs:[],lifts:et.lifts.map(n=>n.p),route:null,lake:et.lake,hw:et.hw,L:et.L,...R0()})}function R0(){return{kick:et.features.filter(i=>i.L>5).map(i=>[i.x,i.z,i.s,i.c,i.L,i.w]),rails:et.rails.map(i=>i.pts.filter((t,e,n)=>e%3==0||e==n.length-1).map(t=>[+t[0].toFixed(1),+t[2].toFixed(1)]))}}var P0=()=>{ji.send({t:"obj",...R0()}),$l()};function Ki(i){for(let t of["menu","hud","pause","tweak","load"])At(t).hidden=t!=i;i!="hud"&&(At("drone").hidden=!0,Ms.visible=!1),At("rep").hidden=!0,document.body.dataset.v=i,setTimeout($l,0),setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):I0()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var I0=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function P_(i){let t=I0();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){uf(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,f=c.y+c.height/2-r,d=h*i.nx+f*(i.nx?0:i.ny),u=Math.abs(i.nx?f:h);if(d<=4)continue;let m=d+u*2.4;m<o&&(o=m,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&zn.kind=="pad"&&e.click()}var Bl=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function Ja(i){let t=$.page;$.page=i,i=="cust"?(Zu(!1),nc(),je.copy(g.pos),Qi()):(!re.on||t=="cust")&&Zu(!0);for(let n of document.querySelectorAll("#menu [data-pg]"))n.hidden=n.dataset.pg!=i;At("go").hidden=i!="park",document.querySelector(".foot").hidden=i!="main",At("dem").hidden=i=="cust",document.body.dataset.pg=i;let e=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>(document.querySelector(`#menu [data-pg="${i}"] [aria-pressed=true]`)||e)?.focus({preventScroll:!0}),30)}function cf(){At("mpark").textContent=Zn[$.place].n,At("dpk").textContent=Zn[$.place].n,At("places").innerHTML=Object.entries(Zn).map(([i,t])=>Bl("p",i,i==$.place,`<img src="img/${i}.jpg" alt=""><b>${t.n}</b><span>${t.d}</span>`)).join(""),At("spots").innerHTML=(et.spots||[]).map((i,t)=>Bl("r",t,t==$.spot,i.n)).join(""),At("skies").innerHTML=[["cycle",{n:"Full day"}],...Object.entries(oi)].map(([i,t])=>Bl("s",i,i==$.sky,t.n)).join(""),At("quals").innerHTML=Object.keys(Hu).map(i=>Bl("q",i,i==$.q,i[0].toUpperCase()+i.slice(1))).join(""),hf()}var ku=i=>"#"+Sl[i].toString(16).padStart(6,"0"),I_=[["gear","Ride"],["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Graphic"]];function hf(){At("fits").innerHTML=Tl.map((i,t)=>`<button data-f="${t}"><u style="background:${ku(i.tc)}"></u><u style="background:${ku(i.pc)}"></u>${i.n}</button>`).join(""),At("cust").innerHTML=I_.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${Ea[i]?Ea[i][$.look[i]]:`<em style="background:${ku($.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function uf(i,t){let e=Ea[i]?Ea[i].length:Sl.length;$.look[i]=($.look[i]+t+e)%e,ge.set("look",$.look),We.setFit($.look),hf(),document.querySelector(`[data-c=${i}]`)?.focus()}var Oa="General";function qa(){At("pn").textContent=Fn,At("tws").innerHTML=Qp.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==Oa}">${i}</button>`+(i==Oa?t.map(e=>{let[n,,s,r,a]=Nn[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${Vt[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of Qp)i==Oa&&t.forEach(L0)}var L0=i=>{At("o_"+i).textContent=i=="stab"?Vt[i]?"On":"Off":(+Vt[i]).toFixed(i=="grav"?1:2)};function Gl(i){let t=ge.get("mine5",null),e=[...Object.keys(qu),...t?["My setup"]:[]];Fn=e[(Math.max(0,e.indexOf(Fn))+i+e.length)%e.length];for(let n in Nn)Vt[n]=Nn[n][1];Object.assign(Vt,Fn=="My setup"?t:qu[Fn]),ge.set("tw5",Vt),ge.set("pn5",Fn),qa()}document.addEventListener("input",i=>{if(i.target.id=="rtl"){Tt.t=+i.target.value,Tt.play=!1,Ws();return}let t=i.target.dataset?.t;t&&(Vt[t]=+i.target.value,L0(t),ge.set("tw5",Vt),Fn!="My setup"&&(Fn="My setup",At("pn").textContent=Fn),ge.set("mine5",{...Vt}))});function tc(i){$.spot=i;let t=et.spots[i];Object.assign(ae,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}var n0=1;async function ec(i){re.on=!1,At("load").style.backgroundImage=`linear-gradient(#0b142499,#0b1424e6),url(img/${i}.jpg)`,$.state="load",$.place=i,ge.set("park",i),Ki("load"),At("ln").textContent=Zn[i].n;let t=e=>{At("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),et.placed=ge.get("ob."+i,[]);try{await et.load(i,structuredClone(Zn[i]),t)}catch(e){At("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}c_(),t(.8),await new Promise(e=>setTimeout(e,20)),i=="nightshift"?ze.h=21.5:ze.h>19.5&&(ze.h=8.5),Ya(li.get("sky")||Zn[i].time),tc(0),!window.__lock||window.__warm?(t(.88),nc(),je.copy(g.pos),Qi(),$.state="warm",await Np(Le,Ze,ne,()=>{for(let e=0;e<4;e++)Jn.emit(g.pos.x,g.pos.y+1,g.pos.z,0,1,0,.5,.05);yf(1/60,0),On.render(1/60)}),t(1)):Pu(Ze),ff(n0?"main":"park"),n0=0,lf()}function nc(){kn(),g.vel.set(0,0,0);let i=et.grad(g.pos.x,g.pos.z,4);g.yaw=Math.atan2(-i[0],-i[1])+1.45,g.rot.copy(Wr(Kt(-i[0]*.12,1,-i[1]*.12).normalize(),g.yaw))}function ff(i="main"){$.state="menu",re.on=!1,$.page="",$e.on=!1,nc(),je.copy(g.pos),Qi(),cf(),Ki("menu"),Ja(i)}function df(){re.on=!1,Ne.clear(),At("fade").className="",Gs(0),kn(),Qi(),$.state="play",nt.time=0,nt.maxv=0,Ki("hud"),xi(Zn[$.place].n,ae.n),ye.music(!0),lf()}function bn(){$.state=="play"||$.state=="drone"?($.state="pause",Va(),Ki("pause")):$.state=="tweak"&&$.tm?($.tm=0,ff()):/pause|tweak/.test($.state)&&($.state="play",Ki("hud"),Re.init=1)}function Va(){At("pspd").textContent=ae.sp+" km/h",At("pstn").textContent=ae.sw?"Switch":"Regular"}function D0(){if($.state=="tweak")return bn();/play|pause/.test($.state)&&($.state="tweak",qa(),Ki("tweak"))}function pf(){$.cam=($.cam+1)%t0.length,ge.set("cam",$.cam),Re.init=1,xi(t0[$.cam])}function L_(){let i=["cycle",...Object.keys(oi)];Ya(i[(i.indexOf($.sky)+1)%i.length]),xi($.sky=="cycle"?"Full day":oi[$.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;ye.init();let e=t.dataset,n=s=>{cf(),document.querySelector(s)?.focus()};if(e.p&&e.p!=$.place)ec(e.p);else if(e.r!=null)tc(+e.r),n(`[data-r="${e.r}"]`);else if(e.s)Ya(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign($.look,Tl[+e.f],{gear:$.look.gear}),ge.set("look",$.look),We.setFit($.look),hf(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)uf(e.c,+(i.target.dataset.step||1));else if(e.o)Oa=Oa==e.o?"":e.o,qa(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)Ja(e.go);else if(e.q)ge.set("q",e.q),location.reload();else if(e.w)Ci[e.w](),$.state=="replay"&&Ws();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};E0(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:df,resume:bn,pause:bn,tweak:D0,menu(){ff()},reset(){kn(),bn()},cam:pf,sky:L_,drone(){$.state=="pause"&&bn(),$.state=="play"&&qs(!0)},slow(){ae.sp=xt(ae.sp-4,0,110),Va()},fast(){ae.sp=xt(ae.sp+4,0,110),Va()},stance(){ae.sw=!ae.sw,Va()},replay:af,mark(){Yl(g.pos.x,g.pos.z,Math.atan2(g.vel.x,g.vel.z)),$.state=="pause"&&bn()},twreset(){Fn="Realistic",Gl(0)},pprev(){Gl(-1)},pnext(){Gl(1)},tweakm(){re.on=!1,At("fade").className="",kn(),g.vel.set(0,0,0),nc(),je.copy(g.pos),Qi(),$.state="tweak",$.tm=1,qa(),Ki("tweak")},ride(){let s=et.nearLift(g.pos)},ov(){$.ov=!$.ov,ge.set("ov2",$.ov)},mus(){$.mus=ye.mus=!$.mus,ge.set("mus",$.mus),$.mus||ye.music(!1),t.textContent=$.mus?"Music on":"Music off"},snd(){$.snd=ye.on=!ye.on,ge.set("snd",$.snd),t.textContent=$.snd?"Sound on":"Sound off"},deck(){Te&&Te.toggleDeck?Te.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){At("help").hidden=!At("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});At("lift").addEventListener("pointerdown",()=>{zn.kind="touch",zn.t.x=1});var i0=null;document.addEventListener("focusin",i=>{i.target!=i0&&/BUTTON|INPUT/.test(i.target.tagName)&&(i0=i.target,ye.ui(0))});document.addEventListener("click",i=>{i.target.closest("button:not([data-k])")&&ye.ui(1)});Te&&setTimeout(()=>ye.init(),300);document.addEventListener("visibilitychange",()=>{document.hidden&&$.state=="play"&&bn()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||Te)&&(At("inst").hidden=!0);(!document.documentElement.requestFullscreen||Te)&&(At("fullb").hidden=!0);At("sndb").textContent=$.snd?"Sound on":"Sound off";At("musb").textContent=$.mus?"Music on":"Music off";var Ku=0,ka=1,Bu=0,Ua=null,Ri=0,s0=0,D_=0,Ol=0,za=0,Pi=1/120,Na={hold:0,lt:0,rt:0,a:0},U_=Kt(),z_=Kt(),r0=Kt(),mf=Dp(Le.getContext()),Zl=new Il(Le.getContext()),gf=Lp(Math.min(Ye.hp,Math.max(480,Math.min(Le.domElement.width,Le.domElement.height))),720,!!gi,!!Ye.bloom),xf=["v9",mf,$.q].join("|"),Ou=ge.get("perf",null),vs=Ou&&Ou.k==xf?Ou:null,a0={lod:Ye.lod,near:Ye.near},ys=new Rl(Te?.refresh?.()||60),Ii=new Pl(gf.length,{lv:li.get("safe")?9:vs?vs.lv:Ha?Up(mf):0,cpu:vs?.cpu||0,ban:vs&&Date.now()-vs.at<4*864e5?vs.ban:99,fast:vs?vs.fast:!0});function U0(i){let t=gf[Ii.lv],e=[1,.82,.68][Ii.cpu],n=Hl;Hl=t.s,gi&&(gi.enabled=t.L),Qu.enabled=t.B,Ye.lod=et.q.lod=a0.lod*e,Ye.near=et.q.near=Math.round(a0.near*e),n!=Hl&&Xa(),i||ge.set("perf",{k:xf,at:Date.now(),...Ii.save()})}U0(1);window.flHz=i=>ys.hz=i;window.flHeat=i=>Ii.heat=i;window.flTrim=()=>Le.renderLists.dispose();window.flPause=()=>{($.state=="play"||$.state=="drone")&&bn(),ye.c?.suspend()};window.flResume=()=>ye.c?.resume();window.flBack=()=>/load|warm|boot/.test($.state)||$.state=="menu"&&$.page=="main"?"exit":($.state=="play"?bn():__g.back?__g.back():/pause|tweak/.test($.state)?bn():$.state=="menu"?Ja("main"):$.state=="drone"?qs(!1):$.state=="replay"&&Ci.close?.(),"");document.addEventListener("visibilitychange",()=>document.hidden?flPause():flResume());var dn={n:0,t:0,fps:0,a:new Float64Array(90),i:0,cpu:0,calls:0,tri:0},o0=!1;function z0(i){requestAnimationFrame(z0);let t=ys.tick(i);if(!t||$.state=="load"||$.state=="warm")return;let e=performance.now();s0+=t,Ra.on&&(Le.info.autoReset=!1,Le.info.reset()),yf(t,s0),wn.shadow.autoUpdate=!(Bn.shadow.needsUpdate&&wn.shadow.map),Zl.begin(),On.render(t);let n=Zl.end(),s=performance.now()-e;if(o0||(o0=!0,Te?.ready?.()),dn.cpu=le(dn.cpu,s,.1),dn.a[dn.i++%90]=ys.gap,dn.n++,i-dn.t>1e3&&(dn.fps=dn.n*1e3/(i-dn.t),dn.n=0,dn.t=i),Ra.tick(t,zn.bits|0,N_),window.__lock||!/play|menu|drone/.test($.state))return;let r=Ii.frame(ys.gap,ys.step*1e3,n,s);if(r=="level"||r=="cpu")U0();else if(r){let a=r=="rate120"?120:60;ys.aim(a),Te?.setHz?.(a),ge.set("perf",{k:xf,at:Date.now(),...Ii.save()})}}function N_(){let i=Float64Array.from(dn.a).sort(),t=On.renderTarget2,e=Le.domElement,n=Ii.stat||{};return dn.calls=Le.info.render.calls,dn.tri=Le.info.render.triangles,`${dn.fps.toFixed(1)} fps  frame ${i[45].toFixed(1)} ms, worst ${i[89].toFixed(0)}  script ${dn.cpu.toFixed(1)}  GPU ${Zl.x?Zl.ms.toFixed(1):"no timer"}  late ${(n.miss||0)*100|0}%
3D ${t.width}x${t.height} x${t.samples} on ${e.width}x${e.height}, page ${innerWidth}x${innerHeight} @${devicePixelRatio}  ${$.q} step ${Ii.lv+1}/${gf.length} cpu ${Ii.cpu} floor ${Ii.top}  display ${ys.hz} Hz, every ${ys.div}
${mf}  draws ${dn.calls} triangles ${dn.tri} programs ${Le.info.programs?.length} textures ${Le.info.memory.textures}  ${$.state} ${$.place} ${g.st}
sticks ${[me.lx,me.ly,me.rx,me.ry,me.lt,me.rt].map(s=>(+s||0).toFixed(2)).join(" ")}  sound ${ye.c?.state||"off"}
`}var vf={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function yf(i,t){ie.uTime.value=t,l_(i),me=zn.read(),window.__inp&&(me={...me,...vf,...window.__inp,e:{...me.e,...window.__inp.e}});let e=me.e;if(e.f1&&($.ov=!$.ov,ge.set("ov2",$.ov)),e.f4&&D0(),$.state=="play"){e.start?bn():e.up&&qs(!0),e.r3&&pf(),(Bu=(Bu||0)-i)<0&&(Bu=.25,Ua=g.st=="ground"&&g.vel.length()<9?et.nearLift(g.pos):null,At("lift").hidden=!Ua,At("lift").textContent=zn.kind=="key"?"Press 2 to ride the lift":zn.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),zn.t.x&&(e.x=1,zn.t.x=0),e.x&&Ua&&g.st=="ground"&&(g.st="lift",g.lift=Ua,g.lt=0,At("lift").hidden=!0,Ua=null,nt.butT=0,xi(g.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(ae.sp=xt(ae.sp+(e.right?2:-2),0,110),Ku=3),e.down&&(ae.sw=!ae.sw,Ku=3,xi(ae.sw?"Switch":"Regular")),me.resp?(za+=i,za>.28&&za<9&&(za=9,kn(),et.update(ne.position,20))):za=0;{let l=g.st=="crash"&&g.slo>0&&g.slo<1.5?.34:1;g.slo&&(g.slo+=i),ka=le(ka,l,Me(l<1?30:4,i))}Ri+=i*Vt.slow*ka;for(let l in Na)Na[l]&&(me.e[l]||=Na[l]);let r=Ri>Pi*.001;for(let l in Na)Na[l]=r?0:me.e[l];for(;Ri>Pi*.001&&$.state=="play";)jl(Pi),e.hold=e.lt=e.rt=e.a=0,me.e!=e&&(me.e.hold=me.e.lt=me.e.rt=me.e.a=0),Ri-=Pi;je.lerpVectors(g.prev,g.pos,xt(1+Ri/Pi)),g.pos.distanceTo(g.prev)>3&&je.copy(g.pos);let a=g.vel.length(),o=i*Vt.slow*ka;nt.time+=i,nt.maxv=Math.max(nt.maxv,a),g.st=="air"&&nt.air>.4?(Br=0,Li(Ql())):g.st=="rail"?(Br=0,Li(ql())):Br>0&&(Br-=i)<=0&&Li(""),Ba(o,t),b0(o),b_(i),Ne.rec(o,{p:je.toArray(),v:g.vel.toArray(),st:g.st,sl:g.slip+(g.stop||0)*8,tr:At("trick").className?At("trick").textContent:""}),(D_^=1)&&ye.upd(a,g.st=="ground",g.slip*.12+(g.stop||0)*.8,g.st=="rail"),ye.flow=.35+xt(a/30)*.5,(Ol-=i)<0&&(Ol=.05,c0(a))}else $.state=="replay"?C_(i,t):$.state=="drone"?(E0(i,me),ye.upd(0,0,0,0),Ba(i,t),(Ol-=i)<0&&(Ol=.1,c0(0))):($.state!="load"&&$.state!="boot"&&(/pause|tweak/.test($.state)&&(e.start||e.b)?bn():$.state=="menu"&&e.b&&$.page!="main"?Ja("main"):P_(e)),ye.upd(0,0,0,0),$.state=="menu"&&(re.on?A_(i,t):(g.wy=0,Ba(i,t),w_(t,i),Jn.update(i)),ye.c&&!ye.play&&$.mus&&ye.music(!0),ye.flow=.12));if($.state!="menu"&&ne.view&&ne.clearViewOffset(),et.H){M_();let r=$.state=="menu"?je:$.state=="drone"?Ht.t||g.pos:je;et.update(ne.position),ie.uNear.value=Ye.nr,ie.uRid.value.copy(r);let a=ie.uSun.value,o=Fa*2/Ye.sh,l=$.state=="drone"?Ht.yaw:$.state=="menu"&&re.on?0:Re.yaw,c=U_.copy(r).addScaledVector(r0.set(Math.sin(l),0,Math.cos(l)),$.state=="drone"?0:14);wn.target.position.set(Math.round(c.x/o/4)*o*4,Math.round(c.y/o/4)*o*4,Math.round(c.z/o/4)*o*4),wn.position.copy(wn.target.position).addScaledVector(a,200);let h=z_.copy(r).addScaledVector(r0,95);Gu.distanceTo(h)>16&&(Gu.copy(h),Bn.target.position.copy(h),Bn.position.copy(h).addScaledVector(a,550),Bn.shadow.needsUpdate=!0)}Vr.material.uniforms.uC.value.copy(ne.position),ne.updateMatrixWorld();let n=ne.position.clone().addScaledVector(ie.uSun.value,1e4).project(ne),s=Kt(0,0,-1).applyQuaternion(ne.quaternion).dot(ie.uSun.value);Ji.uniforms.uSunP.value.set(n.x*.5+.5,n.y*.5+.5,s>0?xt(s*2):0),Ji.uniforms.uT.value=t%10,Ji.uniforms.uSp.value=0,Xu>0&&(Xu-=i)<=0&&(At("note").className="")}var Vu=0,l0=!1;function Vl(){let i=performance.now();if(i-Vu>1500||!Vu){Vu=i;try{l0=!!(Te&&Te.hasPad&&Te.hasPad())||[...navigator.getGamepads?.()||[]].some(t=>t&&t.connected)}catch{}}return l0}function c0(i){At("sp").className=nt.time<5||$.state=="drone"||(Ku-=.05)>0?"":"dim",At("kmh").textContent=Math.round(i*3.6),At("sn").textContent=ae.n,At("sst").textContent=ae.sw?"Switch":"Regular",At("ssp").textContent=ae.sp+" km/h";let t=me,e=At("ov");e.hidden=!$.ov,$.ov&&(At("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,At("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,At("olt").className=t.lt>.1||t.tl||t.hold?"on":"",At("ort").className=t.rt>.1||t.tr||t.hold?"on":"",At("olg").className=t.lb?"on":"",At("org").className=t.rb?"on":""),At("touch").hidden=!(zn.kind=="touch"&&!Vl()||Ha&&zn.kind=="key"&&!Vl()),At("dbt").hidden=(zn.kind!="touch"||Vl())&&!(Ha&&zn.kind=="key"&&!Vl()),ji.send({t:"s",x:g.pos.x,z:g.pos.z,y:Math.atan2(g.vel.x,g.vel.z),al:g.pos.y,sp:i*3.6,st:g.st,tm:nt.time,mx:nt.maxv*3.6,mk:[ae.x,ae.z],sw:ae.sw,ss:ae.sp,ti:+(g.tilt||0).toFixed(2),bf:+(g.bf||0).toFixed(2),bx:+(g.bx||0).toFixed(2),n:+((g.st=="air"?0:g.N||0)/9.8).toFixed(1),im:+(g.imb||0).toFixed(2),air:g.st=="air"?+nt.air.toFixed(1):0,ht:g.st=="air"?+(g.pos.y-et.height(g.pos.x,g.pos.z)).toFixed(1):0,rot:g.st=="air"?Math.round(Math.abs(nt.nf&&Math.abs(nt.spin)>1.4?nt.tot:nt.spin)*57.3):0,lo:+(g.low||0).toFixed(2),gr:Math.round(Math.atan(Math.hypot(...et.grad(g.pos.x,g.pos.z,6)))*57.3)})}window.__g={animate:Ba,ttl:()=>ri,RS:Tt,get rp(){return Ne},replayOpen:af,repDo:Ci,DC:ze,mixSky:tf,DM:re,demo:Zu,hat:Gs,rag:$e,crash:Kl,getUp:p0,look:uf,page:Ja,TW:Nn,P:g,G:nt,S:$,Q:Ye,K:Vt,SP:ae,DR:Ht,world:et,cam:ne,cs:Re,rig:rf,step:jl,tick:yf,comp:On,start:df,spawn:kn,setSpot:tc,applySky:Ya,R:Le,loadPlace:ec,resize:Xa,snd:ye,scene:Ze,warm:Qi,drone:qs,airName:Ql};"serviceWorker"in navigator&&location.protocol=="https:"&&!Te&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([gp(),Ap(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>(We=new Dr($.look),Ne=new Ll(We),Ze.add(We.root),window.__g.sk=We,ec(li.get("place")&&Zn[li.get("place")]?li.get("place"):$.place))).then(()=>requestAnimationFrame(z0));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
