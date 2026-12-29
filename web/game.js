(()=>{var Yp=0,ju=1,$p=2;var yd=1,Vh=2,Ti=3,Yi=0,fn=1,Ae=2,ui=0,Js=1,fo=2,Qu=3,tf=4,Hh=5,gs=100,Zp=101,Jp=102,Kp=103,jp=104,Gh=200,Wh=201,Qp=202,t0=203,Wr=204,qr=205,e0=206,n0=207,i0=208,s0=209,r0=210,a0=211,o0=212,l0=213,c0=214,vc=0,yc=1,_c=2,tr=3,Mc=4,bc=5,Sc=6,wc=7,_d=0,h0=1,u0=2,fi=0,f0=1,d0=2,p0=3,m0=4,g0=5,x0=6,v0=7,ef="attached",y0="detached",Md=300,er=301,nr=302,Tc=303,Ac=304,Xo=306,ir=1e3,Ei=1001,Ec=1002,Un=1003,_0=1004;var La=1005;var qn=1006,Ul=1007;var hi=1008;var Pi=1009,bd=1010,Sd=1011,Xr=1012,qh=1013,Ii=1014,ni=1015,xn=1016,Xh=1017,Yh=1018,sr=1020,wd=35902,Td=1021,Ad=1022,bn=1023,Ed=1024,Cd=1025,Ks=1026,rr=1027,$h=1028,Zh=1029,Rd=1030,Jh=1031;var Kh=1033,oo=33776,lo=33777,co=33778,ho=33779,Cc=35840,Rc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,zc=37809,Fc=37810,kc=37811,Bc=37812,Oc=37813,Vc=37814,Hc=37815,Gc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,$c=37821,uo=36492,Zc=36494,Jc=36495,Pd=36283,Kc=36284,jc=36285,Qc=36286;var po=2300,th=2301,Nl=2302,nf=2400,sf=2401,rf=2402;var M0=3200,dr=3201;var Id=0,b0=1,ci="",nn="srgb",Qi="srgb-linear",Yo="linear",Re="srgb";var Us=7680;var af=519,S0=512,w0=513,T0=514,Ld=515,A0=516,E0=517,C0=518,R0=519,of=35044,ra=35048;var Yr="300 es",Ci=2e3,mo=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,go=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function P0(i,t){return(i%t+t)%t}function Fl(i,t,e){return(1-e)*i+e*t}function Pr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],v=s[3],p=s[6],_=s[1],M=s[4],y=s[7],w=s[2],T=s[5],C=s[8];return r[0]=a*g+o*_+l*w,r[3]=a*v+o*M+l*T,r[6]=a*p+o*y+l*C,r[1]=c*g+h*_+u*w,r[4]=c*v+h*M+u*T,r[7]=c*p+h*y+u*C,r[2]=d*g+f*_+m*w,r[5]=d*v+f*M+m*T,r[8]=d*p+f*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(kl.makeScale(t,e)),this}rotate(t){return this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kl=new se;function Dd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I0(){let i=$r("canvas");return i.style.display="block",i}var lf={};function Br(i){i in lf||(lf[i]=!0,console.warn(i))}function L0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function D0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function U0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Yo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cf=[.64,.33,.3,.6,.15,.06],hf=[.2126,.7152,.0722],uf=[.3127,.329],ff=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[Qi]:{primaries:cf,whitePoint:uf,transfer:Yo,toXYZ:ff,fromXYZ:df,luminanceCoefficients:hf,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:cf,whitePoint:uf,transfer:Re,toXYZ:ff,fromXYZ:df,luminanceCoefficients:hf,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var Ns,eh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=$r("canvas")),Ns.width=t.width,Ns.height=t.height;let n=Ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N0=0,xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var z0=0,gn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=qn,a=hi,o=bn,l=Pi,c=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=pr(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Md;gn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],g=l[2],v=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+v)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(p+1)/2,T=(h+d)/4,C=(u+g)/4,P=(m+v)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=C/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=P/r),this.set(n,s,r,e),this}let _=Math.sqrt((v-m)*(v-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(v-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==m){let v=1-o,p=l*d+c*f+h*m+u*g,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),T=Math.atan2(w,p*_);v=Math.sin(v*T)/w,o=Math.sin(o*T)/w}let y=o*_;if(l=l*v+d*y,c=c*v+f*y,h=h*v+m*y,u=u*v+g*y,v===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new L,pf=new _e,di=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Ua.subVectors(this.max,Ir),zs.subVectors(t.a,Ir),Fs.subVectors(t.b,Ir),ks.subVectors(t.c,Ir),Vi.subVectors(Fs,zs),Hi.subVectors(ks,Fs),cs.subVectors(zs,ks);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-cs.z,cs.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,cs.z,0,-cs.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-cs.y,cs.x,0];return!Vl(e,zs,Fs,ks,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Vl(e,zs,Fs,ks,Ua))?!1:(Na.crossVectors(Vi,Hi),e=[Na.x,Na.y,Na.z],Vl(e,zs,Fs,ks,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Da=new di,zs=new L,Fs=new L,ks=new L,Vi=new L,Hi=new L,cs=new L,Ir=new L,Ua=new L,Na=new L,hs=new L;function Vl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var F0=new di,Lr=new L,Hl=new L,Nn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Hl)),this.expandByPoint(Lr.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new L,Gl=new L,za=new L,Gi=new L,Wl=new L,Fa=new L,ql=new L,ar=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gl.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(za),o=Gi.dot(this.direction),l=-Gi.dot(za),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gl).addScaledVector(za,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){Wl.subVectors(e,t),Fa.subVectors(n,t),ql.crossVectors(Wl,Fa);let a=this.direction.dot(ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,t);let l=o*this.direction.dot(Fa.crossVectors(Gi,Fa));if(l<0)return null;let c=o*this.direction.dot(Wl.cross(Gi));if(c<0||l+c>a)return null;let h=-o*Gi.dot(ql);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,g,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,g,v)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,g,v){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,g=c*u;e[0]=d+g*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,B0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Wi.crossVectors(n,Ln),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Wi.crossVectors(n,Ln)),Wi.normalize(),ka.crossVectors(Ln,Wi),s[0]=Wi.x,s[4]=ka.x,s[8]=Ln.x,s[1]=Wi.y,s[5]=ka.y,s[9]=Ln.y,s[2]=Wi.z,s[6]=ka.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],v=n[10],p=n[14],_=n[3],M=n[7],y=n[11],w=n[15],T=s[0],C=s[4],P=s[8],b=s[12],S=s[1],E=s[5],U=s[9],D=s[13],N=s[2],H=s[6],V=s[10],K=s[14],F=s[3],j=s[7],at=s[11],gt=s[15];return r[0]=a*T+o*S+l*N+c*F,r[4]=a*C+o*E+l*H+c*j,r[8]=a*P+o*U+l*V+c*at,r[12]=a*b+o*D+l*K+c*gt,r[1]=h*T+u*S+d*N+f*F,r[5]=h*C+u*E+d*H+f*j,r[9]=h*P+u*U+d*V+f*at,r[13]=h*b+u*D+d*K+f*gt,r[2]=m*T+g*S+v*N+p*F,r[6]=m*C+g*E+v*H+p*j,r[10]=m*P+g*U+v*V+p*at,r[14]=m*b+g*D+v*K+p*gt,r[3]=_*T+M*S+y*N+w*F,r[7]=_*C+M*E+y*H+w*j,r[11]=_*P+M*U+y*V+w*at,r[15]=_*b+M*D+y*K+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],v=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+g*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+v*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],v=t[14],p=t[15],_=u*v*c-g*d*c+g*l*f-o*v*f-u*l*p+o*d*p,M=m*d*c-h*v*c-m*l*f+a*v*f+h*l*p-a*d*p,y=h*g*c-m*u*c+m*o*f-a*g*f-h*o*p+a*u*p,w=m*u*l-h*g*l-m*o*d+a*g*d+h*o*v-a*u*v,T=e*_+n*M+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=_*C,t[1]=(g*d*r-u*v*r-g*s*f+n*v*f+u*s*p-n*d*p)*C,t[2]=(o*v*r-g*l*r+g*s*c-n*v*c-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*C,t[4]=M*C,t[5]=(h*v*r-m*d*r+m*s*f-e*v*f-h*s*p+e*d*p)*C,t[6]=(m*l*r-a*v*r-m*s*c+e*v*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=y*C,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*p-e*u*p)*C,t[10]=(a*g*r-m*o*r+m*n*c-e*g*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=w*C,t[13]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*v+e*u*v)*C,t[14]=(m*o*s-a*g*s-m*n*l+e*g*l+a*n*v-e*o*v)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,g=a*h,v=a*u,p=o*u,_=l*c,M=l*h,y=l*u,w=n.x,T=n.y,C=n.z;return s[0]=(1-(g+p))*w,s[1]=(f+y)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(v+_)*T,s[7]=0,s[8]=(m+M)*C,s[9]=(v-_)*C,s[10]=(1-(d+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,h=1/a,u=1/o;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ci){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,m;if(o===Ci)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===mo)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ci){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,m,g;if(o===Ci)m=(a+r)*u,g=-2*u;else if(o===mo)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new L,ti=new Ot,k0=new L(0,0,0),B0=new L(1,1,1),Wi=new L,ka=new L,Ln=new L,mf=new Ot,gf=new _e,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,xf=new L,Os=new _e,bi=new Ot,Ba=new L,Dr=new L,V0=new L,H0=new _e,vf=new L(1,0,0),yf=new L(0,1,0),_f=new L(0,0,1),Mf={type:"added"},G0={type:"removed"},Vs={type:"childadded",child:null},Xl={type:"childremoved",child:null},Ze=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Sn,n=new _e,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new se}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Dr,Ba,this.up):bi.lookAt(Ba,Dr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(bi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,V0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,H0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new L(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new L,Si=new L,Yl=new L,wi=new L,Hs=new L,Gs=new L,bf=new L,$l=new L,Zl=new L,Jl=new L,Kl=new Me,jl=new Me,Ql=new Me,xs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Si.subVectors(n,e),Yl.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Si),l=ei.dot(Yl),c=Si.dot(Si),h=Si.dot(Yl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Si.subVectors(t,e),ei.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ei.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Gs.subVectors(r,n),$l.subVectors(t,n);let l=Hs.dot($l),c=Gs.dot($l);if(l<=0&&c<=0)return e.copy(n);Zl.subVectors(t,s);let h=Hs.dot(Zl),u=Gs.dot(Zl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);Jl.subVectors(t,r);let f=Hs.dot(Jl),m=Gs.dot(Jl);if(m>=0&&f<=m)return e.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Gs,o);let v=h*m-f*u;if(v<=0&&u-h>=0&&f-m>=0)return bf.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(bf,o);let p=1/(v+g+d);return a=g*p,o=d*p,e.copy(n).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=P0(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ge.fromWorkingColorSpace(un.copy(this),t),Math.round(an(un.r*255,0,255))*65536+Math.round(an(un.g*255,0,255))*256+Math.round(an(un.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=nn){ge.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Oa);let n=Fl(qi.h,Oa.h,e),s=Fl(qi.s,Oa.s,e),r=Fl(qi.l,Oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new wt;wt.NAMES=Ud;var W0=0,Li=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=pr(),this.name="",this.blending=Js,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wr,this.blendDst=qr,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wr&&(n.blendSrc=this.blendSrc),this.blendDst!==qr&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xn=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new L,Va=new rt,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==of&&(t.usage=this.usage),t}};var _o=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mo=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},q0=0,Wn=new Ot,ec=new Ze,Ws=new L,Dn=new di,Ur=new di,en=new L,fe=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dd(t)?Mo:_o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Dn.min,Ur.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Ur.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Ur.min),Dn.expandByPoint(Ur.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),en.add(Ws)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,d=new rt,f=new rt,m=new rt,g=new L,v=new L;function p(P,b,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(E),v.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),o[P].add(g),o[b].add(g),o[S].add(g),l[P].add(v),l[b].add(v),l[S].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){let S=_[P],E=S.start,U=S.count;for(let D=E,N=E+U;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new L,y=new L,w=new L,T=new L;function C(P){w.fromBufferAttribute(s,P),T.copy(w);let b=o[P];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(T,b);let E=y.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,E)}for(let P=0,b=_.length;P<b;++P){let S=_[P],E=S.start,U=S.count;for(let D=E,N=E+U;D<N;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),v=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let g=0,v=l.length;g<v;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new Ot,us=new ar,Ha=new Nn,wf=new L,Ga=new L,Wa=new L,qa=new L,nc=new L,Xa=new L,Tf=new L,Ya=new L,he=class extends Ze{constructor(t=new fe,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(nc.fromBufferAttribute(u,t),a?Xa.addScaledVector(nc,h):Xa.addScaledVector(nc.sub(e),h))}e.add(Xa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ha.containsPoint(us.origin)===!1&&(us.intersectSphere(Ha,wf)===null||us.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),us.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=a[v.materialIndex],_=Math.max(v.start,f.start),M=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let y=_,w=M;y<w;y+=3){let T=o.getX(y),C=o.getX(y+1),P=o.getX(y+2);s=$a(this,p,t,n,c,h,u,T,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let v=m,p=g;v<p;v+=3){let _=o.getX(v),M=o.getX(v+1),y=o.getX(v+2);s=$a(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=a[v.materialIndex],_=Math.max(v.start,f.start),M=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let y=_,w=M;y<w;y+=3){let T=y,C=y+1,P=y+2;s=$a(this,p,t,n,c,h,u,T,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let v=m,p=g;v<p;v+=3){let _=v,M=v+1,y=v+2;s=$a(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function X0(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:i}}function $a(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ga),i.getVertexPosition(l,Wa),i.getVertexPosition(c,qa);let h=X0(i,t,e,n,Ga,Wa,qa,Tf);if(h){let u=new L;xs.getBarycoord(Tf,Ga,Wa,qa,u),s&&(h.uv=xs.getInterpolatedAttribute(s,o,l,c,u,new rt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};xs.getNormal(Ga,Wa,qa,d.normal),h.face=d,h.barycoord=u}return h}var Xe=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function m(g,v,p,_,M,y,w,T,C,P,b){let S=y/C,E=w/P,U=y/2,D=w/2,N=T/2,H=C+1,V=P+1,K=0,F=0,j=new L;for(let at=0;at<V;at++){let gt=at*E-D;for(let zt=0;zt<H;zt++){let Kt=zt*S-U;j[g]=Kt*_,j[v]=gt*M,j[p]=N,c.push(j.x,j.y,j.z),j[g]=0,j[v]=0,j[p]=T>0?1:-1,h.push(j.x,j.y,j.z),u.push(zt/C),u.push(1-at/P),K+=1}}for(let at=0;at<P;at++)for(let gt=0;gt<C;gt++){let zt=d+gt+H*at,Kt=d+gt+H*(at+1),Z=d+(gt+1)+H*(at+1),nt=d+(gt+1)+H*at;l.push(zt,Kt,nt),l.push(Kt,Z,nt),F+=6}o.addGroup(f,F,b),f+=F,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function Y0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var mr={clone:or,merge:mn},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bo=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new L,Af=new rt,Ef=new rt,on=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Ef),e.subVectors(Ef,Af)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Xs=1,sh=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(qs,Xs,t,e);s.layers=this.layers,this.add(s);let r=new on(qs,Xs,t,e);r.layers=this.layers,this.add(r);let a=new on(qs,Xs,t,e);a.layers=this.layers,this.add(a);let o=new on(qs,Xs,t,e);o.layers=this.layers,this.add(o);let l=new on(qs,Xs,t,e);l.layers=this.layers,this.add(l);let c=new on(qs,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},So=class extends gn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rh=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ui});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=qn),new sh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=new L,J0=new L,K0=new se,Ai=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||K0.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Nn,Za=new L,Zr=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],g=s[10],v=s[11],p=s[12],_=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,v-f,y-p).normalize(),n[1].setComponents(l+r,d+c,v+f,y+p).normalize(),n[2].setComponents(l+a,d+h,v+m,y+_).normalize(),n[3].setComponents(l-a,d-h,v-m,y-_).normalize(),n[4].setComponents(l-o,d-u,v-g,y-M).normalize(),e===Ci)n[5].setComponents(l+o,d+u,v+g,y+M).normalize();else if(e===mo)n[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function j0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zi=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],g=[],v=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-_,0),g.push(0,0,1),v.push(M/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let M=_+c*p,y=_+c*(p+1),w=_+1+c*(p+1),T=_+1+c*p;f.push(M,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,ox=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Q0,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:fm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:vm,color_pars_fragment:ym,color_pars_vertex:_m,color_vertex:Mm,common:bm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Em,emissivemap_pars_fragment:Cm,colorspace_fragment:Rm,colorspace_pars_fragment:Pm,envmap_fragment:Im,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Nm,fog_vertex:zm,fog_pars_vertex:Fm,fog_fragment:km,fog_pars_fragment:Bm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Vm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Wm,lights_toon_fragment:Xm,lights_toon_pars_fragment:Ym,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Km,lights_fragment_begin:jm,lights_fragment_maps:Qm,lights_fragment_end:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Eg,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Ng,shadowmap_vertex:zg,shadowmask_pars_fragment:Fg,skinbase_vertex:kg,skinning_pars_vertex:Bg,skinning_vertex:Og,skinnormal_vertex:Vg,specularmap_fragment:Hg,specularmap_pars_fragment:Gg,tonemapping_fragment:Wg,tonemapping_pars_fragment:qg,transmission_fragment:Xg,transmission_pars_fragment:Yg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distanceRGBA_vert:ax,distanceRGBA_frag:ox,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:fx,meshbasic_frag:dx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:bx,meshphysical_frag:Sx,meshtoon_vert:wx,meshtoon_frag:Tx,points_vert:Ax,points_frag:Ex,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Px,sprite_frag:Ix},pt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},li={basic:{uniforms:mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new wt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:mn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:mn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:mn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:mn([pt.points,pt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:mn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:mn([pt.common,pt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:mn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:mn([pt.sprite,pt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:mn([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:mn([pt.lights,pt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};li.physical={uniforms:mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ja={r:0,b:0,g:0},ds=new Sn,Lx=new Ot;function Dx(i,t,e,n,s,r,a){let o=new wt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1,y=m(_);y===null?p(o,l):y&&y.isColor&&(p(y,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===Xo)?(h===void 0&&(h=new he(new Xe(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:or(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(M.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(ds)),h.material.toneMapped=ge.getTransfer(y.colorSpace)!==Re,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new he(new Zi(2,2),new ze({name:"BackgroundMaterial",uniforms:or(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ge.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Ja,Nd(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:v}}function Ux(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,E,U,D,N){let H=!1,V=u(D,U,E);r!==V&&(r=V,c(r.object)),H=f(S,D,U,N),H&&m(S,D,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(S,E,U,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,E,U){let D=U.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let H=N[E.id];H===void 0&&(H={},N[E.id]=H);let V=H[D];return V===void 0&&(V=d(l()),H[D]=V),V}function d(S){let E=[],U=[],D=[];for(let N=0;N<e;N++)E[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,E,U,D){let N=r.attributes,H=E.attributes,V=0,K=U.getAttributes();for(let F in K)if(K[F].location>=0){let at=N[F],gt=H[F];if(gt===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),at===void 0||at.attribute!==gt||gt&&at.data!==gt.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(S,E,U,D){let N={},H=E.attributes,V=0,K=U.getAttributes();for(let F in K)if(K[F].location>=0){let at=H[F];at===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));let gt={};gt.attribute=at,at&&at.data&&(gt.data=at.data),N[F]=gt,V++}r.attributes=N,r.attributesNum=V,r.index=D}function g(){let S=r.newAttributes;for(let E=0,U=S.length;E<U;E++)S[E]=0}function v(S){p(S,0)}function p(S,E){let U=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;U[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),N[S]!==E&&(i.vertexAttribDivisor(S,E),N[S]=E)}function _(){let S=r.newAttributes,E=r.enabledAttributes;for(let U=0,D=E.length;U<D;U++)E[U]!==S[U]&&(i.disableVertexAttribArray(U),E[U]=0)}function M(S,E,U,D,N,H,V){V===!0?i.vertexAttribIPointer(S,E,U,N,H):i.vertexAttribPointer(S,E,U,D,N,H)}function y(S,E,U,D){g();let N=D.attributes,H=U.getAttributes(),V=E.defaultAttributeValues;for(let K in H){let F=H[K];if(F.location>=0){let j=N[K];if(j===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let at=j.normalized,gt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let Kt=zt.buffer,Z=zt.type,nt=zt.bytesPerElement,Ct=Z===i.INT||Z===i.UNSIGNED_INT||j.gpuType===qh;if(j.isInterleavedBufferAttribute){let ft=j.data,Vt=ft.stride,dt=j.offset;if(ft.isInstancedInterleavedBuffer){for(let Mt=0;Mt<F.locationSize;Mt++)p(F.location+Mt,ft.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Mt=0;Mt<F.locationSize;Mt++)v(F.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Mt=0;Mt<F.locationSize;Mt++)M(F.location+Mt,gt/F.locationSize,Z,at,Vt*nt,(dt+gt/F.locationSize*Mt)*nt,Ct)}else{if(j.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)p(F.location+ft,j.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ft=0;ft<F.locationSize;ft++)v(F.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let ft=0;ft<F.locationSize;ft++)M(F.location+ft,gt/F.locationSize,Z,at,gt*nt,gt/F.locationSize*ft*nt,Ct)}}else if(V!==void 0){let at=V[K];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(F.location,at);break;case 3:i.vertexAttrib3fv(F.location,at);break;case 4:i.vertexAttrib4fv(F.location,at);break;default:i.vertexAttrib1fv(F.location,at)}}}}_()}function w(){P();for(let S in n){let E=n[S];for(let U in E){let D=E[U];for(let N in D)h(D[N].object),delete D[N];delete E[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let U in E){let D=E[U];for(let N in D)h(D[N].object),delete D[N];delete E[U]}delete n[S.id]}function C(S){for(let E in n){let U=n[E];if(U[S.id]===void 0)continue;let D=U[S.id];for(let N in D)h(D[N].object),delete D[N];delete U[S.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:v,disableUnusedAttributes:_}}function Nx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Pi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ni&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function Fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ai,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,v=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,f);for(let w=0;w!==M;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,v=null;if(g!==0){if(v=l.value,m!==!0||v===null){let p=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<p)&&(v=new Float32Array(p));for(let M=0,y=f;M!==g;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}}function kx(i){let t=new WeakMap;function e(a,o){return o===Tc?a.mapping=er:o===Ac&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Tc||o===Ac)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ji=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zs=4,Cf=[.125,.215,.35,.446,.526,.582],vs=20,sc=new Ji,Rf=new wt,rc=null,ac=0,oc=0,lc=!1,ms=(1+Math.sqrt(5))/2,Ys=1/ms,Pf=[new L(-ms,Ys,0),new L(ms,Ys,0),new L(-Ys,0,ms),new L(Ys,0,ms),new L(0,ms,-Ys),new L(0,ms,Ys),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=lc,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:xn,format:bn,colorSpace:Qi,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bx(r)),this._blurMaterial=Ox(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s){let o=new on(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rf),h.toneMapping=fi,h.autoClear=!1;let f=new Xn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new he(new Xe,f),g=!1,v=t.background;v?v.isColor&&(f.color.copy(v),t.background=null,g=!0):(f.color.copy(Rf),g=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Ka(s,_*M,p>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ka(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new he(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),g=r/m,v=isFinite(r)?1+Math.floor(h*g):vs;v>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${vs}`);let p=[],_=0;for(let C=0;C<vs;++C){let P=C/g,b=Math.exp(-P*P/2);p.push(b),C===0?_+=b:C<v&&(_+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;d.envMap.value=t.texture,d.samples.value=v,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],w=3*y*(s>M-Zs?s-M+Zs:0),T=4*(this._cubeSize-y);Ka(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(u,sc)}};function Bx(i){let t=[],e=[],n=[],s=i,r=i-Zs+1+Cf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Zs?l=Cf[a-i+Zs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,v=2,p=1,_=new Float32Array(g*m*f),M=new Float32Array(v*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,P=T>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(b,g*m*T),M.set(d,v*m*T);let S=[T,T,T,T,T,T];y.set(S,p*m*T)}let w=new fe;w.setAttribute("position",new Ee(_,g)),w.setAttribute("uv",new Ee(M,v)),w.setAttribute("faceIndex",new Ee(y,p)),t.push(w),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){let n=new qe(i,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ox(i,t,e){let n=new Float32Array(vs),s=new L(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Lf(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Df(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function Vx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Tc||l===Ac,h=l===er||l===nr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new lr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new lr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gx(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let g=d.morphAttributes[m];for(let v=0,p=g.length;v<p;v++)t.remove(g[v])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let g=f[m];for(let v=0,p=g.length;v<p;v++)t.update(g[v],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let M=0,y=_.length;M<y;M+=3){let w=_[M+0],T=_[M+1],C=_[M+2];d.push(w,T,T,C,C,w)}}else if(m!==void 0){let _=m.array;g=m.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let w=M+0,T=M+1,C=M+2;d.push(w,T,T,C,C,w)}}else return;let v=new(Dd(d)?Mo:_o)(d,1);v.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,v)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Wx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let v=0;for(let p=0;p<m;p++)v+=f[p];e.update(v,n,1)}function u(d,f,m,g){if(m===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*g[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xx(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*u),C=new vo(T,y,w,u);C.type=ni,C.needsUpdate=!0;let P=M*4;for(let S=0;S<u;S++){let E=v[S],U=p[S],D=_[S],N=y*w*4*S;for(let H=0;H<E.count;H++){let V=H*P;f===!0&&(s.fromBufferAttribute(E,H),T[N+V+0]=s.x,T[N+V+1]=s.y,T[N+V+2]=s.z,T[N+V+3]=0),m===!0&&(s.fromBufferAttribute(U,H),T[N+V+4]=s.x,T[N+V+5]=s.y,T[N+V+6]=s.z,T[N+V+7]=0),g===!0&&(s.fromBufferAttribute(D,H),T[N+V+8]=s.x,T[N+V+9]=s.y,T[N+V+10]=s.z,T[N+V+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new rt(y,w)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var cr=class extends gn{constructor(t,e,n,s,r,a,o,l,c,h=Ks){if(h!==Ks&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=Ii),n===void 0&&h===rr&&(n=sr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fd=new gn,Uf=new cr(1,1),kd=new vo,Bd=new ih,Od=new So,Nf=[],zf=[],Ff=new Float32Array(16),kf=new Float32Array(9),Bf=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),Ke(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Ke(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),Ke(e,n)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=Ld,r=Uf):r=Fd,e.setTexture2D(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Od,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function dv(i){switch(i){case 5126:return $x;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return jx;case 35675:return Qx;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(i,t){i.uniform1fv(this.addr,t)}function mv(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function gv(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function vv(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yv(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _v(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function bv(i,t){i.uniform2iv(this.addr,t)}function Sv(i,t){i.uniform3iv(this.addr,t)}function wv(i,t){i.uniform4iv(this.addr,t)}function Tv(i,t){i.uniform1uiv(this.addr,t)}function Av(i,t){i.uniform2uiv(this.addr,t)}function Ev(i,t){i.uniform3uiv(this.addr,t)}function Cv(i,t){i.uniform4uiv(this.addr,t)}function Rv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fd,r[a])}function Pv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bd,r[a])}function Iv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Od,r[a])}function Lv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kd,r[a])}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return vv;case 35675:return yv;case 35676:return _v;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Ev;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function Uv(i,t,e){let n=i.name,s=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(e,c===void 0?new ah(o,i,t):new oh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lh(o),Of(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Uv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Nv=37297,zv=0;function Fv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hf=new se;function kv(i){ge._getMatrix(Hf,ge.workingColorSpace,i);let t=`mat3( ${Hf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Yo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fv(i.getShaderSource(t),a)}else return s}function Bv(i,t){let e=kv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ov(i,t){let e;switch(t){case f0:e="Linear";break;case d0:e="Reinhard";break;case p0:e="Cineon";break;case m0:e="ACESFilmic";break;case x0:e="AgX";break;case v0:e="Neutral";break;case g0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new L;function Vv(){ge.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Gv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Or(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(qv,Yv)}var Xv=new Map;function Yv(i,t){let e=ee[t];if(e===void 0){let n=Xv.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(i){return i.replace($v,Zv)}function Zv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(t="ENVMAP_MODE_REFRACTION"),t}function Qv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _d:t="ENVMAP_BLENDING_MULTIPLY";break;case h0:t="ENVMAP_BLENDING_MIX";break;case u0:t="ENVMAP_BLENDING_ADD";break}return t}function t1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jv(e),c=Kv(e),h=jv(e),u=Qv(e),d=t1(e),f=Hv(e),m=Gv(r),g=s.createProgram(),v,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(v=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?ee.tonemapping_pars_fragment:"",e.toneMapping!==fi?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=ch(a),a=Wf(a,e),a=qf(a,e),o=ch(o),o=Wf(o,e),o=qf(o,e),a=Xf(a),o=Xf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+v+a,y=_+p+o,w=Vf(s,s.VERTEX_SHADER,M),T=Vf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(E){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(T).trim(),H=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{let K=Gf(s,w,"vertex"),F=Gf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+K+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(V=!1);V&&(E.diagnostics={runnable:H,programLog:U,vertexShader:{log:D,prefix:v},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(T),P=new Qs(s,g),b=Wv(s,g)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Nv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var n1=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=n1++,this.code=t,this.usedTimes=0}};function i1(i,t,e,n,s,r,a){let o=new yo,l=new hh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,S,E,U,D){let N=U.fog,H=D.geometry,V=b.isMeshStandardMaterial?U.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),F=K&&K.mapping===Xo?K.image.height:null,j=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=at!==void 0?at.length:0,zt=0;H.morphAttributes.position!==void 0&&(zt=1),H.morphAttributes.normal!==void 0&&(zt=2),H.morphAttributes.color!==void 0&&(zt=3);let Kt,Z,nt,Ct;if(j){let Te=li[j];Kt=Te.vertexShader,Z=Te.fragmentShader}else Kt=b.vertexShader,Z=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),Ct=l.getFragmentShaderID(b);let ft=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,bt=!!b.map,ct=!!b.matcap,Zt=!!K,k=!!b.aoMap,tn=!!b.lightMap,ce=!!b.bumpMap,le=!!b.normalMap,qt=!!b.displacementMap,ae=!!b.emissiveMap,Dt=!!b.metalnessMap,I=!!b.roughnessMap,A=b.anisotropy>0,W=b.clearcoat>0,tt=b.dispersion>0,it=b.iridescence>0,Q=b.sheen>0,Ht=b.transmission>0,xt=A&&!!b.anisotropyMap,Rt=W&&!!b.clearcoatMap,me=W&&!!b.clearcoatNormalMap,ot=W&&!!b.clearcoatRoughnessMap,Pt=it&&!!b.iridescenceMap,Yt=it&&!!b.iridescenceThicknessMap,jt=Q&&!!b.sheenColorMap,It=Q&&!!b.sheenRoughnessMap,pe=!!b.specularMap,oe=!!b.specularColorMap,Ue=!!b.specularIntensityMap,z=Ht&&!!b.transmissionMap,mt=Ht&&!!b.thicknessMap,J=!!b.gradientMap,et=!!b.alphaMap,St=b.alphaTest>0,vt=!!b.alphaHash,ne=!!b.extensions,We=fi;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(We=i.toneMapping);let cn={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:Z,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:Ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Qi,alphaToCoverage:!!b.alphaToCoverage,map:bt,matcap:ct,envMap:Zt,envMapMode:Zt&&K.mapping,envMapCubeUVHeight:F,aoMap:k,lightMap:tn,bumpMap:ce,normalMap:le,displacementMap:d&&qt,emissiveMap:ae,normalMapObjectSpace:le&&b.normalMapType===b0,normalMapTangentSpace:le&&b.normalMapType===Id,metalnessMap:Dt,roughnessMap:I,anisotropy:A,anisotropyMap:xt,clearcoat:W,clearcoatMap:Rt,clearcoatNormalMap:me,clearcoatRoughnessMap:ot,dispersion:tt,iridescence:it,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:Q,sheenColorMap:jt,sheenRoughnessMap:It,specularMap:pe,specularColorMap:oe,specularIntensityMap:Ue,transmission:Ht,transmissionMap:z,thicknessMap:mt,gradientMap:J,opaque:b.transparent===!1&&b.blending===Js&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:vt,combine:b.combine,mapUv:bt&&g(b.map.channel),aoMapUv:k&&g(b.aoMap.channel),lightMapUv:tn&&g(b.lightMap.channel),bumpMapUv:ce&&g(b.bumpMap.channel),normalMapUv:le&&g(b.normalMap.channel),displacementMapUv:qt&&g(b.displacementMap.channel),emissiveMapUv:ae&&g(b.emissiveMap.channel),metalnessMapUv:Dt&&g(b.metalnessMap.channel),roughnessMapUv:I&&g(b.roughnessMap.channel),anisotropyMapUv:xt&&g(b.anisotropyMap.channel),clearcoatMapUv:Rt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:me&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:It&&g(b.sheenRoughnessMap.channel),specularMapUv:pe&&g(b.specularMap.channel),specularColorMapUv:oe&&g(b.specularColorMap.channel),specularIntensityMapUv:Ue&&g(b.specularIntensityMap.channel),transmissionMapUv:z&&g(b.transmissionMap.channel),thicknessMapUv:mt&&g(b.thicknessMap.channel),alphaMapUv:et&&g(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(le||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(bt||et),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:bt&&b.map.isVideoTexture===!0&&ge.getTransfer(b.map.colorSpace)===Re,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&ge.getTransfer(b.emissiveMap.colorSpace)===Re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ae,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)S.push(E),S.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(_(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let S=m[b.type],E;if(S){let U=li[S];E=mr.clone(U.uniforms)}else E=b.uniforms;return E}function w(b,S){let E;for(let U=0,D=h.length;U<D;U++){let N=h[U];if(N.cacheKey===S){E=N,++E.usedTimes;break}}return E===void 0&&(E=new e1(i,S,b,r),h.push(E)),E}function T(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function s1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,g,v){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:v},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=v),t++,p}function o(u,d,f,m,g,v){let p=a(u,d,f,m,g,v);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,g,v){let p=a(u,d,f,m,g,v);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||r1),n.length>1&&n.sort(d||$f),s.length>1&&s.sort(d||$f)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function a1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zf,i.set(n,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function o1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new wt};break;case"SpotLight":e={position:new L,direction:new L,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function l1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var c1=0;function h1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u1(i){let t=new o1,e=l1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ot,a=new Ot;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,g=0,v=0,p=0,_=0,M=0,y=0,w=0,T=0,C=0;c.sort(h1);for(let b=0,S=c.length;b<S;b++){let E=c[b],U=E.color,D=E.intensity,N=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],D);C++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let K=E.shadow,F=e.get(E);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=V,f++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(U).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[g]=V;let K=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,K.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[g]=K.matrix,E.castShadow){let F=e.get(E);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=H,y++}g++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(U).multiplyScalar(D),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=V,v++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let K=E.shadow,F=e.get(E);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=V,m++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(D),V.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[p]=V,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==g||P.rectAreaLength!==v||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=f,P.pointLength=m,P.spotLength=g,P.rectAreaLength=v,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=C,n.version=c1++)}function l(c,h){let u=0,d=0,f=0,m=0,g=0,v=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),a.identity(),r.copy(M.matrixWorld),r.premultiply(v),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),d++}else if(M.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:n}}function Jf(i){let t=new u1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function f1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jf(i),t.set(s,[o])):r>=a.length?(o=new Jf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ki=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fh=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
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
}`;function m1(i,t,e){let n=new Zr,s=new rt,r=new rt,a=new Me,o=new Ki({depthPacking:dr}),l=new fh,c={},h=e.maxTextureSize,u={[Yi]:fn,[fn]:Yi,[Ae]:Ae},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:d1,fragmentShader:p1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new fe;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new he(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let p=this.type;this.render=function(T,C,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ui),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==Ti&&this.type===Ti,N=p===Ti&&this.type!==Ti;for(let H=0,V=T.length;H<V;H++){let K=T[H],F=K.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let j=F.getFrameExtents();if(s.multiply(j),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,F.mapSize.y=r.y)),F.map===null||D===!0||N===!0){let gt=this.type!==Ti?{minFilter:Un,magFilter:Un}:{};F.map!==null&&F.map.dispose(),F.map=new qe(s.x,s.y,gt),F.map.texture.name=K.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let at=F.getViewportCount();for(let gt=0;gt<at;gt++){let zt=F.getViewport(gt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),U.viewport(a),F.updateMatrices(K,gt),n=F.getFrustum(),y(C,P,F.camera,K,this.type)}F.isPointLightShadow!==!0&&this.type===Ti&&_(F,P),F.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(b,S,E)};function _(T,C){let P=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qe(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,f,g,null)}function M(T,C,P,b){let S=null,E=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)S=E;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=S.uuid,D=C.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let H=N[D];H===void 0&&(H=S.clone(),N[D]=H,C.addEventListener("dispose",w)),S=H}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Ti?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=P}return S}function y(T,C,P,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ti)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let D=t.update(T),N=T.material;if(Array.isArray(N)){let H=D.groups;for(let V=0,K=H.length;V<K;V++){let F=H[V],j=N[F.materialIndex];if(j&&j.visible){let at=M(T,j,b,S);T.onBeforeShadow(i,T,C,P,D,at,F),i.renderBufferDirect(P,null,D,at,T,F),T.onAfterShadow(i,T,C,P,D,at,F)}}}else if(N.visible){let H=M(T,N,b,S);T.onBeforeShadow(i,T,C,P,D,H,null),i.renderBufferDirect(P,null,D,H,T,null),T.onAfterShadow(i,T,C,P,D,H,null)}}let U=T.children;for(let D=0,N=U.length;D<N;D++)y(U[D],C,P,b,S)}function w(T){T.target.removeEventListener("dispose",w);for(let P in c){let b=c[P],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var g1={[vc]:yc,[_c]:Sc,[Mc]:wc,[tr]:bc,[yc]:vc,[Sc]:_c,[wc]:Mc,[bc]:tr};function x1(i,t){function e(){let z=!1,mt=new Me,J=null,et=new Me(0,0,0,0);return{setMask:function(St){J!==St&&!z&&(i.colorMask(St,St,St,St),J=St)},setLocked:function(St){z=St},setClear:function(St,vt,ne,We,cn){cn===!0&&(St*=We,vt*=We,ne*=We),mt.set(St,vt,ne,We),et.equals(mt)===!1&&(i.clearColor(St,vt,ne,We),et.copy(mt))},reset:function(){z=!1,J=null,et.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,J=null,et=null,St=null;return{setReversed:function(vt){if(mt!==vt){let ne=t.get("EXT_clip_control");mt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let We=St;St=null,this.setClear(We)}mt=vt},getReversed:function(){return mt},setTest:function(vt){vt?ft(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!z&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(mt&&(vt=g1[vt]),et!==vt){switch(vt){case vc:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=vt}},setLocked:function(vt){z=vt},setClear:function(vt){St!==vt&&(mt&&(vt=1-vt),i.clearDepth(vt),St=vt)},reset:function(){z=!1,J=null,et=null,St=null,mt=!1}}}function s(){let z=!1,mt=null,J=null,et=null,St=null,vt=null,ne=null,We=null,cn=null;return{setTest:function(Te){z||(Te?ft(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Te){mt!==Te&&!z&&(i.stencilMask(Te),mt=Te)},setFunc:function(Te,Kn,vi){(J!==Te||et!==Kn||St!==vi)&&(i.stencilFunc(Te,Kn,vi),J=Te,et=Kn,St=vi)},setOp:function(Te,Kn,vi){(vt!==Te||ne!==Kn||We!==vi)&&(i.stencilOp(Te,Kn,vi),vt=Te,ne=Kn,We=vi)},setLocked:function(Te){z=Te},setClear:function(Te){cn!==Te&&(i.clearStencil(Te),cn=Te)},reset:function(){z=!1,mt=null,J=null,et=null,St=null,vt=null,ne=null,We=null,cn=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,v=null,p=null,_=null,M=null,y=null,w=null,T=null,C=new wt(0,0,0),P=0,b=!1,S=null,E=null,U=null,D=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=K>=1):F.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=K>=2);let j=null,at={},gt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Kt=new Me().fromArray(gt),Z=new Me().fromArray(zt);function nt(z,mt,J,et){let St=new Uint8Array(4),vt=i.createTexture();i.bindTexture(z,vt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<J;ne++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(mt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return vt}let Ct={};Ct[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(tr),ce(!1),le(ju),ft(i.CULL_FACE),k(ui);function ft(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Vt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function dt(z,mt){return u[z]!==mt?(i.bindFramebuffer(z,mt),u[z]=mt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Mt(z,mt){let J=f,et=!1;if(z){J=d.get(mt),J===void 0&&(J=[],d.set(mt,J));let St=z.textures;if(J.length!==St.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,ne=St.length;vt<ne;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=St.length,et=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,et=!0);et&&i.drawBuffers(J)}function bt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let ct={[gs]:i.FUNC_ADD,[Zp]:i.FUNC_SUBTRACT,[Jp]:i.FUNC_REVERSE_SUBTRACT};ct[Kp]=i.MIN,ct[jp]=i.MAX;let Zt={[Gh]:i.ZERO,[Wh]:i.ONE,[Qp]:i.SRC_COLOR,[Wr]:i.SRC_ALPHA,[r0]:i.SRC_ALPHA_SATURATE,[i0]:i.DST_COLOR,[e0]:i.DST_ALPHA,[t0]:i.ONE_MINUS_SRC_COLOR,[qr]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[a0]:i.CONSTANT_COLOR,[o0]:i.ONE_MINUS_CONSTANT_COLOR,[l0]:i.CONSTANT_ALPHA,[c0]:i.ONE_MINUS_CONSTANT_ALPHA};function k(z,mt,J,et,St,vt,ne,We,cn,Te){if(z===ui){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),z!==Hh){if(z!==v||Te!==b){if((p!==gs||y!==gs)&&(i.blendEquation(i.FUNC_ADD),p=gs,y=gs),Te)switch(z){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,M=null,w=null,T=null,C.set(0,0,0),P=0,v=z,b=Te}return}St=St||mt,vt=vt||J,ne=ne||et,(mt!==p||St!==y)&&(i.blendEquationSeparate(ct[mt],ct[St]),p=mt,y=St),(J!==_||et!==M||vt!==w||ne!==T)&&(i.blendFuncSeparate(Zt[J],Zt[et],Zt[vt],Zt[ne]),_=J,M=et,w=vt,T=ne),(We.equals(C)===!1||cn!==P)&&(i.blendColor(We.r,We.g,We.b,cn),C.copy(We),P=cn),v=z,b=!1}function tn(z,mt){z.side===Ae?Vt(i.CULL_FACE):ft(i.CULL_FACE);let J=z.side===fn;mt&&(J=!J),ce(J),z.blending===Js&&z.transparent===!1?k(ui):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let et=z.stencilWrite;o.setTest(et),et&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function le(z){z!==Yp?(ft(i.CULL_FACE),z!==E&&(z===ju?i.cullFace(i.BACK):z===$p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),E=z}function qt(z){z!==U&&(V&&i.lineWidth(z),U=z)}function ae(z,mt,J){z?(ft(i.POLYGON_OFFSET_FILL),(D!==mt||N!==J)&&(i.polygonOffset(mt,J),D=mt,N=J)):Vt(i.POLYGON_OFFSET_FILL)}function Dt(z){z?ft(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+H-1),j!==z&&(i.activeTexture(z),j=z)}function A(z,mt,J){J===void 0&&(j===null?J=i.TEXTURE0+H-1:J=j);let et=at[J];et===void 0&&(et={type:void 0,texture:void 0},at[J]=et),(et.type!==z||et.texture!==mt)&&(j!==J&&(i.activeTexture(J),j=J),i.bindTexture(z,mt||Ct[z]),et.type=z,et.texture=mt)}function W(){let z=at[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(z){Kt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Kt.copy(z))}function It(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function pe(z,mt){let J=c.get(mt);J===void 0&&(J=new WeakMap,c.set(mt,J));let et=J.get(z);et===void 0&&(et=i.getUniformBlockIndex(mt,z.name),J.set(z,et))}function oe(z,mt){let et=c.get(mt).get(z);l.get(mt)!==et&&(i.uniformBlockBinding(mt,et,z.__bindingPointIndex),l.set(mt,et))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,at={},u={},d=new WeakMap,f=[],m=null,g=!1,v=null,p=null,_=null,M=null,y=null,w=null,T=null,C=new wt(0,0,0),P=0,b=!1,S=null,E=null,U=null,D=null,N=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Vt,bindFramebuffer:dt,drawBuffers:Mt,useProgram:bt,setBlending:k,setMaterial:tn,setFlipSided:ce,setCullFace:le,setLineWidth:qt,setPolygonOffset:ae,setScissorTest:Dt,activeTexture:I,bindTexture:A,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:pe,uniformBlockBinding:oe,texStorage2D:me,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:Ht,compressedTexSubImage2D:xt,compressedTexSubImage3D:Rt,scissor:jt,viewport:It,reset:Ue}}function Kf(i,t,e,n){let s=v1(n);switch(e){case Td:return i*t;case Ed:return i*t;case Cd:return i*t*2;case $h:return i*t/s.components*s.byteLength;case Zh:return i*t/s.components*s.byteLength;case Rd:return i*t*2/s.components*s.byteLength;case Jh:return i*t*2/s.components*s.byteLength;case Ad:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Kh:return i*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Pc:return Math.max(i,8)*Math.max(t,8)/2;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uo:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pd:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v1(i){switch(i){case Pi:case bd:return{byteLength:1,components:1};case Xr:case Sd:case xn:return{byteLength:2,components:1};case Xh:case Yh:return{byteLength:2,components:4};case Ii:case qh:case ni:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function y1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):$r("canvas")}function g(I,A,W){let tt=1,it=Dt(I);if((it.width>W||it.height>W)&&(tt=W/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(tt*it.width),Ht=Math.floor(tt*it.height);u===void 0&&(u=m(Q,Ht));let xt=A?m(Q,Ht):u;return xt.width=Q,xt.height=Ht,xt.getContext("2d").drawImage(I,0,0,Q,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Ht+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function v(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,W,tt,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=A;if(A===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),A===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),A===i.RGBA){let Ht=it?Yo:ge.getTransfer(tt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Ht===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(I,A){let W;return I?A===null||A===Ii||A===sr?W=i.DEPTH24_STENCIL8:A===ni?W=i.DEPTH32F_STENCIL8:A===Xr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ii||A===sr?W=i.DEPTH_COMPONENT24:A===ni?W=i.DEPTH_COMPONENT32F:A===Xr&&(W=i.DEPTH_COMPONENT16),W}function w(I,A){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Un&&I.minFilter!==qn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=I.target;A.removeEventListener("dispose",T),P(A),A.isVideoTexture&&h.delete(A)}function C(I){let A=I.target;A.removeEventListener("dispose",C),S(A)}function P(I){let A=n.get(I);if(A.__webglInit===void 0)return;let W=I.source,tt=d.get(W);if(tt){let it=tt[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(I),Object.keys(tt).length===0&&d.delete(W)}n.remove(I)}function b(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let W=I.source,tt=d.get(W);delete tt[A.__cacheKey],a.memory.textures--}function S(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let it=0;it<A.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=I.textures;for(let tt=0,it=W.length;tt<it;tt++){let Q=n.get(W[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(W[tt])}n.remove(I)}let E=0;function U(){E=0}function D(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function N(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function H(I,A){let W=n.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,I,A);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function V(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Z(W,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function K(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Z(W,I,A);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function F(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){nt(W,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let j={[ir]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},at={[Un]:i.NEAREST,[_0]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},gt={[S0]:i.NEVER,[R0]:i.ALWAYS,[w0]:i.LESS,[Ld]:i.LEQUAL,[T0]:i.EQUAL,[C0]:i.GEQUAL,[A0]:i.GREATER,[E0]:i.NOTEQUAL};function zt(I,A){if(A.type===ni&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===qn||A.magFilter===Ul||A.magFilter===La||A.magFilter===hi||A.minFilter===qn||A.minFilter===Ul||A.minFilter===La||A.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Un||A.minFilter!==La&&A.minFilter!==hi||A.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Kt(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let tt=A.source,it=d.get(tt);it===void 0&&(it={},d.set(tt,it));let Q=N(A);if(Q!==I.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[Q].usedTimes++;let Ht=it[I.__cacheKey];Ht!==void 0&&(it[I.__cacheKey].usedTimes--,Ht.usedTimes===0&&b(A)),I.__cacheKey=Q,I.__webglTexture=it[Q].texture}return W}function Z(I,A,W){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);let it=Kt(I,A),Q=A.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+W);let Ht=n.get(Q);if(Q.version!==Ht.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let xt=ge.getPrimaries(ge.workingColorSpace),Rt=A.colorSpace===ci?null:ge.getPrimaries(A.colorSpace),me=A.colorSpace===ci||xt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ot=g(A.image,!1,s.maxTextureSize);ot=ae(A,ot);let Pt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),jt=M(A.internalFormat,Pt,Yt,A.colorSpace,A.isVideoTexture);zt(tt,A);let It,pe=A.mipmaps,oe=A.isVideoTexture!==!0,Ue=Ht.__version===void 0||it===!0,z=Q.dataReady,mt=w(A,ot);if(A.isDepthTexture)jt=y(A.format===rr,A.type),Ue&&(oe?e.texStorage2D(i.TEXTURE_2D,1,jt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,jt,ot.width,ot.height,0,Pt,Yt,null));else if(A.isDataTexture)if(pe.length>0){oe&&Ue&&e.texStorage2D(i.TEXTURE_2D,mt,jt,pe[0].width,pe[0].height);for(let J=0,et=pe.length;J<et;J++)It=pe[J],oe?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,It.width,It.height,Pt,Yt,It.data):e.texImage2D(i.TEXTURE_2D,J,jt,It.width,It.height,0,Pt,Yt,It.data);A.generateMipmaps=!1}else oe?(Ue&&e.texStorage2D(i.TEXTURE_2D,mt,jt,ot.width,ot.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Pt,Yt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,jt,ot.width,ot.height,0,Pt,Yt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,jt,pe[0].width,pe[0].height,ot.depth);for(let J=0,et=pe.length;J<et;J++)if(It=pe[J],A.format!==bn)if(Pt!==null)if(oe){if(z)if(A.layerUpdates.size>0){let St=Kf(It.width,It.height,A.format,A.type);for(let vt of A.layerUpdates){let ne=It.data.subarray(vt*St/It.data.BYTES_PER_ELEMENT,(vt+1)*St/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,It.width,It.height,1,Pt,ne)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,It.width,It.height,ot.depth,Pt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,jt,It.width,It.height,ot.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,It.width,It.height,ot.depth,Pt,Yt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,jt,It.width,It.height,ot.depth,0,Pt,Yt,It.data)}else{oe&&Ue&&e.texStorage2D(i.TEXTURE_2D,mt,jt,pe[0].width,pe[0].height);for(let J=0,et=pe.length;J<et;J++)It=pe[J],A.format!==bn?Pt!==null?oe?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,It.width,It.height,Pt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,J,jt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,It.width,It.height,Pt,Yt,It.data):e.texImage2D(i.TEXTURE_2D,J,jt,It.width,It.height,0,Pt,Yt,It.data)}else if(A.isDataArrayTexture)if(oe){if(Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,jt,ot.width,ot.height,ot.depth),z)if(A.layerUpdates.size>0){let J=Kf(ot.width,ot.height,A.format,A.type);for(let et of A.layerUpdates){let St=ot.data.subarray(et*J/ot.data.BYTES_PER_ELEMENT,(et+1)*J/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,Pt,Yt,St)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Pt,Yt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,ot.width,ot.height,ot.depth,0,Pt,Yt,ot.data);else if(A.isData3DTexture)oe?(Ue&&e.texStorage3D(i.TEXTURE_3D,mt,jt,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Pt,Yt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,jt,ot.width,ot.height,ot.depth,0,Pt,Yt,ot.data);else if(A.isFramebufferTexture){if(Ue)if(oe)e.texStorage2D(i.TEXTURE_2D,mt,jt,ot.width,ot.height);else{let J=ot.width,et=ot.height;for(let St=0;St<mt;St++)e.texImage2D(i.TEXTURE_2D,St,jt,J,et,0,Pt,Yt,null),J>>=1,et>>=1}}else if(pe.length>0){if(oe&&Ue){let J=Dt(pe[0]);e.texStorage2D(i.TEXTURE_2D,mt,jt,J.width,J.height)}for(let J=0,et=pe.length;J<et;J++)It=pe[J],oe?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Pt,Yt,It):e.texImage2D(i.TEXTURE_2D,J,jt,Pt,Yt,It);A.generateMipmaps=!1}else if(oe){if(Ue){let J=Dt(ot);e.texStorage2D(i.TEXTURE_2D,mt,jt,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Yt,ot)}else e.texImage2D(i.TEXTURE_2D,0,jt,Pt,Yt,ot);v(A)&&p(tt),Ht.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function nt(I,A,W){if(A.image.length!==6)return;let tt=Kt(I,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let Q=n.get(it);if(it.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let Ht=ge.getPrimaries(ge.workingColorSpace),xt=A.colorSpace===ci?null:ge.getPrimaries(A.colorSpace),Rt=A.colorSpace===ci||Ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let et=0;et<6;et++)!me&&!ot?Pt[et]=g(A.image[et],!0,s.maxCubemapSize):Pt[et]=ot?A.image[et].image:A.image[et],Pt[et]=ae(A,Pt[et]);let Yt=Pt[0],jt=r.convert(A.format,A.colorSpace),It=r.convert(A.type),pe=M(A.internalFormat,jt,It,A.colorSpace),oe=A.isVideoTexture!==!0,Ue=Q.__version===void 0||tt===!0,z=it.dataReady,mt=w(A,Yt);zt(i.TEXTURE_CUBE_MAP,A);let J;if(me){oe&&Ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,pe,Yt.width,Yt.height);for(let et=0;et<6;et++){J=Pt[et].mipmaps;for(let St=0;St<J.length;St++){let vt=J[St];A.format!==bn?jt!==null?oe?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,vt.width,vt.height,jt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,pe,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,vt.width,vt.height,jt,It,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,pe,vt.width,vt.height,0,jt,It,vt.data)}}}else{if(J=A.mipmaps,oe&&Ue){J.length>0&&mt++;let et=Dt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,pe,et.width,et.height)}for(let et=0;et<6;et++)if(ot){oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Pt[et].width,Pt[et].height,jt,It,Pt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,pe,Pt[et].width,Pt[et].height,0,jt,It,Pt[et].data);for(let St=0;St<J.length;St++){let ne=J[St].image[et].image;oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,ne.width,ne.height,jt,It,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,pe,ne.width,ne.height,0,jt,It,ne.data)}}else{oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,jt,It,Pt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,pe,jt,It,Pt[et]);for(let St=0;St<J.length;St++){let vt=J[St];oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,jt,It,vt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,pe,jt,It,vt.image[et])}}}v(A)&&p(i.TEXTURE_CUBE_MAP),Q.__version=it.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ct(I,A,W,tt,it,Q){let Ht=r.convert(W.format,W.colorSpace),xt=r.convert(W.type),Rt=M(W.internalFormat,Ht,xt,W.colorSpace),me=n.get(A),ot=n.get(W);if(ot.__renderTarget=A,!me.__hasExternalTextures){let Pt=Math.max(1,A.width>>Q),Yt=Math.max(1,A.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Rt,Pt,Yt,A.depth,0,Ht,xt,null):e.texImage2D(it,Q,Rt,Pt,Yt,0,Ht,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),le(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,ot.__webglTexture,0,ce(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(I,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let tt=A.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,Q=y(A.stencilBuffer,it),Ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=ce(A);le(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Q,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,I)}else{let tt=A.textures;for(let it=0;it<tt.length;it++){let Q=tt[it],Ht=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),Rt=M(Q.internalFormat,Ht,xt,Q.colorSpace),me=ce(A);W&&le(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Rt,A.width,A.height):le(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let it=tt.__webglTexture,Q=ce(A);if(A.depthTexture.format===Ks)le(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===rr)le(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function dt(I){let A=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=tt}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Vt(A.__webglFramebuffer,I)}else if(W){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),ft(A.__webglDepthbuffer[tt],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ft(A.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(I,A,W){let tt=n.get(I);A!==void 0&&Ct(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&dt(I)}function bt(I){let A=I.texture,W=n.get(I),tt=n.get(A);I.addEventListener("dispose",C);let it=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ht=it.length>1;if(Ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[xt]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)W.__webglFramebuffer[xt][Rt]=i.createFramebuffer()}else W.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)W.__webglFramebuffer[xt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let xt=0,Rt=it.length;xt<Rt;xt++){let me=n.get(it[xt]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&le(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){let Rt=it[xt];W.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[xt]);let me=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),Pt=M(Rt.internalFormat,me,ot,Rt.colorSpace,I.isXRRenderTarget===!0),Yt=ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,W.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)Ct(W.__webglFramebuffer[xt][Rt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Rt);else Ct(W.__webglFramebuffer[xt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);v(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let xt=0,Rt=it.length;xt<Rt;xt++){let me=it[xt],ot=n.get(me);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),zt(i.TEXTURE_2D,me),Ct(W.__webglFramebuffer,I,me,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),v(me)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,tt.__webglTexture),zt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)Ct(W.__webglFramebuffer[Rt],I,A,i.COLOR_ATTACHMENT0,xt,Rt);else Ct(W.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,xt,0);v(A)&&p(xt),e.unbindTexture()}I.depthBuffer&&dt(I)}function ct(I){let A=I.textures;for(let W=0,tt=A.length;W<tt;W++){let it=A[W];if(v(it)){let Q=_(I),Ht=n.get(it).__webglTexture;e.bindTexture(Q,Ht),p(Q),e.unbindTexture()}}}let Zt=[],k=[];function tn(I){if(I.samples>0){if(le(I)===!1){let A=I.textures,W=I.width,tt=I.height,it=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(I),xt=A.length>1;if(xt)for(let Rt=0;Rt<A.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Rt=0;Rt<A.length;Rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Rt]);let me=n.get(A[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,it,i.NEAREST),l===!0&&(Zt.length=0,k.length=0,Zt.push(i.COLOR_ATTACHMENT0+Rt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Zt.push(Q),k.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Rt=0;Rt<A.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Rt]);let me=n.get(A[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function le(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qt(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ae(I,A){let W=I.colorSpace,tt=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Qi&&W!==ci&&(ge.getTransfer(W)===Re?(tt!==bn||it!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=F,this.rebindTextures=Mt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=le}function _1(i,t){function e(n,s=ci){let r,a=ge.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bd)return i.BYTE;if(n===Sd)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===qh)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Td)return i.ALPHA;if(n===Ad)return i.RGB;if(n===bn)return i.RGBA;if(n===Ed)return i.LUMINANCE;if(n===Cd)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===$h)return i.RED;if(n===Zh)return i.RED_INTEGER;if(n===Rd)return i.RG;if(n===Jh)return i.RG_INTEGER;if(n===Kh)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===ho)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===zc||n===Fc||n===kc||n===Bc||n===Oc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pd||n===Kc||n===jc||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dh=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ln=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},M1={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,n),p=this._getHandJoint(c,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S1=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:b1,fragmentShader:S1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,g=new ph,v=e.getContextAttributes(),p=null,_=null,M=[],y=[],w=new rt,T=null,C=new on;C.viewport=new Me;let P=new on;P.viewport=new Me;let b=[C,P],S=new dh,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Vr,M[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Vr,M[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=M[Z];return nt===void 0&&(nt=new Vr,M[Z]=nt),nt.getHandSpace()};function D(Z){let nt=y.indexOf(Z.inputSource);if(nt===-1)return;let Ct=M[nt];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,c||a),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<M.length;Z++){let nt=y[Z];nt!==null&&(y[Z]=null,M[Z].disconnect(nt))}E=null,U=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qe(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let nt=null,Ct=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?rr:Ks,Ct=v.stencil?sr:Ii);let Vt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new qe(d.textureWidth,d.textureHeight,{format:bn,type:Pi,depthTexture:new cr(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Z){for(let nt=0;nt<Z.removed.length;nt++){let Ct=Z.removed[nt],ft=y.indexOf(Ct);ft>=0&&(y[ft]=null,M[ft].disconnect(Ct))}for(let nt=0;nt<Z.added.length;nt++){let Ct=Z.added[nt],ft=y.indexOf(Ct);if(ft===-1){for(let dt=0;dt<M.length;dt++)if(dt>=y.length){y.push(Ct),ft=dt;break}else if(y[dt]===null){y[dt]=Ct,ft=dt;break}if(ft===-1)break}let Vt=M[ft];Vt&&Vt.connect(Ct)}}let V=new L,K=new L;function F(Z,nt,Ct){V.setFromMatrixPosition(nt.matrixWorld),K.setFromMatrixPosition(Ct.matrixWorld);let ft=V.distanceTo(K),Vt=nt.projectionMatrix.elements,dt=Ct.projectionMatrix.elements,Mt=Vt[14]/(Vt[10]-1),bt=Vt[14]/(Vt[10]+1),ct=(Vt[9]+1)/Vt[5],Zt=(Vt[9]-1)/Vt[5],k=(Vt[8]-1)/Vt[0],tn=(dt[8]+1)/dt[0],ce=Mt*k,le=Mt*tn,qt=ft/(-k+tn),ae=qt*-k;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ae),Z.translateZ(qt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Vt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Dt=Mt+qt,I=bt+qt,A=ce-ae,W=le+(ft-ae),tt=ct*bt/I*Dt,it=Zt*bt/I*Dt;Z.projectionMatrix.makePerspective(A,W,tt,it,Dt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,Ct=Z.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),S.near=P.near=C.near=nt,S.far=P.far=C.far=Ct,(E!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,U=S.far),C.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,S.layers.mask=C.layers.mask|P.layers.mask;let ft=Z.parent,Vt=S.cameras;j(S,ft);for(let dt=0;dt<Vt.length;dt++)j(Vt[dt],ft);Vt.length===2?F(S,C,P):S.projectionMatrix.copy(C.projectionMatrix),at(Z,S,ft)};function at(Z,nt,Ct){Ct===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=go*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let gt=null;function zt(Z,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ft=!1;Ct.length!==S.cameras.length&&(S.cameras.length=0,ft=!0);for(let dt=0;dt<Ct.length;dt++){let Mt=Ct[dt],bt=null;if(f!==null)bt=f.getViewport(Mt);else{let Zt=u.getViewSubImage(d,Mt);bt=Zt.viewport,dt===0&&(t.setRenderTargetTextures(_,Zt.colorTexture,d.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(_))}let ct=b[dt];ct===void 0&&(ct=new on,ct.layers.enable(dt),ct.viewport=new Me,b[dt]=ct),ct.matrix.fromArray(Mt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Mt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(bt.x,bt.y,bt.width,bt.height),dt===0&&(S.matrix.copy(ct.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ft===!0&&S.cameras.push(ct)}let Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){let dt=u.getDepthInformation(Ct[0]);dt&&dt.isValid&&dt.texture&&g.init(t,dt,s.renderState)}}for(let Ct=0;Ct<M.length;Ct++){let ft=y[Ct],Vt=M[Ct];ft!==null&&Vt!==void 0&&Vt.update(ft,nt,c||a)}gt&&gt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Kt=new zd;Kt.setAnimationLoop(zt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},ps=new Sn,w1=new Ot;function T1(i,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Nd(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),u(v,p)):p.isMeshPhongMaterial?(r(v,p),h(v,p)):p.isMeshStandardMaterial?(r(v,p),d(v,p),p.isMeshPhysicalMaterial&&f(v,p,y)):p.isMeshMatcapMaterial?(r(v,p),m(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),g(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,_,M):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===fn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===fn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,y=_.envMapRotation;M&&(v.envMap.value=M,ps.copy(y),ps.x*=-1,ps.y*=-1,ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),v.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(ps)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,_,M){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*_,v.scale.value=M*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function d(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function f(v,p,_){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function g(v,p){let _=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",v));let w=M.program;n.updateUBOMapping(_,w);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let M=u();_.__bindingPointIndex=M;let y=i.createBuffer(),w=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=y.length;T<C;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,S=P.length;b<S;b++){let E=P[b];if(f(E,T,b,w)===!0){let U=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],N=0;for(let H=0;H<D.length;H++){let V=D[H],K=g(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,U+N,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,y,w){let T=_.value,C=M+"_"+y;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let P=w[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return w[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(_){let M=_.uniforms,y=0,w=16;for(let C=0,P=M.length;C<P;C++){let b=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,E=b.length;S<E;S++){let U=b[S],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,H=D.length;N<H;N++){let V=D[N],K=g(V),F=y%w,j=F%K.boundary,at=F+j;y+=j,at!==0&&w-at<K.storage&&(y+=w-at),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=K.storage}}}let T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){let M=_.target;M.removeEventListener("dispose",v);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var wo=class{constructor(t={}){let{canvas:e=I0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=fi,this.toneMappingExposure=1;let y=this,w=!1,T=0,C=0,P=null,b=-1,S=null,E=new Me,U=new Me,D=null,N=new wt(0),H=0,V=e.width,K=e.height,F=1,j=null,at=null,gt=new Me(0,0,V,K),zt=new Me(0,0,V,K),Kt=!1,Z=new Zr,nt=!1,Ct=!1,ft=new Ot,Vt=new Ot,dt=new L,Mt=new Me,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Zt(){return P===null?F:1}let k=n;function tn(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){let B="webgl2";if(k=tn(B,R),k===null)throw tn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ce,le,qt,ae,Dt,I,A,W,tt,it,Q,Ht,xt,Rt,me,ot,Pt,Yt,jt,It,pe,oe,Ue,z;function mt(){ce=new Hx(k),ce.init(),oe=new _1(k,ce),le=new zx(k,ce,t,oe),qt=new x1(k,ce),le.reverseDepthBuffer&&d&&qt.buffers.depth.setReversed(!0),ae=new qx(k),Dt=new s1,I=new y1(k,ce,qt,Dt,le,oe,ae),A=new kx(y),W=new Vx(y),tt=new j0(k),Ue=new Ux(k,tt),it=new Gx(k,tt,ae,Ue),Q=new Yx(k,it,tt,ae),jt=new Xx(k,le,I),ot=new Fx(Dt),Ht=new i1(y,A,W,ce,le,Ue,ot),xt=new T1(y,Dt),Rt=new a1,me=new f1(ce),Yt=new Dx(y,A,W,qt,Q,f,l),Pt=new m1(y,Q,le),z=new A1(k,ae,le,qt),It=new Nx(k,ce,ae),pe=new Wx(k,ce,ae),ae.programs=Ht.programs,y.capabilities=le,y.extensions=ce,y.properties=Dt,y.renderLists=Rt,y.shadowMap=Pt,y.state=qt,y.info=ae}mt();let J=new mh(y,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(V,K,!1))},this.getSize=function(R){return R.set(V,K)},this.setSize=function(R,B,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,K=B,e.width=Math.floor(R*F),e.height=Math.floor(B*F),X===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(V*F,K*F).floor()},this.setDrawingBufferSize=function(R,B,X){V=R,K=B,F=X,e.width=Math.floor(R*X),e.height=Math.floor(B*X),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,B,X,Y){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,B,X,Y),qt.viewport(E.copy(gt).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(zt)},this.setScissor=function(R,B,X,Y){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,B,X,Y),qt.scissor(U.copy(zt).multiplyScalar(F).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){qt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,B=!0,X=!0){let Y=0;if(R){let O=!1;if(P!==null){let lt=P.texture.format;O=lt===Kh||lt===Jh||lt===Zh}if(O){let lt=P.texture.type,yt=lt===Pi||lt===Ii||lt===Xr||lt===sr||lt===Xh||lt===Yh,Ft=Yt.getClearColor(),kt=Yt.getClearAlpha(),Qt=Ft.r,ie=Ft.g,Bt=Ft.b;yt?(m[0]=Qt,m[1]=ie,m[2]=Bt,m[3]=kt,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=Qt,g[1]=ie,g[2]=Bt,g[3]=kt,k.clearBufferiv(k.COLOR,0,g))}else Y|=k.COLOR_BUFFER_BIT}B&&(Y|=k.DEPTH_BUFFER_BIT),X&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Rt.dispose(),me.dispose(),Dt.dispose(),A.dispose(),W.dispose(),Q.dispose(),Ue.dispose(),z.dispose(),Ht.dispose(),J.dispose(),J.removeEventListener("sessionstart",Wu),J.removeEventListener("sessionend",qu),ls.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=ae.autoReset,B=Pt.enabled,X=Pt.autoUpdate,Y=Pt.needsUpdate,O=Pt.type;mt(),ae.autoReset=R,Pt.enabled=B,Pt.autoUpdate=X,Pt.needsUpdate=Y,Pt.type=O}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let B=R.target;B.removeEventListener("dispose",ne),We(B)}function We(R){cn(R),Dt.remove(R)}function cn(R){let B=Dt.get(R).programs;B!==void 0&&(B.forEach(function(X){Ht.releaseProgram(X)}),R.isShaderMaterial&&Ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,X,Y,O,lt){B===null&&(B=bt);let yt=O.isMesh&&O.matrixWorld.determinant()<0,Ft=Wp(R,B,X,Y,O);qt.setMaterial(Y,yt);let kt=X.index,Qt=1;if(Y.wireframe===!0){if(kt=it.getWireframeAttribute(X),kt===void 0)return;Qt=2}let ie=X.drawRange,Bt=X.attributes.position,ye=ie.start*Qt,Ne=(ie.start+ie.count)*Qt;lt!==null&&(ye=Math.max(ye,lt.start*Qt),Ne=Math.min(Ne,(lt.start+lt.count)*Qt)),kt!==null?(ye=Math.max(ye,0),Ne=Math.min(Ne,kt.count)):Bt!=null&&(ye=Math.max(ye,0),Ne=Math.min(Ne,Bt.count));let ke=Ne-ye;if(ke<0||ke===1/0)return;Ue.setup(O,Y,Ft,X,kt);let _n,Se=It;if(kt!==null&&(_n=tt.get(kt),Se=pe,Se.setIndex(_n)),O.isMesh)Y.wireframe===!0?(qt.setLineWidth(Y.wireframeLinewidth*Zt()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(O.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),qt.setLineWidth(Gt*Zt()),O.isLineSegments?Se.setMode(k.LINES):O.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else O.isPoints?Se.setMode(k.POINTS):O.isSprite&&Se.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Se.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Se.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Gt=O._multiDrawStarts,yi=O._multiDrawCounts,we=O._multiDrawCount,jn=kt?tt.get(kt).bytesPerElement:1,Ds=Dt.get(Y).currentProgram.getUniforms();for(let In=0;In<we;In++)Ds.setValue(k,"_gl_DrawID",In),Se.render(Gt[In]/jn,yi[In])}else if(O.isInstancedMesh)Se.renderInstances(ye,ke,O.count);else if(X.isInstancedBufferGeometry){let Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,yi=Math.min(X.instanceCount,Gt);Se.renderInstances(ye,ke,yi)}else Se.render(ye,ke)};function Te(R,B,X){R.transparent===!0&&R.side===Ae&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Ia(R,B,X),R.side=Yi,R.needsUpdate=!0,Ia(R,B,X),R.side=Ae):Ia(R,B,X)}this.compile=function(R,B,X=null){X===null&&(X=R),p=me.get(X),p.init(B),M.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==X&&R.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let Y=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){let Ft=lt[yt];Te(Ft,X,O),Y.add(Ft)}else Te(lt,X,O),Y.add(lt)}),M.pop(),p=null,Y},this.compileAsync=function(R,B,X=null){let Y=this.compile(R,B,X);return new Promise(O=>{function lt(){if(Y.forEach(function(yt){Dt.get(yt).currentProgram.isReady()&&Y.delete(yt)}),Y.size===0){O(R);return}setTimeout(lt,10)}ce.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Kn=null;function vi(R){Kn&&Kn(R)}function Wu(){ls.stop()}function qu(){ls.start()}let ls=new zd;ls.setAnimationLoop(vi),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(R){Kn=R,J.setAnimationLoop(R),R===null?ls.stop():ls.start()},J.addEventListener("sessionstart",Wu),J.addEventListener("sessionend",qu),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,B,P),p=me.get(R,M.length),p.init(B),M.push(p),Vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Vt),Ct=this.localClippingEnabled,nt=ot.init(this.clippingPlanes,Ct),v=Rt.get(R,_.length),v.init(),_.push(v),J.enabled===!0&&J.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&Dl(lt,B,-1/0,y.sortObjects)}Dl(R,B,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(j,at),ct=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ct&&Yt.addToRenderList(v,R),this.info.render.frame++,nt===!0&&ot.beginShadows();let X=p.state.shadowsArray;Pt.render(X,R,B),nt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=v.opaque,O=v.transmissive;if(p.setupLights(),B.isArrayCamera){let lt=B.cameras;if(O.length>0)for(let yt=0,Ft=lt.length;yt<Ft;yt++){let kt=lt[yt];Yu(Y,O,R,kt)}ct&&Yt.render(R);for(let yt=0,Ft=lt.length;yt<Ft;yt++){let kt=lt[yt];Xu(v,R,kt,kt.viewport)}}else O.length>0&&Yu(Y,O,R,B),ct&&Yt.render(R),Xu(v,R,B);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(y,R,B),Ue.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],nt===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?v=_[_.length-1]:v=null};function Dl(R,B,X,Y){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){Y&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Vt);let yt=Q.update(R),Ft=R.material;Ft.visible&&v.push(R,yt,Ft,X,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let yt=Q.update(R),Ft=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Mt.copy(yt.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(Vt)),Array.isArray(Ft)){let kt=yt.groups;for(let Qt=0,ie=kt.length;Qt<ie;Qt++){let Bt=kt[Qt],ye=Ft[Bt.materialIndex];ye&&ye.visible&&v.push(R,yt,ye,X,Mt.z,Bt)}}else Ft.visible&&v.push(R,yt,Ft,X,Mt.z,null)}}let lt=R.children;for(let yt=0,Ft=lt.length;yt<Ft;yt++)Dl(lt[yt],B,X,Y)}function Xu(R,B,X,Y){let O=R.opaque,lt=R.transmissive,yt=R.transparent;p.setupLightsView(X),nt===!0&&ot.setGlobalState(y.clippingPlanes,X),Y&&qt.viewport(E.copy(Y)),O.length>0&&Pa(O,B,X),lt.length>0&&Pa(lt,B,X),yt.length>0&&Pa(yt,B,X),qt.buffers.depth.setTest(!0),qt.buffers.depth.setMask(!0),qt.buffers.color.setMask(!0),qt.setPolygonOffset(!1)}function Yu(R,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new qe(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?xn:Pi,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let lt=p.state.transmissionRenderTarget[Y.id],yt=Y.viewport||E;lt.setSize(yt.z,yt.w);let Ft=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(N),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),ct&&Yt.render(X);let kt=y.toneMapping;y.toneMapping=fi;let Qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),nt===!0&&ot.setGlobalState(y.clippingPlanes,Y),Pa(R,X,Y),I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Bt=0,ye=B.length;Bt<ye;Bt++){let Ne=B[Bt],ke=Ne.object,_n=Ne.geometry,Se=Ne.material,Gt=Ne.group;if(Se.side===Ae&&ke.layers.test(Y.layers)){let yi=Se.side;Se.side=fn,Se.needsUpdate=!0,$u(ke,X,Y,_n,Se,Gt),Se.side=yi,Se.needsUpdate=!0,ie=!0}}ie===!0&&(I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt))}y.setRenderTarget(Ft),y.setClearColor(N,H),Qt!==void 0&&(Y.viewport=Qt),y.toneMapping=kt}function Pa(R,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let O=0,lt=R.length;O<lt;O++){let yt=R[O],Ft=yt.object,kt=yt.geometry,Qt=Y===null?yt.material:Y,ie=yt.group;Ft.layers.test(X.layers)&&$u(Ft,B,X,kt,Qt,ie)}}function $u(R,B,X,Y,O,lt){R.onBeforeRender(y,B,X,Y,O,lt),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(y,B,X,Y,R,lt),O.transparent===!0&&O.side===Ae&&O.forceSinglePass===!1?(O.side=fn,O.needsUpdate=!0,y.renderBufferDirect(X,B,Y,O,R,lt),O.side=Yi,O.needsUpdate=!0,y.renderBufferDirect(X,B,Y,O,R,lt),O.side=Ae):y.renderBufferDirect(X,B,Y,O,R,lt),R.onAfterRender(y,B,X,Y,O,lt)}function Ia(R,B,X){B.isScene!==!0&&(B=bt);let Y=Dt.get(R),O=p.state.lights,lt=p.state.shadowsArray,yt=O.state.version,Ft=Ht.getParameters(R,O.state,lt,B,X),kt=Ht.getProgramCacheKey(Ft),Qt=Y.programs;Y.environment=R.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(R.isMeshStandardMaterial?W:A).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",ne),Qt=new Map,Y.programs=Qt);let ie=Qt.get(kt);if(ie!==void 0){if(Y.currentProgram===ie&&Y.lightsStateVersion===yt)return Ju(R,Ft),ie}else Ft.uniforms=Ht.getUniforms(R),R.onBeforeCompile(Ft,y),ie=Ht.acquireProgram(Ft,kt),Qt.set(kt,ie),Y.uniforms=Ft.uniforms;let Bt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),Ju(R,Ft),Y.needsLights=Xp(R),Y.lightsStateVersion=yt,Y.needsLights&&(Bt.ambientLightColor.value=O.state.ambient,Bt.lightProbe.value=O.state.probe,Bt.directionalLights.value=O.state.directional,Bt.directionalLightShadows.value=O.state.directionalShadow,Bt.spotLights.value=O.state.spot,Bt.spotLightShadows.value=O.state.spotShadow,Bt.rectAreaLights.value=O.state.rectArea,Bt.ltc_1.value=O.state.rectAreaLTC1,Bt.ltc_2.value=O.state.rectAreaLTC2,Bt.pointLights.value=O.state.point,Bt.pointLightShadows.value=O.state.pointShadow,Bt.hemisphereLights.value=O.state.hemi,Bt.directionalShadowMap.value=O.state.directionalShadowMap,Bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Bt.spotShadowMap.value=O.state.spotShadowMap,Bt.spotLightMatrix.value=O.state.spotLightMatrix,Bt.spotLightMap.value=O.state.spotLightMap,Bt.pointShadowMap.value=O.state.pointShadowMap,Bt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=ie,Y.uniformsList=null,ie}function Zu(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Qs.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Ju(R,B){let X=Dt.get(R);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Wp(R,B,X,Y,O){B.isScene!==!0&&(B=bt),I.resetTextureUnits();let lt=B.fog,yt=Y.isMeshStandardMaterial?B.environment:null,Ft=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qi,kt=(Y.isMeshStandardMaterial?W:A).get(Y.envMap||yt),Qt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!X.morphAttributes.position,ye=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,ke=fi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ke=y.toneMapping);let _n=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=_n!==void 0?_n.length:0,Gt=Dt.get(Y),yi=p.state.lights;if(nt===!0&&(Ct===!0||R!==S)){let Gn=R===S&&Y.id===b;ot.setState(Y,R,Gn)}let we=!1;Y.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==yi.state.version||Gt.outputColorSpace!==Ft||O.isBatchedMesh&&Gt.batching===!1||!O.isBatchedMesh&&Gt.batching===!0||O.isBatchedMesh&&Gt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Gt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Gt.instancing===!1||!O.isInstancedMesh&&Gt.instancing===!0||O.isSkinnedMesh&&Gt.skinning===!1||!O.isSkinnedMesh&&Gt.skinning===!0||O.isInstancedMesh&&Gt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Gt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Gt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Gt.instancingMorph===!1&&O.morphTexture!==null||Gt.envMap!==kt||Y.fog===!0&&Gt.fog!==lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ot.numPlanes||Gt.numIntersection!==ot.numIntersection)||Gt.vertexAlphas!==Qt||Gt.vertexTangents!==ie||Gt.morphTargets!==Bt||Gt.morphNormals!==ye||Gt.morphColors!==Ne||Gt.toneMapping!==ke||Gt.morphTargetsCount!==Se)&&(we=!0):(we=!0,Gt.__version=Y.version);let jn=Gt.currentProgram;we===!0&&(jn=Ia(Y,B,O));let Ds=!1,In=!1,Cr=!1,Be=jn.getUniforms(),oi=Gt.uniforms;if(qt.useProgram(jn.program)&&(Ds=!0,In=!0,Cr=!0),Y.id!==b&&(b=Y.id,In=!0),Ds||S!==R){qt.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),D0(ft),U0(ft),Be.setValue(k,"projectionMatrix",ft)):Be.setValue(k,"projectionMatrix",R.projectionMatrix),Be.setValue(k,"viewMatrix",R.matrixWorldInverse);let Bi=Be.map.cameraPosition;Bi!==void 0&&Bi.setValue(k,dt.setFromMatrixPosition(R.matrixWorld)),le.logarithmicDepthBuffer&&Be.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Be.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,In=!0,Cr=!0)}if(O.isSkinnedMesh){Be.setOptional(k,O,"bindMatrix"),Be.setOptional(k,O,"bindMatrixInverse");let Gn=O.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Be.setValue(k,"boneTexture",Gn.boneTexture,I))}O.isBatchedMesh&&(Be.setOptional(k,O,"batchingTexture"),Be.setValue(k,"batchingTexture",O._matricesTexture,I),Be.setOptional(k,O,"batchingIdTexture"),Be.setValue(k,"batchingIdTexture",O._indirectTexture,I),Be.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&Be.setValue(k,"batchingColorTexture",O._colorsTexture,I));let Rr=X.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&jt.update(O,X,jn),(In||Gt.receiveShadow!==O.receiveShadow)&&(Gt.receiveShadow=O.receiveShadow,Be.setValue(k,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(oi.envMap.value=kt,oi.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(oi.envMapIntensity.value=B.environmentIntensity),In&&(Be.setValue(k,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&qp(oi,Cr),lt&&Y.fog===!0&&xt.refreshFogUniforms(oi,lt),xt.refreshMaterialUniforms(oi,Y,F,K,p.state.transmissionRenderTarget[R.id]),Qs.upload(k,Zu(Gt),oi,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qs.upload(k,Zu(Gt),oi,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Be.setValue(k,"center",O.center),Be.setValue(k,"modelViewMatrix",O.modelViewMatrix),Be.setValue(k,"normalMatrix",O.normalMatrix),Be.setValue(k,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Gn=Y.uniformsGroups;for(let Bi=0,Oi=Gn.length;Bi<Oi;Bi++){let Ku=Gn[Bi];z.update(Ku,jn),z.bind(Ku,jn)}}return jn}function qp(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Xp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,B,X){Dt.get(R.texture).__webglTexture=B,Dt.get(R.depthTexture).__webglTexture=X;let Y=Dt.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){let X=Dt.get(R);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,X=0){P=R,T=B,C=X;let Y=!0,O=null,lt=!1,yt=!1;if(R){let kt=Dt.get(R);if(kt.__useDefaultFramebuffer!==void 0)qt.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(kt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(kt.__hasExternalTextures)I.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Bt=R.depthTexture;if(kt.__boundDepthTexture!==Bt){if(Bt!==null&&Dt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(yt=!0);let ie=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[B])?O=ie[B][X]:O=ie[B],lt=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?O=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?O=ie[X]:O=ie,E.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else E.copy(gt).multiplyScalar(F).floor(),U.copy(zt).multiplyScalar(F).floor(),D=Kt;if(qt.bindFramebuffer(k.FRAMEBUFFER,O)&&Y&&qt.drawBuffers(R,O),qt.viewport(E),qt.scissor(U),qt.setScissorTest(D),lt){let kt=Dt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,kt.__webglTexture,X)}else if(yt){let kt=Dt.get(R.texture),Qt=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.__webglTexture,X||0,Qt)}b=-1},this.readRenderTargetPixels=function(R,B,X,Y,O,lt,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Ft=Ft[yt]),Ft){qt.bindFramebuffer(k.FRAMEBUFFER,Ft);try{let kt=R.texture,Qt=kt.format,ie=kt.type;if(!le.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Y&&X>=0&&X<=R.height-O&&k.readPixels(B,X,Y,O,oe.convert(Qt),oe.convert(ie),lt)}finally{let kt=P!==null?Dt.get(P).__webglFramebuffer:null;qt.bindFramebuffer(k.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,B,X,Y,O,lt,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Ft=Ft[yt]),Ft){let kt=R.texture,Qt=kt.format,ie=kt.type;if(!le.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-Y&&X>=0&&X<=R.height-O){qt.bindFramebuffer(k.FRAMEBUFFER,Ft);let Bt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Bt),k.bufferData(k.PIXEL_PACK_BUFFER,lt.byteLength,k.STREAM_READ),k.readPixels(B,X,Y,O,oe.convert(Qt),oe.convert(ie),0);let ye=P!==null?Dt.get(P).__webglFramebuffer:null;qt.bindFramebuffer(k.FRAMEBUFFER,ye);let Ne=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await L0(k,Ne,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Bt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,lt),k.deleteBuffer(Bt),k.deleteSync(Ne),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,X=0){R.isTexture!==!0&&(Br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);let Y=Math.pow(2,-X),O=Math.floor(R.image.width*Y),lt=Math.floor(R.image.height*Y),yt=B!==null?B.x:0,Ft=B!==null?B.y:0;I.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,yt,Ft,O,lt),qt.unbindTexture()},this.copyTextureToTexture=function(R,B,X=null,Y=null,O=0){R.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],B=arguments[2],O=arguments[3]||0,X=null);let lt,yt,Ft,kt,Qt,ie,Bt,ye,Ne,ke=R.isCompressedTexture?R.mipmaps[O]:R.image;X!==null?(lt=X.max.x-X.min.x,yt=X.max.y-X.min.y,Ft=X.isBox3?X.max.z-X.min.z:1,kt=X.min.x,Qt=X.min.y,ie=X.isBox3?X.min.z:0):(lt=ke.width,yt=ke.height,Ft=ke.depth||1,kt=0,Qt=0,ie=0),Y!==null?(Bt=Y.x,ye=Y.y,Ne=Y.z):(Bt=0,ye=0,Ne=0);let _n=oe.convert(B.format),Se=oe.convert(B.type),Gt;B.isData3DTexture?(I.setTexture3D(B,0),Gt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Gt=k.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Gt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let yi=k.getParameter(k.UNPACK_ROW_LENGTH),we=k.getParameter(k.UNPACK_IMAGE_HEIGHT),jn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ds=k.getParameter(k.UNPACK_SKIP_ROWS),In=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ke.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ke.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Qt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ie);let Cr=R.isDataArrayTexture||R.isData3DTexture,Be=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let oi=Dt.get(R),Rr=Dt.get(B),Gn=Dt.get(oi.__renderTarget),Bi=Dt.get(Rr.__renderTarget);qt.bindFramebuffer(k.READ_FRAMEBUFFER,Gn.__webglFramebuffer),qt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Oi=0;Oi<Ft;Oi++)Cr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,O,ie+Oi),R.isDepthTexture?(Be&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(B).__webglTexture,O,Ne+Oi),k.blitFramebuffer(kt,Qt,lt,yt,Bt,ye,lt,yt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Be?k.copyTexSubImage3D(Gt,O,Bt,ye,Ne+Oi,kt,Qt,lt,yt):k.copyTexSubImage2D(Gt,O,Bt,ye,Ne+Oi,kt,Qt,lt,yt);qt.bindFramebuffer(k.READ_FRAMEBUFFER,null),qt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Be?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Gt,O,Bt,ye,Ne,lt,yt,Ft,_n,Se,ke.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,O,Bt,ye,Ne,lt,yt,Ft,_n,ke.data):k.texSubImage3D(Gt,O,Bt,ye,Ne,lt,yt,Ft,_n,Se,ke):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,Bt,ye,lt,yt,_n,Se,ke.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,Bt,ye,ke.width,ke.height,_n,ke.data):k.texSubImage2D(k.TEXTURE_2D,O,Bt,ye,lt,yt,_n,Se,ke);k.pixelStorei(k.UNPACK_ROW_LENGTH,yi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we),k.pixelStorei(k.UNPACK_SKIP_PIXELS,jn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ds),k.pixelStorei(k.UNPACK_SKIP_IMAGES,In),O===0&&B.generateMipmaps&&k.generateMipmap(Gt),qt.unbindTexture()},this.copyTextureToTexture3D=function(R,B,X=null,Y=null,O=0){return R.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],B=arguments[3],O=arguments[4]||0),Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,X,Y,O)},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),qt.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,qt.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}},To=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jf=new L,Qf=new Me,td=new Me,E1=new L,ed=new Ot,Qa=new L,hc=new Nn,nd=new Ot,uc=new ar,Ao=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ef,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(s),t.ray.intersectsSphere(hc)!==!1&&(nd.copy(s).invert(),uc.copy(t.ray).applyMatrix4(nd),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ef?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Qf.fromBufferAttribute(s.attributes.skinIndex,t),td.fromBufferAttribute(s.attributes.skinWeight,t),jf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=td.getComponent(r);if(a!==0){let o=Qf.getComponent(r);ed.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(E1.copy(jf).applyMatrix4(ed),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Un,h=Un,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},id=new Ot,C1=new Ot,Eo=class i{constructor(t=[],e=[]){this.uuid=pr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:C1;id.multiplyMatrices(o,e[r]),id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ji(e,t,t,bn,ni);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Jr),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},hr=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Ot,sd=new Ot,to=[],rd=new di,R1=new Ot,Nr=new he,zr=new Nn,zn=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),rd.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),zr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),sd.multiplyMatrices(n,$s),Nr.matrixWorld=sd,Nr.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let l=to[a];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,$h,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Kr=class extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new L,Ro=new L,ad=new Ot,Fr=new ar,eo=new Nn,fc=new L,od=new L,gh=class extends Ze{constructor(t=new fe,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Co.fromBufferAttribute(e,s-1),Ro.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Co.distanceTo(Ro);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;ad.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,v=m-1;g<v;g+=c){let p=h.getX(g),_=h.getX(g+1),M=no(this,t,Fr,l,p,_);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(m-1),v=h.getX(f),p=no(this,t,Fr,l,g,v);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,v=m-1;g<v;g+=c){let p=no(this,t,Fr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=no(this,t,Fr,l,m-1,f);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Co.fromBufferAttribute(a,s),Ro.fromBufferAttribute(a,r),e.distanceSqToSegment(Co,Ro,fc,od)>n)return;fc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fc);if(!(l<t.near||l>t.far))return{distance:l,point:od.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ld=new L,cd=new L,Po=class extends gh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xh=class extends Li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new Ot,vh=new ar,io=new Nn,so=new L,jr=class extends Ze{constructor(t=new fe,e=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;hd.copy(s).invert(),vh.copy(t.ray).applyMatrix4(hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,g=f;m<g;m++){let v=c.getX(m);so.fromBufferAttribute(u,v),ud(so,v,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,g=f;m<g;m++)so.fromBufferAttribute(u,m),ud(so,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ud(i,t,e,n,s,r,a){let o=vh.distanceSqToPoint(i);if(o<e){let l=new L;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _s=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new Ot;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(an(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yh=class extends Qr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ro=new L,dc=new Qh,pc=new Qh,mc=new Qh,_h=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),c=ro);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,g,v),pc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,g,v),mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,g,v)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function P1(i,t){let e=1-i;return e*e*t}function I1(i,t){return 2*(1-i)*i*t}function L1(i,t){return i*i*t}function Hr(i,t,e,n){return P1(i,t)+I1(i,e)+L1(i,n)}function D1(i,t){let e=1-i;return e*e*e*t}function U1(i,t){let e=1-i;return 3*e*e*i*t}function N1(i,t){return 3*(1-i)*i*i*t}function z1(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return D1(i,t)+U1(i,e)+N1(i,n)+z1(i,s)}var Io=class extends Yn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends Yn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y),Gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Yn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Yn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Yn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends Yn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y),Hr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(fd(o,l.x,c.x,h.x,u.x),fd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},dd=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:_h,CubicBezierCurve:Io,CubicBezierCurve3:Mh,EllipseCurve:Qr,LineCurve:Lo,LineCurve3:bh,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Sh,SplineCurve:Uo}),wh=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dd[s.type]().fromJSON(s))}return this}},Th=class extends wh{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Do(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Io(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ah=class i extends fe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new rt,f=new L,m=new L,g=new L,v=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-v,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:v=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-v,f.z=p*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(m)}for(let _=0;_<=e;_++){let M=n+_*h*s,y=Math.sin(M),w=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*w,a.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),o.push(d.x,d.y);let C=l[3*T+0]*y,P=l[3*T+1],b=l[3*T+0]*w;c.push(C,P,b)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,w=y,T=y+t.length,C=y+t.length+1,P=y+1;r.push(w,T,P),r.push(C,P,T)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ta=class i extends Ah{constructor(t=1,e=1,n=4,s=8){let r=new Th;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},ur=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$n=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],v=n/2,p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function _(){let y=new L,w=new L,T=0,C=(e-t)/n;for(let P=0;P<=r;P++){let b=[],S=P/r,E=S*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,N=D*l+o,H=Math.sin(N),V=Math.cos(N);w.x=E*H,w.y=-S*n+v,w.z=E*V,u.push(w.x,w.y,w.z),y.set(H,C,V).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-S),b.push(m++)}g.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let S=g[b][P],E=g[b+1][P],U=g[b+1][P+1],D=g[b][P+1];(t>0||b!==0)&&(h.push(S,E,D),T+=3),(e>0||b!==r-1)&&(h.push(E,U,D),T+=3)}c.addGroup(p,T,0),p+=T}function M(y){let w=m,T=new rt,C=new L,P=0,b=y===!0?t:e,S=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,v*S,0),d.push(0,S,0),f.push(.5,.5),m++;let E=m;for(let U=0;U<=s;U++){let N=U/s*l+o,H=Math.cos(N),V=Math.sin(N);C.x=b*V,C.y=v*S,C.z=b*H,u.push(C.x,C.y,C.z),d.push(0,S,0),T.x=H*.5+.5,T.y=V*.5*S+.5,f.push(T.x,T.y),m++}for(let U=0;U<s;U++){let D=w+U,N=E+U;y===!0?h.push(N,N+1,D):h.push(N+1,N,D),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},No=class i extends $n{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eh=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new L,y=new L,w=new L;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],y),f(e[T+2],w),l(M,y,w,_)}function l(_,M,y,w){let T=w+1,C=[];for(let P=0;P<=T;P++){C[P]=[];let b=_.clone().lerp(y,P/T),S=M.clone().lerp(y,P/T),E=T-P;for(let U=0;U<=E;U++)U===0&&P===T?C[P][U]=b:C[P][U]=b.clone().lerp(S,U/E)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){let S=Math.floor(b/2);b%2===0?(d(C[P][S+1]),d(C[P+1][S]),d(C[P][S])):(d(C[P][S+1]),d(C[P+1][S+1]),d(C[P+1][S]))}}function c(_){let M=new L;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=v(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(y,1-w)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],w=a[_+4],T=Math.max(M,y,w),C=Math.min(M,y,w);T>.9&&C<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let _=new L,M=new L,y=new L,w=new L,T=new rt,C=new rt,P=new rt;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),w.copy(_).add(M).add(y).divideScalar(3);let E=v(w);g(T,S+0,_,E),g(C,S+2,M,E),g(P,S+4,y,E)}}function g(_,M,y,w){w<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var zo=class i extends Eh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fo=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,m=new rt;for(let g=0;g<=s;g++){for(let v=0;v<=n;v++){let p=r+v/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let v=g*(n+1);for(let p=0;p<n;p++){let _=p+v,M=_,y=_+n+1,w=_+n+2,T=_+1;o.push(M,y,T),o.push(y,w,T)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ko=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],g=[],v=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),v.push(T+y,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let M=h[p][_+1],y=h[p][_],w=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(M,y,T),(p!==n-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bo=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,v=f/n*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(g),u.y=(t+e*Math.cos(v))*Math.sin(g),u.z=e*Math.sin(v),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,v=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;a.push(g,v,_),a.push(v,p,_)}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var De=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Id,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ao(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function F1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sf:r=t,o=2*e-n;break;case rf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sf:a=t,l=2*n-e;break;case rf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,v=g*m,p=-d*v+2*d*g-d*m,_=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*m+1,M=(-1-f)*v+(1.5+f)*g+.5*m,y=f*v-f*g;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[c+w]+M*a[l+w]+y*a[u+w];return r}},Rh=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ph=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&F1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=th;var Ms=class extends ii{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=po;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends ii{};Ih.prototype.ValueTypeName="color";var Lh=class extends ii{};Lh.prototype.ValueTypeName="number";var Dh=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_e.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oo=class extends ii{InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ii{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=po;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends ii{};Uh.prototype.ValueTypeName="vector";var pd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},k1=new Nh,ea=class{constructor(t){this.manager=t!==void 0?t:k1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var zh=class extends ea{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=pd.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=$r("img");function l(){h(),pd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Vo=class extends ea{constructor(t){super(t)}load(t,e,n,s){let r=new gn,a=new zh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},na=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var gc=new Ot,md=new L,gd=new L,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fh=class extends ia{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=go*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ho=class extends na{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},xd=new Ot,kr=new L,xc=new L,kh=class extends ia{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),kr.setFromMatrixPosition(t.matrixWorld),n.position.copy(kr),xc.copy(n.position),xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xc),n.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}},Go=class extends na{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bh=class extends ia{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wo=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function vd(){return performance.now()}var tu="\\[\\]\\.:\\/",B1=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",O1="[^"+tu.replace("\\.","")+"]",V1=/((?:WC+[\/:])*)/.source.replace("WC",eu),H1=/(WCOD+)?/.source.replace("WCOD",O1),G1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),W1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),q1=new RegExp("^"+V1+H1+G1+W1+"$"),X1=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B1,"")}static parseTrackName(t){let e=q1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Oh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Y1=new Ji(-1,1,1,-1,0,1),nu=class extends fe{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},$1=new nu,ts=class{constructor(t){this._mesh=new he($1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Y1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xr=class extends Fn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mr.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var aa=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jo=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ko=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xr(Zo),this.copyPass.material.blending=ui,this.clock=new qo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}aa!==void 0&&(a instanceof aa?n=!0:a instanceof Jo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jo=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new wt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Vd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vr=class i extends Fn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new qe(r,a,{type:xn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new qe(r,a,{type:xn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Vd;this.highPassUniforms=mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Zo;this.copyUniforms=mr.clone(h.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new wt,this.oldClearAlpha=1,this.basic=new Xn,this.fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};vr.BlurDirectionX=new rt(1,0);vr.BlurDirectionY=new rt(0,1);var Xt={uTime:{value:0},uSun:{value:new L(0,1,0)},uSunCol:{value:new wt},uFogSun:{value:new wt},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uRkD:{value:null},uRkN:{value:null},uSnN:{value:null},uRid:{value:new L},uWind:{value:.3}},si=ee;si.fog_pars_vertex=`#ifdef USE_FOG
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
`);function Oe(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Xt),t&&t(e),i.isMeshStandardMaterial&&!i.alphaToCoverage&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var ws=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,ws[t]=i/4294967296}var vn=(i,t,e=0)=>ws[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function Bn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return(ws[a|l]*(1-s)+ws[o|l]*s)*(1-r)+(ws[a|c]*(1-s)+ws[o|c]*s)*r}var Pe=(i,t=0,e=1)=>i<t?t:i>e?e:i,kn=(i,t,e)=>(e=Pe((e-i)/(t-i)),e*e*(3-2*e));function Hd(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*l,d=c/i*l,f=u|0,m=d|0,g=u-f,v=d-m;g=g*g*(3-2*g),v=v*v*(3-2*v);let p=(_,M)=>vn(_%l,M%l,n+o*7);s[c*i+h]+=r*((p(f,m)*(1-g)+p(f+1,m)*g)*(1-v)+(p(f,m+1)*(1-g)+p(f+1,m+1)*g)*v)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function oa(i,t,e){let n=new ji(i,t,t,bn);return n.wrapS=n.wrapT=ir,n.magFilter=qn,n.minFilter=hi,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=nn),n.needsUpdate=!0,n}async function Gd(){let i=new Vo,t=async(e,n)=>{let s=await i.loadAsync("tex/"+e);return s.wrapS=s.wrapT=ir,s.anisotropy=8,s.colorSpace=n?nn:ci,s};[Xt.uRkD.value,Xt.uRkN.value,Xt.uSnN.value]=await Promise.all([t("rock_d.webp",1),t("rock_n.webp"),t("snow_n.webp")])}function Wd(i){i&&(si.shadowmap_pars_fragment=si.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),si.lights_fragment_begin=si.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var qd=null;function Xd(){let t=Hd(256,4,6,1),e=Hd(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);qd=[t.map(r=>Pe((r-.5)*1.9+.5)),e.map(r=>Pe((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Pe((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Pe((e[r]-.5)*1.8+.5)*255,n[r*4+2]=ws[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,c=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,h=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Pe(.5+c*.5)*255,s[r*4+1]=Pe(.5+h*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}Xt.uNoise.value=oa(n,256),Xt.uBump.value=oa(s,256)}var Z1=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",si.fog_pars_fragment.replace("uniform vec3 uSun;","")).replace("varying vec3 vW;uniform","varying vec3 vW;uniform vec3 uSun;uniform")},Qo=i=>{let t=new De({roughness:.65,metalness:0});return t.defines={STANDARD:"",...i},Oe(t,Z1)},tl=class{constructor(t,e){this.scene=t,this.q=e,this.g=new ln,t.add(this.g),this.mat=Qo({}),this.kmat=Qo({KICK:1}),this.kmat.side=Ae,this.fmat=Qo({FAR:1}),this.bmat=Qo({BLD:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,c=o+33,h=c+1;e.push(o,c,l,l,c,h)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,c=s+(r+1)%128;e.push(a,o,l,o,c,l)}this.index=new Ee(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(M=>M.json()),fetch(`data/${t}.bin`).then(M=>M.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),this.clear(),this.sg=null,this.fg=null,Object.assign(this,s),Xt.uFS.value=this.FS,this.id=t;for(let M of this.routes){let y=[];this.each(M.p,8,(w,T)=>{let C=y[y.length-1];(!C||Math.hypot(w-C[0],T-C[1])>3)&&y.push([w,T])}),y.push(M.p[M.p.length-1]),M.p=y}let o=this.N,l=o*o,c=this.FN**2,h=(M,y,w,T)=>{let C=new Float32Array(y*y),P=(T-w)/65535;for(let b=0;b<y;b++){let S=0;for(let E=0;E<y;E++){let U=b*y+E;S=S+(a[M+U]|a[M+y*y+U]<<8)&65535,C[U]=w+S*P}}return C};this.H=h(0,o,this.lo,this.hi),this.F=h(2*l,this.FN,this.flo,this.fhi);let u=2*l+2*c;this.mp=a.slice(u,u+l),this.mf=a.slice(u+l,u+2*l),this.mg=a.slice(u+2*l,u+3*l),this.noise=qd,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let M of this.routes)this.each(M.p,3,(y,w)=>this.mark(y,w,7));for(let M of this.b)this.mark(M[0],M[1],Math.max(M[2],M[3])*.6+3);for(let M of this.lifts)this.each(M.p,4,(y,w)=>this.mark(y,w,7));this.setupPark(e);let d=this.HS=this.H.slice();{let M=this.S/(o-1);for(let y=0;y<o;y++)for(let w=0;w<o;w++){let T=this.sculpt(w*M-this.hd,y*M-this.hd);T&&(d[y*o+w]+=T)}}let f=new Uint8Array(l*4),m=new Uint8Array(l*4),g=2*this.S/o;for(let M=0;M<o;M++)for(let y=0;y<o;y++){let w=M*o+y,T=y?w-1:w,C=y<o-1?w+1:w,P=M?w-o:w,b=M<o-1?w+o:w,S=(d[T]-d[C])/g,E=(d[P]-d[b])/g,U=1/Math.hypot(S,1,E);m[w*4]=(S*U*.5+.5)*255,m[w*4+1]=(U*.5+.5)*255,m[w*4+2]=(E*U*.5+.5)*255,m[w*4+3]=255,f[w*4]=this.mp[w],f[w*4+1]=this.clr[w]?this.mf[w]*.25:this.mf[w],f[w*4+2]=this.mg[w],f[w*4+3]=255}this.M=f,this.Qd=m;let v=oa(f,o),p=oa(m,o);v.wrapS=v.wrapT=p.wrapS=p.wrapT=Ei,Xt.uMask.value?.dispose(),Xt.uNrm.value?.dispose(),Xt.uMask.value=v,Xt.uNrm.value=p,Xt.uS.value=this.S;let _=[];for(let M=0;M<l;M+=37)this.mf[M]>128&&_.push(d[M]);_.sort((M,y)=>M-y),Xt.uTreeY.value=_.length>50?_[_.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let M of this.placed||[])this.addObj(M);this.buildFeatures(),this.buildFar(),this.buildVillage(),this.buildLifts(),this.buildExtras(),this.cells=new Map,n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=Math.hypot(o-r,l-a),h=Math.ceil(c/e);for(let u=0;u<h;u++)n(r+(o-r)*u/h,a+(l-a)*u/h)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),c=Math.floor((e+n+this.hd)/r);for(let h=Math.max(0,l);h<=Math.min(s-1,c);h++)for(let u=Math.max(0,a);u<=Math.min(s-1,o);u++)this.clr[h*s+u]=1}samp(t,e,n){let s=this.N,r=Pe((e/this.S+.5)*s-.5,0,s-1.001),a=Pe((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,c=r-o,h=a-l,u=l*s+o;return((t[u]*(1-c)+t[u+1]*c)*(1-h)+(t[u+s]*(1-c)+t[u+s+1]*c)*h)/255}piste(t,e){return kn(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Pe(n,1,e-2.001),s=Pe(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,c=1-o,h=1-l,u=c*c*c/6,d=(3*o*o*o-6*o*o+4)/6,f=o*o*o/6,m=1-u-d-f,g=h*h*h/6,v=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,_=1-g-v-p,M=(a-1)*e+r-1,y=w=>t[w]*u+t[w+1]*d+t[w+2]*m+t[Math.min(w+3,t.length-1)]*f;return y(M)*g+y(M+e)*v+y(M+2*e)*_+y(Math.min(M+3*e,t.length-4))*p}raw(t,e){let n=this.piste(t,e),s=n*(Bn(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((Bn(t/23,e/23)-.5)*1.5+(Bn(t/7,e/7)-.5)*.42+(Bn(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}base(t,e){let n=this.raw(t,e);return this.sg?n+this.sculpt(t,e,n):n}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.7?0:t.h*Math.pow(a/t.L,1.9)*(1-kn(t.w/2,t.w/2+.7,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e,n){let s=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!s)return 0;let r=0;for(let a of s){let o=e-a.z,l=Math.abs(t-a.x);if(a.k=="jump"){if(o<=0||o>a.T+a.Ld)continue;n??=this.raw(t,e);let c=a.h*.9,h=c+a.dr*.74,u=o<a.T?Math.max(0,a.B0+c-a.dr*.26*o/a.T-n):h*(1-kn(0,a.Ld,o-a.T));u*=kn(0,.5,o),r+=u*(1-kn(a.w/2+.6,a.w/2+.8+h*1.5,l))}else if(a.k=="pipe"){if(e<a.z0-24||e>a.z1+24||l>32)continue;let c=kn(a.z0-24,a.z0,e)*(1-kn(a.z1,a.z1+24,e)),h=l<3.5?0:l<10?6.62-Math.sqrt(Math.max(0,43.8-(l-3.5)**2)):l<14.5?5.75:5.75*(1-kn(14.5,32,l));r+=h*c}else if(a.k=="dome"){let c=(o*o+l*l)/(a.r*a.r);c<1&&(r+=a.h*(1-c)*(1-c))}else if(a.k=="cone"){let c=Math.sqrt(o*o+l*l)/a.r;c<1&&(r+=a.h*Math.pow(1-c,1.55))}else if(a.k=="roller"){if(o<0||o>a.len)continue;let c=Math.sin(o/a.len*Math.PI);r+=a.h*c*c*(1-kn(a.w/2,a.w/2+3,l))}else if(a.k=="cliff"){if(o<-a.run||o>1.3)continue;r+=a.h*(o<0?kn(-a.run,-2,o):1-o/1.3)*(1-kn(a.w/2-3,a.w/2+3,l+Bn(e*.2,t*.2)*2))}else if(a.k=="stairs"){if(o<-a.run||o>a.len)continue;r+=a.h*(o<0?(o+a.run)/a.run:1-o/a.len)*(1-kn(a.w/2,a.w/2+1.2,l))}}return r}setupPark(t){this.park=t;let e=new Map;this.sg=e;for(let n of t.sc){n.z??=(n.z0+n.z1)/2;let s=this.grad(n.x,n.z,20);if(n.sl=Math.max(.05,-s[1]),n.k=="jump"){let r=0,a=0;for(let o of[-3,0,3])r+=this.raw(n.x+o,n.z)/3,a+=this.raw(n.x+o,n.z+n.T)/3;n.B0=r,n.dr=Math.max(n.T*.05,r-a)}}for(let n of t.sc){let s=n.k=="pipe"?33:n.r||n.w/2+(n.h||0)*3.5+4,r=n.k=="pipe"?n.z0-25:n.z-(n.run||n.r||0)-1,a=n.k=="pipe"?n.z1+25:n.z+(n.k=="jump"?n.T+n.Ld:n.len||n.r||2)+1;for(let o=n.x-s+1024>>5;o<=n.x+s+1024>>5;o++)for(let l=r+1024>>5;l<=a+1024>>5;l++){let c=o*4096+l;e.has(c)||e.set(c,[]),e.get(c).push(n)}this.each([[n.x,r-20],[n.x,a+25]],5,(o,l)=>this.mark(o,l,(n.w||n.r||30)*.6+4))}this.pipes=t.sc.filter(n=>n.k=="pipe");for(let n of t.lifts)this.lifts.push({n:null,c:n[0],p:n[1]});for(let n of t.b||[])this.b.push([...n]),this.mark(n[0],n[1],Math.max(n[2],n[3])*.6+3);for(let n of this.lifts)this.each(n.p,4,(s,r)=>this.mark(s,r,8));this.spots=t.spots.map(n=>({n:n[0],x:n[1],z:n[2],sp:n[3],yaw:0}));for(let n of this.spots)this.each([[n.x,n.z],[n.x,n.z+60]],5,(s,r)=>this.mark(s,r,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(_,M)=>[t.x+n*_+s*M,t.z+s*_-n*M],a=(_,M=0)=>this.base(...r(_,M));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,c=a(0)+o,h=a(l)+o,u=h-c,d=[],f=_=>d.push(_);if(t.t=="kink")for(let[_,M]of[[0,0],[.35,.47],[.65,.53],[1,1]])f([_,c+u*M]);else if(t.t=="flatdown")for(let[_,M]of[[0,0],[.45,.06],[1,1]])f([_,c+u*M]);else if(t.t=="up")for(let[_,M]of[[0,0],[.38,1],[.62,1],[1,0]])f([_,c+u*_+M]);else if(t.t=="rainbow")for(let _=0;_<=20;_++)f([_/20,c+u*_/20+Math.sin(_/20*Math.PI)*(t.A||1.6)]);else{let _=t.t=="s"?20:6;for(let M=0;M<=_;M++)f([M/_,c+u*M/_])}let m=d.map(([_,M])=>{let y=t.t=="s"?Math.sin(_*6.283)*.5:0,w=r(_*l,y);return[w[0],Math.max(M,this.base(...w)+o*.6),w[1]]}),g=[0];for(let _=1;_<m.length;_++)g.push(g[_-1]+Math.hypot(...[0,1,2].map(M=>m[_][M]-m[_-1][M])));let v={type:t.t,pts:m,cum:g,len:g[g.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(v),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let p=r(l/2,0);return this.mark(p[0],p[1],l*.5+5),v}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x,z:e.z-e.R,s:0,c:1,L:e.R,w:e.w,h:e.h,big:e.h>3});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new L(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new L((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(f=>f.geometry?.dispose()));let t=this.fg=new ln;this.g.add(t);let e=[],n=[],s=[],r=[];for(let f of this.features){let m=Math.ceil(f.L/.35),g=Math.ceil((f.w+1.4)/.35),v=e.length/3,p=(M,y)=>{let w=f.x+f.s*M+f.c*y,T=f.z+f.c*M-f.s*y;return[w,this.base(w,T)+this.kick(f,w,T)+.03,T]};for(let M=0;M<=m;M++)for(let y=0;y<=g;y++){let w=M/m*f.L*.9999,T=(y/g-.5)*(f.w+1.4),C=p(w,T),P=p(Math.max(0,w-.2),T),b=p(w,T+.1),S=p(w,T-.1),E=new L(C[0]-P[0],C[1]-P[1],C[2]-P[2]);w<.2&&E.set(f.s,0,f.c);let U=new L(b[0]-S[0],b[1]-S[1],b[2]-S[2]),D=E.cross(U).normalize();D.y<0&&D.negate(),(y==0||y==g||M==0)&&(C[1]-=.25),e.push(...C),n.push(D.x,D.y,D.z);let N=f.w/2-Math.abs(T);s.push(f.L>5&&(w>f.L-.35&&N>-.1||N>.1&&N<.32&&w>f.L*.55)?.75:0)}for(let M=0;M<m;M++)for(let y=0;y<g;y++){let w=v+M*(g+1)+y,T=w+1,C=w+g+1,P=C+1;r.push(w,C,T,T,C,P)}let _=e.length/3;for(let M=0;M<=g;M++){let y=(M/g-.5)*(f.w+1.4),w=p(f.L*.9999,y),T=[w[0]+f.s*.2,this.base(w[0]+f.s*.2,w[2]+f.c*.2)-.4,w[2]+f.c*.2];e.push(...w,...T),n.push(f.s,.2,f.c,f.s,.2,f.c),s.push(0,0)}for(let M=0;M<g;M++){let y=_+M*2;r.push(y,y+1,y+2,y+2,y+1,y+3)}}let a=new fe;a.setAttribute("position",new Ut(e,3)),a.setAttribute("normal",new Ut(n,3)),a.setAttribute("dye",new Ut(s,1)),a.setIndex(r);let o=new he(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.rm||(this.rm={steel:Oe(new De({color:1513757,metalness:.75,roughness:.26,side:Ae})),box:Oe(new De({color:2106411,roughness:.35,metalness:.2,side:Ae})),top:Oe(new De({color:15328470,roughness:.22,side:Ae})),skirt:Oe(new De({color:791088,roughness:.38,metalness:.1,side:Ae})),log:Oe(new De({color:5913638,roughness:.9,side:Ae})),con:Oe(new De({color:9277330,roughness:.85,side:Ae}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;uniform sampler2D uNoise;`).replace("#include <normal_fragment_maps>","diffuseColor.rgb*=.72+.5*texture2D(uNoise,vC.xz*.35+vC.yy*.4).x;")})}),c={},h=(f,m,g,v)=>{let p=c[f]||(c[f]={p:[],n:[],i:[]}),_=m.map((y,w)=>{let T=m[Math.max(0,w-1)],C=m[Math.min(m.length-1,w+1)],P=new L(C[0]-T[0],C[1]-T[1],C[2]-T[2]).normalize(),b=new L(0,1,0).cross(P).normalize();return[y,b,P.clone().cross(b)]}),M=(y,w)=>[0,1,2].map(T=>y[0][T]+y[1].getComponent(T)*w[0]+y[2].getComponent(T)*w[1]);for(let y=0;y<g.length;y++){let w=g[y],T=g[(y+1)%g.length],C=Math.hypot(T[0]-w[0],T[1]-w[1]),P=-(T[1]-w[1])/C,b=(T[0]-w[0])/C,S=p.p.length/3;for(let E of _)for(let U of[w,T]){p.p.push(...M(E,U));let D=g.length>6?[U[0],U[1]-g.cy]:[P,b],N=Math.hypot(...D)||1;for(let H=0;H<3;H++)p.n.push((E[1].getComponent(H)*D[0]+E[2].getComponent(H)*D[1])/N)}for(let E=0;E<_.length-1;E++){let U=S+E*2;p.i.push(U,U+2,U+1,U+1,U+2,U+3)}}if(v)for(let y of[_[0],_[_.length-1]]){let w=p.p.length/3,T=y[1].clone().cross(y[2]);y==_[0]&&T.negate();for(let C of g)p.p.push(...M(y,C)),p.n.push(T.x,T.y,T.z);for(let C=1;C<g.length-1;C++)p.i.push(w,w+C,w+C+1)}},u=(f,m,g=12)=>{let v=Array.from({length:g},(p,_)=>[Math.sin(-_/g*6.283)*f,Math.cos(_/g*6.283)*f+m]);return v.cy=m,v},d=(f,m,g=0)=>[[-f/2,g],[f/2,g],[f/2,g-m],[-f/2,g-m]];for(let f of this.rails){let m=f.pts;if(f.type=="box"?(h("box",m,d(.62,.2,-.012),1),h("top",m,d(.52,.012,0))):f.type=="log"?h("log",m,u(.2,-.2),1):f.type=="ledge"?h("con",m,d(.85,1.6),1):(h("steel",m,u(.095,-.095,16),1),/rail|kink|flatdown|up/.test(f.type)&&h("skirt",m,[[-.045,-.12],[.045,-.12],[.13,-1.35],[-.13,-1.35]],1)),f.type!="ledge"){let g=Math.max(2,Math.round(f.len/4.5));for(let v=0;v<=g;v++){let p=this.railAt(f,Pe(v/g,.03,.97)*f.len).p,_=this.base(p.x,p.z);p.y-_>.15&&h(f.type=="log"?"log":"steel",[[p.x,p.y-.08,p.z],[p.x+.001,_-.4,p.z+5e-4]],u(.055,0,9))}}}if(this.park.stairRails){for(let f of this.park.sc)if(f.k=="stairs"){let m=Math.round(f.h/.17);for(let g=0;g<m;g++){let v=(g+.5)/m*f.len,p=f.z+v,_=this.base(f.x,f.z)+(this.base(f.x,f.z+f.len)-this.base(f.x,f.z))*(g+1)/m+.1;h("con",[[f.x,_,p-f.len/m/2],[f.x,_,p+f.len/m/2]],d(f.w-1,.5),1)}}}for(let f in c){let m=new fe;m.setAttribute("position",new Ut(c[f].p,3)),m.setAttribute("normal",new Ut(c[f].n,3)),m.setIndex(c[f].i);let g=new he(m,l[f]);g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,t.add(g)}}buildFlags(){let t=[];for(let a of this.park.sc)if(a.k=="jump")for(let o of[-1,1])t.push([a.x+o*(a.w/2+.5),a.z-.3,0]),t.push([a.x+o*(a.w/2+1.6),a.z+a.T,1]);for(let a=-this.L+20;a<this.L;a+=34)for(let o of[-1,1]){let l=o*(this.hw-9);this.samp(this.mf,l,a)<.4&&t.push([l,a,2])}for(let a of this.rails){let o=a.pts[0];t.push([o[0]+1.5,o[2]-1,1])}if(!t.length||this.mp.every(a=>a<9)&&this.park.sc.length>25)return;let e=new Ot,n=[16730652,1866720,15774720].map(a=>new wt(a)),s=new zn(new $n(.018,.026,2.1,6).translate(0,.95,0),Oe(new De({color:13280874,roughness:.7})),t.length),r=new zn(new Zi(.55,.34,4,1).translate(.29,1.8,0),Oe(new De({color:16777215,roughness:.7,side:Ae}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*9.-uTime*8.+instanceMatrix[3].z)*.07*position.x*2.;`)}),t.length);t.forEach(([a,o,l],c)=>{e.makeTranslation(a,this.base(a,o),o),s.setMatrixAt(c,e),r.setMatrixAt(c,e),r.setColorAt(c,n[l])});for(let a of[s,r])a.castShadow=!0,a.frustumCulled=!1,this.g.add(a)}buildBoulders(){this.bl=new Map;let t=5,e=[];for(let c=0;c<t;c++){let h=new zo(1,3),u=h.attributes.position,d=new L;for(let f=0;f<u.count;f++){d.fromBufferAttribute(u,f);let m=c*9.7,v=.58+(Bn(d.x*1.3+m+7,d.z*1.3+d.y*1.1+m+7)*.75+Bn(d.x*3.1+m+d.y*2.3+20,d.z*3.1-d.y*1.7+20)*.3+Bn(d.x*7+m+d.y*5+40,d.z*7+40)*.1)*.62,p=d.y*v*.78;d.multiplyScalar(v),u.setXYZ(f,Math.round(d.x*4+.2)/4*.35+d.x*.65,p,Math.round(d.z*4)/4*.35+d.z*.65)}h.computeVertexNormals(),e.push(h)}let n=e.map(()=>[]),s=this.id=="ridge"||this.id=="dropside",r=s?17:15,a=this.hw+(s?70:46),o=new Ot,l=new _e;for(let c=-this.L+40;c<this.L+60;c+=r)for(let h=-a;h<a;h+=r){let u=Math.round(h/r)+300,d=Math.round(c/r)+300;if(vn(u,d,21)>(s?.3:.42))continue;let f=h+(vn(u,d,22)-.5)*r,m=c+(vn(u,d,23)-.5)*r;if(this.samp(this.mp,f,m)>.12||Bn(f/40+9,m/40)<.38)continue;let g=this.N,v=Pe((f+this.hd)/this.S*g|0,2,g-3),p=Pe((m+this.hd)/this.S*g|0,2,g-3),_=0;for(let[C,P]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])_|=this.clr[(p+P)*g+v+C];if(_||this.gy&&Math.abs(f-this.gy(m))<24)continue;let M=.7+vn(u,d,24)**2.2*3,y=vn(u,d,25)*t|0,w=this.base(f,m)+M*.02;l.setFromEuler(new Sn((vn(u,d,26)-.5)*.5,vn(u,d,27)*6.28,(vn(u,d,28)-.5)*.5)),n[y].push(o.compose(new L(f,w,m),l,new L(M*(1+vn(u,d,29)*.5),M,M)).clone());let T=(f+1024>>5)*4096+(m+1024>>5);this.bl.has(T)||this.bl.set(T,[]),this.bl.get(T).push([f,w,m,M*.86])}n.forEach((c,h)=>{if(!c.length)return;let u=new zn(e[h],this.bmat,c.length);c.forEach((d,f)=>u.setMatrixAt(f,d)),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,this.g.add(u)})}hitRock(t,e,n){if(!this.bl)return null;for(let s=-1;s<2;s++)for(let r=-1;r<2;r++){let a=this.bl.get(((t+1024>>5)+s)*4096+(n+1024>>5)+r);if(a)for(let o of a){let l=o[0]-t,c=o[2]-n;if(l*l+c*c<o[3]*o[3]&&e<o[1]+o[3]*.62)return[l,c]}}return null}buildPads(){let t=[];for(let o of this.towers||[])for(let l of o[5]?[-2.55,2.55]:[0])t.push([o[0]+Math.cos(o[4])*l,o[2]-Math.sin(o[4])*l,o[5]?.3:.52]);for(let[o,l]of this.park.lamps||[])t.push([o,l,.24]);if(t.length){let o=new $n(1,1,2.1,14).translate(0,1.05,0),l=new zn(o,Oe(new De({color:13638164,roughness:.55})),t.length),c=new Ot;t.forEach(([h,u,d],f)=>{c.makeScale(d,1,d).setPosition(h,this.base(h,u)-.15,u),l.setMatrixAt(f,c)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.g.add(l)}if(this.mp.every(o=>o<9)||this.park.sc.length&&this.id=="dropside"||this.id=="ridge")return;let e=[],n=[],s=[];for(let o of[-1,1]){let l=0,c=!1;for(let h=-this.L+30;h<this.L*.8;h+=3){let u=o*(this.hw-4+Math.sin(h*.05)*2),d=this.base(u,h),f=Math.floor((h+this.L)/90)%3==2,m=e.length/3;if(f||this.samp(this.mf,u,h)>.5){c=!1;continue}e.push(u,d-.1,h,u,d+1.25,h),n.push(l,0,l,1),l+=3,c&&s.push(m-2,m-1,m,m,m-1,m+1),c=!0}}if(!s.length)return;let r=new fe;r.setAttribute("position",new Ut(e,3)),r.setAttribute("uv",new Ut(n,2)),r.setIndex(s),r.computeVertexNormals();let a=new he(r,Oe(new De({color:15222812,roughness:.8,side:Ae,defines:{USE_UV:""}}),o=>{o.fragmentShader=o.fragmentShader.replace("#include <clipping_planes_fragment>","{vec2 q=fract(vec2(vUv.x*9.,vUv.y*11.)),w=fwidth(vec2(vUv.x*9.,vUv.y*11.));float a=max(step(q.x,.24),step(q.y,.24));a=max(a,step(.95,vUv.y));float f=clamp(max(w.x,w.y),0.,1.);if(f<.55?a<.5:fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))<.5)discard;}")}));a.frustumCulled=!1,this.g.add(a)}buildExtras(){this.gy=this.id=="ridge"?e=>34*Math.sin(e/95)+11*Math.sin(e/41+1):null,this.buildFlags(),this.buildPads(),this.buildBoulders(),this.lampP=[];let t=this.park.lamps||[];if(t.length){let e=[],n=[];for(let[o,l]of t){let c=this.base(o,l),h=this.park.stairRails?5.4:9;this.lampP.push(new L(o-Math.sign(o)*.9,c+h-.35,l));let u=-Math.sign(o)||1,d=!this.park.stairRails;if(e.push(new $n(d?.09:.06,d?.16:.1,h+1,10).translate(o,c+h/2-.5,l)),d){e.push(new Xe(.1,.1,2.7).translate(o+u*.12,c+h,l),new Xe(.1,.1,2.7).translate(o+u*.12,c+h-.62,l));for(let f of[0,1])for(let m=0;m<4;m++){let g=new Xe(.16,.44,.52).rotateZ(-u*.45).translate(o+u*.3,c+h-f*.62,l-.99+m*.66);n.push(g)}e.push(new Xe(.5,.8,.4).translate(o,c+1.1,l))}else e.push(new Xe(1.3,.08,.08).translate(o+u*.55,c+h,l)),n.push(new Xe(.7,.12,.4).translate(o+u*.9,c+h-.08,l))}let s=o=>{let l=[],c=[],h=[];for(let d of o){let f=l.length/3;l.push(...d.attributes.position.array),c.push(...d.attributes.normal.array);for(let m of d.index.array)h.push(m+f)}let u=new fe;return u.setAttribute("position",new Ut(l,3)),u.setAttribute("normal",new Ut(c,3)),u.setIndex(h),u},r=new he(s(e),Oe(new De({color:2764081,metalness:.6,roughness:.5})));r.castShadow=!0;let a=this.lampH=new he(s(n),Oe(new De({color:8947848,emissive:16767392,emissiveIntensity:0})));for(let o of[r,a])o.frustumCulled=!1,this.g.add(o)}else this.lampH=null;if(this.lake){let[e,n,s,,r]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],a=new he(new ur(s*1.5,64).rotateX(-Math.PI/2),Oe(new De({color:401466,roughness:.07,metalness:0,envMapIntensity:1.5}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform sampler2D uBump;uniform float uTime;`).replace("#include <normal_fragment_maps>","{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}")}));a.position.set(e,r,n),this.g.add(a)}}farH(t,e){let n=this.FS,s=this.FN,r=(t/n+.5)*s-.5,a=(e/n+.5)*s-.5,o=Pe(Math.floor(r),0,s-2),l=Pe(Math.floor(a),0,s-2),c=Pe(r-o),h=Pe(a-l),u=this.F,d=l*s+o,f=u[d],m=u[d+1],g=u[d+s],v=u[d+s+1],p=(f*(1-c)+m*c)*(1-h)+(g*(1-c)+v*c)*h,_=this.spl(u,s,r,a)*.45+p*.55,M=Math.min(1,Math.hypot(m-f,g-f)/(n/s)*1.15),y=n/49152,w=(T,C)=>1-Math.abs(Bn(t/T+C,e/T-C)*2-1);return _+M*M*y*((w(310*y,3)-.5)*70+(w(140*y,9)-.5)*40*w(310*y,3)+(w(63*y,1)-.5)*16)}buildFar(){let t=this.FS,e=this.q.farn,n=new Zi(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=t/e,a=this.hd;for(let d=0;d<s.count;d++){let f=s.getX(d),m=s.getZ(d),g=Math.max(Math.abs(f),Math.abs(m)),v;g<a-10?v=this.spl(this.H,this.N,(f+a)*this.k,(m+a)*this.k)-40-r*.6:(v=this.farH(f,m),g<a+r*1.3&&(v=Math.min(v,this.base(Pe(f,5-a,a-5),Pe(m,5-a,a-5)))-10)),s.setY(d,v)}n.computeVertexNormals();let o=new he(n,this.fmat);o.frustumCulled=!1,this.g.add(o);let l=1024,c=new Float32Array(l*l),h=new Uint8Array(l*l*4),u=t/l;for(let d=0;d<l;d++)for(let f=0;f<l;f++)c[d*l+f]=this.farH((f+.5)*u-t/2,(d+.5)*u-t/2);for(let d=0;d<l;d++)for(let f=0;f<l;f++){let m=d*l+f,g=c[f?m-1:m],v=c[f<l-1?m+1:m],p=c[d?m-l:m],_=c[d<l-1?m+l:m],M=(g-v)/(2*u)*1.15,y=(p-_)/(2*u)*1.15,w=1/Math.hypot(M,1,y);h[m*4]=(M*w*.5+.5)*255,h[m*4+1]=(w*.5+.5)*255,h[m*4+2]=(y*w*.5+.5)*255,h[m*4+3]=255}Xt.uNrmF.value?.dispose(),Xt.uNrmF.value=oa(h,l)}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let d=0;d<a;d++)for(let f=0;f<a;f++)o[d*a+f]=this.base(t.x+(f-1)*n,t.z+(d-1)*n);let l=o[a+1];for(let d=0;d<33;d++)for(let f=0;f<33;f++){let m=(d*33+f)*3,g=(d+1)*a+f+1;s[m]=f*n,s[m+1]=o[g]-l,s[m+2]=d*n;let v=o[g-1]-o[g+1],p=o[g-a]-o[g+a],_=1/Math.hypot(v,2*n,p);r[m]=v*_,r[m+1]=2*n*_,r[m+2]=p*_}let c=t.size*.05+1;this.ring.forEach((d,f)=>{let m=(1089+f)*3;for(let g=0;g<3;g++)s[m+g]=s[d*3+g],r[m+g]=r[d*3+g];s[m+1]-=c});let h=new fe;h.setAttribute("position",new Ee(s,3)),h.setAttribute("normal",new Ee(r,3)),h.setIndex(this.index),h.computeBoundingSphere();let u=new he(h,this.mat);u.position.set(t.x,l,t.z),u.receiveShadow=!0,u.castShadow=t.size<=64,u.updateMatrixWorld(),u.matrixAutoUpdate=!1,u.visible=!1,t.mesh=u,this.g.add(u)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let c=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],h=!0;for(let u of c)u.mesh||(h=!1,s.push([o,u]));if(h||e>1e3){for(let u of c)r(u);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,c=r/o,h=a/o,u=this.S/e,d=new Float32Array(512*512);for(let f=0;f<512;f++)for(let m=0;m<512;m++){let g=m*2+.5,v=f*2+.5,p=n[(v|0)*e+(g|0)]+1.5,_=1,M=3;for(;M<420;){let y=g+c*M,w=v+h*M;if(y<0||w<0||y>=e||w>=e)break;let T=p+M*u*l-n[(w|0)*e+(y|0)];if(T<0&&(_=Math.min(_,Pe(1+T/(M*u*.035+2))),_<=0))break;M*=1.13}d[f*512+m]=_}this.sh=d,this.traceGI();for(let f=0;f<e;f++)for(let m=0;m<e;m++){let g=Pe(m/2-.25,0,510.9),v=Pe(f/2-.25,0,510.9),p=g|0,_=v|0,M=g-p,y=v-_,w=_*512+p;s[(f*e+m)*4+3]=255*((d[w]*(1-M)+d[w+1]*M)*(1-y)+(d[w+512]*(1-M)+d[w+513]*M)*y)}Xt.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),c=new Float32Array(t*t),h=[];for(let d=0;d<8;d++)h.push([Math.cos(d*.7854+.2),Math.sin(d*.7854+.2)]);for(let d=0;d<t;d++)for(let f=0;f<t;f++){let m=(f+.5)*a,g=(d+.5)*a,v=n[(g|0)*e+(m|0)]+1,p=0,_=0;for(let[M,y]of h){let w=0,T=0,C=0;for(let b=2.5;b<170;b*=1.55){let S=m+M*b,E=g+y*b;if(S<0||E<0||S>=e||E>=e)break;let U=(n[(E|0)*e+(S|0)]-v)/(b*o);U>w&&(w=U,T=S,C=E)}let P=w*w/(1+w*w);p+=1-P,P>0&&(_+=P*s[(C>>1)*512+(T>>1)])}l[d*t+f]=p/8,c[d*t+f]=_/8}let u=(d,f,m)=>{let g=Pe(f/a-.5,0,t-1.001),v=Pe(m/a-.5,0,t-1.001),p=g|0,_=v|0,M=g-p,y=v-_,w=_*t+p;return(d[w]*(1-M)+d[w+1]*M)*(1-y)+(d[w+t]*(1-M)+d[w+t+1]*M)*y};for(let d=0;d<e;d++)for(let f=0;f<e;f++){let m=(d*e+f)*4;r[m+1]=Math.min(255,u(c,f,d)*255*1.6),r[m+3]=u(l,f,d)*255}Xt.uNrm.value.needsUpdate=!0}initTrees(t){let e=()=>{let E=document.createElement("canvas");return E.width=E.height=256,E},n=e(),s=n.getContext("2d");s.lineCap="round";let r=(()=>{let E=77;return()=>(E=E*16807%2147483647)/2147483647})(),a=(E,U,D,N,H)=>{s.strokeStyle=`rgb(${18+H*26},${34+H*38},${26+H*22})`,s.lineWidth=1.7,s.beginPath(),s.moveTo(E,U),s.lineTo(E+Math.cos(D)*N,U+Math.sin(D)*N),s.stroke()},o=(E,U,D,N)=>{s.strokeStyle="#2b2118",s.lineWidth=2,s.beginPath(),s.moveTo(E,U),s.lineTo(E+Math.cos(D)*N,U+Math.sin(D)*N),s.stroke();for(let H=0;H<N;H+=1.5){let V=E+Math.cos(D)*H,K=U+Math.sin(D)*H;for(let F of[-1,1])a(V,K,D+F*(.75+r()*.4),7+r()*6,r())}};s.strokeStyle="#33261a",s.lineWidth=5,s.beginPath(),s.moveTo(128,254),s.lineTo(128,16),s.stroke();for(let E=246;E>14;E-=11)for(let U of[-1,1]){let D=Math.min(112,(E+8)*.62)*(.75+r()*.3)*(E>215?.6:1);o(128,E,-Math.PI/2+U*(.95+r()*.15),D)}s.globalCompositeOperation="source-atop";for(let E=0;E<420;E++){let U=r()*256,D=r()*256,N=4+r()*13,H=s.createRadialGradient(U,D,0,U,D,N);H.addColorStop(0,`rgba(236,243,250,${.55+r()*.4})`),H.addColorStop(1,"rgba(236,243,250,0)"),s.fillStyle=H,s.fillRect(U-N,D-N,2*N,2*N)}let l=new _s(n);l.colorSpace=nn,l.anisotropy=8;let c=[],h=[],u=[],d=[],f=[],m=(E,U,D,N,H,V,K)=>{let F=c.length/3;for(let j of[E,U,D,N])c.push(j.x,j.y,j.z);for(let j=0;j<4;j++)h.push(H[j].x,H[j].y,H[j].z),d.push(...K);u.push(...V),f.push(F,F+1,F+2,F+2,F+1,F+3)},g=(E,U,D)=>new L(E,U,D);for(let E=0;E<6;E++){let U=E/6*6.283,D=(E+1)/6*6.283,N=.0135;m(g(Math.cos(U)*N,-.08,Math.sin(U)*N),g(Math.cos(D)*N,-.08,Math.sin(D)*N),g(Math.cos(U)*.003,.96,Math.sin(U)*.003),g(Math.cos(D)*.003,.96,Math.sin(D)*.003),[g(Math.cos(U),0,Math.sin(U)),g(Math.cos(D),0,Math.sin(D)),g(Math.cos(U),0,Math.sin(U)),g(Math.cos(D),0,Math.sin(D))],[.49,.02,.51,.02,.49,.5,.51,.5],[.45,.33,.25])}let v=19;for(let E=0;E<v;E++){let U=E/(v-1),D=.11+U*.845+(r()-.5)*.02,N=(.185*Math.pow(1-U,.72)*(U<.12?.72:1)+.02)*(.62+r()*.62),H=Math.round(6.4-U*2+r()*1.4);for(let V=0;V<H;V++){let K=(V+r()*.5)/H*6.283+E*2.4,F=Math.cos(K),j=Math.sin(K),at=N*.5,gt=N*(.55-U*.62+r()*.12),zt=N*(.62+r()*.72),Kt=-j*at,Z=F*at,nt=(r()-.5)*.03,Ct=g(F*.004,D,j*.004),ft=g(F*zt*.55,D-gt*.35,j*zt*.55),Vt=g(F*zt,D-gt,j*zt),dt=g(Kt,nt,Z),Mt=g(F*.4,.8,j*.4).normalize(),bt=g(F*.75,.6,j*.75).normalize(),ct=.5+.5*U,Zt=[ct*.55,ct*.55,ct*.55],k=g(0,-at*.38,0),tn=(Dt,I)=>[Dt.clone().addScaledVector(dt,I).add(k.clone().multiplyScalar(I)),Dt.clone(),Dt.clone().addScaledVector(dt,-I).add(k.clone().multiplyScalar(I))],ce=tn(Ct,.8),le=tn(ft,1),qt=tn(Vt,.9),ae=c.length/3;[[ce,0,Mt,Zt],[le,.5,bt,[.85*ct+.15,.85*ct+.15,.85*ct+.15]],[qt,1,bt,[1.15,1.15,1.15]]].forEach(([Dt,I,A,W])=>Dt.forEach((tt,it)=>{c.push(tt.x,tt.y,tt.z),h.push(A.x,A.y,A.z),u.push(it/2,I),d.push(...W)}));for(let Dt=0;Dt<2;Dt++)for(let I=0;I<2;I++){let A=ae+Dt*3+I;f.push(A,A+3,A+1,A+1,A+3,A+4)}}}let p=new fe;p.setAttribute("position",new Ut(c,3)),p.setAttribute("normal",new Ut(h,3)),p.setAttribute("uv",new Ut(u,2)),p.setAttribute("color",new Ut(d,3)),p.setIndex(f);let _=256,M=new qe(_,_*2,{generateMipmaps:!0,minFilter:hi}),y=new ys,w=new Xn({map:l,vertexColors:!0,alphaTest:.3,side:Ae}),T=new he(p,w);y.add(T);let C=new Ji(-.26,.26,1,-.02,.1,10);C.position.z=5;let P=t.getClearColor(new wt),b=t.getClearAlpha();t.setClearColor(2767412,0),t.setRenderTarget(M),t.clear(),t.render(y,C),t.setRenderTarget(null),t.setClearColor(P,b),this.nearMat=Oe(new De({alphaToCoverage:!this.q.L?.ssr,map:l,vertexColors:!0,alphaTest:.38,side:Ae,roughness:.85}),E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}`).replace("#include <project_vertex>","#include <project_vertex>"),E.fragmentShader=E.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}").replace("#include <common>",`#include <common>
uniform float uNear;`)}),this.near=new zn(p,this.nearMat,this.q.near),this.near.castShadow=!0,this.near.receiveShadow=!0,this.near.frustumCulled=!1,this.near.userData.keep=1,this.near.customDepthMaterial=new Ki({depthPacking:dr,map:l,alphaTest:.38,side:Ae});let S=new Zi(1,1,1,1);this.pg=S,this.bbMat=Oe(new De({alphaToCoverage:!this.q.L?.ssr,map:M.texture,alphaTest:.33,roughness:.9,side:Ae}),E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;`).replace("#include <beginnormal_vertex>","vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);").replace("#include <begin_vertex>","float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;"),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;uniform float uNear;`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;`)}),this.bbD=new Ki({depthPacking:dr,map:M.texture,alphaTest:.33,side:Ae}),this.bbD.onBeforeCompile=E=>{Object.assign(E.uniforms,Xt),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;`).replace("#include <begin_vertex>","vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;")},this.nearPos=new L(1e9,0,0)}cell(t,e){let n=t*64+e,s=this.cells.get(n);if(s)return s;let r=128,a=-this.hd+t*r,o=-this.hd+e*r,l=this.q.tstep,c=Math.floor(r/l),h=[],u=-1e9,d=1e9;for(let f=0;f<c;f++)for(let m=0;m<c;m++){let g=t*c+m,v=e*c+f,p=a+(m+.15+vn(g,v,1)*.7)*l,_=o+(f+.15+vn(g,v,2)*.7)*l,M=this.samp(this.mf,p,_);if(M<.1||vn(g,v,3)>M*(.35+.75*Bn(p/34,_/34)))continue;let y=this.N,w=Pe((p+this.hd)/this.S*y|0,0,y-1),T=Pe((_+this.hd)/this.S*y|0,0,y-1);if(this.clr[T*y+w]||this.mp[T*y+w]>60)continue;let C=this.grad(p,_);if(C[0]*C[0]+C[1]*C[1]>1.3)continue;let P=this.base(p,_),b=Pe((Xt.uTreeY.value-P)/220+.35,.35,1);h.push(p,P-.15,_,(6+vn(g,v,4)**1.5*13)*b),u=Math.max(u,P),d=Math.min(d,P)}if(s={a:new Float32Array(h),n:h.length/4,mesh:null},s.n){let f=new Wo;f.index=this.pg.index,f.setAttribute("position",this.pg.attributes.position),f.setAttribute("normal",this.pg.attributes.normal),f.setAttribute("uv",this.pg.attributes.uv),f.setAttribute("ins",new hr(s.a,4)),f.instanceCount=s.n,f.boundingSphere=new Nn(new L(a+64,(u+d)/2+8,o+64),100+(u-d)/2);let m=new he(f,this.bbMat);m.receiveShadow=!1,m.castShadow=!0,m.customDepthMaterial=this.bbD,m.matrixAutoUpdate=!1,this.g.add(m),s.mesh=m}return this.cells.set(n,s),s}updateTrees(t){if(!this.near)return;this.near.parent||this.g.add(this.near);let e=this.q.far,n=128,s=this.S/n,r=(t.x+this.hd)/n,a=(t.z+this.hd)/n,o=Math.ceil(e/n),l=0,c=this.boot?1e9:2,h=[];for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=Math.hypot(d+.5-r,u+.5-a)*n,m=d*64+u,g=this.cells.get(m);f<e?g?g.mesh&&(g.mesh.visible=!0,g.mesh.geometry.instanceCount=f>700?Math.ceil(g.n*.6):g.n):h.push([f,d,u]):g?.mesh&&(g.mesh.visible=!1)}h.sort((u,d)=>u[0]-d[0]);for(let[,u,d]of h){if(l++>=c)break;this.cell(u,d)}if(this.nearPos.distanceTo(t)>6||l){this.nearPos.copy(t);let u=[],d=Xt.uNear.value+7;for(let M=Math.floor(a-1);M<=a+1;M++)for(let y=Math.floor(r-1);y<=r+1;y++){if(y<0||M<0||y>=s||M>=s)continue;let w=this.cells.get(y*64+M);if(w)for(let T=0;T<w.n;T++){let C=Math.hypot(w.a[T*4]-t.x,w.a[T*4+2]-t.z);C<d&&u.push([C,w.a,T*4])}}u.sort((M,y)=>M[0]-y[0]);let f=new Ot,m=new _e,g=new L(0,1,0),v=new L,p=new L,_=Math.min(u.length,this.q.near);for(let M=0;M<_;M++){let[,y,w]=u[M],T=y[w+3];m.setFromAxisAngle(g,y[w]*7.3),f.compose(v.set(y[w],y[w+1],y[w+2]),m,p.set(T*1.05,T,T*1.05)),this.near.setMatrixAt(M,f)}this.near.count=_,this.near.instanceMatrix.needsUpdate=!0}}hitTree(t,e,n,s){let r=Math.floor((t+this.hd)/128),a=Math.floor((n+this.hd)/128);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.cells.get(o*64+l);if(!c||o<0||l<0)continue;let h=c.a;for(let u=0;u<h.length;u+=4){let d=h[u]-t,f=h[u+2]-n;if(d*d+f*f<s*s&&e<h[u+1]+h[u+3]*.75)return[d,f]}}return null}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),c=r*o+a*l,h=-r*l+a*o;if(Math.abs(c)<s[2]/2+.3&&Math.abs(h)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildVillage(){let t=[],e=[],n=[],s=[],r=[],a=f=>new wt(f).toArray(),o=[7029798,8213040,4993568,9071178,13616306,12102296].map(a),l=[.93,.95,.98],c=(f,m,g,v)=>{let p=t.length/3,_=new L(...f[1]).sub(new L(...f[0])),M=new L(...f[3]).sub(new L(...f[0])),y=_.cross(M).normalize();for(let w of f)t.push(...w),e.push(y.x,y.y,y.z),n.push(...m);s.push(0,0,g,0,g,v,0,v),r.push(p,p+1,p+2,p,p+2,p+3)};if(this.b.forEach((f,m)=>{let[g,v,p,_,M,y]=f;y||(y=Math.min(p,_)>25?10:6.5);let w=Math.cos(M),T=Math.sin(M),C=(dt,Mt,bt)=>[g+dt*w-Mt*T,bt,v+dt*T+Mt*w],P=1e9,b=-1e9;for(let[dt,Mt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let bt=C(dt*p/2,Mt*_/2,0),ct=this.base(bt[0],bt[2]);P=Math.min(P,ct),b=Math.max(b,ct)}let S=P-1,E=Math.max(P+y,b+2.6),U=o[Math.floor(vn(m,3)*6)],D=p/2,N=_/2,H=p>=_,V=Math.min((H?_:p)*.28,6);f.top=E+V;let K=E-S,F=C(-D,-N,S),j=C(D,-N,S),at=C(D,N,S),gt=C(-D,N,S),zt=dt=>[dt[0],E,dt[2]];c([j,F,zt(F),zt(j)],U,p,K),c([at,j,zt(j),zt(at)],U,_,K),c([gt,at,zt(at),zt(gt)],U,p,K),c([F,gt,zt(gt),zt(F)],U,_,K);let Kt=.9,Z=E-.25,nt=E+V,Ct=.45,ft=(dt,Mt)=>{let bt=(ct,Zt,k)=>C(ct,Zt,k+dt);if(H){let ct=D+Kt,Zt=N+Kt;c([bt(ct,-Zt,Z),bt(-ct,-Zt,Z),bt(-ct,0,nt),bt(ct,0,nt)],Mt,0,0),c([bt(-ct,Zt,Z),bt(ct,Zt,Z),bt(ct,0,nt),bt(-ct,0,nt)],Mt,0,0)}else{let ct=N+Kt,Zt=D+Kt;c([bt(-Zt,-ct,Z),bt(-Zt,ct,Z),bt(0,ct,nt),bt(0,-ct,nt)],Mt,0,0),c([bt(Zt,ct,Z),bt(Zt,-ct,Z),bt(0,-ct,nt),bt(0,ct,nt)],Mt,0,0)}};ft(0,[.13,.1,.08]),ft(Ct,l);let Vt=(dt,Mt,bt,ct)=>{c([dt,Mt,bt,bt],ct,0,0)};if(H)for(let dt of[-1,1]){let Mt=C(dt*D,-N,E),bt=C(dt*D,N,E),ct=C(dt*D,0,nt);dt>0?Vt(bt,Mt,ct,U):Vt(Mt,bt,ct,U)}else for(let dt of[-1,1]){let Mt=C(-D,dt*N,E),bt=C(D,dt*N,E),ct=C(0,dt*N,nt);dt>0?Vt(Mt,bt,ct,U):Vt(bt,Mt,ct,U)}if(H)for(let dt of[-1,1]){let Mt=C(-D-Kt,dt*(N+Kt),Z),bt=C(D+Kt,dt*(N+Kt),Z),ct=Zt=>[Zt[0],Zt[1]+Ct,Zt[2]];dt>0?c([Mt,bt,ct(bt),ct(Mt)],l,0,0):c([bt,Mt,ct(Mt),ct(bt)],l,0,0)}else for(let dt of[-1,1]){let Mt=C(dt*(D+Kt),-N-Kt,Z),bt=C(dt*(D+Kt),N+Kt,Z),ct=Zt=>[Zt[0],Zt[1]+Ct,Zt[2]];dt>0?c([bt,Mt,ct(Mt),ct(bt)],l,0,0):c([Mt,bt,ct(bt),ct(Mt)],l,0,0)}}),!t.length)return;let h=new fe;h.setAttribute("position",new Ut(t,3)),h.setAttribute("normal",new Ut(e,3)),h.setAttribute("color",new Ut(n,3)),h.setAttribute("wuv",new Ut(s,2)),h.setIndex(r);let u=Oe(new De({vertexColors:!0,roughness:.85,side:Ae}),f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=wuv;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}`)}),d=new he(h,u);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,this.g.add(d)}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let _ of this.lifts){let M=_.c||"",y=M=="cable_car",w=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(M);if(/magic|rope|zip|goods/.test(M))continue;let T=[];if(this.each(_.p,8,(D,N)=>T.push([D,N])),T.length<8)continue;let C=y?60:w?8:12,P=y?22:w?6:11,b=[];for(let D=0;D<T.length;D+=C)b.push(D);b[b.length-1]!=T.length-1&&b.push(T.length-1);let S=b.map(D=>this.base(...T[D])+P),E=[];for(let D=0;D<b.length-1;D++){let N=b[D],H=b[D+1],V=0;for(let K=N;K<=H;K++){let F=(K-N)/(H-N);V=Math.max(V,this.base(...T[K])+5-(S[D]*(1-F)+S[D+1]*F-F*(1-F)*(H-N)*.35))}S[D]+=V*.5,S[D+1]+=V*.6}for(let D=0;D<b.length-1;D++){let N=b[D],H=b[D+1];for(let V=N;V<H;V++){let K=(V-N)/(H-N);E.push(new L(T[V][0],S[D]*(1-K)+S[D+1]*K-K*(1-K)*(H-N)*.35,T[V][1]))}}if(!y){let D=E.length,N=w?3.7:3;for(let H=0;H<6;H++){let V=kn(0,6,H);for(let K of[H,D-1-H]){let F=E[K],j=this.base(F.x,F.z)+N;F.y=j+(F.y-j)*V}}S[0]=this.base(...T[0])+N+.3,S[S.length-1]=this.base(...T[T.length-1])+N+.3}b.forEach((D,N)=>{let H=Math.min(D,T.length-2),V=Math.atan2(T[H+1][0]-T[H][0],T[H+1][1]-T[H][1]),K=this.base(...T[D]);t.push([T[D][0],K,T[D][1],S[N]-K,V,w])});let U=y?4:2.2;for(let D of[-1,1])for(let N=0;N<E.length-1;N++){let H=E[N],V=E[N+1],K=V.x-H.x,F=V.z-H.z,j=Math.hypot(K,F)||1;e.push(H.x+F/j*U*D,H.y,H.z-K/j*U*D,V.x+F/j*U*D,V.y,V.z-K/j*U*D)}w?this.tl.push({path:E,wd:U,len:E.length,n:Math.floor(E.length/2.2)}):this.lf.push({path:E,wd:U,gap:y?1e4:/chair/.test(M)?3:8,cabin:!/chair/.test(M),len:E.length})}if(!t.length)return;let n=Oe(new De({color:8226188,metalness:.7,roughness:.45})),s=new zn(new $n(.28,.45,1,10),n,t.length*2),r=new zn(new Xe(5.4,.35,.5),n,t.length),a=new Ot,o=new _e,l=new L(0,1,0);t.forEach((_,M)=>{o.setFromAxisAngle(l,_[4]);for(let y of[0,1]){let w=_[5]?y?2.55:-2.55:0,T=_[5]?.5:1;a.compose(new L(_[0]+Math.cos(_[4])*w,_[1]+_[3]/2-1+(y&&!_[5]?-500:0),_[2]-Math.sin(_[4])*w),o,new L(T,_[3]+2.4,T)),s.setMatrixAt(M*2+y,a)}a.compose(new L(_[0],_[1]+_[3]+.2,_[2]),o,new L(1,1,1)),r.setMatrixAt(M,a)});for(let _ of[s,r])_.frustumCulled=!1,_.castShadow=!0,this.g.add(_);this.towers=t;let c=new fe;c.setAttribute("position",new Ut(e,3));let h=new Po(c,Oe(new Kr({color:1711392})));h.frustumCulled=!1,this.g.add(h);let u=_=>{let M=[],y=[],w=[],T=[];for(let[P,b]of _){let S=M.length/3,E=new wt(b);M.push(...P.attributes.position.array),y.push(...P.attributes.normal.array);for(let U=0;U<P.attributes.position.count;U++)w.push(E.r,E.g,E.b);for(let U of P.index.array)T.push(U+S)}let C=new fe;return C.setAttribute("position",new Ut(M,3)),C.setAttribute("normal",new Ut(y,3)),C.setAttribute("color",new Ut(w,3)),C.setIndex(T),C},d=(_,M,y,w,T,C)=>new Xe(_,M,y).translate(w,T,C),f=u([[d(.08,1.9,.08,0,-.95,0),3355443],[d(1.75,.75,1.9,0,-3.35,0),12855324],[d(1.7,1,1.85,0,-2.5,0),791576],[d(1.8,.14,1.95,0,-1.95,0),15331058]]),m=u([[d(.09,1.35,.09,0,-.7,0),9080982],[d(.34,.3,.26,0,-.08,0),6120296],[d(2.5,.1,.1,0,-1.38,-.02),9080982],[d(.08,1.35,.08,-1.22,-2,-.05),9080982],[d(.08,1.35,.08,1.22,-2,-.05),9080982],[d(2.4,.1,.52,0,-2.62,.1),1447964],[d(2.4,.62,.09,0,-2.24,-.17),1447964],[d(2.5,.06,.06,0,-2.3,.42),9080982],[d(.06,.06,.62,-1.22,-2.3,.12),9080982],[d(.06,.06,.62,1.22,-2.3,.12),9080982],[d(.05,.62,.05,0,-2.66,.5),9080982],[d(1.5,.05,.05,0,-2.98,.52),9080982]]),g=Oe(new De({vertexColors:!0,roughness:.3,metalness:.2}));this.tl.length&&(this.tb=new zn(u([[d(.05,3.6,.05,0,-1.8,0),15250432],[d(.26,.34,.26,0,-.25,0),2105893],[d(1.15,.07,.07,0,-3.6,0),2105893]]),g,this.tl.reduce((_,M)=>_+M.n*2,0)),this.tb.frustumCulled=!1,this.tb.castShadow=!0,this.g.add(this.tb));let v=0,p=0;for(let _ of this.lf){let M=Math.min(70,Math.max(1,Math.floor(_.len/_.gap)));_.n=M,_.cabin?v+=M*2:p+=M*2}this.cab=new zn(f,g,Math.max(1,v)),this.chr=new zn(m,g,Math.max(1,p));for(let _ of[this.cab,this.chr])_.frustumCulled=!1,_.castShadow=!0,this.g.add(_)}liftPos(t,e,n,s){let r=Xt.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],c=t.path[o+1],h=c.x-l.x,u=c.z-l.z,d=Math.hypot(h,u)||1,f=new L().lerpVectors(l,c,a-o);return f.x+=u/d*t.wd*n,f.z-=h/d*t.wd*n,{p:f,yaw:Math.atan2(h*n,u*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let c=this.liftPos(a,l,o,r),h=c.p.y-(r?3.6:2.55)-t.y;if(c.left<8||h>2.2||h<-2)continue;let u=Math.hypot(c.p.x-t.x,c.p.z-t.z);u<n&&(n=u,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let c=0,h=new Ot,u=new _e,d=new L(0,1,0),f=new L(1,1,1),m=Xt.uTime.value*.42;for(let g of this.tl)for(let v=0;v<g.n;v++)for(let p of[-1,1]){let _=((v/g.n*(g.len-2)+m*p)%(g.len-2)+g.len-2)%(g.len-2),M=_|0,y=g.path[M],w=g.path[M+1],T=w.x-y.x,C=w.z-y.z,P=Math.hypot(T,C)||1,b=new L().lerpVectors(y,w,_-M);b.x+=C/P*g.wd*p,b.z-=T/P*g.wd*p,u.setFromAxisAngle(d,Math.atan2(T*p,C*p)),h.compose(b,u,f),this.tb.setMatrixAt(c++,h)}this.tb.instanceMatrix.needsUpdate=!0}let n=new Ot,s=new _e,r=new L(0,1,0),a=new L(1,1,1),o=new L,l=Xt.uTime.value*.5;for(let c of this.lf)for(let h=0;h<c.n;h++)for(let u of[-1,1]){let d=((h/c.n*(c.len-2)+l*u)%(c.len-2)+c.len-2)%(c.len-2),f=d|0,m=c.path[f],g=c.path[f+1],v=g.x-m.x,p=g.z-m.z,_=Math.hypot(v,p)||1;o.lerpVectors(m,g,d-f),o.x+=p/_*c.wd*u,o.z-=v/_*c.wd*u,s.setFromAxisAngle(r,Math.atan2(v*u,p*u)),n.compose(o,s,a),c.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};var Yd="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",$d=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,el=class extends Fn{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new qe(4,4,{count:2,type:xn,depthBuffer:!1}),this.black=new ji(new Uint8Array([255,255,255,255]),1,1),this.black.needsUpdate=!0;let n=()=>({tD:{value:null},tC:{value:null},P:{value:new Ot},uR:{value:new rt}});this.a=new ze({glslVersion:Yr,depthTest:!1,depthWrite:!1,defines:{AO:e.ao,VOL:e.vol},uniforms:{...n(),...Xt,VI:{value:new Ot},sV:{value:new L},cam:{value:new L},S0:{value:null},S1:{value:null},M0:{value:new Ot},M1:{value:new Ot},uDen:{value:.001},uVC:{value:new wt}},vertexShader:Yd,fragmentShader:$d+`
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
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`}),this.b=new ze({glslVersion:Yr,depthTest:!1,depthWrite:!1,defines:{SSR:e.ssr},uniforms:{...n(),t0:{value:null},t1:{value:null},hR:{value:new rt},uK:{value:1}},vertexShader:Yd,fragmentShader:$d+`
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`}),this.q=new ts(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let l of[r,a])l.tD.value=n.depthTexture,l.tC.value=n.texture,l.P.value.copy(s.projectionMatrix);r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.VI.value.copy(s.matrixWorld),r.cam.value.copy(s.position),r.sV.value.copy(Xt.uSun.value).transformDirection(s.matrixWorldInverse);let o=this.lights;r.S0.value=o[0].shadow.map?.texture||this.black,r.S1.value=o[1].shadow.map?.texture||this.black,r.M0.value.copy(o[0].shadow.matrix),r.M1.value.copy(o[1].shadow.matrix),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.textures[0],a.t1.value=this.rt.textures[1],this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var ru={blending:Hh,blendSrc:Wr,blendDst:qr,blendSrcAlpha:Gh,blendDstAlpha:Wh},Nt=(i,t,e)=>new L(i,t,e),su=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ts=.185,la=.095,yr=[["hips",Nt(0,.9,0),Nt(0,1.12,0),Nt(0,0,1)],["chest",Nt(0,1.12,0),Nt(0,1.46,0),Nt(0,0,1)],["head",Nt(0,1.5,0),Nt(0,1.72,0),Nt(0,0,1)]];for(let i of[1,-1])yr.push(["ua",Nt(Ts*i,1.42,0),Nt((Ts+.2)*i,1.21,0),Nt(0,0,1)],["la",Nt((Ts+.2)*i,1.21,0),Nt((Ts+.385)*i,1.025,.02),Nt(0,0,1)],["ha",Nt((Ts+.385)*i,1.025,.02),Nt((Ts+.47)*i,.94,.03),Nt(0,0,1)],["th",Nt(la*i,.9,0),Nt((la+.025)*i,.5,.02),Nt(0,0,1)],["sh",Nt((la+.025)*i,.5,.02),Nt((la+.03)*i,.1,-.01),Nt(0,0,1)]);var Kd=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new Ot().makeBasis(n,s,e)},J1=yr.map(i=>Kd(i[2].clone().sub(i[1]),i[3]).invert()),jd={};async function Qd(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new fe,l=new Int16Array(t,s+a.p,a.nv*3),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;o.setAttribute("position",new Ee(c,3)),o.setAttribute("normal",new Ee(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new Ee(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new Ee(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new Ee(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new Ee(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}jd[i]=r}))}var il=[1052948,3816771,9278104,15657696,7031349,12159573,8134436,13647914,15239470,15319610,5008188,2050618,2781071,2047898,5913478,14256808],ua={gear:["Skis","Snowboard"],top:["Hoodie","Knit","Tee and thermal"],pants:["Cargo","Denim","Camo","Cord"],head:["Beanie","Helmet","No hat"],eye:["Shades","Goggles","None"],skis:["Black","Stripes","Flame","Wood"]},sl=[{n:"Blackout",top:0,tc:0,ac:3,pants:1,pc:12,head:0,hc:0,eye:0,skis:0},{n:"Woodland",top:0,tc:0,ac:9,pants:2,pc:10,head:0,hc:10,eye:0,skis:0},{n:"Knitwear",top:1,tc:2,ac:3,pants:0,pc:4,head:0,hc:12,eye:2,skis:1},{n:"Skate dad",top:2,tc:1,ac:3,pants:1,pc:13,head:2,hc:4,eye:0,skis:3},{n:"Contest",top:0,tc:7,ac:0,pants:0,pc:0,head:1,hc:3,eye:1,skis:2},{n:"Lavender",top:0,tc:14,ac:3,pants:3,pc:5,head:0,hc:9,eye:0,skis:1}];function Zd(i){let e=i?1.56:1.78,n=[],s=[],r=[],a=[];for(let c=0;c<=44;c++){let h=c/44,u=(h-.47)*e,d=Math.abs(h-.5)*2,f=i?.124+.026*d*d:.053+.013*d*d;f*=Math.pow(su(Math.min(h,1-h)/(i?.13:.075)),.5)*.96+.04;let m=Math.max(0,(h-.84)/.16),g=Math.max(0,(.16-h)/.16),v=.15*Math.pow(m,1.9)+.145*Math.pow(g,1.9)+.012*(1-d*d);for(let[p,_]of[[-1,1],[1,1],[1,-1],[-1,-1]])n.push(p*f,v+(_>0?.014:0),u),r.push(p*.5+.5,_>0?h:-1)}let o=[];for(let c=0;c<44;c++)for(let h=0;h<4;h++){let u=c*4+h,d=c*4+(h+1)%4,f=u+4,m=d+4;a.push(u,f,d,d,f,m)}let l=new fe;return l.setAttribute("position",new Ut(n,3)),l.setAttribute("uv",new Ut(r,2)),l.setIndex(a),l=l.toNonIndexed(),l.computeVertexNormals(),l}var iu=null;function K1(){if(iu)return iu;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),iu=new _s(i)}var Jd=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},ca=class{constructor(t=0,e=!1){let n=jd[e?"rider_lo":"rider"];this.root=new ln,this.bones=yr.map(()=>{let P=new Jr;return this.root.add(P),P});let s=yr.map(P=>new Ot().makeTranslation(-P[1].x,-P[1].y,-P[1].z));this.uj={value:new wt},this.up={value:new wt},this.ua={value:new wt},this.uf={value:0},this.us={value:new rt};let r=Oe(new De({roughness:.8,envMapIntensity:.95}),P=>{Jd(".6",!0,"uniform vec3 cJ,cP,cA;uniform vec2 uSty;uniform sampler2D tBack;")(P),Object.assign(P.uniforms,{cJ:this.uj,cP:this.up,cA:this.ua,uFlap:this.uf,uSty:this.us,tBack:{value:K1()}}),P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   normal=normalize(normal+vec3((b1.xy-.5)*.20+(wv.xy-.5)*.22,0.)+bn*.55*(1.-glove)*smoothstep(9.,2.5,length(vViewPosition)));}`)}),a=this.body=new Ao(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new Eo(this.bones,s),new Ot);let o={value:0},l=(P,b=.5,S=0,E=".25")=>Oe(new De({color:P,roughness:b,metalness:S}),U=>{Jd(E,!1)(U),U.uniforms.uFlap=o}),c=(P,b=.5,S=0)=>Oe(new De({color:P,roughness:b,metalness:S}));this.accent=l(16777215,.55),this.acc2=c(16777215,.35);let h=(P,b,S,E=0,U=0,D=0)=>{let N=new he(b,S);return N.position.set(E,U,D),N.castShadow=!0,N.receiveShadow=!0,P.add(N),N},u=this.head=new ln;this.root.add(u);let d=l(1184534,.55),f=c(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let m=l(16742946,.05,1),g=l(723725,.08,.6);m.envMapIntensity=1.7,g.envMapIntensity=1.4,this.skin=l(12156767,.55,0,".4"),this.hair=l(3810327,.75,0,".5"),this.knit=l(2236962,.95,0,".8");let v=this.hm={};for(let[P,b]of[["face",this.skin],["hair",this.hair],["beanie",this.knit],["helmet",this.helm],["pads",d],["buff",this.buff],["strap",this.accent],["frame",d],["lens",m],["shades",g]])v[P]=h(u,n[P],b);this.flex={value:new rt},this.fv=new rt,this.skis=[],this.boots=[],this.skP=[],this.bdP=[];let p=document.createElement("canvas");p.width=64,p.height=1024,this.cv=p,this.skTex=new _s(p),this.skTex.colorSpace=nn,this.skTex.anisotropy=8,this.flex={value:new rt},this.fv=new rt;let _=Oe(new De({map:this.skTex,roughness:.5}),P=>{P.uniforms.uFx=this.flex,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uFx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}`)}),M=Zd(1),y=Zd(),w=this.boot=l(2303531,.34),T=l(12830925,.28,.95),C=c(12107202,.3,.9);for(let P of[1,-1]){let b=new ln;this.root.add(b);let S=b.children.length;h(b,y,_),h(b,new Xe(.062,.016,.34),f,0,.026,-.01),h(b,new ta(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),h(b,new Xe(.046,.03,.06),f,0,.04,.196),h(b,new Xe(.05,.026,.05),C,0,.066,.15),h(b,new ta(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),h(b,new Xe(.046,.05,.058),f,0,.046,-.196),h(b,new Xe(.03,.018,.085),f,0,.102,-.205).rotation.x=.35;for(let U=S;U<b.children.length;U++)this.skP.push(b.children[U]);if(P>0){this.bdP.push(h(b,M,_));for(let U of[-1,1]){this.bdP.push(h(b,new Xe(.2,.022,.14),f,0,.036,U*.25));let D=h(b,new Bo(.085,.012,6,14,Math.PI*1.15),f,.055,.12,U*.25);D.rotation.set(0,Math.PI/2,.2),this.bdP.push(D)}}let E=new ln;this.root.add(E),h(E,n.shell,w),h(E,n.sole,d),h(E,n.buckle,T),this.boots.push(E),this.skis.push(b)}this.poles=[1,-1].map(()=>{let P=new ln;return this.root.add(P),h(P,new $n(.008,.005,1.12,8).translate(0,-.5,0),C),h(P,new $n(.015,.013,.13,10),f,0,.02,0),h(P,new $n(.043,.03,.012,14),this.acc2,0,-.97,0),P}),this.pose=null,this.setFit(t),this.hv=[Nt(0,0,0),Nt(0,0,0)]}setFit(t){this.bd=t.gear==1;for(let h of this.skP)h.visible=!this.bd;for(let h of this.bdP)h.visible=this.bd;for(let h of this.poles)h.visible=!this.bd;let e=h=>il[h];this.uj.value.set(e(t.tc)),this.up.value.set(e(t.pc)),this.ua.value.set(e(t.ac)),this.us.value.set(t.top,t.pants),this.knit.color.set(e(t.hc)),this.helm.color.set(e(t.hc)),this.hair.color.set(t.head==2?e(t.hc):2890256),this.accent.color.set(e(t.ac)),this.acc2.color.set(2764082),this.buff.color.set(e(t.pc)).lerp(new wt(2236962),.4);let n=this.hm;n.beanie.visible=t.head==0,n.helmet.visible=n.pads.visible=t.head==1,n.hair.visible=t.head!=1,n.buff.visible=t.head==1,n.shades.visible=t.eye==0,n.frame.visible=n.lens.visible=n.strap.visible=t.eye==1;let s=t.head==1?1:t.head==0?.945:.86;n.strap.scale.set(s,1,s),n.strap.position.y=0;let r=this.cv.getContext("2d"),a=64,o=1024,l=(h,u,d)=>{r.fillStyle=d,r.fillRect(0,h,a,u)};l(0,o,"#0c0d0f");let c=(h,u,d=44)=>{r.save(),r.translate(47,u),r.rotate(-Math.PI/2),r.font=`900 ${d}px Fam,Arial`,r.fillStyle=h,r.fillText("FALL LINE",0,0),r.restore()};if(t.skis==0)l(0,60,"#e9e7e0"),l(o-60,60,"#e9e7e0"),c("#e9e7e0",930),r.fillStyle="#e9e7e0",r.beginPath(),r.moveTo(6,190),r.lineTo(26,120),r.lineTo(35,145),r.lineTo(42,130),r.lineTo(58,190),r.lineTo(47,190),r.lineTo(40,162),r.lineTo(33,176),r.lineTo(26,152),r.lineTo(16,190),r.fill();else if(t.skis==1){r.fillStyle="#f2f1ec";for(let h of[6,24,42])r.fillRect(h,0,10,o);l(430,190,"#0c0d0f")}else if(t.skis==2){let h=r.createLinearGradient(0,0,0,420);h.addColorStop(0,"#ffd23f"),h.addColorStop(.5,"#ff5a1f"),h.addColorStop(1,"#0c0d0f"),l(0,420,h),r.fillStyle="#0c0d0f";for(let u=0;u<7;u++)r.beginPath(),r.moveTo(u*11-6,430),r.quadraticCurveTo(u*11+3,250,u*11+1+u%2*4,120+u%3*50),r.quadraticCurveTo(u*11+7,270,u*11+9,430),r.fill();c("#ff5a1f",930)}else{l(0,o,"#b98a55"),r.strokeStyle="#7d5630",r.lineWidth=1.4;for(let h=0;h<13;h++)r.beginPath(),r.moveTo(h*5.4,0),r.bezierCurveTo(h*5.4+9,300,h*5.4-9,640,h*5.4+3,o),r.stroke();c("#2a1a0e",930)}this.skTex.needsUpdate=!0}static P(t={}){return{by:0,abs:0,c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e,n=1/60){let s=this.pose||(this.pose=JSON.parse(JSON.stringify(t))),r=this.pv||(this.pv={}),a=Math.max(1,Math.ceil(n*120)),o=n/a,l=(c,h,u,d,f)=>{let m=h.id,g=c[h.k],v=r[m]||0;for(let p=0;p<a;p++)v+=((u-g)*d*d-2*f*d*v)*o,g+=v*o;r[m]=v,c[h.k]=g};for(let c in t){let h=c=="L"||c=="R"?[15,.52]:c=="tw"||c=="head"?[13,.62]:c=="pl"||c=="pr"?[12,.45]:c=="lx"||c=="fw"||c=="hx"?[17,.72]:null;if(c=="abs"){s.abs=t.abs;continue}if(typeof t[c]=="number")s[c]===void 0&&(s[c]=t[c]),h?l(s,{k:c,id:c},t[c],...h):s[c]+=(t[c]-s[c])*e;else if(t[c].length)for(let u=0;u<t[c].length;u++)h?l(s[c],{k:u,id:c+u},t[c][u],...h):s[c][u]+=(t[c][u]-s[c][u])*e}this.apply(s)}bend(t,e,n){let s=this.flex.value,r=this.fv,a=Math.max(1,Math.ceil(n*240)),o=n/a;for(let l=0;l<a;l++)r.x+=((t-s.x)*1500-r.x*17)*o,r.y+=((e-s.y)*1500-r.y*17)*o,s.x+=r.x*o,s.y+=r.y*o;s.x=su(s.x,-.25,.55),s.y=su(s.y,-.25,.55)}kick(t,e=0){let n=this.pv;n&&(n.L1=(n.L1||0)+t,n.R1=(n.R1||0)+t,n.L2=(n.L2||0)+e,n.R2=(n.R2||0)+e,n.fw=(n.fw||0)-t*.35,n.pl1=(n.pl1||0)+t,n.pr1=(n.pr1||0)+t)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(Kd(n,s).multiply(J1[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let c=a.clone().divideScalar(o||1),h=(n*n-s*s+o*o)/(2*o),u=Math.sqrt(Math.max(0,n*n-h*h)),d=r.clone().addScaledVector(c,-r.dot(c)).normalize();return[t.clone().addScaledVector(c,h).addScaledVector(d,u),e,d]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>Nt(0,0,0).copy(e(r)).add(yr[r][2].clone().sub(yr[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix,l=this.boots[r].matrix,c=this.bd?r?-.08:.08:0;s[13+r]=Nt(0,.17,-.05).applyMatrix4(l),s[15+r]=Nt(0,.09,.115).applyMatrix4(l),s[17+r*2]=Nt(c,.06,this.bd?.74:.86).applyMatrix4(o),s[18+r*2]=Nt(c,.05,this.bd?-.74:-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=g=>e[g].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=Nt(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),c=s(9).sub(s(10)),h=l.clone().cross(o).normalize(),u=c.clone().cross(o).normalize();this.bone(0,r,o,u),this.bone(1,a.clone().multiplyScalar(.37),o,h);let d=s(2).sub(a).normalize();this.bone(2,a,d,h);let f=d.clone().cross(h).normalize(),m=f.clone().cross(d);this.head.position.copy(a).addScaledVector(d,.012),this.head.quaternion.setFromRotationMatrix(new Ot().makeBasis(f,d,m));for(let g=0;g<2;g++){let v=3+g*5,p=s(3+g),_=s(5+g),M=s(7+g),y=s(9+g),w=s(11+g),T=s(13+g),C=s(15+g),P=(F,j)=>{let at=F.clone().normalize(),gt=j.clone().addScaledVector(o,1.7*at.dot(j));return gt.addScaledVector(at,-gt.dot(at))},b=_.clone().sub(p),S=M.clone().sub(_),E=w.clone().sub(y),U=T.clone().sub(w);this.bone(v,p,b,P(b,h)),this.bone(v+1,_,S,P(S,h)),this.bone(v+2,M,S,P(S,h)),this.bone(v+3,y,E,P(E,u)),this.bone(v+4,w,U,P(U,u));let D=(F,j)=>{let at=F.clone().normalize(),gt=j.clone().addScaledVector(at,-j.dot(at)).normalize(),zt=gt.clone().cross(at);return new _e().setFromRotationMatrix(new Ot().makeBasis(zt,gt,at))},N=D(C.clone().sub(T).addScaledVector(w.clone().sub(T).normalize(),.05),w.clone().sub(T)),H=this.boots[g];H.quaternion.copy(N),H.position.copy(T).sub(Nt(0,.17,-.05).applyQuaternion(N));let V=this.skis[g];if(this.bd){let F=s(17).add(s(19)).multiplyScalar(.5),j=s(18).add(s(20)).multiplyScalar(.5),at=s(11).add(s(12)).sub(s(13)).sub(s(14));V.quaternion.copy(D(F.clone().sub(j),at)),V.position.copy(F).lerp(j,.5).sub(Nt(0,.05,0).applyQuaternion(V.quaternion))}else if(t.ej[g]){let F=s(17+g*2),j=s(18+g*2);V.quaternion.copy(D(F.clone().sub(j),Nt(0,1,0))),V.position.copy(F).lerp(j,.52).sub(Nt(0,.02,0).applyQuaternion(V.quaternion))}else V.position.copy(H.position),V.quaternion.copy(N);V.updateMatrix();let K=this.poles[g];K.position.copy(M).addScaledVector(S.normalize(),.07);{let F=Nt(-t.vel.x,0,-t.vel.z);F.length()<.5&&F.copy(h).negate(),F.normalize();let j=t.w.height(e[7+g].x+F.x,e[7+g].z+F.z)+.03-e[7+g].y;F.y=Math.max(-.9,Math.min(.5,j)),K.quaternion.slerp(new _e().setFromUnitVectors(Nt(0,-1,0),F.normalize()),.14)}}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition(Nt(0,0,0)),q:t.getWorldQuaternion(new _e)}))}blend(t,e=t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let n=this.root.quaternion.clone().invert(),s=this.root.position,r=this.bones.length+1,a=t;this.parts().forEach((o,l)=>{let c=l>=r&&l<r+2?e:a,h=this.sn[l],u=h.p.clone().sub(s).applyQuaternion(n),d=n.clone().multiply(h.q);o.position.lerpVectors(u,o.position.clone(),c),o.quaternion.copy(d.slerp(o.quaternion,c))}),t>=1&&e>=1&&(this.sn=null)}apply(t){let e=new Sn,n=new _e,s=this.bd,r=new _e().setFromAxisAngle(Nt(0,1,0),s?-1.28+(t.by||0):0),a=[t.sl,t.sr];for(let m=0;m<2;m++){let g=a[m],v=this.skis[m];v.position.set(g[0],g[1],g[2]),v.rotation.set(g[3],g[4],g[5],"YXZ"),v.updateMatrix(),this.boots[m].position.copy(v.position),this.boots[m].quaternion.copy(v.quaternion)}if(s){let m=v=>(t.sl[v]+t.sr[v])/2,g=this.skis[0];g.position.set(0,Math.min(t.sl[1],t.sr[1])*.5+m(1)*.5,m(2)),g.rotation.set(m(3),m(4),m(5),"YXZ"),g.updateMatrix(),this.skis[1].position.copy(g.position),this.skis[1].quaternion.copy(g.quaternion),this.skis[1].updateMatrix();for(let v=0;v<2;v++){let p=this.boots[v];p.position.copy(Nt(0,.012,v?-.25:.25).applyMatrix4(g.matrix)),p.quaternion.copy(g.quaternion).multiply(n.setFromAxisAngle(Nt(0,1,0),v?-1.72:-1.3))}}for(let m of this.boots)m.updateMatrix();let o=Nt(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz).applyQuaternion(r),l=new _e().setFromEuler(e.set(t.fw*(s?.72:1),t.tw,t.lx*-.5,"YXZ")).premultiply(r),c=new _e().setFromEuler(e.set(t.fw*.55*(s?.72:1),t.tw*.35,t.lx*-.2,"YXZ")).premultiply(r),h=Nt(0,1,0),u=Nt(0,0,1);this.bone(0,o,h.clone().applyQuaternion(c),u.clone().applyQuaternion(c));let d=o.clone().add(Nt(0,.22,0).applyQuaternion(c));this.bone(1,d,h.clone().applyQuaternion(l),u.clone().applyQuaternion(l));let f=d.clone().add(Nt(0,.38,0).applyQuaternion(l));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head+(s?.95:0),t.lx*-.2,"YXZ")).premultiply(r),this.head.position.copy(f).add(Nt(0,.012,.012).applyQuaternion(l)),this.head.quaternion.copy(n),this.bone(2,f,h.clone().applyQuaternion(n),u.clone().applyQuaternion(n));for(let m=0;m<2;m++){let g=m?-1:1,v=3+m*5,p=d.clone().add(Nt(Ts*g,.3,0).applyQuaternion(l)),[_,M]=this.ik(p,s&&!t.abs?Nt(...m?t.R:t.L).applyQuaternion(r):Nt(...m?t.R:t.L),.29,.262,Nt(.75*g,-.6,-.55).applyQuaternion(l)),y=Nt(0,-.4,1).applyQuaternion(l);this.bone(v,p,_.clone().sub(p),y);let w=M.clone().sub(_);this.bone(v+1,_,w,y),this.bone(v+2,M,w,y),this.hv[m].copy(M);let T=o.clone().add(Nt(la*g,0,0).applyQuaternion(c)),C=Nt(0,.17,-.05).applyMatrix4(this.boots[m].matrix),P=Nt(.18*g,.15,1).applyQuaternion(c).add(Nt(0,0,.6).applyQuaternion(this.boots[m].quaternion)),[b,S]=this.ik(T,C,.401,.36,P),E=P.clone();this.bone(v+3,T,b.clone().sub(T),E),this.bone(v+4,b,S.clone().sub(b),E);let U=this.poles[m],D=Nt(...m?t.pr:t.pl).normalize();U.position.copy(M).addScaledVector(w.normalize(),.078),U.quaternion.setFromUnitVectors(Nt(0,-1,0),D)}}},tp=()=>new ze({side:fn,depthWrite:!1,uniforms:{...Xt,cZ:{value:new wt},cM:{value:new wt},cC:{value:new wt(1,1,1)},cH:{value:new wt},cS:{value:new wt},uCl:{value:.5},uStar:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 cZ,cH,cM,cC,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(cH,cM,smoothstep(0.,.26,y)),cZ,smoothstep(.16,.85,y));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+(uStar>0.?0.:smoothstep(.99985,.99993,s)*60.*uDisc));if(uStar>0.){vec3 mx=normalize(cross(uSun,vec3(0.,1.,0.))),my=cross(mx,uSun);vec2 q=vec2(dot(v,mx),dot(v,my))/.034;if(s>.9){float dm=length(q),d2=length(q-vec2(.42,.22));c+=vec3(1.5,1.55,1.7)*smoothstep(1.,.93,dm)*smoothstep(.80,.92,d2)*1.6;}}
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.115,.040)+uTime*.0011).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl+.02,1.13-uCl*.70,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*.7+cM*.3,cC,.72)*1.15+cS*pow(s,10.)*.8;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`}),nl=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3),this.d.fill(0);let n=this.g=new fe;n.setAttribute("position",new Ee(this.p,3).setUsage(ra)),n.setAttribute("dat",new Ee(this.d,3).setUsage(ra)),this.m=new jr(n,new ze({transparent:!0,depthWrite:!1,...ru,uniforms:{...Xt,uAmb:{value:new wt(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:"attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",fragmentShader:"varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}"})),this.m.frustumCulled=!1,t.add(this.m)}emit(t,e,n,s,r,a,o,l){let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=a,this.d[h]=o,this.d[h+1]=o,this.d[h+2]=l}update(t,e=0){for(let n=0;n<this.n*3;n+=3){if(this.d[n]<=0)continue;this.d[n]-=t;let s=this.d[n+2]>.08,r=Math.exp(-(s?2.4:.7)*t);this.v[n]*=r,this.v[n+2]*=r,this.v[n+1]=this.v[n+1]*r-(this.d[n+2]>1?-1.5:s?1.6:8.5)*t,this.d[n+2]>1&&(this.v[n]+=e*1.4*t),this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t}this.g.attributes.position.needsUpdate=this.g.attributes.dat.needsUpdate=!0}};function ep(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new fe;e.setAttribute("position",new Ee(t,3));let n=new jr(e,new ze({transparent:!0,depthWrite:!1,...ru,uniforms:{...Xt,uA:{value:1},uC:{value:new L},uCol:{value:new wt(1,1,1)},uH:{value:800},uV:{value:new L}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.85*smoothstep(1.,.2,d));}"}));return n.frustumCulled=!1,n}var ha=class{constructor(t,e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+2,a+1,a+1,a+2,a+3)}let s=this.g=new fe;s.setAttribute("position",new Ee(this.p,3).setUsage(ra)),s.setAttribute("q",new Ee(this.a,2).setUsage(ra)),s.setIndex(n),this.m=new he(s,new ze({transparent:!0,depthWrite:!1,...ru,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{...Xt,uD:{value:new wt(.42,.56,.8)}},vertexShader:"attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}add(t,e,n,s,r,a,o,l){let c=this.i,h=c*6;this.p.set([t+s*o,e+r*o,n+a*o,t-s*o,e-r*o,n-a*o],h),this.a.set([0,l,1,l],c*4);let u=(c+1)%this.n;this.p.set(this.p.subarray(h,h+6),u*6),this.a[u*4+1]=this.a[u*4+3]=0,this.a[u*4+2]=1,this.i=u==this.n-1?0:u,this.i==0&&(this.a[1]=this.a[3]=0),this.g.attributes.position.needsUpdate=this.g.attributes.q.needsUpdate=!0}reset(){this.a.fill(0),this.p.fill(0),this.g.attributes.q.needsUpdate=!0}};var be=window.FallNative,rl=i=>{let t=Math.abs(i);return t<.16?0:Math.sign(i)*(t-.16)/.84},al=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(be&&be.pad){let e=be.pad();if(e){let n=this.np??={axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:!1,value:0}))},s=e.split(","),r=n.buttons,a=this.bits=+s[6];for(let o=0;o<4;o++)n.axes[o]=+s[o];for(let o=0;o<17;o++)r[o].pressed=!!(r[o].value=a>>o&1);for(let o=6;o<8;o++)r[o].pressed=(r[o].value=+s[o-2])>.2;return n}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return this.bits=t?t.buttons.reduce((e,n,s)=>e|n.pressed<<s,0):0,t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(c=>t[c])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,c=g=>e.buttons[g]?.pressed?1:0,h=g=>e.buttons[g]?.value||0,u=rl(l[0]||0),d=-rl(l[1]||0),f=rl(l[2]||0),m=-rl(l[3]||0);(Math.abs(u)+Math.abs(d)+Math.abs(f)+Math.abs(m)>.1||e.buttons.some(g=>g.pressed))&&(this.kind="pad"),(u||d)&&(a.lx=u,a.ly=d),(f||m)&&(a.rx=f,a.ry=m),a.lt=Math.max(a.lt,h(6)),a.rt=Math.max(a.rt,h(7)),a.lb|=c(4),a.rb|=c(5),a.a|=c(0),a.b|=c(1),a.x|=c(2),a.y|=c(3),a.resp|=c(3),a.start|=c(9),a.f4|=c(8),a.r3|=c(11)&!c(10),a.up|=c(12),a.down|=c(13),a.left|=c(14),a.right|=c(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let c=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=c&&this.prev[l]!==c?c:0,this.prev[l]=c}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,c=0;s.addEventListener("pointerdown",u=>{o==null&&(this.kind="touch",o=u.pointerId,s.setPointerCapture(o),l=u.clientX,c=u.clientY,r.style.left=l+"px",r.style.top=c+"px",r.style.opacity=1)}),s.addEventListener("pointermove",u=>{if(u.pointerId!=o)return;let d=(u.clientX-l)/54,f=(u.clientY-c)/54,m=Math.hypot(d,f);m>1&&(d/=m,f/=m),e[n+"x"]=Math.abs(d)<.12?0:d,e[n+"y"]=Math.abs(f)<.16?0:-f,a.style.transform=`translate(${d*38}px,${f*38}px)`});let h=u=>{u.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},ol=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(be&&be.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",be&&be.send?be.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},ll=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,c,h)=>{let u=e.createBufferSource();u.buffer=n,u.loop=!0,u.start(0,Math.random()*2);let d=e.createBiquadFilter();d.type=l,d.frequency.value=c,d.Q.value=h;let f=e.createGain();return f.gain.value=0,u.connect(d).connect(f).connect(this.m),{f:d.frequency,g:f.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(h,u)=>h.setTargetAtTime(u,a,.06),l=this.on?1:0,c=Math.min(t/32,1);o(this.wind.f,260+c*900),o(this.wind.g,l*(.02+c*c*.42)),o(this.gl.f,300+c*1500),o(this.gl.g,l*(e?c*.32:0)),o(this.edge.f,1700+c*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],c=(u,d,f,m,g,v=0)=>{let p=t.createOscillator(),_=t.createBiquadFilter(),M=t.createGain();p.type=u,p.frequency.value=d,p.detune.value=v,_.type="lowpass",_.frequency.setValueAtTime(g,r),_.frequency.exponentialRampToValueAtTime(Math.max(90,g*.3),r+m),M.gain.setValueAtTime(0,r),M.gain.linearRampToValueAtTime(f,r+.008),M.gain.exponentialRampToValueAtTime(8e-4,r+m),p.connect(_).connect(M).connect(this.mg),p.start(r),p.stop(r+m+.02)},h=(u,d,f,m)=>{let g=t.createBufferSource(),v=t.createBiquadFilter(),p=t.createGain();g.buffer=this.n,v.type=u,v.frequency.value=d,p.gain.setValueAtTime(f,r),p.gain.exponentialRampToValueAtTime(8e-4,r+m),g.connect(v).connect(p).connect(this.mg),g.start(r,Math.random()*2),g.stop(r+m+.02)};if(a%4==0||e>.6&&a==14){let u=t.createOscillator(),d=t.createGain();u.frequency.setValueAtTime(140,r),u.frequency.exponentialRampToValueAtTime(42,r+.11),d.gain.setValueAtTime(.95,r),d.gain.exponentialRampToValueAtTime(.001,r+.26),u.connect(d).connect(this.mg),u.start(r),u.stop(r+.28)}if((a==4||a==12)&&h("bandpass",1900,.42,.17),(a%2==0||e>.45)&&h("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&c("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let u of l)for(let d of[-7,7])c("sawtooth",n(u+24),.034,1.85,700+e*1600,d);if(e>.22){let u=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&c("square",n(u+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}ui(t){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;for(let[s,r,a]of t?[[520,.09,.1],[780,.14,.08]]:[[1250,.035,.035]]){let o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*(t?1.5:.8),n+r),l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(8e-4,n+r),o.connect(l).connect(this.m),o.start(n),o.stop(n+r+.02)}}hit(t=1,e=260){if(!this.c||!this.on||document.body.dataset.v=="menu")return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var j1=[30,48,50,60,72,75,90,120,144,165,240],np=i=>{let t=Float64Array.from(i).sort();return t[t.length>>1]||0},cl=class{constructor(t=60){this.d=new Float64Array(24),this.n=0,this.last=0,this.lastF=0,this.want=60,this.hz=t,this.miss=0}set hz(t){this._hz=j1.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e,60),this.plan()}get hz(){return this._hz}plan(){this.div=Math.max(1,Math.floor(this._hz/(this.want*.97))),this.step=this.div/this._hz}aim(t){this.want=t,this.plan()}tick(t){let e=t-this.last;if(this.last=t,e>2&&e<60&&(this.d[this.n++%24]=e,this.n%24==0)){let o=Float64Array.from(this.d).sort(),l=1e3/o[5];o[8]-o[3]<1.2&&Math.abs(l-this._hz)>this._hz*.12?((l>this._hz||this.idle>6)&&(this.sure=(this.sure||0)+1),this.sure>1&&(this.hz=l,this.sure=0)):this.sure=0,this.idle=0}let n=t-this.lastF,s=1e3/this._hz;if(n<(this.div-.5)*s)return this.idle=(this.idle||0)+1,0;this.lastF=t,this.gap=n;let r=Math.round(n/s),a=Math.abs(n-r*s)<s*.22?r*1e3/this._hz:n;return Math.min(.05,a/1e3)}};function ip(i,t=720,e=!0,n=!0){let s=Math.min(1,t/i),r=Math.max(s,.92),a=Math.max(s,.86),o=[{s:1,L:e,B:n},{s:r,L:e,B:n},{s:r,L:!1,B:n},{s:a,L:!1,B:!1},{s,L:!1,B:!1}];return o.filter((l,c)=>!c||JSON.stringify(l)!=JSON.stringify(o[c-1]))}var Q1=36,hl=class{constructor(t,{lv:e=0,cpu:n=0,ban:s=99,fast:r=!0}={}){this.n=t,this.lv=Math.max(0,Math.min(t-1,e)),this.cpu=n,this.top=0,s<99&&(this.top=Math.min(s,this.lv)),this.fast=r,this.w=[],this.g=[],this.c=[],this.hold=12,this.t=0,this.good=0,this.since=0,this.heat=0,this.slow=0,this.rose=!1}reset(t=12){this.w.length=this.g.length=this.c.length=this.t=0,this.hold=t}frame(t,e,n,s){if(this.hold>0)return this.hold--,null;if(t<=120)this.slow=0;else if(++this.slow<5)return null;if(this.t+=t,this.w.push(t),this.c.push(s),n>0&&this.g.push(n),this.since+=t,this.w.length<Q1&&(this.t<900||this.w.length<8))return null;let r=this.w.filter(h=>h>e*1.35).length/this.w.length,a=this.t,o=this.g.length>5?np(this.g):0,l=np(this.c);this.stat={miss:r,G:o,C:l},this.w.length=this.g.length=this.c.length=this.t=0;let c=l>e*.72&&(!o||o<e*.8);if(r>.28||o>e*.97){if(this.good=0,e<10)return this.fast=!1,this.set("rate60");if(c&&this.cpu<2)return this.cpu++,this.set("cpu");if(c&&o)return null;if(this.lv>=this.n-1)return this.cpu<2?(this.cpu++,this.set("cpu")):null;let h=!this.rose&&(o>e*1.5||!o&&r>.9)?2:1;return this.top=Math.max(this.top,Math.min(this.n-1,this.lv+1)),this.rose=!1,this.lv=Math.min(this.n-1,this.lv+h),this.set("level")}return r>.06?(this.good=0,null):(this.good+=a,this.good>8e3&&(this.rose=!1),this.heat>=3?null:this.lv>this.top&&(o?o<e*.6&&this.good>4e3:this.good>25e3)?(this.good=0,this.rose=!0,this.lv--,this.set("level")):this.fast&&e>15&&this.lv==0&&this.cpu==0&&o>0&&o<5.2&&l<4.2&&this.good>8e3?(this.good=0,this.set("rate120")):null)}set(t){return this.reset(24),this.since=0,t}save(){return{lv:this.lv,cpu:this.cpu,ban:this.top,fast:this.fast}}};Math.hypot=function(i=0,t=0,e=0){let n=arguments.length;if(n<4)return Math.sqrt(i*i+t*t+e*e);let s=0;for(let r=0;r<n;r++)s+=arguments[r]*arguments[r];return Math.sqrt(s)};var _r=[],fa=i=>{i=String(i).slice(0,220),_r[_r.length-1]!=i&&_r.push(i),_r.length>6&&_r.shift()};addEventListener("error",i=>fa(`${i.message} @${i.lineno}:${i.colno}`));addEventListener("unhandledrejection",i=>fa(i.reason?.stack||i.reason));var sp=i=>{let t=i.getExtension("WEBGL_debug_renderer_info");return String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)).replace(/ANGLE \((.*)\)/,"$1")},rp=i=>{let t=/Adreno[^0-9]*(\d)(\d)/.exec(i);return t?t[1]>=7?0:t[1]==6&&t[2]>=5?2:3:/Mali-G(6|5|3)|Mali-T|PowerVR/.test(i)?3:0},ul=class{constructor(t){this.gl=t,this.x=t.getExtension("EXT_disjoint_timer_query_webgl2"),this.free=[],this.wait=[],this.ms=0,this.n=0}begin(){if(!this.x||this.wait.length>5)return;let t=this.free.pop()||this.gl.createQuery();this.gl.beginQuery(this.x.TIME_ELAPSED_EXT,t),this.on=t}end(){if(!this.x)return 0;let t=this.gl;this.on&&(t.endQuery(this.x.TIME_ELAPSED_EXT),this.wait.push(this.on),this.on=null);let e=0;for(;this.wait.length&&t.getQueryParameter(this.wait[0],t.QUERY_RESULT_AVAILABLE);){let n=this.wait.shift(),s=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;this.free.push(n),s>.05&&s<1e3&&!t.getParameter(this.x.GPU_DISJOINT_EXT)&&(e=this.ms=s)}return this.wait.length>5&&++this.n>300&&(this.x=null,this.ms=0),e}};function ap(i,t){let e=i.renderTarget1,n=i.renderTarget2,s=i.render,r=t.getContext();e.samples=0,e.depthBuffer=!1,e.depthTexture&&(e.depthTexture.dispose(),e.depthTexture=null),i.render=function(l){this.readBuffer=n,this.writeBuffer=e,s.call(this,l)};let a=i.passes[0],o=a.render;a.render=function(l,c,h,...u){o.call(this,l,c,h,...u);let d=i.passes.find((m,g)=>g&&m.enabled),f=n.samples>0&&d?.needsSwap&&t.properties.get(n).__webglMultisampledFramebuffer;f&&(t.state.bindFramebuffer(r.READ_FRAMEBUFFER,f),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT]),t.state.bindFramebuffer(r.READ_FRAMEBUFFER,null))}}var ty={};function au(i){i.traverse(t=>{if(!t.isMesh||!t.castShadow||t.customDepthMaterial||Array.isArray(t.material))return;let e=t.material;if(e.alphaTest>0||e.displacementMap||e.map||e.alphaMap||t.geometry.morphAttributes.position)return;let n=t.isInstancedMesh?t.instanceColor?"ic":"i":t.isSkinnedMesh?"s":t.isBatchedMesh?null:"m";!n||n=="m"||(t.customDepthMaterial=ty[n+e.side]??=new Ki({depthPacking:dr}))})}async function op(i,t,e,n){au(t);let s=(o,l)=>Promise.race([o,new Promise(c=>setTimeout(c,l))]);try{await s(i.compileAsync(t,e),9e3)}catch(o){fa(o)}let r=[];t.traverse(o=>{o.isLight||o.isCamera||(r.push([o,o.visible,o.frustumCulled]),o.visible=!0,o.frustumCulled=!1)});try{n()}finally{for(let[o,l,c]of r)o.visible=l,o.frustumCulled=c}let a=i.getContext();for(let o of i.info.programs||[])a.getProgramParameter(o.program,a.LINK_STATUS)===!1&&fa(`shader ${o.name}: ${a.getProgramInfoLog(o.program)}`);await new Promise(o=>setTimeout(o,60))}function lp(i){i.addEventListener("webglcontextlost",t=>{t.preventDefault();let e=[];try{e=JSON.parse(sessionStorage.getItem("fl.lost")||"[]").filter(s=>Date.now()-s<12e4),e.push(Date.now()),sessionStorage.setItem("fl.lost",JSON.stringify(e))}catch{}if(fa(`GPU context lost (${e.length})`),e.length>3)return da.show(!0);let n=()=>{if(document.hidden)return document.addEventListener("visibilitychange",n,{once:!0});let s=new URL(location.href);e.length>1&&s.searchParams.set("safe",1),location.replace(s)};setTimeout(n,400)})}var da={el:null,on:!1,held:0,show(i=!this.on){this.on=i,this.el||(this.el=document.body.appendChild(document.createElement("pre")),this.el.style.cssText="position:fixed;left:0;top:0;right:0;margin:0;padding:10px 14px;z-index:99;pointer-events:none;white-space:pre-wrap;color:#fff;background:#000c;font:12px/1.35 monospace"),this.el.hidden=!i,this.t=0},tick(i,t,e){let n=t>>10&t>>11&1;if(this.held=n?this.held+i:0,this.held>2&&(this.held=-1e9,this.show()),!this.on||(this.t-=i)>0)return;this.t=.25;let s=e();try{s+=be?.diag?be.diag():[...navigator.getGamepads?.()||[]].filter(Boolean).map(r=>`${r.id} ${r.mapping} axes ${r.axes.map(a=>a.toFixed(2)).join(" ")} keys ${r.buttons.map((a,o)=>a.value?o+":"+a.value.toFixed(2):"").join(" ")}`).join(`
`)+`
${navigator.userAgent}
`}catch(r){s+=r+`
`}this.el.textContent=s+_r.map(r=>"! "+r).join(`
`)}};addEventListener("keydown",i=>i.code=="F8"&&da.show());var cp=()=>new L,Mr=30,ey=Mr*40,fl=class{constructor(t){this.sk=t,this.f=[],this.acc=0,this.tp=cp(),this.tq=new _e,this.keys=[]}clear(){this.f=[],this.keys=[]}rec(t,e){if(this.acc+=t,this.acc<1/Mr)return;this.acc=Math.min(this.acc-1/Mr,1/Mr);let n=this.sk,s=n.parts(),r=new Float32Array(s.length*7);n.root.updateMatrixWorld(!0),s.forEach((a,o)=>{a.getWorldPosition(this.tp).toArray(r,o*7),a.getWorldQuaternion(this.tq).toArray(r,o*7+3)}),this.f.push({a:r,fx:[n.flex.value.x,n.flex.value.y],...e}),this.f.length>ey&&this.f.shift()}get len(){return Math.max(0,(this.f.length-1)/Mr)}show(t){let e=this.f.length;if(!e)return null;let n=Math.max(0,Math.min(e-1.001,t*Mr)),s=n|0,r=n-s,a=this.f[s],o=this.f[Math.min(e-1,s+1)],l=this.sk,c=l.parts(),h=new _e,u=cp(),d=Math.hypot(a.p[0]-o.p[0],a.p[2]-o.p[2])>4;l.root.position.set(0,0,0),l.root.quaternion.identity(),c.forEach((m,g)=>{m.position.fromArray(a.a,g*7),m.quaternion.fromArray(a.a,g*7+3),d||(m.position.lerp(u.fromArray(o.a,g*7),r),m.quaternion.slerp(h.fromArray(o.a,g*7+3),r))}),l.flex.value.set(a.fx[0]+(o.fx[0]-a.fx[0])*r,a.fx[1]+(o.fx[1]-a.fx[1])*r);let f=(m,g)=>d?m.slice():m.map((v,p)=>v+(g[p]-v)*r);return{...a,p:f(a.p,o.p),v:f(a.v,o.v)}}addKey(t,e){this.keys=this.keys.filter(n=>Math.abs(n.t-t)>.15),this.keys.push({t,p:e.position.clone(),q:e.quaternion.clone(),f:e.fov}),this.keys.sort((n,s)=>n.t-s.t)}path(t,e){let n=this.keys;if(!n.length)return!1;let s=0;for(;s<n.length-1&&n[s+1].t<=t;)s++;let r=n[s],a=n[Math.min(n.length-1,s+1)],o=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+2)];if(r==a||t<=r.t)return e.position.copy(r.p),e.quaternion.copy(r.q),e.fov=r.f,!0;let c=(t-r.t)/(a.t-r.t),h=c*c,u=h*c,d=m=>.5*(2*r.p[m]+(a.p[m]-o.p[m])*c+(2*o.p[m]-5*r.p[m]+4*a.p[m]-l.p[m])*h+(3*r.p[m]-o.p[m]-3*a.p[m]+l.p[m])*u),f=h*(3-2*c);return e.position.set(d("x"),d("y"),d("z")),e.quaternion.slerpQuaternions(r.q,a.q,f),e.fov=r.f+(a.f-r.f)*f,!0}};var ou=(i=0,t=0,e=0)=>new L(i,t,e),ny=(i,t=0,e=1)=>i<t?t:i>e?e:i;var lu=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],hp=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],up=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),iy=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],dp=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),pp=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],cu=dp,hu=pp,sy=[[5,0,.24],[6,0,.24],[7,0,.2],[8,0,.2],[7,2,.17],[8,2,.17],[11,1,.36],[12,1,.36],[11,2,.27],[12,2,.27],[13,14,.17],[11,12,.16],[13,0,.3],[14,0,.3],[7,8,.1],[5,1,.24],[6,1,.24]].map(i=>[i[0],i[1],i[2],9,.8]),fp={air:{ha:[.62,.62,.22],el:[.44,.54,-.02],kn:[.17,-.3,.24],ft:[.2,-.62,.02]},brace:{ha:[.2,.62,.52],el:[.34,.42,.22],kn:[.15,-.2,.34],ft:[.15,-.48,.1]},curl:{ha:[.12,.62,.3],el:[.27,.38,.24],kn:[.12,.1,.38],ft:[.12,-.22,.22]},slide:{ha:[.66,.52,.16],el:[.44,.44,.04],kn:[.22,-.34,.18],ft:[.3,-.68,.02]}},dl=class{constructor(t){this.w=t,this.k=1,this.p=lu.map(()=>ou()),this.o=lu.map(()=>ou()),this.on=!1,this.hits=[],this.pose=JSON.parse(JSON.stringify(fp.air))}start(t,e,n,s,r){let a=(c,h)=>t[c].distanceTo(t[h]);if(r){let c=(h,u,d=1)=>[h,u,a(h,u),a(h,u),d];cu=[c(17,18),c(19,20),c(17,19),c(18,20),c(17,20),c(18,19)],hu=[c(13,17),c(13,18),c(15,17,.8),c(14,19),c(14,20),c(16,19,.8),c(13,19),c(14,18)]}else cu=dp,hu=pp;this.bd=r;let o=t[0];t.forEach((c,h)=>{this.p[h].copy(c);let u=c.clone().sub(o),d=e.clone().add(n.clone().cross(u));this.o[h].copy(c).addScaledVector(d,-1/120)}),this.ej=[!1,!1],this.hard=s,this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.touch=0,this.first=0,this.air=0,this.seed=Math.random()*9;let l=o;this.rails=this.w.rails.filter(c=>c.pts.some(h=>Math.abs(h[0]-l.x)<26&&Math.abs(h[2]-l.z)<34))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],c=l.x-o.x,h=l.y-o.y,u=l.z-o.z,d=Math.hypot(c,h,u)||1e-5,f=d<s?s:d>r?r:d;if(f==d)return;let m=hp[e],g=hp[n],v=(d-f)/d*a/(m+g);o.x+=c*v*m,o.y+=h*v*m,o.z+=u*v*m,l.x-=c*v*g,l.y-=h*v*g,l.z-=u*v*g}frame(){let t=this.p,e=t[1].clone().sub(t[0]).normalize(),n=t[9].clone().sub(t[10]);return n.addScaledVector(e,-n.dot(e)).normalize(),{u:e,s:n,f:n.clone().cross(e)}}muscles(t){let e=this.p,n=this.vel.length(),s=this.om||0,r=this.touch<=0?s>5?"curl":this.t<.12?"air":"brace":n>3.2?s>4.5?"curl":"slide":null,a=this.frame();if(r){let h=fp[r],u=1-Math.exp(-7*t);for(let d in h)for(let f=0;f<3;f++)this.pose[d][f]+=(h[d][f]-this.pose[d][f])*u}let o=(r?this.touch>0?.02:.03:.004*Math.max(0,1-this.rest))*this.k*Math.max(.25,1-this.hurt*.55);if(o<=0)return;let l=this.t*9+this.seed;for(let[h,u,d]of[["ha",7,8],["el",5,6],["kn",11,12],["ft",13,14]])for(let f=0;f<2;f++){let m=f?d:u,g=f?-1:1,v=this.pose[h],p=h=="ha"||h=="el",_=this.touch<=0&&p?Math.sin(l+(f?2.6:0))*.22:this.touch>0&&n>3?Math.sin(l*.8+f*2+(p?0:1.6))*.1:0,M=v[0]*g,y=v[1]+_,w=v[2]+(this.touch<=0&&p?Math.cos(l+(f?2.6:0))*.22:_*.6),T=e[0].clone().addScaledVector(a.s,M).addScaledVector(a.u,y).addScaledVector(a.f,w),C=T.sub(e[m]),P=C.length();P>.5&&C.multiplyScalar(.5/P),e[m].addScaledVector(C,o);let b=h=="ha"||h=="el"?1:0;e[b].addScaledVector(C,-o*.28)}let c=e[1].clone().addScaledVector(a.u,.185).addScaledVector(a.f,.05).sub(e[2]);e[2].addScaledVector(c,.05*(.35+.65*this.k))}spine(){let t=this.p,e=this.frame(),n=t[3].clone().sub(t[4]);n.addScaledVector(e.u,-n.dot(e.u));let s=n.dot(e.s),r=n.dot(e.f),a=Math.atan2(r,s),o=.62;if(Math.abs(a)>o){let h=(Math.abs(a)-o)*Math.sign(a)*.35,u=.185;for(let[d,f]of[[3,1],[4,-1]]){let m=e.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.f,Math.sin(a)),g=m.clone().applyAxisAngle(e.u,h).sub(m);t[d].addScaledVector(g,f*u)}for(let[d,f]of[[9,1],[10,-1]])t[d].addScaledVector(e.f,f*h*.05)}let l=t[11].clone().add(t[12]).multiplyScalar(.5).sub(t[0]),c=l.dot(e.f);if(c<-.1){let h=(-.1-c)*.35;t[11].addScaledVector(e.f,h),t[12].addScaledVector(e.f,h),t[0].addScaledVector(e.f,-h*.5)}}step(t,e){this.t+=t;let n=this.p,s=this.o;this.hits.length=0;let r=this.up0||ou(0,1,0);for(let l=0;l<n.length;l++){let c=n[l],h=s[l],u=(c.x-h.x)*.9993,d=(c.y-h.y)*.9993,f=(c.z-h.z)*.9993,m=Math.hypot(u,d,f);m>.36&&(u*=.36/m,d*=.36/m,f*=.36/m),h.copy(c),c.x+=u,c.y+=d-e*t*t,c.z+=f}this.hurt=Math.max(0,(this.hurt||0)-t*.7),this.touch-=t,this.muscles(t);for(let l=0;l<10;l++){for(let h of up)this.con(h);for(let h of iy)this.con(h);for(let h of sy)this.con(h);for(let h of cu)this.con(h);hu.forEach((h,u)=>{let d=u<3||u==6?0:1;(this.bd||!this.ej[d])&&this.con(h)}),this.spine();let c=this.frame();for(let[h,u,d,f]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let m=(n[h].x+n[d].x)/2,g=(n[h].y+n[d].y)/2,v=(n[h].z+n[d].z)/2,p=(n[u].x-m)*c.f.x+(n[u].y-g)*c.f.y+(n[u].z-v)*c.f.z-(f>0?.02:0);if(p*f<0){let _=-p*.5;n[u].addScaledVector(c.f,_),n[h].addScaledVector(c.f,-_*.4),n[d].addScaledVector(c.f,-_*.4)}}(l%3==2||l==9)&&this.collide()}for(let l of up)this.con(l);this.imp>2.5&&(this.hurt=Math.min(1,Math.max(this.hurt,this.imp/13))),this.touch>0&&!this.first&&(this.first=this.t),this.vel.set(n[0].x-s[0].x,n[0].y-s[0].y,n[0].z-s[0].z).divideScalar(t);let a=this.frame();this.om=(this.om||0)*.9+.1*Math.min(20,r.angleTo(a.u)/t),this.up0=a.u;let o=0;for(let l=0;l<17;l++)o+=n[l].distanceTo(s[l]);this.rest=o/17/t<.5?this.rest+t:0}collide(){let t=this.w,e=this.p,n=this.o,s=Math.hypot(e[0].x-n[0].x,e[0].z-n[0].z)*120;for(let r=0;r<e.length;r++){let a=e[r],o=n[r],l=lu[r],c=t.height(a.x,a.z)+l;if(a.y<c){let u=-(t.height(a.x+.25,a.z)-t.height(a.x-.25,a.z))/.5,d=-(t.height(a.x,a.z+.25)-t.height(a.x,a.z-.25))/(2*.25),f=1/Math.hypot(u,1,d),m=(c-a.y)*f,g=u*f,v=f,p=d*f,_=a.x-o.x,M=a.y-o.y,y=a.z-o.z,w=_*g+M*v+y*p;if(r<17&&(this.touch=.1,-w*120>1.4?(this.imp=Math.max(this.imp,-w*120),this.hits.push([a.x,c-l,a.z,-w*120])):this.hits.push([a.x,c-l,a.z,0])),this.hard&&!this.bd&&-w*120>4.2)for(let N=0;N<2;N++)(r==13+N||r==15+N||r==17+N*2||r==18+N*2)&&!this.ej[N]&&(this.ej[N]=!0,this.pop=1);if(m>.04){let N=m-.04;o.x+=g*N,o.y+=v*N,o.z+=p*N}a.x+=g*m,a.y+=v*m,a.z+=p*m;let T=_-g*w,C=M-v*w,P=y-p*w,b=Math.hypot(T,C,P)||1e-6,S=r>16,E=r>12&&r<17,U=S?.035:E?.62:r==2?.22:r==7||r==8?.5:s>7?.24:.44,D=Math.min(1,(Math.max(0,-w)*U*1.5+m*U*.9)/b);o.x+=T*D+g*w*.9,o.y+=C*D+v*w*.9,o.z+=P*D+p*w*.9}if(r<17){let h=t.hitTree(a.x,a.y,a.z,.22+l);if(h){let u=Math.hypot(...h)||1,d=.22+l-u;a.x-=h[0]/u*d,a.z-=h[1]/u*d;let f=((a.x-o.x)*h[0]+(a.z-o.z)*h[1])/u;f>.02&&(this.imp=Math.max(this.imp,f*120),o.x+=h[0]/u*f*.92,o.z+=h[1]/u*f*.92)}for(let u of this.rails)for(let d=1;d<u.pts.length;d++){let f=u.pts[d-1],m=u.pts[d],g=m[0]-f[0],v=m[1]-f[1],p=m[2]-f[2],_=ny(((a.x-f[0])*g+(a.y-f[1])*v+(a.z-f[2])*p)/(g*g+v*v+p*p)),M=a.x-f[0]-g*_,y=a.y-f[1]-v*_,w=a.z-f[2]-p*_,T=Math.hypot(M,y,w),C=l+.09+(u.w>.3?.2:0);if(T<C&&T>1e-4){let P=(C-T)/T,b=((a.x-o.x)*M+(a.y-o.y)*y+(a.z-o.z)*w)/T;a.x+=M*P,a.y+=y*P,a.z+=w*P,b<0&&(this.imp=Math.max(this.imp,-b*120),o.x+=M/T*b*.85,o.y+=y/T*b*.85,o.z+=w/T*b*.85)}}if(r<3){let u=t.hitHouse(a.x,a.y,a.z);if(u){for(let d of e)d.x-=u[0]*.002,d.z-=u[1]*.002;o.copy(a)}}}}}};var wn=(i,t,e,n,s,r,a)=>({k:"jump",x:i,z:t,R:e,h:n,T:s,Ld:r,w:a}),Et=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),sn=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),On={cloudline:{n:"Cloudline Park",d:"Three jump lines, rail garden, superpipe",time:"cycle",sc:[...sn(-112,-385,8,100,(i,t)=>wn(i,t,7,1.5,8,19,7)),...sn(-70,-370,6,128,(i,t)=>wn(i,t,10,2.5,13,25,8)),...sn(-18,-330,4,198,(i,t)=>wn(i,t,16,4.6,24,40,11)),{k:"pipe",x:112,z0:-330,z1:-60},{k:"dome",x:112,z:30,r:13,h:2.6},{k:"roller",x:112,z:90,w:16,h:1.5,len:16},{k:"roller",x:112,z:120,w:16,h:1.7,len:16},{k:"cone",x:46,z:94,r:7,h:2.2},{k:"cone",x:58,z:-121,r:5.5,h:1.6},...sn(84,-20,2,110,(i,t)=>({k:"cone",x:i,z:t,r:8,h:3.4})),{k:"dome",x:-40,z:420,r:18,h:3.6},{k:"dome",x:30,z:440,r:14,h:2.8}],rails:[Et("box",34,-400,9),Et("box",58,-400,12),Et("rail",34,-350,11),Et("flatdown",58,-350,13),Et("kink",34,-298,15),Et("rainbow",58,-298,11,{A:1.5}),Et("s",34,-242,14),Et("up",58,-242,12),Et("kink",34,-186,18),Et("box",58,-186,10,{h:.7}),Et("rail",34,-128,20),Et("rainbow",58,-128,14,{A:2.1}),Et("flatdown",34,-64,17),Et("ledge",58,-64,14),Et("kink",34,8,22),Et("s",58,8,18),Et("rainbow",46,85,18,{A:2.7}),Et("rail",34,150,24),Et("kink",58,150,20),Et("ledge",112,180,16),Et("rail",100,240,14),Et("rainbow",124,240,12,{A:1.6}),Et("box",5,330,16),Et("kink",46,240,18),Et("rainbow",46,320,14,{A:1.8}),...sn(12,-392,9,82,(i,t,e)=>Et(["rail","flatdown","rainbow","box","kink","up","rail","s","rainbow"][e],i,t,12+e%3*3,{A:1.3+e%3*.4})),...sn(82,150,3,80,(i,t,e)=>Et(["s","flatdown","rainbow"][e],i,t,14,{A:2}))],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["XL line",-18,-425,74],["Rail garden",46,-440,34],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[14,-380],[14,-300],[74,-340],[74,-180],[14,-160],[14,-60],[74,-60],[74,60],[14,90],[14,190],[74,200],[74,300],[-92,-330],[-92,-200],[-92,-80],[-92,40],[-92,160],[-92,260],[96,-280],[96,-200],[96,-110]],b:[[-148,-452,14,10,.2,5],[140,452,20,12,-.2,6],[-128,455,13,10,.3,5],[96,470,12,9,.1,5]]},crown:{n:"Crown Slopestyle",d:"Contest course: rails, giant kickers, pipe finish",time:"teal",sc:[...[-215,-55,110].flatMap(i=>[wn(-40,i,11,2.9,15,29,9),wn(2,i,16,4.4,23,40,11),wn(48,i,19,5.5,30,48,12)]),{k:"pipe",x:0,z0:275,z1:500},{k:"cone",x:-52,z:235,r:11,h:4},{k:"cone",x:54,z:240,r:11,h:4}],rails:[Et("flatdown",-36,-455,16),Et("rainbow",0,-455,18,{A:2.4}),Et("kink",36,-455,19),Et("box",-18,-455,14),Et("rail",18,-455,16),Et("up",-36,-385,17),Et("s",0,-385,20),Et("flatdown",36,-385,18),Et("ledge",18,-385,15),Et("rail",-18,-385,18),Et("kink",-36,-318,24),Et("rail",0,-318,26),Et("rainbow",36,-318,22,{A:3.2}),Et("box",18,-318,16,{h:.75}),Et("log",-18,-318,16)],spots:[["Course start",0,-505,30],["Kicker row, medium",-40,-275,52],["Kicker row, big",2,-285,64],["Kicker row, giant",48,-290,74],["Pipe finish",0,215,46]],lifts:[["chair_lift",[[-94,500],[-94,-510]]]],lamps:[-440,-340,-240,-130,-20,90,200,310,420].flatMap(i=>[[-72,i],[80,i+30]]),b:[[-60,-528,16,9,.1,5],[62,-532,14,9,-.15,5],[70,520,22,12,.1,6]]},ridge:{n:"Wolf Ridge",d:"Natural gully, spines, cliffs, tight trees",time:"violet",sc:[...sn(0,-420,7,140,(i,t,e)=>({k:"cliff",x:[-70,62,-64,78,-82,58,-70][e],z:t,w:[26,30,24,32,28,30,34][e],h:[2.8,3.8,4.6,5.2,3.6,6,7.2][e],run:22})),...sn(0,-470,22,46,(i,t,e)=>({k:"dome",x:(e%2?1:-1)*(58+Math.sin(e*2.7)*26),z:t+Math.cos(e*3.1)*12,r:5+e%3*1.8,h:1.6+e%4*.5}))],rails:[Et("log",60,-380,14),Et("log",-58,-150,17),Et("log",64,90,18),Et("log",-66,330,20)],spots:[["The gully",3,-575,34],["Spine face",70,-540,30],["Cliff bands",-70,-520,32],["Lower gully",27,60,40]],lifts:[["chair_lift",[[150,540],[150,-590]]]],lamps:[]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...sn(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...sn(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),wn(-60,-250,9,2.2,9,26,8),wn(58,60,11,2.8,12,32,9),wn(-50,260,12,3,14,34,9)],rails:[Et("log",6,-330,13),Et("log",-22,-90,16),Et("log",30,170,15),Et("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...sn(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...sn(0,-318,7,96,(i,t,e)=>[Et("ledge",-5,t,11),Et("ledge",6,t+3,9,{h:.75}),Et("kink",-1,t+14,13)][e%3]),...sn(0,-300,6,110,(i,t,e)=>Et(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:sn(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...sn(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...sn(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...sn(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.2,len:20})),wn(0,-300,8,1.8,9,20,8),wn(0,-200,9,2.1,10,22,8),wn(0,-95,10,2.5,12,25,9),wn(0,30,12,3.1,15,30,10),wn(0,165,14,3.8,19,36,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...sn(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[Et("rainbow",50,-330,12,{A:1.4}),Et("rainbow",50,-265,15,{A:2}),Et("box",50,-205,14),Et("rainbow",48,-90,20,{A:3}),Et("s",48,-20,20),Et("rail",48,110,18),Et("rainbow",46,170,24,{A:3.6}),Et("kink",-62,60,18),Et("flatdown",-62,120,15),Et("box",-62,185,18),Et("rail",-62,250,22),Et("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var ut=i=>document.getElementById(i),st=(i,t=0,e=1)=>i<t?t:i>e?e:i,ue=(i,t,e)=>i+(t-i)*e,_t=(i=0,t=0,e=0)=>new L(i,t,e),Tn=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),te=(i,t)=>1-Math.exp(-i*t),ve={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},Zn={day:{n:"Midday",el:36,az:-38,sun:[1,.95,.86],si:4.7,z:[.018,.13,.47],m:[.09,.36,.74],h:[.5,.75,.92],c:[1.05,1.05,1.08],s:[1,.88,.66],env:.72,fog:1/17e3,fs:[.95,.92,.85],cl:.5,snow:0,ex:.74,vol:5e-5,night:0,wind:.35},teal:{n:"Morning",el:25,az:-58,sun:[1,.8,.6],si:5.8,z:[.018,.14,.36],m:[.13,.42,.62],h:[.86,.72,.62],c:[1.15,.8,.7],s:[1,.66,.4],env:.72,fog:1/16e3,fs:[1.05,.74,.52],cl:.56,snow:0,ex:.96,vol:11e-5,night:0,wind:.3},sunset:{n:"Sunset",el:11,az:14,sun:[1,.6,.38],si:6,z:[.035,.075,.25],m:[.26,.24,.44],h:[1.05,.52,.36],c:[1.3,.66,.52],s:[1,.5,.24],env:.76,fog:1/13e3,fs:[1.1,.5,.3],cl:.58,snow:0,ex:.92,vol:9e-5,night:0,wind:.3},violet:{n:"Dusk",el:24,az:-105,sun:[1,.62,.46],si:5.8,z:[.06,.11,.29],m:[.3,.33,.5],h:[.95,.62,.6],c:[.92,.74,.86],s:[.95,.52,.42],env:.82,fog:1/16e3,fs:[.95,.52,.55],cl:.54,snow:0,ex:1.12,vol:1e-4,night:0,wind:.3},haze:{n:"Pink haze",el:14,az:6,sun:[1,.6,.5],si:3.4,z:[.82,.42,.48],m:[.95,.46,.52],h:[1.02,.52,.55],c:[1.05,.6,.62],s:[1,.5,.4],env:.85,fog:1/520,fs:[1.3,.72,.62],cl:.2,snow:0,ex:.98,vol:6e-4,night:0,wind:.6},night:{n:"Night",el:40,az:30,sun:[.5,.66,1],si:.85,z:[.004,.007,.03],m:[.007,.012,.045],h:[.016,.026,.075],c:[.05,.06,.11],s:[.08,.11,.2],env:.8,fog:1/9e3,fs:[.03,.05,.1],cl:.36,snow:0,ex:1.7,vol:3e-4,night:1,wind:.25},storm:{n:"Snowfall",el:40,az:20,sun:[.86,.92,1],si:1.05,z:[.42,.48,.55],m:[.5,.56,.63],h:[.62,.68,.75],c:[.7,.75,.8],s:[.4,.4,.4],env:1.25,fog:1/520,fs:[.7,.75,.8],cl:.98,snow:1,ex:.92,vol:.0011,night:0,wind:1.6}},gu={low:{hp:720,ms:4,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{hp:900,ms:4,sh:2048,near:260,nr:66,far:1500,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6,vol:7,ssr:0},npc:3,soft:0},high:{hp:1080,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,vol:14,ssr:20,hq:1},npc:5,soft:16},ultra:{hp:1600,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:20,vol:26,ssr:34,hq:1},npc:6,soft:20}},Sa=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),G={place:ve.get("park","cloudline"),spot:0,sky:null,q:ve.get("q",Sa?"medium":"high"),look:{gear:0,...sl[0],...ve.get("look",{})},snd:ve.get("snd",!0),cam:ve.get("cam",0),mus:ve.get("mus",!0),ov:ve.get("ov2",!1),state:"boot"};On[G.place]||(G.place="cloudline");var Jn=new URLSearchParams(location.search);Jn.get("q")&&(G.q=Jn.get("q"));Jn.get("safe")&&(G.q="low");Jn.get("sky")&&(G.sky=Jn.get("sky"));Jn.get("place")&&(G.place=Jn.get("place"));var He={...gu[G.q]||gu.medium},Ce=new wo({canvas:ut("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});Ce.shadowMap.enabled=!0;Ce.shadowMap.type=Vh;Ce.toneMapping=fi;Ce.outputColorSpace=Qi;Ce.debug.checkShaderErrors=!1;lp(Ce.domElement);var Ge=new ys;Ge.fog=new To(16777215,1e-5);var Tt=new on(62,1,.12,6e4),pn=new sa(16777215,4);pn.castShadow=!0;pn.shadow.mapSize.set(He.sh,He.sh);var ya=34;Object.assign(pn.shadow.camera,{left:-ya,right:ya,top:ya,bottom:-ya,near:1,far:420});pn.shadow.bias=-4e-4;pn.shadow.normalBias=.05;pn.shadow.radius=2.2;Ge.add(pn,pn.target);var Rn=new sa(16777215,0);Rn.castShadow=!0;Rn.shadow.mapSize.set(He.sh2,He.sh2);var pl=190;Object.assign(Rn.shadow.camera,{left:-pl,right:pl,top:pl,bottom:-pl,near:1,far:1100});Rn.shadow.bias=-9e-4;Rn.shadow.normalBias=.35;Rn.shadow.autoUpdate=!1;Rn.shadow.needsUpdate=!0;Ge.add(Rn,Rn.target);var xu=_t(1e9,0,0);Wd(He.soft);Xd();var bl=tp(),Cl=new he(new ko(100,48,32),bl);Cl.frustumCulled=!1;Cl.renderOrder=5;Ge.add(Cl);var Tr=ep(Sa?2200:5e3);Ge.add(Tr);var $=new tl(Ge,He);$.initTrees(Ce);var Vn=new nl(Ge,He.spray),ss=new ha(Ge),Ar=new ha(Ge),$t=null,An=new al,de=new ll;de.on=G.snd;de.mus=G.mus;var ry=new qe(4,4,{type:xn,samples:He.ms}),Pn=new Ko(Ce,ry);Pn.renderToScreen=!0;var ay=new jo(Ge,Tt);Pn.addPass(ay);var ri=null;if(He.L){for(let i of[Pn.renderTarget1,Pn.renderTarget2])i.depthTexture=new cr(4,4,Ii);ri=new el(Tt,He.L),ri.lights=[pn,Rn],Pn.addPass(ri)}var Au=new vr(new rt(256,256),.22,.55,1.15);Au.enabled=!!He.bloom;Pn.addPass(Au);var zi=new xr({uniforms:{tDiffuse:{value:null},uEx:{value:1},uSp:{value:0},uSunP:{value:new L},uSunC:{value:new wt},uT:{value:0},uA:{value:1},uN:{value:0},uFl:{value:0},uPx:{value:new rt(.001,.001)},uShp:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl,uShp;uniform vec2 uPx;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
{vec3 a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo*.92,hi*1.08);}
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
if(uSunP.z>0.&&uSunP.x>0.&&uSunP.x<1.&&uSunP.y>0.&&uSunP.y<1.){float vis=smoothstep(2.5,8.,dot(texture2D(tDiffuse,uSunP.xy).rgb,vec3(.33)));vec2 q=(u-uSunP.xy)*vec2(uA,1.);float rr=length(q),an=atan(q.y,q.x);float st=pow(abs(cos(an*3.+.4)),60.)*exp(-rr*9.)+pow(abs(cos(an*7.+1.)),90.)*exp(-rr*16.)*.7;c+=uSunC*vis*(st*2.2+exp(-rr*26.)*1.6);}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.42);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`});Pn.addPass(zi);ap(Pn,Ce);var yl=1,br=null;function Aa(){let i=innerWidth||2,t=innerHeight||2,e=devicePixelRatio||1,n=br?br[0]:Math.round(i*e),s=br?br[1]:Math.round(t*e),r=Math.min(1,Math.max(1080,He.hp)/Math.min(n,s)),a=Math.round(n*r),o=Math.round(s*r),l=Math.min(1,He.hp/Math.min(a,o))*yl,c=Math.round(a*l/2)*2,h=Math.round(o*l/2)*2,u=o/t,d=h/t;Ce.setPixelRatio(1),(Ce.domElement.width!=a||Ce.domElement.height!=o)&&Ce.setSize(a,o,!1),Pn._pixelRatio=1,Pn.setSize(c,h),Tt.aspect=i/t,Tt.updateProjectionMatrix(),Vn.m.material.uniforms.uH.value=Tr.material.uniforms.uH.value=t*d,zi.uniforms.uA.value=i/t,zi.uniforms.uPx.value.set(1/(i*d),1/(t*d)),zi.uniforms.uShp.value=ue(.85,.45,st((d/u-.6)/.4))}addEventListener("resize",()=>{br=null,Aa()});Aa();try{new ResizeObserver(([i])=>{let t=i.devicePixelContentBoxSize?.[0],e=devicePixelRatio||1;!t||Math.abs(t.inlineSize-innerWidth*e)>3||Math.abs(t.blockSize-innerHeight*e)>3||(br=[t.inlineSize,t.blockSize],Aa())}).observe(Ce.domElement,{box:"device-pixel-content-box"})}catch{}var oy=He.L?He.L.hq?5:3:2,rs=new Ho(16773336,0,60,.62,.65,1.4),Eu=Array.from({length:oy},()=>new Go(16763274,0,46,1.5));rs.visible=!1;Ge.add(rs,rs.target);for(let i of Eu)i.visible=!1,Ge.add(i);function ly(i){rs.visible=!!i;for(let t of Eu)t.visible=!!i;rs.intensity=60*st(i*1.6),$.lampH&&($.lampH.material.emissiveIntensity=9*i)}var uu=null,cy=new lr(Ce),wa=Zn.day;for(let i in Zn)Zn[i].k=i;var Ie={h:16.6,last:0,ev:0,busy:!1,w:null,sun:null},As=[[0,"night"],[4.9,"night"],[6.1,"teal"],[8.6,"day"],[15.8,"day"],[17.9,"sunset"],[19,"violet"],[20.3,"night"],[24,"night"]];function Cu(i){let t=0;for(;t<As.length-2&&i>=As[t+1][0];)t++;let e=Zn[As[t][1]],n=Zn[As[t+1][1]],s=st((i-As[t][0])/(As[t+1][0]-As[t][0])),r={};for(let c in e)r[c]=typeof e[c]=="number"?ue(e[c],n[c],s):Array.isArray(e[c])?e[c].map((h,u)=>ue(h,n[c][u],s)):(s<.5?e:n)[c];let a=i>5.3&&i<19.7,o=a?(i-5.3)/14.4:(i+4.3)%24/9.6,l=st(Math.min(o,1-o)*(a?14:9));return r.el=Math.max(2.5,(a?43:46)*Math.sin(Math.PI*o)),r.az=a?ue(-98,64,o):ue(-60,70,o),r.sun=a?r.sun:Zn.night.sun,r.si=(a?ue(5.2,4.2,st(r.el/30)):.85)*l*l*(3-2*l),r.night=a?st(1-(r.el-1)/9)*.6*(i>12||i<7?1:0):1,r.k="cycle",r}function Ea(i){if(G.sky=i,ve.set("sky",i),i=="cycle"){Ie.sun=null,vu(Cu(Ie.h),"cycle",1);return}vu(Zn[i]||Zn.day,i,1)}function hy(i){if(G.sky!="cycle"||(Ie.h=(Ie.h+i*24/780)%24,(Ie.last+=i)<.2))return;Ie.last=0,vu(Cu(Ie.h),"cycle",0),(Ie.ev+=.2)>4&&(Ie.ev=0,Ap());let t=Xt.uSun.value;Ie.w&&!Ie.busy&&(!Ie.sun||Ie.sun.angleTo(t)>.035)&&(Ie.busy=!0,Ie.sun=t.clone(),Ie.w.postMessage({sun:t.toArray()}))}function uy(){if(!Ie.w){try{Ie.w=new Worker("bake.js")}catch{return}Ie.w.onmessage=i=>{if(Ie.busy=!1,G.sky!="cycle"||Ie.id!=G.place)return;let{a:t,b:e}=i.data,n=$.M,s=$.Qd;for(let r=0,a=0;r<t.length;r++,a+=4)n[a+3]=t[r],s[a+1]=e[r];Xt.uMask.value.needsUpdate=!0,Xt.uNrm.value.needsUpdate=!0}}Ie.id=G.place,Ie.busy=!1,Ie.w.postMessage({H:$.HS,N:$.N,S:$.S,n:$.q.gi})}function vu(i,t,e){wa=i;let n=i.el*Math.PI/180,s=i.az*Math.PI/180+Math.PI;Xt.uSun.value.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n)).normalize(),pn.color.setRGB(...i.sun),pn.intensity=i.si,Xt.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.si/4),Xt.uFogSun.value.setRGB(...i.fs),Xt.uNight.value=i.night,Xt.uWind.value=i.wind,Xt.uCloud.value=t=="day"?.5:t=="storm"||t=="haze"?0:.35,ly(t=="cycle"?Math.max(.001,i.night):i.night),Ge.fog.color.setRGB(...i.h),Ge.fog.density=i.fog;let r=bl.uniforms;r.cZ.value.setRGB(...i.z),r.cM.value.setRGB(...i.m),r.cC.value.setRGB(...i.c),r.cH.value.setRGB(...i.h),r.cS.value.setRGB(...i.s),r.uCl.value=i.cl,r.uStar.value=i.night,r.uDisc.value=0,zi.uniforms.uEx.value=i.ex,zi.uniforms.uSunC.value.setRGB(...i.s).multiplyScalar(t=="storm"?0:t=="sunset"?.22:ri?.5:1),ri&&(ri.a.uniforms.uDen.value=i.vol,ri.a.uniforms.uVC.value.setRGB(...i.sun).multiplyScalar(i.si),ri.b.uniforms.uK.value=t=="storm"?.2:1),e&&(xu.x=1e9),Vn.m.material.uniforms.uAmb.value.setRGB(...i.h).multiplyScalar(.7).addScalar(i.night?.02:.12),Tr.visible=!0,Tr.material.uniforms.uA.value=i.snow?1:.1,Tr.material.uniforms.uCol.value.setRGB(...i.h).multiplyScalar(1.35),r.uDisc.value=t=="storm"?0:1;for(let[a]of[[ss],[Ar]])a.m.material.uniforms.uD.value.setRGB(i.h[0]*.42+i.m[0]*.25,i.h[1]*.46+i.m[1]*.3,i.h[2]*.5+i.m[2]*.4);e&&(Ap(),$.H&&$.bakeSun(Xt.uSun.value))}function Ap(){let i=wa,t=bl.uniforms;t.uDisc.value=0;let e=new ys,n=new he(Cl.geometry,bl);e.add(n);let s=new wt(...i.h).lerp(new wt(...i.sun),.25).multiplyScalar(i.night?.7:.62),r=new he(new ur(90,32).rotateX(-Math.PI/2),new Xn({color:s}));r.position.y=-6,e.add(r),uu?.dispose(),uu=cy.fromScene(e,.02,.1,200),Ge.environment=uu.texture,Ge.environmentIntensity=i.env,t.uDisc.value=1,t.uDisc.value=i.k=="storm"?0:1}var Hn={grav:["Gravity",9.8,5,18,.1],air:["Air drag",1,0,2,.05],slow:["Time scale",1,.2,1,.05],tough:["Knockout force",1,.4,2.5,.05],brace:["Strength",1,0,2,.05],drag:["Base friction",1,.2,2,.05],grip:["Edge hold",1,.4,2,.05],turn:["Turn speed",1,.5,1.8,.05],stab:["Takeoff stabilizer",1,0,1,1],mag:["Magnet strength",.85,.3,2,.05],jib:["Turn speed on rails",1,.3,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Assist",.25,0,1,.05]},mp=[["General",["grav","air","slow"]],["Ragdoll",["brace","tough"]],["Ski",["drag","grip"]],["Steering",["turn"]],["Stabilizer",["stab"]],["Jib",["mag","jib"]],["Jump",["pop","spin","flip"]],["Landing assistant",["land"]]],yu={Realistic:{},Easy:{land:1,tough:1.7,brace:1.8,mag:1.6,pop:1.25,spin:1.15,flip:1.1},"No assists":{land:0,tough:.85,stab:0,mag:.6},Floaty:{grav:7,pop:1.3,land:.6,tough:1.4,air:.4},Street:{grav:11,pop:1.2,mag:1.2,jib:1.2,drag:.7}},Wt=Object.fromEntries(Object.entries(Hn).map(([i,t])=>[i,t[1]]));Object.assign(Wt,ve.get("tw5",{}));var En=ve.get("pn5","Realistic"),x={pos:_t(),vel:_t(),yaw:0,rot:new _e,st:"ground",lean:0,slip:0,crouch:0,prev:_t(),n:_t(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},q={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},Jt={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},xe=An.read(),Rs=_t(0,1,0),Ca=(i=x.rot)=>_t(0,0,1).applyQuaternion(i);function _a(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(x.yaw),o=Math.cos(x.yaw));let l=$.height(i,t),c=(l-$.height(i-a*r,t-o*r))/r,h=($.height(i+o*.4,t-a*.4)-$.height(i-o*.4,t+a*.4))/.8;return{h:l,n:_t(-a*c-o*h,1,-o*c+a*h).normalize()}}function Cs(i,t){let e=_t(Math.sin(t),0,Math.cos(t));e.addScaledVector(i,-e.dot(i)).normalize();let n=i.clone().cross(e);return new _e().setFromRotationMatrix(new Ot().makeBasis(n,i,e))}function ki(){$.boot=1,$.warm(x.pos),$.boot=0}function Cn(){let i=Jt.sp/3.6;x.pos.set(Jt.x,$.height(Jt.x,Jt.z),Jt.z),x.prev.copy(x.pos),Qe.copy(x.pos),x.yaw=Jt.yaw+(Jt.sw?Math.PI:0),x.vel.set(Math.sin(Jt.yaw)*i,0,Math.cos(Jt.yaw)*i),Fe.on=!1,$t&&($t.sn=null,Ps(0)),x.st="ground",x.rail=null,x.n=_a(Jt.x,Jt.z,x.vel.x,x.vel.z).n,x.rot.copy(Cs(x.n,x.yaw)),x.bf=x.bfv=x.imb=x.cat=x.sv=x.wz=x.bx=x.bxv=0,x.N=Wt.grav,x.pp=null,x.lean=x.wind=x.sh=x.slip=x.press=x.pr=x.wx=x.wy=x.tilt=x.tv=x.vw=0,x.hd=null,x.arm=x.held=x.low=0,q.butter=q.butT=0,q.line=[],ss.reset(),Ar.reset(),At.yaw=Jt.yaw,At.init=1,gi("")}var _u=0;function ai(i,t=""){ut("n1").textContent=i,ut("n2").textContent=t,ut("note").className="on",_u=1.8}var Sr=0;function gi(i,t){let e=ut("trick");if(!i){!t&&Sr<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(Sr=2.2,os.send({t:"trick",n:i,p:""}))}function Ru(i,t){try{if(be&&be.rumble)be.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function Ep(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();Vn.emit(x.pos.x+Math.cos(n)*s*.5,x.pos.y+.05,x.pos.z+Math.sin(n)*s*.5,x.vel.x*.55+Math.cos(n)*s*3.4*t,x.vel.y*.3+(1+Math.random()*2.6)*t,x.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var Fe=new dl($),fy=2.5;function ns(i="fall",t=0){if(x.st=="crash"||!$t)return;let e=x.vel,n=e.length(),s=x.rot,r=_t(x.wx||0,x.wy||0,0).applyQuaternion(s),a=_t(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=Rs.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(_t(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),x.st="crash",x.ct=0,x.rail=null,Fe.k=Wt.brace;let l=t+n*.45;Fe.start($t.points(),e,r,l>7/Math.max(.5,Wt.tough),$t.bd),x.big=l>10,x.slo=0,Ps(0),x.pos.copy(Fe.p[0]),x.prev.copy(x.pos),gi(je&&i!="solid"&&i!="rail"?"Bail: "+je.toLowerCase():"Bail",1),je="",q.grab=null;for(let c of[ss,Ar])c.add(x.pos.x,x.pos.y,x.pos.z,0,0,0,.05,0)}var $e={o:null,v:_t()};function Ps(i){if(i==0){$e.o&&(Ge.remove($e.o),$e.o=null,$t.hm.beanie.visible=G.look.head==0);return}if($e.o||G.look.head!=0)return;let t=$t.hm.beanie;t.updateWorldMatrix(!0,!1);let e=$e.o=new he(t.geometry,t.material);t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.castShadow=!0,Ge.add(e),t.visible=!1,$e.v.copy(Fe.vel).multiplyScalar(.7).add(_t(Math.random()*2-1,2.6,Math.random()*2-1)),$e.w=_t(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4)}function dy(i){let t=$e.o;if(!t||$e.v.lengthSq()<.01)return;$e.v.y-=9*i,$e.v.multiplyScalar(Math.exp(-.5*i)),t.position.addScaledVector($e.v,i);let e=_t(0,.2,0).applyQuaternion(t.quaternion).add(t.position),n=$.height(e.x,e.z)+.07;e.y<n&&(t.position.y+=n-e.y,$e.v.y=Math.abs($e.v.y)*.2,$e.v.multiplyScalar(Math.exp(-6*i)),$e.w.multiplyScalar(Math.exp(-7*i)),$e.v.length()<.25&&$e.v.set(0,0,0));let s=$e.w.length();s>.05&&t.quaternion.premultiply(new _e().setFromAxisAngle($e.w.clone().divideScalar(s),s*i))}function Cp(){let i=Fe.p[0],t=$.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);$t.snap(),Fe.on=!1,x.pos.set(i.x,$.height(i.x,i.z),i.z),x.prev.copy(x.pos),Qe.copy(x.pos),x.yaw=e,x.st="up",x.ut=0,x.vel.set(0,0,0),x.n=_a(i.x,i.z,Math.sin(e),Math.cos(e)).n,x.rot.copy(Cs(x.n,e)),x.wind=x.sh=x.lean=x.wy=x.wx=x.press=x.bf=x.bfv=x.imb=x.cat=x.sv=x.tilt=x.tv=0,x.N=Wt.grav,x.pp=null,x.arm=2,At.yaw=e,ss.reset(),Ar.reset()}var py={safety:["Melon","Indy"],mute:["Mute","Stalefish"],japan:["Japan","Roast Beef"],nose:["Nose","Nose"],tail:["Tail","Tail"],blunt:["Nose Mute","Tail Indy"],method:["Method","Stale Tweak"],truck:["Rocket","Rocket"]},my={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function gy(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function Rl(){let i=q.nf>0&&Math.abs(q.spin)>1.4,t=Math.round(Math.abs(i?q.tot:q.spin)/Math.PI)*180,e=q.nf||0,n=["","","Double ","Triple ","Quad "][e]||"",s=[];e&&t>=180?s.push(`${n}${q.flip>0?"Rodeo":"Cork"} ${t}`):e?s.push(`${n}${q.flip>0?"Frontflip":"Backflip"}`):t&&s.push(`${q.spin>0?"Left":"Right"} ${t}`),q.shT>.35&&!t&&s.push("Shifty");let r=[...new Set(q.grabs)].map(a=>$t.bd?py[a][q.gs>0?0:1]:my[a]);return r.length&&s.push(r.join(" to ")),s.length||s.push("Straight Air"),(q.sw?"Switch ":"")+s.join(" ")}var Di={L:_t(),I:_t(13,3.1,13)};function Rp(i){let t=i?0:st((x.tk[0]+x.tk[1])/2+(q.grab?.3:0));return Di.I.set(13-6.8*t,3.1-1.55*t,13-6.8*t),Di.I}function Mu(){let i=Rp(1);Di.L.set(x.wx*i.x,x.wy*i.y,(x.wz||0)*i.z).applyQuaternion(x.rot);let t=x.wy*i.y;if(Math.abs(t)>1&&x.st=="air"){let e=Rs.clone().applyQuaternion(x.rot),n=e.clone().lerp(Rs,.12).normalize();Di.L.addScaledVector(n,t).addScaledVector(e,-t)}}function pa(i=0){let t=x.vel,e=xe,n=st(x.wind,-1.3,1.3),s=Math.sign(n),r=st(s*e.lx),a=e.ry*.95+(Math.abs(n)>.35?0:e.ly*.35),o=.62+.38*i;x.st="air",x.popped=i?1:0,q.air=0,q.spin=q.flip=q.tot=0,q.nf=0,q.inv=0,q.top=x.pos.y,q.y0=x.pos.y,q.grab=null,q.grabs=[],q.shT=0,q.sw=Ca().dot(t)<0&&Math.hypot(t.x,t.z)>2;let l=st((x.N-Pp())/Math.max(7,t.length()),0,2)*(Wt.stab?.25:1)*(q.sw?-1:1);x.wy=-n*(2.9+1.25*r)*Wt.spin*o,x.wx=(Math.abs(a)>.3?a*3.5*Wt.flip*o:0)-l,x.wz=0,Math.abs(n)>.4&&s*e.lx>.2&&e.ly<-.3&&(x.wx-=2.7*Math.min(1,(s*e.lx-e.ly)*.75)*Wt.flip),x.trm=_t(),Mu();for(let c of $.pipes||[]){let h=x.pos.x-c.x;x.pos.z>c.z0-10&&x.pos.z<c.z1+10&&Math.abs(h)>7.5&&Math.abs(h)<12.5&&t.y>1.5&&(t.x=-Math.sign(h)*(.35+t.y*.03),x.pipe=1)}}var Pp=()=>Wt.grav*.97,je="";function xy(i){let t=i.n,e=x.rot.clone().invert(),n=t.clone().applyQuaternion(e),s=-Math.atan2(n.z,n.y),r=Math.atan2(n.x,n.y),a=Ca(),o=Math.hypot(x.vel.x,x.vel.z),l=Math.atan2(a.x,a.z),c=Math.atan2(x.vel.x,x.vel.z),h=Tn(l-c),u=Math.abs(h)>Math.PI/2,d=u?Tn(h+Math.PI):h,f=-x.vel.dot(t),m=Wt.tough,g=x.pipe?1.7:1,v=1-.3*st((x.tk[0]+x.tk[1])/2+(q.grab?.6:0)),p=s*(u?-1:1),_=x.wy||0;x.pos.y=i.h;let M={t:"land",p:+(p*57.3).toFixed(0),r:+(r*57.3).toFixed(0),y:+(d*57.3).toFixed(0),i:+f.toFixed(1),a:+q.air.toFixed(2),h:+((q.top||0)-x.pos.y).toFixed(1),n:"",ok:1};if(q.rep=M,q.air>.3){let T=Rl();if(M.n=T,je="",n.y<.35?je="Landed upside down":p<-.5*m*g?je="Too far back":p>.46*m*g?je="Over the front":Math.abs(r)>.44*m*g?je="Leaning sideways":o>4&&Math.abs(d)>.6*m*g&&q.air>.4?je=Math.abs(_)>1.2?Math.sign(d)==Math.sign(_)?"Over-rotated":"Under-rotated":"Skis sideways":f>8.8*m*v*(1.35-.35*$.piste(x.pos.x,x.pos.z))?je="Landed too hard":Math.abs(_)>6.4*m?je="Still spinning":q.grab&&q.air>.6&&pi.t>0&&f>3.2&&(je="Still holding the grab"),je)return x.yaw=l,M.ok=0,M.w=je,os.send(M),ns(/rotated|sideways$/.test(je)?"edge":"fall",f*.6);gi(T,1),q.tr=T,M.w=Math.abs(p)<.16&&Math.abs(r)<.14&&Math.abs(d)<.16?"Clean":p<-.16?"Backseat":p>.16?"Weight forward":Math.abs(d)>=.16?"Skidded":"Off balance",os.send(M)}x.st="ground",x.pipe=0,x.vel.addScaledVector(t,f),x.vel.multiplyScalar(1-st((f-3)*.018,0,.12)),x.yaw=l,x.n=t,x.land=st(f/7.5,.12,1),x.lk=x.land*(q.air>.25?1:0);let y=Math.min(1,q.air*1.6);x.bf=st(p*1.25*y,-.8,.8),x.bfv=p*(2.6+f*.32)*y,x.tilt=st(r,-.7,.7),x.tv=0,x.sv=st(_*.85,-5,5)*y,x.N=Pp()+f*4,x.hd=null;let w=Math.max(Math.abs(p)/.5,Math.abs(r)/.44,Math.abs(d)/.6);x.wob=w>.45&&q.air>.35?w*.9:0,q.air>.22&&(de.hit(st(f/10,.12,.9),220),Ep(Math.round(st(f*6,6,90)),st(f/7,.4,1.4)),Ru(90+f*10,st(f/11,.1,1)),At.shake=Math.max(At.shake,st(f/20,0,.5))),x.wind*=.3,x.sh=0,q.grab=null}var pi={t:9,p:_t()},gp=0;function vy(){let i=x.pos.clone(),t=x.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=Wt.grav*.08,i.y<$.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function xp(){if(x.vel.y>3.2)return!1;let i=x.pos;for(let t of $.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,c=(a[1]-r[1])/o,h=(a[2]-r[2])/o,u=(i.x-r[0])*l+(i.y-r[1])*c+(i.z-r[2])*h;if(u<-.25||u>o+.05)continue;let d=i.x-r[0]-l*u,f=i.y-r[1]-c*u,m=i.z-r[2]-h*u,g=Math.hypot(d,m),v=(.27+t.w*.8)*(.5+.5*Wt.mag);if(g>v||f<-.42||f>.2||x.vel.y>.9&&f>.02)continue;let p=x.vel.x*l+x.vel.y*c+x.vel.z*h;if(Math.abs(p)<1.2)continue;let _=t.cum[s-1]+u;if(p>0&&_>t.len-.7||p<0&&_<.7)continue;q.on=q.air>.35&&Math.abs(q.spin)>1.2?Math.round(Math.abs(q.spin)/(Math.PI/2))*90:0,q.onS=Math.sign(q.spin),x.st="rail",x.rail={r:t,s:st(_,.02,t.len-.02),v:p},q.railT=0,q.sws=0;let M=Ca();x.yaw=Math.atan2(M.x,M.z);let y=Math.atan2(l*Math.sign(p),h*Math.sign(p)),w=Tn(x.yaw-y);x.rk=Math.round(w/(Math.PI/2));{let T=d*Math.cos(y)-m*Math.sin(y),C=x.vel.x*Math.cos(y)-x.vel.z*Math.sin(y);x.bx=st(-T/v*.42,-.6,.6),x.bxv=st(-C*.3,-1.6,1.6),x.bal=Math.abs(x.bx)}return x.rs=0,de.hit(.5,900),Ru(60,.4),!0}}return!1}function Sl(){let i=(x.rk%4+4)%4;return(q.on?q.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(q.sws?`, ${q.sws>1?q.sws+" ":""}Switch-up`:"")}function yy(i,t){let e=Math.max(i.lt,i.rt,i.hold?1:0),n=0;return x.arm==2?(e<.1&&(x.arm=0),x.held=0,0):(e>.1?(x.arm||(x.arm=1,x.held=0,x.dep=0),x.held=Math.min(1,x.held+t/.42),x.dep=Math.max(e,x.dep*(1-1.5*t)),x.low=e*(.42+.58*x.held)):x.arm==1&&(n=st(x.dep*(.38+.62*x.held),.12,1),x.arm=0,x.held=0,x.low=0),n)}function Pu(i){let t=xe,e=x.pos,n=x.vel,s=Wt.grav;if(x.prev.copy(e),x.tk[0]=ue(x.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),te(14,i)),x.tk[1]=ue(x.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),te(14,i)),x.st=="crash"){x.ct+=i,Fe.imp=0,Fe.step(i,s),e.copy(Fe.p[0]),n.copy(Fe.vel),Fe.pop&&(Fe.pop=0,de.hit(.8,1400)),Fe.imp>7&&x.big&&!x.slo&&(x.slo=1,Ps(1));{let l=n.length();for(let c of Fe.hits)if(Math.random()<Math.min(.5,c[3]*.1+l*.018)){let h=c[3]>2?1.5:1,u=Math.random()*6.28;Vn.emit(c[0],c[1]+.04,c[2],n.x*.55+Math.cos(u)*h,.7+Math.random()*(.8+l*.16+c[3]*.16),n.z*.55+Math.sin(u)*h,.35+Math.random()*.7,Math.random()<.5?.02+Math.random()*.035:.18+Math.random()*.28)}if(Fe.touch>0&&l>1.2&&(x.tr=(x.tr||0)+l*i)>.22){x.tr=0;let c=Math.hypot(n.x,n.z)||1;ss.add(e.x,$.height(e.x,e.z)+.025,e.z,n.z/c,0,-n.x/c,.24+Math.random()*.1,.9)}}if(dy(i),Fe.imp>1.6&&(x.hc=(x.hc||0)-i)<=0){x.hc=.09;let l=st(Fe.imp/9);de.hit(.12+l*.7,180+120*Math.random()),Ep(3+l*26|0,.35+l*.7),l>.4&&(Ru(80,l),At.shake=Math.max(At.shake,l*.3))}else x.hc>0&&(x.hc-=i);let o=$.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||x.ct>14)return Cn();if($.lake&&e.y<$.lake[3]-.1&&Math.hypot(e.x-$.lake[0],e.z-$.lake[1])<$.lake[2]*1.4)return ai("Splash"),Cn();(Fe.rest>1.1||x.ct>1&&Fe.vel.length()<4&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&Cp();return}if(x.st=="up"){if(x.ut+=i*(Math.abs(t.lx)+t.lt+t.rt+(t.hold?1:0)>.4?1.7:1),x.ut>=fy){x.st="ground",x.arm=2,x.held=0,Ps(0);let o=x.yaw;n.set(Math.sin(o)*.6,0,Math.cos(o)*.6)}return}let r=yy(t,i);if(x.st=="lift"){let o=x.lift,l=$.liftPos(o.l,o.i,o.s,o.tb);x.yaw+=Tn(l.yaw-x.yaw)*te(6,i);let c=o.tb?$.height(l.p.x,l.p.z):l.p.y-3.18;x.lt=Math.min(1,x.lt+i*1.6),e.lerp(_t(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),c+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),te(4+x.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let h=o.tb?_a(e.x,e.z,n.x,n.z).n:Rs;x.rot.slerp(Cs(h,x.yaw),te(8,i)),x.n=h,(x.lt>=1&&(r||t.e.x)||l.left<3)&&(x.lift=null,o.tb||e.y<$.height(e.x,e.z)+1.2?(x.st="ground",e.y=$.height(e.x,e.z)):(pa(),n.y=.5),ai("Off the lift"));return}if(x.st=="rail"){let o=x.rail,l=o.r;q.railT+=i;let c=$.railAt(l,o.s),h=Math.sign(o.v);o.v+=(-c.d.y*s-h*.085*s)*i,o.s+=o.v*i,c=$.railAt(l,st(o.s,0,l.len)),e.lerp(c.p,te(30,i)),n.copy(c.d).multiplyScalar(o.v);let u=Math.atan2(n.x,n.z),d=4.9*Wt.jib;x.rs=ue(x.rs||0,-t.lx*d,te(7,i)),x.yaw+=x.rs*i;let f=Tn(x.yaw-u),m=Math.round(f/(Math.PI/2));m!=x.rk&&(Math.abs(m-x.rk)>=1&&(m-x.rk)%4&&q.sws++,x.rk=m);let g=Math.abs(f-m*Math.PI/2);Math.abs(t.lx)<.3&&(x.yaw-=(f-m*Math.PI/2)*te(13*Wt.mag,i));{let p=-st(x.bx*22+x.bxv*6.5,-2.4*Wt.mag,2.4*Wt.mag),_=(Bn(q.railT*2.3+l.len,o.s*.35)-.5)*3;x.bxv+=(x.bx*6.2+p-t.rx*6+_+Math.sign(x.bx||1)*Math.max(0,g-.3)*1.5+x.rs*.1)*i,x.bx+=x.bxv*i,x.bal=Math.abs(x.bx)}let v=Rs.clone().addScaledVector(c.d,-c.d.y).normalize();if(x.rot.slerp(Cs(v,x.yaw),te(20,i)),x.wind=ue(x.wind,t.rx*1.25,te(5,i)),x.crouch=ue(x.crouch,.45,te(8,i)),x.bal>1){let p=Math.sign(x.bx),_=Math.hypot(n.x,n.z)||1,M=e.y-$.height(e.x,e.z);n.x+=n.z/_*p*1.7,n.z-=n.x/_*p*1.7,gi(Sl()+", lost balance",1),e.y+=.04,pa(),x.wz=-p*1.6,Mu(),x.rcd=.6,x.rail=null,(Math.abs(o.v)>6.5||M>.95)&&ns("rail");return}if(r||(o.v>0?o.s>=l.len:o.s<=0)||Math.abs(o.v)<.4){let p=Sl();q.pend=p,e.y+=.05;let _=q.onS,M=q.on;pa(r),r&&(n.y+=(.7+1.9*r)*Wt.pop),x.wy+=x.rs*.55,Mu(),x.rail=null,x.rcd=.4,gi(p,1),x.pz=M?_:0}return}if(x.rcd=Math.max(0,(x.rcd||0)-i),x.st=="air"){r&&q.air<.12&&!x.popped&&(n.y+=(.5+1.3*r)*Wt.pop,x.popped=1,de.hit(.12+.2*r,500)),q.air+=i,q.top=Math.max(q.top,e.y),n.y-=s*i,n.multiplyScalar(1-.0034*Wt.air*n.length()*i),(gp-=i)<0?(pi=vy(),gp=.08):pi.t-=i;let o=gy(t);o&&q.air>.12?((!q.grab||q.grab.g!=o.g||q.grab.s!=o.s)&&(q.grab=o,q.gH=0,q.gs=o.s),q.gH+=i,q.gH>.2&&q.grabs[q.grabs.length-1]!=o.g&&q.grabs.push(o.g)):q.grab=null;let l=(x.tk[0]+x.tk[1])/2,c=t.lx*t.rx<-.12;x.sh=ue(x.sh,c?st(t.lx-t.rx,-1.6,1.6)*.75:0,te(7,i)),c&&(q.shT+=i),x.wind=ue(x.wind,t.rx,te(5,i));let h=Rp(),u=x.rot.clone().invert(),d=Di.L.clone().applyQuaternion(u);!c&&!q.grab&&(d.y-=t.rx*1.5*Wt.spin*h.y*i,d.x+=t.ry*1.25*Wt.flip*h.x*i),d.multiplyScalar(Math.exp(-.03*i)),Di.L.copy(d).applyQuaternion(x.rot);let f=_t(d.x/h.x,d.y/h.y,d.z/h.z),m=$.grad(pi.p.x,pi.p.z,1.2),g=_t(-m[0],1,-m[1]).normalize(),v=Math.atan2(n.x,n.z),p=Ca(),_=Math.atan2(p.x,p.z),M=Cs(g,v+(Math.abs(Tn(_-v))>Math.PI/2?Math.PI:0)),y=u.clone().multiply(M);y.w<0&&(y.x*=-1,y.y*=-1,y.z*=-1,y.w*=-1);let w=2*Math.acos(Math.min(1,y.w)),T=Math.sqrt(1-y.w*y.w)||1,C=_t();{let E=(1.7+(pi.t<.5?.7:0))*Wt.land*(q.grab?.6:1),U=g.clone().applyQuaternion(u),D=Math.acos(st(U.y,-1,1));if(D<1&&Math.abs(f.x)<2&&Math.abs(t.ry)<.25){let N=Math.hypot(U.x,U.z)||1;C.x=U.z/N*D*3.2-f.x,C.z=-U.x/N*D*3.2-f.z}w<1.15&&Math.abs(t.rx)<.25&&Math.abs(f.y)<2.4&&(C.y=y.y/T*w*3.2-f.y),C.clampLength(0,E)}let P=q.grab?0:1;if(c||(C.y-=t.lx*1.05*P),P&&Math.abs(t.ly)>.05){let E=Math.hypot(n.x,n.z)||1;C.add(_t(n.z/E,0,-n.x/E).applyQuaternion(u).multiplyScalar(t.ly*1.25))}x.trm.lerp(C.applyQuaternion(x.rot),te(8,i)),f.add(x.trm.clone().applyQuaternion(u));{let E=x.trm.length();E>.001&&Di.L.applyQuaternion(new _e().setFromAxisAngle(x.trm.clone().divideScalar(E),E*i))}x.wx=f.x,x.wy=f.y,x.wz=f.z;let b=f.length();b>1e-4&&x.rot.multiply(new _e().setFromAxisAngle(f.clone().divideScalar(b),b*i)).normalize(),q.spin+=f.y*i,q.flip+=f.x*i,q.tot+=Di.L.lengthSq()>1?f.clone().applyQuaternion(x.rot).dot(Di.L.clone().normalize())*i:f.y*i;{let E=Rs.clone().applyQuaternion(x.rot).y;E<-.25?q.inv=1:E>.25&&q.inv&&(q.inv=0,q.nf++)}if(e.addScaledVector(n,i),x.crouch=ue(x.crouch,q.grab?1.06:q.air<.22&&x.popped?-.04:.2+.85*l,te(7,i)),x.tilt=(x.tilt||0)*Math.exp(-5*i),x.hd=null,!x.rcd&&xp())return;let S=$.height(e.x,e.z);if(e.y<=S){xy(_a(e.x,e.z,n.x,n.z));return}}else{let o=_a(e.x,e.z,n.x,n.z),l=o.n,c=Math.asin(st(x.n.dot(n.clone().normalize()),-1,1));x.n.lerp(l,te(34,i)).normalize();let h=e.y<=o.h+.02,u=n.length(),d=_t(Math.sin(x.yaw),0,Math.cos(x.yaw));d.addScaledVector(l,-d.dot(l)).normalize();let f=l.clone().cross(d),m=$.piste(e.x,e.z);x.wind=ue(x.wind,t.rx*1.3,te(3.6,i));let g=Math.abs(t.lx)>.55&&t.ly<-.55,v=!g&&Math.abs(t.ly)>.5&&Math.abs(t.lx)<.75?t.ly:0,p=$t.bd;x.press=ue(x.press,v,te(9,i)),x.stop=ue(x.stop||0,g?1:0,te(9,i)),n.y-=s*i;let _=0;if(h){let w=n.dot(l);if(w<-6.8*Wt.tough&&u>6){je="",ns("solid",-w*.6);return}if(w<0){_=-w/i;let T=n.length();n.addScaledVector(l,-w);let C=n.length();C>1&&-w<3&&n.multiplyScalar(Math.min(1,1+(T-C)/C*.8))}}if(x.N=ue(x.N??s,Math.min(_,55),te(22,i)),h){let w=n.dot(d),T=n.dot(f),C=u;x.lean=ue(x.lean,t.lx,te(12,i));let P=x.lean,b=Math.abs(P),S=Math.sign(P),E=Math.abs(x.press)>.4,U=Math.atan2(n.x,n.z),D=u>1?Tn(x.yaw-U):0,N=Math.abs(D)>Math.PI/2,H=N?Tn(D+Math.PI):D,V=Math.abs(H),K=p?9:14,F=Math.min(.92,Math.asin(Math.min(.8,u*u/(s*K)))),j=P*F*(E?.3:1),at=p?34:46;x.tv=(x.tv||0)+((j-(x.tilt||0))*at-(x.tv||0)*(p?9.6:11.4))*i,x.tilt=st((x.tilt||0)+x.tv*i,-1.15,1.15);let gt=x.tilt,zt=Math.abs(gt);if(Math.abs(x.sv||0)>.02&&(x.yaw+=x.sv*i,x.sv*=Math.exp(-4.6*i)),E){if(x.wy=ue(x.wy||0,-(t.rx*3.9+t.lx*1.9),te(5,i)),x.yaw+=x.wy*i,q.butter=(q.butter||0)+x.wy*i,q.butT=(q.butT||0)+i,q.butT>.3){let ae=Math.round(Math.abs(q.butter)/Math.PI)*180;gi((x.press>0?"Nose":"Tail")+" Butter"+(ae?" "+ae:""))}}else{if(q.butT>.3){let ae=Math.round(Math.abs(q.butter)/Math.PI)*180;gi("Butter"+(ae?" "+ae:""),1)}q.butT=q.butter=0,x.wy=0}let Kt=Math.max(st((b-.74)/.26)*(1-x.stop),x.stop),Z=x.stop>.3?1.35:.62,nt=E?0:s*Math.tan(gt)/Math.max(u,4.5)*Wt.turn*(x.stop>.3?1:st((.98-(-Math.sign(gt)*H>0?V:0))/.4));E||(nt+=S*Kt*(x.stop>.3?4.2:1.7)*st(1-(-S*H>0?V:0)/Z),nt+=P*1.25*st(1-u/6)),x.yaw-=nt*i,b<.12&&u>1.5&&!E&&(x.yaw-=H*te(3.8,i));let Ct=E?.1:ue(.3,ue(.86,1.24,m)*Wt.grip,st(zt/.16+V*.5))*(1-.52*Kt)+x.stop*.1,ft=Ct*x.N,Vt=Math.min(Math.abs(T),ft*i);T-=Math.sign(T)*Vt;let dt=s*Math.tan(zt),Mt=Vt/i;if(zt>.42&&!E&&x.stop<.3?x.imb=Math.max(0,(x.imb||0)+((dt-Mt)/s-.5)*i*1.5):x.imb=Math.max(0,(x.imb||0)-i*2),x.imb>.42*Wt.tough){x.imb=0,je="Edge washed out",ns("fall",2);return}if(V>1.02&&u>8&&x.stop<.3&&!E?x.cat=(x.cat||0)+i:x.cat=0,x.cat>.34*Wt.tough){x.cat=0,je="Caught an edge",ns("edge",3);return}x.slip=ue(x.slip,Math.abs(T)+zt*u*.06,te(12,i)),n.copy(d).multiplyScalar(w).addScaledVector(f,T),u=n.length();let bt=st(x.crouch),ct=(.004-.0019*bt)*u*u*Wt.air+(.043*x.N+(1-m)*(.22+u*.03))*Wt.drag;if(u>0&&n.multiplyScalar(Math.max(0,1-ct*i/Math.max(u,.3))),u<4&&x.stop<.2&&!E){let ae=(1-u/4)*2.2+Math.max(0,d.y*(N?-1:1))*s;n.addScaledVector(d,ae*(N?-1:1)*i),x.skate=1-u/4}else x.skate=0;if(u<1.2&&x.stop<.2){let ae=$.grad(e.x,e.z,4);x.yaw+=Tn(Math.atan2(-ae[0],-ae[1])-x.yaw)*te(t.lx?0:1.2,i)}let Zt=Math.asin(st(d.y*(N?-1:1),-1,1)),k=st((Zt-(x.pp??Zt))/i,-6,6),tn=st((C-n.length())/i,-8,16);x.pp=Zt,x.bf=x.bf||0;let ce=g?0:t.ly*.5,le=(6.4+3.2*Math.abs(t.ly))*(.35+.65*Wt.brace),qt=st((ce-x.bf)*24-(x.bfv||0)*7,-le,le);if(x.bfv=(x.bfv||0)+(x.bf*5.2+qt+tn*.13-k*.9*Math.min(1,u/8))*i,x.bf+=x.bfv*i,Math.abs(x.bf)>1&&u>3){je=x.bf<0?"Lost it backwards":"Went over the front",x.bfv=0;let ae=x.bf;x.bf=0,x.wx=ae*2.4,ns("fall",2);return}Math.abs(x.bf)>.55&&(x.wob=Math.max(x.wob||0,(Math.abs(x.bf)-.4)*1.2))}x.land=Math.max(0,(x.land||0)-i*2.6),x.wob=Math.max(0,(x.wob||0)-i);let M=x.arm==1;x.crouch=ue(x.crouch,Math.max(M?.1+.92*(x.low||0):0,.06+x.land*.95,Math.abs(x.tilt||0)*.34,Math.abs(x.wind)*.16),te(M?15:11,i)),x.rot.slerp(Cs(x.n,x.yaw),te(30,i)),e.addScaledVector(n,i);let y=$.height(e.x,e.z);if(r&&e.y<y+.35){let w=(.6+2.2*r)*Wt.pop;n.addScaledVector(x.n,w*.78),n.y+=w*.24,e.y=Math.max(e.y,y)+.05,pa(r),x.crouch=-.06,$t.kick(3.6*r,.4),$t.fv.set(-3*r,-6*r),de.hit(.12+.2*r,500);return}e.y<y?e.y=y:e.y>y+.12&&pa(),x.st=="air"&&!x.rcd&&xp()}if(x.st!="crash"&&x.st!="rail"){let o=n.length(),l=$.hitTree(e.x,e.y,e.z,.5)||$.hitRock(e.x,e.y,e.z)||$.hitHouse(e.x,e.y,e.z);if(l){let c=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/c*3,n.z=n.z*.1-l[1]/c*3,n.multiplyScalar(1),ns("solid",o*.6)):(e.x-=l[0]/c*.3,e.z-=l[1]/c*.3,n.multiplyScalar(.5))}}$.lake&&e.y<$.lake[3]+.05&&Math.hypot(e.x-$.lake[0],e.z-$.lake[1])<$.lake[2]*1.4&&(ai("Splash"),de.hit(.8,150),Cn());let a=$.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&Cn()}var _y=!1,My=ca.P,by=i=>{let t=n=>n&&[-n[0],n[1],n[2]],e=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]];return{...i,L:t(i.R),R:t(i.L),pl:t(i.pr),pr:t(i.pl),sl:e(i.sr),sr:e(i.sl),lx:-(i.lx||0),tw:-(i.tw||0),head:-(i.head||0),hx:-(i.hx||0)}},Sy={safety:{fw:1,lx:-.35,L:[.27,.07,.05],R:[-.72,1.16,-.18],sl:[.17,.03,0,-.1,0,.22],sr:[-.17,.03,0,-.1,0,.22]},mute:{fw:1,tw:-.3,L:[-.05,.1,.42],R:[-.7,1.2,-.2],sl:[.14,.1,.1,-.3,-.42,.2],sr:[-.1,.03,0,-.1,.34,0]},japan:{fw:.7,tw:.5,L:[.24,.1,-.3],R:[-.7,1.2,.1],sl:[.16,.05,0,.32,-.3,.4],sr:[-.16,.05,.05,.25,-.3,.3]},nose:{fw:1.25,hz:-.1,L:[.15,.36,.62],R:[-.74,1.1,-.1],sl:[.15,.05,.1,-.52,0,0],sr:[-.17,.05,.1,-.42,0,0]},tail:{fw:.35,tw:.75,hz:.12,L:[.18,.32,-.6],R:[-.72,1.2,.2],sl:[.17,.05,-.05,.52,0,0],sr:[-.17,.05,-.05,.38,0,0]},blunt:{fw:.4,tw:.7,hz:.1,L:[-.02,.3,-.58],R:[-.72,1.2,.2],sl:[.1,.02,0,.42,.3,0],sr:[-.1,.06,0,.45,-.38,0]},method:{fw:.25,lx:-.5,tw:.35,hz:.05,L:[.36,.12,-.1],R:[-.66,1.45,.1],sl:[.26,.1,-.18,.4,.15,.5],sr:[-.08,.1,-.18,.4,.15,.5]},truck:{fw:1.3,hz:-.12,L:[.16,.38,.6],R:[-.16,.38,.6],sl:[.16,.05,.08,-.5,0,0],sr:[-.16,.05,.08,-.5,0,0]}},yn=(i,t,e,n)=>({sl:[0,i,0,t,e,n],sr:[0,i,0,t,e,n]}),bu={L:{safety:{fw:.75,L:[.15,.1,.06],R:[-.35,1.25,-.62],...yn(.1,-.05,0,.25)},mute:{fw:1.15,L:[-.15,.11,.1],R:[-.2,1.2,-.7],...yn(.08,-.05,0,-.2)},japan:{fw:.6,tw:.3,L:[-.15,.12,.14],R:[-.2,1.3,-.6],...yn(.14,.25,.2,-.5)},nose:{fw:.9,L:[-.02,.44,.56],R:[-.3,1.2,-.66],...yn(.1,-.5,0,0)},tail:{fw:.7,tw:-.5,L:[.02,.4,-.5],R:[-.5,1.2,-.3],...yn(.1,.5,0,0)},blunt:{fw:1.1,L:[-.12,.36,.44],R:[-.3,1.2,-.6],...yn(.1,-.42,0,-.15)},method:{fw:-.15,hz:.1,L:[.16,.18,.1],R:[-.62,1.42,-.42],...yn(.22,.12,.35,.75)}},R:{safety:{fw:1.1,R:[-.15,.1,-.05],L:[-.1,1.25,.66],...yn(.08,.05,0,-.2)},mute:{fw:.75,R:[.15,.12,-.12],L:[-.2,1.3,.62],...yn(.12,.05,0,.3)},japan:{fw:.8,R:[.14,.14,.02],L:[-.2,1.2,.62],...yn(.12,.1,0,.2)},nose:{fw:.9,tw:.5,R:[-.02,.42,.5],L:[-.5,1.2,.4],...yn(.1,-.5,0,0)},tail:{fw:.9,R:[-.02,.44,-.56],L:[-.2,1.25,.62],...yn(.1,.5,0,0)},blunt:{fw:1.1,R:[-.13,.32,-.42],L:[-.2,1.25,.6],...yn(.1,.4,0,-.15)},method:{fw:.4,R:[.16,.2,-.12],L:[-.4,1.4,.5],...yn(.2,.05,-.4,.6)}}};bu.L.truck=bu.R.truck={fw:1.1,L:[.05,.46,.55],R:[-.08,.46,.55],...yn(.1,-.52,0,0)};function _l(i,t){let e=x.vel.length(),n=G.state=="menu"&&!re.on;if(x.st=="crash"&&Fe.on){$t.uf.value=st(e/20,.05,1),$t.bend(st(Fe.imp*.03,0,.3),st(Fe.imp*.03,0,.3),i),$t.drive(Fe),_y=!0;return}let s={},r=x.lean*st(e/11,.25,1),a=x.wind||0;if(n){let h=_t(1,0,0).applyQuaternion(x.rot),u=g=>$.height(x.pos.x+h.x*g,x.pos.z+h.z*g)-x.pos.y-h.y*g,d=u(.15),f=u(-.15),m=Math.atan2(d-f,.3);s={c:.12,fw:.12,L:[.36,.92,.22],R:[-.36,.92,.22],pl:[.12,-1,-.05],pr:[-.12,-1,-.05],head:Math.sin(t*.5)*.25,hx:Math.sin(t*.8)*.012,sl:[.15,d+.045,0,0,0,m],sr:[-.15,f+.045,0,0,0,m]}}else if(x.st=="ground"){let h=x.crouch,u=x.press,d=x.tilt||0,f=Math.abs(d),m=e>1.5?Math.atan2(x.vel.x,x.vel.z):x.yaw,g=Tn(m-x.yaw),v=Math.abs(g)>Math.PI/2?Tn(g+Math.PI):g,p=Math.abs(g)>Math.PI/2,_=x.arm==1&&x.low||0;s={c:h,fw:.13+Math.max(0,h)*.62+f*.16,lx:d*.62,hx:-d*.07,hz:.02,tw:st(v,-1,1)*.75-a*1.15,head:st(v,-1,1)*.5-d*.35-a*.35+(p?1.5*(x.lean>0?-1:1):0)},p&&(s.tw+=.45*(x.lean>0?-1:1));let M=Math.sin(t*1.7)*.02,y=.092+f*.055+Math.max(0,h)*.03,w=st(Math.tan(st(d,-.95,.95))*y,-.2,.2),T=a*.34;s.L=[.47+f*.06,.86-h*.22+d*.2+M,.17+T-_*.42],s.R=[-.47-f*.06,.86-h*.22-d*.2-M,.17-T-_*.42],s.L[1]-=_*.1,s.R[1]-=_*.1,s.pl=[.3,-.62,-.72],s.pr=[-.3,-.62,-.72],s.sl=[y,-w,d*.1,0,0,0],s.sr=[-y,w,-d*.1,0,0,0];let C=$.height(x.pos.x,x.pos.z),P=C-(x.by??C);if(x.by=C,x.bs=ue(x.bs||0,st(P/Math.max(i,.008)/Math.max(e,4)+.25,-.5,.7),te(16,i)),x.bv2=(x.bv2||0)+((x.bs*.32-(x.bo||0))*150-(x.bv2||0)*13)*i,x.bo=st((x.bo||0)+x.bv2*i,-.14,.24),s.c+=x.bo+Math.sin(t*2.1)*.012+Math.sin(t*19)*.05*(x.wob||0),s.lx+=Math.sin(t*13)*.35*(x.wob||0),x.wob>.1){let b=t*15,S=Math.min(1,x.wob*2.4);s.L=[.62,1.1+Math.sin(b)*.3*S,.1+Math.cos(b)*.32*S],s.R=[-.62,1.1+Math.sin(b+2.4)*.3*S,.1+Math.cos(b+2.4)*.32*S],s.tw+=Math.sin(b*.7)*.25*S}Math.abs(u)>.15&&(s.sl=[y,.07*Math.abs(u),0,.27*u,.05*u,0],s.sr=[-y,.07*Math.abs(u),0,.27*u,-.05*u,0],s.hz=u*.28,s.fw=.24+u*.26,s.c=.3,s.L=[.66,1.16,.02],s.R=[-.66,1.1,.02]);{let b=x.bf||0;if(s.fw+=b*.42,s.hz=(s.hz||0)+b*.13,Math.abs(b)>.3){let S=(Math.abs(b)-.3)*1.3;s.L=[.6,1.02+S*.35,(b<0?.42:-.3)*S+.1],s.R=[-.6,1.02+S*.35,(b<0?.42:-.3)*S+.1]}}if(x.stop>.2){let b=x.lean>0?-1:1,S=x.stop;s.sl=[y,0,.05,0,0,-b*.42*S],s.sr=[-y,0,-.05,0,0,-b*.42*S],s.c=.34,s.tw=-b*.1,s.lx=b*.25,s.L=[.6,1,.22],s.R=[-.6,1,.22]}if((x.skate||0)>.15){let b=Math.sin(t*6.4),S=Math.min(1,x.skate*2);s.sl[4]=.3*S,s.sr[4]=-.3*S,s.sl[0]+=Math.max(0,b)*.16*S,s.sr[0]-=Math.max(0,-b)*.16*S,s.sl[1]+=Math.max(0,-b)*.09*S,s.sr[1]+=Math.max(0,b)*.09*S,s.L[2]+=b*.24*S,s.R[2]-=b*.24*S}}else if(x.st=="air"){let h=x.wy||0,u=x.wx||0,d=x.tk,f=Math.min(1,Math.abs(h)/6),m=Math.min(1,q.air*3.2),g=Math.sin(t*5.3)*.06,v=Math.cos(t*4.1)*.07,p=x.sh*.95+st(-h*.045,-.28,.28);s={c:x.crouch,fw:.1+st(u*.07,-.35,.5)+xe.ry*.3+.5*(d[0]+d[1])/2,tw:st(-a*.55+h*.1,-1,1)-x.sh*.6,head:st(h*.13,-.85,.85)-x.sh*.3,lx:st(h*.05,-.3,.3)},s.L=[.6+.04*m,1.02+.38*m+g-(h<0?.34:0)*f,.06+v+(h>0?-.32:.26)*f],s.R=[-.6-.04*m,1.02+.38*m-g-(h>0?.34:0)*f,.06-v+(h>0?.26:-.32)*f];let _=xe.ly*.3-.05;if(s.sl=[.095,.3*d[0]*(1-d[1]),.05*f,_+.05*f,p+.05,0],s.sr=[-.095,.3*d[1]*(1-d[0]),-.05*f,_-.05*f,p-.05,0],s.pl=[.55,-.1,-.8],s.pr=[-.55,-.1,-.8],pi.t<.32&&!q.grab&&(s.c=.1,s.L[1]-=.22,s.R[1]-=.22),q.grab&&$t.bd)s={...s,...bu[q.grab.s>0?"L":"R"][q.grab.g],abs:1,c:1.05};else if(q.grab){let M=Sy[q.grab.g];M={pl:[.3,-.2,-1],pr:[-.3,-.2,-1],...M},q.grab.s<0&&(M=by(M)),s={...s,...M,c:1.12}}}else if(x.st=="up"){let h=x.ut,u=$t.bd?[[0,{c:1.05,hy:-.16,hz:-.4,fw:.1,L:[.34,.12,-.55],R:[-.34,.12,-.55]}],[.9,{c:1.05,hy:-.1,hz:-.36,fw:.45,L:[.3,.35,.25],R:[-.34,.1,-.5]}],[1.35,{c:.95,hz:-.05,fw:.95,L:[.36,.6,.4],R:[-.36,.6,.4]}],[1.8,{c:.25,fw:.3,L:[.45,1,.2],R:[-.45,1,.2]}]]:[[0,{c:1.18,hy:.02,hz:-.1,fw:1.38,hpitch:-.9,L:[.27,.06,.62],R:[-.27,.06,.62],sl:[.15,.1,-.46,1.05,0,0],sr:[-.15,.1,-.46,1.05,0,0]}],[.75,{c:1.1,hz:-.06,fw:1.15,hpitch:-.8,L:[.27,.06,.58],R:[-.27,.06,.58],sl:[.15,.1,-.44,1,0,0],sr:[-.15,.1,-.44,1,0,0]}],[1.15,{c:.95,hz:-.04,fw:.72,hpitch:-.3,L:[.2,.52,.34],R:[-.3,.12,.46],sl:[.16,0,.16,0,0,0],sr:[-.15,.1,-.44,1,0,0]}],[1.6,{c:.52,fw:.72,L:[.17,.52,.3],R:[-.18,.5,.3],sl:[.16,0,.05,0,0,0],sr:[-.16,0,-.08,0,0,0]}],[1.95,{c:.14,fw:.16,head:.25,tw:-.15,L:[.24,.74,.14],R:[.1,1.1,.26],sl:[.16,0,0,0,0,0],sr:[-.16,0,0,0,0,0]}],[2.2,{c:.12,fw:.14,head:-.1,tw:.1,L:[.3,.82,.12],R:[.04,.98,.3]}],[2.5,{c:.26,fw:.36,L:[.44,.95,.32],R:[-.44,.95,.32]}]],d=0;for(;d<u.length-1&&h>=u[d+1][0];)d++;s=u[d][1]}else if(x.st=="lift"){let h=Math.sin(t*1.3)*.05;s=x.lift.tb?{c:.16,fw:.1,L:[.34,.95,.16],R:[-.34,.95,.16]}:{c:.92,hz:-.12,hy:.06,fw:.02,head:Math.sin(t*.4)*.5,L:[.34,.72,.3],R:[-.34,.72,.3],sl:[.16,.02,.22,.1+h,0,0],sr:[-.16,.02,.22,.1-h,0,0],pl:[.1,-.6,.6],pr:[-.1,-.6,.6]}}else if(x.st=="rail"){let h=Math.sin(t*4.4)*.09+(x.bal||0)*Math.sin(t*9)*.18-(x.rs||0)*.05,u=(x.rk%4+4)%4,d=u==1?-1:u==3?1:0;s={c:.24+Math.max(0,x.arm==1&&x.low||0)*.7+Math.abs(x.rs||0)*.02,fw:.16,lx:h*1+(x.bx||0)*.75,hx:-h*.1-(x.bx||0)*.1,L:[.7,1.22+h*.9,.02],R:[-.7,1.22-h*.9,.02],sl:[.115,0,.03,0,0,0],sr:[-.115,0,-.03,0,0,0],tw:d*.62-a*.8+(x.rs||0)*.1,head:d*.75,pl:[.6,-.2,-.6],pr:[-.6,-.2,-.6]}}{let h=x.st=="ground"?x.press:0,u=x.st=="ground"?(x.land||0)*.3+Math.abs(x.tilt||0)*.13+st((x.bs||0)-.2)*.12:x.st=="rail"?-.03:0,d=x.arm==1&&x.st=="ground"?(x.low||0)*.07:0;$t.bend(u+Math.max(0,h)*.42+d-Math.max(0,-h)*.03,u+Math.max(0,-h)*.46+(x.st=="ground"&&x.arm==1?(x.low||0)*.05:0),i)}$t.uf.value=st(e/24,.06,1.2),x.st=="ground"&&x.lk>.05&&($t.kick(-x.lk*5.2,x.lk*1.1),x.lk=0),$t.set(My({hpitch:0,...s}),te(x.st=="up"?7:14,i),i);let o=x.rot,l=Qe,c=.92;if($t.root.quaternion.copy(o),x.st=="ground"&&$t.root.quaternion.multiply(new _e().setFromAxisAngle(_t(0,0,1),(x.tilt||0)*(x.stop>.2?.4:1))),x.st=="air"){let h=1-Math.exp(-q.air*5);$t.root.position.copy(l).add(_t(0,c*h,0)).sub(_t(0,c*h,0).applyQuaternion(o)),pi.t<.25&&$t.root.position.lerp(l,1-pi.t/.25)}else $t.root.position.copy(l);if(x.st=="up"){let h=(u,d)=>{let f=st((x.ut-u)/(d-u));return f*f*(3-2*f)};$t.blend(h(0,.65),$t.bd?h(0,.65):h(1.35,1.95))}else $t.sn&&($t.sn=null)}var ma=0;function Ip(i){let t=x.vel.length();if(x.st=="ground"&&x.pos.y<$.height(x.pos.x,x.pos.z)+.06){let n=Ca(),s=_t(1,0,0).applyQuaternion(x.rot),r=$.piste(x.pos.x,x.pos.z);if(ma+=t*i,ma>.28){ma=0;let c=($t.bd?.09:.055)+Math.min(.1,x.slip*.012)+(1-r)*.07,h=.65+.35*(1-r)+x.slip*.03;for(let[u,d]of $t.bd?[[ss,0]]:[[ss,.1],[Ar,-.1]]){let f=x.pos.x+s.x*d,m=x.pos.z+s.z*d;u.add(f,Math.max($.height(f,m),x.pos.y-.05)+.022,m,s.x,s.y,s.z,c,h)}}let o=(x.slip*.3+(x.stop||0)*t*.5+Math.abs(x.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7)*i*44;o=Math.floor(o)+(Math.random()<o%1?1:0);let l=(x.tilt||0)>.08?1:(x.tilt||0)<-.08?-1:0;for(let c=0;c<Math.min(o,14);c++){let h=Math.random()-.55,u=l||(Math.random()<.5?1:-1),d=.2*(Math.random()<.5?1:-1),f=Math.random();Vn.emit(x.pos.x+n.x*h*1.3+s.x*d,x.pos.y+.03,x.pos.z+n.z*h*1.3+s.z*d,x.vel.x*(.35+f*.4)+s.x*u*t*.24*f,x.vel.y*.4+.5+f*Math.min(t*.17,3.2),x.vel.z*(.35+f*.4)+s.z*u*t*.24*f,.35+Math.random()*.75,Math.random()<.5?.02+Math.random()*.03:.16+Math.random()*.26)}}else if(ma<9){for(let n of[ss,Ar])n.add(x.pos.x,x.pos.y,x.pos.z,0,0,0,.05,0);ma=10}if(x.st=="rail"&&!/box|log/.test(x.rail.r.type)&&Math.random()<i*50){let n=x.pos;Vn.emit(n.x,n.y+.02,n.z,x.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,x.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=$.N,s=st((x.pos.x/$.S+.5)*n|0,0,n-1),r=st((x.pos.z/$.S+.5)*n|0,0,n-1),a=Vn.m.material.uniforms.uLit;a.value=ue(a.value,$.M[(r*n+s)*4+3]/255,te(6,i))}let e=wa.wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=x.pos.x+x.vel.x+Math.cos(n)*s,a=x.pos.z+x.vel.z+Math.sin(n)*s;Vn.emit(r,$.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}Vn.update(i,e)}function wy(){if(!wa.night)return;G.state=="menu"&&(At.yaw=0);let i=G.state=="drone"?_t(0,0,-1).applyQuaternion(Tt.quaternion):_t(Math.sin(At.yaw),0,Math.cos(At.yaw)),t=G.state=="drone"?Tt.position:Qe;rs.position.copy(t).add(_t(0,1.5,0)).addScaledVector(i,.3),rs.target.position.copy(t).addScaledVector(i,12).add(_t(0,-1.2,0)),rs.target.updateMatrixWorld();let e=($.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);Eu.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150*st(wa.night*1.5):0,r&&n.position.copy(r[1])})}var At={yaw:0,pos:_t(),look:_t(),init:1,shake:0,fov:62},Qe=_t(),Ty=["Follow","Low and close","Wide","Rider view"];function Ay(i,t){let e=x.vel,n=Math.hypot(e.x,e.z),s=e.length();n>(x.st=="crash"?3:1.5)&&!x.pipe&&(At.yaw+=Tn(Math.atan2(e.x,e.z)-At.yaw)*te(x.st=="air"?1.4:x.st=="crash"?.8:4,i));let r=G.cam,a=At.yaw,o=x.st=="air"?Math.min(1,q.air*1.2):0,[l,c,h]=[[4.1,1.55,.92],[2.9,.65,.85],[8,3.6,1],[0,0,0]][r],u=Tt.aspect<1?1.35:1,d=_t(Math.sin(a),0,Math.cos(a)),f=Qe.clone();if(r==3){$t.root.updateMatrixWorld();let g=$t.head.getWorldPosition(_t()),v=$t.root.quaternion;g.add(_t(0,.17,.14).applyQuaternion(v)),Tt.position.copy(g),Tt.up.copy(Rs).applyQuaternion(v),Tt.lookAt(g.clone().add(_t(0,-.22,1).applyQuaternion(v))),$t.head.visible=!1}else{let g=f.clone().addScaledVector(d,-(l+o*.8+s*.025)*u);g.y=f.y+(c+o*.2)*u-st(e.y/Math.max(n,3),-.75,.3)*l*.55;let v=$.height(g.x,g.z)+.45;g.y<v&&(g.y=v),$t.head.visible=!0,Tt.up.set(0,1,0);let p=f.clone().add(_t(0,h,0)).addScaledVector(d,1+s*.03);At.init&&(At.pos.copy(g),At.look.copy(p),At.init=0),At.pos.x=ue(At.pos.x,g.x,te(13,i)),At.pos.z=ue(At.pos.z,g.z,te(13,i)),At.pos.y=ue(At.pos.y,g.y,te(x.st=="air"?5:10,i)),At.look.lerp(p,te(18,i));let _=$.height(At.pos.x,At.pos.z)+.35;At.pos.y<_&&(At.pos.y=_),Tt.position.copy(At.pos),Tt.lookAt(At.look),Tt.rotateZ(-(x.tilt||0)*.05)}At.shake*=Math.exp(-5*i);let m=At.shake*.12+st((s-22)/40)*.012;Tt.position.x+=Math.sin(t*47)*m,Tt.position.y+=Math.sin(t*59)*m,At.fov=ue(At.fov,(r==3?84:62)+st(s/32)*20,te(3,i)),Tt.fov=At.fov*(Tt.aspect<1?1.12:1),Tt.updateProjectionMatrix()}var Es={y:0,c:0};function Ey(i,t){let e=G.page=="cust"?1:0;Es.c=ue(Es.c,e,te(5,t)),Es.y+=-(xe.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=x.pos,r=Xt.uSun.value,a=x.yaw+st(Tn(Math.atan2(r.x,r.z)-x.yaw),-.95,.95)+Es.y+(e?0:Math.sin(i*.09)*.22),o=ue(n?3.7:4.6,n?3:3.8,Es.c),l=ue(.62,1.02,Es.c);Tt.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let c=$.height(Tt.position.x,Tt.position.z)+.35;Tt.position.y<c&&(Tt.position.y=c),Tt.up.set(0,1,0),Tt.lookAt(s.x,s.y+ue(1.22,1,Es.c),s.z),Tt.fov=n?46:58,Tt.updateProjectionMatrix(),n?Tt.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):Tt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),$t.head.visible=!0}var re={i:-1,c:null,t:0,on:!1,L:[]},Cy={spin:(i,t,e)=>({rx:i.st=="ground"&&i.pos.z>t-15?e:0,lx:i.st=="ground"&&i.pos.z>t-3?e:0,...i.st=="air"&&q.air>1?{rx:-e*.4}:{},rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&q.air>.35&&q.air<1.3?{lb:1,ly:0}:{}}),flip:(i,t,e)=>({ry:i.st=="ground"&&i.pos.z>t-3?e:0,rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&q.air>.5&&q.air<1.3?{rb:1}:{}}),grab:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&q.air>.22&&q.air<1.45?e>0?{lb:1,lx:-1}:{rb:1,ly:-1}:{}}),cork:(i,t,e)=>{let n=i.st=="ground";return{rx:n&&i.pos.z>t-12?e:0,lx:n&&i.pos.z>t-3?.7*e:0,ly:n&&i.pos.z>t-3?-.8:0,lt:n&&i.pos.z>t-9&&i.pos.z<t-1?1:0}},shifty:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&q.air>.3&&q.air<1.2?{lx:e,rx:-e}:{}}),rail:(i,t,e)=>i.st=="rail"?{lx:q.railT>.12&&q.railT<.42?.85*e:0}:{},none:()=>({})};function Ry(){let i=[],t=$.park.sc.filter(l=>l.k=="jump"&&l.h>2),e=$.rails.filter(l=>/rainbow|kink|s|flatdown/.test(l.type)&&l.len>11),n=$.park.sc.filter(l=>l.k=="cliff"),s=[["cork",1],["grab",1],["flip",-1],["spin",-1],["shifty",1],["grab",-1],["spin",1]];t.forEach((l,c)=>i.push({x:l.x,z:l.z-l.R-(l.h>4?52:42),l:l.z,sp:l.h>4?62:l.h>3?53:46,m:s[c%7][0],a:s[c%7][1],e:[l.x+(c%2?1:-1)*(l.w/2+4.5),l.z+l.T*.75],big:1})),e.slice(0,8).forEach((l,c)=>{let h=l.pts[0],u=l.pts[l.pts.length-1];i.push({x:h[0],z:h[2]-25,l:h[2],sp:31,m:"rail",a:c%2?1:-1,e:[h[0]+(c%2?3.4:-3.4),(h[2]+u[2])/2+3]})}),n.forEach((l,c)=>i.push({x:l.x,z:l.z-38,l:l.z,sp:36,m:c%2?"grab":"none",a:1,e:[l.x+5,l.z+13],big:1}));let r=[],a=i.filter(l=>l.big),o=i.filter(l=>!l.big);for(let l=0;l<Math.max(a.length,o.length);l++)a[l*3%a.length]&&r.push(a[l*3%a.length]),o[l]&&r.push(o[l]);return r}function Su(i){re.on=i,i?(re.L=Ry(),re.t=99,re.i=-1,Lp()):ut("fade").className=""}function Lp(){re.i++;let i=re.c=re.L[re.i%re.L.length];if(!i)return;let t={...Jt};Object.assign(Jt,{x:i.x,z:i.z,yaw:0,sp:i.sp,sw:!1}),Cn(),Object.assign(Jt,t),re.t=0,re.cam=re.i%3,re.land=0,re.s=1,At.init=1,ki()}function Py(i,t){let e=re.c;if(!e)return;re.t+=i;let n=xe,s=x.st=="air"&&q.air>.15,r=x.st=="crash"?.75:s?.55:1;re.s=ue(re.s,r,te(6,i)),xe={...Gp,...x.st=="ground"?{lx:st((x.pos.x-e.x)*.1+x.vel.x*.16,-.5,.5)}:x.st=="air"&&q.air>.25&&e.m!="flip"&&e.m!="cork"?{ly:.35}:{},...re.t>.1?Cy[e.m](x,e.l,e.a):{},e:{}},Ui+=i*re.s;{let g={land:Wt.land,tough:Wt.tough,mag:Wt.mag};for(Wt.land=1.3,Wt.tough=1.6,Wt.mag=1.6;Ui>=Ni;)Pu(Ni),Ui-=Ni;Object.assign(Wt,g)}Qe.lerpVectors(x.prev,x.pos,Ui/Ni),x.pos.distanceTo(x.prev)>3&&Qe.copy(x.pos),_l(i*re.s,t),Ip(i*re.s),xe=n,x.pos.z>e.l+6&&(x.st=="ground"||x.st=="crash")&&(re.land+=i);let a=x.st=="crash"?3.6:1.5,o=re.land>a||re.t>11;ut("fade").className=o||re.t<.18?"on":"",(re.land>a+.32||re.t>11.4)&&Lp();let l=Qe,c=innerWidth>innerHeight,h=c?1:1.3,u;re.cam==0||x.pos.z<e.l-26?(u=_t(l.x+(re.i%2?4.2:-4.2)*h,l.y+1,l.z+2.6),At.pos.lerp(u,At.init?1:te(7,i))):re.cam==1?(u=_t(e.e[0],$.height(e.e[0],e.e[1])+1.1,e.e[1]),At.pos.lerp(u,1)):(u=_t(l.x+2.2,l.y+2.4,l.z-5.4*h),At.pos.lerp(u,At.init?1:te(5,i))),At.init=0;let d=$.height(At.pos.x,At.pos.z)+.4;At.pos.y<d&&(At.pos.y=d),Tt.position.copy(At.pos),Tt.up.set(0,1,0),At.look.lerp(l.clone().add(_t(0,.95,0)),te(16,i)),re.t<.05&&At.look.copy(l),Tt.lookAt(At.look);let f=Tt.position.distanceTo(l);Tt.fov=st(2*Math.atan(2.5*h/f)*57.3,17,62),Tt.updateProjectionMatrix(),c?Tt.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):Tt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.2,innerWidth,innerHeight),$t.head.visible=!0;let m=x.st=="crash"?"Bail":x.st=="rail"?Sl():q.air>.75?Rl():"";m&&(ut("dtr").textContent=m)}var Le=null,ht={t:0,play:!0,sp:1,cam:0,ui:!0,rec:null,tri:_t()},wl=["Follow","Side","Front","Tripod","Free camera","Keyframes"],wr=[.1,.25,.5,1,2];function Iu(){if(!Le||Le.len<1){ai("Ride first, then replay");return}Fi("hud"),G.state="replay",document.body.dataset.v="replay",ut("hud").hidden=!0,ut("rep").hidden=!1,Ps(0),Object.assign(ht,{t:Math.max(0,Le.len-8),play:!0,sp:3,cam:0,ui:!0,rec:null});let i=Le.show(ht.t);ht.tri.fromArray(i.p).add(_t(4,1.6,7)),Lt.p.copy(ht.tri),Is()}function Lu(){ht.rec&&ht.rec.stop(),ut("rep").hidden=!0,G.state="pause",$t.head.visible=!0,ba(),Fi("pause")}function Is(){ut("rpl").textContent=ht.play?"Pause":"Play",ut("rsp").textContent=wr[ht.sp]+"x",ut("rcm").textContent=wl[ht.cam],ut("rky").textContent=Le.keys.length?`Keyframe (${Le.keys.length})`:"Keyframe",ut("rtl").max=Le.len,ut("rkm").innerHTML=Le.keys.map(i=>`<i style="left:${i.t/Le.len*100}%"></i>`).join(""),ut("rep").className=ht.ui?"":"off"}var mi={play(){ht.play=!ht.play,ht.t>=Le.len-.05&&(ht.t=0)},speed(){ht.sp=(ht.sp+1)%wr.length},cam(i=1){if(ht.cam=(ht.cam+i+wl.length)%wl.length,ht.cam==3&&ht.tri.copy(Tt.position),ht.cam==4){Lt.p.copy(Tt.position);let t=_t(0,0,-1).applyQuaternion(Tt.quaternion);Lt.yaw=Math.atan2(t.x,t.z),Lt.pit=Math.asin(st(t.y,-1,1))}},key(){Le.addKey(ht.t,Tt),de.ui(1)},clear(){Le.keys=[]},hide(){ht.ui=!ht.ui},close:Lu,save:Iy};function Iy(){if(ht.rec)return;let i=ut("c");if(!i.captureStream||!window.MediaRecorder){ut("rst").textContent="This device cannot record video";return}let t=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(r=>MediaRecorder.isTypeSupported(r))||"",e=i.captureStream(60),n=[],s=ht.rec=new MediaRecorder(e,{mimeType:t||void 0,videoBitsPerSecond:14e6});s.ondataavailable=r=>r.data.size&&n.push(r.data),s.onstop=()=>{ht.rec=null,ht.ui=!0,Is();let r=/mp4/.test(t),a=new Blob(n,{type:r?"video/mp4":"video/webm"}),o=`fall-line-${Date.now()}.${r?"mp4":"webm"}`;if(be&&be.saveChunk){let l=new FileReader;l.onload=()=>{let c=l.result.split(",")[1];for(let h=0;h<c.length;h+=7e5)be.saveChunk(o,c.slice(h,h+7e5),h+7e5>=c.length)},l.readAsDataURL(a)}else{let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}ut("rst").textContent="Saved "+o},ht.end=(ht.t<Le.len-1,Le.len),ht.t>Le.len-1&&(ht.t=0),ht.play=!0,ht.ui=!1,Is(),s.start(500)}function Ly(i,t){let e=xe.e;if(!ht.rec){if(e.start||e.b)return Lu();(e.a||e.hold)&&mi.play(),e.x&&mi.key(),e.y&&mi.hide(),e.right&&mi.cam(1),e.left&&mi.cam(-1),e.up&&(ht.sp=Math.min(4,ht.sp+1)),e.down&&(ht.sp=Math.max(0,ht.sp-1));let d=xe.rt-xe.lt;Math.abs(d)>.1&&(ht.t+=d*i*6,ht.play=!1),(e.a||e.hold||e.x||e.y||e.nx||e.ny||e.rt||e.lt||e.left||e.right||e.up||e.down)&&Is()}ht.play&&(ht.t+=i*wr[ht.sp]),ht.t>=Le.len&&(ht.rec?ht.rec.stop():ht.t=0),ht.t=st(ht.t,0,Le.len);let n=Le.show(ht.t);Qe.fromArray(n.p);let s=Qe,r=_t().fromArray(n.v),a=Math.hypot(r.x,r.z),o=a>1?Math.atan2(r.x,r.z):At.yaw;At.yaw+=Tn(o-At.yaw)*te(5,i);let l=_t(Math.sin(At.yaw),0,Math.cos(At.yaw)),c=_t(l.z,0,-l.x),h=s.clone().add(_t(0,.95,0));$t.head.visible=!0,Tt.up.set(0,1,0);let u=null;if(ht.cam==0?u=s.clone().addScaledVector(l,-4.6).add(_t(0,1.9,0)):ht.cam==1?u=s.clone().addScaledVector(c,4.4).addScaledVector(l,.6).add(_t(0,.95,0)):ht.cam==2?u=s.clone().addScaledVector(l,4.4).addScaledVector(c,1.2).add(_t(0,.8,0)):ht.cam==3&&(u=ht.tri.clone()),!(ht.cam==5&&Le.path(ht.t,Tt)))if(ht.cam==4||ht.cam==5){ht.cam==5&&(ut("rst").textContent="Add keyframes with the free camera first");let d=xe,f=_t(Math.sin(Lt.yaw),0,Math.cos(Lt.yaw)),m=_t(-f.z,0,f.x),g=9*i;Lt.yaw-=d.rx*1.7*i,Lt.pit=st(Lt.pit+d.ry*1.2*i,-1.45,1.2),Lt.p.addScaledVector(f,d.ly*g).addScaledVector(m,d.lx*g),Lt.p.y+=((d.rb||d.kup?1:0)-(d.lb||d.kdn?1:0))*g*.7;let v=$.height(Lt.p.x,Lt.p.z)+.3;Lt.p.y<v&&(Lt.p.y=v),Tt.position.copy(Lt.p),Tt.lookAt(Lt.p.clone().add(_t(Math.sin(Lt.yaw)*Math.cos(Lt.pit),Math.sin(Lt.pit),Math.cos(Lt.yaw)*Math.cos(Lt.pit)))),Tt.fov=50}else{let d=$.height(u.x,u.z)+.35;u.y<d&&(u.y=d),u.distanceTo(At.pos)>25&&At.pos.copy(u),At.pos.lerp(u,ht.cam==3?1:te(8,i)),Tt.position.copy(At.pos),Tt.lookAt(h),Tt.fov=ht.cam==3?st(2*Math.atan(2.6/Tt.position.distanceTo(s))*57.3,12,60):54}if(Tt.updateProjectionMatrix(),ht.play&&n.st!="air"){let d=r.length(),f=(n.sl*.3+(n.st=="crash"?1:.1))*Math.min(1,d/7)*i*40*wr[ht.sp];for(let m=0;m<Math.min(12,f+(Math.random()<f%1?1:0));m++)Vn.emit(s.x+Math.random()*.6-.3,s.y+(n.st=="crash"?-.1:.04),s.z+Math.random()*.6-.3,r.x*.5+Math.random()*2-1,.6+Math.random()*2,r.z*.5+Math.random()*2-1,.4+Math.random()*.7,Math.random()<.5?.03:.2+Math.random()*.25)}Vn.update(ht.play?i*wr[ht.sp]:0,0),(document.activeElement!=ut("rtl")||ht.play)&&(ut("rtl").value=ht.t),ut("rtm").textContent=`${ht.t.toFixed(1)} / ${Le.len.toFixed(1)} s`,ut("rnm").textContent=n.tr||"",(ht.lk=(ht.lk||0)-i)<0&&(ht.lk=.1,os.send({t:"rep",tm:ht.t,len:Le.len,play:ht.play,sp:wr[ht.sp]+"x",cam:wl[ht.cam],keys:Le.keys.length,tr:n.tr||"",msg:ut("rst").textContent}))}var Lt={p:_t(),yaw:0,pit:-.35,obj:0},Er=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],as=new ln;{let i=new he(new Fo(.55,.8,40).rotateX(-Math.PI/2),new Xn({color:16734751,transparent:!0,opacity:.9,side:Ae,depthTest:!1})),t=new he(new No(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new Xn({color:16734751,depthTest:!1}));as.add(i,t),as.visible=!1,Ge.add(as)}function Ls(i){i?(G.state="drone",Lt.p.copy(x.pos).add(_t(-Math.sin(At.yaw)*7,5,-Math.cos(At.yaw)*7)),Lt.yaw=At.yaw,Lt.pit=-.35,as.visible=!0,ut("drone").hidden=!1,Dp()):(G.state="play",as.visible=!1,ut("drone").hidden=!0,At.init=1)}var Dp=()=>{ut("dobj").textContent=Er[Lt.obj][0]};function Up(i,t){let e=_t(Math.sin(Lt.yaw),0,Math.cos(Lt.yaw)),n=_t(-e.z,0,e.x),s=(10+Math.max(0,Lt.p.y-$.height(Lt.p.x,Lt.p.z))*.8)*i;Lt.yaw-=t.rx*1.9*i,Lt.pit=st(Lt.pit+t.ry*1.3*i,-1.45,.7),Lt.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),Lt.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=$.hd-45;Lt.p.x=st(Lt.p.x,-r,r),Lt.p.z=st(Lt.p.z,-r,r);let a=$.height(Lt.p.x,Lt.p.z)+1;Lt.p.y<a&&(Lt.p.y=a),Tt.position.copy(Lt.p),Tt.up.set(0,1,0);let o=_t(Math.sin(Lt.yaw)*Math.cos(Lt.pit),Math.sin(Lt.pit),Math.cos(Lt.yaw)*Math.cos(Lt.pit));Tt.lookAt(Lt.p.clone().add(o)),Tt.fov=62,Tt.updateProjectionMatrix();let l=Lt.p.clone();for(let h=0;h<160&&(l.addScaledVector(o,.6),!(l.y<$.height(l.x,l.z)));h++);Lt.t=l,as.position.set(l.x,$.height(l.x,l.z)+.06,l.z),as.rotation.y=Lt.yaw;let c=t.e;(c.a||c.x)&&Tl(l.x,l.z,Lt.yaw,c.a),c.y&&(Lt.obj=(Lt.obj+1)%Er.length,Dp()),(c.rt||c.hold)&&Dy(),(c.lt||c.b)&&wu(),(c.up||c.start)&&Ls(!1)}function Tl(i,t,e,n){Object.assign(Jt,{x:i,z:t,yaw:e,n:"Session marker"}),ai(n?"Spawn set":"Session marker set"),de.ping(1),n&&(Ls(!1),Cn(),ki())}function Np(i,t,e,n){$.placed.push({...i,x:+t.toFixed(2),z:+e.toFixed(2),a:+n.toFixed(3)}),ve.set("ob."+G.place,$.placed),$.addObj($.placed[$.placed.length-1]),$.buildFeatures(),de.ping(2),Fp()}function Dy(){let i=Lt.t;i&&Np(Er[Lt.obj][1],i.x,i.z,Lt.yaw)}function wu(){if($.placed.length){$.placed.pop(),ve.set("ob."+G.place,$.placed),$.features=[],$.rails=[],$.placeFeatures();for(let i of $.placed)$.addObj(i);$.buildFeatures(),de.hit(.3,300),Fp()}}var os=new ol("game",i=>{if(i.t=="hello"&&(Du(),Al()),i.t!="cmd")return;de.init();let t=i.a,e=()=>{G.state=="drone"&&Ls(!1),(G.state=="pause"||G.state=="tweak"&&!G.tm)&&dn(),G.state=="replay"&&(Lu(),dn()),G.state=="menu"&&$.H&&ku()};if(t=="reset"){let n=G.state;e(),n!="menu"&&G.state=="play"&&Cn()}if(t=="mark"&&G.state=="play"&&Tl(x.pos.x,x.pos.z,Math.atan2(x.vel.x,x.vel.z)),t=="cam"&&Bu(),t=="sky"&&$.H&&(Ea(i.k),G.state=="menu"&&Uu()),t=="pause"&&dn(),t=="spot"&&$.H&&(Pl(i.i),e(),Cn(),ki(),ai(Jt.n)),t=="tp"&&$.H){let n=$.grad(i.x,i.z,8);e(),Tl(st(i.x,-960,960),st(i.z,-960,960),Math.atan2(-n[0],-n[1]),1)}t=="park"&&On[i.k]&&i.k!=G.place&&G.state!="load"&&Il(i.k),t=="put"&&$.H&&Er[i.o]&&Np(Er[i.o][1],st(i.x,-960,960),st(i.z,-960,960),i.r),t=="undo"&&$.H&&wu(),t=="clear"&&$.H&&($.placed.length=1,$.placed[0]?wu():$.placed.length=0),t=="speed"&&(Jt.sp=st(Jt.sp+i.d,0,110)),t=="stance"&&(Jt.sw=!Jt.sw),t=="preset"&&(En=i.k,Ml(0)),t=="tw"&&Hn[i.k]&&(Wt[i.k]=st(+i.v,Hn[i.k][2],Hn[i.k][3]),ve.set("tw5",Wt),ve.set("mine5",{...Wt}),En="My setup",ve.set("pn5",En),G.state=="tweak"&&Ta()),t=="rep"&&(i.k=="open"?(G.state=="play"&&dn(),G.state=="pause"&&Iu()):G.state=="replay"&&(i.k=="seek"?(ht.t=st(+i.v,0,Le.len),ht.play=!1):mi[i.k]&&mi[i.k](),G.state=="replay"&&Is())),Al()});function Al(){os.send({t:"v",v:G.state,park:G.place,parks:Object.entries(On).map(([i,t])=>[i,t.n]),spots:($.spots||[]).map(i=>i.n),sky:G.sky,skies:[["cycle","Full day"],...Object.entries(Zn).map(([i,t])=>[i,t.n])],pn:En,pre:Object.keys(yu),tw:Object.keys(Hn).filter(i=>i!="stab").map(i=>[i,Hn[i][0],Hn[i][2],Hn[i][3],Hn[i][4],Wt[i]]),obj:Er.map(i=>i[0]),sp:Jt.sp,sw:Jt.sw,bd:!!$t?.bd,np:($.placed||[]).length})}function Du(){if(!$.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*$.S*.995,a=(n/(i-1)-.5)*$.S*.995;t[n*i+s]=Math.round($.base(r,a)*4)/4,e[n*i+s]=+$.samp($.mf,r,a).toFixed(1)}os.send({t:"map",n:i,h:t,f:e,S:$.S,place:On[G.place].n,runs:[],lifts:$.lifts.map(n=>n.p),route:null,lake:$.lake,hw:$.hw,L:$.L,...zp()})}function zp(){return{kick:$.features.filter(i=>i.L>5).map(i=>[i.x,i.z,i.s,i.c,i.L,i.w]),rails:$.rails.map(i=>i.pts.filter((t,e,n)=>e%3==0||e==n.length-1).map(t=>[+t[0].toFixed(1),+t[2].toFixed(1)]))}}var Fp=()=>{os.send({t:"obj",...zp()}),Al()};function Fi(i){for(let t of["menu","hud","pause","tweak","load"])ut(t).hidden=t!=i;i!="hud"&&(ut("drone").hidden=!0,as.visible=!1),ut("rep").hidden=!0,document.body.dataset.v=i,setTimeout(Al,0),setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):kp()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var kp=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function Uy(i){let t=kp();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){zu(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,u=c.y+c.height/2-r,d=h*i.nx+u*(i.nx?0:i.ny),f=Math.abs(i.nx?u:h);if(d<=4)continue;let m=d+f*2.4;m<o&&(o=m,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&An.kind=="pad"&&e.click()}var ml=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function Ra(i){let t=G.page;G.page=i,i=="cust"?(Su(!1),Ll(),Qe.copy(x.pos),ki()):(!re.on||t=="cust")&&Su(!0);for(let n of document.querySelectorAll("#menu [data-pg]"))n.hidden=n.dataset.pg!=i;ut("go").hidden=i!="park",document.querySelector(".foot").hidden=i!="main",ut("dem").hidden=i=="cust",document.body.dataset.pg=i;let e=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>(document.querySelector(`#menu [data-pg="${i}"] [aria-pressed=true]`)||e)?.focus({preventScroll:!0}),30)}function Uu(){ut("mpark").textContent=On[G.place].n,ut("dpk").textContent=On[G.place].n,ut("places").innerHTML=Object.entries(On).map(([i,t])=>ml("p",i,i==G.place,`<img src="img/${i}.jpg" alt=""><b>${t.n}</b><span>${t.d}</span>`)).join(""),ut("spots").innerHTML=($.spots||[]).map((i,t)=>ml("r",t,t==G.spot,i.n)).join(""),ut("skies").innerHTML=[["cycle",{n:"Full day"}],...Object.entries(Zn)].map(([i,t])=>ml("s",i,i==G.sky,t.n)).join(""),ut("quals").innerHTML=Object.keys(gu).map(i=>ml("q",i,i==G.q,i[0].toUpperCase()+i.slice(1))).join(""),Nu()}var fu=i=>"#"+il[i].toString(16).padStart(6,"0"),Ny=[["gear","Ride"],["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Graphic"]];function Nu(){ut("fits").innerHTML=sl.map((i,t)=>`<button data-f="${t}"><u style="background:${fu(i.tc)}"></u><u style="background:${fu(i.pc)}"></u>${i.n}</button>`).join(""),ut("cust").innerHTML=Ny.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${ua[i]?ua[i][G.look[i]]:`<em style="background:${fu(G.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function zu(i,t){let e=ua[i]?ua[i].length:il.length;G.look[i]=(G.look[i]+t+e)%e,ve.set("look",G.look),$t.setFit(G.look),Nu(),document.querySelector(`[data-c=${i}]`)?.focus()}var Ma="General";function Ta(){ut("pn").textContent=En,ut("tws").innerHTML=mp.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==Ma}">${i}</button>`+(i==Ma?t.map(e=>{let[n,,s,r,a]=Hn[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${Wt[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of mp)i==Ma&&t.forEach(Bp)}var Bp=i=>{ut("o_"+i).textContent=i=="stab"?Wt[i]?"On":"Off":(+Wt[i]).toFixed(i=="grav"?1:2)};function Ml(i){let t=ve.get("mine5",null),e=[...Object.keys(yu),...t?["My setup"]:[]];En=e[(Math.max(0,e.indexOf(En))+i+e.length)%e.length];for(let n in Hn)Wt[n]=Hn[n][1];Object.assign(Wt,En=="My setup"?t:yu[En]),ve.set("tw5",Wt),ve.set("pn5",En),Ta()}document.addEventListener("input",i=>{if(i.target.id=="rtl"){ht.t=+i.target.value,ht.play=!1,Is();return}let t=i.target.dataset?.t;t&&(Wt[t]=+i.target.value,Bp(t),ve.set("tw5",Wt),En!="My setup"&&(En="My setup",ut("pn").textContent=En),ve.set("mine5",{...Wt}))});function Pl(i){G.spot=i;let t=$.spots[i];Object.assign(Jt,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}var vp=1;async function Il(i){re.on=!1,ut("load").style.backgroundImage=`linear-gradient(#0b142499,#0b1424e6),url(img/${i}.jpg)`,G.state="load",G.place=i,ve.set("park",i),Fi("load"),ut("ln").textContent=On[i].n;let t=e=>{ut("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),$.placed=ve.get("ob."+i,[]);try{await $.load(i,structuredClone(On[i]),t)}catch(e){ut("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}uy(),t(.8),await new Promise(e=>setTimeout(e,20)),i=="nightshift"?Ie.h=21.5:Ie.h>19.5&&(Ie.h=8.5),Ea(Jn.get("sky")||On[i].time),Pl(0),!window.__lock||window.__warm?(t(.88),Ll(),Qe.copy(x.pos),ki(),G.state="warm",await op(Ce,Ge,Tt,()=>{for(let e=0;e<4;e++)Vn.emit(x.pos.x,x.pos.y+1,x.pos.z,0,1,0,.5,.05);Gu(1/60,0),Pn.render(1/60)}),t(1)):au(Ge),Fu(vp?"main":"park"),vp=0,Du()}function Ll(){Cn(),x.vel.set(0,0,0);let i=$.grad(x.pos.x,x.pos.z,4);x.yaw=Math.atan2(-i[0],-i[1])+1.45,x.rot.copy(Cs(_t(-i[0]*.12,1,-i[1]*.12).normalize(),x.yaw))}function Fu(i="main"){G.state="menu",re.on=!1,G.page="",Fe.on=!1,Ll(),Qe.copy(x.pos),ki(),Uu(),Fi("menu"),Ra(i)}function ku(){re.on=!1,Le.clear(),ut("fade").className="",Ps(0),Cn(),ki(),G.state="play",q.time=0,q.maxv=0,Fi("hud"),ai(On[G.place].n,Jt.n),de.music(!0),Du()}function dn(){G.state=="play"||G.state=="drone"?(G.state="pause",ba(),Fi("pause")):G.state=="tweak"&&G.tm?(G.tm=0,Fu()):/pause|tweak/.test(G.state)&&(G.state="play",Fi("hud"),At.init=1)}function ba(){ut("pspd").textContent=Jt.sp+" km/h",ut("pstn").textContent=Jt.sw?"Switch":"Regular"}function Op(){if(G.state=="tweak")return dn();/play|pause/.test(G.state)&&(G.state="tweak",Ta(),Fi("tweak"))}function Bu(){G.cam=(G.cam+1)%4,ve.set("cam",G.cam),At.init=1,ai(Ty[G.cam])}function zy(){let i=["cycle",...Object.keys(Zn)];Ea(i[(i.indexOf(G.sky)+1)%i.length]),ai(G.sky=="cycle"?"Full day":Zn[G.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;de.init();let e=t.dataset,n=s=>{Uu(),document.querySelector(s)?.focus()};if(e.p&&e.p!=G.place)Il(e.p);else if(e.r!=null)Pl(+e.r),n(`[data-r="${e.r}"]`);else if(e.s)Ea(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign(G.look,sl[+e.f],{gear:G.look.gear}),ve.set("look",G.look),$t.setFit(G.look),Nu(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)zu(e.c,+(i.target.dataset.step||1));else if(e.o)Ma=Ma==e.o?"":e.o,Ta(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)Ra(e.go);else if(e.q)ve.set("q",e.q),location.reload();else if(e.w)mi[e.w](),G.state=="replay"&&Is();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};Up(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:ku,resume:dn,pause:dn,tweak:Op,menu(){Fu()},reset(){Cn(),dn()},cam:Bu,sky:zy,drone(){G.state=="pause"&&dn(),G.state=="play"&&Ls(!0)},slow(){Jt.sp=st(Jt.sp-4,0,110),ba()},fast(){Jt.sp=st(Jt.sp+4,0,110),ba()},stance(){Jt.sw=!Jt.sw,ba()},replay:Iu,mark(){Tl(x.pos.x,x.pos.z,Math.atan2(x.vel.x,x.vel.z)),G.state=="pause"&&dn()},twreset(){En="Realistic",Ml(0)},pprev(){Ml(-1)},pnext(){Ml(1)},tweakm(){re.on=!1,ut("fade").className="",Cn(),x.vel.set(0,0,0),Ll(),Qe.copy(x.pos),ki(),G.state="tweak",G.tm=1,Ta(),Fi("tweak")},ride(){let s=$.nearLift(x.pos)},ov(){G.ov=!G.ov,ve.set("ov2",G.ov)},mus(){G.mus=de.mus=!G.mus,ve.set("mus",G.mus),G.mus||de.music(!1),t.textContent=G.mus?"Music on":"Music off"},snd(){G.snd=de.on=!de.on,ve.set("snd",G.snd),t.textContent=G.snd?"Sound on":"Sound off"},deck(){be&&be.toggleDeck?be.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){ut("help").hidden=!ut("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});ut("lift").addEventListener("pointerdown",()=>{An.kind="touch",An.t.x=1});var yp=null;document.addEventListener("focusin",i=>{i.target!=yp&&/BUTTON|INPUT/.test(i.target.tagName)&&(yp=i.target,de.ui(0))});document.addEventListener("click",i=>{i.target.closest("button:not([data-k])")&&de.ui(1)});be&&setTimeout(()=>de.init(),300);document.addEventListener("visibilitychange",()=>{document.hidden&&G.state=="play"&&dn()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||be)&&(ut("inst").hidden=!0);(!document.documentElement.requestFullscreen||be)&&(ut("fullb").hidden=!0);ut("sndb").textContent=G.snd?"Sound on":"Sound off";ut("musb").textContent=G.mus?"Music on":"Music off";var Tu=0,gl=1,du=0,ga=null,Ui=0,_p=0,Fy=0,xl=0,xa=0,Ni=1/120,va={hold:0,lt:0,rt:0,a:0},ky=_t(),By=_t(),Mp=_t(),Ou=sp(Ce.getContext()),El=new ul(Ce.getContext()),Vu=ip(Math.min(He.hp,Math.max(480,Math.min(Ce.domElement.width,Ce.domElement.height))),720,!!ri,!!He.bloom),Hu=["v9",Ou,G.q].join("|"),pu=ve.get("perf",null),es=pu&&pu.k==Hu?pu:null,bp={lod:He.lod,near:He.near},is=new cl(be?.refresh?.()||60),xi=new hl(Vu.length,{lv:Jn.get("safe")?9:es?es.lv:Sa?rp(Ou):0,cpu:es?.cpu||0,ban:es&&Date.now()-es.at<4*864e5?es.ban:99,fast:es?es.fast:!0});function Vp(i){let t=Vu[xi.lv],e=[1,.82,.68][xi.cpu],n=yl;yl=t.s,ri&&(ri.enabled=t.L),Au.enabled=t.B,He.lod=$.q.lod=bp.lod*e,He.near=$.q.near=Math.round(bp.near*e),n!=yl&&Aa(),i||ve.set("perf",{k:Hu,at:Date.now(),...xi.save()})}Vp(1);window.flHz=i=>is.hz=i;window.flHeat=i=>xi.heat=i;window.flTrim=()=>Ce.renderLists.dispose();window.flPause=()=>{(G.state=="play"||G.state=="drone")&&dn(),de.c?.suspend()};window.flResume=()=>de.c?.resume();window.flBack=()=>/load|warm|boot/.test(G.state)||G.state=="menu"&&G.page=="main"?"exit":(G.state=="play"?dn():__g.back?__g.back():/pause|tweak/.test(G.state)?dn():G.state=="menu"?Ra("main"):G.state=="drone"?Ls(!1):G.state=="replay"&&mi.close?.(),"");document.addEventListener("visibilitychange",()=>document.hidden?flPause():flResume());var rn={n:0,t:0,fps:0,a:new Float64Array(90),i:0,cpu:0,calls:0,tri:0},Sp=!1;function Hp(i){requestAnimationFrame(Hp);let t=is.tick(i);if(!t||G.state=="load"||G.state=="warm")return;let e=performance.now();_p+=t,da.on&&(Ce.info.autoReset=!1,Ce.info.reset()),Gu(t,_p),pn.shadow.autoUpdate=!(Rn.shadow.needsUpdate&&pn.shadow.map),El.begin(),Pn.render(t);let n=El.end(),s=performance.now()-e;if(Sp||(Sp=!0,be?.ready?.()),rn.cpu=ue(rn.cpu,s,.1),rn.a[rn.i++%90]=is.gap,rn.n++,i-rn.t>1e3&&(rn.fps=rn.n*1e3/(i-rn.t),rn.n=0,rn.t=i),da.tick(t,An.bits|0,Oy),window.__lock||!/play|menu|drone/.test(G.state))return;let r=xi.frame(is.gap,is.step*1e3,n,s);if(r=="level"||r=="cpu")Vp();else if(r){let a=r=="rate120"?120:60;is.aim(a),be?.setHz?.(a),ve.set("perf",{k:Hu,at:Date.now(),...xi.save()})}}function Oy(){let i=Float64Array.from(rn.a).sort(),t=Pn.renderTarget2,e=Ce.domElement,n=xi.stat||{};return rn.calls=Ce.info.render.calls,rn.tri=Ce.info.render.triangles,`${rn.fps.toFixed(1)} fps  frame ${i[45].toFixed(1)} ms, worst ${i[89].toFixed(0)}  script ${rn.cpu.toFixed(1)}  GPU ${El.x?El.ms.toFixed(1):"no timer"}  late ${(n.miss||0)*100|0}%
3D ${t.width}x${t.height} x${t.samples} on ${e.width}x${e.height}, page ${innerWidth}x${innerHeight} @${devicePixelRatio}  ${G.q} step ${xi.lv+1}/${Vu.length} cpu ${xi.cpu} floor ${xi.top}  display ${is.hz} Hz, every ${is.div}
${Ou}  draws ${rn.calls} triangles ${rn.tri} programs ${Ce.info.programs?.length} textures ${Ce.info.memory.textures}  ${G.state} ${G.place} ${x.st}
sticks ${[xe.lx,xe.ly,xe.rx,xe.ry,xe.lt,xe.rt].map(s=>(+s||0).toFixed(2)).join(" ")}  sound ${de.c?.state||"off"}
`}var Gp={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function Gu(i,t){Xt.uTime.value=t,hy(i),xe=An.read(),window.__inp&&(xe={...xe,...Gp,...window.__inp,e:{...xe.e,...window.__inp.e}});let e=xe.e;if(e.f1&&(G.ov=!G.ov,ve.set("ov2",G.ov)),e.f4&&Op(),G.state=="play"){e.start?dn():e.up&&Ls(!0),e.r3&&Bu(),(du=(du||0)-i)<0&&(du=.25,ga=x.st=="ground"&&x.vel.length()<9?$.nearLift(x.pos):null,ut("lift").hidden=!ga,ut("lift").textContent=An.kind=="key"?"Press 2 to ride the lift":An.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),An.t.x&&(e.x=1,An.t.x=0),e.x&&ga&&x.st=="ground"&&(x.st="lift",x.lift=ga,x.lt=0,ut("lift").hidden=!0,ga=null,q.butT=0,ai(x.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(Jt.sp=st(Jt.sp+(e.right?2:-2),0,110),Tu=3),e.down&&(Jt.sw=!Jt.sw,Tu=3,ai(Jt.sw?"Switch":"Regular")),xe.resp?(xa+=i,xa>.28&&xa<9&&(xa=9,Cn(),$.update(Tt.position,20))):xa=0;{let l=x.st=="crash"&&x.slo>0&&x.slo<1.5?.34:1;x.slo&&(x.slo+=i),gl=ue(gl,l,te(l<1?30:4,i))}Ui+=i*Wt.slow*gl;for(let l in va)va[l]&&(xe.e[l]||=va[l]);let r=Ui>Ni*.001;for(let l in va)va[l]=r?0:xe.e[l];for(;Ui>Ni*.001&&G.state=="play";)Pu(Ni),e.hold=e.lt=e.rt=e.a=0,xe.e!=e&&(xe.e.hold=xe.e.lt=xe.e.rt=xe.e.a=0),Ui-=Ni;Qe.lerpVectors(x.prev,x.pos,st(1+Ui/Ni)),x.pos.distanceTo(x.prev)>3&&Qe.copy(x.pos);let a=x.vel.length(),o=i*Wt.slow*gl;q.time+=i,q.maxv=Math.max(q.maxv,a),x.st=="air"&&q.air>.4?(Sr=0,gi(Rl())):x.st=="rail"?(Sr=0,gi(Sl())):Sr>0&&(Sr-=i)<=0&&gi(""),_l(o,t),Ip(o),Ay(i,t),Le.rec(o,{p:Qe.toArray(),v:x.vel.toArray(),st:x.st,sl:x.slip+(x.stop||0)*8,tr:ut("trick").className?ut("trick").textContent:""}),(Fy^=1)&&de.upd(a,x.st=="ground",x.slip*.12+(x.stop||0)*.8,x.st=="rail"),de.flow=.35+st(a/30)*.5,(xl-=i)<0&&(xl=.05,Tp(a))}else G.state=="replay"?Ly(i,t):G.state=="drone"?(Up(i,xe),de.upd(0,0,0,0),_l(i,t),(xl-=i)<0&&(xl=.1,Tp(0))):(G.state!="load"&&G.state!="boot"&&(/pause|tweak/.test(G.state)&&(e.start||e.b)?dn():G.state=="menu"&&e.b&&G.page!="main"?Ra("main"):Uy(e)),de.upd(0,0,0,0),G.state=="menu"&&(re.on?Py(i,t):(x.wy=0,_l(i,t),Ey(t,i),Vn.update(i)),de.c&&!de.play&&G.mus&&de.music(!0),de.flow=.12));if(G.state!="menu"&&Tt.view&&Tt.clearViewOffset(),$.H){wy();let r=G.state=="menu"?Qe:G.state=="drone"?Lt.t||x.pos:Qe;$.update(Tt.position),Xt.uNear.value=He.nr,Xt.uRid.value.copy(r);let a=Xt.uSun.value,o=ya*2/He.sh,l=G.state=="drone"?Lt.yaw:G.state=="menu"&&re.on?0:At.yaw,c=ky.copy(r).addScaledVector(Mp.set(Math.sin(l),0,Math.cos(l)),G.state=="drone"?0:14);pn.target.position.set(Math.round(c.x/o/4)*o*4,Math.round(c.y/o/4)*o*4,Math.round(c.z/o/4)*o*4),pn.position.copy(pn.target.position).addScaledVector(a,200);let h=By.copy(r).addScaledVector(Mp,95);xu.distanceTo(h)>16&&(xu.copy(h),Rn.target.position.copy(h),Rn.position.copy(h).addScaledVector(a,550),Rn.shadow.needsUpdate=!0)}Tr.material.uniforms.uC.value.copy(Tt.position),Tt.updateMatrixWorld();let n=Tt.position.clone().addScaledVector(Xt.uSun.value,1e4).project(Tt),s=_t(0,0,-1).applyQuaternion(Tt.quaternion).dot(Xt.uSun.value);zi.uniforms.uSunP.value.set(n.x*.5+.5,n.y*.5+.5,s>0?st(s*2):0),zi.uniforms.uT.value=t%10,zi.uniforms.uSp.value=G.state=="play"?st((x.vel.length()-13)/22):0,_u>0&&(_u-=i)<=0&&(ut("note").className="")}var mu=0,wp=!1;function vl(){let i=performance.now();if(i-mu>1500||!mu){mu=i;try{wp=!!(be&&be.hasPad&&be.hasPad())||[...navigator.getGamepads?.()||[]].some(t=>t&&t.connected)}catch{}}return wp}function Tp(i){ut("sp").className=q.time<5||G.state=="drone"||(Tu-=.05)>0?"":"dim",ut("kmh").textContent=Math.round(i*3.6),ut("sn").textContent=Jt.n,ut("sst").textContent=Jt.sw?"Switch":"Regular",ut("ssp").textContent=Jt.sp+" km/h";let t=xe,e=ut("ov");e.hidden=!G.ov,G.ov&&(ut("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,ut("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,ut("olt").className=t.lt>.1||t.tl||t.hold?"on":"",ut("ort").className=t.rt>.1||t.tr||t.hold?"on":"",ut("olg").className=t.lb?"on":"",ut("org").className=t.rb?"on":""),ut("touch").hidden=!(An.kind=="touch"&&!vl()||Sa&&An.kind=="key"&&!vl()),ut("dbt").hidden=(An.kind!="touch"||vl())&&!(Sa&&An.kind=="key"&&!vl()),os.send({t:"s",x:x.pos.x,z:x.pos.z,y:Math.atan2(x.vel.x,x.vel.z),al:x.pos.y,sp:i*3.6,st:x.st,tm:q.time,mx:q.maxv*3.6,mk:[Jt.x,Jt.z],sw:Jt.sw,ss:Jt.sp,ti:+(x.tilt||0).toFixed(2),bf:+(x.bf||0).toFixed(2),bx:+(x.bx||0).toFixed(2),n:+((x.st=="air"?0:x.N||0)/9.8).toFixed(1),im:+(x.imb||0).toFixed(2),air:x.st=="air"?+q.air.toFixed(1):0,ht:x.st=="air"?+(x.pos.y-$.height(x.pos.x,x.pos.z)).toFixed(1):0,rot:x.st=="air"?Math.round(Math.abs(q.nf&&Math.abs(q.spin)>1.4?q.tot:q.spin)*57.3):0,lo:+(x.low||0).toFixed(2),gr:Math.round(Math.atan(Math.hypot(...$.grad(x.pos.x,x.pos.z,6)))*57.3)})}window.__g={ttl:()=>pi,RS:ht,get rp(){return Le},replayOpen:Iu,repDo:mi,DC:Ie,mixSky:Cu,DM:re,demo:Su,hat:Ps,rag:Fe,crash:ns,getUp:Cp,look:zu,page:Ra,TW:Hn,P:x,G:q,S:G,Q:He,K:Wt,SP:Jt,DR:Lt,world:$,cam:Tt,cs:At,step:Pu,tick:Gu,comp:Pn,start:ku,spawn:Cn,setSpot:Pl,applySky:Ea,R:Ce,loadPlace:Il,resize:Aa,snd:de,scene:Ge,warm:ki,drone:Ls,airName:Rl};"serviceWorker"in navigator&&location.protocol=="https:"&&!be&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([Gd(),Qd(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>($t=new ca(G.look),Le=new fl($t),Ge.add($t.root),window.__g.sk=$t,Il(Jn.get("place")&&On[Jn.get("place")]?Jn.get("place"):G.place))).then(()=>requestAnimationFrame(Hp));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
