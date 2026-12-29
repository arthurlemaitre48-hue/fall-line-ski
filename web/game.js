(()=>{var Xm=0,ad=1,Ym=2;var Tp=1,Fu=2,Ki=3,_s=0,An=1,We=2,Pi=0,Mr=1,nl=2,od=3,ld=4,ku=5,ji=100,$m=101,Zm=102,Jm=103,Km=104,Bu=200,Qm=201,jm=202,tg=203,Sa=204,Tr=205,eg=206,ng=207,ig=208,sg=209,rg=210,ag=211,og=212,lg=213,cg=214,dh=0,ph=1,mh=2,Ar=3,gh=4,xh=5,vh=6,yh=7,Ap=0,hg=1,ug=2,Ii=0,fg=1,dg=2,pg=3,mg=4,gg=5,xg=6,vg=7,cd="attached",yg="detached",Ep=300,Er=301,Cr=302,_h=303,Mh=304,zl=306,Li=1e3,Ri=1001,bh=1002,Kn=1003,_g=1004;var bo=1005;var Nn=1006,Rc=1007;var ts=1008;var ss=1009,Cp=1010,Rp=1011,Ta=1012,Ou=1013,rs=1014,yi=1015,Qn=1016,Vu=1017,Hu=1018,Rr=1020,Pp=35902,Ip=1021,Lp=1022,Fn=1023,Dp=1024,Up=1025,br=1026,Pr=1027,Gu=1028,Wu=1029,zp=1030,qu=1031;var Xu=1033,Ko=33776,Qo=33777,jo=33778,tl=33779,wh=35840,Sh=35841,Th=35842,Ah=35843,Eh=36196,Ch=37492,Rh=37496,Ph=37808,Ih=37809,Lh=37810,Dh=37811,Uh=37812,zh=37813,Nh=37814,Fh=37815,kh=37816,Bh=37817,Oh=37818,Vh=37819,Hh=37820,Gh=37821,el=36492,Wh=36494,qh=36495,Np=36283,Xh=36284,Yh=36285,$h=36286;var il=2300,Zh=2301,Pc=2302,hd=2400,ud=2401,fd=2402;var Mg=3200,Ss=3201;var Fp=0,bg=1,In="",an="srgb",Ts="srgb-linear",Nl="linear",Ne="srgb";var rr=7680;var dd=519,wg=512,Sg=513,Tg=514,kp=515,Ag=516,Eg=517,Cg=518,Rg=519,Jh=35044,Fl=35048;var Aa="300 es",es=2e3,sl=2001,Ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,rl=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Mn(i,t,e){return Math.max(t,Math.min(e,i))}function Pg(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function Ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],p=n[8],g=s[0],x=s[3],m=s[6],y=s[1],_=s[4],M=s[7],A=s[2],w=s[5],C=s[8];return r[0]=a*g+o*y+l*A,r[3]=a*x+o*_+l*w,r[6]=a*m+o*M+l*C,r[1]=h*g+c*y+d*A,r[4]=h*x+c*_+d*w,r[7]=h*m+c*M+d*C,r[2]=u*g+f*y+p*A,r[5]=u*x+f*_+p*w,r[8]=u*m+f*M+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(s*h-c*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(c*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*l-h*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new de;function Bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ig(){let i=Ea("canvas");return i.style.display="block",i}var pd={};function ya(i){i in pd||(pd[i]=!0,console.warn(i))}function Lg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Dg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ug(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Te={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?Nl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var md=[.64,.33,.3,.6,.15,.06],gd=[.2126,.7152,.0722],xd=[.3127,.329],vd=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Ts]:{primaries:md,whitePoint:xd,transfer:Nl,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:gd,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:md,whitePoint:xd,transfer:Ne,toXYZ:vd,fromXYZ:yd,luminanceCoefficients:gd,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var ar,Kh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ar===void 0&&(ar=Ea("canvas")),ar.width=t.width,ar.height=t.height;let n=ar.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ar}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zg=0,al=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ng=0,Ln=class i extends Ms{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Nn,a=ts,o=Fn,l=ss,h=i.DEFAULT_ANISOTROPY,c=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ns(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ep)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case bh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case bh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Ep;Ln.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+x)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,M=(f+1)/2,A=(m+1)/2,w=(c+u)/4,C=(d+g)/4,R=(p+x)/4;return _>M&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=C/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-p)*(x-p)+(d-g)*(d-g)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(d-g)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qh=class extends Ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new al(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Qh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ol=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jh=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(d!==g||l!==u||h!==f||c!==p){let x=1-o,m=l*u+h*f+c*p+d*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),w=Math.atan2(A,m*y);x=Math.sin(x*w)/A,o=Math.sin(o*w)/A}let M=o*y;if(l=l*x+u*M,h=h*x+f*M,c=c*x+p*M,d=d*x+g*M,x===1-o){let A=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=A,h*=A,c*=A,d*=A}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+c*d+l*f-h*u,t[e+1]=l*p+c*u+h*d-o*f,t[e+2]=h*p+c*f+o*u-l*d,t[e+3]=c*p-o*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d-u*f*p;break;case"YXZ":this._x=u*c*d+h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d+u*f*p;break;case"ZXY":this._x=u*c*d-h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d-u*f*p;break;case"ZYX":this._x=u*c*d-h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d+u*f*p;break;case"YZX":this._x=u*c*d+h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d-u*f*p;break;case"XZY":this._x=u*c*d-h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new U,_d=new pe,Di=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),So.subVectors(this.max,ua),or.subVectors(t.a,ua),lr.subVectors(t.b,ua),cr.subVectors(t.c,ua),ps.subVectors(lr,or),ms.subVectors(cr,lr),zs.subVectors(or,cr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-zs.z,zs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,zs.z,0,-zs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-zs.y,zs.x,0];return!Nc(e,or,lr,cr,So)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,or,lr,cr,So))?!1:(To.crossVectors(ps,ms),e=[To.x,To.y,To.z],Nc(e,or,lr,cr,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xi=[new U,new U,new U,new U,new U,new U,new U,new U],gi=new U,wo=new Di,or=new U,lr=new U,cr=new U,ps=new U,ms=new U,zs=new U,ua=new U,So=new U,To=new U,Ns=new U;function Nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),h=e.dot(Ns),c=n.dot(Ns);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Fg=new Di,fa=new U,Fc=new U,kn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(Fc)),this.expandByPoint(fa.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new U,kc=new U,Ao=new U,gs=new U,Bc=new U,Eo=new U,Oc=new U,Ir=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ao),o=gs.dot(this.direction),l=-gs.dot(Ao),h=gs.lengthSq(),c=Math.abs(1-a*a),d,u,f,p;if(c>0)if(d=a*l-o,u=a*o-l,p=r*c,d>=0)if(u>=-p)if(u<=p){let g=1/c;d*=g,u*=g,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kc).addScaledVector(Ao,u),f}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){Bc.subVectors(e,t),Eo.subVectors(n,t),Oc.crossVectors(Bc,Eo);let a=this.direction.dot(Oc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gs.subVectors(this.origin,t);let l=o*this.direction.dot(Eo.crossVectors(gs,Eo));if(l<0)return null;let h=o*this.direction.dot(Bc.cross(gs));if(h<0||l+h>a)return null;let c=-o*gs.dot(Oc);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class i{constructor(t,e,n,s,r,a,o,l,h,c,d,u,f,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,d,u,f,p,g,x)}set(t,e,n,s,r,a,o,l,h,c,d,u,f,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),a=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*d,p=o*c,g=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+p*h,e[5]=u-g*h,e[9]=-o*l,e[2]=g-u*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,p=h*c,g=h*d;e[0]=u+g*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-p,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,p=h*c,g=h*d;e[0]=u-g*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*c,e[9]=g-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*d,p=o*c,g=o*d;e[0]=l*c,e[4]=p*h-f,e[8]=u*h+g,e[1]=l*d,e[5]=g*h+u,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,p=o*l,g=o*h;e[0]=l*c,e[4]=g-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+p,e[10]=u-g*d}else if(t.order==="XZY"){let u=a*l,f=a*h,p=o*l,g=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+g,e[5]=a*c,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*c,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kg,t,Bg)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),xs.crossVectors(n,Zn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),xs.crossVectors(n,Zn)),xs.normalize(),Co.crossVectors(Zn,xs),s[0]=xs.x,s[4]=Co.x,s[8]=Zn.x,s[1]=xs.y,s[5]=Co.y,s[9]=Zn.y,s[2]=xs.z,s[6]=Co.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],p=n[2],g=n[6],x=n[10],m=n[14],y=n[3],_=n[7],M=n[11],A=n[15],w=s[0],C=s[4],R=s[8],T=s[12],E=s[1],D=s[5],b=s[9],N=s[13],L=s[2],F=s[6],z=s[10],H=s[14],k=s[3],X=s[7],$=s[11],Z=s[15];return r[0]=a*w+o*E+l*L+h*k,r[4]=a*C+o*D+l*F+h*X,r[8]=a*R+o*b+l*z+h*$,r[12]=a*T+o*N+l*H+h*Z,r[1]=c*w+d*E+u*L+f*k,r[5]=c*C+d*D+u*F+f*X,r[9]=c*R+d*b+u*z+f*$,r[13]=c*T+d*N+u*H+f*Z,r[2]=p*w+g*E+x*L+m*k,r[6]=p*C+g*D+x*F+m*X,r[10]=p*R+g*b+x*z+m*$,r[14]=p*T+g*N+x*H+m*Z,r[3]=y*w+_*E+M*L+A*k,r[7]=y*C+_*D+M*F+A*X,r[11]=y*R+_*b+M*z+A*$,r[15]=y*T+_*N+M*H+A*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*d-s*h*d-r*o*u+n*h*u+s*o*f-n*l*f)+g*(+e*l*f-e*h*u+r*a*u-s*a*f+s*h*c-r*l*c)+x*(+e*h*d-e*o*f-r*a*d+n*a*f+r*o*c-n*h*c)+m*(-s*o*c-e*l*d+e*o*u+s*a*d-n*a*u+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],p=t[12],g=t[13],x=t[14],m=t[15],y=d*x*h-g*u*h+g*l*f-o*x*f-d*l*m+o*u*m,_=p*u*h-c*x*h-p*l*f+a*x*f+c*l*m-a*u*m,M=c*g*h-p*d*h+p*o*f-a*g*f-c*o*m+a*d*m,A=p*d*l-c*g*l-p*o*u+a*g*u+c*o*x-a*d*x,w=e*y+n*_+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=y*C,t[1]=(g*u*r-d*x*r-g*s*f+n*x*f+d*s*m-n*u*m)*C,t[2]=(o*x*r-g*l*r+g*s*h-n*x*h-o*s*m+n*l*m)*C,t[3]=(d*l*r-o*u*r-d*s*h+n*u*h+o*s*f-n*l*f)*C,t[4]=_*C,t[5]=(c*x*r-p*u*r+p*s*f-e*x*f-c*s*m+e*u*m)*C,t[6]=(p*l*r-a*x*r-p*s*h+e*x*h+a*s*m-e*l*m)*C,t[7]=(a*u*r-c*l*r+c*s*h-e*u*h-a*s*f+e*l*f)*C,t[8]=M*C,t[9]=(p*d*r-c*g*r-p*n*f+e*g*f+c*n*m-e*d*m)*C,t[10]=(a*g*r-p*o*r+p*n*h-e*g*h-a*n*m+e*o*m)*C,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*f-e*o*f)*C,t[12]=A*C,t[13]=(c*g*s-p*d*s+p*n*u-e*g*u-c*n*x+e*d*x)*C,t[14]=(p*o*s-a*g*s-p*n*l+e*g*l+a*n*x-e*o*x)*C,t[15]=(a*d*s-c*o*s+c*n*l-e*d*l-a*n*u+e*o*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,p=r*d,g=a*c,x=a*d,m=o*d,y=l*h,_=l*c,M=l*d,A=n.x,w=n.y,C=n.z;return s[0]=(1-(g+m))*A,s[1]=(f+M)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+m))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(p+_)*C,s[9]=(x-y)*C,s[10]=(1-(u+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hr.set(s[0],s[1],s[2]).length(),a=hr.set(s[4],s[5],s[6]).length(),o=hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);let h=1/r,c=1/a,d=1/o;return xi.elements[0]*=h,xi.elements[1]*=h,xi.elements[2]*=h,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,e.setFromRotationMatrix(xi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=es){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(o===es)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===sl)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=es){let l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(a-r),u=(e+t)*h,f=(n+s)*c,p,g;if(o===es)p=(a+r)*d,g=-2*d;else if(o===sl)p=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new U,xi=new Ot,kg=new U(0,0,0),Bg=new U(1,1,1),xs=new U,Co=new U,Zn=new U,Md=new Ot,bd=new pe,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var ll=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,wd=new U,ur=new pe,$i=new Ot,Ro=new U,da=new U,Vg=new U,Hg=new pe,Sd=new U(1,0,0),Td=new U(0,1,0),Ad=new U(0,0,1),Ed={type:"added"},Gg={type:"removed"},fr={type:"childadded",child:null},Vc={type:"childremoved",child:null},nn=class i extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new xn,n=new pe,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new de}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ro.copy(t):Ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(da,Ro,this.up):$i.lookAt(Ro,da,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ur.setFromRotationMatrix($i),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,Vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new U(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new U,Zi=new U,Hc=new U,Ji=new U,dr=new U,pr=new U,Cd=new U,Gc=new U,Wc=new U,qc=new U,Xc=new be,Yc=new be,$c=new be,Hs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),Zi.subVectors(n,e),Hc.subVectors(t,e);let a=vi.dot(vi),o=vi.dot(Zi),l=vi.dot(Hc),h=Zi.dot(Zi),c=Zi.dot(Hc),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,p=(a*c-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xc.setScalar(0),Yc.setScalar(0),$c.setScalar(0),Xc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(Yc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),Zi.subVectors(t,e),vi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),pr.subVectors(r,n),Gc.subVectors(t,n);let l=dr.dot(Gc),h=pr.dot(Gc);if(l<=0&&h<=0)return e.copy(n);Wc.subVectors(t,s);let c=dr.dot(Wc),d=pr.dot(Wc);if(c>=0&&d<=c)return e.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(dr,a);qc.subVectors(t,r);let f=dr.dot(qc),p=pr.dot(qc);if(p>=0&&f<=p)return e.copy(r);let g=f*h-l*p;if(g<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(pr,o);let x=c*p-f*d;if(x<=0&&d-c>=0&&f-p>=0)return Cd.subVectors(r,s),o=(d-c)/(d-c+(f-p)),e.copy(s).addScaledVector(Cd,o);let m=1/(x+g+u);return a=g*m,o=u*m,e.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Pg(t,1),e=Mn(e,0,1),n=Mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zc(a,r,t+1/3),this.g=Zc(a,r,t),this.b=Zc(a,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Te.fromWorkingColorSpace(Tn.copy(this),t),Math.round(Mn(Tn.r*255,0,255))*65536+Math.round(Mn(Tn.g*255,0,255))*256+Math.round(Mn(Tn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=an){Te.fromWorkingColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(Po);let n=Lc(vs.h,Po.h,e),s=Lc(vs.s,Po.s,e),r=Lc(vs.l,Po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Xt;Xt.NAMES=Op;var Wg=0,as=class extends Ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ns(),this.name="",this.blending=Mr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=Tr,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==Tr&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ui=class extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new U,Io=new Mt,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jh&&(t.usage=this.usage),t}};var cl=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hl=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},qg=0,ai=new Ot,Jc=new nn,mr=new U,Jn=new Di,pa=new Di,gn=new U,me=class i extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?hl:cl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Jn.min,pa.min),Jn.expandByPoint(gn),gn.addVectors(Jn.max,pa.max),Jn.expandByPoint(gn)):(Jn.expandByPoint(pa.min),Jn.expandByPoint(pa.max))}Jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)gn.fromBufferAttribute(o,h),l&&(mr.fromBufferAttribute(t,h),gn.add(mr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let h=new U,c=new U,d=new U,u=new Mt,f=new Mt,p=new Mt,g=new U,x=new U;function m(R,T,E){h.fromBufferAttribute(n,R),c.fromBufferAttribute(n,T),d.fromBufferAttribute(n,E),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),c.sub(h),d.sub(h),f.sub(u),p.sub(u);let D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(g.copy(c).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(D),x.copy(d).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(D),o[R].add(g),o[T].add(g),o[E].add(g),l[R].add(x),l[T].add(x),l[E].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,T=y.length;R<T;++R){let E=y[R],D=E.start,b=E.count;for(let N=D,L=D+b;N<L;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new U,M=new U,A=new U,w=new U;function C(R){A.fromBufferAttribute(s,R),w.copy(A);let T=o[R];_.copy(T),_.sub(A.multiplyScalar(A.dot(T))).normalize(),M.crossVectors(w,T);let D=M.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,T=y.length;R<T;++R){let E=y[R],D=E.start,b=E.count;for(let N=D,L=D+b;N<L;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,h=new U,c=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),o.add(c),l.add(c),h.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*c;for(let m=0;m<c;m++)u[p++]=h[f++]}return new ge(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rd=new Ot,Fs=new Ir,Lo=new kn,Pd=new U,Do=new U,Uo=new U,zo=new U,Kc=new U,No=new U,Id=new U,Fo=new U,he=class extends nn{constructor(t=new me,e=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){No.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(Kc.fromBufferAttribute(d,t),a?No.addScaledVector(Kc,c):No.addScaledVector(Kc.sub(e),c))}e.add(No)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(Lo.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Lo,Pd)===null||Fs.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[x.materialIndex],y=Math.max(x.start,f.start),_=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let M=y,A=_;M<A;M+=3){let w=o.getX(M),C=o.getX(M+1),R=o.getX(M+2);s=ko(this,m,t,n,h,c,d,w,C,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let y=o.getX(x),_=o.getX(x+1),M=o.getX(x+2);s=ko(this,a,t,n,h,c,d,y,_,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[x.materialIndex],y=Math.max(x.start,f.start),_=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let M=y,A=_;M<A;M+=3){let w=M,C=M+1,R=M+2;s=ko(this,m,t,n,h,c,d,w,C,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let x=p,m=g;x<m;x+=3){let y=x,_=x+1,M=x+2;s=ko(this,a,t,n,h,c,d,y,_,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Xg(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===_s,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Fo);return h<e.near||h>e.far?null:{distance:h,point:Fo.clone(),object:i}}function ko(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,Do),i.getVertexPosition(l,Uo),i.getVertexPosition(h,zo);let c=Xg(i,t,e,n,Do,Uo,zo,Id);if(c){let d=new U;Hs.getBarycoord(Id,Do,Uo,zo,d),s&&(c.uv=Hs.getInterpolatedAttribute(s,o,l,h,d,new Mt)),r&&(c.uv1=Hs.getInterpolatedAttribute(r,o,l,h,d,new Mt)),a&&(c.normal=Hs.getInterpolatedAttribute(a,o,l,h,d,new U),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new U,materialIndex:0};Hs.getNormal(Do,Uo,zo,u.normal),c.face=u,c.barycoord=d}return c}var oi=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(d,2));function p(g,x,m,y,_,M,A,w,C,R,T){let E=M/C,D=A/R,b=M/2,N=A/2,L=w/2,F=C+1,z=R+1,H=0,k=0,X=new U;for(let $=0;$<z;$++){let Z=$*D-N;for(let lt=0;lt<F;lt++){let at=lt*E-b;X[g]=at*y,X[x]=Z*_,X[m]=L,h.push(X.x,X.y,X.z),X[g]=0,X[x]=0,X[m]=w>0?1:-1,c.push(X.x,X.y,X.z),d.push(lt/C),d.push(1-$/R),H+=1}}for(let $=0;$<R;$++)for(let Z=0;Z<C;Z++){let lt=u+Z+F*$,at=u+Z+F*($+1),V=u+(Z+1)+F*($+1),et=u+(Z+1)+F*$;l.push(lt,at,et),l.push(at,V,et),k+=6}o.addGroup(f,k,T),f+=k,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Yg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Vr={clone:Lr,merge:Pn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends as{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ul=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=es}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new U,Ld=new Mt,Dd=new Mt,bn=class extends ul{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,xr=1,tu=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new bn(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new bn(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new bn(gr,xr,t,e);o.layers=this.layers,this.add(o);let l=new bn(gr,xr,t,e);l.layers=this.layers,this.add(l);let h=new bn(gr,xr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===es)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends Ln{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eu=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Pi});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Nn),new tu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=new U,Jg=new U,Kg=new de,Qi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qc.subVectors(n,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kg.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new kn,Bo=new U,Ca=class{constructor(t=new Qi,e=new Qi,n=new Qi,s=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=es){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],p=s[9],g=s[10],x=s[11],m=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(l-r,u-h,x-f,M-m).normalize(),n[1].setComponents(l+r,u+h,x+f,M+m).normalize(),n[2].setComponents(l+a,u+c,x+p,M+y).normalize(),n[3].setComponents(l-a,u-c,x-p,M-y).normalize(),n[4].setComponents(l-o,u-d,x-g,M-_).normalize(),e===es)n[5].setComponents(l+o,u+d,x+g,M+_).normalize();else if(e===sl)n[5].setComponents(o,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let g=d[f];i.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Dr=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=t/o,u=e/l,f=[],p=[],g=[],x=[];for(let m=0;m<c;m++){let y=m*u-a;for(let _=0;_<h;_++){let M=_*d-r;p.push(M,-y,0),g.push(0,0,1),x.push(_/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+h*m,M=y+h*(m+1),A=y+1+h*(m+1),w=y+1+h*m;f.push(_,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,e1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r1=`#ifdef USE_AOMAP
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
#endif`,a1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o1=`#ifdef USE_BATCHING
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
#endif`,l1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f1=`#ifdef USE_IRIDESCENCE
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
#endif`,d1=`#ifdef USE_BUMPMAP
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,w1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",P1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,V1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,X1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,K1=`struct PhysicalMaterial {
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
}`,Q1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,Tv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:jg,alphahash_pars_fragment:t1,alphamap_fragment:e1,alphamap_pars_fragment:n1,alphatest_fragment:i1,alphatest_pars_fragment:s1,aomap_fragment:r1,aomap_pars_fragment:a1,batching_pars_vertex:o1,batching_vertex:l1,begin_vertex:c1,beginnormal_vertex:h1,bsdfs:u1,iridescence_fragment:f1,bumpmap_pars_fragment:d1,clipping_planes_fragment:p1,clipping_planes_pars_fragment:m1,clipping_planes_pars_vertex:g1,clipping_planes_vertex:x1,color_fragment:v1,color_pars_fragment:y1,color_pars_vertex:_1,color_vertex:M1,common:b1,cube_uv_reflection_fragment:w1,defaultnormal_vertex:S1,displacementmap_pars_vertex:T1,displacementmap_vertex:A1,emissivemap_fragment:E1,emissivemap_pars_fragment:C1,colorspace_fragment:R1,colorspace_pars_fragment:P1,envmap_fragment:I1,envmap_common_pars_fragment:L1,envmap_pars_fragment:D1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:q1,envmap_vertex:z1,fog_vertex:N1,fog_pars_vertex:F1,fog_fragment:k1,fog_pars_fragment:B1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:V1,lights_lambert_fragment:H1,lights_lambert_pars_fragment:G1,lights_pars_begin:W1,lights_toon_fragment:X1,lights_toon_pars_fragment:Y1,lights_phong_fragment:$1,lights_phong_pars_fragment:Z1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:Q1,lights_fragment_maps:j1,lights_fragment_end:tx,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:_x,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Ex,premultiplied_alpha_fragment:Cx,project_vertex:Rx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:zx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Fx,skinbase_vertex:kx,skinning_pars_vertex:Bx,skinning_vertex:Ox,skinnormal_vertex:Vx,specularmap_fragment:Hx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:Qx,background_frag:jx,backgroundCube_vert:tv,backgroundCube_frag:ev,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distanceRGBA_vert:av,distanceRGBA_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:fv,meshbasic_frag:dv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:_v,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:wv,meshtoon_vert:Sv,meshtoon_frag:Tv,points_vert:Av,points_frag:Ev,shadow_vert:Cv,shadow_frag:Rv,sprite_vert:Pv,sprite_frag:Iv},Ut={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ei={basic:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Pn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Pn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Pn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Pn([Ut.lights,Ut.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ei.physical={uniforms:Pn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Oo={r:0,b:0,g:0},Bs=new xn,Lv=new Ot;function Dv(i,t,e,n,s,r,a){let o=new Xt(0),l=r===!0?0:1,h,c,d=null,u=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,M=p(y);M===null?m(o,l):M&&M.isColor&&(m(M,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===zl)?(c===void 0&&(c=new he(new oi(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Lr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(Bs)),c.material.toneMapped=Te.getTransfer(M.colorSpace)!==Ne,(d!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new he(new Dr(2,2),new qe({name:"BackgroundMaterial",uniforms:Lr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Te.getTransfer(M.colorSpace)!==Ne,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,_){y.getRGB(Oo,Vp(i)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:g,addToRenderList:x}}function Uv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(E,D,b,N,L){let F=!1,z=d(N,b,D);r!==z&&(r=z,h(r.object)),F=f(E,N,b,L),F&&p(E,N,b,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(E,D,b,N),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function c(E){return i.deleteVertexArray(E)}function d(E,D,b){let N=b.wireframe===!0,L=n[E.id];L===void 0&&(L={},n[E.id]=L);let F=L[D.id];F===void 0&&(F={},L[D.id]=F);let z=F[N];return z===void 0&&(z=u(l()),F[N]=z),z}function u(E){let D=[],b=[],N=[];for(let L=0;L<e;L++)D[L]=0,b[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:b,attributeDivisors:N,object:E,attributes:{},index:null}}function f(E,D,b,N){let L=r.attributes,F=D.attributes,z=0,H=b.getAttributes();for(let k in H)if(H[k].location>=0){let $=L[k],Z=F[k];if(Z===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),$===void 0||$.attribute!==Z||Z&&$.data!==Z.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(E,D,b,N){let L={},F=D.attributes,z=0,H=b.getAttributes();for(let k in H)if(H[k].location>=0){let $=F[k];$===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&($=E.instanceColor));let Z={};Z.attribute=$,$&&$.data&&(Z.data=$.data),L[k]=Z,z++}r.attributes=L,r.attributesNum=z,r.index=N}function g(){let E=r.newAttributes;for(let D=0,b=E.length;D<b;D++)E[D]=0}function x(E){m(E,0)}function m(E,D){let b=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;b[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),L[E]!==D&&(i.vertexAttribDivisor(E,D),L[E]=D)}function y(){let E=r.newAttributes,D=r.enabledAttributes;for(let b=0,N=D.length;b<N;b++)D[b]!==E[b]&&(i.disableVertexAttribArray(b),D[b]=0)}function _(E,D,b,N,L,F,z){z===!0?i.vertexAttribIPointer(E,D,b,L,F):i.vertexAttribPointer(E,D,b,N,L,F)}function M(E,D,b,N){g();let L=N.attributes,F=b.getAttributes(),z=D.defaultAttributeValues;for(let H in F){let k=F[H];if(k.location>=0){let X=L[H];if(X===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),X!==void 0){let $=X.normalized,Z=X.itemSize,lt=t.get(X);if(lt===void 0)continue;let at=lt.buffer,V=lt.type,et=lt.bytesPerElement,ht=V===i.INT||V===i.UNSIGNED_INT||X.gpuType===Ou;if(X.isInterleavedBufferAttribute){let nt=X.data,dt=nt.stride,_t=X.offset;if(nt.isInstancedInterleavedBuffer){for(let vt=0;vt<k.locationSize;vt++)m(k.location+vt,nt.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let vt=0;vt<k.locationSize;vt++)x(k.location+vt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let vt=0;vt<k.locationSize;vt++)_(k.location+vt,Z/k.locationSize,V,$,dt*et,(_t+Z/k.locationSize*vt)*et,ht)}else{if(X.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt,X.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let nt=0;nt<k.locationSize;nt++)x(k.location+nt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let nt=0;nt<k.locationSize;nt++)_(k.location+nt,Z/k.locationSize,V,$,Z*et,Z/k.locationSize*nt*et,ht)}}else if(z!==void 0){let $=z[H];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}y()}function A(){R();for(let E in n){let D=n[E];for(let b in D){let N=D[b];for(let L in N)c(N[L].object),delete N[L];delete D[b]}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let b in D){let N=D[b];for(let L in N)c(N[L].object),delete N[L];delete D[b]}delete n[E.id]}function C(E){for(let D in n){let b=n[D];if(b[E.id]===void 0)continue;let N=b[E.id];for(let L in N)c(N[L].object),delete N[L];delete b[E.id]}}function R(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function zv(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let p=0;p<d;p++)f+=c[p];e.update(f,n,1)}function l(h,c,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<h.length;p++)a(h[p],c[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=c[g]*u[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Nv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Fn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ss&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yi&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function Fv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qi,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,g=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!x)r?c(null):h();else{let y=r?0:n,_=y*4,M=m.clippingState||null;l.value=M,M=c(p,u,_,f);for(let A=0;A!==_;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,f,p){let g=d!==null?d.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=f+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let _=0,M=f;_!==g;++_,M+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function kv(i){let t=new WeakMap;function e(a,o){return o===_h?a.mapping=Er:o===Mh&&(a.mapping=Cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_h||o===Mh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new eu(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ur=class extends ul{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_r=4,Ud=[.125,.215,.35,.446,.526,.582],Gs=20,jc=new Ur,zd=new Xt,th=null,eh=0,nh=0,ih=!1,Vs=(1+Math.sqrt(5))/2,vr=1/Vs,Nd=[new U(-Vs,vr,0),new U(Vs,vr,0),new U(-vr,0,Vs),new U(vr,0,Vs),new U(0,Vs,-vr),new U(0,Vs,vr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Qn,format:Fn,colorSpace:Ts,depthBuffer:!1},s=Fd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bv(r)),this._blurMaterial=Ov(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,jc)}_sceneToCubeUV(t,e,n,s){let o=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(zd),c.toneMapping=Ii,c.autoClear=!1;let f=new Ui({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),p=new he(new oi,f),g=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,g=!0):(f.color.copy(zd),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(h[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,h[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,h[m]));let _=this._cubeSize;Vo(s,y*_,m>2?_:0,_,_),c.setRenderTarget(s),g&&c.render(p,o),c.render(t,o)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Er||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,jc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nd[(s-r-1)%Nd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new he(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),g=r/p,x=isFinite(r)?1+Math.floor(c*g):Gs;x>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Gs}`);let m=[],y=0;for(let C=0;C<Gs;++C){let R=C/g,T=Math.exp(-R*R/2);m.push(T),C===0?y+=T:C<x&&(y+=2*T)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let M=this._sizeLods[s],A=3*M*(s>_-_r?s-_+_r:0),w=4*(this._cubeSize-M);Vo(e,A,w,3*M,2*M),l.setRenderTarget(e),l.render(d,jc)}};function Bv(i){let t=[],e=[],n=[],s=i,r=i-_r+1+Ud.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-_r?l=Ud[a-i+_r-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,p=6,g=3,x=2,m=1,y=new Float32Array(g*p*f),_=new Float32Array(x*p*f),M=new Float32Array(m*p*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,R=w>2?0:-1,T=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];y.set(T,g*p*w),_.set(u,x*p*w);let E=[w,w,w,w,w,w];M.set(E,m*p*w)}let A=new me;A.setAttribute("position",new ge(y,g)),A.setAttribute("uv",new ge(_,x)),A.setAttribute("faceIndex",new ge(M,m)),t.push(A),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fd(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=zl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ov(i,t,e){let n=new Float32Array(Gs),s=new U(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function kd(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Bd(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function Vv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===_h||l===Mh,c=l===Er||l===Cr;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new zr(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new zr(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ya("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gv(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let g=u.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let g=f[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,p=d.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let _=0,M=y.length;_<M;_+=3){let A=y[_+0],w=y[_+1],C=y[_+2];u.push(A,w,w,C,C,A)}}else if(p!==void 0){let y=p.array;g=p.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let A=_+0,w=_+1,C=_+2;u.push(A,w,w,C,C,A)}}else return;let x=new(Bp(u)?hl:cl)(u,1);x.version=g;let m=r.get(d);m&&t.remove(m),r.set(d,x)}function c(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Wv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function h(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function c(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}function d(u,f,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)h(u[m]/a,f[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,g,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*g[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function qv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xv(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==d){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let M=o.attributes.position.count*_,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*d),C=new ol(w,M,A,d);C.type=yi,C.needsUpdate=!0;let R=_*4;for(let E=0;E<d;E++){let D=x[E],b=m[E],N=y[E],L=M*A*4*E;for(let F=0;F<D.count;F++){let z=F*R;f===!0&&(s.fromBufferAttribute(D,F),w[L+z+0]=s.x,w[L+z+1]=s.y,w[L+z+2]=s.z,w[L+z+3]=0),p===!0&&(s.fromBufferAttribute(b,F),w[L+z+4]=s.x,w[L+z+5]=s.y,w[L+z+6]=s.z,w[L+z+7]=0),g===!0&&(s.fromBufferAttribute(N,F),w[L+z+8]=s.x,w[L+z+9]=s.y,w[L+z+10]=s.z,w[L+z+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new Mt(M,A)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<h.length;g++)f+=h[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Yv(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Nr=class extends Ln{constructor(t,e,n,s,r,a,o,l,h,c=br){if(c!==br&&c!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===br&&(n=rs),n===void 0&&c===Pr&&(n=Rr),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Kn,this.minFilter=l!==void 0?l:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gp=new Ln,Od=new Nr(1,1),Wp=new ol,qp=new jh,Xp=new fl,Vd=[],Hd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kl(i,t){let e=Hd[t];e===void 0&&(e=new Int32Array(t),Hd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function Qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),fn(e,n)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),fn(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),fn(e,n)}}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Od.compareFunction=kp,r=Od):r=Gp,e.setTexture2D(t||r,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qp,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xp,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function dy(i){switch(i){case 5126:return $v;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return Qv;case 35675:return jv;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}function py(i,t){i.uniform1fv(this.addr,t)}function my(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function gy(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function xy(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function vy(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yy(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _y(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function My(i,t){i.uniform1iv(this.addr,t)}function by(i,t){i.uniform2iv(this.addr,t)}function wy(i,t){i.uniform3iv(this.addr,t)}function Sy(i,t){i.uniform4iv(this.addr,t)}function Ty(i,t){i.uniform1uiv(this.addr,t)}function Ay(i,t){i.uniform2uiv(this.addr,t)}function Ey(i,t){i.uniform3uiv(this.addr,t)}function Cy(i,t){i.uniform4uiv(this.addr,t)}function Ry(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gp,r[a])}function Py(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qp,r[a])}function Iy(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xp,r[a])}function Ly(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wp,r[a])}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return vy;case 35675:return yy;case 35676:return _y;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return wy;case 35669:case 35673:return Sy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ey;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ly}}var nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Xd(i,t){i.seq.push(t),i.map[t.id]=t}function Uy(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),a=sh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Xd(e,h===void 0?new nu(o,i,t):new iu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new su(o),Xd(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Uy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zy=37297,Ny=0;function Fy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $d=new de;function ky(i){Te._getMatrix($d,Te.workingColorSpace,i);let t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Nl:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fy(i.getShaderSource(t),a)}else return s}function By(i,t){let e=ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Oy(i,t){let e;switch(t){case fg:e="Linear";break;case dg:e="Reinhard";break;case pg:e="Cineon";break;case mg:e="ACESFilmic";break;case xg:e="AgX";break;case vg:e="Neutral";break;case gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new U;function Vy(){Te.getLuminanceCoefficients(Ho);let i=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Gy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function Jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(qy,Yy)}var Xy=new Map;function Yy(i,t){let e=ce[t];if(e===void 0){let n=Xy.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace($y,Zy)}function Zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Ky(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Cr:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function jy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ap:t="ENVMAP_BLENDING_MULTIPLY";break;case hg:t="ENVMAP_BLENDING_MIX";break;case ug:t="ENVMAP_BLENDING_ADD";break}return t}function t_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jy(e),h=Ky(e),c=Qy(e),d=jy(e),u=t_(e),f=Hy(e),p=Gy(r),g=s.createProgram(),x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_a).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(x=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,By("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=ru(a),a=Jd(a,e),a=Kd(a,e),o=ru(o),o=Jd(o,e),o=Kd(o,e),a=Qd(a),o=Qd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+x+a,M=y+m+o,A=Yd(s,s.VERTEX_SHADER,_),w=Yd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,A),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(D){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(g).trim(),N=s.getShaderInfoLog(A).trim(),L=s.getShaderInfoLog(w).trim(),F=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,w);else{let H=Zd(s,A,"vertex"),k=Zd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+b+`
`+H+`
`+k)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(N===""||L==="")&&(z=!1);z&&(D.diagnostics={runnable:F,programLog:b,vertexShader:{log:N,prefix:x},fragmentShader:{log:L,prefix:m}})}s.deleteShader(A),s.deleteShader(w),R=new Sr(s,g),T=Wy(s,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,zy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ny++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}var n_=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}},ou=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};function i_(i,t,e,n,s,r,a){let o=new ll,l=new au,h=new Set,c=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return h.add(T),T===0?"uv":`uv${T}`}function x(T,E,D,b,N){let L=b.fog,F=N.geometry,z=T.isMeshStandardMaterial?b.environment:null,H=(T.isMeshStandardMaterial?e:t).get(T.envMap||z),k=H&&H.mapping===zl?H.image.height:null,X=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Z=$!==void 0?$.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let at,V,et,ht;if(X){let Ee=Ei[X];at=Ee.vertexShader,V=Ee.fragmentShader}else at=T.vertexShader,V=T.fragmentShader,l.update(T),et=l.getVertexShaderID(T),ht=l.getFragmentShaderID(T);let nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),_t=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,re=!!T.map,Wt=!!T.matcap,te=!!H,B=!!T.aoMap,Et=!!T.lightMap,Nt=!!T.bumpMap,Bt=!!T.normalMap,At=!!T.displacementMap,ee=!!T.emissiveMap,wt=!!T.metalnessMap,I=!!T.roughnessMap,S=T.anisotropy>0,Y=T.clearcoat>0,K=T.dispersion>0,ct=T.iridescence>0,G=T.sheen>0,ft=T.transmission>0,ut=S&&!!T.anisotropyMap,yt=Y&&!!T.clearcoatMap,Yt=Y&&!!T.clearcoatNormalMap,pt=Y&&!!T.clearcoatRoughnessMap,Ct=ct&&!!T.iridescenceMap,qt=ct&&!!T.iridescenceThicknessMap,rt=G&&!!T.sheenColorMap,gt=G&&!!T.sheenRoughnessMap,kt=!!T.specularMap,zt=!!T.specularColorMap,xe=!!T.specularIntensityMap,O=ft&&!!T.transmissionMap,It=ft&&!!T.thicknessMap,tt=!!T.gradientMap,ot=!!T.alphaMap,Rt=T.alphaTest>0,Dt=!!T.alphaHash,ne=!!T.extensions,Oe=Ii;T.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let cn={shaderID:X,shaderType:T.type,shaderName:T.name,vertexShader:at,fragmentShader:V,defines:T.defines,customVertexShaderID:et,customFragmentShaderID:ht,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:vt,batchingColor:vt&&N._colorsTexture!==null,instancing:_t,instancingColor:_t&&N.instanceColor!==null,instancingMorph:_t&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ts,alphaToCoverage:!!T.alphaToCoverage,map:re,matcap:Wt,envMap:te,envMapMode:te&&H.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:Et,bumpMap:Nt,normalMap:Bt,displacementMap:u&&At,emissiveMap:ee,normalMapObjectSpace:Bt&&T.normalMapType===bg,normalMapTangentSpace:Bt&&T.normalMapType===Fp,metalnessMap:wt,roughnessMap:I,anisotropy:S,anisotropyMap:ut,clearcoat:Y,clearcoatMap:yt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:pt,dispersion:K,iridescence:ct,iridescenceMap:Ct,iridescenceThicknessMap:qt,sheen:G,sheenColorMap:rt,sheenRoughnessMap:gt,specularMap:kt,specularColorMap:zt,specularIntensityMap:xe,transmission:ft,transmissionMap:O,thicknessMap:It,gradientMap:tt,opaque:T.transparent===!1&&T.blending===Mr&&T.alphaToCoverage===!1,alphaMap:ot,alphaTest:Rt,alphaHash:Dt,combine:T.combine,mapUv:re&&g(T.map.channel),aoMapUv:B&&g(T.aoMap.channel),lightMapUv:Et&&g(T.lightMap.channel),bumpMapUv:Nt&&g(T.bumpMap.channel),normalMapUv:Bt&&g(T.normalMap.channel),displacementMapUv:At&&g(T.displacementMap.channel),emissiveMapUv:ee&&g(T.emissiveMap.channel),metalnessMapUv:wt&&g(T.metalnessMap.channel),roughnessMapUv:I&&g(T.roughnessMap.channel),anisotropyMapUv:ut&&g(T.anisotropyMap.channel),clearcoatMapUv:yt&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:gt&&g(T.sheenRoughnessMap.channel),specularMapUv:kt&&g(T.specularMap.channel),specularColorMapUv:zt&&g(T.specularColorMap.channel),specularIntensityMapUv:xe&&g(T.specularIntensityMap.channel),transmissionMapUv:O&&g(T.transmissionMap.channel),thicknessMapUv:It&&g(T.thicknessMap.channel),alphaMapUv:ot&&g(T.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Bt||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(re||ot),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:dt,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:lt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:re&&T.map.isVideoTexture===!0&&Te.getTransfer(T.map.colorSpace)===Ne,decodeVideoTextureEmissive:ee&&T.emissiveMap.isVideoTexture===!0&&Te.getTransfer(T.emissiveMap.colorSpace)===Ne,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===We,flipSided:T.side===An,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ne&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&T.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return cn.vertexUv1s=h.has(1),cn.vertexUv2s=h.has(2),cn.vertexUv3s=h.has(3),h.clear(),cn}function m(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)E.push(D),E.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(y(E,T),_(E,T),E.push(i.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function y(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function _(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){let E=p[T.type],D;if(E){let b=Ei[E];D=Vr.clone(b.uniforms)}else D=T.uniforms;return D}function A(T,E){let D;for(let b=0,N=c.length;b<N;b++){let L=c[b];if(L.cacheKey===E){D=L,++D.usedTimes;break}}return D===void 0&&(D=new e_(i,E,T,r),c.push(D)),D}function w(T){if(--T.usedTimes===0){let E=c.indexOf(T);c[E]=c[c.length-1],c.pop(),T.destroy()}}function C(T){l.remove(T)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:R}}function s_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ep(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,p,g,x){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:g,group:x},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=g,m.group=x),t++,m}function o(d,u,f,p,g,x){let m=a(d,u,f,p,g,x);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,g,x){let m=a(d,u,f,p,g,x);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function h(d,u){e.length>1&&e.sort(d||r_),n.length>1&&n.sort(u||tp),s.length>1&&s.sort(u||tp)}function c(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function a_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ep,i.set(n,[a])):s>=r.length?(a=new ep,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var c_=0;function h_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u_(i){let t=new o_,e=l_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new U);let s=new U,r=new Ot,a=new Ot;function o(h){let c=0,d=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,g=0,x=0,m=0,y=0,_=0,M=0,A=0,w=0,C=0;h.sort(h_);for(let T=0,E=h.length;T<E;T++){let D=h[T],b=D.color,N=D.intensity,L=D.distance,F=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=b.r*N,d+=b.g*N,u+=b.b*N;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],N);C++}else if(D.isDirectionalLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,k=e.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=z,f++}else if(D.isSpotLight){let z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(b).multiplyScalar(N),z.distance=L,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[g]=z;let H=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,H.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[g]=H.matrix,D.castShadow){let k=e.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=F,M++}g++}else if(D.isRectAreaLight){let z=t.get(D);z.color.copy(b).multiplyScalar(N),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=z,x++}else if(D.isPointLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let H=D.shadow,k=e.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=D.shadow.matrix,_++}n.point[p]=z,p++}else if(D.isHemisphereLight){let z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(N),z.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[m]=z,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,R.directionalLength=f,R.pointLength=p,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=C,n.version=c_++)}function l(h,c){let d=0,u=0,f=0,p=0,g=0,x=c.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){let _=h[m];if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(_.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),f++}else if(_.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function np(i){let t=new u_(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function f_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new np(i),t.set(s,[o])):r>=a.length?(o=new np(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zi=class extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lu=class extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(i,t,e){let n=new Ca,s=new Mt,r=new Mt,a=new be,o=new zi({depthPacking:Ss}),l=new lu,h={},c=e.maxTextureSize,d={[_s]:An,[An]:_s,[We]:We},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new he(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tp;let m=this.type;this.render=function(w,C,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let T=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),b=i.state;b.setBlending(Pi),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let N=m!==Ki&&this.type===Ki,L=m===Ki&&this.type!==Ki;for(let F=0,z=w.length;F<z;F++){let H=w[F],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();if(s.multiply(X),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/X.y),s.y=r.y*X.y,k.mapSize.y=r.y)),k.map===null||N===!0||L===!0){let Z=this.type!==Ki?{minFilter:Kn,magFilter:Kn}:{};k.map!==null&&k.map.dispose(),k.map=new hn(s.x,s.y,Z),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let $=k.getViewportCount();for(let Z=0;Z<$;Z++){let lt=k.getViewport(Z);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),b.viewport(a),k.updateMatrices(H,Z),n=k.getFrustum(),M(C,R,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===Ki&&y(k,R),k.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(T,E,D)};function y(w,C){let R=t.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,R,u,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,R,f,g,null)}function _(w,C,R,T){let E=null,D=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)E=D;else if(E=R.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let b=E.uuid,N=C.uuid,L=h[b];L===void 0&&(L={},h[b]=L);let F=L[N];F===void 0&&(F=E.clone(),L[N]=F,C.addEventListener("dispose",A)),E=F}if(E.visible=C.visible,E.wireframe=C.wireframe,T===Ki?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:d[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let b=i.properties.get(E);b.light=R}return E}function M(w,C,R,T,E){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ki)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=t.update(w),L=w.material;if(Array.isArray(L)){let F=N.groups;for(let z=0,H=F.length;z<H;z++){let k=F[z],X=L[k.materialIndex];if(X&&X.visible){let $=_(w,X,T,E);w.onBeforeShadow(i,w,C,R,N,$,k),i.renderBufferDirect(R,null,N,$,w,k),w.onAfterShadow(i,w,C,R,N,$,k)}}}else if(L.visible){let F=_(w,L,T,E);w.onBeforeShadow(i,w,C,R,N,F,null),i.renderBufferDirect(R,null,N,F,w,null),w.onAfterShadow(i,w,C,R,N,F,null)}}let b=w.children;for(let N=0,L=b.length;N<L;N++)M(b[N],C,R,T,E)}function A(w){w.target.removeEventListener("dispose",A);for(let R in h){let T=h[R],E=w.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var g_={[dh]:ph,[mh]:vh,[gh]:yh,[Ar]:xh,[ph]:dh,[vh]:mh,[yh]:gh,[xh]:Ar};function x_(i,t){function e(){let O=!1,It=new be,tt=null,ot=new be(0,0,0,0);return{setMask:function(Rt){tt!==Rt&&!O&&(i.colorMask(Rt,Rt,Rt,Rt),tt=Rt)},setLocked:function(Rt){O=Rt},setClear:function(Rt,Dt,ne,Oe,cn){cn===!0&&(Rt*=Oe,Dt*=Oe,ne*=Oe),It.set(Rt,Dt,ne,Oe),ot.equals(It)===!1&&(i.clearColor(Rt,Dt,ne,Oe),ot.copy(It))},reset:function(){O=!1,tt=null,ot.set(-1,0,0,0)}}}function n(){let O=!1,It=!1,tt=null,ot=null,Rt=null;return{setReversed:function(Dt){if(It!==Dt){let ne=t.get("EXT_clip_control");It?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let Oe=Rt;Rt=null,this.setClear(Oe)}It=Dt},getReversed:function(){return It},setTest:function(Dt){Dt?nt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Dt){tt!==Dt&&!O&&(i.depthMask(Dt),tt=Dt)},setFunc:function(Dt){if(It&&(Dt=g_[Dt]),ot!==Dt){switch(Dt){case dh:i.depthFunc(i.NEVER);break;case ph:i.depthFunc(i.ALWAYS);break;case mh:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case gh:i.depthFunc(i.EQUAL);break;case xh:i.depthFunc(i.GEQUAL);break;case vh:i.depthFunc(i.GREATER);break;case yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Dt}},setLocked:function(Dt){O=Dt},setClear:function(Dt){Rt!==Dt&&(It&&(Dt=1-Dt),i.clearDepth(Dt),Rt=Dt)},reset:function(){O=!1,tt=null,ot=null,Rt=null,It=!1}}}function s(){let O=!1,It=null,tt=null,ot=null,Rt=null,Dt=null,ne=null,Oe=null,cn=null;return{setTest:function(Ee){O||(Ee?nt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Ee){It!==Ee&&!O&&(i.stencilMask(Ee),It=Ee)},setFunc:function(Ee,Un,tn){(tt!==Ee||ot!==Un||Rt!==tn)&&(i.stencilFunc(Ee,Un,tn),tt=Ee,ot=Un,Rt=tn)},setOp:function(Ee,Un,tn){(Dt!==Ee||ne!==Un||Oe!==tn)&&(i.stencilOp(Ee,Un,tn),Dt=Ee,ne=Un,Oe=tn)},setLocked:function(Ee){O=Ee},setClear:function(Ee){cn!==Ee&&(i.clearStencil(Ee),cn=Ee)},reset:function(){O=!1,It=null,tt=null,ot=null,Rt=null,Dt=null,ne=null,Oe=null,cn=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,f=[],p=null,g=!1,x=null,m=null,y=null,_=null,M=null,A=null,w=null,C=new Xt(0,0,0),R=0,T=!1,E=null,D=null,b=null,N=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=H>=2);let X=null,$={},Z=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),at=new be().fromArray(Z),V=new be().fromArray(lt);function et(O,It,tt,ot){let Rt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(O,Dt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<tt;ne++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(It+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Dt}let ht={};ht[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Ar),Nt(!1),Bt(ad),nt(i.CULL_FACE),B(Pi);function nt(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function dt(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function _t(O,It){return d[O]!==It?(i.bindFramebuffer(O,It),d[O]=It,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=It),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=It),!0):!1}function vt(O,It){let tt=f,ot=!1;if(O){tt=u.get(It),tt===void 0&&(tt=[],u.set(It,tt));let Rt=O.textures;if(tt.length!==Rt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ne=Rt.length;Dt<ne;Dt++)tt[Dt]=i.COLOR_ATTACHMENT0+Dt;tt.length=Rt.length,ot=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(tt)}function re(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let Wt={[ji]:i.FUNC_ADD,[$m]:i.FUNC_SUBTRACT,[Zm]:i.FUNC_REVERSE_SUBTRACT};Wt[Jm]=i.MIN,Wt[Km]=i.MAX;let te={[Bu]:i.ZERO,[Qm]:i.ONE,[jm]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[rg]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[eg]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[Tr]:i.ONE_MINUS_SRC_ALPHA,[sg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[ag]:i.CONSTANT_COLOR,[og]:i.ONE_MINUS_CONSTANT_COLOR,[lg]:i.CONSTANT_ALPHA,[cg]:i.ONE_MINUS_CONSTANT_ALPHA};function B(O,It,tt,ot,Rt,Dt,ne,Oe,cn,Ee){if(O===Pi){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),O!==ku){if(O!==x||Ee!==T){if((m!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,M=ji),Ee)switch(O){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ld:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ld:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,A=null,w=null,C.set(0,0,0),R=0,x=O,T=Ee}return}Rt=Rt||It,Dt=Dt||tt,ne=ne||ot,(It!==m||Rt!==M)&&(i.blendEquationSeparate(Wt[It],Wt[Rt]),m=It,M=Rt),(tt!==y||ot!==_||Dt!==A||ne!==w)&&(i.blendFuncSeparate(te[tt],te[ot],te[Dt],te[ne]),y=tt,_=ot,A=Dt,w=ne),(Oe.equals(C)===!1||cn!==R)&&(i.blendColor(Oe.r,Oe.g,Oe.b,cn),C.copy(Oe),R=cn),x=O,T=!1}function Et(O,It){O.side===We?dt(i.CULL_FACE):nt(i.CULL_FACE);let tt=O.side===An;It&&(tt=!tt),Nt(tt),O.blending===Mr&&O.transparent===!1?B(Pi):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ot=O.stencilWrite;o.setTest(ot),ot&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ee(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function Bt(O){O!==Xm?(nt(i.CULL_FACE),O!==D&&(O===ad?i.cullFace(i.BACK):O===Ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),D=O}function At(O){O!==b&&(z&&i.lineWidth(O),b=O)}function ee(O,It,tt){O?(nt(i.POLYGON_OFFSET_FILL),(N!==It||L!==tt)&&(i.polygonOffset(It,tt),N=It,L=tt)):dt(i.POLYGON_OFFSET_FILL)}function wt(O){O?nt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+F-1),X!==O&&(i.activeTexture(O),X=O)}function S(O,It,tt){tt===void 0&&(X===null?tt=i.TEXTURE0+F-1:tt=X);let ot=$[tt];ot===void 0&&(ot={type:void 0,texture:void 0},$[tt]=ot),(ot.type!==O||ot.texture!==It)&&(X!==tt&&(i.activeTexture(tt),X=tt),i.bindTexture(O,It||ht[O]),ot.type=O,ot.texture=It)}function Y(){let O=$[X];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(O){at.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),at.copy(O))}function gt(O){V.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function kt(O,It){let tt=h.get(It);tt===void 0&&(tt=new WeakMap,h.set(It,tt));let ot=tt.get(O);ot===void 0&&(ot=i.getUniformBlockIndex(It,O.name),tt.set(O,ot))}function zt(O,It){let ot=h.get(It).get(O);l.get(It)!==ot&&(i.uniformBlockBinding(It,ot,O.__bindingPointIndex),l.set(It,ot))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},X=null,$={},d={},u=new WeakMap,f=[],p=null,g=!1,x=null,m=null,y=null,_=null,M=null,A=null,w=null,C=new Xt(0,0,0),R=0,T=!1,E=null,D=null,b=null,N=null,L=null,at.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:dt,bindFramebuffer:_t,drawBuffers:vt,useProgram:re,setBlending:B,setMaterial:Et,setFlipSided:Nt,setCullFace:Bt,setLineWidth:At,setPolygonOffset:ee,setScissorTest:wt,activeTexture:I,bindTexture:S,unbindTexture:Y,compressedTexImage2D:K,compressedTexImage3D:ct,texImage2D:Ct,texImage3D:qt,updateUBOMapping:kt,uniformBlockBinding:zt,texStorage2D:Yt,texStorage3D:pt,texSubImage2D:G,texSubImage3D:ft,compressedTexSubImage2D:ut,compressedTexSubImage3D:yt,scissor:rt,viewport:gt,reset:xe}}function ip(i,t,e,n){let s=v_(n);switch(e){case Ip:return i*t;case Dp:return i*t;case Up:return i*t*2;case Gu:return i*t/s.components*s.byteLength;case Wu:return i*t/s.components*s.byteLength;case zp:return i*t*2/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case Lp:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Xu:return i*t*4/s.components*s.byteLength;case Ko:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:case Ah:return Math.max(i,16)*Math.max(t,8)/4;case wh:case Th:return Math.max(i,8)*Math.max(t,8)/2;case Eh:case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case Wh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Np:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v_(i){switch(i){case ss:case Cp:return{byteLength:1,components:1};case Ta:case Rp:case Qn:return{byteLength:2,components:1};case Vu:case Hu:return{byteLength:2,components:4};case rs:case Ou:case yi:return{byteLength:4,components:1};case Pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function y_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,S){return f?new OffscreenCanvas(I,S):Ea("canvas")}function g(I,S,Y){let K=1,ct=wt(I);if((ct.width>Y||ct.height>Y)&&(K=Y/Math.max(ct.width,ct.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let G=Math.floor(K*ct.width),ft=Math.floor(K*ct.height);d===void 0&&(d=p(G,ft));let ut=S?p(G,ft):d;return ut.width=G,ut.height=ft,ut.getContext("2d").drawImage(I,0,0,G,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+G+"x"+ft+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function x(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,S,Y,K,ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let G=S;if(S===i.RED&&(Y===i.FLOAT&&(G=i.R32F),Y===i.HALF_FLOAT&&(G=i.R16F),Y===i.UNSIGNED_BYTE&&(G=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.R8UI),Y===i.UNSIGNED_SHORT&&(G=i.R16UI),Y===i.UNSIGNED_INT&&(G=i.R32UI),Y===i.BYTE&&(G=i.R8I),Y===i.SHORT&&(G=i.R16I),Y===i.INT&&(G=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(G=i.RG32F),Y===i.HALF_FLOAT&&(G=i.RG16F),Y===i.UNSIGNED_BYTE&&(G=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.RG8UI),Y===i.UNSIGNED_SHORT&&(G=i.RG16UI),Y===i.UNSIGNED_INT&&(G=i.RG32UI),Y===i.BYTE&&(G=i.RG8I),Y===i.SHORT&&(G=i.RG16I),Y===i.INT&&(G=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(G=i.RGB16UI),Y===i.UNSIGNED_INT&&(G=i.RGB32UI),Y===i.BYTE&&(G=i.RGB8I),Y===i.SHORT&&(G=i.RGB16I),Y===i.INT&&(G=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),Y===i.UNSIGNED_INT&&(G=i.RGBA32UI),Y===i.BYTE&&(G=i.RGBA8I),Y===i.SHORT&&(G=i.RGBA16I),Y===i.INT&&(G=i.RGBA32I)),S===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),S===i.RGBA){let ft=ct?Nl:Te.getTransfer(K);Y===i.FLOAT&&(G=i.RGBA32F),Y===i.HALF_FLOAT&&(G=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(G=ft===Ne?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function M(I,S){let Y;return I?S===null||S===rs||S===Rr?Y=i.DEPTH24_STENCIL8:S===yi?Y=i.DEPTH32F_STENCIL8:S===Ta&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===rs||S===Rr?Y=i.DEPTH_COMPONENT24:S===yi?Y=i.DEPTH_COMPONENT32F:S===Ta&&(Y=i.DEPTH_COMPONENT16),Y}function A(I,S){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kn&&I.minFilter!==Nn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function w(I){let S=I.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&c.delete(S)}function C(I){let S=I.target;S.removeEventListener("dispose",C),E(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let Y=I.source,K=u.get(Y);if(K){let ct=K[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(I),Object.keys(K).length===0&&u.delete(Y)}n.remove(I)}function T(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let Y=I.source,K=u.get(Y);delete K[S.__cacheKey],a.memory.textures--}function E(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ct=0;ct<S.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=I.textures;for(let K=0,ct=Y.length;K<ct;K++){let G=n.get(Y[K]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(Y[K])}n.remove(I)}let D=0;function b(){D=0}function N(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function L(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function F(I,S){let Y=n.get(I);if(I.isVideoTexture&&At(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,I,S);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function z(I,S){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){V(Y,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function H(I,S){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){V(Y,I,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function k(I,S){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){et(Y,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let X={[Li]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[bh]:i.MIRRORED_REPEAT},$={[Kn]:i.NEAREST,[_g]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Z={[wg]:i.NEVER,[Rg]:i.ALWAYS,[Sg]:i.LESS,[kp]:i.LEQUAL,[Tg]:i.EQUAL,[Cg]:i.GEQUAL,[Ag]:i.GREATER,[Eg]:i.NOTEQUAL};function lt(I,S){if(S.type===yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Nn||S.magFilter===Rc||S.magFilter===bo||S.magFilter===ts||S.minFilter===Nn||S.minFilter===Rc||S.minFilter===bo||S.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,$[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Kn||S.minFilter!==bo&&S.minFilter!==ts||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function at(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",w));let K=S.source,ct=u.get(K);ct===void 0&&(ct={},u.set(K,ct));let G=L(S);if(G!==I.__cacheKey){ct[G]===void 0&&(ct[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[G].usedTimes++;let ft=ct[I.__cacheKey];ft!==void 0&&(ct[I.__cacheKey].usedTimes--,ft.usedTimes===0&&T(S)),I.__cacheKey=G,I.__webglTexture=ct[G].texture}return Y}function V(I,S,Y){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let ct=at(I,S),G=S.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+Y);let ft=n.get(G);if(G.version!==ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let ut=Te.getPrimaries(Te.workingColorSpace),yt=S.colorSpace===In?null:Te.getPrimaries(S.colorSpace),Yt=S.colorSpace===In||ut===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let pt=g(S.image,!1,s.maxTextureSize);pt=ee(S,pt);let Ct=r.convert(S.format,S.colorSpace),qt=r.convert(S.type),rt=_(S.internalFormat,Ct,qt,S.colorSpace,S.isVideoTexture);lt(K,S);let gt,kt=S.mipmaps,zt=S.isVideoTexture!==!0,xe=ft.__version===void 0||ct===!0,O=G.dataReady,It=A(S,pt);if(S.isDepthTexture)rt=M(S.format===Pr,S.type),xe&&(zt?e.texStorage2D(i.TEXTURE_2D,1,rt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,rt,pt.width,pt.height,0,Ct,qt,null));else if(S.isDataTexture)if(kt.length>0){zt&&xe&&e.texStorage2D(i.TEXTURE_2D,It,rt,kt[0].width,kt[0].height);for(let tt=0,ot=kt.length;tt<ot;tt++)gt=kt[tt],zt?O&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,gt.width,gt.height,Ct,qt,gt.data):e.texImage2D(i.TEXTURE_2D,tt,rt,gt.width,gt.height,0,Ct,qt,gt.data);S.generateMipmaps=!1}else zt?(xe&&e.texStorage2D(i.TEXTURE_2D,It,rt,pt.width,pt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Ct,qt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,rt,pt.width,pt.height,0,Ct,qt,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){zt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,rt,kt[0].width,kt[0].height,pt.depth);for(let tt=0,ot=kt.length;tt<ot;tt++)if(gt=kt[tt],S.format!==Fn)if(Ct!==null)if(zt){if(O)if(S.layerUpdates.size>0){let Rt=ip(gt.width,gt.height,S.format,S.type);for(let Dt of S.layerUpdates){let ne=gt.data.subarray(Dt*Rt/gt.data.BYTES_PER_ELEMENT,(Dt+1)*Rt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Dt,gt.width,gt.height,1,Ct,ne)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,gt.width,gt.height,pt.depth,Ct,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,rt,gt.width,gt.height,pt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,gt.width,gt.height,pt.depth,Ct,qt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,rt,gt.width,gt.height,pt.depth,0,Ct,qt,gt.data)}else{zt&&xe&&e.texStorage2D(i.TEXTURE_2D,It,rt,kt[0].width,kt[0].height);for(let tt=0,ot=kt.length;tt<ot;tt++)gt=kt[tt],S.format!==Fn?Ct!==null?zt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,gt.width,gt.height,Ct,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,rt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?O&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,gt.width,gt.height,Ct,qt,gt.data):e.texImage2D(i.TEXTURE_2D,tt,rt,gt.width,gt.height,0,Ct,qt,gt.data)}else if(S.isDataArrayTexture)if(zt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,rt,pt.width,pt.height,pt.depth),O)if(S.layerUpdates.size>0){let tt=ip(pt.width,pt.height,S.format,S.type);for(let ot of S.layerUpdates){let Rt=pt.data.subarray(ot*tt/pt.data.BYTES_PER_ELEMENT,(ot+1)*tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,pt.width,pt.height,1,Ct,qt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ct,qt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,pt.width,pt.height,pt.depth,0,Ct,qt,pt.data);else if(S.isData3DTexture)zt?(xe&&e.texStorage3D(i.TEXTURE_3D,It,rt,pt.width,pt.height,pt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ct,qt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,rt,pt.width,pt.height,pt.depth,0,Ct,qt,pt.data);else if(S.isFramebufferTexture){if(xe)if(zt)e.texStorage2D(i.TEXTURE_2D,It,rt,pt.width,pt.height);else{let tt=pt.width,ot=pt.height;for(let Rt=0;Rt<It;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,rt,tt,ot,0,Ct,qt,null),tt>>=1,ot>>=1}}else if(kt.length>0){if(zt&&xe){let tt=wt(kt[0]);e.texStorage2D(i.TEXTURE_2D,It,rt,tt.width,tt.height)}for(let tt=0,ot=kt.length;tt<ot;tt++)gt=kt[tt],zt?O&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ct,qt,gt):e.texImage2D(i.TEXTURE_2D,tt,rt,Ct,qt,gt);S.generateMipmaps=!1}else if(zt){if(xe){let tt=wt(pt);e.texStorage2D(i.TEXTURE_2D,It,rt,tt.width,tt.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,qt,pt)}else e.texImage2D(i.TEXTURE_2D,0,rt,Ct,qt,pt);x(S)&&m(K),ft.__version=G.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function et(I,S,Y){if(S.image.length!==6)return;let K=at(I,S),ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let G=n.get(ct);if(ct.version!==G.__version||K===!0){e.activeTexture(i.TEXTURE0+Y);let ft=Te.getPrimaries(Te.workingColorSpace),ut=S.colorSpace===In?null:Te.getPrimaries(S.colorSpace),yt=S.colorSpace===In||ft===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Yt=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let ot=0;ot<6;ot++)!Yt&&!pt?Ct[ot]=g(S.image[ot],!0,s.maxCubemapSize):Ct[ot]=pt?S.image[ot].image:S.image[ot],Ct[ot]=ee(S,Ct[ot]);let qt=Ct[0],rt=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),kt=_(S.internalFormat,rt,gt,S.colorSpace),zt=S.isVideoTexture!==!0,xe=G.__version===void 0||K===!0,O=ct.dataReady,It=A(S,qt);lt(i.TEXTURE_CUBE_MAP,S);let tt;if(Yt){zt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,kt,qt.width,qt.height);for(let ot=0;ot<6;ot++){tt=Ct[ot].mipmaps;for(let Rt=0;Rt<tt.length;Rt++){let Dt=tt[Rt];S.format!==Fn?rt!==null?zt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,Dt.width,Dt.height,rt,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,kt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,Dt.width,Dt.height,rt,gt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,kt,Dt.width,Dt.height,0,rt,gt,Dt.data)}}}else{if(tt=S.mipmaps,zt&&xe){tt.length>0&&It++;let ot=wt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,kt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(pt){zt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ct[ot].width,Ct[ot].height,rt,gt,Ct[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,kt,Ct[ot].width,Ct[ot].height,0,rt,gt,Ct[ot].data);for(let Rt=0;Rt<tt.length;Rt++){let ne=tt[Rt].image[ot].image;zt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,ne.width,ne.height,rt,gt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,kt,ne.width,ne.height,0,rt,gt,ne.data)}}else{zt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,rt,gt,Ct[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,kt,rt,gt,Ct[ot]);for(let Rt=0;Rt<tt.length;Rt++){let Dt=tt[Rt];zt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,rt,gt,Dt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,kt,rt,gt,Dt.image[ot])}}}x(S)&&m(i.TEXTURE_CUBE_MAP),G.__version=ct.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ht(I,S,Y,K,ct,G){let ft=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),yt=_(Y.internalFormat,ft,ut,Y.colorSpace),Yt=n.get(S),pt=n.get(Y);if(pt.__renderTarget=S,!Yt.__hasExternalTextures){let Ct=Math.max(1,S.width>>G),qt=Math.max(1,S.height>>G);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,G,yt,Ct,qt,S.depth,0,ft,ut,null):e.texImage2D(ct,G,yt,Ct,qt,0,ft,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ct,pt.__webglTexture,0,Nt(S)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ct,pt.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(I,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let K=S.depthTexture,ct=K&&K.isDepthTexture?K.type:null,G=M(S.stencilBuffer,ct),ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Nt(S);Bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,G,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,G,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,G,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,I)}else{let K=S.textures;for(let ct=0;ct<K.length;ct++){let G=K[ct],ft=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),yt=_(G.internalFormat,ft,ut,G.colorSpace),Yt=Nt(S);Y&&Bt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,yt,S.width,S.height):Bt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let ct=K.__webglTexture,G=Nt(S);if(S.depthTexture.format===br)Bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(S.depthTexture.format===Pr)Bt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function _t(I){let S=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ct)};K.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=K}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");dt(S.__webglFramebuffer,I)}else if(Y){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),nt(S.__webglDepthbuffer[K],I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,G)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),nt(S.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(I,S,Y){let K=n.get(I);S!==void 0&&ht(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&_t(I)}function re(I){let S=I.texture,Y=n.get(I),K=n.get(S);I.addEventListener("dispose",C);let ct=I.textures,G=I.isWebGLCubeRenderTarget===!0,ft=ct.length>1;if(ft||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),G){Y.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[ut]=[];for(let yt=0;yt<S.mipmaps.length;yt++)Y.__webglFramebuffer[ut][yt]=i.createFramebuffer()}else Y.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)Y.__webglFramebuffer[ut]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ft)for(let ut=0,yt=ct.length;ut<yt;ut++){let Yt=n.get(ct[ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Bt(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ut=0;ut<ct.length;ut++){let yt=ct[ut];Y.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ut]);let Yt=r.convert(yt.format,yt.colorSpace),pt=r.convert(yt.type),Ct=_(yt.internalFormat,Yt,pt,yt.colorSpace,I.isXRRenderTarget===!0),qt=Nt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),lt(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)ht(Y.__webglFramebuffer[ut][yt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else ht(Y.__webglFramebuffer[ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let ut=0,yt=ct.length;ut<yt;ut++){let Yt=ct[ut],pt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),lt(i.TEXTURE_2D,Yt),ht(Y.__webglFramebuffer,I,Yt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),x(Yt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,K.__webglTexture),lt(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)ht(Y.__webglFramebuffer[yt],I,S,i.COLOR_ATTACHMENT0,ut,yt);else ht(Y.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,ut,0);x(S)&&m(ut),e.unbindTexture()}I.depthBuffer&&_t(I)}function Wt(I){let S=I.textures;for(let Y=0,K=S.length;Y<K;Y++){let ct=S[Y];if(x(ct)){let G=y(I),ft=n.get(ct).__webglTexture;e.bindTexture(G,ft),m(G),e.unbindTexture()}}}let te=[],B=[];function Et(I){if(I.samples>0){if(Bt(I)===!1){let S=I.textures,Y=I.width,K=I.height,ct=i.COLOR_BUFFER_BIT,G=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(I),ut=S.length>1;if(ut)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[yt]);let Yt=n.get(S[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,Y,K,0,0,Y,K,ct,i.NEAREST),l===!0&&(te.length=0,B.length=0,te.push(i.COLOR_ATTACHMENT0+yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(te.push(G),B.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[yt]);let Yt=n.get(S[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Nt(I){return Math.min(s.maxSamples,I.samples)}function Bt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(I){let S=a.render.frame;c.get(I)!==S&&(c.set(I,S),I.update())}function ee(I,S){let Y=I.colorSpace,K=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ts&&Y!==In&&(Te.getTransfer(Y)===Ne?(K!==Fn||ct!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=b,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=vt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Bt}function __(i,t){function e(n,s=In){let r,a=Te.getTransfer(s);if(n===ss)return i.UNSIGNED_BYTE;if(n===Vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cp)return i.BYTE;if(n===Rp)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Ou)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Ip)return i.ALPHA;if(n===Lp)return i.RGB;if(n===Fn)return i.RGBA;if(n===Dp)return i.LUMINANCE;if(n===Up)return i.LUMINANCE_ALPHA;if(n===br)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Gu)return i.RED;if(n===Wu)return i.RED_INTEGER;if(n===zp)return i.RG;if(n===qu)return i.RG_INTEGER;if(n===Xu)return i.RGBA_INTEGER;if(n===Ko||n===Qo||n===jo||n===tl)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===Sh||n===Th||n===Ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eh||n===Ch||n===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eh||n===Ch)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===zh||n===Nh||n===Fh||n===kh||n===Bh||n===Oh||n===Vh||n===Hh||n===Gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ph)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===Wh||n===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Np||n===Xh||n===Yh||n===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cu=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},en=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(h,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&u>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:b_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Ms{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,p=null,g=new hu,x=e.getContextAttributes(),m=null,y=null,_=[],M=[],A=new Mt,w=null,C=new bn;C.viewport=new be;let R=new bn;R.viewport=new be;let T=[C,R],E=new cu,D=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let et=_[V];return et===void 0&&(et=new Ma,_[V]=et),et.getTargetRaySpace()},this.getControllerGrip=function(V){let et=_[V];return et===void 0&&(et=new Ma,_[V]=et),et.getGripSpace()},this.getHand=function(V){let et=_[V];return et===void 0&&(et=new Ma,_[V]=et),et.getHandSpace()};function N(V){let et=M.indexOf(V.inputSource);if(et===-1)return;let ht=_[et];ht!==void 0&&(ht.update(V.inputSource,V.frame,h||a),ht.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",F);for(let V=0;V<_.length;V++){let et=M[V];et!==null&&(M[V]=null,_[V].disconnect(et))}D=null,b=null,g.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,y=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let et=null,ht=null,nt=null;x.depth&&(nt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=x.stencil?Pr:br,ht=x.stencil?Rr:rs);let dt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new hn(u.textureWidth,u.textureHeight,{format:Fn,type:ss,depthTexture:new Nr(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(V){for(let et=0;et<V.removed.length;et++){let ht=V.removed[et],nt=M.indexOf(ht);nt>=0&&(M[nt]=null,_[nt].disconnect(ht))}for(let et=0;et<V.added.length;et++){let ht=V.added[et],nt=M.indexOf(ht);if(nt===-1){for(let _t=0;_t<_.length;_t++)if(_t>=M.length){M.push(ht),nt=_t;break}else if(M[_t]===null){M[_t]=ht,nt=_t;break}if(nt===-1)break}let dt=_[nt];dt&&dt.connect(ht)}}let z=new U,H=new U;function k(V,et,ht){z.setFromMatrixPosition(et.matrixWorld),H.setFromMatrixPosition(ht.matrixWorld);let nt=z.distanceTo(H),dt=et.projectionMatrix.elements,_t=ht.projectionMatrix.elements,vt=dt[14]/(dt[10]-1),re=dt[14]/(dt[10]+1),Wt=(dt[9]+1)/dt[5],te=(dt[9]-1)/dt[5],B=(dt[8]-1)/dt[0],Et=(_t[8]+1)/_t[0],Nt=vt*B,Bt=vt*Et,At=nt/(-B+Et),ee=At*-B;if(et.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ee),V.translateZ(At),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),dt[10]===-1)V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let wt=vt+At,I=re+At,S=Nt-ee,Y=Bt+(nt-ee),K=Wt*re/I*wt,ct=te*re/I*wt;V.projectionMatrix.makePerspective(S,Y,K,ct,wt,I),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,et){et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let et=V.near,ht=V.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),E.near=R.near=C.near=et,E.far=R.far=C.far=ht,(D!==E.near||b!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,b=E.far),C.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,E.layers.mask=C.layers.mask|R.layers.mask;let nt=V.parent,dt=E.cameras;X(E,nt);for(let _t=0;_t<dt.length;_t++)X(dt[_t],nt);dt.length===2?k(E,C,R):E.projectionMatrix.copy(C.projectionMatrix),$(V,E,nt)};function $(V,et,ht){ht===null?V.matrix.copy(et.matrixWorld):(V.matrix.copy(ht.matrixWorld),V.matrix.invert(),V.matrix.multiply(et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=rl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let Z=null;function lt(V,et){if(c=et.getViewerPose(h||a),p=et,c!==null){let ht=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let nt=!1;ht.length!==E.cameras.length&&(E.cameras.length=0,nt=!0);for(let _t=0;_t<ht.length;_t++){let vt=ht[_t],re=null;if(f!==null)re=f.getViewport(vt);else{let te=d.getViewSubImage(u,vt);re=te.viewport,_t===0&&(t.setRenderTargetTextures(y,te.colorTexture,u.ignoreDepthValues?void 0:te.depthStencilTexture),t.setRenderTarget(y))}let Wt=T[_t];Wt===void 0&&(Wt=new bn,Wt.layers.enable(_t),Wt.viewport=new be,T[_t]=Wt),Wt.matrix.fromArray(vt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(vt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(re.x,re.y,re.width,re.height),_t===0&&(E.matrix.copy(Wt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),nt===!0&&E.cameras.push(Wt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){let _t=d.getDepthInformation(ht[0]);_t&&_t.isValid&&_t.texture&&g.init(t,_t,s.renderState)}}for(let ht=0;ht<_.length;ht++){let nt=M[ht],dt=_[ht];nt!==null&&dt!==void 0&&dt.update(nt,et,h||a)}Z&&Z(V,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let at=new Hp;at.setAnimationLoop(lt),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},Os=new xn,S_=new Ot;function T_(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Vp(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&f(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,y,_):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===An&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===An&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,M=y.envMapRotation;_&&(x.envMap.value=_,Os.copy(M),Os.x*=-1,Os.y*=-1,Os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),x.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(Os)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,_){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=_*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function h(y,_){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",x));let A=_.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function c(y){let _=d();y.__bindingPointIndex=_;let M=i.createBuffer(),A=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,C=M.length;w<C;w++){let R=Array.isArray(M[w])?M[w]:[M[w]];for(let T=0,E=R.length;T<E;T++){let D=R[T];if(f(D,w,T,A)===!0){let b=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],L=0;for(let F=0;F<N.length;F++){let z=N[F],H=g(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,b+L,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,L),L+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,b,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,M,A){let w=y.value,C=_+"_"+M;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let R=A[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function p(y){let _=y.uniforms,M=0,A=16;for(let C=0,R=_.length;C<R;C++){let T=Array.isArray(_[C])?_[C]:[_[C]];for(let E=0,D=T.length;E<D;E++){let b=T[E],N=Array.isArray(b.value)?b.value:[b.value];for(let L=0,F=N.length;L<F;L++){let z=N[L],H=g(z),k=M%A,X=k%H.boundary,$=k+X;M+=X,$!==0&&A-$<H.storage&&(M+=A-$),b.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=M,M+=H.storage}}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:m}}var dl=class{constructor(t={}){let{canvas:e=Ig(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Ii,this.toneMappingExposure=1;let M=this,A=!1,w=0,C=0,R=null,T=-1,E=null,D=new be,b=new be,N=null,L=new Xt(0),F=0,z=e.width,H=e.height,k=1,X=null,$=null,Z=new be(0,0,z,H),lt=new be(0,0,z,H),at=!1,V=new Ca,et=!1,ht=!1,nt=new Ot,dt=new Ot,_t=new U,vt=new be,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function te(){return R===null?k:1}let B=n;function Et(P,W){return e.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),B===null){let W="webgl2";if(B=Et(W,P),B===null)throw Et(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Nt,Bt,At,ee,wt,I,S,Y,K,ct,G,ft,ut,yt,Yt,pt,Ct,qt,rt,gt,kt,zt,xe,O;function It(){Nt=new Hv(B),Nt.init(),zt=new __(B,Nt),Bt=new Nv(B,Nt,t,zt),At=new x_(B,Nt),Bt.reverseDepthBuffer&&u&&At.buffers.depth.setReversed(!0),ee=new qv(B),wt=new s_,I=new y_(B,Nt,At,wt,Bt,zt,ee),S=new kv(M),Y=new Vv(M),K=new Qg(B),xe=new Uv(B,K),ct=new Gv(B,K,ee,xe),G=new Yv(B,ct,K,ee),rt=new Xv(B,Bt,I),pt=new Fv(wt),ft=new i_(M,S,Y,Nt,Bt,xe,pt),ut=new T_(M,wt),yt=new a_,Yt=new f_(Nt),qt=new Dv(M,S,Y,At,G,f,l),Ct=new m_(M,G,Bt),O=new A_(B,ee,Bt,At),gt=new zv(B,Nt,ee),kt=new Wv(B,Nt,ee),ee.programs=ft.programs,M.capabilities=Bt,M.extensions=Nt,M.properties=wt,M.renderLists=yt,M.shadowMap=Ct,M.state=At,M.info=ee}It();let tt=new uu(M,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=Nt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Nt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(z,H,!1))},this.getSize=function(P){return P.set(z,H)},this.setSize=function(P,W,Q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,H=W,e.width=Math.floor(P*k),e.height=Math.floor(W*k),Q===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(z*k,H*k).floor()},this.setDrawingBufferSize=function(P,W,Q){z=P,H=W,k=Q,e.width=Math.floor(P*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(Z)},this.setViewport=function(P,W,Q,j){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,W,Q,j),At.viewport(D.copy(Z).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(lt)},this.setScissor=function(P,W,Q,j){P.isVector4?lt.set(P.x,P.y,P.z,P.w):lt.set(P,W,Q,j),At.scissor(b.copy(lt).multiplyScalar(k).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(P){At.setScissorTest(at=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(P=!0,W=!0,Q=!0){let j=0;if(P){let q=!1;if(R!==null){let bt=R.texture.format;q=bt===Xu||bt===qu||bt===Wu}if(q){let bt=R.texture.type,Ft=bt===ss||bt===rs||bt===Ta||bt===Rr||bt===Vu||bt===Hu,Zt=qt.getClearColor(),Jt=qt.getClearAlpha(),le=Zt.r,fe=Zt.g,Kt=Zt.b;Ft?(p[0]=le,p[1]=fe,p[2]=Kt,p[3]=Jt,B.clearBufferuiv(B.COLOR,0,p)):(g[0]=le,g[1]=fe,g[2]=Kt,g[3]=Jt,B.clearBufferiv(B.COLOR,0,g))}else j|=B.COLOR_BUFFER_BIT}W&&(j|=B.DEPTH_BUFFER_BIT),Q&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),yt.dispose(),Yt.dispose(),wt.dispose(),S.dispose(),Y.dispose(),G.dispose(),xe.dispose(),O.dispose(),ft.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Si),tt.removeEventListener("sessionend",Us),Ti.stop()};function ot(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=ee.autoReset,W=Ct.enabled,Q=Ct.autoUpdate,j=Ct.needsUpdate,q=Ct.type;It(),ee.autoReset=P,Ct.enabled=W,Ct.autoUpdate=Q,Ct.needsUpdate=j,Ct.type=q}function Dt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ne(P){let W=P.target;W.removeEventListener("dispose",ne),Oe(W)}function Oe(P){cn(P),wt.remove(P)}function cn(P){let W=wt.get(P).programs;W!==void 0&&(W.forEach(function(Q){ft.releaseProgram(Q)}),P.isShaderMaterial&&ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Q,j,q,bt){W===null&&(W=re);let Ft=q.isMesh&&q.matrixWorld.determinant()<0,Zt=Gm(P,W,Q,j,q);At.setMaterial(j,Ft);let Jt=Q.index,le=1;if(j.wireframe===!0){if(Jt=ct.getWireframeAttribute(Q),Jt===void 0)return;le=2}let fe=Q.drawRange,Kt=Q.attributes.position,Ce=fe.start*le,Ve=(fe.start+fe.count)*le;bt!==null&&(Ce=Math.max(Ce,bt.start*le),Ve=Math.min(Ve,(bt.start+bt.count)*le)),Jt!==null?(Ce=Math.max(Ce,0),Ve=Math.min(Ve,Jt.count)):Kt!=null&&(Ce=Math.max(Ce,0),Ve=Math.min(Ve,Kt.count));let He=Ve-Ce;if(He<0||He===1/0)return;xe.setup(q,j,Zt,Q,Jt);let zn,Ie=gt;if(Jt!==null&&(zn=K.get(Jt),Ie=kt,Ie.setIndex(zn)),q.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*te()),Ie.setMode(B.LINES)):Ie.setMode(B.TRIANGLES);else if(q.isLine){let Qt=j.linewidth;Qt===void 0&&(Qt=1),At.setLineWidth(Qt*te()),q.isLineSegments?Ie.setMode(B.LINES):q.isLineLoop?Ie.setMode(B.LINE_LOOP):Ie.setMode(B.LINE_STRIP)}else q.isPoints?Ie.setMode(B.POINTS):q.isSprite&&Ie.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Qt=q._multiDrawStarts,qi=q._multiDrawCounts,Le=q._multiDrawCount,mi=Jt?K.get(Jt).bytesPerElement:1,sr=wt.get(j).currentProgram.getUniforms();for(let $n=0;$n<Le;$n++)sr.setValue(B,"_gl_DrawID",$n),Ie.render(Qt[$n]/mi,qi[$n])}else if(q.isInstancedMesh)Ie.renderInstances(Ce,He,q.count);else if(Q.isInstancedBufferGeometry){let Qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,qi=Math.min(Q.instanceCount,Qt);Ie.renderInstances(Ce,He,qi)}else Ie.render(Ce,He)};function Ee(P,W,Q){P.transparent===!0&&P.side===We&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,Mo(P,W,Q),P.side=_s,P.needsUpdate=!0,Mo(P,W,Q),P.side=We):Mo(P,W,Q)}this.compile=function(P,W,Q=null){Q===null&&(Q=P),m=Yt.get(Q),m.init(W),_.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),P!==Q&&P.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let j=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let Zt=bt[Ft];Ee(Zt,Q,q),j.add(Zt)}else Ee(bt,Q,q),j.add(bt)}),_.pop(),m=null,j},this.compileAsync=function(P,W,Q=null){let j=this.compile(P,W,Q);return new Promise(q=>{function bt(){if(j.forEach(function(Ft){wt.get(Ft).currentProgram.isReady()&&j.delete(Ft)}),j.size===0){q(P);return}setTimeout(bt,10)}Nt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Un=null;function tn(P){Un&&Un(P)}function Si(){Ti.stop()}function Us(){Ti.start()}let Ti=new Hp;Ti.setAnimationLoop(tn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(P){Un=P,tt.setAnimationLoop(P),P===null?Ti.stop():Ti.start()},tt.addEventListener("sessionstart",Si),tt.addEventListener("sessionend",Us),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(W),W=tt.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,W,R),m=Yt.get(P,_.length),m.init(W),_.push(m),dt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(dt),ht=this.localClippingEnabled,et=pt.init(this.clippingPlanes,ht),x=yt.get(P,y.length),x.init(),y.push(x),tt.enabled===!0&&tt.isPresenting===!0){let bt=M.xr.getDepthSensingMesh();bt!==null&&Cc(bt,W,-1/0,M.sortObjects)}Cc(P,W,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(X,$),Wt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Wt&&qt.addToRenderList(x,P),this.info.render.frame++,et===!0&&pt.beginShadows();let Q=m.state.shadowsArray;Ct.render(Q,P,W),et===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,q=x.transmissive;if(m.setupLights(),W.isArrayCamera){let bt=W.cameras;if(q.length>0)for(let Ft=0,Zt=bt.length;Ft<Zt;Ft++){let Jt=bt[Ft];ed(j,q,P,Jt)}Wt&&qt.render(P);for(let Ft=0,Zt=bt.length;Ft<Zt;Ft++){let Jt=bt[Ft];td(x,P,Jt,Jt.viewport)}}else q.length>0&&ed(j,q,P,W),Wt&&qt.render(P),td(x,P,W);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(M,P,W),xe.resetDefaultState(),T=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],et===!0&&pt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function Cc(P,W,Q,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){j&&vt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(dt);let Ft=G.update(P),Zt=P.material;Zt.visible&&x.push(P,Ft,Zt,Q,vt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){let Ft=G.update(P),Zt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),vt.copy(P.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),vt.copy(Ft.boundingSphere.center)),vt.applyMatrix4(P.matrixWorld).applyMatrix4(dt)),Array.isArray(Zt)){let Jt=Ft.groups;for(let le=0,fe=Jt.length;le<fe;le++){let Kt=Jt[le],Ce=Zt[Kt.materialIndex];Ce&&Ce.visible&&x.push(P,Ft,Ce,Q,vt.z,Kt)}}else Zt.visible&&x.push(P,Ft,Zt,Q,vt.z,null)}}let bt=P.children;for(let Ft=0,Zt=bt.length;Ft<Zt;Ft++)Cc(bt[Ft],W,Q,j)}function td(P,W,Q,j){let q=P.opaque,bt=P.transmissive,Ft=P.transparent;m.setupLightsView(Q),et===!0&&pt.setGlobalState(M.clippingPlanes,Q),j&&At.viewport(D.copy(j)),q.length>0&&_o(q,W,Q),bt.length>0&&_o(bt,W,Q),Ft.length>0&&_o(Ft,W,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ed(P,W,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new hn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Qn:ss,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let bt=m.state.transmissionRenderTarget[j.id],Ft=j.viewport||D;bt.setSize(Ft.z,Ft.w);let Zt=M.getRenderTarget();M.setRenderTarget(bt),M.getClearColor(L),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&qt.render(Q);let Jt=M.toneMapping;M.toneMapping=Ii;let le=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),et===!0&&pt.setGlobalState(M.clippingPlanes,j),_o(P,Q,j),I.updateMultisampleRenderTarget(bt),I.updateRenderTargetMipmap(bt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Kt=0,Ce=W.length;Kt<Ce;Kt++){let Ve=W[Kt],He=Ve.object,zn=Ve.geometry,Ie=Ve.material,Qt=Ve.group;if(Ie.side===We&&He.layers.test(j.layers)){let qi=Ie.side;Ie.side=An,Ie.needsUpdate=!0,nd(He,Q,j,zn,Ie,Qt),Ie.side=qi,Ie.needsUpdate=!0,fe=!0}}fe===!0&&(I.updateMultisampleRenderTarget(bt),I.updateRenderTargetMipmap(bt))}M.setRenderTarget(Zt),M.setClearColor(L,F),le!==void 0&&(j.viewport=le),M.toneMapping=Jt}function _o(P,W,Q){let j=W.isScene===!0?W.overrideMaterial:null;for(let q=0,bt=P.length;q<bt;q++){let Ft=P[q],Zt=Ft.object,Jt=Ft.geometry,le=j===null?Ft.material:j,fe=Ft.group;Zt.layers.test(Q.layers)&&nd(Zt,W,Q,Jt,le,fe)}}function nd(P,W,Q,j,q,bt){P.onBeforeRender(M,W,Q,j,q,bt),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(M,W,Q,j,P,bt),q.transparent===!0&&q.side===We&&q.forceSinglePass===!1?(q.side=An,q.needsUpdate=!0,M.renderBufferDirect(Q,W,j,q,P,bt),q.side=_s,q.needsUpdate=!0,M.renderBufferDirect(Q,W,j,q,P,bt),q.side=We):M.renderBufferDirect(Q,W,j,q,P,bt),P.onAfterRender(M,W,Q,j,q,bt)}function Mo(P,W,Q){W.isScene!==!0&&(W=re);let j=wt.get(P),q=m.state.lights,bt=m.state.shadowsArray,Ft=q.state.version,Zt=ft.getParameters(P,q.state,bt,W,Q),Jt=ft.getProgramCacheKey(Zt),le=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?Y:S).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,le===void 0&&(P.addEventListener("dispose",ne),le=new Map,j.programs=le);let fe=le.get(Jt);if(fe!==void 0){if(j.currentProgram===fe&&j.lightsStateVersion===Ft)return sd(P,Zt),fe}else Zt.uniforms=ft.getUniforms(P),P.onBeforeCompile(Zt,M),fe=ft.acquireProgram(Zt,Jt),le.set(Jt,fe),j.uniforms=Zt.uniforms;let Kt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Kt.clippingPlanes=pt.uniform),sd(P,Zt),j.needsLights=qm(P),j.lightsStateVersion=Ft,j.needsLights&&(Kt.ambientLightColor.value=q.state.ambient,Kt.lightProbe.value=q.state.probe,Kt.directionalLights.value=q.state.directional,Kt.directionalLightShadows.value=q.state.directionalShadow,Kt.spotLights.value=q.state.spot,Kt.spotLightShadows.value=q.state.spotShadow,Kt.rectAreaLights.value=q.state.rectArea,Kt.ltc_1.value=q.state.rectAreaLTC1,Kt.ltc_2.value=q.state.rectAreaLTC2,Kt.pointLights.value=q.state.point,Kt.pointLightShadows.value=q.state.pointShadow,Kt.hemisphereLights.value=q.state.hemi,Kt.directionalShadowMap.value=q.state.directionalShadowMap,Kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Kt.spotShadowMap.value=q.state.spotShadowMap,Kt.spotLightMatrix.value=q.state.spotLightMatrix,Kt.spotLightMap.value=q.state.spotLightMap,Kt.pointShadowMap.value=q.state.pointShadowMap,Kt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=fe,j.uniformsList=null,fe}function id(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Sr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function sd(P,W){let Q=wt.get(P);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Gm(P,W,Q,j,q){W.isScene!==!0&&(W=re),I.resetTextureUnits();let bt=W.fog,Ft=j.isMeshStandardMaterial?W.environment:null,Zt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ts,Jt=(j.isMeshStandardMaterial?Y:S).get(j.envMap||Ft),le=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,fe=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Kt=!!Q.morphAttributes.position,Ce=!!Q.morphAttributes.normal,Ve=!!Q.morphAttributes.color,He=Ii;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(He=M.toneMapping);let zn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ie=zn!==void 0?zn.length:0,Qt=wt.get(j),qi=m.state.lights;if(et===!0&&(ht===!0||P!==E)){let ri=P===E&&j.id===T;pt.setState(j,P,ri)}let Le=!1;j.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==qi.state.version||Qt.outputColorSpace!==Zt||q.isBatchedMesh&&Qt.batching===!1||!q.isBatchedMesh&&Qt.batching===!0||q.isBatchedMesh&&Qt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Qt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Qt.instancing===!1||!q.isInstancedMesh&&Qt.instancing===!0||q.isSkinnedMesh&&Qt.skinning===!1||!q.isSkinnedMesh&&Qt.skinning===!0||q.isInstancedMesh&&Qt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qt.instancingMorph===!1&&q.morphTexture!==null||Qt.envMap!==Jt||j.fog===!0&&Qt.fog!==bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==pt.numPlanes||Qt.numIntersection!==pt.numIntersection)||Qt.vertexAlphas!==le||Qt.vertexTangents!==fe||Qt.morphTargets!==Kt||Qt.morphNormals!==Ce||Qt.morphColors!==Ve||Qt.toneMapping!==He||Qt.morphTargetsCount!==Ie)&&(Le=!0):(Le=!0,Qt.__version=j.version);let mi=Qt.currentProgram;Le===!0&&(mi=Mo(j,W,q));let sr=!1,$n=!1,ca=!1,Ge=mi.getUniforms(),Ai=Qt.uniforms;if(At.useProgram(mi.program)&&(sr=!0,$n=!0,ca=!0),j.id!==T&&(T=j.id,$n=!0),sr||E!==P){At.buffers.depth.getReversed()?(nt.copy(P.projectionMatrix),Dg(nt),Ug(nt),Ge.setValue(B,"projectionMatrix",nt)):Ge.setValue(B,"projectionMatrix",P.projectionMatrix),Ge.setValue(B,"viewMatrix",P.matrixWorldInverse);let fs=Ge.map.cameraPosition;fs!==void 0&&fs.setValue(B,_t.setFromMatrixPosition(P.matrixWorld)),Bt.logarithmicDepthBuffer&&Ge.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ge.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,$n=!0,ca=!0)}if(q.isSkinnedMesh){Ge.setOptional(B,q,"bindMatrix"),Ge.setOptional(B,q,"bindMatrixInverse");let ri=q.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),Ge.setValue(B,"boneTexture",ri.boneTexture,I))}q.isBatchedMesh&&(Ge.setOptional(B,q,"batchingTexture"),Ge.setValue(B,"batchingTexture",q._matricesTexture,I),Ge.setOptional(B,q,"batchingIdTexture"),Ge.setValue(B,"batchingIdTexture",q._indirectTexture,I),Ge.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Ge.setValue(B,"batchingColorTexture",q._colorsTexture,I));let ha=Q.morphAttributes;if((ha.position!==void 0||ha.normal!==void 0||ha.color!==void 0)&&rt.update(q,Q,mi),($n||Qt.receiveShadow!==q.receiveShadow)&&(Qt.receiveShadow=q.receiveShadow,Ge.setValue(B,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ai.envMap.value=Jt,Ai.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Ai.envMapIntensity.value=W.environmentIntensity),$n&&(Ge.setValue(B,"toneMappingExposure",M.toneMappingExposure),Qt.needsLights&&Wm(Ai,ca),bt&&j.fog===!0&&ut.refreshFogUniforms(Ai,bt),ut.refreshMaterialUniforms(Ai,j,k,H,m.state.transmissionRenderTarget[P.id]),Sr.upload(B,id(Qt),Ai,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Sr.upload(B,id(Qt),Ai,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ge.setValue(B,"center",q.center),Ge.setValue(B,"modelViewMatrix",q.modelViewMatrix),Ge.setValue(B,"normalMatrix",q.normalMatrix),Ge.setValue(B,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ri=j.uniformsGroups;for(let fs=0,ds=ri.length;fs<ds;fs++){let rd=ri[fs];O.update(rd,mi),O.bind(rd,mi)}}return mi}function Wm(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function qm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,W,Q){wt.get(P.texture).__webglTexture=W,wt.get(P.depthTexture).__webglTexture=Q;let j=wt.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,W){let Q=wt.get(P);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,Q=0){R=P,w=W,C=Q;let j=!0,q=null,bt=!1,Ft=!1;if(P){let Jt=wt.get(P);if(Jt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(Jt.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Jt.__hasExternalTextures)I.rebindTextures(P,wt.get(P.texture).__webglTexture,wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Kt=P.depthTexture;if(Jt.__boundDepthTexture!==Kt){if(Kt!==null&&wt.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}let le=P.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Ft=!0);let fe=wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(fe[W])?q=fe[W][Q]:q=fe[W],bt=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?q=wt.get(P).__webglMultisampledFramebuffer:Array.isArray(fe)?q=fe[Q]:q=fe,D.copy(P.viewport),b.copy(P.scissor),N=P.scissorTest}else D.copy(Z).multiplyScalar(k).floor(),b.copy(lt).multiplyScalar(k).floor(),N=at;if(At.bindFramebuffer(B.FRAMEBUFFER,q)&&j&&At.drawBuffers(P,q),At.viewport(D),At.scissor(b),At.setScissorTest(N),bt){let Jt=wt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Jt.__webglTexture,Q)}else if(Ft){let Jt=wt.get(P.texture),le=W||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.__webglTexture,Q||0,le)}T=-1},this.readRenderTargetPixels=function(P,W,Q,j,q,bt,Ft){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Zt=Zt[Ft]),Zt){At.bindFramebuffer(B.FRAMEBUFFER,Zt);try{let Jt=P.texture,le=Jt.format,fe=Jt.type;if(!Bt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&Q>=0&&Q<=P.height-q&&B.readPixels(W,Q,j,q,zt.convert(le),zt.convert(fe),bt)}finally{let Jt=R!==null?wt.get(R).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(P,W,Q,j,q,bt,Ft){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Zt=Zt[Ft]),Zt){let Jt=P.texture,le=Jt.format,fe=Jt.type;if(!Bt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=P.width-j&&Q>=0&&Q<=P.height-q){At.bindFramebuffer(B.FRAMEBUFFER,Zt);let Kt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(W,Q,j,q,zt.convert(le),zt.convert(fe),0);let Ce=R!==null?wt.get(R).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Ce);let Ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lg(B,Ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.deleteBuffer(Kt),B.deleteSync(Ve),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,W=null,Q=0){P.isTexture!==!0&&(ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1]);let j=Math.pow(2,-Q),q=Math.floor(P.image.width*j),bt=Math.floor(P.image.height*j),Ft=W!==null?W.x:0,Zt=W!==null?W.y:0;I.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ft,Zt,q,bt),At.unbindTexture()},this.copyTextureToTexture=function(P,W,Q=null,j=null,q=0){P.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],W=arguments[2],q=arguments[3]||0,Q=null);let bt,Ft,Zt,Jt,le,fe,Kt,Ce,Ve,He=P.isCompressedTexture?P.mipmaps[q]:P.image;Q!==null?(bt=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Zt=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,le=Q.min.y,fe=Q.isBox3?Q.min.z:0):(bt=He.width,Ft=He.height,Zt=He.depth||1,Jt=0,le=0,fe=0),j!==null?(Kt=j.x,Ce=j.y,Ve=j.z):(Kt=0,Ce=0,Ve=0);let zn=zt.convert(W.format),Ie=zt.convert(W.type),Qt;W.isData3DTexture?(I.setTexture3D(W,0),Qt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),Qt=B.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),Qt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let qi=B.getParameter(B.UNPACK_ROW_LENGTH),Le=B.getParameter(B.UNPACK_IMAGE_HEIGHT),mi=B.getParameter(B.UNPACK_SKIP_PIXELS),sr=B.getParameter(B.UNPACK_SKIP_ROWS),$n=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,He.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,He.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,le),B.pixelStorei(B.UNPACK_SKIP_IMAGES,fe);let ca=P.isDataArrayTexture||P.isData3DTexture,Ge=W.isDataArrayTexture||W.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Ai=wt.get(P),ha=wt.get(W),ri=wt.get(Ai.__renderTarget),fs=wt.get(ha.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,ri.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let ds=0;ds<Zt;ds++)ca&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,q,fe+ds),P.isDepthTexture?(Ge&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,q,Ve+ds),B.blitFramebuffer(Jt,le,bt,Ft,Kt,Ce,bt,Ft,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ge?B.copyTexSubImage3D(Qt,q,Kt,Ce,Ve+ds,Jt,le,bt,Ft):B.copyTexSubImage2D(Qt,q,Kt,Ce,Ve+ds,Jt,le,bt,Ft);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ge?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Qt,q,Kt,Ce,Ve,bt,Ft,Zt,zn,Ie,He.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Qt,q,Kt,Ce,Ve,bt,Ft,Zt,zn,He.data):B.texSubImage3D(Qt,q,Kt,Ce,Ve,bt,Ft,Zt,zn,Ie,He):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,q,Kt,Ce,bt,Ft,zn,Ie,He.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,q,Kt,Ce,He.width,He.height,zn,He.data):B.texSubImage2D(B.TEXTURE_2D,q,Kt,Ce,bt,Ft,zn,Ie,He);B.pixelStorei(B.UNPACK_ROW_LENGTH,qi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Le),B.pixelStorei(B.UNPACK_SKIP_PIXELS,mi),B.pixelStorei(B.UNPACK_SKIP_ROWS,sr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$n),q===0&&W.generateMipmaps&&B.generateMipmap(Qt),At.unbindTexture()},this.copyTextureToTexture3D=function(P,W,Q=null,j=null,q=0){return P.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,P=arguments[2],W=arguments[3],q=arguments[4]||0),ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,W,Q,j,q)},this.initRenderTarget=function(P){wt.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,At.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}},pl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ra=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new U,Pa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var sp=new U,rp=new be,ap=new be,E_=new U,op=new Ot,Go=new U,rh=new kn,lp=new Ot,ah=new Ir,ml=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cd,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(s),t.ray.intersectsSphere(rh)!==!1&&(lp.copy(s).invert(),ah.copy(t.ray).applyMatrix4(lp),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ah)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;rp.fromBufferAttribute(s.attributes.skinIndex,t),ap.fromBufferAttribute(s.attributes.skinWeight,t),sp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=ap.getComponent(r);if(a!==0){let o=rp.getComponent(r);op.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(E_.copy(sp).applyMatrix4(op),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ws=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fr=class extends Ln{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Kn,c=Kn,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=new Ot,C_=new Ot,gl=class i{constructor(t=[],e=[]){this.uuid=ns(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:C_;cp.multiplyMatrices(o,e[r]),cp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Fr(e,t,t,Fn,yi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ws),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},bs=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Ot,hp=new Ot,Wo=[],up=new Di,R_=new Ot,ma=new he,ga=new kn,ws=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),up.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(up)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),ga.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),hp.multiplyMatrices(n,yr),ma.matrixWorld=hp,ma.raycast(t,Wo);for(let a=0,o=Wo.length;a<o;a++){let l=Wo[a];l.instanceId=r,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Gu,yi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ia=class extends as{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xl=new U,vl=new U,fp=new Ot,xa=new Ir,qo=new kn,oh=new U,dp=new U,du=class extends nn{constructor(t=new me,e=new Ia){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xl.fromBufferAttribute(e,s-1),vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xl.distanceTo(vl);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;fp.copy(s).invert(),xa.copy(t.ray).applyMatrix4(fp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p-1;g<x;g+=h){let m=c.getX(g),y=c.getX(g+1),_=Xo(this,t,xa,l,m,y);_&&e.push(_)}if(this.isLineLoop){let g=c.getX(p-1),x=c.getX(f),m=Xo(this,t,xa,l,g,x);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p-1;g<x;g+=h){let m=Xo(this,t,xa,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Xo(this,t,xa,l,p-1,f);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xo(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(xl.fromBufferAttribute(a,s),vl.fromBufferAttribute(a,r),e.distanceSqToSegment(xl,vl,oh,dp)>n)return;oh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oh);if(!(l<t.near||l>t.far))return{distance:l,point:dp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var pp=new U,mp=new U,yl=class extends du{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pp.fromBufferAttribute(e,s),mp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pp.distanceTo(mp);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pu=class extends as{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gp=new Ot,mu=new Ir,Yo=new kn,$o=new U,_l=class extends nn{constructor(t=new me,e=new pu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;gp.copy(s).invert(),mu.copy(t.ray).applyMatrix4(gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=u,g=f;p<g;p++){let x=h.getX(p);$o.fromBufferAttribute(d,x),xp($o,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,g=f;p<g;p++)$o.fromBufferAttribute(d,p),xp($o,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xp(i,t,e,n,s,r,a){let o=mu.distanceSqToPoint(i);if(o<e){let l=new U;mu.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ml=class extends Ln{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],u=n[s+1]-c,f=(a-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,l=new Ot;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Mn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Mn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},La=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gu=class extends La{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,d){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+d)+(l-o)/d;u*=c,f*=c,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zo=new U,lh=new $u,ch=new $u,hh=new $u,xu=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),h=Zo);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(c),f);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),lh.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,p,g,x),ch.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,p,g,x),hh.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,p,g,x)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),ch.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),hh.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function P_(i,t){let e=1-i;return e*e*t}function I_(i,t){return 2*(1-i)*i*t}function L_(i,t){return i*i*t}function ba(i,t,e,n){return P_(i,t)+I_(i,e)+L_(i,n)}function D_(i,t){let e=1-i;return e*e*e*t}function U_(i,t){let e=1-i;return 3*e*e*i*t}function z_(i,t){return 3*(1-i)*i*i*t}function N_(i,t){return i*i*i*t}function wa(i,t,e,n,s){return D_(i,t)+U_(i,e)+z_(i,n)+N_(i,s)}var bl=class extends li{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vu=class extends li{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y),wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends li{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yu=class extends li{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends li{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_u=class extends li{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y),ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(vp(o,l.x,h.x,c.x,d.x),vp(o,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},yp=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:xu,CubicBezierCurve:bl,CubicBezierCurve3:vu,EllipseCurve:La,LineCurve:wl,LineCurve3:yu,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:_u,SplineCurve:Tl}),Mu=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yp[s.type]().fromJSON(s))}return this}},bu=class extends Mu{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wl(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new bl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Tl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new La(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wu=class i extends me{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Mn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,d=new U,u=new Mt,f=new U,p=new U,g=new U,x=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-x,f.z=m*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-x,f.z=m*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let y=0;y<=e;y++){let _=n+y*c*s,M=Math.sin(_),A=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*A,a.push(d.x,d.y,d.z),u.x=y/e,u.y=w/(t.length-1),o.push(u.x,u.y);let C=l[3*w+0]*M,R=l[3*w+1],T=l[3*w+0]*A;h.push(C,R,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,A=M,w=M+t.length,C=M+t.length+1,R=M+1;r.push(A,w,R),r.push(C,R,w)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Da=class i extends wu{constructor(t=1,e=1,n=4,s=8){let r=new bu;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},kr=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new U,c=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qs=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],f=[],p=0,g=[],x=n/2,m=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function y(){let M=new U,A=new U,w=0,C=(e-t)/n;for(let R=0;R<=r;R++){let T=[],E=R/r,D=E*(e-t)+t;for(let b=0;b<=s;b++){let N=b/s,L=N*l+o,F=Math.sin(L),z=Math.cos(L);A.x=D*F,A.y=-E*n+x,A.z=D*z,d.push(A.x,A.y,A.z),M.set(F,C,z).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-E),T.push(p++)}g.push(T)}for(let R=0;R<s;R++)for(let T=0;T<r;T++){let E=g[T][R],D=g[T+1][R],b=g[T+1][R+1],N=g[T][R+1];(t>0||T!==0)&&(c.push(E,D,N),w+=3),(e>0||T!==r-1)&&(c.push(D,b,N),w+=3)}h.addGroup(m,w,0),m+=w}function _(M){let A=p,w=new Mt,C=new U,R=0,T=M===!0?t:e,E=M===!0?1:-1;for(let b=1;b<=s;b++)d.push(0,x*E,0),u.push(0,E,0),f.push(.5,.5),p++;let D=p;for(let b=0;b<=s;b++){let L=b/s*l+o,F=Math.cos(L),z=Math.sin(L);C.x=T*z,C.y=x*E,C.z=T*F,d.push(C.x,C.y,C.z),u.push(0,E,0),w.x=F*.5+.5,w.y=z*.5*E+.5,f.push(w.x,w.y),p++}for(let b=0;b<s;b++){let N=A+b,L=D+b;M===!0?c.push(L,L+1,N):c.push(L+1,L,N),R+=3}h.addGroup(m,R,M===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Al=class i extends qs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var El=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],d=t,u=(e-t)/s,f=new U,p=new Mt;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let m=r+x/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}d+=u}for(let g=0;g<s;g++){let x=g*(n+1);for(let m=0;m<n;m++){let y=m+x,_=y,M=y+n+1,A=y+n+2,w=y+1;o.push(_,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cl=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new U,u=new U,f=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let y=[],_=m/n,M=0;m===0&&a===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let w=A/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),p.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),x.push(w+M,1-_),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=c[m][y+1],M=c[m][y],A=c[m+1][y],w=c[m+1][y+1];(m!==0||a>0)&&f.push(_,M,w),(m!==n-1||l<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rl=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new U,d=new U,u=new U;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let g=p/s*r,x=f/n*Math.PI*2;d.x=(t+e*Math.cos(x))*Math.cos(g),d.y=(t+e*Math.cos(x))*Math.sin(g),d.z=e*Math.sin(x),o.push(d.x,d.y,d.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(p/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let g=(s+1)*f+p-1,x=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;a.push(g,x,y),a.push(x,m,y)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var on=class extends as{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fp,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Jo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function F_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Su=class extends Br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ud:r=t,o=2*e-n;break;case fd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:a=t,l=2*n-e;break;case fd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),g=p*p,x=g*p,m=-u*x+2*u*g-u*p,y=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*p+1,_=(-1-f)*x+(1.5+f)*g+.5*p,M=f*x-f*g;for(let A=0;A!==o;++A)r[A]=m*a[c+A]+y*a[h+A]+_*a[l+A]+M*a[d+A];return r}},Tu=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},Au=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jo(e,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jo(t.times,Array),values:Jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Su(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case il:e=this.InterpolantFactoryMethodDiscrete;break;case Zh:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&F_(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let g=e[d+p];if(g!==e[u+p]||g!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Zh;var Xs=class extends _i{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=il;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends _i{};Eu.prototype.ValueTypeName="color";var Cu=class extends _i{};Cu.prototype.ValueTypeName="number";var Ru=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)pe.slerpFlat(r,0,a,h-o,a,h,l);return r}},Pl=class extends _i{InterpolantFactoryMethodLinear(t){return new Ru(this.times,this.values,this.getValueSize(),t)}};Pl.prototype.ValueTypeName="quaternion";Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends _i{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=il;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pu=class extends _i{};Pu.prototype.ValueTypeName="vector";var _p={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Iu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null}}},k_=new Iu,Ua=class{constructor(t){this.manager=t!==void 0?t:k_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lu=class extends Ua{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=_p.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Ea("img");function l(){c(),_p.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(d){c(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Ni=class extends Ua{constructor(t){super(t)}load(t,e,n,s){let r=new Ln,a=new Lu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},za=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var uh=new Ot,Mp=new U,bp=new U,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Du=class extends Na{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=rl*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Il=class extends za{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Du}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wp=new Ot,va=new U,fh=new U,Uu=class extends Na{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),va.setFromMatrixPosition(t.matrixWorld),n.position.copy(va),fh.copy(n.position),fh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fh),n.updateMatrixWorld(),s.makeTranslation(-va.x,-va.y,-va.z),wp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wp)}},Ll=class extends za{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zu=class extends Na{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Or=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Dl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Sp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Sp(){return performance.now()}var Zu="\\[\\]\\.:\\/",B_=new RegExp("["+Zu+"]","g"),Ju="[^"+Zu+"]",O_="[^"+Zu.replace("\\.","")+"]",V_=/((?:WC+[\/:])*)/.source.replace("WC",Ju),H_=/(WCOD+)?/.source.replace("WCOD",O_),G_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),W_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),q_=new RegExp("^"+V_+H_+G_+W_+"$"),X_=["material","materials","bones","map"],Nu=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(t){let e=q_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Nu;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s2=new Float32Array(1);var Ul=class extends fu{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Y_=new Ur(-1,1,1,-1,0,1),Ku=class extends me{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},$_=new Ku,As=class{constructor(t){this._mesh=new he($_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Y_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gr=class extends ti{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vr.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new As(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ka=class extends ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ol=class extends ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Mt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(Bl),this.copyPass.material.blending=Pi,this.clock=new Dl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ka!==void 0&&(a instanceof ka?n=!0:a instanceof Ol&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends ti{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Yp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wr=class i extends ti{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new Xt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new hn(r,a,{type:Qn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new hn(r,a,{type:Qn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Yp;this.highPassUniforms=Vr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Mt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Bl;this.copyUniforms=Vr.clone(c.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:nl,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Xt,this.oldClearAlpha=1,this.basic=new Ui,this.fsQuad=new As(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Wr.BlurDirectionX=new Mt(1,0);Wr.BlurDirectionY=new Mt(0,1);var qr={day:{lo:-3,el:12.84,sh:[[1.2888,1.5439,2.0748],[.8115,.9606,1.3903],[.6759,.686,.642],[-.2732,-.199,.0052],[-.2255,-.1808,-.0401],[.4786,.4953,.4969],[.7817,.8271,.7763],[-.1775,-.1617,-.1117],[.2008,.3198,.4496]],hz:[.7553,1.1166,1.549],hs:[2.7386,3.0558,2.8737]},gold:{lo:-3,el:2.51,sh:[[1.1341,.9229,1.1696],[.7371,.6557,.9846],[.7311,.5173,.4095],[.3783,.2766,.2632],[.1279,.1071,.1343],[.3269,.2379,.2233],[.5103,.3335,.171],[.4621,.3205,.2263],[.1869,.0866,-.0426]],hz:[.3334,.2485,.2926],hs:[4.7494,3.1838,2.2455]},night:{lo:23,el:40,sh:[[.0131,.0184,.0272],[.0157,.0221,.0326],[2e-4,3e-4,4e-4],[.0017,.0024,.0038],[.0024,.0035,.0054],[4e-4,6e-4,7e-4],[-.0035,-.005,-.0074],[3e-4,5e-4,8e-4],[-.0068,-.0097,-.0144]],hz:[.0133,.0184,.027],hs:[.0133,.0184,.027]}};var Qu=(i,t=0,e=1)=>i<t?t:i>e?e:i;var Zp={};async function Jp(){let i=new Ni,t=async n=>{let s=await i.loadAsync("tex/"+n);return s.wrapS=s.wrapT=Li,s.anisotropy=8,s.colorSpace=In,s},e=async n=>{let s=await i.loadAsync(`tex/sky_${n}.webp`);s.wrapS=Li,s.generateMipmaps=!1,s.minFilter=Nn,s.colorSpace=In,Zp[n]=s};[Pt.uRA.value,Pt.uRB.value,Pt.uSA.value,Pt.uSW.value,Pt.uSC.value,Pt.uCo.value]=await Promise.all([...["rock_a.webp","rock_b.webp","snow_soft.webp","snow_wind.webp","snow_chop.webp","snow_cord.webp"].map(t),e("day"),e("gold"),e("night")])}var Z_=`
vec3 shE(vec3 w){vec3 n=vec3(dot(w,uSR),w.y,dot(w,uSF));return max(uSH[0]*.886227+uSH[1]*1.023328*n.y+uSH[2]*1.023328*n.z+uSH[3]*1.023328*n.x+uSH[4]*.858086*n.x*n.y+uSH[5]*.858086*n.y*n.z+uSH[6]*(.743125*n.z*n.z-.247708)+uSH[7]*.858086*n.x*n.z+uSH[8]*.429043*(n.x*n.x-n.y*n.y),vec3(0.));}
`,$p=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
${Z_}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
 vec3 sw=texture2D(uSW,p*.053+n1.xy*.02).xyz;vec3 d3=texture2D(uSW,vec2(p.y,-p.x)*.0061+.37).xyz;vec2 dr=vec2(.5-d3.y,d3.x-.5);vec2 b=(sw.xy-.5)*(.55+.75*n1.y);float cav=sw.z;
 #ifndef FAR
 vec2 q2=vec2(p.x*.7986-p.y*.6018,p.x*.6018+p.y*.7986)*.41;vec3 so=texture2D(uSA,q2).xyz;vec2 bs=so.xy-.5;bs=vec2(bs.x*.7986+bs.y*.6018,-bs.x*.6018+bs.y*.7986);float nr=1.-smoothstep(18.,90.,ds);b+=bs*.85*nr;cav=mix(cav,cav*.45+so.z*.55,nr);
 #endif
 #if !defined(FAR)&&!defined(BLD)
 // the groomer: 5.2 m passes along the hill, each one its own run of the machine
 float tone;float cx=(p.x+1.7*sin(p.y*.0171)+.6*sin(p.y*.049+1.3))/5.2,ci=floor(cx),hs=fract(sin(ci*91.7)*437.58);vec2 cu=vec2(cx,p.y*.0962);
 vec2 dX=dFdx(cu),dY=dFdy(cu);
 float wear=smoothstep(.42,.60,n1.y*.46+d3.z*.16+n1.x*.14+m.b*.7*piste+(hs-.5)*.22-.02);
 float chop=mix(smoothstep(.50,.72,n1.x*.7+n1.y*.35)*.85,wear,piste);
 #ifdef KICK
 wear=.12;chop=0.;
 #endif
 #ifdef TRACK
 wear=1.;chop=0.;
 #endif
 tone=1.;if(piste*(1.-wear)>.02){vec3 co=textureGrad(uCo,cu+vec2(0.,hs*7.31),dX,dY).xyz;float k=piste*(1.-wear*.95),fd=k*(1.-.55*smoothstep(30.,130.,ds));b=mix(b,b*.4,k)+dr*.5*k+(co.xy-.5)*fd*(.75+.5*n1.x);b+=vec2(hs-.5,step(.5,hs)-.5)*.13*k;cav=mix(cav,co.z,k*.75);}
 if(chop>.02){vec2 cq=vec2(p.x*.9903+p.y*.1392,-p.x*.1392+p.y*.9903)*.151;vec3 ch=textureGrad(uSC,cq,dFdx(cq),dFdy(cq)).xyz;b=mix(b,(ch.xy-.5)*1.05+b*.35,chop);cav=mix(cav,ch.z,chop*.8);tone=1.-.085*chop*piste;}
 #endif
 b+=dr*.62;vec3 sc=vec3(.92,.935,.955)*(.74+.44*cav)*(.90+.20*d3.z);float rough=.62,ice=0.;
 #if !defined(FAR)&&!defined(BLD)
 sc*=tone*(1.+(hs-.5)*.07*piste*(1.-wear));
 #endif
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
  vec2 s1=vec2(.0052,.0058),s2=vec2(.0219,.0243);
  #endif
  vec2 wp=(n1.xy-.5)*.12;float tl=(texture2D(uNoise,p*.0009).x-.5)*1.5;mat2 tR=mat2(cos(tl),sin(tl),-sin(tl),cos(tl));vec2 ua=vW.zy*s1+wp,ub=vW.xy*s1+wp,va=tR*(vW.zy*s2)+wp*1.7,vb=tR*(vW.xy*s2)+wp*1.7;vec2 ax=dFdx(ua),ay=dFdy(ua),bx=dFdx(ub),by=dFdy(ub),cx1=dFdx(va),cy1=dFdy(va),dx1=dFdx(vb),dy1=dFdy(vb);
  vec3 A,B;if(wx>.5){A=textureGrad(uRB,ua,ax,ay).xyz;B=textureGrad(uRA,va,cx1,cy1).xyz;}else{A=textureGrad(uRB,ub,bx,by).xyz;B=textureGrad(uRA,vb,dx1,dy1).xyz;}
  float fb=1.-smoothstep(900.,4000.,ds);B.xy=(B.xy-.5)*tR+.5;vec2 t1=(A.xy-.5)*2.9,t2=(B.xy-.5)*2.3*(.35+.65*fb);
  vec3 rn=wx>.5?vec3(0.,t1.y+t2.y,t1.x+t2.x):vec3(t1.x+t2.x,t1.y+t2.y,0.);vec3 rw=normalize(wn+rn*.95);
  float lum=A.z*.62+B.z*.38;
  float led=(A.y-.5)*.50+(B.y-.5)*.42+(.45-lum)*.16,hold=st+led+conc*.40+(n1.x-.5)*.20+.16;
  #ifdef FAR
  hold+=.03;
  #endif
  #ifdef BLD
  hold=wn.y*.95-.12+led*.5;
  #endif
  rk=1.-smoothstep(.655,.715,hold);rk*=1.-smoothstep(.2,.7,piste);
  vec3 rc=mix(vec3(.016,.020,.030),vec3(.285,.28,.285),smoothstep(.16,.80,lum));rc=mix(rc,rc*vec3(1.14,1.,.84),smoothstep(.5,.8,n1.y)*.5);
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
 #ifdef LAKE
 ice=smoothstep(.50,.62,d3.z*.6+n1.x*.45+sw.z*.12);sc=mix(sc,mix(vec3(.10,.17,.22),vec3(.30,.40,.46),n1.y),ice*.85);b*=1.-.85*ice;rough=mix(rough,.16,ice);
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
}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",ce.fog_pars_fragment.replace("uniform vec3 uSun;",""))},os=(i,t)=>{let e=new on({roughness:.65,metalness:0});return e.defines={STANDARD:"",SNOWBAKE:1,...i},dn(e,t?n=>{$p(n),t(n)}:$p)};function Kp(i){let{N:t,S:e,M:n,H:s,hd:r}=i,a=new Float32Array(t*t),o=new Float32Array(t*t),l=5,h=(u,f,p,g)=>{for(let x=0;x<t;x++){let m=0;for(let y=-l;y<=l;y++)m+=u[x*g+Qu(y,0,t-1)*p];for(let y=0;y<t;y++)f[x*g+y*p]=m/(2*l+1),m+=u[x*g+Math.min(t-1,y+l+1)*p]-u[x*g+Math.max(0,y-l)*p]}};h(s,a,1,t),h(a,o,t,1);for(let u=0;u<t*t;u++)n[u*4+2]=Qu(.5+(o[u]-s[u])*.11)*255;for(let u=0;u<t*t;u++)n[u*4]>20&&(n[u*4+2]=0);let c=e/t,d=(u,f,p,g,x,m,y)=>{for(let _=0;_<x;_+=c*.7)for(let M=-m;M<=m;M+=c*.7){let A=u+p*_+g*M,w=f+g*_-p*M,C=(A+r)/c|0,R=(w+r)/c|0;if(C<1||R<1||C>t-2||R>t-2)continue;let T=(R*t+C)*4;n[T]>20&&(n[T+2]=Math.max(n[T+2],y*255*(1-.5*Math.abs(M/m))*Math.min(1,_/8+.2,(x-_)/12)))}};for(let u of i.features)d(u.x-u.s*55,u.z-u.c*55,u.s,u.c,55,2.4,.45),d(u.x+u.s*(u.L+1),u.z+u.c*(u.L+1),u.s,u.c,u.big?46:26,u.w*.5+1,.85)}var J_=i=>qr[i].sh.flat(),Wl=i=>({t0:i,t1:i,tk:0,sh:J_(i),hz:qr[i].hz,hs:qr[i].hs}),Qp=()=>new qe({side:An,depthWrite:!1,uniforms:{...Pt,uT0:{value:null},uT1:{value:null},uTk:{value:0},uP0:{value:new U},uP1:{value:new U},fogColor:{value:new Xt},uDisc:{value:1},uDim:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform sampler2D uT0,uT1;uniform float uTk,uDisc,uDim;uniform vec3 uP0,uP1,uSR,uSF,uSun,uSunCol,uFogSun,fogColor;
vec3 sk(sampler2D t,vec3 p,vec2 a){vec3 s=textureLod(t,vec2(a.x,clamp(1.-(1.5708-(p.y+a.y*(p.z+(1.-p.z-p.y/1.5708)*pow(max(a.y,0.)/1.5708,1.3))))/(1.5708-p.x),.003,.997)),0.).rgb;s*=s;return s/max(1.-s,.03);}
void main(){vec3 v=normalize(d);vec2 a=vec2(atan(dot(v,uSR),dot(v,uSF))/6.28318,asin(clamp(v.y,-1.,1.)));vec3 c=sk(uT0,uP0,a);if(uTk>.004)c=mix(c,sk(uT1,uP1,a),uTk);c*=uDim;
float s=max(dot(v,uSun),0.);c+=uSunCol*uDisc*(smoothstep(.99990,.99996,s)*14.+pow(s,1400.)*1.1);
vec3 f=mix(fogColor,uFogSun,.75*pow(s,6.));c=mix(c,f,smoothstep(.085,-.02,v.y));gl_FragColor=vec4(c,1.);}`}),K_=Math.PI/180;function jp(i,t,e=1){let n=i.uniforms;for(let[a,o,l]of[[t.t0,n.uT0,n.uP0],[t.t1,n.uT1,n.uP1]]){o.value=Zp[a]||null;let h=Math.pow(t.el/90,1.3),c=qr[a].lo*K_;a=="night"?l.value.set(c,c+.07,1-(c+.07)/(Math.PI/2)):l.value.set(c,0,Math.max(.12,(qr[a].el/t.el-h)/(1-h)))}n.uTk.value=t.tk;let s=Pt.uSun.value,r=Math.hypot(s.x,s.z)||1;Pt.uSF.value.set(s.x/r,0,s.z/r),Pt.uSR.value.set(-s.z/r,0,s.x/r);for(let a=0;a<9;a++)Pt.uSH.value[a].fromArray(t.sh,a*3).multiplyScalar(e)}var ju={blending:ku,blendEquation:ji,blendSrc:Sa,blendDst:Tr,blendSrcAlpha:Bu,blendDstAlpha:Tr},Gl=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3);let n=this.g=new Or;n.setAttribute("position",new ge(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let s=r=>new bs(r,3).setUsage(Fl);n.setAttribute("ip",s(this.p)),n.setAttribute("iv",s(this.v)),n.setAttribute("dat",s(this.d)),n.instanceCount=e,this.m=new he(n,new qe({transparent:!0,depthWrite:!1,...ju,uniforms:{...Pt,uAmb:{value:new Xt(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:`attribute vec3 ip,iv,dat;varying vec2 u;varying vec4 k;varying vec3 c;varying vec2 r;uniform vec3 uSun,uSunCol,uAmb;uniform float uLit;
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
float a=smoothstep(.30+.34*k.x,.86,f*.75+(1.-d)*.62-.10)*smoothstep(1.,.35,d);a*=(1.-k.x*k.x)*k.z*.62;if(a<.004)discard;gl_FragColor=vec4(c*(.90+.22*(f-.4)),a);}`})),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m)}emit(t,e,n,s,r,a,o,l){l>.012&&l<.08&&Math.random()<.72&&(l=.1+l*2.4);let h=this.i=(this.i+1)%this.n,c=h*3;this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.v[c]=s,this.v[c+1]=r,this.v[c+2]=a,this.d[c]=o,this.d[c+1]=o,this.d[c+2]=l}update(t,e=0){let n=0;for(let s=0;s<this.n*3;s+=3){if(this.d[s]<=0)continue;n++,this.d[s]-=t;let r=this.d[s+2],a=r>.08,o=Math.exp(-(a?2.6:.5)*t);this.v[s]*=o,this.v[s+2]*=o,this.v[s+1]=this.v[s+1]*o-(r>1?-1.5:a?2.1:9.2)*t,a&&(this.v[s]+=e*.9*t),this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t}if(this.m.visible=n>0,n)for(let s of["ip","iv","dat"])this.g.attributes[s].needsUpdate=!0}sheet(t,e,n,s,r,a,o){let l=r*o*60;l=Math.min(10,Math.floor(l)+(Math.random()<l%1?1:0));let h=Qu(t.slip/6+(t.stop||0));for(let c=0;c<l;c++){let d=.75-Math.random()*1.6,u=a||(Math.random()<.5?1:-1),f=Math.random(),p=(.35+.65*f)*s*(.1+.2*h),g=Math.random()<.05+h*.07;this.emit(t.pos.x+e.x*d+n.x*u*.16,t.pos.y+.02,t.pos.z+e.z*d+n.z*u*.16,t.vel.x*(.62-.3*f)+n.x*u*p,t.vel.y*.5+.25+f*Math.min(s*(.07+.12*h),3.4),t.vel.z*(.62-.3*f)+n.z*u*p,g?.5+f*.4:.35+f*(.45+.5*h),g?.079*(.35+.6*Math.random()):.13+f*(.12+.2*h))}}};function t0(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new me;e.setAttribute("position",new ge(t,3));let n=new _l(e,new qe({transparent:!0,depthWrite:!1,...ju,uniforms:{...Pt,uA:{value:1},uC:{value:new U},uCol:{value:new Xt(1,1,1)},uH:{value:800},uV:{value:new U}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.022/-m.z,1.,9.);a=smoothstep(22.,9.,-m.z)*smoothstep(.6,2.2,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,uA*a*.8*smoothstep(1.,.1,d));}"}));return n.frustumCulled=!1,n}var Q_=()=>{let i=os({TRACK:1});return Object.assign(i,{transparent:!0,depthWrite:!1,side:We,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,...ju}),i.forceSinglePass=!0,i},Ba=class{constructor(t,e=5200){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[],s=new Float32Array(e*6);for(let l=0;l<e-1;l++){let h=l*2;n.push(h,h+2,h+1,h+1,h+2,h+3)}for(let l=0;l<e*2;l++)s[l*3+1]=1;let r=this.g=new me,a=this.P=new ge(this.p,3).setUsage(Fl),o=this.A=new ge(this.a,2).setUsage(Fl);r.setAttribute("position",a),r.setAttribute("normal",new ge(s,3)),r.setAttribute("q",o),r.setIndex(n),this.m=new he(r,Q_()),this.m.frustumCulled=!1,this.m.receiveShadow=!0,this.m.renderOrder=1,t.add(this.m)}up(t,e){this.P.addUpdateRange(t*6,e*6),this.A.addUpdateRange(t*4,e*4),this.P.needsUpdate=this.A.needsUpdate=!0}push(t,e,n,s,r,a,o){let l=this.i,h=l*6,c=(l+1)%this.n,d=(l+2)%this.n;this.p.set([t+s,e+r,n+a,t-s,e-r,n-a],h),this.a.set([0,o,1,o],l*4),this.p.set(this.p.subarray(h,h+6),c*6),this.a.set([0,0,1,0],c*4),this.a[d*4+1]=this.a[d*4+3]=0,this.up(l,1),this.up(c,1),this.up(d,1),this.i=c==this.n-1?0:c}add(t,e,n,s,r,a,o,l){this.map!=Pt.uMask.value&&(this.map=Pt.uMask.value,this.reset(1));let h=this.l;o*=2.1,h&&Math.hypot(t-h[0],e-h[1],n-h[2])>2.5&&(this.push(h[0],h[1],h[2],0,0,0,0),this.push(t,e,n,0,0,0,0)),this.push(t,e,n,s*o,r*o,a*o,l),this.l=[t,e,n]}reset(t){t&&(this.a.fill(0),this.p.fill(0),this.A.clearUpdateRanges(),this.P.clearUpdateRanges(),this.A.needsUpdate=this.P.needsUpdate=!0,this.i=0,this.l=null)}};var Xr=(i,t=0,e=1)=>i<t?t:i>e?e:i,e0=(i,t,e)=>(e=Xr((e-i)/(t-i)),e*e*(3-2*e)),n0=async i=>new Response((await(await fetch(i)).blob()).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ql="fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))",i0=(i,t,e,n)=>{let s=new me,[r,a,o,l,h]=t.o,c=(d,u,f,p)=>new ge(new d(i,u,t.v*f),f,!0);return s.setAttribute("position",c(Int16Array,r,n)),s.setAttribute("uv",c(Uint16Array,a,2)),s.setAttribute("normal",c(Int8Array,o,4)),h!=null&&s.setAttribute("aSw",c(Uint8Array,l,2)),s.setIndex(new ge(new Uint16Array(i,h??l,t.i),1)),s.boundingSphere=new kn(new U,1.8),s.userData.sc=e,s},s0={initTrees(){Pt.uN0={value:Math.max(26,this.q.nr*.55)},Pt.uN1={value:Math.max(60,this.q.nr*1.55)},this.nearPos=new U(1e9,0,0),this.rockPos=new U(1e9,0,0),this.treeP=this.loadNature()},async loadNature(){let i=new Ni,t=async(u,f)=>{let p=await i.loadAsync("tex/"+u+".webp");return p.flipY=!1,p.anisotropy=4,p.colorSpace=f?an:In,p.premultiplyAlpha=!1,p},[e,n,s,r,a,o,l,h,c,d]=await Promise.all([n0("data/trees.bin"),fetch("data/trees.json").then(u=>u.json()),n0("data/rocks.bin"),fetch("data/rocks.json").then(u=>u.json()),t("tree_a",1),t("tree_n"),t("imp_a",1),t("imp_n"),t("scan_d",1),t("scan_n")]);this.tm=n,this.rmeta=r,Pt.tTA={value:a},Pt.tTN={value:o},Pt.tIA={value:l},Pt.tIN={value:h},Pt.tSD={value:c},Pt.tSN={value:d},Pt.uTM={value:n.map(u=>new be(u.w,u.ih,u.h,u.R))},Pt.uSnowK={value:1},this.treeMats(a),this.trees=[0,1].map(u=>n.map(f=>{let p=new ws(i0(e,f.l[u],f.h*1.1,3),u?this.midMat:this.nearMat,u?170:70);return p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,p.userData.keep=1,p.count=0,p.customDepthMaterial=this.treeD,p}));{let u=[],f=[],p=[],g=[],x=[[.1,-.34],[.34,-.2],[.62,.05],[.95,.15],[1.35,.1],[1.95,-.1]],m=14;for(let M=0;M<x.length;M++)for(let A=0;A<=m;A++){let w=A/m*6.2832,C=1+.16*Math.sin(w*2+1)+.09*Math.sin(w*5),[R,T]=x[M],E=x[Math.min(M+1,x.length-1)],D=x[Math.max(M-1,0)],b=(E[1]-D[1])/(E[0]-D[0]);u.push(Math.sin(w)*R*C,T*(.85+.35*Math.sin(w+2)),Math.cos(w)*R*C);let N=new U(-Math.sin(w)*b,1,-Math.cos(w)*b).normalize();f.push(N.x,N.y,N.z),g.push(0)}for(let M=0;M<x.length-1;M++)for(let A=0;A<m;A++){let w=M*(m+1)+A;p.push(w,w+m+1,w+1,w+1,w+m+1,w+m+2)}let y=new me;y.setAttribute("position",new ie(u,3)),y.setAttribute("normal",new ie(f,3)),y.setAttribute("dye",new ie(g,1)),y.setIndex(p);let _=os({KICK:1,WELL:1},M=>{M.vertexShader=M.vertexShader.replace("vW=(modelMatrix*vec4(transformed,1.)).xyz;","vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),M.fragmentShader=M.fragmentShader.replace("piste=1.;m.b=0.;","piste=0.;m.b=0.;")});this.wells=new ws(y,_,90),this.wells.receiveShadow=!0,this.wells.frustumCulled=!1,this.wells.userData.keep=1}this.rockMat=dn(new on({roughness:.9}),u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 gpl;varying vec2 vR;varying vec3 vP;varying vec3 vN;varying float vG;varying float vB;uniform sampler2D uMask;uniform float uS;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec3 o=instanceMatrix[3].xyz;vP=(instanceMatrix*vec4(transformed,1.)).xyz;vG=vP.y-o.y-dot(gpl,vP.xz-o.xz);vR=uv;vN=normalize(mat3(instanceMatrix)*objectNormal);vB=texture2D(uMask,vP.xz/uS+.5).a;}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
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
reflectedLight.directDiffuse*=vB;reflectedLight.indirectDiffuse*=mix(.72,1.,smoothstep(0.,1.6,vG));`)}),this.rockG=r.map(u=>u.l.map(f=>i0(s,{...f,o:[f.o[0],f.o[1],f.o[2],f.o[3]]},u.s,4)))},treeMats(i){let t=!this.q.L?.ssr,e=s=>dn(new on({alphaToCoverage:t,alphaTest:.4,side:We,roughness:.82}),r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aSw;uniform float uTime,uWind,uS;uniform sampler2D uMask;varying vec2 vT;varying float vAo,vD,vB,vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;vT=uv;vAo=aSw.x;vD=distance(cameraPosition.xz,ip.xz);vTn=fract(ip.x*3.17+ip.z*1.31);vB=texture2D(uMask,ip.xz/uS+.5).a;float w=sin(uTime*1.1+ip.x*.1+ip.z*.07)*.6+sin(uTime*2.7+aSw.y*7.+ip.x+position.x*9.)*.4;transformed.x+=w*aSw.y*aSw.y*.010*uWind;transformed.y+=sin(uTime*2.1+position.z*12.+ip.z)*aSw.y*.0022*uWind;}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
#define LOD${s}
varying vec2 vT;varying float vAo,vD,vB,vTn;uniform sampler2D tTA,tTN;uniform float uN0,uN1,uSnowK;vec4 gT;float gAo;`).replace("#include <map_fragment>",`{vec4 a=texture2D(tTA,vT);gT=texture2D(tTN,vT);vec2 tw=fwidth(vT)*vec2(2048.,1024.);float ml=max(0.,.5*log2(max(dot(tw,tw)*.5,1e-6)));a.a*=1.+ml*.30;
 #ifdef LOD0
 float fd=1.-smoothstep(uN0-7.,uN0,vD);
 #else
 float fd=smoothstep(uN0-7.,uN0,vD)*(1.-smoothstep(uN1-12.,uN1,vD));if(${ql}<1.-smoothstep(uN0-7.,uN0,vD))discard;
 #endif
 #ifdef LOD0
 if(${ql}>=fd)discard;
 #else
 if(${ql}>=1.-smoothstep(uN1-12.,uN1,vD))discard;
 #endif
 float top=step(vT.y,.5),sn=smoothstep(.22,.62,gT.b*uSnowK)*mix(1.,gl_FrontFacing?1.:.12,top);
 vec3 c=a.rgb*mix(vec3(.80,.92,.95),vec3(1.12,1.06,.92),vTn);c=mix(c,vec3(.84,.88,.93),sn);diffuseColor=vec4(c,a.a);gAo=vAo*mix(.45,1.,gT.a);}`).replace("#include <normal_fragment_begin>","float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(normalize(vNormal)+vec3((gT.xy*2.-1.)*.42,0.));vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*mix(.35,1.,gAo);reflectedLight.directSpecular*=.15*vB;reflectedLight.indirectDiffuse*=gAo;reflectedLight.indirectSpecular*=gAo*.4;`)});this.nearMat=e(0),this.midMat=e(1),this.nearMat.customProgramCacheKey=()=>"tree0"+t,this.midMat.customProgramCacheKey=()=>"tree1"+t,this.treeD=new zi({depthPacking:Ss,map:i,alphaTest:.3,side:We});let n=`attribute vec4 ins;attribute vec2 ins2;uniform vec4 uTM[6];
void impo(vec3 toC,float el,out vec3 rt,out vec3 up,out vec3 fw,out vec3 off,out vec3 cell){vec4 tm=uTM[int(ins2.x)];float az=atan(toC.x,toC.z);fw=normalize(vec3(toC.x,0.,toC.z));rt=vec3(fw.z,0.,-fw.x);vec3 dv=el>.5?normalize(fw*.79+vec3(0.,.613,0.)):fw;up=cross(dv,rt);fw=dv;
off=vec3(0.,tm.z*.5,0.)*ins.w+(rt*position.x*tm.x+up*position.y*tm.y)*ins.w;float f=mod((az-ins2.y)/6.2831853*8.+16.,8.);cell=vec3(floor(f),fract(f),el);}`;this.bbMat=dn(new on({alphaToCoverage:t,alphaTest:.35,roughness:.85,side:We}),s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${n}
uniform float uN1,uS;uniform sampler2D uMask;varying float vB,vD,vTn;varying vec2 vQ;varying vec3 vRt,vUp,vFw;varying vec4 vC;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec3 tc=cameraPosition-ins.xyz;vD=length(tc.xz);float el=step(.33,tc.y/max(vD,1.));vec3 off,cc;impo(tc,el,vRt,vUp,vFw,off,cc);vC=vec4(cc,ins2.x);vQ=uv;vTn=fract(ins.x*3.17+ins.z*1.31);vec3 transformed=vD<uN1-14.?vec3(0.,-1e5,0.):ins.xyz+off;vB=texture2D(uMask,ins.xz/uS+.5).a;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vB,vD,vTn;varying vec2 vQ;varying vec3 vRt,vUp,vFw;varying vec4 vC;uniform sampler2D tIA,tIN;uniform float uN1,uSnowK;vec4 gT;`).replace("#include <map_fragment>",`{if(${ql}<1.-smoothstep(uN1-12.,uN1,vD))discard;
 vec2 q=vec2(clamp(vQ.x,.012,.988),clamp(1.-vQ.y,.006,.994));float r=(floor(vC.w+.5)+q.y)/6.,k=floor(vC.x+.5),b=vC.z*8.;
 vec2 u0=vec2((k+b+q.x)/16.,r),u1=vec2((mod(k+1.,8.)+b+q.x)/16.,r);vec2 gx=dFdx(vQ)*vec2(.0625,-.16667),gy=dFdy(vQ)*vec2(.0625,-.16667);float w=smoothstep(.22,.78,vC.y);
 vec4 a0=textureGrad(tIA,u0,gx,gy),a1=textureGrad(tIA,u1,gx,gy),a=mix(a0,a1,w);a.rgb=mix(a0.rgb*a0.a,a1.rgb*a1.a,w)/max(a.a,.02);gT=mix(textureGrad(tIN,u0,gx,gy),textureGrad(tIN,u1,gx,gy),w);
 vec2 tw=fwidth(vQ)*vec2(128.,256.);float ml=max(0.,.5*log2(max(dot(tw,tw)*.5,1e-6)));a.a*=1.15+ml*.26;
 float sn=smoothstep(.22,.62,gT.b*uSnowK);vec3 c=a.rgb*mix(vec3(.80,.92,.95),vec3(1.12,1.06,.92),vTn);c=mix(c,vec3(.84,.88,.93),sn);diffuseColor=vec4(c,a.a);}`).replace("#include <normal_fragment_begin>","float faceDirection=1.;vec2 nk=gT.xy*2.-1.;vec3 wN=normalize(vRt*nk.x+vUp*nk.y+vFw*sqrt(max(1.-dot(nk,nk),.05)));vec3 normal=normalize((viewMatrix*vec4(wN,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{float ao=mix(.3,1.,gT.a);reflectedLight.directDiffuse*=vB*mix(.4,1.,ao);reflectedLight.indirectDiffuse*=ao;reflectedLight.directSpecular*=0.;reflectedLight.indirectSpecular*=.3;}`)}),this.bbMat.customProgramCacheKey=()=>"imp"+t,this.bbD=new zi({depthPacking:Ss,alphaTest:.35,side:We}),this.bbD.defines={USE_UV:""},this.bbD.onBeforeCompile=s=>{Object.assign(s.uniforms,Pt),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${n}
uniform vec3 uRid,uSun;varying vec2 vI;`).replace("#include <begin_vertex>","vec3 rt,up,fw,off,cc;impo(uSun,step(.33,uSun.y),rt,up,fw,off,cc);vI=vec2((cc.x+step(.5,cc.y)+cc.z*8.+clamp(uv.x,.01,.99))/16.,(ins2.x+1.-uv.y)/6.);vec3 transformed=distance(uRid.xz,ins.xz)<62.?vec3(0.,-1e5,0.):ins.xyz+off;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vI;uniform sampler2D tIA;`).replace("#include <map_fragment>","diffuseColor.a=texture2D(tIA,vI).a;")},this.pg=new Dr(1,1)},cell(i,t){let e=i*64+t,n=this.cells.get(e);if(n)return n;let s=128,r=-this.hd+i*s,a=-this.hd+t*s,o=this.q.tstep>8?25:this.q.tstep>7?30:32,l=s/o,h=[],c=this.N,d=-1e9,u=1e9;for(let f=0;f<o;f++)for(let p=0;p<o;p++){let g=i*o+p,x=t*o+f,m=r+(p+Fi(g,x,1))*l,y=a+(f+Fi(g,x,2))*l,_=this.samp(this.mf,m,y);if(_<.05)continue;let M=wn(m/26+7,y/26)*.62+wn(m/9+50,y/9)*.38,A=e0(.44,.66,M+_*.12),w=_*(.02+.62*A);if(Fi(g,x,3)>w)continue;let C=Xr((m+this.hd)/this.S*c|0,0,c-1),R=Xr((y+this.hd)/this.S*c|0,0,c-1);if(this.clr[R*c+C]||this.mp[R*c+C]>70)continue;let T=this.grad(m,y);if(T[0]*T[0]+T[1]*T[1]>.95)continue;let E=this.base(m,y),D=Xr((Pt.uTreeY.value-E)/240+.45,.42,1),b=Fi(g,x,4),N=Fi(g,x,5),L=e0(.35,.95,A*_*1.25),F=b<.18+.62*L?N<.4?0:N<.68?1:2:N<.42?3:N<.72?4:5,z=Fi(g,x,6),H=(F<3?(F?.72:.6)+z*.3:z<.24?.32+z*1.4:.86+z*.5)*D;h.push(m,E-.12,y,H,F,Fi(g,x,7)*6.2832),d=Math.max(d,E),u=Math.min(u,E)}if(n={a:new Float32Array(h),n:h.length/6,mesh:null},n.n){let f=new Or,p=new Ul(n.a,6);f.index=this.pg.index,f.setAttribute("position",this.pg.attributes.position),f.setAttribute("uv",this.pg.attributes.uv),f.setAttribute("normal",this.pg.attributes.normal),f.setAttribute("ins",new Pa(p,4,0)),f.setAttribute("ins2",new Pa(p,2,4)),f.instanceCount=n.n,f.boundingSphere=new kn(new U(r+64,(d+u)/2+8,a+64),104+(d-u)/2);let g=new he(f,this.bbMat);g.castShadow=!0,g.customDepthMaterial=this.bbD,g.matrixAutoUpdate=!1,this.g.add(g),n.mesh=g}return this.cells.set(e,n),n},updateTrees(i){if(!this.trees)return;if(this.wells.parent!=this.g){for(let w of this.trees)for(let C of w)this.g.add(C);this.g.add(this.wells),this.nearPos.x=1e9}let t=this.q.far,e=128,n=this.S/e,s=(i.x+this.hd)/e,r=(i.z+this.hd)/e,a=Pt.uN1.value,o=Pt.uN0.value,l=0,h=this.boot?1e9:1,c=[];for(let w=0;w<n;w++)for(let C=0;C<n;C++){let R=Math.hypot(C+.5-s,w+.5-r)*e,T=this.cells.get(C*64+w);R<t?T?T.mesh&&(T.mesh.visible=!0,T.mesh.geometry.instanceCount=R>900?Math.ceil(T.n*.62):T.n):c.push([R,C,w]):T?.mesh&&(T.mesh.visible=!1)}c.sort((w,C)=>w[0]-C[0]);for(let[,w,C]of c){if(l++>=h)break;this.cell(w,C)}if(this.updateRocks(i),this.nearPos.distanceTo(i)<4&&!l)return;this.nearPos.copy(i);let d=[],u=Math.ceil((a+5)/e);for(let w=Math.floor(r-u);w<=r+u;w++)for(let C=Math.floor(s-u);C<=s+u;C++){if(C<0||w<0||C>=n||w>=n)continue;let R=this.cells.get(C*64+w);if(R)for(let T=0;T<R.a.length;T+=6){let E=Math.hypot(R.a[T]-i.x,R.a[T+2]-i.z);E<a+5&&d.push([E,R.a,T])}}d.sort((w,C)=>w[0]-C[0]);let f=new Ot,p=new xn,g=new pe,x=new U,m=new U,y=new U(0,1,0),_=new U,M=[new Array(6).fill(0),new Array(6).fill(0)],A=0;for(let[w,C,R]of d){let T=C[R+4],E=C[R+3],D=E*this.tm[T].h*1.1;g.setFromEuler(p.set(.03*Math.sin(C[R]*3.7),C[R+5],.03*Math.sin(C[R+2]*2.9))),f.compose(x.set(C[R],C[R+1],C[R+2]),g,m.set(D,D,D));let b=this.trees[0][T],N=this.trees[1][T];if(w<o+5&&M[0][T]<b.instanceMatrix.count&&b.setMatrixAt(M[0][T]++,f),w>o-12&&M[1][T]<N.instanceMatrix.count&&N.setMatrixAt(M[1][T]++,f),w<60&&A<90){let L=this.grad(C[R],C[R+2],1.2),F=.55+E*.5;g.setFromUnitVectors(y,_.set(-L[0],1,-L[1]).normalize()),this.wells.setMatrixAt(A++,f.compose(x.set(C[R],C[R+1]+.13,C[R+2]),g,m.set(F,F,F)))}}for(let w of[0,1])this.trees[w].forEach((C,R)=>{C.count=M[w][R],C.visible=C.count>0,C.instanceMatrix.needsUpdate=!0});this.wells.count=A,this.wells.instanceMatrix.needsUpdate=!0},hitTree(i,t,e,n){let s=Math.floor((i+this.hd)/128),r=Math.floor((e+this.hd)/128);for(let a=s-1;a<=s+1;a++)for(let o=r-1;o<=r+1;o++){let l=this.cells.get(a*64+o);if(!l||a<0||o<0)continue;let h=l.a;for(let c=0;c<h.length;c+=6){let d=h[c]-i,u=h[c+2]-e,f=h[c+3]<.6?n*.6:n;if(d*d+u*u<f*f&&t<h[c+1]+h[c+3]*this.tm[h[c+4]].h*.8)return[d,u]}}return null},addRock(i,t,e,n,s,r,a=.5,o=1){let l=this.grad(t,e,2),h=this.base(t,e),c=this.rmeta[i],d=new pe().setFromUnitVectors(new U(0,1,0),new U(-l[0]*a,1,-l[1]*a).normalize()),u=new Ot;d.multiply(new pe().setFromAxisAngle(new U(0,1,0),n));let f=s*c.s;u.compose(new U(t,h-r*c.hi[1]*s,e),d,new U(f,f,f));let p=c.hi[0]-c.lo[0],g=c.hi[2]-c.lo[2],x=(c.hi[0]+c.lo[0])/2,m=(c.hi[2]+c.lo[2])/2,y=Math.max(1,Math.round(p/g)),_=h+(1-r)*c.hi[1]*s*.8,M=new U;if(this.rk.push({t:i,M:u,x:t,z:e,g:l,r:Math.max(p,c.hi[1])*s}),o)for(let A=0;A<y;A++){M.set(x+((A+.5)/y-.5)*p*.86,0,m).multiplyScalar(1/c.s).applyMatrix4(u);let w=(M.x+1024>>5)*4096+(M.z+1024>>5);this.bl.has(w)||this.bl.set(w,[]),this.bl.get(w).push([M.x,0,M.z,Math.min(g,p/y)*.44*s,_])}this.mark(t,e,Math.max(p,g)*s*.42+1)},placeRocks(){this.bl=new Map,this.rk=[];let i=0,t=s=>Fi(i,77,s);for(let[s,r,a,o,l,h]of this.park.crags||[]){let c=Math.max(2,Math.round(o/12));for(let u=0;u<c;u++){i++;let f=((u+.5)/c-.5)*2.1+(t(1)-.5)*.35,p=s+h*Math.cos(f)*a*(.62+t(2)*.16),g=r+Math.sin(f)*o*.72,x=t(3)<.62;this.addRock(x?0:1,p,g,Math.atan2(h*Math.cos(f),Math.sin(f)*.6)+(t(4)-.5)*.5,(x?.62:.52)*l*(.62+t(5)*.55)/8,.2+t(6)*.14,.3)}let d=3+Math.round(t(7)*3);for(let u=0;u<d;u++){i++;let f=(t(1)-.5)*2.4,p=1+t(2)*.28;this.addRock(2+(t(3)<.5?1:0),s+h*Math.cos(f)*a*p,r+Math.sin(f)*o*p,t(4)*6.28,.55+t(5)**2*1.5,.34+t(6)*.22)}}for(let[s,r,a,o,l,h]of this.park.rocks||[])this.addRock(s,r,a,o,l,h??.3);if(this.park.crags||this.id=="nightshift")return;let e=21,n=this.hw+90;for(let s=-this.L+30;s<this.L+40;s+=e)for(let r=-n;r<n;r+=e){i++;let a=r+(t(1)-.5)*e,o=s+(t(2)-.5)*e;if(this.samp(this.mp,a,o)>.1)continue;let l=this.grad(a,o,4),h=Math.hypot(...l);if(h<.46||wn(a/45+9,o/45)<.5||t(3)>.55)continue;let c=this.N,d=Xr((a+this.hd)/this.S*c|0,2,c-3),u=Xr((o+this.hd)/this.S*c|0,2,c-3);if(this.clr[u*c+d]||this.gy&&Math.abs(a-this.gy(o))<24)continue;let f=h>.75&&t(4)<.4;this.addRock(f?t(5)<.6?0:1:2+(t(5)<.5?1:0),a,o,f?Math.atan2(-l[0],-l[1])+(t(6)-.5)*.6:t(6)*6.28,f?.35+t(7)*.4:.6+t(7)**2*1.5,f?.25:.34+t(8)*.2,f?.35:.6)}},buildRocks(){this.rockPos.x=1e9;let i=this.rmeta.map((t,e)=>this.rk.filter(n=>n.t==e));this.rm3=[],i.forEach((t,e)=>{if(t.length)for(let n of[0,1]){let s=this.rockG[e][n],r=new me;for(let l in s.attributes)r.setAttribute(l,s.attributes[l]);r.setIndex(s.index);let a=new bs(new Float32Array(t.length*2),2);r.setAttribute("gpl",a);let o=new ws(r,this.rockMat,t.length);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.g.add(o),this.rm3.push({m:o,L:t,l:n,gp:a})}})},updateRocks(i){if(!(!this.rm3||this.rockPos.distanceTo(i)<9)){this.rockPos.copy(i);for(let{m:t,L:e,l:n,gp:s}of this.rm3){let r=0;for(let a of e){let o=Math.hypot(a.x-i.x,a.z-i.z);o<45+a.r*9==!n&&o<900&&(t.setMatrixAt(r,a.M),s.setXY(r++,a.g[0],a.g[1]))}t.count=r,t.visible=r>0,t.instanceMatrix.needsUpdate=s.needsUpdate=!0}}},hitRock(i,t,e){if(!this.bl)return null;for(let n=-1;n<2;n++)for(let s=-1;s<2;s++){let r=this.bl.get(((i+1024>>5)+n)*4096+(e+1024>>5)+s);if(r)for(let a of r){let o=a[0]-i,l=a[2]-e;if(o*o+l*l<a[3]*a[3]&&t<a[4])return[o,l]}}return null}};var Qe=(i,t,e)=>new U(i,t,e),tf=(i,t=0,e=1)=>i<t?t:i>e?e:i,ef=Qe(0,1,0),xt={paint:[0,.15,.42,0],steel:[0,.7,.36,0],galv:[0,.6,.55,.35],plast:[0,0,.3,0],pad:[0,0,.6,.25],wood:[1,0,.85,.5],conc:[0,0,.9,.6],snow:[0,0,.8,1],dark:[0,0,.7,0],glass:[0,0,.08,-1]},ve=i=>{let t=new Xt(i);return[t.r,t.g,t.b]},Oa=ve(1054766),ei=ve(1382171),De=ve(4870230),ki=ve(8752274),nf=ve(11736079),F2=ve(12166284),$s=[.87,.9,.94],Yr=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.m=[],this.i=[],this.M=null}v(t,e,n,s,r,a){return this.M&&(t=t.clone().applyMatrix4(this.M),e=e.clone().transformDirection(this.M)),this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(...n),this.u.push(s,r),this.m.push(...a),this.p.length/3-1}quad(t,e,n,s,r,a,o=0,l=0,h=0,c){let d=e.clone().sub(t),u=s.clone().sub(t),f=c||d.clone().cross(u).normalize(),p=d.length(),g=u.length(),x=h?[[l,o],[l,o+p],[l+g,o+p],[l+g,o]]:[[o,l],[o+p,l],[o+p,l+g],[o,l+g]],m=[t,e,n,s].map((y,_)=>this.v(y,f,r,...x[_],a));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}box(t,e,n,s,r,a,o,l,h={}){let c=Math.min(h.b??.012,t*.3,e*.3,n*.3),d=h.r?new Ot().makeRotationFromEuler(new xn(...h.r)):null,u=(_,M,A)=>{let w=Qe(_,M,A);return d&&w.applyMatrix4(d),w.add(Qe(s,r,a))},f=t/2,p=e/2,g=n/2,x=h.rot||0,m=s*.37+a*.21,y=(_,M)=>this.quad(u(..._[0]),u(..._[1]),u(..._[2]),u(..._[3]),o,l,m,r,M);if(y([[-f+c,-p+c,g],[f-c,-p+c,g],[f-c,p-c,g],[-f+c,p-c,g]],x),y([[f-c,-p+c,-g],[-f+c,-p+c,-g],[-f+c,p-c,-g],[f-c,p-c,-g]],x),y([[f,-p+c,g-c],[f,-p+c,-g+c],[f,p-c,-g+c],[f,p-c,g-c]],x),y([[-f,-p+c,-g+c],[-f,-p+c,g-c],[-f,p-c,g-c],[-f,p-c,-g+c]],x),y([[-f+c,p,g-c],[f-c,p,g-c],[f-c,p,-g+c],[-f+c,p,-g+c]],x),y([[-f+c,-p,-g+c],[f-c,-p,-g+c],[f-c,-p,g-c],[-f+c,-p,g-c]],x),c>.003)for(let _ of[-1,1])for(let M of[-1,1]){let A=w=>_*M>0?w:[w[1],w[0],w[3],w[2]];y(A([[_*(f-c),M*p,-g+c],[_*(f-c),M*p,g-c],[_*f,M*(p-c),g-c],[_*f,M*(p-c),-g+c]]),1),y(A([[f-c,M*p,_*(g-c)],[-f+c,M*p,_*(g-c)],[-f+c,M*(p-c),_*g],[f-c,M*(p-c),_*g]]),0),y(A([[_*f,-p+c,M*(g-c)],[_*f,p-c,M*(g-c)],[_*(f-c),p-c,M*g],[_*(f-c),-p+c,M*g]].reverse()),1)}}bar(t,e,n,s,r={}){let a=r.n||8,o=typeof e=="number"?Array.from({length:a},(f,p)=>[Math.sin(-p/a*6.2832)*e,Math.cos(p/a*6.2832)*e]):e,l=typeof e=="number",h=t.map(f=>f.isVector3?f:Qe(...f)),c=h.map((f,p)=>{let g=h[Math.min(p+1,h.length-1)].clone().sub(h[Math.max(p-1,0)]).normalize(),x=(Math.abs(g.y)>.97?Qe(0,0,1):ef).clone().cross(g).normalize();return[f,x,g.clone().cross(x),g]}),d=(f,p)=>f[0].clone().addScaledVector(f[1],p[0]*(r.t?r.t(f[0]):1)).addScaledVector(f[2],p[1]),u=0;for(let f=0;f<o.length;f++){let p=o[f],g=o[(f+1)%o.length],x=Math.hypot(g[0]-p[0],g[1]-p[1]),m=0,y=[];c.forEach((_,M)=>{M&&(m+=_[0].distanceTo(c[M-1][0]));for(let[A,w]of[p,g].entries()){let C=l?w[0]:-(g[1]-p[1]),R=l?w[1]:g[0]-p[0],T=_[1].clone().multiplyScalar(C).addScaledVector(_[2],R).normalize();y.push(this.v(d(_,w),T,n,m,u+A*x,s))}});for(let _=0;_<c.length-1;_++){let M=_*2;this.i.push(y[M],y[M+2],y[M+1],y[M+1],y[M+2],y[M+3])}u+=x}if(r.cap!==0)for(let[f,p]of[[c[0],-1],[c[c.length-1],1]]){let g=f[3].clone().multiplyScalar(p),x=o.map(m=>this.v(d(f,m),g,n,m[0],m[1],s));for(let m=1;m<o.length-1;m++)p<0?this.i.push(x[0],x[m],x[m+1]):this.i.push(x[0],x[m+1],x[m])}}cyl(t,e,n,s,r,a,o,l,h=12,c=1){let d=[];for(let u=0;u<=h;u++){let f=u/h*6.2832,p=Qe(Math.sin(f),(t-e)/(r-s),Math.cos(f)).normalize();d.push(this.v(Qe(n+Math.sin(f)*t,s,a+Math.cos(f)*t),p,o,f*t,s,l),this.v(Qe(n+Math.sin(f)*e,r,a+Math.cos(f)*e),p,o,f*t,r,l))}for(let u=0;u<h;u++){let f=u*2;this.i.push(d[f],d[f+2],d[f+1],d[f+1],d[f+2],d[f+3])}if(c){let u=this.v(Qe(n,r,a),ef,o,0,0,l),f=[];for(let p=0;p<=h;p++){let g=p/h*6.2832;f.push(this.v(Qe(n+Math.sin(g)*e,r,a+Math.cos(g)*e),ef,o,Math.sin(g)*e,Math.cos(g)*e,l))}for(let p=0;p<h;p++)this.i.push(u,f[p],f[p+1])}}wheel(t,e,n,s,r,a,o,l=10){let h=[];for(let c=0;c<=l;c++){let d=c/l*6.2832,u=Qe(0,Math.cos(d),Math.sin(d));for(let f of[-1,1])h.push(this.v(Qe(n+f*e/2,s+u.y*t,r+u.z*t),u,a,0,0,o))}for(let c=0;c<l;c++){let d=c*2;this.i.push(h[d],h[d+1],h[d+2],h[d+1],h[d+3],h[d+2])}for(let c of[-1,1]){let d=Qe(c,0,0),u=[];for(let f=0;f<l;f++){let p=f/l*6.2832;u.push(this.v(Qe(n+c*e/2,s+Math.cos(p)*t,r+Math.sin(p)*t),d,a,0,0,o))}for(let f=1;f<l-1;f++)c>0?this.i.push(u[0],u[f],u[f+1]):this.i.push(u[0],u[f+1],u[f])}}mesh(t){let e=new me,n=(s,r,a)=>e.setAttribute(s,new ie(r,a));return n("position",this.p,3),n("normal",this.n,3),n("color",this.c,3),n("buv",this.u,2),n("bm",this.m,4),e.setIndex(this.i),e.computeBoundingSphere(),new he(e,t)}},Zs=(i,t)=>i.slabs[Math.floor(t/200)]||=new Yr,r0={builtMat(){return this.bM?this.bM:(Pt.tBT={value:null},new Ni().load("tex/built.webp",i=>{i.wrapS=i.wrapT=Li,i.anisotropy=8,i.premultiplyAlpha=!1,Pt.tBT.value=i}),this.bM=dn(new on({vertexColors:!0,side:We}),i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
 float sn=smoothstep(.55,.85,normalize(vWn).y+(n-.5)*.7)*max(vM.w,0.);sn=vM.w>.95?1.:smoothstep(.25,.5,sn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.93,.96),sn);roughnessFactor=mix(roughnessFactor,.7,sn);metalnessFactor*=1.-sn;}}`)}))},railMesh(i){let t=i.pts,e=t[0],n=Zs(this,e[2]),s=Math.abs(Math.round(e[0]*7+e[2]*3)),r=(a,o=.05)=>{let l=this.railAt(i,tf(a,.02*i.len,.98*i.len)).p,h=this.base(l.x,l.z);l.y-h<.12||(n.bar([[l.x,l.y-o,l.z],[l.x,h-.5,l.z]],.045,De,xt.galv,{n:8}),n.cyl(.07,.07,l.x,l.y-o-.07,l.y-o-.03,l.z,De,xt.steel,8,0))};if(i.type=="box"){n.bar(t,[[-.3,-.035],[.3,-.035],[.27,-.3],[-.27,-.3]],Oa,xt.paint),n.bar(t,[[-.27,0],[.27,0],[.27,-.035],[-.27,-.035]],s%2?ve(2303532):ve(13619922),xt.plast);for(let a of[-1,1]){let o=t.map((l,h)=>{let c=t[Math.min(h+1,t.length-1)],d=t[Math.max(h-1,0)],u=Math.hypot(c[0]-d[0],c[2]-d[2]);return[l[0]+(c[2]-d[2])/u*.3*a,l[1]-.022,l[2]-(c[0]-d[0])/u*.3*a]});n.bar(o,.028,ki,xt.steel,{n:8})}for(let a=0;a<=3;a++)r(a/3*i.len,.28)}else if(i.type=="ledge"){n.bar(t,[[-.42,0],[.42,0],[.42,-1.5],[-.42,-1.5]],ve(8027262),xt.conc);for(let a of[-1,1]){let o=t.map((l,h)=>{let c=t[Math.min(h+1,t.length-1)],d=t[Math.max(h-1,0)],u=Math.hypot(c[0]-d[0],c[2]-d[2]);return[l[0]+(c[2]-d[2])/u*.41*a,l[1]-.012,l[2]-(c[0]-d[0])/u*.41*a]});n.bar(o,.03,De,xt.steel,{n:6})}}else if(i.type=="log"){let a=t.map(o=>[o[0],o[1]-.2,o[2]]);n.bar(a,.2,ve(9073760),xt.wood,{n:12});for(let o=0;o<=2;o++)r((.1+.4*o)*i.len,.3)}else if(i.type=="rainbow"){let a=t.map((l,h)=>{let c=this.base(l[0],l[2]);return[l[0],Math.max(c-.3,l[1]-.95),l[2]]});n.bar(t.map(l=>[l[0],l[1]-.055,l[2]]),.055,Oa,xt.paint,{n:12}),n.bar(a,.04,Oa,xt.paint,{n:8});let o=Math.round(i.len/.62);for(let l=1;l<o;l++){let h=l/o*(t.length-1),c=Math.min(h|0,t.length-2),d=h-c,u=f=>[0,1,2].map(p=>f[c][p]+(f[c+1][p]-f[c][p])*d);n.bar([u(t),u(a)],.024,Oa,xt.paint,{n:6,cap:0})}}else if(/kink|flatdown|up/.test(i.type)&&s%3||i.type=="s")n.bar(t.map(a=>[a[0],a[1]-.05,a[2]]),.05,s%2?ki:De,xt.steel,{n:12}),n.bar(t,[[-.05,-.06],[.05,-.06],[.16,-1.3],[-.16,-1.3]],s%2?Oa:ei,xt.paint);else{n.bar(t.map(o=>[o[0],o[1]-.055,o[2]]),.055,ei,xt.paint,{n:12});for(let[o,l]of[[t[0],t[1]],[t[t.length-1],t[t.length-2]]]){let h=Qe(o[0]-l[0],0,o[2]-l[2]).normalize(),c=o[1]-.055;n.bar([0,.4,.8,1.2,1.57].map(d=>[o[0]+h.x*Math.sin(d)*.26,c-(1-Math.cos(d))*.26,o[2]+h.z*Math.sin(d)*.26]).concat([[o[0]+h.x*.26,c-1.4,o[2]+h.z*.26]]),.055,ei,xt.paint,{n:12})}let a=Math.max(2,Math.round(i.len/3.6));for(let o=1;o<a;o++)r(o/a*i.len,.08)}},stairMesh(i){let t=Math.round(i.h/.17),e=Zs(this,i.z),n=this.base(i.x,i.z),s=this.base(i.x,i.z+i.len);for(let r=0;r<t;r++){let a=i.z+(r+.5)/t*i.len,o=n+(s-n)*(r+1)/t+.1;e.box(i.w-1,.5,i.len/t+.02,i.x,o-.25,a,ve(8224640),xt.conc,{b:.015})}},buildMasts(){this.lampP=[],this.lampH=null;let i=this.park.lamps||[];if(!i.length)return;let t=this.park.stairRails,e=[...this.park.sc.filter(l=>l.k=="jump"||l.k=="pipe"),...this.park.rails],n=[],s=[],r=[],a=[];for(let[l,h]of i){let c=Zs(this,h),d=this.base(l,h),u=1e9,f=null;for(let y of e){let _=y.k=="pipe"?tf(h,y.z0,y.z1):y.z+(y.T||y.L||0)*.5,M=Math.hypot(y.x-l,_-h);M<u&&M>3&&(u=M,f=[y.x-l,_-h])}(!f||t)&&(f=[-Math.sign(l)||1,0]);let p=Math.atan2(f[0],f[1]),g=t?5.6:11.5+(l*7+h*3&3)*.6;if(c.M=new Ot().makeRotationY(p).setPosition(l,d,h),t)c.cyl(.09,.06,0,-.6,g,0,ei,xt.paint,10),c.bar([[0,g-.05,0],[0,g+.22,.35],[0,g+.25,.95]],.035,ei,xt.paint,{n:8}),c.box(.26,.09,.62,0,g+.24,1.15,ei,xt.paint);else{c.cyl(.17,.155,0,-.8,g*.52,0,De,xt.galv,14),c.cyl(.19,.19,0,g*.52-.12,g*.52+.06,0,De,xt.galv,14),c.cyl(.115,.1,0,g*.52,g+.25,0,De,xt.galv,12),c.box(3.5,.11,.11,0,g,.1,De,xt.galv),c.bar([[-1.1,g,.08],[0,g-.75,.05]],.028,De,xt.galv,{n:6}),c.bar([[1.1,g,.08],[0,g-.75,.05]],.028,De,xt.galv,{n:6}),c.box(.34,.5,.2,0,2.95,.22,ki,xt.galv,{b:.02});for(let y=0;y<9;y++)c.box(.3,.025,.025,0,3.6+y*.36,-.2,De,xt.galv,{b:0});for(let y=0;y<4;y++){let _=y*Math.PI/2+.785;c.box(.5,2.05,.16,Math.sin(_)*.27,.95,Math.cos(_)*.27,nf,xt.pad,{r:[0,_,0],b:.05})}for(let y of[.45,1.5])c.cyl(.375,.375,0,y,y+.06,0,ve(2232334),xt.dark,12,0)}let x=t?1:4;for(let y=0;y<x;y++){let _=t?0:-1.38+y*.92,M=t?g+.185:g+.02,A=t?1.15:.3,w=t?1.571:.62,C=new Ot().makeRotationX(w).setPosition(_,M,A),R=c.M.clone();if(!t){c.M=R.clone().multiply(C),c.box(.72,.5,.1,0,0,0,ei,xt.paint,{b:.02});for(let N=0;N<5;N++)c.box(.62,.035,.07,0,-.19+N*.095,-.08,De,xt.galv,{b:0});c.box(.05,.28,.2,0,0,-.14,De,xt.galv,{b:0}),c.M=R}let T=t?.11:.32,E=t?.27:.21,D=n.length/3,b=R.clone().multiply(C);for(let[N,L]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let F=Qe(N*T,L*E,.054).applyMatrix4(b),z=Qe(0,0,1).transformDirection(b);n.push(F.x,F.y,F.z),s.push(z.x,z.y,z.z),r.push((N*.5+.5)*(t?2:6),(L*.5+.5)*4)}a.push(D,D+1,D+2,D,D+2,D+3)}let m=Qe(0,g-.2,.7).applyMatrix4(c.M);this.lampP.push(m),c.M=null,this.mark(l,h,3)}let o=new me;o.setAttribute("position",new ie(n,3)),o.setAttribute("normal",new ie(s,3)),o.setAttribute("uv",new ie(r,2)),o.setIndex(a),this.lampH=new he(o,dn(new on({color:10462892,roughness:.25,emissive:16769725,emissiveIntensity:0,defines:{USE_UV:""}}),l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>","{vec2 q=abs(fract(vUv)-.5);float c=smoothstep(.47,.40,max(q.x,q.y));diffuseColor.rgb*=.25+.75*c;totalEmissiveRadiance*=.12+.88*c;}")})),this.lampH.frustumCulled=!1,this.g.add(this.lampH)},towerMesh(i){let[t,e,n,s,r,a]=i,o=Zs(this,n);o.M=new Ot().makeRotationY(r).setPosition(t,e,n);let l=(c,d,u,f)=>{let p=u*.42;o.box(.09,.16,p,c+.13,d,0,De,xt.galv,{b:.01});for(let g=0;g<u;g++){let x=(g-(u-1)/2)*.42;o.wheel(.17,.09,c,d-f*.12,x,ei,xt.dark,10),o.wheel(.06,.13,c,d-f*.12,x,ki,xt.galv,6)}},h=(c,d,u,f)=>{for(let p of[-.17,.17])o.bar([[c,u,d+p],[c,f,d+p]],.018,De,xt.galv,{n:5,cap:0});for(let p=u+.2;p<f;p+=.34)o.box(.022,.022,.34,c,p,d,De,xt.galv,{b:0})};if(a){for(let c of[-1,1])o.box(.24,s+1.4,.24,c*2.75,(s+.15)/2-.55,0,De,xt.galv,{b:.02,rot:1}),o.box(.5,.06,.5,c*2.75,.02,0,De,xt.galv,{b:.01}),o.bar([[c*2.7,s-1.1,0],[c*1.7,s+.05,0]],.05,De,xt.galv,{n:6}),l(c*2.2,s-.05,3,-1),o.box(.52,1.7,.52,c*2.75,.75,0,nf,xt.pad,{b:.07});o.box(6,.26,.22,0,s+.24,0,De,xt.galv,{b:.02}),h(2.95,0,1.6,s+.1)}else{o.cyl(.36,.27,0,-1.2,s-.25,0,De,xt.galv,16);for(let c of[s*.48])o.cyl(.36,.36,0,c-.07,c+.07,0,De,xt.galv,16);o.cyl(.6,.6,0,-.6,.04,0,ve(7829882),xt.conc,14),h(0,-.44,2.4,s-.4);for(let c of[-1,1]){o.bar([[0,s-.05,0],[c*2.75,s+.12,0]],[[-.15,.17],[.15,.17],[.15,-.17],[-.15,-.17]],De,xt.galv),o.box(.5,.42,.5,c*.2,s-.1,0,De,xt.galv,{b:.03}),l(c*2.2,s-.16,6,1),o.box(.5,.03,2.5,c*2.72,s-.42,0,ki,xt.galv,{b:0});for(let d of[-1.2,0,1.2])o.box(.03,.95,.03,c*2.95,s+.05,d,ve(13081116),xt.paint,{b:0});o.box(.03,.03,2.45,c*2.95,s+.52,0,ve(13081116),xt.paint,{b:0})}for(let c=0;c<6;c++){let d=c*Math.PI/3;o.box(.44,2.05,.15,Math.sin(d)*.44,.95,Math.cos(d)*.44,nf,xt.pad,{r:[0,d,0],b:.05})}}o.M=null},terminalMesh(i,t,e,n,s){let r=Zs(this,t),a=this.base(i,t);r.M=new Ot().makeRotationY(e).setPosition(i,a,t);let o=s?1.9:2.1;for(let l=0;l<20;l++){let h=l/20*6.2832,c=(l+1)/20*6.2832;r.bar([[Math.sin(h)*o,n,Math.cos(h)*o],[Math.sin(c)*o,n,Math.cos(c)*o]],.07,De,xt.galv,{n:6,cap:0})}for(let l=0;l<3;l++)r.box(o*2,.08,.1,0,n,0,De,xt.galv,{r:[0,l*Math.PI/3,0]});if(r.cyl(.26,.26,0,-1,n+.3,0,De,xt.galv,14),r.box(1.5,.75,1.1,0,n+.7,0,ve(3883336),xt.paint,{b:.05}),!s){for(let l of[-1,1])for(let h of[-1.7,1.7])r.box(.2,n+2.4,.2,l*2.9,n/2+.1,h,De,xt.galv,{rot:1});r.box(7,.24,5.4,0,n+1.5,0,ve(3093819),xt.paint,{b:.04}),r.box(7.1,.34,5.5,0,n+1.78,0,$s,xt.snow,{b:.14})}r.M=null},buildLiftMeshes(i,t){let e=this.builtMat();for(let c of i)this.towerMesh(c);for(let c of this.lf.concat(this.tl))for(let[d,u]of[[0,1],[c.path.length-1,c.path.length-2]]){let f=c.path[d],p=c.path[u];this.terminalMesh(f.x,f.z,Math.atan2(p.x-f.x,p.z-f.z),f.y-this.base(f.x,f.z),this.tl.includes(c))}let n=new me;n.setAttribute("position",new ie(t,3));let s=new yl(n,dn(new Ia({color:1711392})));s.frustumCulled=!1,this.g.add(s);let r=(c,d)=>{let u=c.mesh(e).geometry,f=new ws(u,e,Math.max(1,d));return f.frustumCulled=!1,f.castShadow=!0,this.g.add(f),f},a=new Yr;a.box(.16,.2,.42,0,.02,0,De,xt.galv,{b:.02}),a.bar([[0,-.05,0],[0,-.55,-.16],[0,-1.05,-.2],[0,-1.4,-.06]],.045,ki,xt.galv,{n:8}),a.bar([[-1.24,-2.68,.38],[-1.24,-2.62,-.1],[-1.24,-2.05,-.3],[-1.24,-1.52,-.22],[-1.1,-1.4,-.1],[0,-1.38,-.06],[1.1,-1.4,-.1],[1.24,-1.52,-.22],[1.24,-2.05,-.3],[1.24,-2.62,-.1],[1.24,-2.68,.38]],.032,ki,xt.galv,{n:7});for(let c=0;c<4;c++){let d=-.9+c*.6;a.box(.55,.07,.5,d,-2.6,.12,ei,xt.pad,{b:.025,r:[.08,0,0]}),a.box(.55,.52,.06,d,-2.28,-.19,ei,xt.pad,{b:.025,r:[-.16,0,0]})}a.bar([[-1.24,-1.75,-.26],[-1.3,-1.7,.35],[-1.2,-2.05,.62],[1.2,-2.05,.62],[1.3,-1.7,.35],[1.24,-1.75,-.26]],.024,ki,xt.galv,{n:6});for(let c of[-.6,.6])a.bar([[c,-2.05,.62],[c,-2.95,.6]],.02,ki,xt.galv,{n:6}),a.bar([[c-.36,-2.95,.6],[c+.36,-2.95,.6]],.022,ki,xt.galv,{n:6});if(this.tl.length){let c=new Yr,d=ve(14263302);c.box(.22,.42,.3,0,-.2,0,ei,xt.plast,{b:.04}),c.bar([[0,-.4,0],[0,-1.9,0]],.009,ei,xt.dark,{n:4,cap:0}),c.bar([[0,-1.9,0],[0,-3.52,0]],.028,d,xt.paint,{n:7}),c.bar([[-.62,-3.52,.04],[-.3,-3.6,0],[0,-3.62,0],[.3,-3.6,0],[.62,-3.52,.04]],.034,ei,xt.plast,{n:7}),this.tb=r(c,this.tl.reduce((u,f)=>u+f.n*2,0))}let o=new Yr;o.box(.08,1.9,.08,0,-.95,0,De,xt.galv),o.box(1.75,.8,1.9,0,-3.35,0,ve(10234400),xt.paint,{b:.08}),o.box(1.68,1,1.82,0,-2.5,0,ve(791576),xt.glass,{b:.05}),o.box(1.8,.16,1.95,0,-1.95,0,$s,xt.snow,{b:.05});let l=0,h=0;for(let c of this.lf)c.n=Math.min(70,Math.max(1,Math.floor(c.len/c.gap))),c.cabin?l+=c.n*2:h+=c.n*2;this.cab=r(o,l),this.cab.visible=l>0,this.chr=r(a,h),this.chr.visible=h>0},buildNets(){let i=[],t=[],e=[];for(let a of this.park.nets||[]){let o=[];this.each(a,1,(l,h)=>o.push([l,h])),o.push(a[a.length-1]),o.forEach(([l,h],c)=>{let d=i.length/3,u=this.base(l,h),f=c%4/4,p=Math.sin(f*Math.PI)*.09;for(let g=0;g<3;g++){let x=Math.sin(g*1.57)*p*1.6;i.push(l+x,u-.05+g/2*(1.55-p),h),t.push(c,g/2*1.6)}if(c)for(let g=0;g<2;g++)e.push(d-3+g,d-2+g,d+g,d+g,d-2+g,d+1+g);(c%4==0||c==o.length-1)&&Zs(this,h).bar([[l,u-.6,h],[l,u+1.62,h]],.026,ve(11019802),xt.plast,{n:6})})}if(!e.length)return;let n=new me;n.setAttribute("position",new ie(i,3)),n.setAttribute("uv",new ie(t,2)),n.setIndex(e),n.computeVertexNormals();let s=!this.q.L?.ssr,r=new he(n,dn(new on({color:12729122,roughness:.8,side:We,defines:{USE_UV:""},alphaToCoverage:s,alphaTest:.02}),a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>","{vec2 k=vec2(vUv.x+vUv.y,vUv.x-vUv.y)*8.,w=fwidth(k)*1.1,q=abs(fract(k)-.5);vec2 l=1.-smoothstep(vec2(.07),vec2(.07)+w,q);float a=max(l.x,l.y);a=mix(a,.30,clamp(max(w.x,w.y)*1.1-.25,0.,1.));float e=step(1.54,vUv.y)+step(vUv.y,.07);diffuseColor.a=max(a,e);diffuseColor.rgb*=mix(1.,.55,e);}")}));r.frustumCulled=!1,this.g.add(r)},buildVillage(){this.b.forEach((i,t)=>{let[e,n,s,r,a,o]=i;o||(o=Math.min(s,r)>25?10:6.5);let l=1e9,h=-1e9,c=Math.cos(a),d=Math.sin(a);for(let[z,H]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let k=this.base(e+z*s*c/2-H*r*d/2,n+z*s*d/2+H*r*c/2);l=Math.min(l,k),h=Math.max(h,k)}let u=Zs(this,n),f=h+.25,p=s>=r,g=p?s:r,x=p?r:s,m=Math.min(x*.3,5),y=o>7;i.top=f+o+m,u.M=new Ot().makeRotationY(-a+(p?0:Math.PI/2)).setPosition(e,f,n);let _=[ve(11770496),ve(10125928),ve(12890261),ve(9074531)][t%4],M=g/2,A=x/2,w=(z,H,k)=>Qe(z,H,k),C=y?Math.min(3.2,o*.35):.55;u.box(g+.12,C+(f-l)+1,x+.12,0,C-(C+f-l+1)/2,0,ve(y?12170408:7302505),xt.conc,{b:.03});let R=(z,H,k,X,$)=>u.quad(Qe(...z).setY(k),Qe(...H).setY(k),Qe(...H).setY(X),Qe(...z).setY(X),_,xt.wood,t*.7,k,$);R([-M,0,A],[M,0,A],C,o,0),R([M,0,-A],[-M,0,-A],C,o,0);for(let z of[-1,1]){R([z*M,0,z*A],[z*M,0,-z*A],C,o,0);let H=w(z*M,o,z*A),k=w(z*M,o,-z*A),X=w(z*M,o+m,0);u.quad(H,k,X,X,_,xt.wood,0,0,1)}for(let z of[-1,1])for(let H of[-1,1])u.box(.2,o,.2,z*M,o/2,H*A,_.map(k=>k*.7),xt.wood,{rot:1});let T=y?.9:.75,E=Math.atan2(m,A),D=Math.hypot(m,A)+T,b=g+T*1.7;for(let z of[-1,1]){let H=[z*E,0,0],k=o+m-Math.sin(E)*D/2+.06,X=z*Math.cos(E)*D/2;u.box(b,.12,D,0,k,X,ve(7035466),xt.wood,{r:H,b:.01});for(let at=0;at<=Math.round(g/1.2);at++)u.box(.1,.16,D-.1,-M+at/Math.round(g/1.2)*g,k-.12,X,ve(6048830),xt.wood,{r:H,b:0});let $=14,Z=7,lt=[];for(let at=0;at<=$;at++)for(let V=0;V<=Z;V++){let et=V/Z,ht=(at/$-.5)*(b+.1),nt=Math.min(1,(.5-Math.abs(at/$-.5))*9),dt=(.42+.1*Math.sin(ht*1.3+t)+.05*Math.sin(ht*3.1))*(.55+.45*nt)*Math.sqrt(tf((1.02-et)*5)),_t=et*(D+.14+.07*Math.sin(ht*2.1+t*2)),vt=o+m+.12-Math.sin(E)*_t+Math.max(dt,0)/Math.cos(E)-(et==1?.1:0);lt.push(w(ht,vt,z*Math.cos(E)*_t))}for(let at=0;at<$;at++)for(let V=0;V<Z;V++){let et=lt[at*(Z+1)+V],ht=lt[(at+1)*(Z+1)+V],nt=lt[(at+1)*(Z+1)+V+1],dt=lt[at*(Z+1)+V+1],_t=w(0,1,z*(.25+(V/Z)**3*1.2)).normalize();z>0?u.quad(et,dt,nt,ht,$s,xt.snow,0,0,0,_t):u.quad(et,ht,nt,dt,$s,xt.snow,0,0,0,_t)}for(let at of[-1,1])for(let V=0;V<Z;V++){let et=at<0?0:$,ht=lt[et*(Z+1)+V],nt=lt[et*(Z+1)+V+1];u.quad(ht,nt,nt.clone().add(w(0,-.45,0)),ht.clone().add(w(0,-.45,0)),$s,xt.snow,0,0,0,w(at,.2,0).normalize())}}let N=(z,H,k,X,$,Z)=>{let lt=u.M.clone();u.M=lt.clone().multiply(new Ot().makeRotationY(X).setPosition(z,H,k)),u.quad(w(-$/2,-Z/2,.02),w($/2,-Z/2,.02),w($/2,Z/2,.02),w(-$/2,Z/2,.02),ve(856598),xt.glass);let at=ve(14209734);for(let V of[-1,1])u.box(.09,Z+.18,.09,V*$/2,0,.05,at,xt.wood,{rot:1}),u.box($+.18,.09,.09,0,V*Z/2,.05,at,xt.wood);u.box(.045,Z,.05,0,0,.04,at,xt.wood,{b:0,rot:1}),u.box($,.045,.05,0,Z*.12,.04,at,xt.wood,{b:0}),u.box($+.34,.1,.2,0,-Z/2-.08,.1,$s,xt.snow,{b:.03}),u.M=lt},L=y?Math.max(2,Math.floor((o-.4)/2.9)):1;for(let z=0;z<L;z++){let H=1.75+z*2.9,k=Math.max(1,Math.floor(g/(y?3.1:2.8))),X=Math.max(1,Math.floor(x/3.4));for(let $=0;$<k;$++)for(let Z of[-1,1])!y&&Z>0&&$==k-1||N(($+.5-k/2)*(g/k),H,Z*(A+.01),Z>0?0:Math.PI,1.05,y?1.35:1);for(let $=0;$<X;$++)for(let Z of[-1,1])N(Z*(M+.01),H,($+.5-X/2)*(x/X),Z*Math.PI/2,.95,y?1.35:1)}let F=y?0:M-g/Math.max(1,Math.floor(g/2.8))/2;u.box(1,2.05,.08,F,1.05,A+.05,ve(7221026),xt.wood,{rot:1});for(let z of[-1,1])u.box(.12,2.2,.14,F+z*.56,1.1,A+.06,_.map(H=>H*.8),xt.wood,{rot:1});if(u.box(1.3,.14,.14,F,2.2,A+.06,_.map(z=>z*.8),xt.wood),!y){u.box(g,.12,1.9,0,.02,A+.95,ve(10521202),xt.wood,{b:.02});for(let z=0;z<=4;z++)u.box(.09,1,.09,-M+z/4*g,.55,A+1.85,ve(9074531),xt.wood,{rot:1});u.box(g*.75,.07,.12,-M+g*.375,1.03,A+1.85,ve(9074531),xt.wood)}u.box(.62,m+1.1,.62,-M*.45,o+m*.75,-A*.35,ve(7828333),xt.conc,{b:.03}),u.box(.76,.24,.76,-M*.45,o+m*1.25+.62,-A*.35,$s,xt.snow,{b:.08}),u.M=null})},buildSlabs(){this.sgp&&(this.g.remove(this.sgp),this.sgp.traverse(t=>t.geometry?.dispose())),this.sgp=new en;let i=this.builtMat();for(let t in this.slabs){let e=this.slabs[t].mesh(i);e.castShadow=e.receiveShadow=!0,this.sgp.add(e)}this.g.add(this.sgp)}};var Va=(i,t=0,e=1)=>i<t?t:i>e?e:i,Bn=(i,t,e)=>(e=Va((e-i)/(t-i)),e*e*(3-2*e)),j_=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.max(i,t)+n*n*e*.25},a0=Math.PI/180;function o0(i,t){i.s=Math.sin(i.a??=0),i.c=Math.cos(i.a);let e=a=>{let o=0;for(let l of[-.35,0,.35])o+=t(i.x+i.s*a+i.c*l*i.w,i.z+i.c*a-i.s*l*i.w)/3;return o},n=i.th*a0,s=Math.atan(Va((e(-30)-e(-9))/21,.02,.45));i.a0=s,i.L=i.R*(Math.sin(n)+Math.sin(s)),i.y0=e(-i.L),i.yl=i.y0+i.R*(Math.cos(s)-Math.cos(n)),i.dk=i.dk??(i.step?.03:.06),i.lp=i.step?0:.22,i.kn=Math.max(2.5,i.T*.26),i.tl=Math.tan(i.ld*a0),i.h=Math.max(i.yl-e(0),.3);let r=i.T+4;for(;r<i.T+i.Ld*1.7&&l0(i,r)>e(r)-.4;)r+=1.5;i.end=r+6,i.ok=1}function l0(i,t){if(t<=0){let s=Math.asin(Va((t+i.L)/i.R-Math.sin(i.a0),-1,1));return t<-i.L?i.y0-(t+i.L)*Math.tan(i.a0):i.y0+i.R*(Math.cos(i.a0)-Math.cos(s))}let e=i.T-i.kn*.45,n=i.yl-i.lp*Bn(0,.55,t)-i.dk*Math.min(t,e);if(t>e){let s=Math.min(t-e,i.kn);n-=i.dk*s+(i.tl-i.dk)*s*s/(2*i.kn),t>e+i.kn&&(n-=i.tl*(t-e-i.kn))}return n}var c0=(i,t,e)=>{if(!i.H)return 0;let n=i.T*.55,s=t<n?Bn(-46-i.T,n,t):1-Bn(n,i.T+i.Ld*1.15,t);return i.H*s*Math.exp(-((e/(i.w*1.5+5))**2))};function h0(i,t,e,n){if(t<-i.L||t>i.end)return n;let s=l0(i,t),r=Math.abs(e),a=e<0?1:0,o=i.w/2+(t<0?-t*.07:i.step?Math.min(t,i.T)*.05:Math.min(t,i.T)*.07+Va(t-i.T,0,26)*.14)+(t>1?(wn(t/6.5+i.x,a*9+i.z)-.5)*1.5*Bn(1,6,t):0),l=Math.max(0,r-o)*(.82+.5*wn(t/13+i.z,a*7+i.x)),h=Math.sqrt(l*l+.3)-.548,c=.3*h+2.1*(1-Math.exp(-h/3.6)),d=j_(n,s-c,t<0?.4:2.2),u=(1-Bn(o-.6,o+.4,r))*Bn(-i.L,-i.L+5,t)*(1-Bn(i.T,i.T+5,t)),f=d+(s-d)*u;return t<-i.L+5&&(f=n+(f-n)*Bn(-i.L,-i.L+5,t)),t>i.end-8&&(f=n+(f-n)*(1-Bn(i.end-8,i.end,t))),f}function u0(i,t,e){let n=1e9,s=0,r=0,a=0;for(let c=0;c<i.p.length-1;c++){let[d,u]=i.p[c],[f,p]=i.p[c+1],g=f-d,x=p-u,m=Math.hypot(g,x),y=Va(((t-d)*g+(e-u)*x)/(m*m)),_=t-d-g*y,M=e-u-x*y,A=Math.hypot(_,M);A<n&&(n=A,s=Math.sign(g*M-x*_)||1,r=a+m*y),a+=m}if(n>i.w*1.5)return 0;let o=s==i.sd,l=Bn(0,16,r)*(1-Bn(a-16,a,r)),h=o?1-n/i.w:1-n/(i.w*.85);return h<=0?0:i.h*l*(o?Math.pow(h,1.9)*(1-.12*Bn(.8,1,h))+.06*Bn(.8,1,h):Bn(0,1,h)*.94)}function f0(i){let t=i.p[0],e=i.p[i.p.length/2|0],n=i.p[i.p.length-1],s=n[0]-t[0],r=n[1]-t[1];i.sd=-Math.sign(s*(e[1]-t[1])-r*(e[0]-t[0]))||1}var Pt={uTime:{value:0},uSun:{value:new U(0,1,0)},uSunCol:{value:new Xt},uFogSun:{value:new Xt},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uSea:{value:new Mt(0,0)},uRA:{value:null},uRB:{value:null},uSA:{value:null},uSW:{value:null},uSC:{value:null},uCo:{value:null},uSH:{value:Array.from({length:9},()=>new U)},uSR:{value:new U(-1,0,0)},uSF:{value:new U(0,0,1)},uGnd:{value:new Xt},uRid:{value:new U},uWind:{value:.3}},ci=ce;ci.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;ci.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;ci.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;uniform vec2 uSea;
#endif`;ci.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float a=cameraPosition.y-uSea.x,b=a+vFogV.y,k=clamp(-min(a,b)/max(abs(a-b),.01),0.,1.);
float ff=1.-exp(-fd*fogDensity*clamp(1.-fv.y*1.2,.4,1.3)-fd*k*uSea.y);
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;ci.lights_fragment_begin=ci.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=shadow4(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowBias,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #ifdef SNOWBAKE
 directLight.color*=gBake;
 #endif
 #endif
`);ci.shadowmap_pars_fragment=ci.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float shadow4(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;vec2 q=s.xy*ms-.5,f=fract(q);q=(floor(q)+.5)/ms;vec2 e=vec2(1./ms.x,0.);
return mix(mix(step(s.z,unpackRGBAToDepth(texture2D(m,q))),step(s.z,unpackRGBAToDepth(texture2D(m,q+e.xy))),f.x),mix(step(s.z,unpackRGBAToDepth(texture2D(m,q+e.yx))),step(s.z,unpackRGBAToDepth(texture2D(m,q+e.xx))),f.x),f.y);}
#endif`);function dn(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Pt),t&&t(e)},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var Js=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,Js[t]=i/4294967296}var Fi=(i,t,e=0)=>Js[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function wn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,h=(n+1&255)<<8;return(Js[a|l]*(1-s)+Js[o|l]*s)*(1-r)+(Js[a|h]*(1-s)+Js[o|h]*s)*r}var Ze=(i,t=0,e=1)=>i<t?t:i>e?e:i,Mi=(i,t,e)=>(e=Ze((e-i)/(t-i)),e*e*(3-2*e));function d0(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let h=0;h<i;h++)for(let c=0;c<i;c++){let d=c/i*l,u=h/i*l,f=d|0,p=u|0,g=d-f,x=u-p;g=g*g*(3-2*g),x=x*x*(3-2*x);let m=(y,_)=>Fi(y%l,_%l,n+o*7);s[h*i+c]+=r*((m(f,p)*(1-g)+m(f+1,p)*g)*(1-x)+(m(f,p+1)*(1-g)+m(f+1,p+1)*g)*x)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function Ha(i,t,e){let n=new Fr(i,t,t,Fn);return n.wrapS=n.wrapT=Li,n.magFilter=Nn,n.minFilter=ts,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=an),n.needsUpdate=!0,n}var p0=Jp;function m0(i){i&&(ci.shadowmap_pars_fragment=ci.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),ci.lights_fragment_begin=ci.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var g0=null;function x0(){let t=d0(256,4,6,1),e=d0(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);g0=[t.map(r=>Ze((r-.5)*1.9+.5)),e.map(r=>Ze((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Ze((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Ze((e[r]-.5)*1.8+.5)*255,n[r*4+2]=Js[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,h=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,c=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Ze(.5+h*.5)*255,s[r*4+1]=Ze(.5+c*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}Pt.uNoise.value=Ha(n,256),Pt.uBump.value=Ha(s,256)}var Ga=class{constructor(t,e){this.scene=t,this.q=e,this.g=new en,t.add(this.g),this.mat=os({}),this.kmat=os({KICK:1}),this.kmat.side=We,this.fmat=os({FAR:1}),this.bmat=os({BLD:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,h=o+33,c=h+1;e.push(o,h,l,l,h,c)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,h=s+(r+1)%128;e.push(a,o,l,o,h,l)}this.index=new ge(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(_=>_.json()),fetch(`data/${t}.bin`).then(_=>_.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),await this.treeP,this.clear(),this.cells=new Map,this.sg=null,this.fg=null,Object.assign(this,s),Pt.uFS.value=this.FS,this.id=t;for(let _ of this.routes){let M=[];this.each(_.p,8,(A,w)=>{let C=M[M.length-1];(!C||Math.hypot(A-C[0],w-C[1])>3)&&M.push([A,w])}),M.push(_.p[_.p.length-1]),_.p=M}let o=this.N,l=o*o,h=this.FN**2,c=(_,M,A,w)=>{let C=new Float32Array(M*M),R=(w-A)/65535;for(let T=0;T<M;T++){let E=0;for(let D=0;D<M;D++){let b=T*M+D;E=E+(a[_+b]|a[_+M*M+b]<<8)&65535,C[b]=A+E*R}}return C};this.H=c(0,o,this.lo,this.hi),this.F=c(2*l,this.FN,this.flo,this.fhi);let d=2*l+2*h;await this.loadFar(t),this.mp=a.slice(d,d+l),this.mf=a.slice(d+l,d+2*l),this.mg=a.slice(d+2*l,d+3*l),this.noise=g0,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let _ of this.routes)this.each(_.p,3,(M,A)=>this.mark(M,A,7));for(let _ of this.b)this.mark(_[0],_[1],Math.max(_[2],_[3])*.6+3);for(let _ of this.lifts)this.each(_.p,4,(M,A)=>this.mark(M,A,7));this.setupPark(e);let u=this.HS=this.H.slice();{let _=this.S/(o-1);for(let M=0;M<o;M++)for(let A=0;A<o;A++){let w=this.sculpt(A*_-this.hd,M*_-this.hd);w&&(u[M*o+A]+=w)}}let f=new Uint8Array(l*4),p=new Uint8Array(l*4),g=2*this.S/o;for(let _=0;_<o;_++)for(let M=0;M<o;M++){let A=_*o+M,w=M?A-1:A,C=M<o-1?A+1:A,R=_?A-o:A,T=_<o-1?A+o:A,E=(u[w]-u[C])/g,D=(u[R]-u[T])/g,b=1/Math.hypot(E,1,D);p[A*4]=(E*b*.5+.5)*255,p[A*4+1]=(b*.5+.5)*255,p[A*4+2]=(D*b*.5+.5)*255,p[A*4+3]=255,f[A*4]=this.mp[A],f[A*4+1]=this.clr[A]?this.mf[A]*.25:this.mf[A],f[A*4+2]=this.mg[A],f[A*4+3]=255}this.M=f,this.Qd=p;let x=Ha(f,o),m=Ha(p,o);x.wrapS=x.wrapT=m.wrapS=m.wrapT=Ri,Pt.uMask.value?.dispose(),Pt.uNrm.value?.dispose(),Pt.uMask.value=x,Pt.uNrm.value=m,Pt.uS.value=this.S;let y=[];for(let _=0;_<l;_+=37)this.mf[_]>128&&y.push(u[_]);y.sort((_,M)=>_-M),Pt.uTreeY.value=y.length>50?y[y.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let _ of this.placed||[])this.addObj(_);Kp(this),this.buildFeatures(),this.buildFar(),this.buildExtras(),n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],h=Math.hypot(o-r,l-a),c=Math.ceil(h/e);for(let d=0;d<c;d++)n(r+(o-r)*d/c,a+(l-a)*d/c)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),h=Math.floor((e+n+this.hd)/r);for(let c=Math.max(0,l);c<=Math.min(s-1,h);c++)for(let d=Math.max(0,a);d<=Math.min(s-1,o);d++)this.clr[c*s+d]=1}samp(t,e,n){let s=this.N,r=Ze((e/this.S+.5)*s-.5,0,s-1.001),a=Ze((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,h=r-o,c=a-l,d=l*s+o;return((t[d]*(1-h)+t[d+1]*h)*(1-c)+(t[d+s]*(1-h)+t[d+s+1]*h)*c)/255}piste(t,e){return Mi(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Ze(n,1,e-2.001),s=Ze(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,h=1-o,c=1-l,d=h*h*h/6,u=(3*o*o*o-6*o*o+4)/6,f=o*o*o/6,p=1-d-u-f,g=c*c*c/6,x=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,y=1-g-x-m,_=(a-1)*e+r-1,M=A=>t[A]*d+t[A+1]*u+t[A+2]*p+t[Math.min(A+3,t.length-1)]*f;return M(_)*g+M(_+e)*x+M(_+2*e)*y+M(Math.min(_+3*e,t.length-4))*m}raw(t,e){let n=this.piste(t,e),s=n*(wn(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((wn(t/23,e/23)-.5)*1.5+(wn(t/7,e/7)-.5)*.42+(wn(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}base(t,e){let n=this.raw(t,e);return this.sg?n+this.sculpt(t,e,n):n}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.95?0:t.h*Math.pow(a/t.L,1.7)*(1-Mi(t.w/2-.15,t.w/2+.95,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){if(!s.h)continue;let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e,n){let s=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!s)return 0;let r=0,a=0;for(let o of s){if(o.k=="jump"){o.H&&(r+=c0(o,(t-o.x)*o.s+(e-o.z)*o.c,(t-o.x)*o.c-(e-o.z)*o.s)),a=1;continue}if(o.k=="bank"){r+=u0(o,t,e);continue}let l=e-o.z,h=Math.abs(t-o.x);if(o.k=="pipe"){if(e<o.z0-24||e>o.z1+24||h>32)continue;let c=Mi(o.z0-24,o.z0,e)*(1-Mi(o.z1,o.z1+24,e)),d=h<3.5?0:h<10?6.62-Math.sqrt(Math.max(0,43.8-(h-3.5)**2)):h<14.5?5.75:5.75*(1-Mi(14.5,32,h));r+=d*c}else if(o.k=="dome"){let c=(l*l+h*h)/(o.r*o.r);c<1&&(r+=o.h*(1-c)*(1-c))}else if(o.k=="cone"){let c=Math.sqrt(l*l+h*h)/o.r;c<1&&(r+=o.h*Math.pow(1-c,1.55))}else if(o.k=="roller"){if(o.a){let d=Math.cos(o.a),u=Math.sin(o.a),f=t-o.x,p=e-o.z;l=f*u+p*d,h=Math.abs(f*d-p*u)}if(l<0||l>o.len)continue;let c=Math.sin(l/o.len*Math.PI);r+=o.h*c*c*(1-Mi(o.w/2,o.w/2+3+o.h,h))}else if(o.k=="cliff"){if(l<-o.run||l>1.3)continue;r+=o.h*(l<0?Mi(-o.run,-2,l):1-l/1.3)*(1-Mi(o.w/2-3,o.w/2+3,h+wn(e*.2,t*.2)*2))}else if(o.k=="stairs"){if(l<-o.run||l>o.len)continue;r+=o.h*(l<0?(l+o.run)/o.run:1-l/o.len)*(1-Mi(o.w/2,o.w/2+1.2,h))}}if(a&&!this.noJ){n??=this.raw(t,e);let o=n+r,l=o;for(let h of s)h.ok&&(l=h0(h,(t-h.x)*h.s+(e-h.z)*h.c,(t-h.x)*h.c-(e-h.z)*h.s,l));r+=l-o}return r}duck(t,e){let n=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(n){for(let s of n)if(s.ok&&!s.step){let r=(t-s.x)*s.s+(e-s.z)*s.c;if(r<1.9&&r>1.2-Math.min(s.L,12)&&Math.abs((t-s.x)*s.c-(e-s.z)*s.s)<s.w/2+1.3)return .32}}return 0}setupPark(t){this.park=t;let e=new Map;this.sg=e;let n=(r,a,o,l,h)=>{for(let c=a+1024>>5;c<=l+1024>>5;c++)for(let d=o+1024>>5;d<=h+1024>>5;d++){let u=c*4096+d;e.has(u)||e.set(u,[]),e.get(u).push(r)}};for(let r of t.sc){if(r.k=="bank"){f0(r);let h=r.p.map(u=>u[0]),c=r.p.map(u=>u[1]),d=r.w*1.5;n(r,Math.min(...h)-d,Math.min(...c)-d,Math.max(...h)+d,Math.max(...c)+d),this.each(r.p,4,(u,f)=>this.mark(u,f,r.w));continue}if(r.k=="jump"){let h=r.a??=0,c=r.s=Math.sin(h),d=r.c=Math.cos(h),u=-46-r.T,f=r.T+r.Ld*1.75+7,p=Math.max(r.w/2+19,r.H?(r.w*1.5+5)*2.1:0),g=[],x=[];for(let m of[u,f])for(let y of[-p,p])g.push(r.x+c*m+d*y),x.push(r.z+d*m-c*y);n(r,Math.min(...g),Math.min(...x),Math.max(...g),Math.max(...x)),this.each([[r.x-c*45,r.z-d*45],[r.x+c*(r.T+r.Ld+22),r.z+d*(r.T+r.Ld+22)]],4,(m,y)=>this.mark(m,y,r.w*.5+5));continue}r.z??=(r.z0+r.z1)/2;let a=r.k=="pipe"?33:r.r||r.w/2+(r.h||0)*3.5+4+(r.a?r.len:0),o=r.k=="pipe"?r.z0-25:r.z-(r.run||r.r||(r.a?r.w:0))-1,l=r.k=="pipe"?r.z1+25:r.z+(r.len||r.r||2)+(r.a?r.w:0)+1;n(r,r.x-a,o,r.x+a,l),this.each([[r.x,o-20],[r.x,l+25]],5,(h,c)=>this.mark(h,c,(r.w||r.r||30)*.6+4))}let s=t.sc.filter(r=>r.k=="jump").sort((r,a)=>r.z-a.z);for(let r of s)o0(r,(a,o)=>this.base(a,o));for(let r of t.sc)r.k!="bank"&&(r.sl=Math.max(.05,-this.grad(r.x,r.z,20)[1]));this.pipes=t.sc.filter(r=>r.k=="pipe");for(let r of t.lifts)this.lifts.push({n:null,c:r[0],p:r[1]});for(let r of t.b||[])this.b.push([...r]),this.mark(r[0],r[1],Math.max(r[2],r[3])*.6+3);for(let r of this.lifts)this.each(r.p,4,(a,o)=>this.mark(a,o,7));this.spots=t.spots.map(r=>({n:r[0],x:r[1],z:r[2],sp:r[3],yaw:0}));for(let r of this.spots)this.each([[r.x,r.z],[r.x,r.z+60]],5,(a,o)=>this.mark(a,o,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(y,_)=>[t.x+n*y+s*_,t.z+s*y-n*_],a=(y,_=0)=>this.base(...r(y,_));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,h=a(0)+o,c=a(l)+o,d=c-h,u=[],f=y=>u.push(y);if(t.fit)for(let y of t.fit)f([y/l,a(y)+o]);else if(t.t=="kink")for(let[y,_]of[[0,0],[.35,.47],[.65,.53],[1,1]])f([y,h+d*_]);else if(t.t=="flatdown")for(let[y,_]of[[0,0],[.45,.06],[1,1]])f([y,h+d*_]);else if(t.t=="up")for(let[y,_]of[[0,0],[.38,1],[.62,1],[1,0]])f([y,h+d*y+_]);else if(t.t=="rainbow")for(let y=0;y<=20;y++)f([y/20,h+d*y/20+Math.sin(y/20*Math.PI)*(t.A||1.6)]);else{let y=t.t=="s"?20:6;for(let _=0;_<=y;_++)f([_/y,h+d*_/y])}let p=u.map(([y,_])=>{let M=t.t=="s"?Math.sin(y*6.283)*.5:0,A=r(y*l,M);return[A[0],Math.max(_,this.base(...A)+o*.6),A[1]]}),g=[0];for(let y=1;y<p.length;y++)g.push(g[y-1]+Math.hypot(...[0,1,2].map(_=>p[y][_]-p[y-1][_])));let x={type:t.t,pts:p,cum:g,len:g[g.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(x),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let m=r(l/2,0);return this.mark(m[0],m[1],l*.5+5),x}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x-e.s*e.L,z:e.z-e.c*e.L,s:e.s,c:e.c,L:e.L,w:e.w,h:0,big:e.v>15,j:e});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new U(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new U((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(c=>c.geometry?.dispose()));let t=this.fg=new en;this.g.add(t);let e=[],n=[],s=[],r=[];for(let c of this.features){let d=e.length/3,u=c.j;if(u?.step)continue;let f=u?-Math.min(u.L,13):0,p=u?3:c.L*.9999,g=u||c,x=u?u.w/2+2.6:c.w/2+.95,m=[],y=Math.ceil(x*2/.34);for(let w=f;w<(u?-.6:p);w+=.34)m.push(w);u?m.push(-.6,-.3,-.12,-.02,.05,.16,.3,.45,.62,.9,1.3,1.8,2.4,p):m.push(p);let _=(w,C)=>{let R=g.x+c.s*w+c.c*C,T=g.z+c.c*w-c.s*C;return[R,this.base(R,T)+(u?0:this.kick(c,R,T)),T]},M=m.length-1;for(let w=0;w<=M;w++)for(let C=0;C<=y;C++){let R=m[w],T=(C/y-.5)*x*2,E=_(R,T),D=u?.09:.2,b=_(u?R-D:Math.max(0,R-D),T),N=u?_(R+D,T):E,L=_(R,T+.1),F=_(R,T-.1),z=new U(N[0]-b[0],N[1]-b[1],N[2]-b[2]);!u&&R<.2&&z.set(c.s,0,c.c);let H=new U(L[0]-F[0],L[1]-F[1],L[2]-F[2]),k=z.cross(H).normalize();k.y<0&&k.negate(),E[1]+=.02,(C==0||C==y||w==0||u&&w==M)&&(E[1]-=.16),e.push(...E),n.push(k.x,k.y,k.z),s.push(u&&u.v>12&&R>-.4&&R<0&&Math.abs(T)<u.w/2-.1?.6:0)}for(let w=0;w<M;w++)for(let C=0;C<y;C++){let R=d+w*(y+1)+C,T=R+1,E=R+y+1,D=E+1;r.push(R,E,T,T,E,D)}if(u)continue;let A=e.length/3;for(let w=0;w<=y;w++){let C=(w/y-.5)*x*2,R=_(c.L*.9999,C),T=[R[0]+c.s*.25,this.base(R[0]+c.s*.25,R[2]+c.c*.25)-.4,R[2]+c.c*.25];e.push(...R,...T),n.push(c.s,.35,c.c,c.s,.35,c.c),s.push(0,0)}for(let w=0;w<y;w++){let C=A+w*2;r.push(C,C+1,C+2,C+2,C+1,C+3)}}let a=new me;a.setAttribute("position",new ie(e,3)),a.setAttribute("normal",new ie(n,3)),a.setAttribute("dye",new ie(s,1)),a.setIndex(r);let o=new he(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.slabs;this.slabs={};for(let c of this.rails)this.railMesh(c);if(this.park.stairRails)for(let c of this.park.sc)c.k=="stairs"&&this.stairMesh(c);let h=this.builtMat();for(let c in this.slabs){let d=this.slabs[c].mesh(h);d.castShadow=d.receiveShadow=!0,t.add(d)}this.slabs=l}buildExtras(){if(this.gy=this.id=="ridge"?t=>34*Math.sin(t/95)+11*Math.sin(t/41+1):null,this.slabs={},this.buildVillage(),this.buildLifts(),this.buildMasts(),this.buildNets(),this.placeRocks(),this.buildRocks(),this.buildSlabs(),this.lake){let[t,e,n,,s]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],r=new he(new kr(n*1.5,64).rotateX(-Math.PI/2),os({LAKE:1}));r.receiveShadow=!0,r.position.set(t,s,e),this.g.add(r)}}wild(t,e){let n=Math.hypot(Math.max(Math.abs(t)-this.hw,0),Math.max(Math.abs(e)-this.L,0)*(e>0?.55:1));return this.lake&&(n=Math.min(n,Math.max(Math.hypot(t-this.lake[0],e-this.lake[1])-this.lake[2],0)*1.3)),n}async loadFar(t){let e=await fetch(`data/${t}.far`);if(!e.ok)return;let n=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=JSON.parse(new TextDecoder().decode(n.subarray(0,256))),r=(h,c,d,u)=>{let f=new Float32Array(c*c),p=new Int32Array(c*c);for(let g=0,x=0;g<c;g++)for(let m=0;m<c;m++,x++){let y=(n[h+x]|n[h+c*c+x]<<8)<<16>>16;p[x]=y+(m?p[x-1]:0)+(g?p[x-c]:0)-(m&&g?p[x-c-1]:0),f[x]=d+p[x]*u}return f};this.sea=this.H[(this.N-40)*this.N+(this.N>>1)]+10,this.F=r(256,s.n,s.lo,s.st),this.FN=s.n;let a=r(256+2*s.n*s.n,s.m,s.mlo,s.mst),o=this.N,l=this.H;for(let h=0,c=0;h<o;h++)for(let d=0;d<o;d++,c++){let u=(d/(o-1)-.5)*this.S,f=(h/(o-1)-.5)*this.S,p=Mi(110,150,this.wild(u,f));p&&(l[c]+=(this.spl(a,s.m,(u/this.S+.5)*s.m-.5,(f/this.S+.5)*s.m-.5)-l[c])*p)}}farH(t,e){let n=this.FS,s=this.FN;return this.spl(this.F,s,(t/n+.5)*s-.5,(e/n+.5)*s-.5)}buildFar(){let t=Math.round(this.q.farn*.42)*2,e=Math.round(this.q.farn*.38),n=this.hd,s=this.FS/2-30;for(let h=0;h<4;h++)for(let c=0;c<2;c++){let d=t/2+1,u=new Float32Array(d*(e+1)*3),f=[];for(let g=0;g<=e;g++)for(let x=0;x<d;x++){let m=g?n*Math.pow(s/n,(g-1)/(e-1)):n-14,y=(c*(d-1)+x)/t*2-1,_=m*y,M=h==0?_:h==1?m:h==2?-_:-m,A=h==0?-m:h==1?_:h==2?m:-_,w=(g*d+x)*3;if(u[w]=M,u[w+1]=g<2?this.base(Ze(M,-n,n),Ze(A,-n,n))-(g?.4:22):this.farH(M,A),u[w+2]=A,g<e&&x<d-1){let C=g*d+x;f.push(C,C+1,C+d,C+1,C+d+1,C+d)}}let p=new me;p.setAttribute("position",new ge(u,3)),p.setIndex(f),p.computeVertexNormals(),p.computeBoundingSphere(),this.g.add(new he(p,this.fmat))}let r=this.FN,a=this.F,o=this.FD=new Uint8Array(r*r*4),l=2*this.FS/r;for(let h=0;h<r;h++)for(let c=0;c<r;c++){let d=h*r+c,u=(m,y)=>a[Ze(h+y,0,r-1)*r+Ze(c+m,0,r-1)],f=(u(-1,0)-u(1,0))/l,p=(u(0,-1)-u(0,1))/l,g=1/Math.hypot(f,1,p),x=(u(-3,0)+u(3,0)+u(0,-3)+u(0,3))/4-a[d];o[d*4]=(f*g*.5+.5)*255,o[d*4+1]=255,o[d*4+2]=(p*g*.5+.5)*255,o[d*4+3]=Ze(.5+x*.028)*255}Pt.uNrmF.value?.dispose(),Pt.uNrmF.value=Ha(o,r),Pt.uNrmF.value.wrapS=Pt.uNrmF.value.wrapT=Ri}farSun(t){let e=this.FN,n=this.F,s=Math.hypot(t.x,t.z)||.001,r=t.y/s*(this.FS/e),a=t.x/s,o=t.z/s,l=512,h=e/l,c=new Float32Array(l*l);for(let d=0;d<l;d++)for(let u=0;u<l;u++){let f=u*h+.5,p=d*h+.5,g=n[(p|0)*e+(f|0)]+6,x=1;for(let m=2;m<260;m*=1.16){let y=f+a*m,_=p+o*m;if(y<0||_<0||y>=e||_>=e)break;let M=g+m*r-n[(_|0)*e+(y|0)];if(M<0&&(x=Math.min(x,Ze(1+M/(m*.5+8))),!x))break}c[d*l+u]=x}for(let d=0;d<e;d++)for(let u=0;u<e;u++){let f=Ze(u/h-.25,0,l-1.01),p=Ze(d/h-.25,0,l-1.01),g=f|0,x=p|0,m=f-g,y=p-x,_=x*l+g;this.FD[(d*e+u)*4+1]=255*((c[_]*(1-m)+c[_+1]*m)*(1-y)+(c[_+l]*(1-m)+c[_+l+1]*m)*y)}Pt.uNrmF.value.needsUpdate=!0}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let u=0;u<a;u++)for(let f=0;f<a;f++)o[u*a+f]=this.base(t.x+(f-1)*n,t.z+(u-1)*n);let l=o[a+1];for(let u=0;u<33;u++)for(let f=0;f<33;f++){let p=(u*33+f)*3,g=(u+1)*a+f+1;s[p]=f*n,s[p+1]=o[g]-l-(n<5?this.duck(t.x+f*n,t.z+u*n):0),s[p+2]=u*n;let x=o[g-1]-o[g+1],m=o[g-a]-o[g+a],y=1/Math.hypot(x,2*n,m);r[p]=x*y,r[p+1]=2*n*y,r[p+2]=m*y}let h=t.size*.05+1;this.ring.forEach((u,f)=>{let p=(1089+f)*3;for(let g=0;g<3;g++)s[p+g]=s[u*3+g],r[p+g]=r[u*3+g];s[p+1]-=h});let c=new me;c.setAttribute("position",new ge(s,3)),c.setAttribute("normal",new ge(r,3)),c.setIndex(this.index),c.computeBoundingSphere();let d=new he(c,this.mat);d.position.set(t.x,l,t.z),d.receiveShadow=!0,d.castShadow=t.size<=64,d.updateMatrixWorld(),d.matrixAutoUpdate=!1,d.visible=!1,t.mesh=d,this.g.add(d)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let h=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],c=!0;for(let d of h)d.mesh||(c=!1,s.push([o,d]));if(c||e>1e3){for(let d of h)r(d);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,h=r/o,c=a/o,d=this.S/e,u=new Float32Array(512*512);for(let f=0;f<512;f++)for(let p=0;p<512;p++){let g=p*2+.5,x=f*2+.5,m=n[(x|0)*e+(g|0)]+1.5,y=1,_=3;for(;_<420;){let M=g+h*_,A=x+c*_;if(M<0||A<0||M>=e||A>=e)break;let w=m+_*d*l-n[(A|0)*e+(M|0)];if(w<0&&(y=Math.min(y,Ze(1+w/(_*d*.035+2))),y<=0))break;_*=1.13}u[f*512+p]=y}this.sh=u,this.farSun(t),this.traceGI();for(let f=0;f<e;f++)for(let p=0;p<e;p++){let g=Ze(p/2-.25,0,510.9),x=Ze(f/2-.25,0,510.9),m=g|0,y=x|0,_=g-m,M=x-y,A=y*512+m;s[(f*e+p)*4+3]=255*((u[A]*(1-_)+u[A+1]*_)*(1-M)+(u[A+512]*(1-_)+u[A+513]*_)*M)}Pt.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),h=new Float32Array(t*t),c=[];for(let u=0;u<8;u++)c.push([Math.cos(u*.7854+.2),Math.sin(u*.7854+.2)]);for(let u=0;u<t;u++)for(let f=0;f<t;f++){let p=(f+.5)*a,g=(u+.5)*a,x=n[(g|0)*e+(p|0)]+1,m=0,y=0;for(let[_,M]of c){let A=0,w=0,C=0;for(let T=2.5;T<170;T*=1.55){let E=p+_*T,D=g+M*T;if(E<0||D<0||E>=e||D>=e)break;let b=(n[(D|0)*e+(E|0)]-x)/(T*o);b>A&&(A=b,w=E,C=D)}let R=A*A/(1+A*A);m+=1-R,R>0&&(y+=R*s[(C>>1)*512+(w>>1)])}l[u*t+f]=m/8,h[u*t+f]=y/8}let d=(u,f,p)=>{let g=Ze(f/a-.5,0,t-1.001),x=Ze(p/a-.5,0,t-1.001),m=g|0,y=x|0,_=g-m,M=x-y,A=y*t+m;return(u[A]*(1-_)+u[A+1]*_)*(1-M)+(u[A+t]*(1-_)+u[A+t+1]*_)*M};for(let u=0;u<e;u++)for(let f=0;f<e;f++){let p=(u*e+f)*4;r[p+1]=Math.min(255,d(h,f,u)*255*1.6),r[p+3]=d(l,f,u)*255}Pt.uNrm.value.needsUpdate=!0}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),h=r*o+a*l,c=-r*l+a*o;if(Math.abs(h)<s[2]/2+.3&&Math.abs(c)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let n of this.lifts){let s=n.c||"",r=s=="cable_car",a=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(s);if(/magic|rope|zip|goods/.test(s))continue;let o=[];if(this.each(n.p,8,(p,g)=>o.push([p,g])),o.length<8)continue;let l=r?60:a?8:12,h=r?22:a?6:11,c=[];for(let p=0;p<o.length;p+=l)c.push(p);c[c.length-1]!=o.length-1&&c.push(o.length-1);let d=c.map(p=>this.base(...o[p])+h),u=[];for(let p=0;p<c.length-1;p++){let g=c[p],x=c[p+1],m=0;for(let y=g;y<=x;y++){let _=(y-g)/(x-g);m=Math.max(m,this.base(...o[y])+5-(d[p]*(1-_)+d[p+1]*_-_*(1-_)*(x-g)*.35))}d[p]+=m*.5,d[p+1]+=m*.6}for(let p=0;p<c.length-1;p++){let g=c[p],x=c[p+1];for(let m=g;m<x;m++){let y=(m-g)/(x-g);u.push(new U(o[m][0],d[p]*(1-y)+d[p+1]*y-y*(1-y)*(x-g)*.35,o[m][1]))}}if(!r){let p=u.length,g=a?3.7:3;for(let x=0;x<6;x++){let m=Mi(0,6,x);for(let y of[x,p-1-x]){let _=u[y],M=this.base(_.x,_.z)+g;_.y=M+(_.y-M)*m}}d[0]=this.base(...o[0])+g+.3,d[d.length-1]=this.base(...o[o.length-1])+g+.3}c.forEach((p,g)=>{let x=Math.min(p,o.length-2),m=Math.atan2(o[x+1][0]-o[x][0],o[x+1][1]-o[x][1]),y=this.base(...o[p]);t.push([o[p][0],y,o[p][1],d[g]-y,m,a])});let f=r?4:2.2;for(let p of[-1,1])for(let g=0;g<u.length-1;g++){let x=u[g],m=u[g+1],y=m.x-x.x,_=m.z-x.z,M=Math.hypot(y,_)||1;e.push(x.x+_/M*f*p,x.y,x.z-y/M*f*p,m.x+_/M*f*p,m.y,m.z-y/M*f*p)}a?this.tl.push({path:u,wd:f,len:u.length,n:Math.floor(u.length/2.2)}):this.lf.push({path:u,wd:f,gap:r?1e4:/chair/.test(s)?3:8,cabin:!/chair/.test(s),len:u.length})}t.length&&(this.towers=t,this.buildLiftMeshes(t,e))}liftPos(t,e,n,s){let r=Pt.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],h=t.path[o+1],c=h.x-l.x,d=h.z-l.z,u=Math.hypot(c,d)||1,f=new U().lerpVectors(l,h,a-o);return f.x+=d/u*t.wd*n,f.z-=c/u*t.wd*n,{p:f,yaw:Math.atan2(c*n,d*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let h=this.liftPos(a,l,o,r),c=h.p.y-(r?3.6:2.55)-t.y;if(h.left<8||c>2.2||c<-2)continue;let d=Math.hypot(h.p.x-t.x,h.p.z-t.z);d<n&&(n=d,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let h=0,c=new Ot,d=new pe,u=new U(0,1,0),f=new U(1,1,1),p=Pt.uTime.value*.42;for(let g of this.tl)for(let x=0;x<g.n;x++)for(let m of[-1,1]){let y=((x/g.n*(g.len-2)+p*m)%(g.len-2)+g.len-2)%(g.len-2),_=y|0,M=g.path[_],A=g.path[_+1],w=A.x-M.x,C=A.z-M.z,R=Math.hypot(w,C)||1,T=new U().lerpVectors(M,A,y-_);T.x+=C/R*g.wd*m,T.z-=w/R*g.wd*m,d.setFromAxisAngle(u,Math.atan2(w*m,C*m)),c.compose(T,d,f),this.tb.setMatrixAt(h++,c)}this.tb.instanceMatrix.needsUpdate=!0}let n=new Ot,s=new pe,r=new U(0,1,0),a=new U(1,1,1),o=new U,l=Pt.uTime.value*.5;for(let h of this.lf)for(let c=0;c<h.n;c++)for(let d of[-1,1]){let u=((c/h.n*(h.len-2)+l*d)%(h.len-2)+h.len-2)%(h.len-2),f=u|0,p=h.path[f],g=h.path[f+1],x=g.x-p.x,m=g.z-p.z,y=Math.hypot(x,m)||1;o.lerpVectors(p,g,u-f),o.x+=m/y*h.wd*d,o.z-=x/y*h.wd*d,s.setFromAxisAngle(r,Math.atan2(x*d,m*d)),n.compose(o,s,a),h.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};Object.assign(Ga.prototype,s0,r0);var v0="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",y0=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=textureLod(tD,q,0.).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,Xl=class extends ti{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new hn(4,4,{depthBuffer:!1});let n=()=>({tD:{value:null},P:{value:new Ot},uR:{value:new Mt}});this.a=new qe({glslVersion:Aa,depthTest:!1,depthWrite:!1,defines:{AO:e.ao},uniforms:{...n(),sV:{value:new U}},vertexShader:v0,fragmentShader:y0+`
layout(location=0) out vec4 o0;uniform vec3 sV;
void main(){float z=vz(u);vec3 p=vp(u,z);float dist=length(p),j=ign(gl_FragCoord.xy),ao=1.,cs=1.;
 if(dist<140.){vec3 n=nr(u,p);float occ=0.;for(int i=0;i<AO;i++){float f=(float(i)+fract(j*7.3+.5))/float(AO),an=float(i)*2.39996+j*6.2832,r=mix(.08,1.7,f*f)*max(1.,dist*.03);vec2 q=u+vec2(cos(an),sin(an))*min(r*P[1][1]*.5/-z,.2)*vec2(uR.y/uR.x,1.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=vp(q)-p;float d2=dot(v,v);occ+=max(dot(v,n)/sqrt(d2+1e-5)-.12,0.)/(1.+d2/(r*r)*1.6);}
  ao=mix(1.,clamp(1.-occ/float(AO)*2.1,0.,1.),1.-smoothstep(70.,140.,dist));
  if(dist<26.){float st=.022*max(1.,dist*.09),t=st*(.4+j);for(int i=0;i<8;i++){vec3 q=p+n*(.015+dist*.004)+sV*t;vec2 s=pj(q);if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)break;float dz=vz(s)-q.z;if(dz>.015+dist*.004&&dz<.05+t*.14){cs=0.;break;}t+=st*(1.+float(i)*.35);}cs=mix(cs,1.,smoothstep(8.,24.,dist));}}
 o0=vec4(ao,cs,0.,1.);}`}),this.b=new qe({glslVersion:Aa,depthTest:!1,depthWrite:!1,uniforms:{...n(),tC:{value:null},t0:{value:null},hR:{value:new Mt},uK:{value:1}},vertexShader:v0,fragmentShader:y0+`
layout(location=0) out vec4 o;uniform sampler2D tC,t0;uniform vec2 hR;uniform float uK;
void main(){vec3 c=texture(tC,u).rgb;float z=vz(u);if(z>-140.){vec2 e=1./hR;vec3 s=vec3(1e-4);for(int i=0;i<4;i++){vec2 q=u+(vec2(i&1,i>>1)*2.-1.)*e;float w=exp(-abs(vz(q)-z)/(.05-z*.025));s+=vec3(texture(t0,q).xy,1.)*w;}s/=s.z;
 float l=dot(c,vec3(.3,.6,.1));c*=mix(1.,s.y,.5*smoothstep(.12,.6,l)*uK)*mix(s.x,1.,.35*smoothstep(.4,1.2,l));}o=vec4(c,1.);}`}),this.q=new As(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let o of[r,a])o.tD.value=n.depthTexture,o.P.value.copy(s.projectionMatrix);a.tC.value=n.texture,r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.sV.value.copy(Pt.uSun.value).transformDirection(s.matrixWorldInverse),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.texture,this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var ye=(i=0,t=0,e=0)=>new U(i,t,e),$l=()=>new pe,cf=(i,t=0,e=1)=>i<t?t:i>e?e:i,sf=(i,t,e)=>(e=cf((e-i)/(t-i)),e*e*(3-2*e)),J2=ye(0,1,0),_0=ye(0,0,1),hf=null,qa={};async function I0(i="hero"){let t=new Ni,e=async(a,o)=>{let l=await t.loadAsync("tex/"+i+"_"+a+".webp");return l.colorSpace=o?an:In,l.anisotropy=8,qa[a]=l},n=async a=>{let o=await(await fetch("data/"+a+".bin")).arrayBuffer(),l=new DataView(o).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,l))),c=4+l,d={};for(let u in h.m){let f=h.m[u],p=new me,g=(y,_,M,A,w)=>p.setAttribute(y,new ge(new _(o,c+M,f.nv*A),A,w)),x=new Int16Array(o,c+f.p,f.nv*3),m=new Float32Array(x.length);for(let y=0;y<m.length;y++)m[y]=x[y]/16e3;p.setAttribute("position",new ge(m,3)),g("normal",Int16Array,f.n,3,!0),g("uv",Uint16Array,f.u,2,!0),g("aux",Uint8Array,f.a,4,!0),f.s!=null&&(g("skinIndex",Uint8Array,f.s,4,!1),g("skinWeight",Uint8Array,f.w,4,!0)),p.setIndex(new ge(new Uint16Array(o,c+f.i,f.ni),1)),d[u]=p}return{...h,G:d}},[s,r]=await Promise.all([n(i),n(i+"_lo"),e("d",1),e("n"),e("hd",1),e("hn")]);hf={hi:s,lo:r}}var tM=`
attribute vec4 aux;varying vec4 vA;uniform vec3 uSw,uHd,uJ[4];uniform float uFl,uTime;`,eM=`#include <skinning_vertex>
{vA=aux;vec3 q=transformed;float s=aux.y;q+=uSw*s*s;q.y+=dot(uSw,uSw)*s*s*.35;
float f=uTime*19.+position.y*21.+position.x*15.;q+=vec3(sin(f),0.,cos(f*.83+position.z*17.))*.0032*uFl*s;
if(aux.w>.49){vec3 d=q-uHd;float l=length(d*vec3(1.,.95,1.));q+=d/l*max(.152-l,0.);}
else if(aux.w>.01){float k=smoothstep(0.,.25,aux.w);for(int i=0;i<2;i++){vec3 a=uJ[i*2],b=uJ[i*2+1]-a;float t=clamp(dot(q-a,b)/dot(b,b),0.,1.);vec3 d=q-a-b*t;float l=length(d);q+=d/max(l,.001)*max(.143-l,0.)*k*smoothstep(0.,.18,t+.02);}}
transformed=q;}`,rf=i=>`#include <lights_fragment_end>
{float ao=vA.x;reflectedLight.indirectDiffuse*=ao*ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.55,1.,ao);reflectedLight.directSpecular*=ao;
float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.8+.02)*fr*${i}*ao*reflectedLight.indirectDiffuse/(diffuseColor.rgb+.02)*3.;}`,Yl=class{constructor(t,e){let n=this.D=e?hf.lo:hf.hi;this.sk=t,this.J={};for(let p in n.J)this.J[p]=ye(...n.J[p]);this.ix={},this.b=n.R.map((p,g)=>{let x=new Ws;return x.matrixAutoUpdate=!1,this.ix[p]=g,t.root.add(x),x}),this.p=n.R.map(()=>ye()),this.q=n.R.map(()=>$l());let s=n.R.map(p=>new Ot().makeTranslation(-this.J[p].x,-this.J[p].y,-this.J[p].z)),r=new gl(this.b,s),a=this.u={uSw:{value:ye()},uHd:{value:ye()},uJ:{value:[ye(),ye(),ye(),ye()]},uFl:{value:0},cJ:{value:new be(0,0,0,0)},cP:{value:new Xt(.2,.2,.2)},cS:{value:new Xt(1920936)}},o=p=>{Object.assign(p.uniforms,a,{uTime:Pt.uTime}),p.vertexShader=p.vertexShader.replace("#include <common>","#include <common>"+tM).replace("#include <skinning_vertex>",eM)},l=dn(new on({map:qa.d,normalMap:qa.n,roughness:.9,side:We,envMapIntensity:1.2}),p=>{o(p),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;uniform vec4 cJ;uniform vec3 cP;`).replace("#include <map_fragment>",`#include <map_fragment>
float cls=floor(vA.z*7.97+.5);{vec3 c=diffuseColor.rgb;
if(cls<.5){float m=smoothstep(.30,.62,(c.b-c.r)/(c.b+.012));c=mix(c,cJ.rgb*c.b*4.2,m*cJ.a);}
else if(cls<1.5)c=cP*c*2.7;else if(cls<2.5)c=vec3(.022,.023,.025)*c*2.;diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=cls<.5?.93:cls<1.5?.80:cls<2.5?.58:.7;`).replace("#include <lights_fragment_end>",rf(".5"))}),h=dn(new on({map:qa.hd,normalMap:qa.hn,roughness:.56,envMapIntensity:.8}),p=>{o(p),p.uniforms.uSunV={value:null},p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;`).replace("#include <lights_fragment_end>",rf(".35")+`
{float w=dot(reflectedLight.directDiffuse,vec3(.33));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*smoothstep(.0,.05,w)*(1.-smoothstep(.05,.35,w));}`)});this.dep=new zi({depthPacking:Ss}),this.dep.onBeforeCompile=o;let c=(p,g,x)=>{let m=new ml(p,g);return m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,m.customDepthMaterial=this.dep,x.add(m),m.bind(r,new Ot),m};this.body=c(n.G.body,l,t.root),this.face=c(n.G.face,h,t.head);let d=(p,g=".3",x)=>dn(new on(p),m=>{m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aux;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=aux;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;`).replace("#include <lights_fragment_end>",rf(g)),x&&x(m)}),u=this.gear=new en;t.head.add(u),this.mat={helmet:d({color:921361,roughness:.52}),pads:d({color:723724,roughness:.86}),frame:d({color:789518,roughness:.42}),strap:d({color:14671060,roughness:.85},".3",p=>{p.uniforms.cS=a.cS,p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cS;`).replace("#include <map_fragment>","diffuseColor.rgb=mix(diffuseColor.rgb,cS,smoothstep(.30,.33,vA.y)*smoothstep(.70,.67,vA.y));diffuseColor.rgb*=1.-.5*smoothstep(.06,.0,min(vA.y,1.-vA.y));")}),lens:d({color:12083754,roughness:.05,metalness:1,envMapIntensity:1.5},"0.",p=>{p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSun,uSunCol;uniform sampler2D uNoise;`).replace("#include <opaque_fragment>",`{vec3 v=normalize(vViewPosition),r=inverseTransformDirection(reflect(-v,normal),viewMatrix);float nv=clamp(dot(normal,v),0.,1.);
float az=atan(r.z,r.x),n=texture2D(uNoise,vec2(az*.42,.31)).x,n2=texture2D(uNoise,vec2(az*2.1,r.y*2.+.7)).y,rg=.02+.26*max(n-.33,0.)+.035*n2;
vec3 e=outgoingLight/max(diffuseColor.rgb,vec3(.02));float m=smoothstep(rg+.012,rg-.012,r.y)*smoothstep(-.05,.0,r.y);
e*=mix(1.,.30+.55*smoothstep(.45,.62,n2),m);e*=1.+.35*smoothstep(.0,.8,r.y);
vec3 t=mix(diffuseColor.rgb,vec3(.62,.16,.34),smoothstep(.75,.15,nv));outgoingLight=e*(t*1.05+.10);
float sd=max(dot(r,uSun),0.);outgoingLight+=uSunCol*(pow(sd,900.)*5.+pow(sd,24.)*.10*t);}
#include <opaque_fragment>`)})};for(let p in this.mat){let g=new he(n.G[p],this.mat[p]);g.castShadow=g.receiveShadow=!0,u.add(g),t.hm[p]=g}this.lim=[1,-1].map(p=>{let g=p>0?"L":"R",x=this.D.grip[g],m=b=>this.J[g+b],y=(b,N,L)=>{let F=N.clone().sub(b).normalize(),z=L.clone().sub(b),H=N.clone().sub(b).addScaledVector(z,-N.clone().sub(b).dot(z)/z.lengthSq());return H.addScaledVector(F,-H.dot(F)).normalize()},_=m("ua"),M=m("la"),A=m("ha"),w=y(_,M,A),C=M.clone().sub(_),R=A.clone().sub(M),T=m("sh").clone().sub(m("th")),E=m("ft").clone().sub(m("sh")),D=(b,N)=>new pe().setFromRotationMatrix(this.basis(new Ot,b,N)).invert();return{s:p,k:g,lu:C.length(),ll:R.length(),du:C.clone().normalize(),dl:R.clone().normalize(),iu:D(C,w),il:D(R,w),it:D(T,_0),is:D(E,_0),dt:T.clone().normalize(),dc:_.clone().sub(m("cl")).normalize(),lc:_.clone().sub(m("cl")).length(),gp:ye(...x.p).sub(A),ga:ye(...x.a),tw:0}}),this.v=ye(),this.sw=ye(),this.lp=ye(),this.lv=ye(),this.t=-1,this.t1=ye(),this.t2=ye(),this.t3=ye(),this.m=new Ot;for(let p of t.poles){let g=new en;for(;p.children.length;)g.add(p.children[0]);p.add(g),p.userData.in=g}let f=nn.prototype.updateMatrixWorld;t.root.updateMatrixWorld=p=>{this.solve(),f.call(t.root,p)}}basis(t,e,n){let s=M0.copy(e).normalize(),r=b0.copy(s).cross(n).normalize(),a=w0.copy(r).cross(s);return t.makeBasis(r,s,a)}frame(t,e,n,s){return t.setFromRotationMatrix(this.basis(this.m,e,n)).multiply(s)}solve(){let{sk:t,p:e,q:n,J:s,ix:r}=this,a=t.bones,{t1:o,t2:l,t3:h}=this,c=(A,w,C)=>{e[r[A]].copy(w),n[r[A]].copy(C)},d=a[0].quaternion,u=a[1].quaternion,f=a[2].quaternion,p=aM.set(0,.021,-.012).applyQuaternion(u).add(a[2].position);c("pel",o.set(0,s.pel.y-.9,0).applyQuaternion(d).add(a[0].position),d);let g=["pel","s0","s1","s2","nk"],x=[0,.3,.68,1];for(let A=1;A<5;A++){let w=r[g[A-1]],C=r[g[A]];e[C].copy(s[g[A]]).sub(s[g[A-1]]).applyQuaternion(n[w]).add(e[w]),A<4&&n[C].copy(d).slerp(u,x[A])}o.copy(p).sub(e[r.nk]),e[r.s0].addScaledVector(o,.15),e[r.s1].addScaledVector(o,.45),e[r.s2].addScaledVector(o,.8),e[r.nk].copy(p),n[r.nk].copy(u).slerp(f,.5),n[r.hd].copy(f),e[r.hd].copy(s.hd).sub(s.nk).applyQuaternion(n[r.nk]).add(p);let m=r.s2,y=oM.copy(u).invert();for(let A=0;A<2;A++){let w=this.lim[A],C=w.s,R=w.k,T=3+A*5,E=a[T+1].position,D=a[T+2].position,b=e[r[R+"cl"]].copy(s[R+"cl"]).sub(s.s2).applyQuaternion(u).add(e[m]),N=rM.copy(a[T].position);o.copy(D).sub(N).normalize().applyQuaternion(y);let L=sf(-.25,.95,o.y),F=cf(o.z,-.5,1),z=sf(.1,-.9,o.x*C);l.set((.021-L*.022-z*.02)*C,.004+L*.058,-.012+F*.035).applyQuaternion(u);let H=h.copy(N).add(l),k=nM.copy(H).sub(b).normalize().applyQuaternion(y);n[r[R+"cl"]].copy(u).multiply(Wa.setFromUnitVectors(w.dc,k));let X=S0.copy(D).sub(H),$=Math.max(X.length(),.05);X.multiplyScalar(1/$);let Z=T0.copy(E).sub(H);Z.addScaledVector(X,-Z.dot(X));let lt=A0.set(.75*C,-.6,-.55).applyQuaternion(u);lt.addScaledVector(X,-lt.dot(X)),Z.addScaledVector(lt,.05).normalize();let at=Math.max(1,$/((w.lu+w.ll)*.998)),V=w.lu*at,et=w.ll*at,ht=(V*V-et*et+$*$)/(2*$),nt=E0.copy(H).addScaledVector(X,ht).addScaledVector(Z,Math.sqrt(Math.max(0,V*V-ht*ht))),dt=C0.copy(nt).sub(H).normalize(),_t=R0.copy(D).sub(nt).normalize(),vt=n[r[R+"ua"]],re=n[r[R+"la"]];this.frame(vt,dt,Z,w.iu),this.frame(re,_t,Z,w.il),e[r[R+"ua"]].copy(H),e[r[R+"u0"]].copy(H),e[r[R+"la"]].copy(nt),e[r[R+"el"]].copy(nt);let Wt=n[r[R+"cl"]],te=Wa.setFromUnitVectors(af.copy(w.du).applyQuaternion(Wt),dt).multiply(Wt);n[r[R+"u0"]].copy(Wt).slerp(te.slerp(vt,.5),.5),n[r[R+"el"]].copy(vt).slerp(re,.5);let B=t.poles[A],Et=af.set(0,1,0).applyQuaternion(B.quaternion),Nt=n[r[R+"ha"]].copy(re),Bt=iM.copy(w.ga).applyQuaternion(Nt),At=of.copy(Bt).addScaledVector(_t,-Bt.dot(_t)).normalize(),ee=sM.copy(Et).addScaledVector(_t,-Et.dot(_t)),wt=ee.length(),I=0;wt>.02&&(ee.multiplyScalar(1/wt),I=Math.atan2(P0.copy(At).cross(ee).dot(_t),At.dot(ee)),I*w.tw<0&&Math.abs(I)>2.2&&(I=-Math.sign(I)*Math.PI+0),I=cf(I,-1.65,1.65)*sf(.02,.35,wt)),w.tw+=(I-w.tw)*(this.dt>0?1-Math.exp(-14*this.dt):1),Nt.premultiply(Wa.setFromAxisAngle(_t,w.tw)),n[r[R+"l2"]].copy(Nt),e[r[R+"l2"]].copy(nt).addScaledVector(_t,w.ll*at).lerp(D,.5),e[r[R+"l2"]].copy(D),Bt.copy(w.ga).applyQuaternion(Nt);let S=Bt.angleTo(Et),Y=Math.min(S,.62);if(S>.01){let O=of.copy(Bt).cross(Et).normalize();Nt.premultiply(Wa.setFromAxisAngle(O,Y))}e[r[R+"ha"]].copy(D);let K=B.userData.in;Bt.copy(w.ga).applyQuaternion(Nt);let ct=Bt.angleTo(Et),G=lf.copy(B.quaternion).invert();K.quaternion.identity(),ct>.6&&K.quaternion.setFromAxisAngle(of.copy(Et).cross(Bt).normalize().applyQuaternion(G),ct-.6),K.position.copy(w.gp).applyQuaternion(Nt).add(D).sub(B.position).applyQuaternion(G);let ft=a[T+3].position,ut=a[T+4].position,yt=t.boots[A],Yt=P0.set(0,.17,-.05).applyQuaternion(yt.quaternion).add(yt.position),pt=S0.copy(Yt).sub(ft).normalize(),Ct=T0.copy(ut).sub(ft);Ct.addScaledVector(pt,-Ct.dot(pt));let qt=A0.set(.12*C,.1,1).applyQuaternion(d);qt.addScaledVector(E0.set(0,0,.7).applyQuaternion(yt.quaternion),1),qt.addScaledVector(pt,-qt.dot(pt)),Ct.addScaledVector(qt,.06).normalize();let rt=C0.copy(ut).sub(ft).normalize(),gt=R0.copy(Yt).sub(ut).normalize(),kt=n[r[R+"th"]],zt=n[r[R+"sh"]];this.frame(kt,rt,Ct,w.it),this.frame(zt,gt,Ct,w.is),e[r[R+"th"]].copy(ft),e[r[R+"h0"]].copy(ft),e[r[R+"sh"]].copy(ut),e[r[R+"kn"]].copy(ut),e[r[R+"ft"]].copy(Yt);let xe=Wa.setFromUnitVectors(af.copy(w.dt).applyQuaternion(d),rt).multiply(d);n[r[R+"h0"]].copy(d).slerp(xe.slerp(kt,.5),.5),n[r[R+"kn"]].copy(kt).slerp(zt,.5),n[r[R+"ft"]].copy(zt).slerp(yt.quaternion,.75),this.u.uJ.value[A*2].copy(ft),this.u.uJ.value[A*2+1].copy(ut)}this.b.forEach((A,w)=>{A.matrix.makeRotationFromQuaternion(n[w]).setPosition(e[w]),A.matrixWorldNeedsUpdate=!0});let _=t.head,M=lf.copy(_.quaternion).invert();this.gear.position.copy(e[r.hd]).sub(_.position).applyQuaternion(M),this.gear.quaternion.copy(M).multiply(n[r.hd]),this.u.uHd.value.set(0,.118,.012).applyQuaternion(n[r.hd]).add(e[r.hd]),this.cloth()}cloth(){let t=Pt.uTime.value,e=t-this.t;if(this.dt=e>0&&e<.2?e:0,e===0)return;this.t=t;let{sk:n,lp:s,lv:r,sw:a,v:o}=this,l=M0.copy(n.bones[1].position).applyQuaternion(n.root.quaternion).add(n.root.position);if(e<0||e>.2||l.distanceToSquared(s)>25){s.copy(l),r.set(0,0,0),a.set(0,0,0),o.set(0,0,0);return}let h=b0.copy(l).sub(s).multiplyScalar(1/e),c=w0.copy(h).sub(r).multiplyScalar(1/e).clampLength(0,45);s.copy(l),r.copy(h);let d=Math.max(1,Math.ceil(e*120)),u=e/d;for(let f=0;f<d;f++)o.addScaledVector(c,-.55*u).addScaledVector(a,-210*u).addScaledVector(h,-.16*u*Math.min(12,h.length())*.4),o.multiplyScalar(Math.exp(-9*u)),a.addScaledVector(o,u);a.clampLength(0,.085),this.u.uSw.value.copy(a).applyQuaternion(lf.copy(n.root.quaternion).invert())}},M0=ye(),b0=ye(),w0=ye(),nM=ye(),S0=ye(),T0=ye(),A0=ye(),E0=ye(),C0=ye(),R0=ye(),af=ye(),iM=ye(),of=ye(),sM=ye(),P0=ye(),rM=ye(),aM=ye(),oM=$l(),Wa=$l(),lf=$l();var $t=(i,t,e)=>new U(i,t,e),L0=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ks=.185,Xa=.095,Ya=[["hips",$t(0,.9,0),$t(0,1.12,0),$t(0,0,1)],["chest",$t(0,1.12,0),$t(0,1.46,0),$t(0,0,1)],["head",$t(0,1.5,0),$t(0,1.72,0),$t(0,0,1)]];for(let i of[1,-1])Ya.push(["ua",$t(Ks*i,1.42,0),$t((Ks+.2)*i,1.21,0),$t(0,0,1)],["la",$t((Ks+.2)*i,1.21,0),$t((Ks+.385)*i,1.025,.02),$t(0,0,1)],["ha",$t((Ks+.385)*i,1.025,.02),$t((Ks+.47)*i,.94,.03),$t(0,0,1)],["th",$t(Xa*i,.9,0),$t((Xa+.025)*i,.5,.02),$t(0,0,1)],["sh",$t((Xa+.025)*i,.5,.02),$t((Xa+.03)*i,.1,-.01),$t(0,0,1)]);var D0=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new Ot().makeBasis(n,s,e)},lM=Ya.map(i=>D0(i[2].clone().sub(i[1]),i[3]).invert()),U0={};async function z0(){await Promise.all([I0(),...["boots"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new me,l=new Int16Array(t,s+a.p,a.nv*3),h=new Float32Array(l.length);for(let c=0;c<l.length;c++)h[c]=l[c]/16e3;o.setAttribute("position",new ge(h,3)),o.setAttribute("normal",new ge(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new ge(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new ge(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new ge(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new ge(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}U0[i]=r})])}var $a=[921361,2829875,7304056,15000284,4864816,11900008,6954786,12076076,14256698,13216063,4478266,2047283,3107448,1920936,4930150,12158330],Za={gear:["Skis","Snowboard"],top:["Panel jacket"],pants:["Snow pants"],head:["Helmet"],eye:["Goggles"],skis:["Black","White","Blue","Slate"]},Zl=[{n:"Original",top:0,tc:13,ac:8,pants:0,pc:2,head:0,hc:0,eye:0,skis:0},{n:"Night",top:0,tc:1,ac:13,pants:0,pc:0,head:0,hc:0,eye:0,skis:0},{n:"Pine",top:0,tc:11,ac:9,pants:0,pc:5,head:0,hc:3,eye:0,skis:3},{n:"Rust",top:0,tc:7,ac:12,pants:0,pc:1,head:0,hc:0,eye:0,skis:2},{n:"Chalk",top:0,tc:13,ac:3,pants:0,pc:3,head:0,hc:3,eye:0,skis:1}];function uf(i,t=1){let n=i?1.56:1.78,s=[-1,-.84,-.42,0,.42,.84,1],r=[],a=[],o=[],l=[];for(let d=0;d<=60;d++){let u=d/60,f=u*.45+(.5-.5*Math.cos(Math.PI*u))*.55,p=Math.abs(f-.5)*2,g=f>.5,x=(i?.2:g?.17:.13)/n,m=Math.min(f,1-f),y=i?.124+.026*p*p:.047+(g?.017:.014)*Math.pow(Math.min(p/.8,1),2),_=y*(m<x?Math.pow(Math.max(0,1-Math.pow((x-m)/x,2.3)),.5):1)+4e-4,M=Math.max(0,(f-.8)/.2),A=Math.max(0,(.18-f)/.18),w=.17*Math.pow(M,2.05)+.14*Math.pow(A,2.05)+.01*(1-Math.min(1,p*p*1.6));l.push({t:f,z:(f-.47)*n,w:_,y:w,h:.0145-.0085*Math.pow(p,3)})}let h=(d,u,f)=>{let p=r.length/3;for(let g of l)for(let x=0;x<d;x++)u(g,x);for(let g=0;g<60;g++)for(let x=0;x<d-1;x++){let m=p+g*d+x,y=m+1,_=m+d,M=_+1;f?o.push(m,y,_,y,M,_):o.push(m,_,y,y,_,M)}};h(7,(d,u)=>{let f=s[u];r.push(f*d.w,d.y+d.h-(Math.abs(f)>.9?.003:0),d.z),a.push(.26+f*t*.21,d.t)}),h(7,(d,u)=>{let f=s[u];r.push(f*d.w,d.y,d.z),a.push(.74+f*t*.21,d.t)},1);for(let d of[1,-1])h(3,(u,f)=>{r.push(d*u.w,u.y+[u.h-.003,.0022,0][f],u.z),a.push([.005,.014,.028][f],u.t)},d<0);let c=new me;return c.setAttribute("position",new ie(r,3)),c.setAttribute("uv",new ie(a,2)),c.setIndex(o),c.computeVertexNormals(),c}var cM=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},$r=class{constructor(t=0,e=!1){let n=U0.boots;this.root=new en,this.bones=Ya.map(()=>{let y=new Ws;return this.root.add(y),y}),this.uf={value:0};let s={value:0},r=(y,_=.5,M=0,A=".25")=>dn(new on({color:y,roughness:_,metalness:M}),w=>{cM(A,!1)(w),w.uniforms.uFlap=s}),a=(y,_=.5,M=0)=>dn(new on({color:y,roughness:_,metalness:M}));this.accent=r(16777215,.55),this.acc2=a(16777215,.35);let o=(y,_,M,A=0,w=0,C=0)=>{let R=new he(_,M);return R.position.set(A,w,C),R.castShadow=!0,R.receiveShadow=!0,y.add(R),R},l=this.head=new en;this.root.add(l);let h=r(1184534,.55),c=a(1184534,.5);this.hm={beanie:new he(new me,h)},this.flex={value:new Mt},this.fv=new Mt,this.skis=[],this.boots=[],this.skP=[],this.bdP=[];let d=document.createElement("canvas");d.width=512,d.height=2048,this.cv=d,this.skTex=new Ml(d),this.skTex.colorSpace=an,this.skTex.anisotropy=16,this.flex={value:new Mt},this.fv=new Mt;let u=dn(new on({map:this.skTex,roughness:.42}),y=>{y.uniforms.uFx=this.flex,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uFx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=max(abs(position.z)-.16,0.);transformed.y+=(position.z>0.?uFx.x:uFx.y)*a*a;}`)}),f=uf(1),p=[uf(0,1),uf(0,-1)],g=this.boot=r(2303531,.34),x=r(12830925,.28,.95),m=a(12107202,.3,.9);for(let y of[1,-1]){let _=new en;this.root.add(_);let M=_.children.length;o(_,p[y>0?0:1],u),o(_,new oi(.062,.016,.34),c,0,.026,-.01),o(_,new Da(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),o(_,new oi(.046,.03,.06),c,0,.04,.196),o(_,new oi(.05,.026,.05),m,0,.066,.15),o(_,new Da(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),o(_,new oi(.046,.05,.058),c,0,.046,-.196),o(_,new oi(.03,.018,.085),c,0,.102,-.205).rotation.x=.35;for(let w=M;w<_.children.length;w++)this.skP.push(_.children[w]);if(y>0){this.bdP.push(o(_,f,u));for(let w of[-1,1]){this.bdP.push(o(_,new oi(.2,.022,.14),c,0,.036,w*.25));let C=o(_,new Rl(.085,.012,6,14,Math.PI*1.15),c,.055,.12,w*.25);C.rotation.set(0,Math.PI/2,.2),this.bdP.push(C)}}let A=new en;this.root.add(A),o(A,n.shell,g),o(A,n.sole,h),o(A,n.buckle,x),this.boots.push(A),this.skis.push(_)}this.poles=[1,-1].map(()=>{let y=new en;return this.root.add(y),o(y,new qs(.008,.005,1.12,8).translate(0,-.5,0),m),o(y,new qs(.015,.013,.13,10),c,0,.02,0),o(y,new qs(.043,.03,.012,14),this.acc2,0,-.97,0),y}),this.pose=null,this.human=new Yl(this,e),this.human.u.uFl=this.uf,this.setFit(t),this.hv=[$t(0,0,0),$t(0,0,0)]}setFit(t){this.bd=t.gear==1;for(let f of this.skP)f.visible=!this.bd;for(let f of this.bdP)f.visible=this.bd;for(let f of this.poles)f.visible=!this.bd;let e=f=>new Xt($a[f]??$a[0]),n=this.human,s=e(t.tc);n.u.cJ.value.set(s.r,s.g,s.b,t.tc==13?0:1),n.u.cP.value.copy(e(t.pc)),n.mat.helmet.color.copy(e(t.hc)),n.mat.lens.color.copy(e(t.ac)).lerp(new Xt(16777215),.12),n.u.cS.value.copy(t.tc==13?new Xt(1920936):s),n.mat.strap.color.set(t.hc==3?1513499:14671060),this.acc2.color.set(2764082);let r=this.cv.getContext("2d"),a=2048,[o,l,h,c,d]=[["#141518","#e6e3da","#1d4fa8","#e6e3da","#141518"],["#e9e7e0","#17181b","#8d9298","#17181b","#e9e7e0"],["#1b4796","#e6e3da","#101114","#101114","#1b4796"],["#4b5058","#16171a","#d98a3a","#16171a","#4b5058"]][t.skis]||["#141518","#e6e3da","#1d4fa8","#e6e3da","#141518"],u=(f,p,g,x,m,y)=>{r.fillStyle=f,r.beginPath(),r.moveTo(p,x+y),r.lineTo(g,x-y),r.lineTo(g,m-y),r.lineTo(p,m+y),r.fill()};r.fillStyle=o,r.fillRect(0,0,256,a),r.save(),r.beginPath(),r.rect(20,0,236,a),r.clip(),u(l,0,256,150,560,70),u(h,0,256,590,612,70),u(h,0,256,1600,1622,70),u(l,0,256,1650,1790,70),r.restore(),r.fillStyle=c,r.fillRect(256,0,256,a),u(d,256,512,420,980,120),u(h,256,512,1030,1110,120),u(d,256,512,1500,1720,120),r.fillStyle="#0b0b0d",r.fillRect(0,0,8,a),r.fillStyle="#a9afb5",r.fillRect(8,0,12,a),this.skTex.needsUpdate=!0}static P(t={}){return{by:0,abs:0,c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e,n=1/60){if(t.raw)return this.pose=t,this.apply(t);let s=this.pose||(this.pose=JSON.parse(JSON.stringify(t))),r=this.pv||(this.pv={}),a=Math.max(1,Math.ceil(n*120)),o=n/a,l=(h,c,d,u,f)=>{let p=c.id,g=h[c.k],x=r[p]||0;for(let m=0;m<a;m++)x+=((d-g)*u*u-2*f*u*x)*o,g+=x*o;r[p]=x,h[c.k]=g};for(let h in t){let c=h=="L"||h=="R"?[15,.52]:h=="tw"||h=="head"?[13,.62]:h=="pl"||h=="pr"?[12,.45]:h=="lx"||h=="fw"||h=="hx"?[17,.72]:null;if(h=="abs"){s.abs=t.abs;continue}if(typeof t[h]=="number")s[h]===void 0&&(s[h]=t[h]),c?l(s,{k:h,id:h},t[h],...c):s[h]+=(t[h]-s[h])*e;else if(t[h].length)for(let d=0;d<t[h].length;d++)c?l(s[h],{k:d,id:h+d},t[h][d],...c):s[h][d]+=(t[h][d]-s[h][d])*e}this.apply(s)}bend(t,e,n){let s=this.flex.value,r=this.fv,a=Math.max(1,Math.ceil(n*240)),o=n/a;for(let l=0;l<a;l++)r.x+=((t-s.x)*1500-r.x*17)*o,r.y+=((e-s.y)*1500-r.y*17)*o,s.x+=r.x*o,s.y+=r.y*o;s.x=L0(s.x,-.25,.55),s.y=L0(s.y,-.25,.55)}kick(t,e=0){let n=this.pv;n&&(n.L1=(n.L1||0)+t,n.R1=(n.R1||0)+t,n.L2=(n.L2||0)+e,n.R2=(n.R2||0)+e,n.fw=(n.fw||0)-t*.35,n.pl1=(n.pl1||0)+t,n.pr1=(n.pr1||0)+t)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(D0(n,s).multiply(lM[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let h=a.clone().divideScalar(o||1),c=(n*n-s*s+o*o)/(2*o),d=Math.sqrt(Math.max(0,n*n-c*c)),u=r.clone().addScaledVector(h,-r.dot(h)).normalize();return[t.clone().addScaledVector(h,c).addScaledVector(u,d),e,u]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>$t(0,0,0).copy(e(r)).add(Ya[r][2].clone().sub(Ya[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix,l=this.boots[r].matrix,h=this.bd?r?-.08:.08:0;s[13+r]=$t(0,.17,-.05).applyMatrix4(l),s[15+r]=$t(0,.09,.115).applyMatrix4(l),s[17+r*2]=$t(h,.06,this.bd?.74:.86).applyMatrix4(o),s[18+r*2]=$t(h,.05,this.bd?-.74:-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=g=>e[g].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=$t(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),h=s(9).sub(s(10)),c=l.clone().cross(o).normalize(),d=h.clone().cross(o).normalize();this.bone(0,r,o,d),this.bone(1,a.clone().multiplyScalar(.37),o,c);let u=s(2).sub(a).normalize();this.bone(2,a,u,c);let f=u.clone().cross(c).normalize(),p=f.clone().cross(u);this.head.position.copy(a).addScaledVector(u,.012),this.head.quaternion.setFromRotationMatrix(new Ot().makeBasis(f,u,p));for(let g=0;g<2;g++){let x=3+g*5,m=s(3+g),y=s(5+g),_=s(7+g),M=s(9+g),A=s(11+g),w=s(13+g),C=s(15+g),R=(k,X)=>{let $=k.clone().normalize(),Z=X.clone().addScaledVector(o,1.7*$.dot(X));return Z.addScaledVector($,-Z.dot($))},T=y.clone().sub(m),E=_.clone().sub(y),D=A.clone().sub(M),b=w.clone().sub(A);this.bone(x,m,T,R(T,c)),this.bone(x+1,y,E,R(E,c)),this.bone(x+2,_,E,R(E,c)),this.bone(x+3,M,D,R(D,d)),this.bone(x+4,A,b,R(b,d));let N=(k,X)=>{let $=k.clone().normalize(),Z=X.clone().addScaledVector($,-X.dot($)).normalize(),lt=Z.clone().cross($);return new pe().setFromRotationMatrix(new Ot().makeBasis(lt,Z,$))},L=N(C.clone().sub(w).addScaledVector(A.clone().sub(w).normalize(),.05),A.clone().sub(w)),F=this.boots[g];F.quaternion.copy(L),F.position.copy(w).sub($t(0,.17,-.05).applyQuaternion(L));let z=this.skis[g];if(this.bd){let k=s(17).add(s(19)).multiplyScalar(.5),X=s(18).add(s(20)).multiplyScalar(.5),$=s(11).add(s(12)).sub(s(13)).sub(s(14));z.quaternion.copy(N(k.clone().sub(X),$)),z.position.copy(k).lerp(X,.5).sub($t(0,.05,0).applyQuaternion(z.quaternion))}else if(t.ej[g]){let k=s(17+g*2),X=s(18+g*2);z.quaternion.copy(N(k.clone().sub(X),$t(0,1,0))),z.position.copy(k).lerp(X,.52).sub($t(0,.02,0).applyQuaternion(z.quaternion))}else z.position.copy(F.position),z.quaternion.copy(L);z.updateMatrix();let H=this.poles[g];H.position.copy(_).addScaledVector(E.normalize(),.07);{let k=$t(-t.vel.x,0,-t.vel.z);k.length()<.5&&k.copy(c).negate(),k.normalize();let X=t.w.height(e[7+g].x+k.x,e[7+g].z+k.z)+.03-e[7+g].y;k.y=Math.max(-.9,Math.min(.5,X)),H.quaternion.slerp(new pe().setFromUnitVectors($t(0,-1,0),k.normalize()),.14)}}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition($t(0,0,0)),q:t.getWorldQuaternion(new pe)}))}blend(t,e=t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let n=this.root.quaternion.clone().invert(),s=this.root.position,r=this.bones.length+1,a=t;this.parts().forEach((o,l)=>{let h=l>=r&&l<r+2?e:a,c=this.sn[l],d=c.p.clone().sub(s).applyQuaternion(n),u=n.clone().multiply(c.q);o.position.lerpVectors(d,o.position.clone(),h),o.quaternion.copy(u.slerp(o.quaternion,h))}),t>=1&&e>=1&&(this.sn=null)}apply(t){let e=new xn,n=new pe,s=this.bd,r=new pe().setFromAxisAngle($t(0,1,0),s?-1.28+(t.by||0):0),a=[t.sl,t.sr];for(let p=0;p<2;p++){let g=a[p],x=this.skis[p];x.position.set(g[0],g[1],g[2]),x.rotation.set(g[3],g[4],g[5],"YXZ"),x.updateMatrix(),this.boots[p].position.copy(x.position),this.boots[p].quaternion.copy(x.quaternion)}if(s){let p=x=>(t.sl[x]+t.sr[x])/2,g=this.skis[0];g.position.set(0,Math.min(t.sl[1],t.sr[1])*.5+p(1)*.5,p(2)),g.rotation.set(p(3),p(4),p(5),"YXZ"),g.updateMatrix(),this.skis[1].position.copy(g.position),this.skis[1].quaternion.copy(g.quaternion),this.skis[1].updateMatrix();for(let x=0;x<2;x++){let m=this.boots[x];m.position.copy($t(0,.012,x?-.25:.25).applyMatrix4(g.matrix)),m.quaternion.copy(g.quaternion).multiply(n.setFromAxisAngle($t(0,1,0),x?-1.72:-1.3))}}for(let p of this.boots)p.updateMatrix();let o=$t(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz).applyQuaternion(r),l=new pe().setFromEuler(e.set(t.fw*(s?.72:1),t.tw,t.lx*-.5,"YXZ")).premultiply(r),h=new pe().setFromEuler(e.set(t.fw*.55*(s?.72:1)+(t.hp||0),t.tw*.35+(t.hw||0),t.lx*-.2+(t.hl||0),"YXZ")).premultiply(r),c=$t(0,1,0),d=$t(0,0,1);this.bone(0,o,c.clone().applyQuaternion(h),d.clone().applyQuaternion(h));let u=o.clone().add($t(0,.22,0).applyQuaternion(h));this.bone(1,u,c.clone().applyQuaternion(l),d.clone().applyQuaternion(l));let f=u.clone().add($t(0,.38,0).applyQuaternion(l));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head+(s?.95:0),t.lx*-.2+(t.hroll||0),"YXZ")).premultiply(r),this.head.position.copy(f).add($t(0,.012,.012).applyQuaternion(l)),this.head.quaternion.copy(n),this.bone(2,f,c.clone().applyQuaternion(n),d.clone().applyQuaternion(n));for(let p=0;p<2;p++){let g=p?-1:1,x=3+p*5,m=(p?t.cr:t.cl)||[0,0,0],y=(p?t.er:t.el)||[0,0,0],_=u.clone().add($t(Ks*g+m[0],.3+m[1],m[2]).applyQuaternion(l)),[M,A]=this.ik(_,s&&!t.abs?$t(...p?t.R:t.L).applyQuaternion(r):$t(...p?t.R:t.L),.29,.262,$t(.75*g+y[0],-.6+y[1],-.55+y[2]).applyQuaternion(l)),w=$t(0,-.4,1).applyQuaternion(l);this.bone(x,_,M.clone().sub(_),w);let C=A.clone().sub(M);this.bone(x+1,M,C,w),this.bone(x+2,A,C,w),this.hv[p].copy(A);let R=o.clone().add($t(Xa*g,0,0).applyQuaternion(h)),T=$t(0,.17,-.05).applyMatrix4(this.boots[p].matrix),E=$t(.18*g+((p?t.kr:t.kl)||0),.15,1).applyQuaternion(h).add($t(0,0,.6).applyQuaternion(this.boots[p].quaternion)),[D,b]=this.ik(R,T,.401,.36,E),N=E.clone();this.bone(x+3,R,D.clone().sub(R),N),this.bone(x+4,D,b.clone().sub(D),N);let L=this.poles[p],F=$t(...p?t.pr:t.pl).normalize();L.position.copy(A).addScaledVector(C.normalize(),.078),L.quaternion.setFromUnitVectors($t(0,-1,0),F)}}};var Re=window.FallNative;function N0(i,t){let e=Math.hypot(i,t);if(e<.07)return[0,0];let n=Math.min(1,(e-.07)/.88),s=n*(.8+.2*n)/e,r=[i*s,t*s],a=(o,l)=>Math.sign(o)*Math.max(0,Math.abs(o)-.1*Math.abs(l))*(1+.1*Math.abs(l));return[a(r[0],r[1]),a(r[1],r[0])]}var F0=i=>Math.min(1,Math.max(0,(i-.04)/.9)),Jl=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(Re&&Re.pad){let e=Re.pad();if(e){let n=this.np??={axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:!1,value:0}))},s=e.split(","),r=n.buttons,a=this.bits=+s[6];for(let o=0;o<4;o++)n.axes[o]=+s[o];for(let o=0;o<17;o++)r[o].pressed=!!(r[o].value=a>>o&1);for(let o=6;o<8;o++)r[o].pressed=(r[o].value=+s[o-2])>.2;return n}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return this.bits=t?t.buttons.reduce((e,n,s)=>e|n.pressed<<s,0):0,t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(h=>t[h])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,h=g=>e.buttons[g]?.pressed?1:0,c=g=>e.buttons[g]?.value||0,[d,u]=N0(l[0]||0,-(l[1]||0)),[f,p]=N0(l[2]||0,-(l[3]||0));(Math.abs(d)+Math.abs(u)+Math.abs(f)+Math.abs(p)>.1||e.buttons.some(g=>g.pressed))&&(this.kind="pad"),(d||u)&&(a.lx=d,a.ly=u),(f||p)&&(a.rx=f,a.ry=p),a.lt=Math.max(a.lt,F0(c(6))),a.rt=Math.max(a.rt,F0(c(7))),a.lb|=h(4),a.rb|=h(5),a.a|=h(0),a.b|=h(1),a.x|=h(2),a.y|=h(3),a.resp|=h(3),a.start|=h(9),a.f4|=h(8),a.r3|=h(11)&!h(10),a.up|=h(12),a.down|=h(13),a.left|=h(14),a.right|=h(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let h=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=h&&this.prev[l]!==h?h:0,this.prev[l]=h}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,h=0;s.addEventListener("pointerdown",d=>{o==null&&(this.kind="touch",o=d.pointerId,s.setPointerCapture(o),l=d.clientX,h=d.clientY,r.style.left=l+"px",r.style.top=h+"px",r.style.opacity=1)}),s.addEventListener("pointermove",d=>{if(d.pointerId!=o)return;let u=(d.clientX-l)/54,f=(d.clientY-h)/54,p=Math.hypot(u,f);p>1&&(u/=p,f/=p),e[n+"x"]=Math.abs(u)<.12?0:u,e[n+"y"]=Math.abs(f)<.16?0:-f,a.style.transform=`translate(${u*38}px,${f*38}px)`});let c=d=>{d.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},Kl=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(Re&&Re.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",Re&&Re.send?Re.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},Ql=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,h,c)=>{let d=e.createBufferSource();d.buffer=n,d.loop=!0,d.start(0,Math.random()*2);let u=e.createBiquadFilter();u.type=l,u.frequency.value=h,u.Q.value=c;let f=e.createGain();return f.gain.value=0,d.connect(u).connect(f).connect(this.m),{f:u.frequency,g:f.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(c,d)=>c.setTargetAtTime(d,a,.06),l=this.on?1:0,h=Math.min(t/32,1);o(this.wind.f,260+h*900),o(this.wind.g,l*(.02+h*h*.42)),o(this.gl.f,300+h*1500),o(this.gl.g,l*(e?h*.32:0)),o(this.edge.f,1700+h*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],h=(d,u,f,p,g,x=0)=>{let m=t.createOscillator(),y=t.createBiquadFilter(),_=t.createGain();m.type=d,m.frequency.value=u,m.detune.value=x,y.type="lowpass",y.frequency.setValueAtTime(g,r),y.frequency.exponentialRampToValueAtTime(Math.max(90,g*.3),r+p),_.gain.setValueAtTime(0,r),_.gain.linearRampToValueAtTime(f,r+.008),_.gain.exponentialRampToValueAtTime(8e-4,r+p),m.connect(y).connect(_).connect(this.mg),m.start(r),m.stop(r+p+.02)},c=(d,u,f,p)=>{let g=t.createBufferSource(),x=t.createBiquadFilter(),m=t.createGain();g.buffer=this.n,x.type=d,x.frequency.value=u,m.gain.setValueAtTime(f,r),m.gain.exponentialRampToValueAtTime(8e-4,r+p),g.connect(x).connect(m).connect(this.mg),g.start(r,Math.random()*2),g.stop(r+p+.02)};if(a%4==0||e>.6&&a==14){let d=t.createOscillator(),u=t.createGain();d.frequency.setValueAtTime(140,r),d.frequency.exponentialRampToValueAtTime(42,r+.11),u.gain.setValueAtTime(.95,r),u.gain.exponentialRampToValueAtTime(.001,r+.26),d.connect(u).connect(this.mg),d.start(r),d.stop(r+.28)}if((a==4||a==12)&&c("bandpass",1900,.42,.17),(a%2==0||e>.45)&&c("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&h("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let d of l)for(let u of[-7,7])h("sawtooth",n(d+24),.034,1.85,700+e*1600,u);if(e>.22){let d=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&h("square",n(d+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}ui(t){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;for(let[s,r,a]of t?[[520,.09,.1],[780,.14,.08]]:[[1250,.035,.035]]){let o=e.createOscillator(),l=e.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(s*(t?1.5:.8),n+r),l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(8e-4,n+r),o.connect(l).connect(this.m),o.start(n),o.stop(n+r+.02)}}hit(t=1,e=260){if(!this.c||!this.on||document.body.dataset.v=="menu")return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var hM=[30,48,50,60,72,75,90,120,144,165,240],k0=i=>{let t=Float64Array.from(i).sort();return t[t.length>>1]||0},jl=class{constructor(t=60){this.d=new Float64Array(24),this.n=0,this.last=0,this.lastF=0,this.want=60,this.hz=t,this.miss=0}set hz(t){this._hz=hM.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e,60),this.plan()}get hz(){return this._hz}plan(){this.div=Math.max(1,Math.floor(this._hz/(this.want*.97))),this.step=this.div/this._hz}aim(t){this.want=t,this.plan()}tick(t){let e=t-this.last;if(this.last=t,e>2&&e<60&&(this.d[this.n++%24]=e,this.n%24==0)){let o=Float64Array.from(this.d).sort(),l=1e3/o[5];o[8]-o[3]<1.2&&Math.abs(l-this._hz)>this._hz*.12?((l>this._hz||this.idle>6)&&(this.sure=(this.sure||0)+1),this.sure>1&&(this.hz=l,this.sure=0)):this.sure=0,this.idle=0}let n=t-this.lastF,s=1e3/this._hz;if(n<(this.div-.5)*s)return this.idle=(this.idle||0)+1,0;this.lastF=t,this.gap=n;let r=Math.round(n/s),a=Math.abs(n-r*s)<s*.22?r*1e3/this._hz:n;return Math.min(.05,a/1e3)}};function B0(i,t=720,e=!0,n=!0){let s=Math.min(1,t/i),r=Math.max(s,.92),a=Math.max(s,.86),o=[{s:1,L:e,B:n},{s:r,L:e,B:n},{s:r,L:!1,B:n},{s:a,L:!1,B:!1},{s,L:!1,B:!1}];return o.filter((l,h)=>!h||JSON.stringify(l)!=JSON.stringify(o[h-1]))}var uM=36,tc=class{constructor(t,{lv:e=0,cpu:n=0,ban:s=99,fast:r=!0}={}){this.n=t,this.lv=Math.max(0,Math.min(t-1,e)),this.cpu=n,this.top=0,s<99&&(this.top=Math.min(s,this.lv)),this.fast=r,this.w=[],this.g=[],this.c=[],this.hold=12,this.t=0,this.good=0,this.since=0,this.heat=0,this.slow=0,this.rose=!1}reset(t=12){this.w.length=this.g.length=this.c.length=this.t=0,this.hold=t}frame(t,e,n,s){if(this.hold>0)return this.hold--,null;if(t<=120)this.slow=0;else if(++this.slow<5)return null;if(this.t+=t,this.w.push(t),this.c.push(s),n>0&&this.g.push(n),this.since+=t,this.w.length<uM&&(this.t<900||this.w.length<8))return null;let r=this.w.filter(c=>c>e*1.35).length/this.w.length,a=this.t,o=this.g.length>5?k0(this.g):0,l=k0(this.c);this.stat={miss:r,G:o,C:l},this.w.length=this.g.length=this.c.length=this.t=0;let h=l>e*.72&&(!o||o<e*.8);if(r>.28||o>e*.97){if(this.good=0,e<10)return this.fast=!1,this.set("rate60");if(h&&this.cpu<2)return this.cpu++,this.set("cpu");if(h&&o)return null;if(this.lv>=this.n-1)return this.cpu<2?(this.cpu++,this.set("cpu")):null;let c=!this.rose&&(o>e*1.5||!o&&r>.9)?2:1;return this.top=Math.max(this.top,Math.min(this.n-1,this.lv+1)),this.rose=!1,this.lv=Math.min(this.n-1,this.lv+c),this.set("level")}return r>.06?(this.good=0,null):(this.good+=a,this.good>8e3&&(this.rose=!1),this.heat>=3?null:this.lv>this.top&&(o?o<e*.6&&this.good>4e3:this.good>25e3)?(this.good=0,this.rose=!0,this.lv--,this.set("level")):this.fast&&e>15&&this.lv==0&&this.cpu==0&&o>0&&o<5.2&&l<4.2&&this.good>8e3?(this.good=0,this.set("rate120")):null)}set(t){return this.reset(24),this.since=0,t}save(){return{lv:this.lv,cpu:this.cpu,ban:this.top,fast:this.fast}}};Math.hypot=function(i=0,t=0,e=0){let n=arguments.length;if(n<4)return Math.sqrt(i*i+t*t+e*e);let s=0;for(let r=0;r<n;r++)s+=arguments[r]*arguments[r];return Math.sqrt(s)};var Zr=[],Ja=i=>{i=String(i).slice(0,220),Zr[Zr.length-1]!=i&&Zr.push(i),Zr.length>6&&Zr.shift()};addEventListener("error",i=>Ja(`${i.message} @${i.lineno}:${i.colno}`));addEventListener("unhandledrejection",i=>Ja(i.reason?.stack||i.reason));var O0=i=>{let t=i.getExtension("WEBGL_debug_renderer_info");return String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)).replace(/ANGLE \((.*)\)/,"$1")},V0=i=>{let t=/Adreno[^0-9]*(\d)(\d)/.exec(i);return t?t[1]>=7?0:t[1]==6&&t[2]>=5?2:3:/Mali-G(6|5|3)|Mali-T|PowerVR/.test(i)?3:0},ec=class{constructor(t){this.gl=t,this.x=t.getExtension("EXT_disjoint_timer_query_webgl2"),this.free=[],this.wait=[],this.ms=0,this.n=0}begin(){if(!this.x||this.wait.length>5)return;let t=this.free.pop()||this.gl.createQuery();this.gl.beginQuery(this.x.TIME_ELAPSED_EXT,t),this.on=t}end(){if(!this.x)return 0;let t=this.gl;this.on&&(t.endQuery(this.x.TIME_ELAPSED_EXT),this.wait.push(this.on),this.on=null);let e=0;for(;this.wait.length&&t.getQueryParameter(this.wait[0],t.QUERY_RESULT_AVAILABLE);){let n=this.wait.shift(),s=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;this.free.push(n),s>.05&&s<1e3&&!t.getParameter(this.x.GPU_DISJOINT_EXT)&&(e=this.ms=s)}return this.wait.length>5&&++this.n>300&&(this.x=null,this.ms=0),e}};function H0(i,t){let e=i.renderTarget1,n=i.renderTarget2,s=i.render,r=t.getContext();e.samples=0,e.depthBuffer=!1,e.depthTexture&&(e.depthTexture.dispose(),e.depthTexture=null),i.render=function(l){this.readBuffer=n,this.writeBuffer=e,s.call(this,l)};let a=i.passes[0],o=a.render;a.render=function(l,h,c,...d){o.call(this,l,h,c,...d);let u=i.passes.find((p,g)=>g&&p.enabled),f=n.samples>0&&u?.needsSwap&&t.properties.get(n).__webglMultisampledFramebuffer;f&&(t.state.bindFramebuffer(r.READ_FRAMEBUFFER,f),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[r.COLOR_ATTACHMENT0,r.DEPTH_ATTACHMENT]),t.state.bindFramebuffer(r.READ_FRAMEBUFFER,null))}}var fM={};function ff(i){i.traverse(t=>{if(!t.isMesh||!t.castShadow||t.customDepthMaterial||Array.isArray(t.material))return;let e=t.material;if(e.alphaTest>0||e.displacementMap||e.map||e.alphaMap||t.geometry.morphAttributes.position)return;let n=t.isInstancedMesh?t.instanceColor?"ic":"i":t.isSkinnedMesh?"s":t.isBatchedMesh?null:"m";!n||n=="m"||(t.customDepthMaterial=fM[n+e.side]??=new zi({depthPacking:Ss}))})}async function G0(i,t,e,n){ff(t);let s=(o,l)=>Promise.race([o,new Promise(h=>setTimeout(h,l))]);try{await s(i.compileAsync(t,e),9e3)}catch(o){Ja(o)}let r=[];t.traverse(o=>{o.isLight||o.isCamera||(r.push([o,o.visible,o.frustumCulled]),o.visible=!0,o.frustumCulled=!1)});try{n()}finally{for(let[o,l,h]of r)o.visible=l,o.frustumCulled=h}let a=i.getContext();for(let o of i.info.programs||[])a.getProgramParameter(o.program,a.LINK_STATUS)===!1&&Ja(`shader ${o.name}: ${a.getProgramInfoLog(o.program)}`);await new Promise(o=>setTimeout(o,60))}function W0(i){i.addEventListener("webglcontextlost",t=>{t.preventDefault();let e=[];try{e=JSON.parse(sessionStorage.getItem("fl.lost")||"[]").filter(s=>Date.now()-s<12e4),e.push(Date.now()),sessionStorage.setItem("fl.lost",JSON.stringify(e))}catch{}if(Ja(`GPU context lost (${e.length})`),e.length>3)return Ka.show(!0);let n=()=>{if(document.hidden)return document.addEventListener("visibilitychange",n,{once:!0});let s=new URL(location.href);e.length>1&&s.searchParams.set("safe",1),location.replace(s)};setTimeout(n,400)})}var Ka={el:null,on:!1,held:0,show(i=!this.on){this.on=i,this.el||(this.el=document.body.appendChild(document.createElement("pre")),this.el.style.cssText="position:fixed;left:0;top:0;right:0;margin:0;padding:10px 14px;z-index:99;pointer-events:none;white-space:pre-wrap;color:#fff;background:#000c;font:12px/1.35 monospace"),this.el.hidden=!i,this.t=0},tick(i,t,e){let n=t>>10&t>>11&1;if(this.held=n?this.held+i:0,this.held>2&&(this.held=-1e9,this.show()),!this.on||(this.t-=i)>0)return;this.t=.25;let s=e();try{s+=Re?.diag?Re.diag():[...navigator.getGamepads?.()||[]].filter(Boolean).map(r=>`${r.id} ${r.mapping} axes ${r.axes.map(a=>a.toFixed(2)).join(" ")} keys ${r.buttons.map((a,o)=>a.value?o+":"+a.value.toFixed(2):"").join(" ")}`).join(`
`)+`
${navigator.userAgent}
`}catch(r){s+=r+`
`}this.el.textContent=s+Zr.map(r=>"! "+r).join(`
`)}};addEventListener("keydown",i=>i.code=="F8"&&Ka.show());var q0=()=>new U,Jr=30,dM=Jr*40,nc=class{constructor(t){this.sk=t,this.f=[],this.acc=0,this.tp=q0(),this.tq=new pe,this.keys=[]}clear(){this.f=[],this.keys=[]}rec(t,e){if(this.acc+=t,this.acc<1/Jr)return;this.acc=Math.min(this.acc-1/Jr,1/Jr);let n=this.sk,s=n.parts(),r=new Float32Array(s.length*7);n.root.updateMatrixWorld(!0),s.forEach((a,o)=>{a.getWorldPosition(this.tp).toArray(r,o*7),a.getWorldQuaternion(this.tq).toArray(r,o*7+3)}),this.f.push({a:r,fx:[n.flex.value.x,n.flex.value.y],...e}),this.f.length>dM&&this.f.shift()}get len(){return Math.max(0,(this.f.length-1)/Jr)}show(t){let e=this.f.length;if(!e)return null;let n=Math.max(0,Math.min(e-1.001,t*Jr)),s=n|0,r=n-s,a=this.f[s],o=this.f[Math.min(e-1,s+1)],l=this.sk,h=l.parts(),c=new pe,d=q0(),u=Math.hypot(a.p[0]-o.p[0],a.p[2]-o.p[2])>4;l.root.position.set(0,0,0),l.root.quaternion.identity(),h.forEach((p,g)=>{p.position.fromArray(a.a,g*7),p.quaternion.fromArray(a.a,g*7+3),u||(p.position.lerp(d.fromArray(o.a,g*7),r),p.quaternion.slerp(c.fromArray(o.a,g*7+3),r))}),l.flex.value.set(a.fx[0]+(o.fx[0]-a.fx[0])*r,a.fx[1]+(o.fx[1]-a.fx[1])*r);let f=(p,g)=>u?p.slice():p.map((x,m)=>x+(g[m]-x)*r);return{...a,p:f(a.p,o.p),v:f(a.v,o.v)}}addKey(t,e){this.keys=this.keys.filter(n=>Math.abs(n.t-t)>.15),this.keys.push({t,p:e.position.clone(),q:e.quaternion.clone(),f:e.fov}),this.keys.sort((n,s)=>n.t-s.t)}path(t,e){let n=this.keys;if(!n.length)return!1;let s=0;for(;s<n.length-1&&n[s+1].t<=t;)s++;let r=n[s],a=n[Math.min(n.length-1,s+1)],o=n[Math.max(0,s-1)],l=n[Math.min(n.length-1,s+2)];if(r==a||t<=r.t)return e.position.copy(r.p),e.quaternion.copy(r.q),e.fov=r.f,!0;let h=(t-r.t)/(a.t-r.t),c=h*h,d=c*h,u=p=>.5*(2*r.p[p]+(a.p[p]-o.p[p])*h+(2*o.p[p]-5*r.p[p]+4*a.p[p]-l.p[p])*c+(3*r.p[p]-o.p[p]-3*a.p[p]+l.p[p])*d),f=c*(3-2*h);return e.position.set(u("x"),u("y"),u("z")),e.quaternion.slerpQuaternions(r.q,a.q,f),e.fov=r.f+(a.f-r.f)*f,!0}};var df=(i=0,t=0,e=0)=>new U(i,t,e),pM=(i,t=0,e=1)=>i<t?t:i>e?e:i;var pf=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],X0=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],Y0=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),mM=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],Z0=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),J0=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],mf=Z0,gf=J0,gM=[[5,0,.24],[6,0,.24],[7,0,.2],[8,0,.2],[7,2,.17],[8,2,.17],[11,1,.36],[12,1,.36],[11,2,.27],[12,2,.27],[13,14,.17],[11,12,.16],[13,0,.3],[14,0,.3],[7,8,.1],[5,1,.24],[6,1,.24]].map(i=>[i[0],i[1],i[2],9,.8]),$0={air:{ha:[.62,.62,.22],el:[.44,.54,-.02],kn:[.17,-.3,.24],ft:[.2,-.62,.02]},brace:{ha:[.2,.62,.52],el:[.34,.42,.22],kn:[.15,-.2,.34],ft:[.15,-.48,.1]},curl:{ha:[.12,.62,.3],el:[.27,.38,.24],kn:[.12,.1,.38],ft:[.12,-.22,.22]},slide:{ha:[.66,.52,.16],el:[.44,.44,.04],kn:[.22,-.34,.18],ft:[.3,-.68,.02]}},ic=class{constructor(t){this.w=t,this.k=1,this.p=pf.map(()=>df()),this.o=pf.map(()=>df()),this.on=!1,this.hits=[],this.pose=JSON.parse(JSON.stringify($0.air))}start(t,e,n,s,r){let a=(h,c)=>t[h].distanceTo(t[c]);if(r){let h=(c,d,u=1)=>[c,d,a(c,d),a(c,d),u];mf=[h(17,18),h(19,20),h(17,19),h(18,20),h(17,20),h(18,19)],gf=[h(13,17),h(13,18),h(15,17,.8),h(14,19),h(14,20),h(16,19,.8),h(13,19),h(14,18)]}else mf=Z0,gf=J0;this.bd=r;let o=t[0];t.forEach((h,c)=>{this.p[c].copy(h);let d=h.clone().sub(o),u=e.clone().add(n.clone().cross(d));this.o[c].copy(h).addScaledVector(u,-1/120)}),this.ej=[!1,!1],this.hard=s,this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.touch=0,this.first=0,this.air=0,this.seed=Math.random()*9;let l=o;this.rails=this.w.rails.filter(h=>h.pts.some(c=>Math.abs(c[0]-l.x)<26&&Math.abs(c[2]-l.z)<34))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],h=l.x-o.x,c=l.y-o.y,d=l.z-o.z,u=Math.hypot(h,c,d)||1e-5,f=u<s?s:u>r?r:u;if(f==u)return;let p=X0[e],g=X0[n],x=(u-f)/u*a/(p+g);o.x+=h*x*p,o.y+=c*x*p,o.z+=d*x*p,l.x-=h*x*g,l.y-=c*x*g,l.z-=d*x*g}frame(){let t=this.p,e=t[1].clone().sub(t[0]).normalize(),n=t[9].clone().sub(t[10]);return n.addScaledVector(e,-n.dot(e)).normalize(),{u:e,s:n,f:n.clone().cross(e)}}muscles(t){let e=this.p,n=this.vel.length(),s=this.om||0,r=this.touch<=0?s>5?"curl":this.t<.12?"air":"brace":n>3.2?s>4.5?"curl":"slide":null,a=this.frame();if(r){let c=$0[r],d=1-Math.exp(-7*t);for(let u in c)for(let f=0;f<3;f++)this.pose[u][f]+=(c[u][f]-this.pose[u][f])*d}let o=(r?this.touch>0?.02:.03:.004*Math.max(0,1-this.rest))*this.k*Math.max(.25,1-this.hurt*.55);if(o<=0)return;let l=this.t*9+this.seed;for(let[c,d,u]of[["ha",7,8],["el",5,6],["kn",11,12],["ft",13,14]])for(let f=0;f<2;f++){let p=f?u:d,g=f?-1:1,x=this.pose[c],m=c=="ha"||c=="el",y=this.touch<=0&&m?Math.sin(l+(f?2.6:0))*.22:this.touch>0&&n>3?Math.sin(l*.8+f*2+(m?0:1.6))*.1:0,_=x[0]*g,M=x[1]+y,A=x[2]+(this.touch<=0&&m?Math.cos(l+(f?2.6:0))*.22:y*.6),w=e[0].clone().addScaledVector(a.s,_).addScaledVector(a.u,M).addScaledVector(a.f,A),C=w.sub(e[p]),R=C.length();R>.5&&C.multiplyScalar(.5/R),e[p].addScaledVector(C,o);let T=c=="ha"||c=="el"?1:0;e[T].addScaledVector(C,-o*.28)}let h=e[1].clone().addScaledVector(a.u,.185).addScaledVector(a.f,.05).sub(e[2]);e[2].addScaledVector(h,.05*(.35+.65*this.k))}spine(){let t=this.p,e=this.frame(),n=t[3].clone().sub(t[4]);n.addScaledVector(e.u,-n.dot(e.u));let s=n.dot(e.s),r=n.dot(e.f),a=Math.atan2(r,s),o=.62;if(Math.abs(a)>o){let c=(Math.abs(a)-o)*Math.sign(a)*.35,d=.185;for(let[u,f]of[[3,1],[4,-1]]){let p=e.s.clone().multiplyScalar(Math.cos(a)).addScaledVector(e.f,Math.sin(a)),g=p.clone().applyAxisAngle(e.u,c).sub(p);t[u].addScaledVector(g,f*d)}for(let[u,f]of[[9,1],[10,-1]])t[u].addScaledVector(e.f,f*c*.05)}let l=t[11].clone().add(t[12]).multiplyScalar(.5).sub(t[0]),h=l.dot(e.f);if(h<-.1){let c=(-.1-h)*.35;t[11].addScaledVector(e.f,c),t[12].addScaledVector(e.f,c),t[0].addScaledVector(e.f,-c*.5)}}step(t,e){this.t+=t;let n=this.p,s=this.o;this.hits.length=0;let r=this.up0||df(0,1,0);for(let l=0;l<n.length;l++){let h=n[l],c=s[l],d=(h.x-c.x)*.9993,u=(h.y-c.y)*.9993,f=(h.z-c.z)*.9993,p=Math.hypot(d,u,f);p>.36&&(d*=.36/p,u*=.36/p,f*=.36/p),c.copy(h),h.x+=d,h.y+=u-e*t*t,h.z+=f}this.hurt=Math.max(0,(this.hurt||0)-t*.7),this.touch-=t,this.muscles(t);for(let l=0;l<10;l++){for(let c of Y0)this.con(c);for(let c of mM)this.con(c);for(let c of gM)this.con(c);for(let c of mf)this.con(c);gf.forEach((c,d)=>{let u=d<3||d==6?0:1;(this.bd||!this.ej[u])&&this.con(c)}),this.spine();let h=this.frame();for(let[c,d,u,f]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let p=(n[c].x+n[u].x)/2,g=(n[c].y+n[u].y)/2,x=(n[c].z+n[u].z)/2,m=(n[d].x-p)*h.f.x+(n[d].y-g)*h.f.y+(n[d].z-x)*h.f.z-(f>0?.02:0);if(m*f<0){let y=-m*.5;n[d].addScaledVector(h.f,y),n[c].addScaledVector(h.f,-y*.4),n[u].addScaledVector(h.f,-y*.4)}}(l%3==2||l==9)&&this.collide()}for(let l of Y0)this.con(l);this.imp>2.5&&(this.hurt=Math.min(1,Math.max(this.hurt,this.imp/13))),this.touch>0&&!this.first&&(this.first=this.t),this.vel.set(n[0].x-s[0].x,n[0].y-s[0].y,n[0].z-s[0].z).divideScalar(t);let a=this.frame();this.om=(this.om||0)*.9+.1*Math.min(20,r.angleTo(a.u)/t),this.up0=a.u;let o=0;for(let l=0;l<17;l++)o+=n[l].distanceTo(s[l]);this.rest=o/17/t<.5?this.rest+t:0}collide(){let t=this.w,e=this.p,n=this.o,s=Math.hypot(e[0].x-n[0].x,e[0].z-n[0].z)*120;for(let r=0;r<e.length;r++){let a=e[r],o=n[r],l=pf[r],h=t.height(a.x,a.z)+l;if(a.y<h){let d=-(t.height(a.x+.25,a.z)-t.height(a.x-.25,a.z))/.5,u=-(t.height(a.x,a.z+.25)-t.height(a.x,a.z-.25))/(2*.25),f=1/Math.hypot(d,1,u),p=(h-a.y)*f,g=d*f,x=f,m=u*f,y=a.x-o.x,_=a.y-o.y,M=a.z-o.z,A=y*g+_*x+M*m;if(r<17&&(this.touch=.1,-A*120>1.4?(this.imp=Math.max(this.imp,-A*120),this.hits.push([a.x,h-l,a.z,-A*120])):this.hits.push([a.x,h-l,a.z,0])),this.hard&&!this.bd&&-A*120>4.2)for(let L=0;L<2;L++)(r==13+L||r==15+L||r==17+L*2||r==18+L*2)&&!this.ej[L]&&(this.ej[L]=!0,this.pop=1);if(p>.04){let L=p-.04;o.x+=g*L,o.y+=x*L,o.z+=m*L}a.x+=g*p,a.y+=x*p,a.z+=m*p;let w=y-g*A,C=_-x*A,R=M-m*A,T=Math.hypot(w,C,R)||1e-6,E=r>16,D=r>12&&r<17,b=E?.035:D?.62:r==2?.22:r==7||r==8?.5:s>7?.24:.44,N=Math.min(1,(Math.max(0,-A)*b*1.5+p*b*.9)/T);o.x+=w*N+g*A*.9,o.y+=C*N+x*A*.9,o.z+=R*N+m*A*.9}if(r<17){let c=t.hitTree(a.x,a.y,a.z,.22+l);if(c){let d=Math.hypot(...c)||1,u=.22+l-d;a.x-=c[0]/d*u,a.z-=c[1]/d*u;let f=((a.x-o.x)*c[0]+(a.z-o.z)*c[1])/d;f>.02&&(this.imp=Math.max(this.imp,f*120),o.x+=c[0]/d*f*.92,o.z+=c[1]/d*f*.92)}for(let d of this.rails)for(let u=1;u<d.pts.length;u++){let f=d.pts[u-1],p=d.pts[u],g=p[0]-f[0],x=p[1]-f[1],m=p[2]-f[2],y=pM(((a.x-f[0])*g+(a.y-f[1])*x+(a.z-f[2])*m)/(g*g+x*x+m*m)),_=a.x-f[0]-g*y,M=a.y-f[1]-x*y,A=a.z-f[2]-m*y,w=Math.hypot(_,M,A),C=l+.09+(d.w>.3?.2:0);if(w<C&&w>1e-4){let R=(C-w)/w,T=((a.x-o.x)*_+(a.y-o.y)*M+(a.z-o.z)*A)/w;a.x+=_*R,a.y+=M*R,a.z+=A*R,T<0&&(this.imp=Math.max(this.imp,-T*120),o.x+=_/w*T*.85,o.y+=M/w*T*.85,o.z+=A/w*T*.85)}}if(r<3){let d=t.hitHouse(a.x,a.y,a.z);if(d){for(let u of e)u.x-=d[0]*.002,u.z-=d[1]*.002;o.copy(a)}}}}}};var we=(i=0,t=0,e=0)=>new U(i,t,e),Lt=(i,t=0,e=1)=>i<t?t:i>e?e:i,Pe=(i,t,e)=>i+(t-i)*e,vn=(i,t,e)=>(e=Lt((e-i)/(t-i)),e*e*(3-2*e)),Qs=(i,t)=>1-Math.exp(-i*t),Qa=i=>(i=(i+Math.PI)%(Math.PI*2),i<0?i+Math.PI:i-Math.PI),K0=(i,t)=>t*Math.tanh(i/t),sc=(i,t,e)=>new pe().setFromEuler(new xn(i,t,e,"YXZ")),xM=we(0,1,0),ja=.401,xf=.36,Kr=1.03,Q0={c:[15,.68],hx:[13,.72],hy:[14,.8],hz:[12,.7],hp:[11,.7],hw:[11,.65],hl:[11,.7],fw:[8.6,.5],lx:[8.4,.5],tw:[7.8,.5],hY:[12,.78],hP:[11,.72],hR:[12,.8],kl:[20,.7],kr:[18,.7]},Qr={inf:.89,hips:[.11,.35],chest:[.24,.45],twist:[.3,.55],low:[.4,.5],high:[.58,.65]},vM={safety:{fw:1.05,lx:.5,tw:.18,sl:[.13,0,0,.08,.05,.16],sr:[-.12,.03,-.05,.12,0,.1],at:[0,.07,.03,.02],f:[.5,.42,-.3]},mute:{fw:1.12,lx:.1,tw:-.5,sl:[.13,.07,.02,-.18,-.34,.1],sr:[-.1,0,0,-.12,.34,-.08],at:[1,-.03,.04,.36],f:[.56,.2,-.36]},japan:{fw:.8,lx:.45,tw:.6,hz:.12,sl:[.15,.04,-.14,.42,-.25,.34],sr:[-.13,.02,-.1,.34,-.25,.26],at:[0,.07,.03,-.24],f:[.5,.5,.2]},nose:{fw:1.3,lx:.22,tw:.05,hz:-.1,sl:[.13,.05,.12,-.62,0,.05],sr:[-.13,0,.04,-.3,0,0],at:[0,.05,.1,.66],f:[.6,.16,-.4]},tail:{fw:.5,lx:.35,tw:.8,hz:.14,sl:[.13,.05,-.1,.62,0,0],sr:[-.13,.02,.02,.3,0,0],at:[0,.05,.1,-.62],f:[.52,.3,.42]},blunt:{fw:.55,lx:.2,tw:.85,hz:.12,sl:[.06,.02,0,.36,.34,0],sr:[-.04,.08,-.06,.52,-.34,0],at:[1,.04,.1,-.58],f:[.52,.36,.4]},method:{fw:.12,lx:.55,tw:.3,hz:.1,hy:.06,sl:[.24,.1,-.26,.62,.2,.5],sr:[.02,.08,-.26,.62,.2,.5],at:[0,.07,.03,.02],f:[.44,.62,-.1]},truck:{fw:1.38,hz:-.12,sl:[.13,.05,.1,-.56,0,0],sr:[-.13,.05,.1,-.56,0,0],at:[0,.03,.1,.64],at2:[1,-.03,.1,.64]}},yM=i=>{let t=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]],e=n=>n&&[1-n[0],-n[1],n[2],n[3]];return{...i,lx:-(i.lx||0),tw:-(i.tw||0),sl:t(i.sr),sr:t(i.sl),at:e(i.at),at2:e(i.at2)}},Dn=(i,t,e,n)=>({sl:[0,i,0,t,e,n],sr:[0,i,0,t,e,n]}),vf={L:{safety:{fw:.75,L:[.15,.1,.06],R:[-.35,1.25,-.62],...Dn(.1,-.05,0,.25)},mute:{fw:1.15,L:[-.15,.11,.1],R:[-.2,1.2,-.7],...Dn(.08,-.05,0,-.2)},japan:{fw:.6,tw:.3,L:[-.15,.12,.14],R:[-.2,1.3,-.6],...Dn(.14,.25,.2,-.5)},nose:{fw:.9,L:[-.02,.44,.56],R:[-.3,1.2,-.66],...Dn(.1,-.5,0,0)},tail:{fw:.7,tw:-.5,L:[.02,.4,-.5],R:[-.5,1.2,-.3],...Dn(.1,.5,0,0)},blunt:{fw:1.1,L:[-.12,.36,.44],R:[-.3,1.2,-.6],...Dn(.1,-.42,0,-.15)},method:{fw:-.15,hz:.1,L:[.16,.18,.1],R:[-.62,1.42,-.42],...Dn(.22,.12,.35,.75)}},R:{safety:{fw:1.1,R:[-.15,.1,-.05],L:[-.1,1.25,.66],...Dn(.08,.05,0,-.2)},mute:{fw:.75,R:[.15,.12,-.12],L:[-.2,1.3,.62],...Dn(.12,.05,0,.3)},japan:{fw:.8,R:[.14,.14,.02],L:[-.2,1.2,.62],...Dn(.12,.1,0,.2)},nose:{fw:.9,tw:.5,R:[-.02,.42,.5],L:[-.5,1.2,.4],...Dn(.1,-.5,0,0)},tail:{fw:.9,R:[-.02,.44,-.56],L:[-.2,1.25,.62],...Dn(.1,.5,0,0)},blunt:{fw:1.1,R:[-.13,.32,-.42],L:[-.2,1.25,.6],...Dn(.1,.4,0,-.15)},method:{fw:.4,R:[.16,.2,-.12],L:[-.4,1.4,.5],...Dn(.2,.05,-.4,.6)}}};vf.L.truck=vf.R.truck={fw:1.1,L:[.05,.46,.55],R:[-.08,.46,.55],...Dn(.1,-.52,0,0)};var _M=[[0,{c:1.18,hy:.02,hz:-.04,fw:1.38,hY:0,hP:.5,L:[.29,.05,.66],R:[-.25,.05,.56],sl:[.17,.1,-.46,1.05,0,0],sr:[-.13,.1,-.42,1,0,0]}],[.55,{c:1.12,hz:0,fw:1.2,hY:.35,hP:.35,L:[.29,.05,.6],R:[-.25,.05,.5],sl:[.17,.1,-.44,1,0,0],sr:[-.13,.1,-.42,1,0,0]}],[1,{c:.98,hz:.02,hx:.04,fw:.85,tw:-.22,lx:.2,hY:.1,hP:.45,L:[.2,.55,.32],R:[-.28,.1,.44],sl:[.17,0,.16,0,.06,0],sr:[-.14,.1,-.44,1,0,0]}],[1.5,{c:.55,hz:-.02,hx:.05,fw:.92,tw:.1,lx:.15,hY:0,hP:.4,L:[.21,.56,.26],R:[-.24,.46,.24],sl:[.17,0,.05,0,.05,0],sr:[-.15,0,-.1,0,-.05,0]}],[1.9,{c:.16,fw:.42,tw:-.25,lx:-.2,hY:-.2,hP:.55,L:[.3,.86,.16],R:[-.24,.66,.2],sl:[.15,0,0,0,0,0],sr:[-.16,0,-.04,0,0,0]}],[2.2,{c:.2,fw:.3,tw:.12,hY:.15,hP:.12,L:[.42,.88,.26],R:[-.4,.8,.16],sl:[.14,0,0,0,0,0],sr:[-.14,0,-.02,0,0,0]}]],MM=[[0,{c:1.05,hy:-.16,hz:-.4,fw:.1,hP:.3,L:[.34,.12,-.55],R:[-.34,.12,-.55]}],[.9,{c:1.05,hy:-.1,hz:-.36,fw:.45,hP:.3,L:[.3,.35,.25],R:[-.34,.1,-.5]}],[1.35,{c:.95,hz:-.05,fw:.95,hP:.3,L:[.36,.6,.4],R:[-.36,.6,.4]}],[1.8,{c:.25,fw:.3,hP:.15,L:[.45,1,.2],R:[-.45,1,.2]}]];function j0(i){let t={s:{},h:[],hv:[],p:[],pw:[],hw:[],hvw:[],d:0,dv:0,roll:0,cy:0,ph:0,sw:1,fresh:1,tip:0,lift:0,st:"",gk:0,sl:0,tone:1,ab:{t:9,s:1,k:0}},e=we(),n=new pe,s=we(),r=we(),a=1,o=1/240,l=(b,N,L,F)=>{let z=t.s[b]||(t.s[b]={x:N,v:0});if(t.fresh)return z.x=N,z.v=0,N;for(let H=0;H<a;H++)z.v+=((N-z.x)*L*L-2*F*L*z.v)*o,z.x+=z.v*o;return z.x},h=(b,N)=>t.s[b]&&(t.s[b].v+=N),c=(b,N)=>wn(b+40,N*17.3)-.5,d=b=>{let N=we((b.hx||0)+(b.lx||0)*.1,.93-b.c*.46+(b.hy||0),-.03-b.c*.2+(b.hz||0)),L=sc(b.fw,b.tw||0,(b.lx||0)*-.5),F=sc(b.fw*.55+(b.hp||0),(b.tw||0)*.35+(b.hw||0),(b.lx||0)*-.2+(b.hl||0)),z=N.clone().add(we(0,.22,0).applyQuaternion(F));return{H:N,tq:L,hq:F,C:z}},u=(b,N,L)=>we((N?-.185:.185)+(L?L[0]:0),.3+(L?L[1]:0),L?L[2]:0).applyQuaternion(b.tq).add(b.C),f=(b,N)=>we(N[1],N[2],N[3]).applyQuaternion(sc(b[3],b[4],b[5])).add(we(b[0],b[1],b[2])),p=b=>Math.asin(Lt((.045+.25*b)/.36,0,.9)),g=(b,N,L)=>(b.hl0=N,b.hr0=L);function x(b,N,L){let{P:F,K:z}=i,H=F.vel.length(),k=Lt((F.N??z.grav)/z.grav,0,3),X=F.tilt||0,$=Math.abs(X),Z=Lt(F.lean||0,-1,1),lt=F.wind||0,at=F.stop||0,V=F.press||0,et=F.bf||0,ht=F.arm==1?Lt(F.low||0):0,nt=ht*vn(.45,1,F.held||0),dt=Lt(Math.abs(F.tv||0)/3)*Lt(1-$*1.3),_t=Math.sign(F.tv||0),vt=t.wob,re=H>1.5?Math.atan2(F.vel.x,F.vel.z):F.yaw,Wt=Qa(re-F.yaw),te=Math.abs(Wt)>Math.PI/2,B=c(L*.35,1),Et=c(L*.3,2),Nt=Math.sin(L*71)*Lt(((F.slip||0)-1.5)*.004,0,.018)+Math.sin(L*53)*Lt(H/30)*.004,Bt=.17+$*.46+Lt(k-1.15,0,1.4)*.2*$+at*.2+Lt(H/30)*.08+B*.05;b.c=Math.max(Bt,ht?F.crouch*.9:0)+dt*.3;let At=i.world.grad(F.pos.x,F.pos.z,7),ee=Math.hypot(At[0],At[1])>.04?Math.atan2(-At[0],-At[1]):re,wt=re+Lt(Qa(ee-re),-.9,.9)*.45;(t.fresh||te)&&(t.cy=F.yaw),t.cy+=Qa(wt-t.cy)*Qs(3.6,N);let I=Lt(Qa(t.cy-F.yaw),-1.05,1.05);te&&Math.abs(Z)>.3&&(t.sw=Z>0?-1:1),b.tw=(te?.42*t.sw:I*.85)-lt*.82+(F.sv||0)*.13+.05+Et*.12,b.hw=(te?.1*t.sw:I*.12)-lt*.14,b.lx=X*1.15+Et*.1+dt*_t*.75,b.hl=-X*.1-dt*_t*.08,b.hx=-X*.17-dt*_t*.15,b.fw=p(b.c)*(.84-ht*.1)+.02+$*.1+at*.1+Lt(H/30)*.1,b.hz=-.02-.05*b.c+ht*.05+dt*.05,b.hp=-.06+ht*.08,b.kl=-(Z*.42+X*.35)-.06,b.kr=-(Z*.42+X*.35)+.06,b.hY=te?1.75*t.sw:Lt(Wt+I*.25-Z*.42-lt*.5,-1.2,1.2)+c(L*.23,5)*.25,b.hP=.1+ht*.02-t.sl*.8,b.hR=-X*.72;let S=.1+$*.05+Math.max(0,b.c)*.035+at*.03,Y=Lt(Math.tan(Lt(t.roll,-.95,.95))*S,-.24,.24);b.sl=[S,-Y+Nt,-X*.15+.015,0,-Z*.035,0],b.sr=[-S,Y-Nt,X*.15-.015,0,-Z*.035,0];let K=G=>{let ft=G>0?0:1,ut=Lt(-G*X*1.5),yt=Lt(G*X*1.5),Yt=Lt(G*-lt),pt=Lt(G*lt),Ct=_t==-G?dt:0;return[.42+ut*.1+yt*.08+Yt*.06-pt*.34+ht*(ft?.02:-.03)+nt*.1,-.23+(ft?-.03:.04)+ut*.02+yt*.17+ht*(ft?-.06:.04)-nt*.1+Yt*.12+pt*.12+Ct*.08+c(L*.4,7+ft)*.1,.29+(ft?-.06:.05)-ut*.24+yt*.08+ht*(ft?.08:.2)-nt*(ft?.52:.4)-Yt*.42+pt*.02+Ct*.18+c(L*.33,9+ft)*.12]};if(g(b,K(1),K(-1)),b.pd=[[.12,-.34-ht*.16,-1],[-.16,-.42+ht*.1,-1]],b.el=[.1+ht*.5,.25+ht*.7,0],b.er=[-.1-ht*.5,.2+ht*.7,0],t.ab.t<1.6){let{s:G,k:ft,t:ut}=t.ab,yt=zt=>(1-vn(zt[0],zt[0]+zt[1],ut))*ft*Qr.inf,Yt=yt(Qr.hips),pt=yt(Qr.chest),Ct=yt(Qr.twist),qt=yt(Qr.low),rt=yt(Qr.high),gt=G>0?b.hl0:b.hr0,kt=G>0?b.hr0:b.hl0;b.c+=.2*Yt,b.fw+=.3*pt,b.tw+=G*.42*Ct,b.hw-=G*.1*Ct,b.lx+=G*.3*Ct,gt[0]+=.08*qt,gt[1]-=.14*qt,gt[2]-=.34*qt,kt[0]+=.16*rt,kt[1]+=.36*rt,kt[2]+=.08*rt}if(Math.abs(et)>.02){let G=Lt(et,-1.1,1.1),ft=Math.max(0,G),ut=Math.max(0,-G);b.hz+=G*.27,b.c+=ut*.42-ft*.12,b.fw+=ut*.12+ft*.62,b.hp+=ft*.22-ut*.32,b.hP+=-ut*.1-ft*.25;for(let Yt of[b.hl0,b.hr0])Yt[0]+=Math.abs(G)*.16,Yt[1]+=ut*.42+ft*.34,Yt[2]+=ut*.36-ft*.62;b.hl0[1]+=ut*.1,b.hr0[2]-=ft*.12;let yt=Lt(Math.abs(G)-.45,0,.6);b.sl[3]+=Math.sign(G)*yt*.2,b.sr[3]+=Math.sign(G)*yt*.34,b.sl[1]+=yt*.03,b.sr[1]+=yt*.05}if((F.imb||0)>.03){let G=Lt(F.imb*2.4),ft=X>0?-1:1,ut=ft>0?b.hl0:b.hr0,yt=ft>0?b.hr0:b.hl0;ut[0]+=.12*G,ut[1]-=.16*G,yt[1]+=.62*G,yt[0]+=.12*G,b.lx+=X*.5*G,b.c+=.18*G}if(vt>.05){let G=L*11.5,ft=L*9.2+2.1;b.hl0[0]=Pe(b.hl0[0],.52,vt*.8),b.hr0[0]=Pe(b.hr0[0],.52,vt*.8),b.hl0[1]+=(.26+Math.sin(G)*.3)*vt,b.hl0[2]+=Math.cos(G)*.3*vt,b.hr0[1]+=(.14+Math.sin(ft)*.34)*vt,b.hr0[2]+=Math.cos(ft)*.28*vt,b.tw+=Math.sin(L*7.3)*.2*vt,b.lx+=Math.sin(L*8.9)*.3*vt,b.c+=(.1+Math.sin(L*10.7)*.05)*vt}if(Math.abs(V)>.08){let G=Math.abs(V),ft=V>0?1:0;b.sl[1]+=.075*G,b.sr[1]+=.06*G,b.sl[3]+=.28*V,b.sr[3]+=.25*V,b.sl[4]+=.04*V,b.sr[4]-=.04*V,b.hz+=V*.2,b.c=Pe(b.c,.42,G),b.fw=Pe(b.fw,ft?.5:.62,G),b.hp-=(1-ft)*.2*G;let ut=(yt,Yt)=>yt.map((pt,Ct)=>Pe(pt,Yt[Ct],G));g(b,ut(b.hl0,ft?[.56,.05,-.2]:[.56,.12,.4]),ut(b.hr0,ft?[.6,.22,.12]:[.6,-.02,.22]))}if(at>.1){let G=Z>0?-1:1;b.sl[5]=b.sr[5]=-G*.36*at,b.hl=-X*.1+G*.05*at;let ft=G<0?b.hr0:b.hl0,ut=G<0?b.hl0:b.hr0;ft[1]+=.2*at,ft[0]+=.12*at,ut[2]+=.12*at}let ct=Lt(((F.skate||0)-.12)*2);ct>0&&!i.sk.bd?m(b,N,ct,H):t.ph=0}function m(b,N,L,F){t.ph=(t.ph+N*Pe(.62,.85,Lt(F/3)))%1;let z=(at,V)=>{let et=vn(.38,.72,V)*(1-vn(.74,1,V)),ht=Math.sin(Lt((V-.72)/.28)*Math.PI);return[at*(.09+et*.26),ht*.075,.06-et*.3+(1-vn(0,.3,V))*.05,ht*.12,at*(.13+et*.27),at*et*.2]},H=t.ph,k=z(1,H),X=z(-1,(H+.5)%1),$=Math.sin((H+.03)*Math.PI*2),Z=Math.sin((H-.06)*Math.PI*2);for(let at=0;at<6;at++)b.sl[at]=Pe(b.sl[at],k[at],L),b.sr[at]=Pe(b.sr[at],X[at],L);let lt={hx:$*.12,c:.34-.1*Math.cos((H*2-.1)*Math.PI*2),fw:.56+.05*Math.cos(H*4*Math.PI),lx:$*.18,tw:$*.24,hw:-$*.1,hY:$*.05,hP:.08};for(let at in lt)b[at]=Pe(b[at],lt[at],L);g(b,[.33,-.26+Math.max(0,-Z)*.12,Pe(b.hl0[2],.12-Z*.34,L)],[.35,-.28+Math.max(0,Z)*.12,Pe(b.hr0[2],.1+Z*.32,L)]),b.pd=[[.12,-.62,-.8-Z*.1],[-.12,-.62,-.8+Z*.1]]}function y(b,N,L){let{P:F,world:z}=i,H=we(1,0,0).applyQuaternion(F.rot),k=et=>z.height(F.pos.x+H.x*et,F.pos.z+H.z*et)-F.pos.y-H.y*et,X=k(.16),$=k(-.15),Z=Math.atan2(X-$,.31),lt=vn(.42,.58,wn(L*.13+9,3.7))*2-1,at=Math.sin(L*1.5)*.5+.5,V=vn(.55,.75,wn(L*.17,8.1))-vn(.55,.75,wn(L*.17+30,8.1));b.c=.1+at*.012,b.hx=lt*.055,b.hl=lt*.09,b.lx=-lt*.12,b.hz=-.005,b.fw=.17+at*.025+Math.abs(V)*.04,b.hp=-.04,b.tw=V*.2-lt*.06,b.hY=V*.75+c(L*.3,5)*.3,b.hP=.06+c(L*.21,6)*.22,b.hR=-lt*.03,b.kl=lt<0?.12:-.02,b.kr=lt>0?-.12:.02,b.sl=[.16,X+.045,.03,0,.05,Z],b.sr=[-.15,$+.045,-.04,0,-.07,Z],g(b,[.3,-.11,.24],[.27,-.13,.2]),b.plant=[[.44,.3],[-.4,.17]],b.sw=[6,.8]}function _(b,N,L){let{P:F,G:z,inp:H,ttl:k}=i,X=F.wy||0,$=F.wx||0,Z=Lt(X/4.6,-1,1),lt=Math.abs(Z),at=z.air,V=k.t,et=Lt((at+V)/1.1,.35,1),ht=Lt(at/Math.max(at+V,.3)),nt=Math.sin(Lt((ht-.1)/.84)*Math.PI)**1.2,dt=(F.popped?1:.35)*(1-vn(.1,.36,at)),_t=Lt((F.tk[0]+F.tk[1])/2),vt=z.grab?1-vn(.06,.2,V):1-vn(.1,.36,V),re=we(0,1,0).applyQuaternion(F.rot).y,Wt=Lt(Math.abs($)/3)*(1-lt*.5),te=[Math.sin(L*3.3+1.2),Math.sin(L*4.1)];b.c=Pe(Pe(.1+(.3*nt+lt*.16+te[0]*.05)*et+.55*_t+Wt*.2,-.06,dt),.05,vt),b.fw=Pe(Pe(.06+.3*nt*et+_t*.55+Lt($*.05,-.12,.35)*(1-_t),.02,dt),.36,vt)+H.ry*.2,b.hz=Pe(-.03+.07*nt*(1-_t),.05,dt)-.03*vt,b.hp=Pe(-.1,.06,dt)-.12*_t,$<-1.5&&at<.4&&(b.fw-=.3*(1-at/.4)),b.tw=Z*.55*(1-vt*.8)-(F.wind||0)*.25-F.sh*.6+(1-lt)*et*(1-vt)*(.38*Math.cos(ht*4.4-.6)),b.hw=Z*.02+F.sh*.1,b.lx=Z*.34+te[1]*.06+(F.wz||0)*.06-(1-lt)*et*(1-vt)*.42*Math.sin(ht*4.4+.2),b.hl=Z*.12;{let ee=k.p.clone().sub(F.pos).add(we(0,-.9,0)).normalize().applyQuaternion(F.rot.clone().invert()),wt=Math.atan2(ee.x,ee.z),I=1-vn(1.35,2,Math.abs(wt));b.hY=Pe(Z-F.sh*.3,Lt(wt,-1.25,1.25),I*(lt>.25||vt>.2?1:.6)),b.hP=Pe(Wt>.3?Lt($*.2,-.75,.6):.12,Lt(Math.asin(Lt(-ee.y,-1,1))*.75,-.6,.75),re>.2?I:0),b.hR=-b.lx*.1}let B=F.sh*.95-Z*.3*(1-vt),Et=(.05+lt*.04+te[1]*.03)*et*(1-vt),Nt=nt*et*(1-vt)*(1-_t),Bt=H.ly*.26+(.12+.4*Nt)*(1-vt)-.1*vt;b.sl=[.09+vt*.03,.26*F.tk[0]*(1-F.tk[1]),Et-.26*Nt+.06*vt,Bt-Et*.6,B+.05,Z*.06],b.sr=[-.09-vt*.03,.26*F.tk[1]*(1-F.tk[0]),-Et-.3*Nt+.02*vt,Bt+Et*.8,B-.03,Z*.06],b.kl=-.04,b.kr=.04;let At=ee=>{let wt=ee>0?0:1,I=Lt(ee*Z),S=Lt(-ee*Z),Y=1-lt,K=wt?[.52,-.02,.2]:[.5,.26,.34],ct=Math.cos(ht*5.2+(wt?2.5:0)),G=Math.sin(ht*5.2+(wt?2.5:0)),ft=wt?[.24,-.42,.34]:[.28,-.34,.4],ut=wt?[.52,-.08,.22]:[.48,.04,.36];return[.5-S*.12+G*.05*Y+te[wt]*.03,(.05+ct*.24)*Y-I*.14+S*.32+te[1-wt]*.07,(.06-G*.3)*Y-I*.26+S*.3+te[wt]*.06].map((yt,Yt)=>Pe(Pe(Pe(yt,ft[Yt],_t*.85),K[Yt],dt),ut[Yt],vt*.85))};g(b,At(1),At(-1)),b.pd=[[.55,-.25,-.6],[-.65,-.35,-.35]],b.pk=3.4,b.hk=dt>.3?[11.5,.6]:[7.6,.5],at<.2&&(b.ck=[30,.8]),z.grab&&M(b,L)}function M(b,N){let{G:L,sk:F}=i;if(F.bd){Object.assign(b,vf[L.grab.s>0?"L":"R"][L.grab.g],{abs:1,c:1.05});return}let z=vM[L.grab.g],H=L.grab.s<0,k=H?1:0;H&&(z=yM(z)),b.c=1.04,b.fw=z.fw,b.lx=z.lx||0,b.tw=z.tw||0,b.hw=0,b.hz=z.hz||0,b.hy=z.hy||0,b.hp=-.1,b.sl=z.sl.slice(),b.sr=z.sr.slice();for(let Z=0;Z<7;Z++){let lt=d(b),at=u(lt,k).distanceTo(f(z.at[0]?b.sr:b.sl,z.at))-.47;if(at<.005)break;b.sl[1]+=at*.55,b.sr[1]+=at*.5,L.grab.g!="method"&&(b.fw=Math.min(1.5,b.fw+at*.5)),b.lx+=(H?-1:1)*at*(z.at2?0:.5)}b.at=[],b.at[k]=z.at,z.at2&&(b.at[1-k]=z.at2);let X=z.f||[.5,.3,0],$=[X[0],X[1]+Math.sin(N*3.7)*.05,X[2]+Math.cos(N*3.1)*.05];H?b.hl0=$:b.hr0=$,b.hY=(H?-1:1)*.35+b.tw*.6,b.hP=Lt(b.fw*.45,0,.6),b.pd=[[.5,.1,-1],[-.5,.1,-1]],b.pk=5,b.el=[.4,.4,0],b.er=[-.4,.4,0]}function A(b,N,L){let{P:F}=i,z=Qa(F.yaw-Math.atan2(F.vel.x,F.vel.z)),H=Math.cos(z),k=Math.sin(z),X=Math.abs(k),$=Lt(F.bx||0,-1.15,1.15),Z=Lt($+Lt(F.bxv||0,-2.5,2.5)*.16,-1.2,1.2),lt=Lt(Math.abs(Z)-.25,0,.9),at=F.arm==1&&F.low||0,V=F.wind||0,et=F.rs||0,ht=c(L*.9,1),nt=c(L*.8,2);b.c=.36+X*.06+at*.6+lt*.22,b.fw=.34+X*.08+at*.35+Z*k*.62+lt*.1,b.lx=Z*H*1.25+ht*.1,b.hx=-Z*H*.13,b.hz=-.02-Z*k*.12,b.hl=Z*H*.16,b.hp=-.06;let dt=-z;b.tw=Lt(dt,-1.5,1.5)*.5*(Math.abs(z)>2.2?.5:1)-V*.7+Lt(et*.09,-.5,.5),b.hw=Lt(dt,-1.5,1.5)*.12,b.hY=Math.abs(dt)>2.2?1.7*Math.sign(dt||1):Lt(dt,-1.35,1.35),b.hP=.3,b.hR=Z*H*.2;let _t=Pe(.105,.17,X);b.sl=[_t,0,.03*H,0,.03,0],b.sr=[-_t,0,-.03*H,0,-.05,0],b.kl=.12*X,b.kr=-.12*X;let vt=-Math.sign(k||1),re=Wt=>{let te=Wt>0?0:1,B=X*(vt*Wt>0?1:0),Et=X-B,Nt=L*10.5+(te?2.3:0);return[.56+B*.02-Et*.04+lt*.06,.02+(te?-.05:.06)+B*.08+Et*.14-Wt*Z*H*.52+Math.abs(Z)*X*.24+(te?ht:nt)*.16+Math.sin(Nt)*.26*lt,.12+B*.08-Et*.06-Z*k*.42+Wt*nt*.1+Math.cos(Nt)*.26*lt-at*.25]};g(b,re(1),re(-1)),b.pd=[[.75,-.5,-.3],[-.7,-.6,-.35]],b.pk=3.6,b.hk=[9,.5],t.want=-$*.17,t.tx=we(-k,0,H)}function w(b,N,L){let{P:F}=i,z=Math.sin(L*1.3)*.05;if(F.lift?.tb){Object.assign(b,{c:.18,fw:.02,hz:-.06,tw:.15,hY:.2+c(L*.3,5)*.8,hP:.05}),b.sl=[.13,0,.03,0,0,0],b.sr=[-.13,0,-.03,0,0,0],g(b,[.3,-.12,.3],[.32,-.34,.2]),b.pd=[[.1,-.5,-.9],[-.1,-.5,-.9]];return}Object.assign(b,{c:.92,hz:-.12,hy:.06,hp:-.05,lx:.12}),b.fw=.1+c(L*.25,3)*.12,b.tw=.1+c(L*.2,4)*.3,b.hY=c(L*.22,5)*1.8,b.hP=.12+c(L*.3,6)*.4,b.sl=[.17,.02,.24,.14+z,.05,0],b.sr=[-.15,.03,.2,.08-z*.7,-.08,0],g(b,[.24,-.36,.3],[.44,-.16,.16]),b.pd=[[.1,-.5,.7],[.35,-.4,.7]]}function C(b){let{P:N,sk:L}=i,F=L.bd?MM:_M,z=0;for(;z<F.length-1&&N.ut>=F[z+1][0];)z++;let H=F[z][1],k=F[Math.min(F.length-1,z+1)][1],X=z<F.length-1?vn(.35,1,(N.ut-F[z][0])/(F[z+1][0]-F[z][0])):0;for(let $ in k){let Z=H[$]??(Array.isArray(k[$])?k[$]:0);b[$]=Array.isArray(k[$])?k[$].map((lt,at)=>Pe(Z[at],lt,X)):Pe(Z,k[$],X)}b.abs=1,b.pd=[[.4,-.15,-1],[-.45,-.1,-1]]}function R(b,N){let{P:L,G:F,S:z,K:H,DM:k,rag:X,world:$,RP:Z,sk:lt,ttl:at}=i,V=L.vel.length(),et=z.state=="menu"&&!k.on,ht=Math.max(b,.001);if(L.st=="crash"&&X.on){lt.uf.value=Lt(V/20,.05,1),lt.bend(Lt(X.imp*.03,0,.3),Lt(X.imp*.03,0,.3),b),lt.drive(X),t.fresh=1,t.st="crash";return}(s.distanceTo(L.pos)>4||t.st=="still"!=et)&&(t.fresh=1),s.copy(L.pos);let nt=et?"still":L.st,dt=t.st;t.st=nt,a=Math.max(1,Math.ceil(b*240)),o=b/a,t.fresh&&(e.copy(L.vel),t.d=t.dv=t.lift=t.tip=t.sl=t.gk=0,t.roll=L.tilt||0,t.ab.t=9);let _t=L.vel.clone().sub(e).clampLength(0,14);e.copy(L.vel);let vt=nt=="ground"||nt=="rail",re=nt=="rail"?xM:L.n,Wt=vt&&!et?Lt(_t.dot(re),-5,9):0;t.wob=vt?Math.min(1,Math.max((L.wob||0)*1.6,Lt((Math.abs(L.bf||0)-.4)*1.7),Lt((L.imb||0)*2.6))):0,t.tone=Pe(t.tone,(.7+.3*H.brace)*(1-.4*t.wob),t.fresh?1:Qs(8,b));let te=Math.sqrt(Lt(t.tone,.3,1.4));t.dv+=Wt*.9;{let rt=Math.abs(L.tilt||0);nt=="ground"&&dt=="ground"&&(t.dv+=Lt(rt-(t.at0??rt),-.2,.2)*1.4),t.at0=rt}{let rt=vt?7.6*te:20,gt=vt?.56:1;for(let kt=0;kt<a;kt++)t.dv+=(-t.d*rt*rt-2*gt*rt*t.dv)*o,t.d+=t.dv*o}let B=t.d>0?K0(t.d,.4):K0(t.d,.12);{let rt=Math.asin(Lt(we(0,0,1).applyQuaternion(L.rot).y,-1,1));t.sp0=t.fresh?rt:Pe(t.sp0,rt,Qs(1.6,b)),t.sl=vt?Lt(t.sp0-rt,-.5,.5):0}if(t.ab.t+=b,nt=="ground"&&dt=="air"&&F.air>.3&&!t.fresh){let rt=Math.abs(L.wy)>1?Math.sign(L.wy):t.ab.s=-t.ab.s;t.ab={t:0,s:rt,k:Lt(.35+Wt*.09,0,1)}}let Et={c:.2,fw:.3,lx:0,tw:0,hx:0,hy:0,hz:0,hp:0,hw:0,hl:0,hY:0,hP:0,hR:0,kl:0,kr:0};t.want=0,et?y(Et,b,N):nt=="ground"?x(Et,b,N):nt=="air"?_(Et,b,N):nt=="rail"?A(Et,b,N):nt=="lift"?w(Et,b,N):C(Et),Et.sl||=[.13,0,0,0,0,0],Et.sr||=[-.13,0,0,0,0,0];let Nt=L.rot.clone();t.roll=et?0:vt?Pe(t.roll,(L.tilt||0)*(L.stop>.2?.5:1),Qs(nt=="rail"?9:40,b)):t.roll*Math.exp(-5*b),t.tip=Pe(t.tip,t.want,Qs(10,b)),Math.abs(t.tip)>.001&&t.tx&&Nt.multiply(new pe().setFromAxisAngle(t.tx,t.tip)),Math.abs(t.roll)>1e-4&&Nt.multiply(new pe().setFromAxisAngle(we(0,0,1),t.roll));let Bt=Nt.clone().invert(),At=n.clone().invert().multiply(Nt);At.w<0&&At.set(-At.x,-At.y,-At.z,-At.w),n.copy(Nt);let ee=r.clone();r.set(At.x,At.y,At.z).multiplyScalar(t.fresh?0:2/ht).clampLength(0,9);let wt=t.fresh?we():r.clone().sub(ee).clampLength(0,4),I=_t.clone().applyQuaternion(Bt);if(!et&&nt!="up"&&t.s.fw){let rt=d({...Et,c:t.s.c.x,fw:t.s.fw.x,tw:t.s.tw.x,lx:t.s.lx.x}),gt=rt.C.sub(rt.H).add(we(0,.2,0).applyQuaternion(rt.tq)),kt=gt.clone().cross(I.clone().negate()).divideScalar(.19),zt=nt=="air"?.12:.34;h("fw",Lt(kt.x*zt,-4,4)),h("lx",Lt(-2*kt.z*zt*.8,-4,4)),h("tw",Lt(kt.y*zt-(vt?wt.y*.35:0),-3,3)),h("hP",Lt(kt.x*zt*.5,-2,2)),nt=="air"&&(h("sl4",-wt.y*.5),h("sr4",-wt.y*.42),h("sl3",-wt.x*.2),h("sr3",-wt.x*.24))}if(nt=="ground"&&dt=="air"&&lt.fv&&(lt.fv.x+=Wt*.9,lt.fv.y+=Wt*.7),nt=="air"&&dt=="ground"&&L.popped&&!t.fresh){h("c",-7),h("fw",-1.2);for(let rt=0;rt<2;rt++)t.hv[rt].y+=rt?1.2:2.6,t.hv[rt].z+=rt?2.2:3}L.lk=0;let S={};for(let rt in Q0){let gt=rt=="c"&&Et.ck||Et.sw||Q0[rt];S[rt]=l(rt,Et[rt]||0,gt[0]*te,gt[1])}S.c=Lt(S.c+B/.46,-.1,1.16),S.fw+=l("ff",vt?Lt(B,0,.4)*1.5:0,vt?7:6,vt?.6:.9);let Y=vt?[34,.9]:nt=="up"?[9,.9]:[11,.55];for(let rt of["sl","sr"])S[rt]=Et[rt].map((gt,kt)=>l(rt+kt,gt,Y[0]*(rt=="sr"?.9:1),Y[1]));let K=Z.clone();if(nt=="air"){let rt=1-Math.exp(-F.air*5);t.lift=Pe(t.lift,Lt(S.c,0,1.1)*.34*vn(0,.28,at.t),Qs(8,b)),K.add(we(0,.92*rt,0)).sub(we(0,.92*rt-t.lift,0).applyQuaternion(L.rot)),at.t<.25&&K.lerp(Z,1-at.t/.25)}else t.lift=Pe(t.lift,0,Qs(20,b)),t.lift>.001&&K.add(we(0,t.lift,0).applyQuaternion(L.rot));lt.root.quaternion.copy(Nt),lt.root.position.copy(K);let ct=[0,0];if(nt=="ground"&&!lt.bd){let rt=we(0,1,0).applyQuaternion(Nt),gt=L.n.y/Math.max(.5,rt.dot(L.n)),kt=(zt,xe)=>{let O=we(zt[0],zt[1],zt[2]+xe).applyQuaternion(Nt).add(K);return Lt(($.height(O.x,O.z)+.012-O.y)*gt,-.03,.22)};for(let zt of[S.sl,S.sr]){let xe=kt(zt,.8),O=kt(zt,0),It=kt(zt,-.7),tt=Lt((xe-It)/1.5,-.12,.12),ot=1-Math.min(1,Math.abs(L.press));zt[1]+=O*ot,zt[3]-=tt*ot,ct[0]+=Lt((xe-O-tt*.8)/.41,-.05,.4)*ot/2,ct[1]+=Lt((It-O+tt*.7)/.29,-.05,.4)*ot/2}}let G=d(S),ft=sc(S.fw*.62,S.tw,S.lx*-.34),ut=[],yt=nt=="air"&&Et.at?1:0;t.gk=yt?Math.min(1,t.gk+b/.24):Math.max(0,t.gk-b/.16),yt&&(t.at=Et.at);for(let rt=0;rt<2;rt++){let gt=rt?-1:1,kt=rt?Et.hr0:Et.hl0,zt=[0,0,0],xe=Et.abs?we(...(rt?Et.R:Et.L)||[gt*.4,.8,.2]):we(kt[0]*gt,kt[1],kt[2]).applyQuaternion(ft).add(G.C),[O,It]=Et.sw||Et.hk||(rt?[8.4,.5]:[9.4,.46]),tt=O*te;(t.fresh||!t.h[rt])&&(t.h[rt]=xe.clone(),t.hv[rt]=we());let ot=t.h[rt],Rt=t.hv[rt],Dt=we();!et&&nt!="up"&&(Rt.addScaledVector(I,-.3),Rt.addScaledVector(wt.clone().cross(ot.clone().sub(G.C)),-.35),Dt.copy(r).cross(r.clone().cross(we(ot.x,0,ot.z))).multiplyScalar(-.45));for(let tn=0;tn<a;tn++)Rt.x+=((xe.x-ot.x)*tt*tt-2*It*tt*Rt.x+Dt.x)*o,Rt.y+=((xe.y-ot.y)*tt*tt-2*It*tt*Rt.y+Dt.y)*o,Rt.z+=((xe.z-ot.z)*tt*tt-2*It*tt*Rt.z+Dt.z)*o,ot.addScaledVector(Rt,o);let ne=ot.clone(),Oe=t.at&&t.at[rt];if(Oe&&t.gk>0){let tn=vn(0,1,t.gk),Si=f(Oe[0]?S.sr:S.sl,Oe);ne.lerp(Si,tn),ne.x+=gt*Math.sin(tn*Math.PI)*.12,yt&&tn>=1&&(ot.copy(Si),Rt.multiplyScalar(.5)),zt[0]=.02*gt*tn,zt[1]=-.03*tn,zt[2]=.05*tn}else{let tn=we(0,1,0).applyQuaternion(G.tq),Si=ne.clone().sub(G.H);Si.addScaledVector(tn,-Lt(Si.dot(tn),0,.62));let Us=Si.length();if(Us<.23&&ne.addScaledVector(Us>.001?Si.divideScalar(Us):we(gt,0,0),.23-Us),!Et.abs){let Ti=T(S,rt,G);E(ne,Ti[0],Ti[1],.14,gt)}zt[1]=Lt((ne.y-u(G,rt).y)*.35,-.02,.06)}let cn=u(G,rt,zt),Ee=ne.clone().sub(cn),Un=Ee.length();Un>.535&&ne.copy(cn).addScaledVector(Ee,.535/Un),ut[rt]=ne,S[rt?"cr":"cl"]=zt}S.el=(Et.el||[.1,.1,0]).map((rt,gt)=>l("el"+gt,rt,9,.8)),S.er=(Et.er||[-.1,.1,0]).map((rt,gt)=>l("er"+gt,rt,9,.8));let Yt=D(Et,S,G,ut,Nt,Bt,K,b);if(nt=="ground"||nt=="rail"||nt=="air"){let rt=nt=="ground"?L.press:0,gt=L.arm==1&&nt=="ground"&&L.low||0,kt=nt=="ground"?Math.abs(L.tilt||0)*.15+Lt(((L.N??H.grav)/H.grav-1)*.08,-.03,.2):nt=="rail"?-.03:0;lt.bend(kt*.7+ct[0]+Math.max(0,rt)*.42+gt*.04-Math.max(0,-rt)*.03,kt*.7+ct[1]+Math.max(0,-rt)*.46+gt*.03,b)}else lt.bend(0,0,b);lt.uf.value=Lt(V/24,.06,1.2);let pt=S.tw+Lt(S.hY-S.tw,-1.3,1.3),Ct=Lt(S.hP,S.fw-1.15,S.fw+.55),qt=lt.bd&&Et.abs&&nt!="up";if(lt.set($r.P({raw:1,...S,hY:void 0,head:pt-S.tw*.5,hpitch:Ct-S.fw*.32+.08,hroll:S.hR+S.lx*.2,L:qt?Et.L:ut[0].toArray(),R:qt?Et.R:ut[1].toArray(),abs:qt?1:0,pl:Yt[0],pr:Yt[1]}),1,b),t.e=S,t.fresh=0,nt=="up")lt.blend(vn(0,.65,L.ut),lt.bd?vn(0,.65,L.ut):vn(1.2,1.7,L.ut));else if(lt.sn&&(lt.sn=null),!et){let rt=lt.points(),gt=X.pre;X.pre={p:rt,v:gt&&gt.p.length==rt.length&&dt==nt?rt.map((kt,zt)=>kt.clone().sub(gt.p[zt]).divideScalar(ht)):null,t:N}}}function T(b,N,L){let F=N?-1:1,z=we(.095*F,0,0).applyQuaternion(L.hq).add(L.H),H=f(N?b.sr:b.sl,[0,0,.17,-.05]),k=H.clone().sub(z),X=Math.min(k.length(),(ja+xf)*.998),$=k.normalize(),Z=(ja*ja-xf*xf+X*X)/(2*X),lt=Math.sqrt(Math.max(0,ja*ja-Z*Z)),at=we(.18*F+(N?b.kr:b.kl),.15,1.6);return at.addScaledVector($,-at.dot($)).normalize(),[z,z.clone().addScaledVector($,Z).addScaledVector(at,lt),H]}function E(b,N,L,F,z){let H=L.clone().sub(N),k=Lt(b.clone().sub(N).dot(H)/(H.lengthSq()||1)),X=b.clone().sub(N).addScaledVector(H,-k),$=X.length();$>=F||(X.x+=z*.05,b.addScaledVector(X.normalize(),F-$))}function D(b,N,L,F,z,H,k,X){let{P:$,world:Z,sk:lt}=i,at=[];for(let V=0;V<2;V++){let et=V?-1:1,ht=F[V].clone().applyQuaternion(z).add(k),nt=we(...b.pd?b.pd[V]:[.18*et,-.55,-.8]).normalize().applyQuaternion(z);(t.fresh||!t.p[V])&&(t.p[V]=nt.clone(),t.pw[V]=we(),t.hw[V]=ht.clone(),t.hvw[V]=$.vel.clone());let dt=t.p[V],_t=t.pw[V],vt=ht.clone().sub(t.hw[V]).divideScalar(Math.max(X,.001)),re=vt.clone().sub(t.hvw[V]).clampLength(0,2.2);if(t.hw[V].copy(ht),t.hvw[V].copy(vt),b.plant&&!lt.bd){let B=we(b.plant[V][0],0,b.plant[V][1]).applyQuaternion(z).add(k);B.y=Z.height(B.x,B.z)+.02,dt.copy(B.sub(ht).normalize()),_t.set(0,0,0)}else{_t.addScaledVector(re,-.7);let B=b.pk||6.5,Et=we();for(let Bt=0;Bt<a;Bt++)Et.copy(nt).sub(dt).multiplyScalar(B*B),Et.y-=6.7,Et.addScaledVector(dt,-Et.dot(dt)).addScaledVector(_t,-.64*B),_t.addScaledVector(Et,o),_t.addScaledVector(dt,-_t.dot(dt)).clampLength(0,9),dt.addScaledVector(_t,o).normalize();let Nt=Z.height(ht.x+dt.x*Kr,ht.z+dt.z*Kr)+.04;if(ht.y+dt.y*Kr<Nt){let Bt=Lt((Nt-ht.y)/Kr,-.98,.9),At=Math.sqrt(1-Bt*Bt)/(Math.hypot(dt.x,dt.z)||1);dt.set(dt.x*At,Bt,dt.z*At),_t.y<0&&(_t.y*=-.15)}}let Wt=dt.clone().applyQuaternion(H),te=T(N,V,L);for(let B of[.35,.6,.85]){let Et=F[V].clone().addScaledVector(Wt,B*Kr),Nt=Et.clone();E(Et,te[0],te[1],.13,et),E(Et,te[1],te[2],.11,et),Et.x*et<.1&&Et.y<.75&&(Et.x=et*.1),Wt.addScaledVector(Et.sub(Nt),1/(B*Kr)).normalize()}at[V]=Wt.toArray()}return at}return R.M=t,R}var pn=(i,t,e,n)=>({k:"jump",x:i,z:t,a:e,R:+(n.v*n.v/10).toFixed(1),h:0,...n}),bi=(i,t,e,n,s,r,a)=>{let o=Math.min(24,Math.max(13,Math.atan(1.9*n/e)*43)),l=Math.tan(o/57.3),h=s*1.1,c=Math.sqrt(9.81*h*h/(2*Math.cos(o/57.3)**2*(h*l+.6+s*.06)));return pn(i,t,0,{v:+c.toFixed(1),th:+o.toFixed(1),T:s,ld:27+s*.2,Ld:r,w:a+1,H:n*.8})},Gt=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),hi=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),ni={cloudline:{n:"Cloudline Park",d:"Three lines, one creek, one pipe",time:"cycle",crags:[[-116,48,24,34,17,1],[104,66,26,30,19,-1],[-148,-168,18,40,12,1],[-122,-14,14,24,9,1],[92,152,18,36,11,-1],[-112,208,20,34,12,1],[168,-250,16,60,9,-1],[-168,-330,18,60,9,1],[116,300,22,40,12,-1],[-118,340,18,30,8,1]],rocks:[[3,-45,-322,1.2,1.1,.4],[2,-41,-290,3.3,1.5,.35],[3,17,-306,.4,1.3,.35],[2,-44,-160,5.1,1.7,.35],[3,-38,-138,2.2,1,.4],[3,25,-104,4,1.4,.35],[2,-34,156,1,1.9,.35],[3,-31,128,2.8,1.2,.4],[2,75,-58,2,1.6,.4],[3,-76,288,.7,1.7,.3],[2,24,270,3.9,1.3,.35]],sc:[pn(-18,-330,0,{v:16.8,th:22,T:22,ld:35,Ld:36,w:11,H:5}),pn(5,-190,.09,{v:15.4,th:19,T:17,ld:33.5,Ld:30,w:10,H:3.8}),pn(-14,-36,-.09,{v:16.4,th:21,T:20.5,ld:35,Ld:34,w:11,H:4.8}),pn(12,205,0,{v:17.4,th:23,T:24,ld:36,Ld:40,w:12,H:5.6}),pn(-70,-370,0,{v:13.2,th:17,T:12,ld:31,Ld:22,w:8,H:1.8}),pn(-77,-286,-.04,{v:13.4,th:18,T:12.5,ld:32,Ld:22,w:8,H:1.6}),pn(-62,-203,.11,{v:13.8,th:17,T:13.5,ld:32,Ld:24,w:9,H:2}),pn(-70,-28,.02,{v:14.2,th:18,T:14,ld:32,Ld:25,w:9,H:2.2}),pn(-56,180,.03,{v:14.6,th:19,T:14.5,ld:32.5,Ld:26,w:9,H:2.4}),pn(-112,-385,0,{v:10.6,th:14,T:7,ld:28,Ld:14,w:7,H:.9}),pn(-111,-276,.02,{v:10,th:15,T:5.5,ld:28,Ld:12,w:5.5,H:.5}),pn(-93,-146,-.05,{v:10.6,th:16,T:6,ld:29,Ld:13,w:5.5,H:.5}),pn(50,-330,.02,{v:9,th:3,R:40,T:13,ld:22,Ld:18,w:24,H:.8,step:1}),pn(45,-128,.06,{v:9,th:3,R:40,T:14,ld:23,Ld:18,w:20,H:.8,step:1}),pn(40,84,.04,{v:9,th:3,R:40,T:13,ld:24,Ld:18,w:18,H:1,step:1}),pn(-41,-112,-.42,{v:9.5,th:19,T:4.5,ld:32,Ld:13,w:5,H:1.6}),pn(27,-52,.36,{v:9.5,th:20,T:4.5,ld:32,Ld:13,w:5,H:1.6}),pn(-33,108,.3,{v:9.5,th:19,T:4.5,ld:32,Ld:13,w:5,H:1.5}),{k:"pipe",x:112,z0:-330,z1:-60},{k:"roller",x:105,z:-22,w:13,h:1.3,len:15,a:-.35},{k:"roller",x:98,z:-3,w:13,h:1.4,len:15,a:-.42},{k:"roller",x:89,z:16,w:12,h:1.5,len:16,a:-.45},{k:"bank",h:3.2,w:11,p:[[28,-152],[34,-132],[35,-112],[30,-94],[21,-80]]},{k:"bank",h:3,w:10,p:[[-84,8],[-82,26],[-76,44],[-66,60],[-54,72]]},{k:"bank",h:3.4,w:12,p:[[64,232],[66,256],[62,280],[53,302],[40,320]]},{k:"bank",h:3,w:11,p:[[-80,236],[-80,262],[-73,288],[-60,310]]},{k:"dome",x:-36,z:352,r:17,h:3.2},{k:"cone",x:32,z:372,r:11,h:3},{k:"dome",x:0,z:418,r:20,h:2.6}],rails:[Gt("box",38,-404,9,{a:.03}),Gt("rail",55,-396,11,{a:.05}),Gt("flatdown",43,-326,17,{a:.02,fit:[0,9.4,17]}),Gt("kink",56,-324,18,{a:0,fit:[0,7.4,13,18]}),Gt("rainbow",45,-262,13,{A:1.9,a:-.1}),Gt("rail",33,-212,22,{a:.05}),Gt("box",60,-196,10,{a:-.06}),Gt("flatdown",40,-125,17,{a:.06,fit:[0,11,17]}),Gt("ledge",53,-124,12,{a:.06}),Gt("s",54,-70,16,{a:-.04}),Gt("up",39,-34,13,{a:.03}),Gt("kink",47,12,21,{a:-.05}),Gt("flatdown",36,88,17,{a:.04,fit:[0,9,17]}),Gt("rainbow",49,86,12,{A:1.4,a:.1}),Gt("rail",44,156,20,{a:0}),Gt("box",58,172,11,{a:.05}),Gt("flatdown",-90,-199,18,{a:.1,fit:[0,7,18]}),Gt("rail",-52,62,15,{a:.1}),Gt("rainbow",14,318,16,{A:2.3,a:-.08}),Gt("kink",-14,322,18,{a:.06}),Gt("box",-58,352,12,{a:.22}),Gt("rail",8,366,18,{a:-.03}),Gt("ledge",52,346,12,{a:-.2})],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["Big line",-18,-425,56],["Rail line",46,-440,30],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[-36,-398],[-92,-398],[10,-352],[-46,-350],[-92,-322],[28,-350],[70,-346],[96,-300],[96,-212],[96,-124],[-30,-222],[26,-200],[-88,-214],[22,-168],[66,-140],[-52,-128],[64,-72],[-34,-44],[12,-22],[-88,-44],[32,-4],[62,14],[-36,34],[24,72],[58,98],[-66,72],[-10,118],[30,158],[-30,190],[32,226],[-76,172],[62,196],[-34,250],[40,294],[-50,312],[30,346],[-22,386],[54,392]],nets:[[[-29,-330],[-30,-312],[-31,-300]],[[-140,-300],[-142,-270],[-139,-240],[-134,-214],[-128,-190]],[[-104,-10],[-97,10],[-92,28],[-88,48],[-86,66]],[[93,30],[84,46],[80,64],[78,84]],[[25,200],[26,220],[26,238]]],b:[[-140,-462,9,6.5,.12,3.4],[137,446,8,6,-.1,3.2],[-128,456,15,9,.22,4.2]]},crown:{n:"Crown Slopestyle",d:"Contest course: rails, giant kickers, pipe finish",time:"teal",sc:[...[-215,-55,110].flatMap(i=>[bi(-40,i,11,2.9,15,29,9),bi(2,i,16,4.4,23,40,11),bi(48,i,19,5.5,30,48,12)]),{k:"pipe",x:0,z0:275,z1:500},{k:"cone",x:-52,z:235,r:11,h:4},{k:"cone",x:54,z:240,r:11,h:4}],rails:[Gt("flatdown",-36,-455,16),Gt("rainbow",0,-455,18,{A:2.4}),Gt("kink",36,-455,19),Gt("box",-18,-455,14),Gt("rail",18,-455,16),Gt("up",-36,-385,17),Gt("s",0,-385,20),Gt("flatdown",36,-385,18),Gt("ledge",18,-385,15),Gt("rail",-18,-385,18),Gt("kink",-36,-318,24),Gt("rail",0,-318,26),Gt("rainbow",36,-318,22,{A:3.2}),Gt("box",18,-318,16,{h:.75}),Gt("log",-18,-318,16)],spots:[["Course start",0,-505,30],["Kicker row, medium",-40,-275,52],["Kicker row, big",2,-285,64],["Kicker row, giant",48,-290,74],["Pipe finish",0,215,46]],lifts:[["chair_lift",[[-94,500],[-94,-510]]]],lamps:[-440,-340,-240,-130,-20,90,200,310,420].flatMap(i=>[[-72,i],[80,i+30]]),b:[[-60,-528,16,9,.1,5],[62,-532,14,9,-.15,5],[70,520,22,12,.1,6]]},ridge:{n:"Wolf Ridge",d:"Natural gully, spines, cliffs, tight trees",time:"violet",sc:[...hi(0,-420,7,140,(i,t,e)=>({k:"cliff",x:[-70,62,-64,78,-82,58,-70][e],z:t,w:[26,30,24,32,28,30,34][e],h:[2.8,3.8,4.6,5.2,3.6,6,7.2][e],run:22})),...hi(0,-470,22,46,(i,t,e)=>({k:"dome",x:(e%2?1:-1)*(58+Math.sin(e*2.7)*26),z:t+Math.cos(e*3.1)*12,r:5+e%3*1.8,h:1.6+e%4*.5}))],rails:[Gt("log",60,-380,14),Gt("log",-58,-150,17),Gt("log",64,90,18),Gt("log",-66,330,20)],spots:[["The gully",3,-575,34],["Spine face",70,-540,30],["Cliff bands",-70,-520,32],["Lower gully",27,60,40]],lifts:[["chair_lift",[[150,540],[150,-590]]]],lamps:[]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...hi(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...hi(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),bi(-60,-250,9,2.2,9,26,8),bi(58,60,11,2.8,12,32,9),bi(-50,260,12,3,14,34,9)],rails:[Gt("log",6,-330,13),Gt("log",-22,-90,16),Gt("log",30,170,15),Gt("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...hi(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...hi(0,-318,7,96,(i,t,e)=>[Gt("ledge",-5,t,11),Gt("ledge",6,t+3,9,{h:.75}),Gt("kink",-1,t+14,13)][e%3]),...hi(0,-300,6,110,(i,t,e)=>Gt(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:hi(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...hi(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...hi(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...hi(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.2,len:20})),bi(0,-300,8,1.8,9,20,8),bi(0,-200,9,2.1,10,22,8),bi(0,-95,10,2.5,12,25,9),bi(0,30,12,3.1,15,30,10),bi(0,165,14,3.8,19,36,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...hi(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[Gt("rainbow",50,-330,12,{A:1.4}),Gt("rainbow",50,-265,15,{A:2}),Gt("box",50,-205,14),Gt("rainbow",48,-90,20,{A:3}),Gt("s",48,-20,20),Gt("rail",48,110,18),Gt("rainbow",46,170,24,{A:3.6}),Gt("kink",-62,60,18),Gt("flatdown",-62,120,15),Gt("box",-62,185,18),Gt("rail",-62,250,22),Gt("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var yn=(i,t=0,e=1)=>i<t?t:i>e?e:i,Bi=(i,t,e)=>i+(t-i)*e,ui=(i,t,e)=>(e=yn((e-i)/(t-i)),e*e*(3-2*e)),tm=i=>Math.atan2(Math.sin(i),Math.cos(i)),Es=Math.PI/180,rc=class{constructor(t=0){this.x=t,this.v=0}to(t,e,n,s=0){let r=this.x-t+s*n,a=this.v-s+e*r,o=Math.exp(-e*n);return this.x=t+(r+a*n)*o,this.v=s+(a-e*(r+a*n))*o,this.x}},to=[{n:"Follow",low:[2.6,10,5.5],high:[2.95,18.5,1],fov:69,off:1,gain:.55},{n:"Far",low:[5.4,14,4],high:[6,20,1],fov:58,off:1.3,gain:.6},{n:"Low",low:[2.3,3,8],high:[2.5,8,5],fov:80,off:1.1,gain:.8}],em=.92,ac=class{constructor(t,e,n){this.cam=t,this.w=e,this.o=n,this.s={};for(let s of["x","y","z","yaw","th","D","off","side","fov","roll","lift","push","dip","ny","nt","orb","aim","need"])this.s[s]=new rc;this.k={air:0,rail:0,fall:0,lift:0,slow:0},this.sd=1,this.near=[],this.nt=0,this.live=!1,this.hit=0}ahead(t,e,n,s,r,a){let o=l=>this.w.height(t+s*l,n+r*l)-e;return Math.atan((o(a*.5)*2+o(a))/(a*2))}feature(t,e,n,s,r){let a=yn(r*2.9,24,62),o=a*.45,l=0,h=0,c=0,d=0,u=(f,p,g)=>{let x=(f-t)*n+(p-e)*s,m=(f-t)*-s+(p-e)*n;if(x<1||x>a)return 0;let y=ui(a,o,x)*ui(1,4,x)*ui(g+5,g,Math.abs(m));return y>d&&(d=y,c=m),y};for(let f of this.w.rails||[])l=Math.max(l,u(f.pts[0][0],f.pts[0][2],1));for(let f of this.w.park?.sc||[])f.k=="jump"&&(h=Math.max(h,u(f.x,f.z,f.w/2)));return[l,h,c]}gather(t,e){let n=this.w,s=[];for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let h=n.cells?.get?.((Math.floor((t+n.hd)/128)+o)*64+Math.floor((e+n.hd)/128)+l);if(h?.a)for(let c=0;c<h.a.length;c+=4){let d=h.a[c]-t,u=h.a[c+2]-e;d*d+u*u<900&&s.push([h.a[c],h.a[c+2],yn(.5+h.a[c+3]*.1,.8,1.7),h.a[c+1]+h.a[c+3]])}}let r=t+1024>>5,a=e+1024>>5;for(let o=-1;o<2;o++)for(let l=-1;l<2;l++)for(let h of n.bl?.get?.((r+o)*4096+a+l)||[])h[3]>.5&&s.push([h[0],h[2],h[3]+.6,h[1]+h[3]]);for(let o of n.towers||[])Math.hypot(o[0]-t,o[2]-e)<30&&s.push([o[0],o[2],o[5]?3:.9,1e9]);for(let o of n.park?.lamps||[])Math.hypot(o[0]-t,o[1]-e)<30&&s.push([o[0],o[1],.75,1e9]);this.near=s}update(t,e){let n=this.s,s=Math.hypot(n.x.x-e.pos.x,n.y.x-em-e.pos.y,n.z.x-e.pos.z);if(!this.live||this.o.init&&s>1.4||s>9){this.live=!0,n.yaw.x=this.o.yaw,this.last=this.o.yaw,this.hold=null,this.nt=0,this.o.shake=this.hit=0;for(let r=0;r<4;r++)this.solve(20,e);for(let r of["dip","roll","orb"])n[r].x=n[r].v=0}this.o.init=0,t>0&&this.solve(t,e),this.place()}solve(t,e){let n=this.s,s=this.k,r=to[e.view]||to[0],{P:a,G:o,ttl:l,inp:h}=e,c=a.st,d=a.vel,u=e.rate,f=Math.hypot(d.x,d.z),p=d.length(),g=(K,ct,G)=>s[K]+=(ct-s[K])*(1-Math.exp(-G*t)),x=c=="air"?Math.min(l.t,3):0,m=c=="air"?o.air+x:0,y=g("air",c=="air"?ui(.25,.8,m):0,7),_=ui(.7,2.4,m),M=g("rail",c=="rail"?1:0,5),A=g("fall",c=="crash"||c=="up"?1:0,c=="crash"?4:1.6),w=g("lift",c=="lift"?1:0,2);this.o.yaw!==this.last&&(this.hold=this.o.yaw);let C=n.yaw.x;f>(c=="crash"?5:1.4)&&!a.pipe?(C=Math.atan2(d.x,d.z),this.hold=null):this.hold!=null&&(C=this.hold);let R=Bi(Bi(Bi(4.2,1.8,y),3.4,M),1.3,A)*(this.hold!=null?1:yn((f-.8)/5,.12,1));a.pipe&&(R=1.5);let T=c=="crash"?.5:1.1;n.yaw.to(n.yaw.x+yn(tm(C-n.yaw.x),-T,T),R,t);let E=n.yaw.x,D=Math.sin(E),b=Math.cos(E),N=e.pos,L=c=="crash"?.12:em,F=c=="ground"&&a.n?a.n.x*L:0,z=c=="ground"&&a.n?a.n.z*L:0,H=c=="ground"&&a.n?Math.max(.1,a.n.y)*L:L,k=c=="crash"?7:11;n.x.to(N.x+F,k,t,d.x*u),n.z.to(N.z+z,k,t,d.z*u),n.y.to(N.y+H,Bi(Bi(8,7,y),5,A),t,d.y*u);let X=f>1||c=="air"?Math.atan2(d.y,Math.max(f,3)):0,$=yn(f*.75,5,15),Z;if(c=="air"&&l.t<3){let K=Math.max(1.5,Math.hypot(l.p.x-N.x,l.p.z-N.z));Z=.5*X+.5*Math.atan2(l.p.y-N.y,K)}else Z=.4*X+.6*this.ahead(N.x,nm(this.w,N,c),N.z,D,b,$);let[lt,at,V]=c=="ground"?this.feature(N.x,N.z,D,b,f):[0,0,0],et=nm(this.w,N,c),ht=this.w.height(N.x+D*$,N.z+b*$),nt=this.w.height(N.x+D*$*2,N.z+b*$*2),dt=c=="ground"?ui(.06,.26,(2*ht-et-nt)/$):0,_t=n.need.to(Math.max(lt,at,dt,y,M,A,w),3,t),vt=[0,1,2].map(K=>Bi(r.low[K],r.high[K],_t)),re=yn(-(vt[1]+1.5*M+2*y*_+4*A+1*w)*Es+r.gain*Z,-46*Es,6*Es);n.th.to(re,Bi(3.4,2.6,Math.max(y,A)),t);let Wt=e.portrait?1.12:1,te=ui(3,26,p),B=.75*_*y*ui(.05,.6,x);n.D.to((vt[0]+.25*te*(1-A)+B+A*(.9*ui(2,10,p)-.25)+.5*w-.1*M)*Wt,3,t),n.aim.to(vt[2]*Es,3,t),n.fov.to(r.fov+5*te,1.6,t);let Et=yn(-n.yaw.v/Math.max(u,.2)*f*.12,-1,1);n.side.to(Et,2.4,t),c=="ground"&&Math.abs(n.side.x)>.3&&(this.sd=Math.sign(n.side.x)),lt>.3&&Math.abs(V)>.7&&Math.abs(n.side.x)<.3&&(this.sd=-Math.sign(V));let Nt=this.sd*(.56+.22*Math.max(lt,M,at*.8))*(1-.7*A)*(1-w)+.45*Et*(1-y);n.off.to(Nt*r.off,2.6,t),n.roll.to(yn(n.yaw.v/Math.max(u,.2)*f*.1,-1,1)*2*Es*(1-y)*(1-A),3,t),this.o.shake>0&&(this.hit=Math.min(2.8,this.hit+yn(this.o.shake,0,.5)*7),this.o.shake=0);let Bt=this.hit*(1-Math.exp(-22*t));this.hit-=Bt,n.dip.v-=Bt,n.dip.to(0,7.5,t);let At=c=="lift"||c=="crash"||c=="up"||g("slow",c=="ground"&&p<.9?1:0,3)>.7;n.ny.to(At?-(h?.rx||0)*1.5:0,4,t),n.nt.to(At?(h?.ry||0)*.35:0,4,t),n.orb.to(c=="crash"?-this.sd*.75:0,c=="crash"?1.7:1.1,t),(this.nt-=t)<=0&&(this.nt=.3,this.gather(N.x,N.z));let ee=this.eye(),wt=this.e,I=0,S=0;for(let K of[.45,.75,1,1.25]){let ct=n.x.x+(ee.x-n.x.x)*K+d.x*u*.12,G=n.z.x+(ee.z-n.z.x)*K+d.z*u*.12,ft=n.y.x+(ee.y-n.lift.x-n.y.x)*K,ut=this.w.height(ct,G)+.75*Math.min(1,K);I=Math.max(I,(ut-ft)/K)}n.lift.to(yn(I,0,5),I>n.lift.x?9:2.5,t);let Y=n.D.x;for(let K of this.near){if(K[3]<n.y.x)continue;let ct=K[0]-n.x.x,G=K[1]-n.z.x,ft=-(ct*wt.fx+G*wt.fz)/Y,ut=ct*wt.rx+G*wt.rz-n.push.x*yn(ft);if(ft<-2||ft>1.6)continue;let yt=ui(-2,0,ft)*ui(1.6,1.15,ft),Yt=K[2]-Math.abs(ut-n.off.x*yn(ft));if(Yt>0){let pt=-Math.sign(ut-n.off.x*yn(ft)||1)*Yt*yt;Math.abs(pt)>Math.abs(S)&&(S=pt)}}n.push.to(yn(S,-2.4,2.4),6,t),this.o.yaw=this.last=tm(E),n.yaw.x=this.o.yaw}eye(){let t=this.s,e=t.yaw.x+t.ny.x+t.orb.x,n=yn(t.th.x+t.nt.x,-1.2,.3),s=t.D.x,r=t.off.x+t.push.x,a={fx:Math.sin(e),fz:Math.cos(e)};return a.rx=-a.fz,a.rz=a.fx,this.e=a,this.t=n,(this.c||=new U).set(t.x.x-a.fx*Math.cos(n)*s+a.rx*r,t.y.x-Math.sin(n)*s+t.lift.x+t.dip.x,t.z.x-a.fz*Math.cos(n)*s+a.rz*r)}place(){let t=this.s,e=this.cam,n=this.eye(),s=this.e,r=this.w.height(n.x,n.z)+.35,a=.18,o=n.y-r;o<a&&(n.y=r+(o>-a?(o+a)*(o+a)/(4*a):0));let l=t.D.x,h=t.off.x+t.push.x,c=Math.atan2(h*.3,l),d=t.yaw.x+t.ny.x+t.orb.x+c,u=this.t+t.aim.x-Math.atan2(t.lift.x*.9,l);e.position.set(n.x,n.y+.1,n.z),e.up.set(0,1,0),e.lookAt(e.position.x+Math.sin(d)*Math.cos(u),e.position.y+Math.sin(u),e.position.z+Math.cos(d)*Math.cos(u)),e.rotateZ(t.roll.x),this.o.pos.copy(e.position),this.o.look.set(t.x.x,t.y.x,t.z.x),this.o.fov=bM(t.fov.x,e.aspect),e.fov=this.o.fov,e.updateProjectionMatrix()}},nm=(i,t,e)=>e=="rail"||e=="lift"?t.y:i.height(t.x,t.z),bM=(i,t)=>t>=1.4?i:yn(2*Math.atan(Math.tan(i*Es/2)*Math.sqrt(Math.min(1.4/t,2.2)))/Es,i,88);function im(i,t,e,n){let s=t.big,r=s&&i.park.sc.reduce((f,p)=>Math.hypot(p.x-t.x,p.z-t.l)<Math.hypot((f?.x??1e9)-t.x,(f?.z??1e9)-t.l)?p:f,null),a=r?.T??(t.big?12:0),o=r?.Ld??18,l=(r?.w??2)/2,h=s?["pan","under","ride"][e%3]:e%2?"dolly":"pan",c=s?a*.16:.9,d=[[t.l-9,1],[t.l,1.2],[t.l+a*.5+2,1+c],[t.l+a+5,1.2],[t.l+a+(s?o*.5:9),1],[t.l+a+(s?o:14),1]].map(([f,p])=>new U(t.x,(s&&f>t.l&&f<t.l+a?i.height(t.x,t.l-.4):i.height(t.x,f))+p,f));if(h=="ride"||h=="dolly")return{kind:h,side:Math.sign(n.x||1)};let u=null;for(let f of[-1,1])for(let p of[0,1,2,3])for(let g of h=="pan"&&s?[1.4,2.6,4,5.5,7]:[1.3,2.2,3.4]){let x=new U(t.x+f*(h=="under"?l+3.2+p:l+5+p*1.6),0,h=="under"?t.l+a+o*(.75+p*.12):t.l+(s?a*(.35+p*.15):4+p*2));x.y=i.height(x.x,x.z)+g;let m=-g*.4-p*.1;for(let y of d)for(let _=.12;_<.95;_+=.12){let M=x.y+(y.y-x.y)*_,A=i.height(x.x+(y.x-x.x)*_,x.z+(y.z-x.z)*_);M<A+.25&&(m-=1.2)}(i.hitTree?.(x.x,x.y,x.z,3.5)||i.hitRock?.(x.x,x.y,x.z)||i.hitHouse?.(x.x,x.y,x.z))&&(m-=9);for(let y of i.rails||[])Math.hypot(y.pts[0][0]-x.x,y.pts[0][2]-x.z)<2.5&&(m-=2);m+=1.2*f*Math.sign(n.x||1),(!u||m>u.sc)&&(u={sc:m,p:x,kind:h})}return h=="under"&&(u.lip=d[1]),u}var oc=class{constructor(t,e){this.cam=t,this.w=e,this.s={};for(let n of["x","y","z","px","py","pz","fov"])this.s[n]=new rc}cut(t,e,n){this.q=t,this.first=!0,this.step(1e-4,e,n,1),this.first=!1}step(t,e,n,s,r=!0){let a=this.s,o=this.q,l=this.cam,h=this.first?60:1,c=this.first?.2:t,d=(w,C,R,T=0)=>{for(let E=0;E<h;E++)a[w].to(C,R,c,T);return a[w].x},u=o.p?o.p.distanceTo(e):4,f=Math.hypot(n.x,n.z)||1,p=Math.min(1.6,u*.07),g=o.lip?ui(o.lip.z-10,o.lip.z+1,e.z):1,x=o.lip||e,m=d("x",Bi(x.x,e.x+n.x/f*p,g),8,n.x*s*g),y=d("y",Bi(x.y,e.y+.95,g),5.5,n.y*s*g),_=d("z",Bi(x.z,e.z+n.z/f*p,g),8,n.z*s*g);if(o.kind=="dolly"){let w=n.x/f,C=n.z/f,R=d("px",e.x+w*1.5-C*o.side*3.7,4,n.x*s),T=d("pz",e.z+C*1.5+w*o.side*3.7,4,n.z*s);l.position.set(R,d("py",Math.max(e.y+.75,this.w.height(R,T)+.5),4,n.y*s),T)}else l.position.copy(o.p);let M=Math.max(2,Math.hypot(l.position.x-m,l.position.y-y,l.position.z-_)),A=(o.kind=="under"?.3:.34)*(r?1:.72);l.fov=d("fov",yn(2*Math.atan(1.7/A/2/M)/Es,15,56),2.2),l.up.set(0,1,0),l.lookAt(m,y,_),l.updateProjectionMatrix()}};function sm(i,t,e){let n=innerWidth,s=innerHeight;i.setViewOffset(n,s,t?-n*e:0,t?0:s*.2,n,s)}var Tt=i=>document.getElementById(i),mt=(i,t=0,e=1)=>i<t?t:i>e?e:i,ue=(i,t,e)=>i+(t-i)*e,jt=(i=0,t=0,e=0)=>new U(i,t,e),di=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),Ae=(i,t)=>1-Math.exp(-i*t),Me={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},Wn={day:{n:"Clear day",...Wl("day"),el:20,az:-44,sun:[1,.78,.58],si:5,amb:1,env:1,fog:1/15e3,sea:1/2400,ex:.8,night:0,wind:.3,snow:0},sunset:{n:"Golden evening",...Wl("gold"),el:11,az:20,sun:[1,.5,.3],si:4.4,amb:1,env:1,fog:1/11e3,sea:1/2e3,ex:.82,night:0,wind:.25,snow:0},night:{n:"Night",...Wl("night"),el:38,az:34,sun:[.52,.68,1],si:.05,amb:1,env:1,fog:1/9e3,sea:1/2400,ex:3.4,night:1,wind:.2,snow:0}},wM={teal:"day",violet:"sunset",haze:"sunset",storm:"day"},Sf={low:{hp:720,ms:4,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{hp:900,ms:4,sh:2048,near:260,nr:66,far:1500,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6},npc:3,soft:0},high:{hp:1080,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,hq:1},npc:5,soft:16},ultra:{hp:1600,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:18,hq:1},npc:6,soft:20}},pc=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),J={place:Me.get("park","cloudline"),spot:0,sky:null,q:Me.get("q",pc?"medium":"high"),look:{gear:0,...Zl[0],...Me.get("rider",{})},snd:Me.get("snd",!0),cam:Me.get("cam",0)%to.length,mus:Me.get("mus",!0),ov:Me.get("ov2",!1),state:"boot"};ni[J.place]||(J.place="cloudline");var pi=new URLSearchParams(location.search);pi.get("q")&&(J.q=pi.get("q"));pi.get("safe")&&(J.q="low");pi.get("sky")&&(J.sky=pi.get("sky"));pi.get("place")&&(J.place=pi.get("place"));var Ye={...Sf[J.q]||Sf.medium},ze=new dl({canvas:Tt("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});ze.shadowMap.enabled=!0;ze.shadowMap.type=Fu;ze.toneMapping=Ii;ze.outputColorSpace=Ts;ze.debug.checkShaderErrors=!1;W0(ze.domElement);var Ke=new Ra;Ke.fog=new pl(16777215,1e-5);var se=new bn(62,1,.12,6e4),Cn=new Fa(16777215,4);Cn.castShadow=!0;Cn.shadow.mapSize.set(Ye.sh,Ye.sh);var ro=34;Object.assign(Cn.shadow.camera,{left:-ro,right:ro,top:ro,bottom:-ro,near:1,far:420});Cn.shadow.bias=-4e-4;Cn.shadow.normalBias=.05;Cn.shadow.radius=2.2;Ke.add(Cn,Cn.target);var Xn=new Fa(16777215,0);Xn.castShadow=!0;Xn.shadow.mapSize.set(Ye.sh2,Ye.sh2);var lc=190;Object.assign(Xn.shadow.camera,{left:-lc,right:lc,top:lc,bottom:-lc,near:1,far:1100});Xn.shadow.bias=-9e-4;Xn.shadow.normalBias=.35;Xn.shadow.autoUpdate=!1;Xn.shadow.needsUpdate=!0;Ke.add(Xn,Xn.target);var Tf=jt(1e9,0,0);m0(Ye.soft);x0();var na=Qp(),_c=new he(new Cl(100,48,32),na);_c.frustumCulled=!1;_c.renderOrder=5;Ke.add(_c);var ia=t0(1400);Ke.add(ia);var it=new Ga(Ke,Ye);it.initTrees(ze);var ii=new Gl(Ke,Ye.spray),Is=new Ba(Ke),ra=new Ba(Ke),Xe=null,Vn=new Jl,Se=new Ql;Se.on=J.snd;Se.mus=J.mus;var SM=new hn(4,4,{type:Qn,samples:Ye.ms}),Yn=new Vl(ze,SM);Yn.renderToScreen=!0;var TM=new Hl(Ke,se);Yn.addPass(TM);var sa=null;if(Ye.L){for(let i of[Yn.renderTarget1,Yn.renderTarget2])i.depthTexture=new Nr(4,4,rs);sa=new Xl(se,Ye.L),sa.lights=[Cn,Xn],Yn.addPass(sa)}var Mc=new Wr(new Mt(256,256),.16,.5,1);Mc.enabled=!!Ye.bloom;Yn.addPass(Mc);var ho=new Gr({uniforms:{tDiffuse:{value:null},uEx:{value:1},uT:{value:0},uFl:{value:0},uPx:{value:new Mt(.001,.001)},uShp:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uT,uFl,uShp;uniform vec2 uPx;
void main(){vec3 c=texture2D(tDiffuse,u).rgb,a=texture2D(tDiffuse,u+vec2(uPx.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(uPx.x,0.)).rgb,e=texture2D(tDiffuse,u+vec2(0.,uPx.y)).rgb,f=texture2D(tDiffuse,u-vec2(0.,uPx.y)).rgb;
vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c-(a+b+e+f)*.25)*uShp,lo,hi)*uEx;
float l=dot(c,vec3(.2126,.7152,.0722));vec3 p=c*(1.+c*.10)/(1.+c),q=c*(1.+l*.10)/(1.+l);c=mix(q,p,smoothstep(.0,1.6,l)*.75+.25);
c=pow(max(c,0.),vec3(1.10));l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.08),0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/220.;gl_FragColor=vec4(c+uFl,1.);}`});Yn.addPass(ho);H0(Yn,ze);var fc=1,jr=null;function mo(){let i=innerWidth||2,t=innerHeight||2,e=devicePixelRatio||1,n=jr?jr[0]:Math.round(i*e),s=jr?jr[1]:Math.round(t*e),r=Math.min(1,Math.max(1080,Ye.hp)/Math.min(n,s)),a=Math.round(n*r),o=Math.round(s*r),l=Math.min(1,Ye.hp/Math.min(a,o))*fc,h=Math.round(a*l/2)*2,c=Math.round(o*l/2)*2,d=o/t,u=c/t;ze.setPixelRatio(1),(ze.domElement.width!=a||ze.domElement.height!=o)&&ze.setSize(a,o,!1),Yn._pixelRatio=1,Yn.setSize(h,c),se.aspect=i/t,se.updateProjectionMatrix(),ii.m.material.uniforms.uH.value=ia.material.uniforms.uH.value=t*u,ho.uniforms.uPx.value.set(1/(i*u),1/(t*u)),ho.uniforms.uShp.value=ue(.45,.12,mt((u/d-.6)/.4))}addEventListener("resize",()=>{jr=null,mo()});mo();try{new ResizeObserver(([i])=>{let t=i.devicePixelContentBoxSize?.[0],e=devicePixelRatio||1;!t||Math.abs(t.inlineSize-innerWidth*e)>3||Math.abs(t.blockSize-innerHeight*e)>3||(jr=[t.inlineSize,t.blockSize],mo())}).observe(ze.domElement,{box:"device-pixel-content-box"})}catch{}var AM=Ye.L?Ye.L.hq?5:3:2,Ls=new Il(16773336,0,60,.62,.65,1.4),Uf=Array.from({length:AM},()=>new Ll(16763274,0,46,1.5));Ls.visible=!1;Ke.add(Ls,Ls.target);for(let i of Uf)i.visible=!1,Ke.add(i);function EM(i){Ls.visible=!!i;for(let t of Uf)t.visible=!!i;Ls.intensity=60*mt(i*1.6),it.lampH&&(it.lampH.material.emissiveIntensity=9*i)}var yf=null,CM=new zr(ze),uo=Wn.day;for(let i in Wn)Wn[i].k=i;var ke={h:16.6,last:0,ev:0,busy:!1,w:null,sun:null},js=[[0,"night"],[5,"night"],[6.4,"sunset"],[8.4,"day"],[15.6,"day"],[17.6,"sunset"],[18.8,"sunset"],[20.2,"night"],[24,"night"]];function zf(i){let t=0;for(;t<js.length-2&&i>=js[t+1][0];)t++;let e=Wn[js[t][1]],n=Wn[js[t+1][1]],s=mt((i-js[t][0])/(js[t+1][0]-js[t][0])),r={};for(let h in e)r[h]=typeof e[h]=="number"?ue(e[h],n[h],s):Array.isArray(e[h])?e[h].map((c,d)=>ue(c,n[h][d],s)):(s<.5?e:n)[h];let a=i>5.3&&i<19.7,o=a?(i-5.3)/14.4:(i+4.3)%24/9.6,l=mt(Math.min(o,1-o)*(a?14:9));return r.el=Math.max(2.5,(a?43:46)*Math.sin(Math.PI*o)),r.az=a?ue(-98,64,o):ue(-60,70,o),r.sun=a?r.sun:Wn.night.sun,r.si=(a?4.3:Wn.night.si)*l*l*(3-2*l),r.night=a?mt(1-(r.el-1)/9)*.6*(i>12||i<7?1:0):1,r.t0=e.t0,r.t1=n.t0,r.tk=s,r.k="cycle",r}function go(i){if(i=wM[i]||i,i!="cycle"&&!Wn[i]&&(i="day"),J.sky=i,Me.set("sky",i),i=="cycle"){ke.sun=null,Af(zf(ke.h),"cycle",1);return}Af(Wn[i]||Wn.day,i,1)}function RM(i){if(J.sky!="cycle"||(ke.h=(ke.h+i*24/780)%24,(ke.last+=i)<.2))return;ke.last=0,Af(zf(ke.h),"cycle",0),(ke.ev+=.2)>4&&(ke.ev=0,xm());let t=Pt.uSun.value;ke.w&&!ke.busy&&(!ke.sun||ke.sun.angleTo(t)>.035)&&(ke.busy=!0,ke.sun=t.clone(),ke.w.postMessage({sun:t.toArray()}))}function PM(){if(!ke.w){try{ke.w=new Worker("bake.js")}catch{return}ke.w.onmessage=i=>{if(ke.busy=!1,J.sky!="cycle"||ke.id!=J.place)return;let{a:t,b:e}=i.data,n=it.M,s=it.Qd;for(let r=0,a=0;r<t.length;r++,a+=4)n[a+3]=t[r],s[a+1]=e[r];Pt.uMask.value.needsUpdate=!0,Pt.uNrm.value.needsUpdate=!0}}ke.id=J.place,ke.busy=!1,ke.w.postMessage({H:it.HS,N:it.N,S:it.S,n:it.q.gi})}function Af(i,t,e){uo=i;let n=i.el*Math.PI/180,s=i.az*Math.PI/180+Math.PI,r=i.si*i.sun[1];Pt.uSun.value.set(Math.sin(s)*Math.cos(n),Math.sin(n),-Math.cos(s)*Math.cos(n)).normalize(),Cn.color.setRGB(...i.sun),Cn.intensity=i.si,Pt.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.si/4),jp(na,i,i.amb);let a=Pt.uSH.value,o=h=>a[0].getComponent(h)*.886+a[1].getComponent(h)*1.023;Pt.uGnd.value.setRGB(...i.sun.map((h,c)=>.5*(h*i.si*Math.sin(n)+o(c))));let l=i.hs.map((h,c)=>Math.min(h,1.2+i.hz[c]));Pt.uFogSun.value.setRGB(...l),Ke.fog.color.setRGB(...i.hz),Ke.fog.density=i.fog,Pt.uSea.value.set(it.sea??-1e4,i.sea),Pt.uNight.value=i.night,Pt.uWind.value=i.wind,Pt.uCloud.value=0,EM(t=="cycle"?Math.max(.001,i.night):i.night),na.uniforms.fogColor.value.copy(Ke.fog.color),na.uniforms.uDisc.value=r>.5?1:.02,ho.uniforms.uEx.value=i.ex,Mc.enabled=!!Ye.bloom&&i.night>.4,e&&(Tf.x=1e9),ii.m.material.uniforms.uAmb.value.setRGB(o(0),o(1),o(2)).multiplyScalar(.27),ia.visible=i.snow>0||i.night>.4,ia.material.uniforms.uA.value=i.snow?1:.3,ia.material.uniforms.uCol.value.setRGB(...i.hz).multiplyScalar(i.night?2.5:1.1),e&&(xm(),it.H&&it.bakeSun(Pt.uSun.value))}function xm(){let i=uo,t=na.uniforms,e=t.uDisc.value;t.uDisc.value=0;let n=new Ra;n.add(new he(_c.geometry,na));let s=new he(new kr(90,32).rotateX(-Math.PI/2),new Ui({color:Pt.uGnd.value.clone().multiplyScalar(.5)}));s.position.y=-6,n.add(s),yf?.dispose(),yf=CM.fromScene(n,.02,.1,200),Ke.environment=yf.texture,Ke.environmentIntensity=i.env,t.uDisc.value=e}var Hn={grav:["Gravity",10.8,5,18,.1],slow:["Time scale",1,.2,1,.05],turn:["Turn speed",1,.5,1.8,.05],grip:["Edge hold",1,.4,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Balance help",.45,0,1,.05],tough:["Forgiving landings",1,.4,2.5,.05],mag:["Rail magnet",1,0,2,.05],brace:["Strength in a fall",1,0,2,.05]},rm=[["General",["grav","slow"]],["Skis",["turn","grip"]],["Jump",["pop","spin","flip"]],["Help",["land","tough","mag"]],["Ragdoll",["brace"]]],Ef={Realistic:{},Easy:{land:1,tough:1.35,mag:1.7,pop:1.1,spin:1.12,flip:1.1},"No assists":{land:0,tough:.85,mag:.35}},Vt=Object.fromEntries(Object.entries(Hn).map(([i,t])=>[i,t[1]]));if(Me.get("twv",0)!=9){for(let i of["tw5","pn5","mine5"])Me.set(i,null);Me.set("twv",9)}for(let[i,t]of Object.entries(Me.get("tw5",{})))Hn[i]&&(Vt[i]=t);var Gn=Me.get("pn5","Realistic"),v={pos:jt(),vel:jt(),yaw:0,rot:new pe,st:"ground",lean:0,slip:0,crouch:0,prev:jt(),n:jt(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},st={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},oe={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},_e=Vn.read(),aa=jt(0,1,0),xo=(i=v.rot)=>jt(0,0,1).applyQuaternion(i);function vo(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(v.yaw),o=Math.cos(v.yaw));let l=it.height(i,t),h=(l-it.height(i-a*r,t-o*r))/r,c=(it.height(i+o*.4,t-a*.4)-it.height(i-o*.4,t+a*.4))/.8;return{h:l,n:jt(-a*h-o*c,1,-o*h+a*c).normalize()}}function vm(i,t){let e=Math.sin(t),n=Math.cos(t);return jt(e,-(i.x*e+i.z*n)/Math.max(i.y,.2),n).normalize()}function la(i,t){let e=vm(i,t),n=i.clone().cross(e);return new pe().setFromRotationMatrix(new Ot().makeBasis(n,i,e))}function hs(){it.boot=1,it.warm(v.pos),it.boot=0}function qn(){let i=oe.sp/3.6;v.pos.set(oe.x,it.height(oe.x,oe.z),oe.z),v.prev.copy(v.pos),sn.copy(v.pos),v.yaw=oe.yaw+(oe.sw?Math.PI:0),v.vel.set(Math.sin(oe.yaw)*i,0,Math.cos(oe.yaw)*i),je.on=!1,Xe&&(Xe.sn=null,er(0)),v.st="ground",v.rail=null,v.n=vo(oe.x,oe.z,v.vel.x,v.vel.z).n,v.vel.addScaledVector(v.n,-v.vel.dot(v.n)).setLength(i),v.rot.copy(la(v.n,v.yaw)),v.bf=v.bfv=v.imb=v.cat=v.sv=v.wz=v.bx=v.bxv=0,v.N=Vt.grav,v.pp=null,v.lean=v.wind=v.sh=v.slip=v.press=v.wx=v.wy=v.tilt=v.tv=0,v.arm=v.held=v.low=0,ym(),st.butter=st.butT=0,st.line=[],Is.reset(),ra.reset(),Ue.yaw=oe.yaw,Ue.init=1,Wi("")}function ym(){v.ext=v.q=v.th=v.lb=v.lbv=v.ed=v.om=v.ov=v.stop=v.chg=v.lr=v.pw=v.pth=v.chk=v.kv=v.offr=v.wob=v.land=0,v.pend=null}var Cf=0;function wi(i,t=""){Tt("n1").textContent=i,Tt("n2").textContent=t,Tt("note").className="on",Cf=1.8}var ta=0;function Wi(i,t){let e=Tt("trick");if(!i){!t&&ta<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(ta=2.2,us.send({t:"trick",n:i,p:""}))}function Nf(i,t){try{if(Re&&Re.rumble)Re.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function _m(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();ii.emit(v.pos.x+Math.cos(n)*s*.5,v.pos.y+.05,v.pos.z+Math.sin(n)*s*.5,v.vel.x*.55+Math.cos(n)*s*3.4*t,v.vel.y*.3+(1+Math.random()*2.6)*t,v.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var je=new ic(it),IM=2.5;function bc(i="fall",t=0){if(v.st=="crash"||!Xe)return;let e=v.vel,n=e.length(),s=v.rot,r=jt(v.wx||0,v.wy||0,0).applyQuaternion(s),a=jt(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=aa.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(jt(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),v.st="crash",v.ct=0,v.rail=null,je.k=Vt.brace;let l=t+n*.45;je.start(Xe.points(),e,r,l>7/Math.max(.5,Vt.tough),Xe.bd),v.big=l>10,v.slo=0,er(0),v.pos.copy(je.p[0]),v.prev.copy(v.pos),v.pend&&(v.pend.r.ok=0,si&&(v.pend.r.w=si),us.send(v.pend.r),v.pend=null),Wi(si&&i!="solid"?"Bail: "+si.toLowerCase():"Bail",1),si="",st.grab=null;for(let h of[Is,ra])h.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0)}var ln={o:null,v:jt()};function er(i){if(i==0){ln.o&&(Ke.remove(ln.o),ln.o=null,Xe.hm.beanie.visible=J.look.head==0);return}if(ln.o||J.look.head!=0)return;let t=Xe.hm.beanie;t.updateWorldMatrix(!0,!1);let e=ln.o=new he(t.geometry,t.material);t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.castShadow=!0,Ke.add(e),t.visible=!1,ln.v.copy(je.vel).multiplyScalar(.7).add(jt(Math.random()*2-1,2.6,Math.random()*2-1)),ln.w=jt(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4)}function LM(i){let t=ln.o;if(!t||ln.v.lengthSq()<.01)return;ln.v.y-=9*i,ln.v.multiplyScalar(Math.exp(-.5*i)),t.position.addScaledVector(ln.v,i);let e=jt(0,.2,0).applyQuaternion(t.quaternion).add(t.position),n=it.height(e.x,e.z)+.07;e.y<n&&(t.position.y+=n-e.y,ln.v.y=Math.abs(ln.v.y)*.2,ln.v.multiplyScalar(Math.exp(-6*i)),ln.w.multiplyScalar(Math.exp(-7*i)),ln.v.length()<.25&&ln.v.set(0,0,0));let s=ln.w.length();s>.05&&t.quaternion.premultiply(new pe().setFromAxisAngle(ln.w.clone().divideScalar(s),s*i))}function Mm(){let i=je.p[0],t=it.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);Xe.snap(),je.on=!1,v.pos.set(i.x,it.height(i.x,i.z),i.z),v.prev.copy(v.pos),sn.copy(v.pos),v.yaw=e,v.st="up",v.ut=0,v.vel.set(0,0,0),v.n=vo(i.x,i.z,Math.sin(e),Math.cos(e)).n,v.rot.copy(la(v.n,e)),v.wind=v.sh=v.lean=v.wy=v.wx=v.press=v.bf=v.bfv=v.imb=v.cat=v.sv=v.tilt=v.tv=0,ym(),v.N=Vt.grav,v.pp=null,v.arm=2,Ue.yaw=e,Is.reset(),ra.reset()}var DM={safety:["Melon","Indy"],mute:["Mute","Stalefish"],japan:["Japan","Roast Beef"],nose:["Nose","Nose"],tail:["Tail","Tail"],blunt:["Nose Mute","Tail Indy"],method:["Method","Stale Tweak"],truck:["Rocket","Rocket"]},UM={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function zM(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function wc(){let i=st.nf>0&&Math.abs(st.spin)>1.4,t=Math.round(Math.abs(i?st.tot:st.spin)/Math.PI)*180,e=st.nf||0,n=["","","Double ","Triple ","Quad "][e]||"",s=[];e&&t>=180?s.push(`${n}${st.fd>0?"Rodeo":"Cork"} ${t}`):e?s.push(`${n}${st.flip>0?"Frontflip":"Backflip"}`):t&&s.push(`${st.spin>0?"Left":"Right"} ${t}`),st.shT>.35&&!t&&s.push("Shifty");let r=[...new Set(st.grabs)].map(a=>Xe.bd?DM[a][st.gs>0?0:1]:UM[a]);return r.length&&s.push(r.join(" to ")),s.length||s.push("Straight Air"),(st.sw?"Switch ":"")+s.join(" ")}var Je={I:[13,3.1],tuck:.5,check:1.4,spin:4.3,hold:.6,flip:3.6,drag:.0026,late:.16,trim:1.25,yaw:1.05,look:.8,cone:1.25},Ff=()=>.65*Math.max(v.tk[0],v.tk[1])+.35*Math.min(v.tk[0],v.tk[1]),ls={L:jt(),I:jt(13,3.1,13)};function bm(i){let t=i?0:mt(Ff()+(st.grab?.3:0)),e=1-(1-Je.tuck)*t;return ls.I.set(Je.I[0]*e,Je.I[1]*e*(i?1:ue(1,Je.check,v.chk||0)),Je.I[0]*e),ls.I}function Rf(){let i=bm(1);ls.L.set(v.wx*i.x,v.wy*i.y,(v.wz||0)*i.z).applyQuaternion(v.rot);let t=v.wy*i.y;if(Math.abs(t)>1&&v.st=="air"){let e=aa.clone().applyQuaternion(v.rot),n=e.clone().lerp(aa,.12).normalize();ls.L.addScaledVector(n,t).addScaledVector(e,-t)}}var kf=(i,t)=>mt((Math.sign(t)*i.lx-.08)*1.5);function fo(i=0){let t=v.vel,e=_e,n=v.st=="ground",s=n&&v.chg||0,r=Math.abs(s),a=Math.max(v.lr||0,kf(e,s)),o=n?(v.pw||0)*.78+mt((v.pth||0)*.35,-.4,.4):0,l=Math.sign(o)*Math.max(0,Math.abs(o)-.12)*1.14,h=.8+.2*i;st.sw=xo().dot(t)<0&&Math.hypot(t.x,t.z)>2,v.popped=i?1:0,st.air=0,st.spin=st.flip=st.tot=0,st.nf=0,st.inv=0,st.top=v.pos.y,st.grab=null,st.grabs=[],st.shT=0,v.chk=0;let c=mt((v.N-wm())/Math.max(7,t.length()),0,2)*ue(.42,.1,mt(Vt.land))*(st.sw?-1:1);v.wy=-s*Je.spin*ue(Je.hold,1,a)*Vt.spin*h+(n?(v.om||0)*(r>.2?.8:.25):0),v.chg=s*(1-a),v.wx=l*Je.flip*Vt.flip*h-c+(n?mt(v.bf||0,-.6,.6)*.45*(1-.5*mt(Vt.land)):0),v.wz=0,v.wx-=2.3*Vt.flip*mt((r-.3)*2.5)*mt((Math.sign(s)*e.lx-.1)*1.8)*mt((-e.ly-.12)*1.4),st.fd=v.wx,v.st="air",v.trm=jt(),Rf();for(let d of it.pipes||[]){let u=v.pos.x-d.x;v.pos.z>d.z0-10&&v.pos.z<d.z1+10&&Math.abs(u)>7.5&&Math.abs(u)<12.5&&t.y>1.5&&(t.x=-Math.sign(u)*(.35+t.y*.03),v.pipe=1)}}var wm=()=>Vt.grav*.97,si="",Cs={back:.66,front:.56,roll:.52,yaw:.74,hit:9,spin:8.5};function NM(i){let t=i.n,e=v.rot.clone().invert(),n=t.clone().applyQuaternion(e),s=-Math.atan2(n.z,n.y),r=Math.atan2(n.x,n.y),a=xo(),o=Math.hypot(v.vel.x,v.vel.z),l=Math.atan2(a.x,a.z),h=Math.atan2(v.vel.x,v.vel.z),c=di(l-h),d=Math.abs(c)>Math.PI/2,u=o>2.5?d?di(c+Math.PI):c:0,f=-v.vel.dot(t),p=Vt.tough*ue(.86,1.17,mt(Vt.land))*(v.pipe?1.7:1),g=1-.3*mt(Ff()+(st.grab?.6:0)),x=s*(d?-1:1),m=v.wy||0,y=st.air>.3||!!v.offr;v.pos.y=i.h;let _={t:"land",p:+(x*57.3).toFixed(0),r:+(r*57.3).toFixed(0),y:+(u*57.3).toFixed(0),i:+f.toFixed(1),a:+st.air.toFixed(2),h:+((st.top||0)-v.pos.y).toFixed(1),n:"",ok:1};st.rep=_;let M=0,A=0,w=0;if(y){let C=wc(),R=1.35-.35*it.piste(v.pos.x,v.pos.z),T=Math.max(0,f-4)/((Cs.hit*g*R-4)*p),E=[[Math.abs(x)/((x<0?Cs.back:Cs.front)*p),x<0?"Too far back":"Over the front"],[Math.abs(r)/(Cs.roll*p),"Leaning sideways"],[Math.abs(u)/(Cs.yaw*p)*mt(o/6),Math.abs(m)>1.2?Math.sign(u)==Math.sign(m)?"Over-rotated":"Under-rotated":"Skis sideways"],[T,"Landed too hard"],[Math.max(0,Math.abs(m)-3.5)/((Cs.spin-3.5)*p),"Still spinning"],[st.grab&&st.air>.6?.45:0,"Still holding the grab"]],D=1+.25*T+E[5][0]*.6;if(A=E[0][0]*D,w=Math.hypot(E[1][0],E[2][0],E[4][0])*D,M=Math.hypot(...E.map(b=>b[0])),E.sort((b,N)=>N[0]-b[0]),si=n.y<.3?"Landed upside down":E[0][1],_.n=C,_.e=+M.toFixed(2),_.w=M<.32?"Clean":{"Too far back":"Backseat","Over the front":"Weight forward","Leaning sideways":"Off balance"}[si]||(/rotated|Skis|spinning/.test(si)?"Skidded":/hard/.test(si)?"Heavy":"Off balance"),n.y<.3||Math.max(A,w)>1.7||T>1.25)return v.yaw=l,v.pend={r:_,t:0},bc(/rotated|sideways$/.test(si)?"edge":"fall",f*.6);Wi(C,1),st.tr=C,M<.6?us.send(_):v.pend={r:_,t:.8}}v.st="ground",v.offr=v.pipe=0,v.yaw=l,v.n=t,v.ext=y?0:(v.ext||0)*.5,v.land=mt(f/7.5,.05,1),v.lk=v.land*(st.air>.25?1:0),v.bf=mt(v.bf||0,-.3,.3)*.3+Math.sign(x)*A*.5,v.bfv=Math.sign(x)*A*1.75;{let C=Math.abs(r)/Cs.roll>Math.abs(u)/Cs.yaw?Math.sign(r):Math.sign(u)*(d?-1:1);v.lb=C*w*.5,v.lbv=C*w*1.75}v.th=mt(r+(v.tilt||0),-.9,.9)-(v.lb||0)*Am,v.tv=0,v.q=-f,v.sv=mt(m*.8,-5,5)*Math.min(1,st.air*1.6),v.N=wm()+f*4,v.ed=0,v.wob=M>.45?Math.min(M,1.2)*.8:0,y&&v.vel.multiplyScalar(1-.12*mt(M-.35)),st.air>.22&&(Se.hit(mt(f/10,.12,.9),220),_m(Math.round(mt(f*6,6,90)),mt(f/7,.4,1.4)),Nf(90+f*10,mt(f/11,.1,1)),Ue.shake=Math.max(Ue.shake,mt(f/20,0,.5))),y&&(v.wind=v.chg=v.pw=v.pth=v.lr=0),v.sh=0,st.grab=null}var fi={t:9,p:jt()},am=0;function FM(){let i=v.pos.clone(),t=v.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=Vt.grav*.08,i.y<it.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function Sm(){let i=v.pos,t=v.vel,e=Math.hypot(t.x,t.z),n=null;if(e>3)for(let s of it.rails){let r=s.pts[0],a=r[0]-i.x,o=r[2]-i.z;if(a*a+o*o>170)continue;let l=t.x/e,h=t.z/e,c=a*l+o*h,d=a*h-o*l,u=s.pts[1],f=Math.hypot(u[0]-r[0],u[2]-r[2]);c<.3||c>e*1.1||Math.abs(d)>.9||((u[0]-r[0])*l+(u[2]-r[2])*h)/f<.92||(!n||c<n.al)&&(n={al:c,la:d,h:e})}return n}function Tm(){if(v.vel.y>3.2)return!1;let i=v.pos;for(let t of it.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,h=(a[1]-r[1])/o,c=(a[2]-r[2])/o,d=(i.x-r[0])*l+(i.y-r[1])*h+(i.z-r[2])*c;if(d<-.25||d>o+.05)continue;let u=i.x-r[0]-l*d,f=i.y-r[1]-h*d,p=i.z-r[2]-c*d,g=Math.hypot(u,p),x=.22+t.w*.75+.12*Vt.mag;if(g>x||f<-.42||f>.2||v.vel.y>.9&&f>.02)continue;let m=v.vel.x*l+v.vel.y*h+v.vel.z*c;if(Math.abs(m)<1.2)continue;let y=t.cum[s-1]+d;if(m>0&&y>t.len-.7||m<0&&y<.7)continue;st.on=st.air>.35&&Math.abs(st.spin)>1.2?Math.round(Math.abs(st.spin)/(Math.PI/2))*90:0,v.st="rail",v.rail={r:t,s:mt(y,.02,t.len-.02),v:m,off:jt(u,f,p),h:null},st.railT=0,st.sws=0;let _=xo(),M=Math.atan2(l*Math.sign(m),c*Math.sign(m));v.yaw=Math.atan2(_.x,_.z),v.rel=di(v.yaw-M),v.rk=Math.round(v.rel/(Math.PI/2));let A=u*Math.cos(M)-p*Math.sin(M),w=v.vel.x*Math.cos(M)-v.vel.z*Math.sin(M);return v.bx=mt(-A/x*.4,-.45,.45),v.bxv=mt(-w*.5,-1.2,1.2),v.bal=Math.abs(v.bx),v.rs=mt(v.wy*.5,-3,3),v.ext=0,v.wind=v.chg=v.lr=0,Se.hit(.5,900),Nf(60,.4),!0}}return!1}function mc(){let i=(v.rk%4+4)%4;return(st.on?st.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(st.sws?`, ${st.sws>1?st.sws+" ":""}Switch-up`:"")}function kM(i,t){v.kv=i.hold?Math.min(1,(v.kv||0)+t/.14):0;let e=Math.max(i.lt,i.rt,v.kv);if(v.arm==2)return e<.06&&(v.arm=0),v.held=v.low=0,0;if(v.arm!=1){if(v.low=0,e<.04)return 0;v.arm=1,v.held=v.dep=0}if(v.held+=t,v.dep=Math.max(e,v.dep-1.5*t),v.low=e,e<.6*v.dep){let n=mt(v.dep)*(.4+.6*mt(v.held/.3));return v.arm=e<.06?0:2,v.low=0,Math.max(.08,n)}return e<.04&&(v.arm=v.low=0),0}var mn={edge:.05,rMin:6.5,aMax:14,lead:.06,lean:9.5,skid:.52,stop:1.3,follow:5.5,flat:.32,hard:1.55,soft:1.05,glide:.055,air:.0064,airLow:.0026,leg:11,damp:.8,push:80,give:.5},Am=.75,Em=5.2,Pf=(i,t,e,n,s)=>t+(i*Em+mt((e-i)*24-t*7,-n,n))*s,On=(i,t,e)=>(e=mt((e-i)/(t-i)),e*e*(3-2*e));function Cm(i,t){v.wind=ue(v.wind,i.rx*(.8+.5*Math.abs(v.chg||0)),Ae(11,t));let e=i.rx-(v.chg||0),n=i.rx*v.chg>=0&&Math.abs(i.rx)>Math.abs(v.chg);v.chg+=mt(e,-t/(n?.6:.22),t/(n?.6:.22));let s=Math.abs(v.chg)>.1?kf(i,v.chg):0;v.lr=Math.max(s,(v.lr||0)-t/.15),v.lr>=s&&s>.3&&(v.chg*=Math.exp(-1.6*s*t));let r=v.pw||0;v.pw=ue(r,i.ry,Ae(12,t)),v.pth=((v.pth||0)+v.pw-r)*Math.exp(-t/.25)}function BM(i,t,e){st.railT<.2&&(t=0);let n=v.pos,s=v.vel,r=Vt.grav,a=v.rail,o=a.r,l=y=>it.railAt(o,mt(y,0,o.len));st.railT+=e,Cm(i,e);let h=l(a.s),c=Math.sign(a.v);a.v+=(-h.d.y*r-c*.06*r)*e,a.s+=a.v*e,h=l(a.s),a.off.multiplyScalar(Math.exp(-11*e)),n.copy(h.p).add(a.off),s.copy(h.d).multiplyScalar(a.v);let d=l(a.s+.6).p.sub(l(a.s-.6).p).multiplyScalar(c),u=Math.atan2(d.x,d.z),f=a.h==null?0:di(u-a.h)/e;a.h=u,a.b=ue(a.b||0,f,Ae(12,e));let p=Math.abs(i.lx),g=mt((p-.38)/.62),x=Math.round((v.rel+.09*(v.rs||0))/(Math.PI/2));v.rs=ue(v.rs||0,-Math.sign(i.lx)*g*5.2-9*(1-g)*(1-g)*(v.rel-x*Math.PI/2),Ae(15,e)),v.rel+=v.rs*e,v.yaw=u+v.rel,x!=v.rk&&((x-v.rk)%4&&st.sws++,v.rk=x);{let y=Math.sign(i.lx)*mt(p/.38)*(1-g)*3.8+i.rx*2.2,_=1+2.4*mt(Vt.land);v.bxv=Pf(v.bx,v.bxv,0,_,e)+(y+.22*a.v*a.b*c+.12*v.rs)*e,v.bx+=v.bxv*e,v.bal=Math.abs(v.bx)}let m=aa.clone().addScaledVector(h.d,-h.d.y).normalize();if(v.rot.slerp(la(m,v.yaw),Ae(28,e)),v.crouch=ue(v.crouch,Math.max(.36,.1+.9*(v.low||0)),Ae(12,e)),v.tilt=v.th=0,v.bal>1){let y=Math.sign(v.bx),_=Math.hypot(s.x,s.z)||1,M=s.x,A=s.z;s.x-=A/_*y*1.3,s.z+=M/_*y*1.3,Wi(mc()+", lost balance",1),n.y+=.04,v.chg=0,fo(),v.wz=y*1.5,Rf(),v.rcd=.6,v.rail=null,v.offr=1;return}if(t||(a.v>0?a.s>=o.len:a.s<=0)||Math.abs(a.v)<.4){let y=mc(),_=v.rs;n.y+=.05,fo(t),t&&(s.y+=(.7+1.9*t)*Vt.pop),v.wy+=_*.8,Rf(),v.rail=null,v.rcd=.4,Wi(y,1)}}function OM(i,t,e){let n=v.pos,s=v.vel,r=Vt.grav;t&&st.air<Je.late&&!v.popped&&(s.y+=(.6+2.2*t)*Vt.pop*(1-(st.air/Je.late)**2),v.popped=1,Se.hit(.12+.2*t,500)),st.air+=e,st.top=Math.max(st.top,n.y),s.y-=r*e,s.multiplyScalar(1-Je.drag*s.length()*e),(am-=e)<0?(fi=FM(),am=.08):fi.t-=e;let a=zM(i);a&&st.air>.12?((!st.grab||st.grab.g!=a.g||st.grab.s!=a.s)&&(st.grab=a,st.gH=0,st.gs=a.s),st.gH+=e,st.gH>.2&&st.grabs[st.grabs.length-1]!=a.g&&st.grabs.push(a.g)):st.grab=null;let o=mt((-i.lx*i.rx-.08)*4),l=st.grab?0:1;v.sh=ue(v.sh,o*mt(i.lx-i.rx,-1.6,1.6)*.75,Ae(8,e)),o>.4&&(st.shT+=e),v.wind=ue(v.wind,i.rx,Ae(6,e));let h=l*Math.max(o,mt(i.rx*v.wy*.5));v.chk=ue(v.chk||0,h,Ae(10,e));let c=bm(),d=v.rot.clone().invert(),u=ls.L.clone().applyQuaternion(d);if(v.chg&&st.air<Je.late){let M=kf(i,v.chg)*(1-st.air/Je.late);M>0&&(u.y-=v.chg*M*(1-Je.hold)*Je.spin*Vt.spin*Je.I[1],v.chg*=1-M)}else v.chg=0;l&&(u.y-=i.rx*(i.rx*v.wy>0?4:1.6)*(1-o)*Vt.spin*c.y*e,u.x+=i.ry*(i.ry*v.wx<0?2.6:1.4)*Vt.flip*c.x*e),u.multiplyScalar(Math.exp(-(.03+.9*o)*e)),ls.L.copy(u).applyQuaternion(v.rot);let f=jt(u.x/c.x,u.y/c.y,u.z/c.z),p=it.grad(fi.p.x,fi.p.z,1.2),g=jt(-p[0],1,-p[1]).normalize(),x=Math.hypot(s.x,s.z)||1,m=jt();{let M=Vt.land*(.6+1.7*On(Je.look,Je.look-.4,fi.t))*(l?1:.6),A=g.clone().applyQuaternion(d),w=Math.acos(mt(A.y,-1,1)),C=On(Je.cone,Je.cone-.3,w)*On(2.6,1.6,Math.abs(f.x))*mt(1.4-3*Math.abs(i.ry)),R=Math.hypot(A.x,A.z)||1;m.x=(A.z/R*w*3.2-f.x)*C,m.z=(-A.x/R*w*3.2-f.z)*C;let T=xo(),E=di(Math.atan2(T.x,T.z)-Math.atan2(s.x,s.z)),D=Math.abs(E)>Math.PI/2?di(E+Math.PI):E;A.y>.5&&(m.y=(-D*3.2-f.y)*On(.95,.6,Math.abs(D))*On(2.8,1.8,Math.abs(f.y))*mt(1.4-3*Math.abs(i.rx))*On(Je.look,Je.look-.3,fi.t)),m.clampLength(0,M)}m.y-=i.lx*Je.yaw*l*(1-o),l&&m.add(jt(s.z/x,0,-s.x/x).applyQuaternion(d).multiplyScalar(i.ly*Je.trim)),v.trm.lerp(m.applyQuaternion(v.rot),Ae(10,e)),f.add(v.trm.clone().applyQuaternion(d));{let M=v.trm.length();M>.001&&ls.L.applyQuaternion(new pe().setFromAxisAngle(v.trm.clone().divideScalar(M),M*e))}v.wx=f.x,v.wy=f.y,v.wz=f.z;let y=f.length();y>1e-4&&v.rot.multiply(new pe().setFromAxisAngle(f.clone().divideScalar(y),y*e)).normalize(),st.spin+=f.y*e,st.flip+=f.x*e,st.tot+=ls.L.lengthSq()>1?f.clone().applyQuaternion(v.rot).dot(ls.L.clone().normalize())*e:f.y*e;{let M=aa.clone().applyQuaternion(v.rot).y;M<-.25?st.inv=1:M>.25&&st.inv&&(st.inv=0,st.nf++)}if(Vt.mag&&fi.t<.8){let M=Sm();if(M){let A=M.al/M.h,w=mt(2*M.la/(A*A),-1,1)*Vt.mag*e;s.x+=s.z/x*w,s.z-=s.x/x*w}}n.addScaledVector(s,e);let _=Ff();if(v.crouch=ue(v.crouch,st.grab?1.06:st.air<.22&&v.popped?-.04:.2+.85*_,Ae(7,e)),v.tilt=v.th=(v.tilt||0)*Math.exp(-(.5+7*On(.1,.5,st.air))*e),v.N=0,!v.rcd&&Tm())return!0;if(n.y<=it.height(n.x,n.z))return NM(vo(n.x,n.z,s.x,s.z)),!0}function VM(i,t,e){let n=v.pos,s=v.vel,r=Vt.grav,a=vo(n.x,n.z,s.x,s.z).n,o=Xe.bd,l=it.piste(n.x,n.z),h=i.lx,c=Math.abs(h),d=(S,Y,K)=>(si=S,bc(Y,K),!0);v.n.lerp(a,Ae(34,e)).normalize(),Cm(i,e);let u=vm(a,v.yaw),f=a.clone().cross(u);s.y-=r*e;let p=s.dot(a);if(p-(v.q||0)<-5.5&&s.length()>6)return d("Hit a wall of snow","solid",-p*.6);let g=mn.leg*(p>0?.75:1),x=mt(r*a.y-g*g*(v.ext||0)-2*(p>0?1.1:mn.damp)*g*p,0,mn.push);if(s.addScaledVector(a,x*e),p=s.dot(a),v.ext<-mn.give&&p<0){if(p<-3*Vt.tough)return d("Landed too hard","fall",-p);s.addScaledVector(a,-p),p=0}let m=s.dot(u),y=s.dot(f),_=Math.hypot(m,y),M=_,A=mt(x/r,0,1.6),w=On(.6,.25,Math.abs(v.chg||0)),C=On(.4,.75,c)*On(.4,.75,-i.ly)*w,R=i.ly*On(.3,.6,Math.abs(i.ly))*(1-On(.45,.8,c));v.press=ue(v.press,R,Ae(10,e)),v.stop=ue(v.stop||0,C,Ae(10,e));let T=On(.3,.7,Math.abs(v.press)),E=v.ed||0;v.ed=ue(E,h,Ae(1/mn.edge,e)),v.lean=v.ed;let D=v.ed,b=Math.abs(D),N=Math.sign(D),L=On(.8,1,b)*(1-v.stop)*mt((_-1.5)/7),F=mt(b*3+v.stop+Math.abs(v.th||0)*2),z=ue(ue(mn.flat,ue(mn.soft,mn.hard,l)*Vt.grip,F)*(1-.35*L),.1,T),H=Math.min(Math.abs(y),z*x*e*ue(1,Math.abs(y)/Math.max(_,.1),v.stop));y-=Math.sign(y)*H,m-=Math.sign(m)*Math.min(Math.abs(m),z*x*e*v.stop*Math.abs(m)/Math.max(_,.1)),v.N=ue(v.N??r,Math.hypot(x,H/e),Ae(40,e));let k=Math.atan2(u.x*m+f.x*y,u.z*m+f.z*y),X=_>1?di(v.yaw-k):0,$=Math.abs(X)>Math.PI/2,Z=$?di(X+Math.PI):X,lt=Math.abs(Z),at=mn.aMax*ue(.75,1,l)*Math.min(1,Vt.grip),V=1/Math.hypot(mn.rMin/Math.max(_,.5),_/at),et=-D*(V*Vt.turn*mt(A*1.4)*mt(_/3)+1.4*mt(1-_/5))*(1-T)*(1-.8*v.stop),ht=-N*(L*mn.skid+v.stop*mn.stop),nt=ht?1:mt((Math.PI/2-lt)/.25),dt=et+mt((ht-Z)*mn.follow,-3.6,3.6)*nt*(1-T)*mt(_/2);if(dt+=(v.sv||0)-T*(i.rx*3.9+h*1.9),Vt.mag&&c<.5){let S=Sm();S&&(dt+=mt(S.la/S.al*1.5,-.08,.08)*Vt.mag*(1-2*c))}if(v.sv=(v.sv||0)*Math.exp(-(5+4*A)*e),v.yaw+=dt*e-(D-E)*mn.lead*mt(_/4)*(1-T),v.om=ue(v.om||0,dt,Ae(18,e)),st.butter=T>.3?(st.butter||0)+dt*e:st.butter,T>.3){if(st.butT=(st.butT||0)+e,st.butT>.3){let S=Math.round(Math.abs(st.butter)/Math.PI)*180;Wi((v.press>0?"Nose":"Tail")+" Butter"+(S?" "+S:""))}}else{if(st.butT>.3){let S=Math.round(Math.abs(st.butter)/Math.PI)*180;Wi("Butter"+(S?" "+S:""),1)}st.butT=st.butter=0}v.wy=T>.3?dt:0;let _t=Math.atan(mt(-et*_/r,-1.25,1.25)*(1-.3*L))+N*v.stop*.3*mt(_/5),vt=mn.lean*(o?.86:1);v.tv=(v.tv||0)+((_t*($?-1:1)-(v.th||0))*vt*vt-(v.tv||0)*1.75*vt)*e,v.th=mt((v.th||0)+v.tv*e,-1.05,1.05);let re=Math.asin(mt(u.y*($?-1:1),-1,1)),Wt=mt((re-(v.pp??re))/e,-6,6),te=Em*(.98+.3*mt(Vt.land))*(1+.12*(v.low||0)),B=i.ly*v.bf<0?4*Math.abs(i.ly):0,Et=h*(v.lb||0)<0?4*c:0;v.pp=re,v.bf=v.bf||0,v.bfv=Pf(v.bf,v.bfv||0,i.ly*.45*(1-v.stop),te+B,e),v.lbv=Pf(v.lb||0,v.lbv||0,0,te+Et,e);let Nt=mt(v.crouch),Bt=ue(mn.air,mn.airLow,Nt)*_*_+mn.glide*x+(1-l)*(.22+_*.03);if(m-=Math.sign(m)*Math.min(Math.abs(m),Bt*Math.abs(m)/Math.max(_,.3)*e),y-=Math.sign(y)*Math.min(Math.abs(y),Bt*Math.abs(y)/Math.max(_,.3)*e),v.skate=0,_<4&&v.stop<.2&&T<.3&&(v.skate=1-_/4,m+=(v.skate*2.2+Math.max(0,u.y*($?-1:1))*r)*($?-1:1)*e),_<1.2&&v.stop<.2){let S=it.grad(n.x,n.z,4);v.yaw+=di(Math.atan2(-S[0],-S[1])-v.yaw)*Ae(c>.05?0:1.2,e)}_=Math.hypot(m,y),v.bfv+=(mt((M-_)/e,-8,16)*.12-Wt*.7*Math.min(1,_/8))*e,v.bf+=v.bfv*e,v.lb=(v.lb||0)+v.lbv*e,s.copy(u).multiplyScalar(m).addScaledVector(f,y).addScaledVector(a,p),v.q=p,v.tilt=mt(v.th+v.lb*Am,-1.3,1.3),v.slip=ue(v.slip,Math.abs(y)+Math.abs(v.th)*_*.06,Ae(14,e)),v.ov=mt((v.ov||0)+(mt(Math.abs(et)*_-z*x-3,-6,6)*.16-.25)*e,0,.42),v.cat=lt>1.05&&_>8&&v.stop<.3&&T<.5?(v.cat||0)+e:0,v.imb=Math.max(v.ov,.42*mt(v.cat/(.34*Vt.tough)),.42*mt(Math.abs(v.lb))**1.5);let At=Math.max(Math.abs(v.bf),Math.abs(v.lb));if(At>.5&&(v.wob=Math.max(v.wob||0,At-.35)),v.ov>=.42&&Vt.land<.2)return d("Edge washed out","fall",2);if(v.cat>.34*Vt.tough)return d("Caught an edge","edge",3);if(At>1&&_>3){let S=Math.abs(v.lb)>Math.abs(v.bf),Y=si||(S?"Leaning sideways":v.bf<0?"Too far back":"Over the front");return v.wx=S?0:v.bf*2.4,d(Y,/rotated|sideways$|edge/.test(Y)?"edge":"fall",2)}!v.pend&&At<.4&&(si=""),v.land=Math.max(0,(v.land||0)-e*2.6),v.wob=Math.max(0,(v.wob||0)-e),v.cr=ue(v.cr||0,v.arm==1?.08+.92*(v.low||0):0,Ae(26,e)),v.crouch=ue(v.crouch,Math.max(v.cr,.06,Math.abs(v.th)*.34,Math.abs(v.wind)*.16)+mt(-(v.ext||0)*1.9,-.1,.95),Ae(30,e)),v.rot.slerp(la(v.n,v.yaw),Ae(v.land>.5?26:70,e));let ee=v.ext||0,wt=n.y+ee+s.y*e;n.x+=s.x*e,n.z+=s.z*e;let I=it.height(n.x,n.z);if(t){let S=(.6+2.2*t)*Vt.pop;return p<0&&s.addScaledVector(a,-p*t),s.addScaledVector(v.n,S*.78),s.y+=S*.24,n.y=Math.max(wt-ee,I)+.03,fo(t),v.crouch=-.06,Xe.kick(3.6*t,.4),Xe.fv.set(-3*t,-6*t),Se.hit(.12+.2*t,500),!0}v.ext=Math.max(wt-I,-mn.give-.1),v.ext>.1+.22*mt(v.crouch)||v.ext-ee>3.2*e?(n.y=Math.max(I,wt-ee),fo(),v.rcd||Tm()):n.y=I}function Sc(i){let t=_e,e=v.pos,n=v.vel,s=Vt.grav;if(v.prev.copy(e),v.tk[0]=ue(v.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),Ae(14,i)),v.tk[1]=ue(v.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),Ae(14,i)),v.st=="crash"){v.ct+=i,je.imp=0,je.step(i,s),e.copy(je.p[0]),n.copy(je.vel),je.pop&&(je.pop=0,Se.hit(.8,1400)),je.imp>7&&v.big&&!v.slo&&(v.slo=1,er(1));{let l=n.length();for(let h of je.hits)if(Math.random()<Math.min(.5,h[3]*.1+l*.018)){let c=h[3]>2?1.5:1,d=Math.random()*6.28;ii.emit(h[0],h[1]+.04,h[2],n.x*.55+Math.cos(d)*c,.7+Math.random()*(.8+l*.16+h[3]*.16),n.z*.55+Math.sin(d)*c,.35+Math.random()*.7,Math.random()<.5?.02+Math.random()*.035:.18+Math.random()*.28)}if(je.touch>0&&l>1.2&&(v.tr=(v.tr||0)+l*i)>.22){v.tr=0;let h=Math.hypot(n.x,n.z)||1;Is.add(e.x,it.height(e.x,e.z)+.025,e.z,n.z/h,0,-n.x/h,.24+Math.random()*.1,.9)}}if(LM(i),je.imp>1.6&&(v.hc=(v.hc||0)-i)<=0){v.hc=.09;let l=mt(je.imp/9);Se.hit(.12+l*.7,180+120*Math.random()),_m(3+l*26|0,.35+l*.7),l>.4&&(Nf(80,l),Ue.shake=Math.max(Ue.shake,l*.3))}else v.hc>0&&(v.hc-=i);let o=it.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||v.ct>14)return qn();if(it.lake&&e.y<it.lake[3]-.1&&Math.hypot(e.x-it.lake[0],e.z-it.lake[1])<it.lake[2]*1.4)return wi("Splash"),qn();(je.rest>1.1||v.ct>1&&je.vel.length()<4&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&Mm();return}if(v.st=="up"){if(v.ut+=i*(Math.abs(t.lx)+t.lt+t.rt+(t.hold?1:0)>.4?1.7:1),v.ut>=IM){v.st="ground",v.arm=2,v.held=0,er(0);let o=v.yaw;n.set(Math.sin(o)*.6,0,Math.cos(o)*.6)}return}let r=kM(t,i);if(v.st=="lift"){let o=v.lift,l=it.liftPos(o.l,o.i,o.s,o.tb);v.yaw+=di(l.yaw-v.yaw)*Ae(6,i);let h=o.tb?it.height(l.p.x,l.p.z):l.p.y-3.18;v.lt=Math.min(1,v.lt+i*1.6),e.lerp(jt(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),h+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),Ae(4+v.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let c=o.tb?vo(e.x,e.z,n.x,n.z).n:aa;v.rot.slerp(la(c,v.yaw),Ae(8,i)),v.n=c,(v.lt>=1&&(r||t.e.x)||l.left<3)&&(v.lift=null,o.tb||e.y<it.height(e.x,e.z)+1.2?(v.st="ground",e.y=it.height(e.x,e.z)):(fo(),n.y=.5),wi("Off the lift"));return}if(v.pend&&(v.pend.t-=i)<=0&&(us.send(v.pend.r),v.pend=null),v.st=="rail")return BM(t,r,i);if(v.rcd=Math.max(0,(v.rcd||0)-i),v.st=="air"){if(OM(t,r,i))return}else if(VM(t,r,i))return;if(v.st!="crash"&&v.st!="rail"){let o=n.length(),l=it.hitTree(e.x,e.y,e.z,.5)||it.hitRock(e.x,e.y,e.z)||it.hitHouse(e.x,e.y,e.z);if(l){let h=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/h*3,n.z=n.z*.1-l[1]/h*3,n.multiplyScalar(1),bc("solid",o*.6)):(e.x-=l[0]/h*.3,e.z-=l[1]/h*.3,n.multiplyScalar(.5))}}it.lake&&e.y<it.lake[3]+.05&&Math.hypot(e.x-it.lake[0],e.z-it.lake[1])<it.lake[2]*1.4&&(wi("Splash"),Se.hit(.8,150),qn());let a=it.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&qn()}var oo=j0({P:v,G:st,S:J,K:Vt,DM:{get on(){return ae.on}},rag:je,world:it,get RP(){return sn},get inp(){return _e},get sk(){return Xe},get ttl(){return fi}}),eo=0;function Rm(i){let t=v.vel.length();if(v.st=="ground"&&v.pos.y<it.height(v.pos.x,v.pos.z)+.06){let n=xo(),s=jt(1,0,0).applyQuaternion(v.rot),r=it.piste(v.pos.x,v.pos.z);if(eo+=t*i,eo>.24){eo=0;let l=(Xe.bd?.09:.055)+Math.min(.1,v.slip*.012)+(1-r)*.07,h=.65+.35*(1-r)+v.slip*.03;for(let[c,d]of Xe.bd?[[Is,0]]:[[Is,.1],[ra,-.1]]){let u=v.pos.x+s.x*d,f=v.pos.z+s.z*d;c.add(u,Math.max(it.height(u,f),v.pos.y-.05)+.022,f,s.x,s.y,s.z,l,h)}}let a=(v.slip*.3+(v.stop||0)*t*.5+Math.abs(v.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7),o=(v.tilt||0)>.08?1:(v.tilt||0)<-.08?-1:0;ii.sheet(v,n,s,t,a,o,i)}else if(eo<9){for(let n of[Is,ra])n.add(v.pos.x,v.pos.y,v.pos.z,0,0,0,.05,0);eo=10}if(v.st=="rail"&&!/box|log/.test(v.rail.r.type)&&Math.random()<i*50){let n=v.pos;ii.emit(n.x,n.y+.02,n.z,v.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,v.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=it.N,s=mt((v.pos.x/it.S+.5)*n|0,0,n-1),r=mt((v.pos.z/it.S+.5)*n|0,0,n-1),a=ii.m.material.uniforms.uLit;a.value=ue(a.value,it.M[(r*n+s)*4+3]/255,Ae(6,i))}let e=uo.wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=v.pos.x+v.vel.x+Math.cos(n)*s,a=v.pos.z+v.vel.z+Math.sin(n)*s;ii.emit(r,it.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}ii.update(i,e)}function HM(){if(!uo.night)return;J.state=="menu"&&(Ue.yaw=0);let i=J.state=="drone"?jt(0,0,-1).applyQuaternion(se.quaternion):jt(Math.sin(Ue.yaw),0,Math.cos(Ue.yaw)),t=J.state=="drone"?se.position:sn;Ls.position.copy(t).add(jt(0,1.5,0)).addScaledVector(i,.3),Ls.target.position.copy(t).addScaledVector(i,12).add(jt(0,-1.2,0)),Ls.target.updateMatrixWorld();let e=(it.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);Uf.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150*mt(uo.night*1.5):0,r&&n.position.copy(r[1])})}var Ue={yaw:0,pos:jt(),look:jt(),init:1,shake:0,fov:68},sn=jt(),om=to.map(i=>i.n),Bf=new ac(se,it,Ue),Pm=new oc(se,it);function GM(i){Bf.update(i,{P:v,G:st,ttl:fi,inp:_e,pos:sn,rate:Vt.slow*ao,view:J.cam,portrait:se.aspect<1})}var tr={y:0,c:0};function WM(i,t){let e=J.page=="cust"?1:0;tr.c=ue(tr.c,e,Ae(5,t)),tr.y+=-(_e.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=v.pos,r=Pt.uSun.value,a=v.yaw+mt(di(Math.atan2(r.x,r.z)-v.yaw),-.95,.95)+tr.y+(e?0:Math.sin(i*.09)*.22),o=ue(n?3.7:4.6,n?3:3.8,tr.c),l=ue(.62,1.02,tr.c);se.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let h=it.height(se.position.x,se.position.z)+.35;se.position.y<h&&(se.position.y=h),se.up.set(0,1,0),se.lookAt(s.x,s.y+ue(1.22,1,tr.c),s.z),se.fov=n?46:58,se.updateProjectionMatrix(),n?se.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):se.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),Xe.head.visible=!0}var ae={i:-1,c:null,t:0,on:!1,L:[]},lm=(i,t)=>v.st=="air"&&st.air>.12&&i>.3&&i/Math.max(.1,fi.t)>t?1:0,qM={spin:(i,t,e)=>({rx:i.st=="ground"&&i.pos.z>t-15?e:0,lx:i.st=="ground"&&i.pos.z>t-3?e:0,...i.st=="air"&&st.air>1?{rx:-e*.4}:{},rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&st.air>.35&&st.air<1.3?{lb:1,ly:0}:{}}),flip:(i,t,e)=>{let n=lm(2*Math.PI+.7*e-Math.abs(st.flip),Math.abs(i.wx));return{ry:i.st=="ground"&&i.pos.z>t-3?e:0,rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1||n?1:0,lt:n,...i.st=="air"&&st.air>.5&&st.air<1.3&&!n?{rb:1}:{}}},grab:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&st.air>.22&&st.air<1.45?e>0?{lb:1,lx:-1}:{rb:1,ly:-1}:{}}),cork:(i,t,e)=>{let n=i.st=="ground",s=lm(2*Math.PI-ae.r,Math.hypot(i.wx,i.wz,i.wy*.24));return{rx:n&&i.pos.z>t-12?.75*e:0,lx:n&&i.pos.z>t-3?.7*e:0,ly:n&&i.pos.z>t-3?-.8:0,lt:n&&i.pos.z>t-9&&i.pos.z<t-1||s?1:0,rt:s}},shifty:(i,t,e)=>({rt:i.st=="ground"&&i.pos.z>t-9&&i.pos.z<t-1?1:0,...i.st=="air"&&st.air>.3&&st.air<1.2?{lx:e,rx:-e}:{}}),rail:(i,t,e)=>{if(i.st!="rail")return{};let n=(i.rail.r.len-i.rail.s)/Math.max(1,i.rail.v);return{lx:n>.9&&st.railT>.12&&Math.abs(i.rel)<1?.85*e:n<.45&&Math.abs(i.rel)>.6?-.85*e:0}},none:()=>({})};function XM(){let i=[],t=it.park.sc.filter(l=>l.k=="jump"&&l.h>2),e=it.rails.filter(l=>/rainbow|kink|s|flatdown/.test(l.type)&&l.len>11),n=it.park.sc.filter(l=>l.k=="cliff"),s=[["cork",1],["grab",1],["flip",-1],["spin",-1],["shifty",1],["grab",-1],["spin",1]];t.forEach((l,h)=>i.push({x:l.x,z:l.z-l.R-(l.h>4?52:42),l:l.z,sp:l.h>4?62:l.h>3?53:46,m:s[h%7][0],a:s[h%7][1],e:[l.x+(h%2?1:-1)*(l.w/2+4.5),l.z+l.T*.75],big:1})),e.slice(0,8).forEach((l,h)=>{let c=l.pts[0],d=l.pts[l.pts.length-1];i.push({x:c[0],z:c[2]-25,l:c[2],sp:31,m:"rail",a:h%2?1:-1,e:[c[0]+(h%2?3.4:-3.4),(c[2]+d[2])/2+3]})}),n.forEach((l,h)=>i.push({x:l.x,z:l.z-38,l:l.z,sp:36,m:h%2?"grab":"none",a:1,e:[l.x+5,l.z+13],big:1}));let r=[],a=i.filter(l=>l.big),o=i.filter(l=>!l.big);for(let l=0;l<Math.max(a.length,o.length);l++)a[l*3%a.length]&&r.push(a[l*3%a.length]),o[l]&&r.push(o[l]);return r}function If(i){ae.on=i,i?(ae.L=XM(),ae.t=99,ae.i=-1,Im()):Tt("fade").className=""}function Im(){ae.i++;let i=ae.c=ae.L[ae.i%ae.L.length];if(!i)return;let t={...oe};Object.assign(oe,{x:i.x,z:i.z,yaw:0,sp:i.sp,sw:!1}),qn(),Object.assign(oe,t),ae.t=0,ae.land=0,ae.s=1,Ue.init=1,hs(),ae.q=im(it,i,ae.i>>1,Pt.uSun.value);let e=_e,n=i.l-i.sp/3.6*(ae.q.kind=="ride"?2.2:1.7);for(let s=0;s<700&&v.pos.z<n&&v.st=="ground";s++)_e=Lm(i),Sc(Hi);_e=e,sn.copy(v.pos),Vi=0,Is.reset(),ra.reset(),Ue.init=1,ae.q.kind!="ride"&&Pm.cut(ae.q,v.pos,v.vel)}var Lm=i=>({...Qf,...v.st=="ground"?{lx:mt((v.pos.x-i.x)*.1+v.vel.x*.16,-.5,.5)}:v.st=="air"&&st.air>.25&&i.m!="flip"&&i.m!="cork"?{ly:.35}:{},...qM[i.m](v,i.l,i.a),e:{}});function YM(i,t){let e=ae.c;if(!e)return;ae.t+=i;let n=_e,s=v.st=="air"&&st.air>.15,r=v.st=="crash"?.75:s?.55:1;ae.s=ue(ae.s,r,Ae(6,i)),ae.r=v.st=="air"?(ae.r||0)+Math.hypot(v.wx,v.wz,v.wy*.24)*i*ae.s:0,_e=Lm(e),Vi+=i*ae.s;{let c={land:Vt.land,tough:Vt.tough,mag:Vt.mag};for(Vt.land=1.3,Vt.tough=1.6,Vt.mag=1.6;Vi>=Hi;)Sc(Hi),Vi-=Hi;Object.assign(Vt,c)}sn.lerpVectors(v.prev,v.pos,Vi/Hi),v.pos.distanceTo(v.prev)>3&&sn.copy(v.pos),oo(i*ae.s,t),Rm(i*ae.s),_e=n,v.pos.z>e.l+6&&(v.st=="ground"||v.st=="crash")&&(ae.land+=i);let a=v.st=="crash"?1.6:1.5,o=ae.land>a||ae.t>11;Tt("fade").className=o||ae.t<.18?"on":"",(ae.land>a+.32||ae.t>11.4)&&Im();let l=innerWidth>innerHeight;ae.q.kind=="ride"?Bf.update(i,{P:v,G:st,ttl:fi,inp:Qf,pos:sn,rate:ae.s,view:0,portrait:!l}):Pm.step(i,sn,v.vel,ae.s,l),sm(se,l,.15);let h=v.st=="crash"?"Bail":v.st=="rail"?mc():st.air>.75?wc():"";h&&(Tt("dtr").textContent=h)}var Be=null,St={t:0,play:!0,sp:1,cam:0,ui:!0,rec:null,tri:jt()},gc=["Follow","Side","Front","Tripod","Free camera","Keyframes"],ea=[.1,.25,.5,1,2];function Of(){if(!Be||Be.len<1){wi("Ride first, then replay");return}cs("hud"),J.state="replay",document.body.dataset.v="replay",Tt("hud").hidden=!0,Tt("rep").hidden=!1,er(0),Object.assign(St,{t:Math.max(0,Be.len-8),play:!0,sp:3,cam:0,ui:!0,rec:null});let i=Be.show(St.t);St.tri.fromArray(i.p).add(jt(4,1.6,7)),Ht.p.copy(St.tri),nr()}function Vf(){St.rec&&St.rec.stop(),Tt("rep").hidden=!0,J.state="pause",Xe.head.visible=!0,co(),cs("pause")}function nr(){Tt("rpl").textContent=St.play?"Pause":"Play",Tt("rsp").textContent=ea[St.sp]+"x",Tt("rcm").textContent=gc[St.cam],Tt("rky").textContent=Be.keys.length?`Keyframe (${Be.keys.length})`:"Keyframe",Tt("rtl").max=Be.len,Tt("rkm").innerHTML=Be.keys.map(i=>`<i style="left:${i.t/Be.len*100}%"></i>`).join(""),Tt("rep").className=St.ui?"":"off"}var Oi={play(){St.play=!St.play,St.t>=Be.len-.05&&(St.t=0)},speed(){St.sp=(St.sp+1)%ea.length},cam(i=1){if(St.cam=(St.cam+i+gc.length)%gc.length,St.cam==3&&St.tri.copy(se.position),St.cam==4){Ht.p.copy(se.position);let t=jt(0,0,-1).applyQuaternion(se.quaternion);Ht.yaw=Math.atan2(t.x,t.z),Ht.pit=Math.asin(mt(t.y,-1,1))}},key(){Be.addKey(St.t,se),Se.ui(1)},clear(){Be.keys=[]},hide(){St.ui=!St.ui},close:Vf,save:$M};function $M(){if(St.rec)return;let i=Tt("c");if(!i.captureStream||!window.MediaRecorder){Tt("rst").textContent="This device cannot record video";return}let t=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(r=>MediaRecorder.isTypeSupported(r))||"",e=i.captureStream(60),n=[],s=St.rec=new MediaRecorder(e,{mimeType:t||void 0,videoBitsPerSecond:14e6});s.ondataavailable=r=>r.data.size&&n.push(r.data),s.onstop=()=>{St.rec=null,St.ui=!0,nr();let r=/mp4/.test(t),a=new Blob(n,{type:r?"video/mp4":"video/webm"}),o=`fall-line-${Date.now()}.${r?"mp4":"webm"}`;if(Re&&Re.saveChunk){let l=new FileReader;l.onload=()=>{let h=l.result.split(",")[1];for(let c=0;c<h.length;c+=7e5)Re.saveChunk(o,h.slice(c,c+7e5),c+7e5>=h.length)},l.readAsDataURL(a)}else{let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download=o,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),9e3)}Tt("rst").textContent="Saved "+o},St.end=(St.t<Be.len-1,Be.len),St.t>Be.len-1&&(St.t=0),St.play=!0,St.ui=!1,nr(),s.start(500)}function ZM(i,t){let e=_e.e;if(!St.rec){if(e.start||e.b)return Vf();(e.a||e.hold)&&Oi.play(),e.x&&Oi.key(),e.y&&Oi.hide(),e.right&&Oi.cam(1),e.left&&Oi.cam(-1),e.up&&(St.sp=Math.min(4,St.sp+1)),e.down&&(St.sp=Math.max(0,St.sp-1));let u=_e.rt-_e.lt;Math.abs(u)>.1&&(St.t+=u*i*6,St.play=!1),(e.a||e.hold||e.x||e.y||e.nx||e.ny||e.rt||e.lt||e.left||e.right||e.up||e.down)&&nr()}St.play&&(St.t+=i*ea[St.sp]),St.t>=Be.len&&(St.rec?St.rec.stop():St.t=0),St.t=mt(St.t,0,Be.len);let n=Be.show(St.t);sn.fromArray(n.p);let s=sn,r=jt().fromArray(n.v),a=Math.hypot(r.x,r.z),o=a>1?Math.atan2(r.x,r.z):Ue.yaw;Ue.yaw+=di(o-Ue.yaw)*Ae(5,i);let l=jt(Math.sin(Ue.yaw),0,Math.cos(Ue.yaw)),h=jt(l.z,0,-l.x),c=s.clone().add(jt(0,.95,0));Xe.head.visible=!0,se.up.set(0,1,0);let d=null;if(St.cam==0?d=s.clone().addScaledVector(l,-4.6).add(jt(0,1.9,0)):St.cam==1?d=s.clone().addScaledVector(h,4.4).addScaledVector(l,.6).add(jt(0,.95,0)):St.cam==2?d=s.clone().addScaledVector(l,4.4).addScaledVector(h,1.2).add(jt(0,.8,0)):St.cam==3&&(d=St.tri.clone()),!(St.cam==5&&Be.path(St.t,se)))if(St.cam==4||St.cam==5){St.cam==5&&(Tt("rst").textContent="Add keyframes with the free camera first");let u=_e,f=jt(Math.sin(Ht.yaw),0,Math.cos(Ht.yaw)),p=jt(-f.z,0,f.x),g=9*i;Ht.yaw-=u.rx*1.7*i,Ht.pit=mt(Ht.pit+u.ry*1.2*i,-1.45,1.2),Ht.p.addScaledVector(f,u.ly*g).addScaledVector(p,u.lx*g),Ht.p.y+=((u.rb||u.kup?1:0)-(u.lb||u.kdn?1:0))*g*.7;let x=it.height(Ht.p.x,Ht.p.z)+.3;Ht.p.y<x&&(Ht.p.y=x),se.position.copy(Ht.p),se.lookAt(Ht.p.clone().add(jt(Math.sin(Ht.yaw)*Math.cos(Ht.pit),Math.sin(Ht.pit),Math.cos(Ht.yaw)*Math.cos(Ht.pit)))),se.fov=50}else{let u=it.height(d.x,d.z)+.35;d.y<u&&(d.y=u),d.distanceTo(Ue.pos)>25&&Ue.pos.copy(d),Ue.pos.lerp(d,St.cam==3?1:Ae(8,i)),se.position.copy(Ue.pos),se.lookAt(c),se.fov=St.cam==3?mt(2*Math.atan(2.6/se.position.distanceTo(s))*57.3,12,60):54}if(se.updateProjectionMatrix(),St.play&&n.st!="air"){let u=r.length(),f=(n.sl*.3+(n.st=="crash"?1:.1))*Math.min(1,u/7)*i*40*ea[St.sp];for(let p=0;p<Math.min(12,f+(Math.random()<f%1?1:0));p++)ii.emit(s.x+Math.random()*.6-.3,s.y+(n.st=="crash"?-.1:.04),s.z+Math.random()*.6-.3,r.x*.5+Math.random()*2-1,.6+Math.random()*2,r.z*.5+Math.random()*2-1,.4+Math.random()*.7,Math.random()<.5?.03:.2+Math.random()*.25)}ii.update(St.play?i*ea[St.sp]:0,0),(document.activeElement!=Tt("rtl")||St.play)&&(Tt("rtl").value=St.t),Tt("rtm").textContent=`${St.t.toFixed(1)} / ${Be.len.toFixed(1)} s`,Tt("rnm").textContent=n.tr||"",(St.lk=(St.lk||0)-i)<0&&(St.lk=.1,us.send({t:"rep",tm:St.t,len:Be.len,play:St.play,sp:ea[St.sp]+"x",cam:gc[St.cam],keys:Be.keys.length,tr:n.tr||"",msg:Tt("rst").textContent}))}var Ht={p:jt(),yaw:0,pit:-.35,obj:0},oa=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],Ds=new en;{let i=new he(new El(.55,.8,40).rotateX(-Math.PI/2),new Ui({color:16734751,transparent:!0,opacity:.9,side:We,depthTest:!1})),t=new he(new Al(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new Ui({color:16734751,depthTest:!1}));Ds.add(i,t),Ds.visible=!1,Ke.add(Ds)}function ir(i){i?(J.state="drone",Ht.p.copy(v.pos).add(jt(-Math.sin(Ue.yaw)*7,5,-Math.cos(Ue.yaw)*7)),Ht.yaw=Ue.yaw,Ht.pit=-.35,Ds.visible=!0,Tt("drone").hidden=!1,Dm()):(J.state="play",Ds.visible=!1,Tt("drone").hidden=!0,Ue.init=1)}var Dm=()=>{Tt("dobj").textContent=oa[Ht.obj][0]};function Um(i,t){let e=jt(Math.sin(Ht.yaw),0,Math.cos(Ht.yaw)),n=jt(-e.z,0,e.x),s=(10+Math.max(0,Ht.p.y-it.height(Ht.p.x,Ht.p.z))*.8)*i;Ht.yaw-=t.rx*1.9*i,Ht.pit=mt(Ht.pit+t.ry*1.3*i,-1.45,.7),Ht.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),Ht.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=it.hd-45;Ht.p.x=mt(Ht.p.x,-r,r),Ht.p.z=mt(Ht.p.z,-r,r);let a=it.height(Ht.p.x,Ht.p.z)+1;Ht.p.y<a&&(Ht.p.y=a),se.position.copy(Ht.p),se.up.set(0,1,0);let o=jt(Math.sin(Ht.yaw)*Math.cos(Ht.pit),Math.sin(Ht.pit),Math.cos(Ht.yaw)*Math.cos(Ht.pit));se.lookAt(Ht.p.clone().add(o)),se.fov=62,se.updateProjectionMatrix();let l=Ht.p.clone();for(let c=0;c<160&&(l.addScaledVector(o,.6),!(l.y<it.height(l.x,l.z)));c++);Ht.t=l,Ds.position.set(l.x,it.height(l.x,l.z)+.06,l.z),Ds.rotation.y=Ht.yaw;let h=t.e;(h.a||h.x)&&xc(l.x,l.z,Ht.yaw,h.a),h.y&&(Ht.obj=(Ht.obj+1)%oa.length,Dm()),(h.rt||h.hold)&&JM(),(h.lt||h.b)&&Lf(),(h.up||h.start)&&ir(!1)}function xc(i,t,e,n){Object.assign(oe,{x:i,z:t,yaw:e,n:"Session marker"}),wi(n?"Spawn set":"Session marker set"),Se.ping(1),n&&(ir(!1),qn(),hs())}function zm(i,t,e,n){it.placed.push({...i,x:+t.toFixed(2),z:+e.toFixed(2),a:+n.toFixed(3)}),Me.set("ob."+J.place,it.placed),it.addObj(it.placed[it.placed.length-1]),it.buildFeatures(),Se.ping(2),Fm()}function JM(){let i=Ht.t;i&&zm(oa[Ht.obj][1],i.x,i.z,Ht.yaw)}function Lf(){if(it.placed.length){it.placed.pop(),Me.set("ob."+J.place,it.placed),it.features=[],it.rails=[],it.placeFeatures();for(let i of it.placed)it.addObj(i);it.buildFeatures(),Se.hit(.3,300),Fm()}}var us=new Kl("game",i=>{if(i.t=="hello"&&(Hf(),vc()),i.t!="cmd")return;Se.init();let t=i.a,e=()=>{J.state=="drone"&&ir(!1),(J.state=="pause"||J.state=="tweak"&&!J.tm)&&En(),J.state=="replay"&&(Vf(),En()),J.state=="menu"&&it.H&&Yf()};if(t=="reset"){let n=J.state;e(),n!="menu"&&J.state=="play"&&qn()}if(t=="mark"&&J.state=="play"&&xc(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),t=="cam"&&$f(),t=="sky"&&it.H&&(go(i.k),J.state=="menu"&&Gf()),t=="pause"&&En(),t=="spot"&&it.H&&(Tc(i.i),e(),qn(),hs(),wi(oe.n)),t=="tp"&&it.H){let n=it.grad(i.x,i.z,8);e(),xc(mt(i.x,-960,960),mt(i.z,-960,960),Math.atan2(-n[0],-n[1]),1)}t=="park"&&ni[i.k]&&i.k!=J.place&&J.state!="load"&&Ac(i.k),t=="put"&&it.H&&oa[i.o]&&zm(oa[i.o][1],mt(i.x,-960,960),mt(i.z,-960,960),i.r),t=="undo"&&it.H&&Lf(),t=="clear"&&it.H&&(it.placed.length=1,it.placed[0]?Lf():it.placed.length=0),t=="speed"&&(oe.sp=mt(oe.sp+i.d,0,110)),t=="stance"&&(oe.sw=!oe.sw),t=="preset"&&(Gn=i.k,dc(0)),t=="tw"&&Hn[i.k]&&(Vt[i.k]=mt(+i.v,Hn[i.k][2],Hn[i.k][3]),Me.set("tw5",Vt),Me.set("mine5",{...Vt}),Gn="My setup",Me.set("pn5",Gn),J.state=="tweak"&&po()),t=="rep"&&(i.k=="open"?(J.state=="play"&&En(),J.state=="pause"&&Of()):J.state=="replay"&&(i.k=="seek"?(St.t=mt(+i.v,0,Be.len),St.play=!1):Oi[i.k]&&Oi[i.k](),J.state=="replay"&&nr())),vc()});function vc(){us.send({t:"v",v:J.state,park:J.place,parks:Object.entries(ni).map(([i,t])=>[i,t.n]),spots:(it.spots||[]).map(i=>i.n),sky:J.sky,skies:[["cycle","Full day"],...Object.entries(Wn).map(([i,t])=>[i,t.n])],pn:Gn,pre:Object.keys(Ef),tw:Object.keys(Hn).filter(i=>i!="stab").map(i=>[i,Hn[i][0],Hn[i][2],Hn[i][3],Hn[i][4],Vt[i]]),obj:oa.map(i=>i[0]),sp:oe.sp,sw:oe.sw,bd:!!Xe?.bd,np:(it.placed||[]).length})}function Hf(){if(!it.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*it.S*.995,a=(n/(i-1)-.5)*it.S*.995;t[n*i+s]=Math.round(it.base(r,a)*4)/4,e[n*i+s]=+it.samp(it.mf,r,a).toFixed(1)}us.send({t:"map",n:i,h:t,f:e,S:it.S,place:ni[J.place].n,runs:[],lifts:it.lifts.map(n=>n.p),route:null,lake:it.lake,hw:it.hw,L:it.L,...Nm()})}function Nm(){return{kick:it.features.filter(i=>i.L>5).map(i=>[i.x,i.z,i.s,i.c,i.L,i.w]),rails:it.rails.map(i=>i.pts.filter((t,e,n)=>e%3==0||e==n.length-1).map(t=>[+t[0].toFixed(1),+t[2].toFixed(1)]))}}var Fm=()=>{us.send({t:"obj",...Nm()}),vc()};function cs(i){for(let t of["menu","hud","pause","tweak","load"])Tt(t).hidden=t!=i;i!="hud"&&(Tt("drone").hidden=!0,Ds.visible=!1),Tt("rep").hidden=!0,document.body.dataset.v=i,setTimeout(vc,0),setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):km()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var km=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function KM(i){let t=km();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){qf(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let h=l.getBoundingClientRect(),c=h.x+h.width/2-s,d=h.y+h.height/2-r,u=c*i.nx+d*(i.nx?0:i.ny),f=Math.abs(i.nx?d:c);if(u<=4)continue;let p=u+f*2.4;p<o&&(o=p,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&Vn.kind=="pad"&&e.click()}var cc=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function yo(i){let t=J.page;J.page=i,i=="cust"?(If(!1),Ec(),sn.copy(v.pos),hs()):(!ae.on||t=="cust")&&If(!0);for(let n of document.querySelectorAll("#menu [data-pg]"))n.hidden=n.dataset.pg!=i;Tt("go").hidden=i!="park",document.querySelector(".foot").hidden=i!="main",Tt("dem").hidden=i=="cust",document.body.dataset.pg=i;let e=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>(document.querySelector(`#menu [data-pg="${i}"] [aria-pressed=true]`)||e)?.focus({preventScroll:!0}),30)}function Gf(){Tt("mpark").textContent=ni[J.place].n,Tt("dpk").textContent=ni[J.place].n,Tt("places").innerHTML=Object.entries(ni).map(([i,t])=>cc("p",i,i==J.place,`<img src="img/${i}.jpg" alt=""><b>${t.n}</b><span>${t.d}</span>`)).join(""),Tt("spots").innerHTML=(it.spots||[]).map((i,t)=>cc("r",t,t==J.spot,i.n)).join(""),Tt("skies").innerHTML=[["cycle",{n:"Full day"}],...Object.entries(Wn)].map(([i,t])=>cc("s",i,i==J.sky,t.n)).join(""),Tt("quals").innerHTML=Object.keys(Sf).map(i=>cc("q",i,i==J.q,i[0].toUpperCase()+i.slice(1))).join(""),Wf()}var _f=i=>"#"+$a[i].toString(16).padStart(6,"0"),QM=[["gear","Ride"],["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Graphic"]];function Wf(){Tt("fits").innerHTML=Zl.map((i,t)=>`<button data-f="${t}"><u style="background:${_f(i.tc)}"></u><u style="background:${_f(i.pc)}"></u>${i.n}</button>`).join(""),Tt("cust").innerHTML=QM.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${Za[i]?Za[i][J.look[i]]:`<em style="background:${_f(J.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function qf(i,t){let e=Za[i]?Za[i].length:$a.length;J.look[i]=(J.look[i]+t+e)%e,Me.set("rider",J.look),Xe.setFit(J.look),Wf(),document.querySelector(`[data-c=${i}]`)?.focus()}var lo="General";function po(){Tt("pn").textContent=Gn,Tt("tws").innerHTML=rm.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==lo}">${i}</button>`+(i==lo?t.map(e=>{let[n,,s,r,a]=Hn[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${Vt[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of rm)i==lo&&t.forEach(Bm)}var Bm=i=>{Tt("o_"+i).textContent=i=="stab"?Vt[i]?"On":"Off":(+Vt[i]).toFixed(i=="grav"?1:2)};function dc(i){let t=Me.get("mine5",null),e=[...Object.keys(Ef),...t?["My setup"]:[]];Gn=e[(Math.max(0,e.indexOf(Gn))+i+e.length)%e.length];for(let n in Hn)Vt[n]=Hn[n][1];Object.assign(Vt,Gn=="My setup"?t:Ef[Gn]),Me.set("tw5",Vt),Me.set("pn5",Gn),po()}document.addEventListener("input",i=>{if(i.target.id=="rtl"){St.t=+i.target.value,St.play=!1,nr();return}let t=i.target.dataset?.t;t&&(Vt[t]=+i.target.value,Bm(t),Me.set("tw5",Vt),Gn!="My setup"&&(Gn="My setup",Tt("pn").textContent=Gn),Me.set("mine5",{...Vt}))});function Tc(i){J.spot=i;let t=it.spots[i];Object.assign(oe,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}var cm=1;async function Ac(i){ae.on=!1,Tt("load").style.backgroundImage=`linear-gradient(#0b142499,#0b1424e6),url(img/${i}.jpg)`,J.state="load",J.place=i,Me.set("park",i),cs("load"),Tt("ln").textContent=ni[i].n;let t=e=>{Tt("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),it.placed=Me.get("ob."+i,[]);try{await it.load(i,structuredClone(ni[i]),t)}catch(e){Tt("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}PM(),t(.8),await new Promise(e=>setTimeout(e,20)),i=="nightshift"?ke.h=21.5:ke.h>19.5&&(ke.h=8.5),go(pi.get("sky")||ni[i].time),Tc(0),!window.__lock||window.__warm?(t(.88),Ec(),sn.copy(v.pos),hs(),J.state="warm",await G0(ze,Ke,se,()=>{for(let e=0;e<4;e++)ii.emit(v.pos.x,v.pos.y+1,v.pos.z,0,1,0,.5,.05);jf(1/60,0),Yn.render(1/60)}),t(1)):ff(Ke),Xf(cm?"main":"park"),cm=0,Hf()}function Ec(){qn(),v.vel.set(0,0,0);let i=it.grad(v.pos.x,v.pos.z,4);v.yaw=Math.atan2(-i[0],-i[1])+1.45,v.rot.copy(la(jt(-i[0]*.12,1,-i[1]*.12).normalize(),v.yaw))}function Xf(i="main"){J.state="menu",ae.on=!1,J.page="",je.on=!1,Ec(),sn.copy(v.pos),hs(),Gf(),cs("menu"),yo(i)}function Yf(){ae.on=!1,Be.clear(),Tt("fade").className="",er(0),qn(),hs(),J.state="play",st.time=0,st.maxv=0,cs("hud"),wi(ni[J.place].n,oe.n),Se.music(!0),Hf()}function En(){J.state=="play"||J.state=="drone"?(J.state="pause",co(),cs("pause")):J.state=="tweak"&&J.tm?(J.tm=0,Xf()):/pause|tweak/.test(J.state)&&(J.state="play",cs("hud"),Ue.init=1)}function co(){Tt("pspd").textContent=oe.sp+" km/h",Tt("pstn").textContent=oe.sw?"Switch":"Regular"}function Om(){if(J.state=="tweak")return En();/play|pause/.test(J.state)&&(J.state="tweak",po(),cs("tweak"))}function $f(){J.cam=(J.cam+1)%om.length,Me.set("cam",J.cam),Ue.init=1,wi(om[J.cam])}function jM(){let i=["cycle",...Object.keys(Wn)];go(i[(i.indexOf(J.sky)+1)%i.length]),wi(J.sky=="cycle"?"Full day":Wn[J.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;Se.init();let e=t.dataset,n=s=>{Gf(),document.querySelector(s)?.focus()};if(e.p&&e.p!=J.place)Ac(e.p);else if(e.r!=null)Tc(+e.r),n(`[data-r="${e.r}"]`);else if(e.s)go(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign(J.look,Zl[+e.f],{gear:J.look.gear}),Me.set("rider",J.look),Xe.setFit(J.look),Wf(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)qf(e.c,+(i.target.dataset.step||1));else if(e.o)lo=lo==e.o?"":e.o,po(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)yo(e.go);else if(e.q)Me.set("q",e.q),location.reload();else if(e.w)Oi[e.w](),J.state=="replay"&&nr();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};Um(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:Yf,resume:En,pause:En,tweak:Om,menu(){Xf()},reset(){qn(),En()},cam:$f,sky:jM,drone(){J.state=="pause"&&En(),J.state=="play"&&ir(!0)},slow(){oe.sp=mt(oe.sp-4,0,110),co()},fast(){oe.sp=mt(oe.sp+4,0,110),co()},stance(){oe.sw=!oe.sw,co()},replay:Of,mark(){xc(v.pos.x,v.pos.z,Math.atan2(v.vel.x,v.vel.z)),J.state=="pause"&&En()},twreset(){Gn="Realistic",dc(0)},pprev(){dc(-1)},pnext(){dc(1)},tweakm(){ae.on=!1,Tt("fade").className="",qn(),v.vel.set(0,0,0),Ec(),sn.copy(v.pos),hs(),J.state="tweak",J.tm=1,po(),cs("tweak")},ride(){let s=it.nearLift(v.pos)},ov(){J.ov=!J.ov,Me.set("ov2",J.ov)},mus(){J.mus=Se.mus=!J.mus,Me.set("mus",J.mus),J.mus||Se.music(!1),t.textContent=J.mus?"Music on":"Music off"},snd(){J.snd=Se.on=!Se.on,Me.set("snd",J.snd),t.textContent=J.snd?"Sound on":"Sound off"},deck(){Re&&Re.toggleDeck?Re.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){Tt("help").hidden=!Tt("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});Tt("lift").addEventListener("pointerdown",()=>{Vn.kind="touch",Vn.t.x=1});var hm=null;document.addEventListener("focusin",i=>{i.target!=hm&&/BUTTON|INPUT/.test(i.target.tagName)&&(hm=i.target,Se.ui(0))});document.addEventListener("click",i=>{i.target.closest("button:not([data-k])")&&Se.ui(1)});Re&&setTimeout(()=>Se.init(),300);document.addEventListener("visibilitychange",()=>{document.hidden&&J.state=="play"&&En()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||Re)&&(Tt("inst").hidden=!0);(!document.documentElement.requestFullscreen||Re)&&(Tt("fullb").hidden=!0);Tt("sndb").textContent=J.snd?"Sound on":"Sound off";Tt("musb").textContent=J.mus?"Music on":"Music off";var Df=0,ao=1,Mf=0,no=null,Vi=0,um=0,t2=0,hc=0,io=0,Hi=1/120,so={hold:0,lt:0,rt:0,a:0},e2=jt(),n2=jt(),fm=jt(),Zf=O0(ze.getContext()),yc=new ec(ze.getContext()),Jf=B0(Math.min(Ye.hp,Math.max(480,Math.min(ze.domElement.width,ze.domElement.height))),720,!!sa,!!Ye.bloom),Kf=["v9",Zf,J.q].join("|"),bf=Me.get("perf",null),Rs=bf&&bf.k==Kf?bf:null,dm={lod:Ye.lod,near:Ye.near},Ps=new jl(Re?.refresh?.()||60),Gi=new tc(Jf.length,{lv:pi.get("safe")?9:Rs?Rs.lv:pc?V0(Zf):0,cpu:Rs?.cpu||0,ban:Rs&&Date.now()-Rs.at<4*864e5?Rs.ban:99,fast:Rs?Rs.fast:!0});function Vm(i){let t=Jf[Gi.lv],e=[1,.82,.68][Gi.cpu],n=fc;fc=t.s,sa&&(sa.enabled=t.L),Mc.enabled=t.B,Ye.lod=it.q.lod=dm.lod*e,Ye.near=it.q.near=Math.round(dm.near*e),n!=fc&&mo(),i||Me.set("perf",{k:Kf,at:Date.now(),...Gi.save()})}Vm(1);window.flHz=i=>Ps.hz=i;window.flHeat=i=>Gi.heat=i;window.flTrim=()=>ze.renderLists.dispose();window.flPause=()=>{(J.state=="play"||J.state=="drone")&&En(),Se.c?.suspend()};window.flResume=()=>Se.c?.resume();window.flBack=()=>/load|warm|boot/.test(J.state)||J.state=="menu"&&J.page=="main"?"exit":(J.state=="play"?En():__g.back?__g.back():/pause|tweak/.test(J.state)?En():J.state=="menu"?yo("main"):J.state=="drone"?ir(!1):J.state=="replay"&&Oi.close?.(),"");document.addEventListener("visibilitychange",()=>document.hidden?flPause():flResume());var _n={n:0,t:0,fps:0,a:new Float64Array(90),i:0,cpu:0,calls:0,tri:0},pm=!1;function Hm(i){requestAnimationFrame(Hm);let t=Ps.tick(i);if(!t||J.state=="load"||J.state=="warm")return;let e=performance.now();um+=t,Ka.on&&(ze.info.autoReset=!1,ze.info.reset()),jf(t,um),Cn.shadow.autoUpdate=!(Xn.shadow.needsUpdate&&Cn.shadow.map),yc.begin(),Yn.render(t);let n=yc.end(),s=performance.now()-e;if(pm||(pm=!0,Re?.ready?.()),_n.cpu=ue(_n.cpu,s,.1),_n.a[_n.i++%90]=Ps.gap,_n.n++,i-_n.t>1e3&&(_n.fps=_n.n*1e3/(i-_n.t),_n.n=0,_n.t=i),Ka.tick(t,Vn.bits|0,i2),window.__lock||!/play|menu|drone/.test(J.state))return;let r=Gi.frame(Ps.gap,Ps.step*1e3,n,s);if(r=="level"||r=="cpu")Vm();else if(r){let a=r=="rate120"?120:60;Ps.aim(a),Re?.setHz?.(a),Me.set("perf",{k:Kf,at:Date.now(),...Gi.save()})}}function i2(){let i=Float64Array.from(_n.a).sort(),t=Yn.renderTarget2,e=ze.domElement,n=Gi.stat||{};return _n.calls=ze.info.render.calls,_n.tri=ze.info.render.triangles,`${_n.fps.toFixed(1)} fps  frame ${i[45].toFixed(1)} ms, worst ${i[89].toFixed(0)}  script ${_n.cpu.toFixed(1)}  GPU ${yc.x?yc.ms.toFixed(1):"no timer"}  late ${(n.miss||0)*100|0}%
3D ${t.width}x${t.height} x${t.samples} on ${e.width}x${e.height}, page ${innerWidth}x${innerHeight} @${devicePixelRatio}  ${J.q} step ${Gi.lv+1}/${Jf.length} cpu ${Gi.cpu} floor ${Gi.top}  display ${Ps.hz} Hz, every ${Ps.div}
${Zf}  draws ${_n.calls} triangles ${_n.tri} programs ${ze.info.programs?.length} textures ${ze.info.memory.textures}  ${J.state} ${J.place} ${v.st}
sticks ${[_e.lx,_e.ly,_e.rx,_e.ry,_e.lt,_e.rt].map(s=>(+s||0).toFixed(2)).join(" ")}  sound ${Se.c?.state||"off"}
`}var Qf={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function jf(i,t){Pt.uTime.value=t,RM(i),_e=Vn.read(),window.__inp&&(_e={..._e,...Qf,...window.__inp,e:{..._e.e,...window.__inp.e}});let e=_e.e;if(e.f1&&(J.ov=!J.ov,Me.set("ov2",J.ov)),e.f4&&Om(),J.state=="play"){e.start?En():e.up&&ir(!0),e.r3&&$f(),(Mf=(Mf||0)-i)<0&&(Mf=.25,no=v.st=="ground"&&v.vel.length()<9?it.nearLift(v.pos):null,Tt("lift").hidden=!no,Tt("lift").textContent=Vn.kind=="key"?"Press 2 to ride the lift":Vn.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),Vn.t.x&&(e.x=1,Vn.t.x=0),e.x&&no&&v.st=="ground"&&(v.st="lift",v.lift=no,v.lt=0,Tt("lift").hidden=!0,no=null,st.butT=0,wi(v.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(oe.sp=mt(oe.sp+(e.right?2:-2),0,110),Df=3),e.down&&(oe.sw=!oe.sw,Df=3,wi(oe.sw?"Switch":"Regular")),_e.resp?(io+=i,io>.28&&io<9&&(io=9,qn(),it.update(se.position,20))):io=0;{let a=v.st=="crash"&&v.slo>0&&v.slo<1.5?.34:1;v.slo&&(v.slo+=i),ao=ue(ao,a,Ae(a<1?30:4,i))}Vi+=i*Vt.slow*ao;for(let a in so)so[a]&&(_e.e[a]||=so[a]);let n=Vi>Hi*.001;for(let a in so)so[a]=n?0:_e.e[a];for(;Vi>Hi*.001&&J.state=="play";)Sc(Hi),e.hold=e.lt=e.rt=e.a=0,_e.e!=e&&(_e.e.hold=_e.e.lt=_e.e.rt=_e.e.a=0),Vi-=Hi;sn.lerpVectors(v.prev,v.pos,mt(1+Vi/Hi)),v.pos.distanceTo(v.prev)>3&&sn.copy(v.pos);let s=v.vel.length(),r=i*Vt.slow*ao;st.time+=i,st.maxv=Math.max(st.maxv,s),v.st=="air"&&st.air>.4?(ta=0,Wi(wc())):v.st=="rail"?(ta=0,Wi(mc())):ta>0&&(ta-=i)<=0&&Wi(""),oo(r,t),Rm(r),GM(i),Be.rec(r,{p:sn.toArray(),v:v.vel.toArray(),st:v.st,sl:v.slip+(v.stop||0)*8,tr:Tt("trick").className?Tt("trick").textContent:""}),(t2^=1)&&Se.upd(s,v.st=="ground",v.slip*.12+(v.stop||0)*.8,v.st=="rail"),Se.flow=.35+mt(s/30)*.5,(hc-=i)<0&&(hc=.05,gm(s))}else J.state=="replay"?ZM(i,t):J.state=="drone"?(Um(i,_e),Se.upd(0,0,0,0),oo(i,t),(hc-=i)<0&&(hc=.1,gm(0))):(J.state!="load"&&J.state!="boot"&&(/pause|tweak/.test(J.state)&&(e.start||e.b)?En():J.state=="menu"&&e.b&&J.page!="main"?yo("main"):KM(e)),Se.upd(0,0,0,0),J.state=="menu"&&(ae.on?YM(i,t):(v.wy=0,oo(i,t),WM(t,i),ii.update(i)),Se.c&&!Se.play&&J.mus&&Se.music(!0),Se.flow=.12));if(J.state!="menu"&&se.view&&se.clearViewOffset(),it.H){HM();let n=J.state=="menu"?sn:J.state=="drone"?Ht.t||v.pos:sn;it.update(se.position),Pt.uNear.value=Ye.nr,Pt.uRid.value.copy(n);let s=Pt.uSun.value,r=ro*2/Ye.sh,a=J.state=="drone"?Ht.yaw:J.state=="menu"&&ae.on?0:Ue.yaw,o=e2.copy(n).addScaledVector(fm.set(Math.sin(a),0,Math.cos(a)),J.state=="drone"?0:14);Cn.target.position.set(Math.round(o.x/r/4)*r*4,Math.round(o.y/r/4)*r*4,Math.round(o.z/r/4)*r*4),Cn.position.copy(Cn.target.position).addScaledVector(s,200);let l=n2.copy(n).addScaledVector(fm,95);Tf.distanceTo(l)>16&&(Tf.copy(l),Xn.target.position.copy(l),Xn.position.copy(l).addScaledVector(s,550),Xn.shadow.needsUpdate=!0)}ia.material.uniforms.uC.value.copy(se.position),se.updateMatrixWorld(),ho.uniforms.uT.value=t%10,Cf>0&&(Cf-=i)<=0&&(Tt("note").className="")}var wf=0,mm=!1;function uc(){let i=performance.now();if(i-wf>1500||!wf){wf=i;try{mm=!!(Re&&Re.hasPad&&Re.hasPad())||[...navigator.getGamepads?.()||[]].some(t=>t&&t.connected)}catch{}}return mm}function gm(i){Tt("sp").className=st.time<5||J.state=="drone"||(Df-=.05)>0?"":"dim",Tt("kmh").textContent=Math.round(i*3.6),Tt("sn").textContent=oe.n,Tt("sst").textContent=oe.sw?"Switch":"Regular",Tt("ssp").textContent=oe.sp+" km/h";let t=_e,e=Tt("ov");e.hidden=!J.ov,J.ov&&(Tt("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,Tt("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,Tt("olt").className=t.lt>.1||t.tl||t.hold?"on":"",Tt("ort").className=t.rt>.1||t.tr||t.hold?"on":"",Tt("olg").className=t.lb?"on":"",Tt("org").className=t.rb?"on":""),Tt("touch").hidden=!(Vn.kind=="touch"&&!uc()||pc&&Vn.kind=="key"&&!uc()),Tt("dbt").hidden=(Vn.kind!="touch"||uc())&&!(pc&&Vn.kind=="key"&&!uc()),us.send({t:"s",x:v.pos.x,z:v.pos.z,y:Math.atan2(v.vel.x,v.vel.z),al:v.pos.y,sp:i*3.6,st:v.st,tm:st.time,mx:st.maxv*3.6,mk:[oe.x,oe.z],sw:oe.sw,ss:oe.sp,ti:+(v.tilt||0).toFixed(2),bf:+(v.bf||0).toFixed(2),bx:+(v.bx||0).toFixed(2),n:+((v.st=="air"?0:v.N||0)/9.8).toFixed(1),im:+(v.imb||0).toFixed(2),air:v.st=="air"?+st.air.toFixed(1):0,ht:v.st=="air"?+(v.pos.y-it.height(v.pos.x,v.pos.z)).toFixed(1):0,rot:v.st=="air"?Math.round(Math.abs(st.nf&&Math.abs(st.spin)>1.4?st.tot:st.spin)*57.3):0,lo:+(v.low||0).toFixed(2),gr:Math.round(Math.atan(Math.hypot(...it.grad(v.pos.x,v.pos.z,6)))*57.3)})}window.__g={animate:oo,ttl:()=>fi,RS:St,get rp(){return Be},replayOpen:Of,repDo:Oi,DC:ke,mixSky:zf,DM:ae,demo:If,hat:er,rag:je,crash:bc,getUp:Mm,look:qf,page:yo,TW:Hn,P:v,G:st,S:J,Q:Ye,K:Vt,SP:oe,DR:Ht,world:it,cam:se,cs:Ue,rig:Bf,step:Sc,tick:jf,comp:Yn,start:Yf,spawn:qn,setSpot:Tc,applySky:go,R:ze,loadPlace:Ac,resize:mo,snd:Se,scene:Ke,warm:hs,drone:ir,airName:wc};"serviceWorker"in navigator&&location.protocol=="https:"&&!Re&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([p0(),z0(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>(Xe=new $r(J.look),Be=new nc(Xe),Ke.add(Xe.root),window.__g.sk=Xe,Ac(pi.get("place")&&ni[pi.get("place")]?pi.get("place"):J.place))).then(()=>requestAnimationFrame(Hm));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
