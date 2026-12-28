(()=>{var Md=0,Xh=1,bd=2;var df=1,Kc=2,li=3,Ai=0,tn=1,_e=2,Wn=0,Ss=1,La=2,Yh=3,Zh=4,jc=5,Wi=100,Sd=101,wd=102,Td=103,Ad=104,Qc=200,th=201,Ed=202,Cd=203,gr=204,xr=205,Rd=206,Pd=207,Id=208,Ld=209,Dd=210,Ud=211,Nd=212,Fd=213,zd=214,Rl=0,Pl=1,Il=2,Es=3,Ll=4,Dl=5,Ul=6,Nl=7,pf=0,Od=1,Bd=2,qn=0,kd=1,Vd=2,Hd=3,Gd=4,Wd=5,qd=6,Xd=7,$h="attached",Yd="detached",mf=300,Cs=301,Rs=302,Fl=303,zl=304,co=306,Ps=1e3,hi=1001,Ol=1002,mn=1003,Zd=1004;var jr=1005;var bn=1006,qo=1007;var Gn=1008;var di=1009,gf=1010,xf=1011,vr=1012,eh=1013,pi=1014,In=1015,rn=1016,nh=1017,ih=1018,Is=1020,vf=35902,yf=1021,_f=1022,cn=1023,Mf=1024,bf=1025,ws=1026,Ls=1027,sh=1028,rh=1029,Sf=1030,ah=1031;var oh=1033,Ea=33776,Ca=33777,Ra=33778,Pa=33779,Bl=35840,kl=35841,Vl=35842,Hl=35843,Gl=36196,Wl=37492,ql=37496,Xl=37808,Yl=37809,Zl=37810,$l=37811,Jl=37812,Kl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,Ia=36492,ac=36494,oc=36495,wf=36283,lc=36284,cc=36285,hc=36286;var Da=2300,uc=2301,Xo=2302,Jh=2400,Kh=2401,jh=2402;var $d=3200,ho=3201;var Tf=0,Jd=1,Hn="",Ge="srgb",Ii="srgb-linear",uo="linear",xe="srgb";var os=7680;var Qh=519,Kd=512,jd=513,Qd=514,Af=515,tp=516,ep=517,np=518,ip=519,tu=35044,Ir=35048;var yr="300 es",ui=2e3,Ua=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,Na=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function sp(i,t){return(i%t+t)%t}function Zo(i,t,e){return(1-e)*i+e*t}function nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],x=n[8],g=s[0],m=s[3],p=s[6],M=s[1],y=s[4],v=s[7],w=s[2],T=s[5],E=s[8];return r[0]=a*g+o*M+l*w,r[3]=a*m+o*y+l*T,r[6]=a*p+o*v+l*E,r[1]=c*g+h*M+f*w,r[4]=c*m+h*y+f*T,r[7]=c*p+h*v+f*E,r[2]=d*g+u*M+x*w,r[5]=d*m+u*y+x*T,r[8]=d*p+u*v+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,x=e*f+n*d+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new jt;function Ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rp(){let i=_r("canvas");return i.style.display="block",i}var eu={};function ur(i){i in eu||(eu[i]=!0,console.warn(i))}function ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function op(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ce={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?uo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Ii]:{primaries:nu,whitePoint:su,transfer:uo,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:nu,whitePoint:su,transfer:xe,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});var ls,fc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=_r("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,Fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,sn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=bn,a=Gn,o=cn,l=di,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Vs(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=mf;sn.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(u+1)/2,w=(p+1)/2,T=(h+d)/4,E=(f+g)/4,I=(x+m)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=E/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==d||c!==u||h!==x){let m=1-o,p=l*d+c*u+h*x+f*g,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,p*M);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}let v=o*M;if(l=l*m+d*v,c=c*m+u*v,h=h*m+x*v,f=f*m+g*v,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*u-c*d,t[e+1]=l*x+h*d+c*f-o*u,t[e+2]=c*x+h*u+o*d-l*f,t[e+3]=h*x-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f-d*u*x;break;case"YXZ":this._x=d*h*f+c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f+d*u*x;break;case"ZXY":this._x=d*h*f-c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f-d*u*x;break;case"ZYX":this._x=d*h*f-c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f+d*u*x;break;case"YZX":this._x=d*h*f+c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f-d*u*x;break;case"XZY":this._x=d*h*f-c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f+d*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ko=new D,ou=new Re,Xn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),ta.subVectors(this.max,ir),cs.subVectors(t.a,ir),hs.subVectors(t.b,ir),us.subVectors(t.c,ir),_i.subVectors(hs,cs),Mi.subVectors(us,hs),zi.subVectors(cs,us);let e=[0,-_i.z,_i.y,0,-Mi.z,Mi.y,0,-zi.z,zi.y,_i.z,0,-_i.x,Mi.z,0,-Mi.x,zi.z,0,-zi.x,-_i.y,_i.x,0,-Mi.y,Mi.x,0,-zi.y,zi.x,0];return!jo(e,cs,hs,us,ta)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,cs,hs,us,ta))?!1:(ea.crossVectors(_i,Mi),e=[ea.x,ea.y,ea.z],jo(e,cs,hs,us,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new D,new D,new D,new D,new D,new D,new D,new D],Cn=new D,Qr=new Xn,cs=new D,hs=new D,us=new D,_i=new D,Mi=new D,zi=new D,ir=new D,ta=new D,ea=new D,Oi=new D;function jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var up=new Xn,sr=new D,Qo=new D,gn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Qo)),this.expandByPoint(sr.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new D,tl=new D,na=new D,bi=new D,el=new D,ia=new D,nl=new D,Ds=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tl.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=bi.dot(this.direction),l=-bi.dot(na),c=bi.lengthSq(),h=Math.abs(1-a*a),f,d,u,x;if(h>0)if(f=a*l-o,d=a*o-l,x=r*h,f>=0)if(d>=-x)if(d<=x){let g=1/h;f*=g,d*=g,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tl).addScaledVector(na,d),u}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){el.subVectors(e,t),ia.subVectors(n,t),nl.crossVectors(el,ia);let a=this.direction.dot(nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,t);let l=o*this.direction.dot(ia.crossVectors(bi,ia));if(l<0)return null;let c=o*this.direction.dot(el.cross(bi));if(c<0||l+c>a)return null;let h=-o*bi.dot(nl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,x,g,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,x=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+x*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=x+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,x=c*h,g=c*f;e[0]=d+g*o,e[4]=x*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-x,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,x=c*h,g=c*f;e[0]=d-g*o,e[4]=-a*f,e[8]=x+u*o,e[1]=u+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,x=o*h,g=o*f;e[0]=l*h,e[4]=x*c-u,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=u*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-d*f,e[8]=x*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+x,e[10]=d-g*f}else if(t.order==="XZY"){let d=a*l,u=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+g,e[5]=a*h,e[9]=u*f-x,e[2]=x*f-u,e[6]=o*h,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Si.crossVectors(n,dn),Si.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Si.crossVectors(n,dn)),Si.normalize(),sa.crossVectors(dn,Si),s[0]=Si.x,s[4]=sa.x,s[8]=dn.x,s[1]=Si.y,s[5]=sa.y,s[9]=dn.y,s[2]=Si.z,s[6]=sa.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],x=n[2],g=n[6],m=n[10],p=n[14],M=n[3],y=n[7],v=n[11],w=n[15],T=s[0],E=s[4],I=s[8],S=s[12],b=s[1],R=s[5],U=s[9],L=s[13],N=s[2],k=s[6],H=s[10],Z=s[14],V=s[3],Q=s[7],ut=s[11],wt=s[15];return r[0]=a*T+o*b+l*N+c*V,r[4]=a*E+o*R+l*k+c*Q,r[8]=a*I+o*U+l*H+c*ut,r[12]=a*S+o*L+l*Z+c*wt,r[1]=h*T+f*b+d*N+u*V,r[5]=h*E+f*R+d*k+u*Q,r[9]=h*I+f*U+d*H+u*ut,r[13]=h*S+f*L+d*Z+u*wt,r[2]=x*T+g*b+m*N+p*V,r[6]=x*E+g*R+m*k+p*Q,r[10]=x*I+g*U+m*H+p*ut,r[14]=x*S+g*L+m*Z+p*wt,r[3]=M*T+y*b+v*N+w*V,r[7]=M*E+y*R+v*k+w*Q,r[11]=M*I+y*U+v*H+w*ut,r[15]=M*S+y*L+v*Z+w*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+g*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+m*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],x=t[12],g=t[13],m=t[14],p=t[15],M=f*m*c-g*d*c+g*l*u-o*m*u-f*l*p+o*d*p,y=x*d*c-h*m*c-x*l*u+a*m*u+h*l*p-a*d*p,v=h*g*c-x*f*c+x*o*u-a*g*u-h*o*p+a*f*p,w=x*f*l-h*g*l-x*o*d+a*g*d+h*o*m-a*f*m,T=e*M+n*y+s*v+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=M*E,t[1]=(g*d*r-f*m*r-g*s*u+n*m*u+f*s*p-n*d*p)*E,t[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*E,t[4]=y*E,t[5]=(h*m*r-x*d*r+x*s*u-e*m*u-h*s*p+e*d*p)*E,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*E,t[8]=v*E,t[9]=(x*f*r-h*g*r-x*n*u+e*g*u+h*n*p-e*f*p)*E,t[10]=(a*g*r-x*o*r+x*n*c-e*g*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*E,t[12]=w*E,t[13]=(h*g*s-x*f*s+x*n*d-e*g*d-h*n*m+e*f*m)*E,t[14]=(x*o*s-a*g*s-x*n*l+e*g*l+a*n*m-e*o*m)*E,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,x=r*f,g=a*h,m=a*f,p=o*f,M=l*c,y=l*h,v=l*f,w=n.x,T=n.y,E=n.z;return s[0]=(1-(g+p))*w,s[1]=(u+v)*w,s[2]=(x-y)*w,s[3]=0,s[4]=(u-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(x+y)*E,s[9]=(m-M)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let c=1/r,h=1/a,f=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,x;if(o===ui)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ua)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,u=(n+s)*h,x,g;if(o===ui)x=(a+r)*f,g=-2*f;else if(o===Ua)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new D,Rn=new It,fp=new D(0,0,0),dp=new D(1,1,1),Si=new D,sa=new D,dn=new D,lu=new It,cu=new Re,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,hu=new D,ds=new Re,ri=new It,ra=new D,rr=new D,mp=new D,gp=new Re,uu=new D(1,0,0),fu=new D(0,1,0),du=new D(0,0,1),pu={type:"added"},xp={type:"removed"},ps={type:"childadded",child:null},il={type:"childremoved",child:null},Oe=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Sn,n=new Re,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new jt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(rr,ra,this.up):ri.lookAt(ra,rr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ri),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new D(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new D,ai=new D,sl=new D,oi=new D,ms=new D,gs=new D,mu=new D,rl=new D,al=new D,ol=new D,ll=new fe,cl=new fe,hl=new fe,qi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),ai.subVectors(n,e),sl.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ai),l=Pn.dot(sl),c=ai.dot(ai),h=ai.dot(sl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(hl,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),ai.subVectors(t,e),Pn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Pn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),rl.subVectors(t,n);let l=ms.dot(rl),c=gs.dot(rl);if(l<=0&&c<=0)return e.copy(n);al.subVectors(t,s);let h=ms.dot(al),f=gs.dot(al);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);ol.subVectors(t,r);let u=ms.dot(ol),x=gs.dot(ol);if(x>=0&&u<=x)return e.copy(r);let g=u*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(gs,o);let m=h*x-u*f;if(m<=0&&f-h>=0&&u-x>=0)return mu.subVectors(r,s),o=(f-h)/(f-h+(u-x)),e.copy(s).addScaledVector(mu,o);let p=1/(m+g+d);return a=g*p,o=d*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=sp(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ul(a,r,t+1/3),this.g=ul(a,r,t),this.b=ul(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ce.fromWorkingColorSpace(Qe.copy(this),t),Math.round(qe(Qe.r*255,0,255))*65536+Math.round(qe(Qe.g*255,0,255))*256+Math.round(qe(Qe.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ge){ce.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(aa);let n=Zo(wi.h,aa.h,e),s=Zo(wi.s,aa.s,e),r=Zo(wi.l,aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new xt;xt.NAMES=Cf;var vp=0,mi=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Vs(),this.name="",this.blending=Ss,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gr,this.blendDst=xr,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gr&&(n.blendSrc=this.blendSrc),this.blendDst!==xr&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new D,oa=new ot,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tu&&(t.usage=this.usage),t}};var Ba=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ka=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=0,Mn=new It,fl=new Oe,xs=new D,pn=new Xn,ar=new Xn,He=new D,ue=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?ka:Ba)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(pn.min,ar.min),pn.expandByPoint(He),He.addVectors(pn.max,ar.max),pn.expandByPoint(He)):(pn.expandByPoint(ar.min),pn.expandByPoint(ar.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),He.add(xs)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let c=new D,h=new D,f=new D,d=new ot,u=new ot,x=new ot,g=new D,m=new D;function p(I,S,b){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,I),u.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),h.sub(c),f.sub(c),u.sub(d),x.sub(d);let R=1/(u.x*x.y-x.x*u.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(R),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-x.x).multiplyScalar(R),o[I].add(g),o[S].add(g),o[b].add(g),l[I].add(m),l[S].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,S=M.length;I<S;++I){let b=M[I],R=b.start,U=b.count;for(let L=R,N=R+U;L<N;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new D,v=new D,w=new D,T=new D;function E(I){w.fromBufferAttribute(s,I),T.copy(w);let S=o[I];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(T,S);let R=v.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,S=M.length;I<S;++I){let b=M[I],R=b.start,U=b.count;for(let L=R,N=R+U;L<N;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[u++]}return new ge(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new It,Bi=new Ds,la=new gn,xu=new D,ca=new D,ha=new D,ua=new D,dl=new D,fa=new D,vu=new D,da=new D,ae=class extends Oe{constructor(t=new ue,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(dl.fromBufferAttribute(f,t),a?fa.addScaledVector(dl,h):fa.addScaledVector(dl.sub(e),h))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(la.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(la,xu)===null||Bi.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,w=y;v<w;v+=3){let T=o.getX(v),E=o.getX(v+1),I=o.getX(v+2);s=pa(this,p,t,n,c,h,f,T,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let m=x,p=g;m<p;m+=3){let M=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=pa(this,a,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,w=y;v<w;v+=3){let T=v,E=v+1,I=v+2;s=pa(this,p,t,n,c,h,f,T,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=x,p=g;m<p;m+=3){let M=m,y=m+1,v=m+2;s=pa(this,a,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _p(i,t,e,n,s,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ai,o),l===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,ua);let h=_p(i,t,e,n,ca,ha,ua,vu);if(h){let f=new D;qi.getBarycoord(vu,ca,ha,ua,f),s&&(h.uv=qi.getInterpolatedAttribute(s,o,l,c,f,new ot)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,l,c,f,new ot)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};qi.getNormal(ca,ha,ua,d.normal),h.face=d,h.barycoord=f}return h}var ze=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function x(g,m,p,M,y,v,w,T,E,I,S){let b=v/E,R=w/I,U=v/2,L=w/2,N=T/2,k=E+1,H=I+1,Z=0,V=0,Q=new D;for(let ut=0;ut<H;ut++){let wt=ut*R-L;for(let Nt=0;Nt<k;Nt++){let Zt=Nt*b-U;Q[g]=Zt*M,Q[m]=wt*y,Q[p]=N,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Nt/E),f.push(1-ut/I),Z+=1}}for(let ut=0;ut<I;ut++)for(let wt=0;wt<E;wt++){let Nt=d+wt+k*ut,Zt=d+wt+k*(ut+1),X=d+(wt+1)+k*(ut+1),nt=d+(wt+1)+k*ut;l.push(Nt,Zt,nt),l.push(Zt,X,nt),V+=6}o.addGroup(u,V,S),u+=V,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Us(i[e]);for(let s in n)t[s]=n[s]}return t}function Mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Hs={clone:Us,merge:nn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Va=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new D,yu=new ot,_u=new ot,Xe=class extends Va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,yu,_u),e.subVectors(_u,yu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,ys=1,mc=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(vs,ys,t,e);s.layers=this.layers,this.add(s);let r=new Xe(vs,ys,t,e);r.layers=this.layers,this.add(r);let a=new Xe(vs,ys,t,e);a.layers=this.layers,this.add(a);let o=new Xe(vs,ys,t,e);o.layers=this.layers,this.add(o);let l=new Xe(vs,ys,t,e);l.layers=this.layers,this.add(l);let c=new Xe(vs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ha=class extends sn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Wn});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=bn),new mc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pl=new D,wp=new D,Tp=new jt,ci=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new gn,ma=new D,Mr=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],x=s[9],g=s[10],m=s[11],p=s[12],M=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-u,v-p).normalize(),n[1].setComponents(l+r,d+c,m+u,v+p).normalize(),n[2].setComponents(l+a,d+h,m+x,v+M).normalize(),n[3].setComponents(l-a,d-h,m-x,v-M).normalize(),n[4].setComponents(l-o,d-f,m-g,v-y).normalize(),e===ui)n[5].setComponents(l+o,d+f,m+g,v+y).normalize();else if(e===Ua)n[5].setComponents(o,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ap(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,x)=>u.start-x.start);let d=0;for(let u=1;u<f.length;u++){let x=f[d],g=f[u];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,x=f.length;u<x;u++){let g=f[u];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ci=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let y=0;y<c;y++){let v=y*f-r;x.push(v,-M,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let y=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),T=M+1+c*p;u.push(y,v,T),u.push(v,w,T)}this.setIndex(u),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Tm=`struct PhysicalMaterial {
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
}`,Am=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,U0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,tg=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Ep,alphahash_pars_fragment:Cp,alphamap_fragment:Rp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Up,batching_pars_vertex:Np,batching_vertex:Fp,begin_vertex:zp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:kp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:qp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:$p,common:Jp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:om,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:xm,lights_pars_begin:vm,lights_toon_fragment:_m,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Am,lights_fragment_maps:Em,lights_fragment_end:Cm,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Um,map_particle_fragment:Nm,map_particle_pars_fragment:Fm,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:km,morphnormal_vertex:Vm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Gm,normal_fragment_begin:Wm,normal_fragment_maps:qm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:Zm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Qm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:v0,tonemapping_pars_fragment:y0,transmission_fragment:_0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:T0,background_vert:A0,background_frag:E0,backgroundCube_vert:C0,backgroundCube_frag:R0,cube_vert:P0,cube_frag:I0,depth_vert:L0,depth_frag:D0,distanceRGBA_vert:U0,distanceRGBA_frag:N0,equirect_vert:F0,equirect_frag:z0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:k0,meshbasic_frag:V0,meshlambert_vert:H0,meshlambert_frag:G0,meshmatcap_vert:W0,meshmatcap_frag:q0,meshnormal_vert:X0,meshnormal_frag:Y0,meshphong_vert:Z0,meshphong_frag:$0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:tg,points_frag:eg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},ht={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:nn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new xt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:nn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:nn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:nn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new xt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:nn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:nn([ht.points,ht.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:nn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:nn([ht.common,ht.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:nn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:nn([ht.sprite,ht.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:nn([ht.common,ht.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:nn([ht.lights,ht.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var ga={r:0,b:0,g:0},Vi=new Sn,ag=new It;function og(i,t,e,n,s,r,a){let o=new xt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function g(M){let y=!1,v=x(M);v===null?p(o,l):v&&v.isColor&&(p(v,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let v=x(y);v&&(v.isCubeTexture||v.mapping===co)?(h===void 0&&(h=new ae(new ze(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Us(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(y.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Vi)),h.material.toneMapped=ce.getTransfer(v.colorSpace)!==xe,(f!==v||d!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ae(new Ci(2,2),new we({name:"BackgroundMaterial",uniforms:Us(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(ga,Rf(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:g,addToRenderList:m}}function lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,R,U,L,N){let k=!1,H=f(L,U,R);r!==H&&(r=H,c(r.object)),k=u(b,L,U,N),k&&x(b,L,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(b,R,U,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,R,U){let L=U.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let k=N[R.id];k===void 0&&(k={},N[R.id]=k);let H=k[L];return H===void 0&&(H=d(l()),k[L]=H),H}function d(b){let R=[],U=[],L=[];for(let N=0;N<e;N++)R[N]=0,U[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:L,object:b,attributes:{},index:null}}function u(b,R,U,L){let N=r.attributes,k=R.attributes,H=0,Z=U.getAttributes();for(let V in Z)if(Z[V].location>=0){let ut=N[V],wt=k[V];if(wt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function x(b,R,U,L){let N={},k=R.attributes,H=0,Z=U.getAttributes();for(let V in Z)if(Z[V].location>=0){let ut=k[V];ut===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor));let wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),N[V]=wt,H++}r.attributes=N,r.attributesNum=H,r.index=L}function g(){let b=r.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){let U=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;U[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),N[b]!==R&&(i.vertexAttribDivisor(b,R),N[b]=R)}function M(){let b=r.newAttributes,R=r.enabledAttributes;for(let U=0,L=R.length;U<L;U++)R[U]!==b[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function y(b,R,U,L,N,k,H){H===!0?i.vertexAttribIPointer(b,R,U,N,k):i.vertexAttribPointer(b,R,U,L,N,k)}function v(b,R,U,L){g();let N=L.attributes,k=U.getAttributes(),H=R.defaultAttributeValues;for(let Z in k){let V=k[Z];if(V.location>=0){let Q=N[Z];if(Q===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let ut=Q.normalized,wt=Q.itemSize,Nt=t.get(Q);if(Nt===void 0)continue;let Zt=Nt.buffer,X=Nt.type,nt=Nt.bytesPerElement,Mt=X===i.INT||X===i.UNSIGNED_INT||Q.gpuType===eh;if(Q.isInterleavedBufferAttribute){let lt=Q.data,Lt=lt.stride,ct=Q.offset;if(lt.isInstancedInterleavedBuffer){for(let vt=0;vt<V.locationSize;vt++)p(V.location+vt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let vt=0;vt<V.locationSize;vt++)m(V.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let vt=0;vt<V.locationSize;vt++)y(V.location+vt,wt/V.locationSize,X,ut,Lt*nt,(ct+wt/V.locationSize*vt)*nt,Mt)}else{if(Q.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt,Q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let lt=0;lt<V.locationSize;lt++)y(V.location+lt,wt/V.locationSize,X,ut,wt*nt,wt/V.locationSize*lt*nt,Mt)}}else if(H!==void 0){let ut=H[Z];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(V.location,ut);break;case 3:i.vertexAttrib3fv(V.location,ut);break;case 4:i.vertexAttrib4fv(V.location,ut);break;default:i.vertexAttrib1fv(V.location,ut)}}}}M()}function w(){I();for(let b in n){let R=n[b];for(let U in R){let L=R[U];for(let N in L)h(L[N].object),delete L[N];delete R[U]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let U in R){let L=R[U];for(let N in L)h(L[N].object),delete L[N];delete R[U]}delete n[b.id]}function E(b){for(let R in n){let U=n[R];if(U[b.id]===void 0)continue;let L=U[b.id];for(let N in L)h(L[N].object),delete L[N];delete U[b.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function cg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let x=0;x<f;x++)u+=h[x];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*d[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==di&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,y=M*4,v=p.clippingState||null;l.value=v,v=h(x,d,y,u);for(let w=0;w!==y;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=u+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=u;y!==g;++y,v+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function fg(i){let t=new WeakMap;function e(a,o){return o===Fl?a.mapping=Cs:o===zl&&(a.mapping=Rs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fl||o===zl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new gc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ri=class extends Va{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,Mu=[.125,.215,.35,.446,.526,.582],Xi=20,ml=new Ri,bu=new xt,gl=null,xl=0,vl=0,yl=!1,Gi=(1+Math.sqrt(5))/2,_s=1/Gi,Su=[new D(-Gi,_s,0),new D(Gi,_s,0),new D(-_s,0,Gi),new D(_s,0,Gi),new D(0,Gi,-_s),new D(0,Gi,_s),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,xl,vl),this._renderer.xr.enabled=yl,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:rn,format:cn,colorSpace:Ii,depthBuffer:!1},s=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=pg(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(bu),h.toneMapping=qn,h.autoClear=!1;let u=new wn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),x=new ae(new ze,u),g=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,g=!0):(u.color.copy(bu),g=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;xa(s,M*y,p>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cs||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ml)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Su[(s-r-1)%Su.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ae(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Xi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],M=0;for(let E=0;E<Xi;++E){let I=E/g,S=Math.exp(-I*I/2);p.push(S),E===0?M+=S:E<m&&(M+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let v=this._sizeLods[s],w=3*v*(s>y-bs?s-y+bs:0),T=4*(this._cubeSize-v);xa(e,w,T,3*v,2*v),l.setRenderTarget(e),l.render(f,ml)}};function dg(i){let t=[],e=[],n=[],s=i,r=i-bs+1+Mu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-bs?l=Mu[a-i+bs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*u),y=new Float32Array(m*x*u),v=new Float32Array(p*x*u);for(let T=0;T<u;T++){let E=T%3*2/3-1,I=T>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];M.set(S,g*x*T),y.set(d,m*x*T);let b=[T,T,T,T,T,T];v.set(b,p*x*T)}let w=new ue;w.setAttribute("position",new ge(M,g)),w.setAttribute("uv",new ge(y,m)),w.setAttribute("faceIndex",new ge(v,p)),t.push(w),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(i,t,e){let n=new Ne(i,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pg(i,t,e){let n=new Float32Array(Xi),s=new D(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Tu(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Au(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function mg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fl||l===zl,h=l===Cs||l===Rs;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ns(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ns(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function gg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let x in u){let g=u[x];for(let m=0,p=g.length;m<p;m++)t.update(g[m],i.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,x=f.attributes.position,g=0;if(u!==null){let M=u.array;g=u.version;for(let y=0,v=M.length;y<v;y+=3){let w=M[y+0],T=M[y+1],E=M[y+2];d.push(w,T,T,E,E,w)}}else if(x!==void 0){let M=x.array;g=x.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let w=y+0,T=y+1,E=y+2;d.push(w,T,T,E,E,w)}}else return;let m=new(Ef(d)?ka:Ba)(d,1);m.version=g;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function vg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,d*a,x),e.update(u,n,x))}function h(d,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=u[p];e.update(m,n,1)}function f(d,u,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=u[M]*g[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;u===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*f),E=new za(T,v,w,f);E.type=In,E.needsUpdate=!0;let I=y*4;for(let b=0;b<f;b++){let R=m[b],U=p[b],L=M[b],N=v*w*4*b;for(let k=0;k<R.count;k++){let H=k*I;u===!0&&(s.fromBufferAttribute(R,k),T[N+H+0]=s.x,T[N+H+1]=s.y,T[N+H+2]=s.z,T[N+H+3]=0),x===!0&&(s.fromBufferAttribute(U,k),T[N+H+4]=s.x,T[N+H+5]=s.y,T[N+H+6]=s.z,T[N+H+7]=0),g===!0&&(s.fromBufferAttribute(L,k),T[N+H+8]=s.x,T[N+H+9]=s.y,T[N+H+10]=s.z,T[N+H+11]=L.itemSize===4?s.w:1)}}d={count:f,texture:E,size:new ot(v,w)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let x=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Mg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fs=class extends sn{constructor(t,e,n,s,r,a,o,l,c,h=ws){if(h!==ws&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=pi),n===void 0&&h===Ls&&(n=Is),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},If=new sn,Eu=new Fs(1,1),Lf=new za,Df=new pc,Uf=new Ha,Cu=[],Ru=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),ke(e,n)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),ke(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),ke(e,n)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=Af,r=Eu):r=If,e.setTexture2D(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Df,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uf,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lf,s)}function Vg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}function Hg(i,t){i.uniform1fv(this.addr,t)}function Gg(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function qg(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yg(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zg(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function Jg(i,t){i.uniform2iv(this.addr,t)}function Kg(i,t){i.uniform3iv(this.addr,t)}function jg(i,t){i.uniform4iv(this.addr,t)}function Qg(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||If,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Df,r[a])}function rx(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Uf,r[a])}function ax(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lf,r[a])}function ox(i){switch(i){case 5126:return Hg;case 35664:return Gg;case 35665:return Wg;case 35666:return qg;case 35674:return Xg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){let n=i.name,s=n.length;for(_l.lastIndex=0;;){let r=_l.exec(n),a=_l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(e,c===void 0?new xc(o,i,t):new vc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new yc(o),Du(e,f)),e=f}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cx=37297,hx=0;function ux(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nu=new jt;function fx(i){ce._getMatrix(Nu,ce.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(t),a)}else return s}function dx(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(i,t){let e;switch(t){case kd:e="Linear";break;case Vd:e="Reinhard";break;case Hd:e="Cineon";break;case Gd:e="ACESFilmic";break;case qd:e="AgX";break;case Xd:e="Neutral";break;case Wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var va=new D;function mx(){ce.getLuminanceCoefficients(va);let i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fr(i){return i!==""}function zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(yx,Mx)}var _x=new Map;function Mx(i,t){let e=$t[t];if(e===void 0){let n=_x.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(bx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===df?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ex(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pf:t="ENVMAP_BLENDING_MULTIPLY";break;case Od:t="ENVMAP_BLENDING_MIX";break;case Bd:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wx(e),c=Tx(e),h=Ax(e),f=Ex(e),d=Cx(e),u=gx(e),x=xx(r),g=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?$t.tonemapping_pars_fragment:"",e.toneMapping!==qn?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),a=_c(a),a=zu(a,e),a=Ou(a,e),o=_c(o),o=zu(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+a,v=M+p+o,w=Uu(s,s.VERTEX_SHADER,y),T=Uu(s,s.FRAGMENT_SHADER,v);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g).trim(),L=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(T).trim(),k=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{let Z=Fu(s,w,"vertex"),V=Fu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(L===""||N==="")&&(H=!1);H&&(R.diagnostics={runnable:k,programLog:U,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(T),I=new As(s,g),S=vx(s,g)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,cx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Px=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Ix(i,t,e,n,s,r,a){let o=new Oa,l=new Mc,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,R,U,L){let N=U.fog,k=L.geometry,H=S.isMeshStandardMaterial?U.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),V=Z&&Z.mapping===co?Z.image.height:null,Q=x[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ut=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,wt=ut!==void 0?ut.length:0,Nt=0;k.morphAttributes.position!==void 0&&(Nt=1),k.morphAttributes.normal!==void 0&&(Nt=2),k.morphAttributes.color!==void 0&&(Nt=3);let Zt,X,nt,Mt;if(Q){let me=Vn[Q];Zt=me.vertexShader,X=me.fragmentShader}else Zt=S.vertexShader,X=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),Mt=l.getFragmentShaderID(S);let lt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),ct=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,yt=!!S.map,at=!!S.matcap,Wt=!!Z,z=!!S.aoMap,Je=!!S.lightMap,se=!!S.bumpMap,re=!!S.normalMap,Ft=!!S.displacementMap,ye=!!S.emissiveMap,Tt=!!S.metalnessMap,P=!!S.roughnessMap,A=S.anisotropy>0,G=S.clearcoat>0,J=S.dispersion>0,et=S.iridescence>0,$=S.sheen>0,Rt=S.transmission>0,dt=A&&!!S.anisotropyMap,_t=G&&!!S.clearcoatMap,le=G&&!!S.clearcoatNormalMap,st=G&&!!S.clearcoatRoughnessMap,bt=et&&!!S.iridescenceMap,Ot=et&&!!S.iridescenceThicknessMap,kt=$&&!!S.sheenColorMap,St=$&&!!S.sheenRoughnessMap,oe=!!S.specularMap,te=!!S.specularColorMap,be=!!S.specularIntensityMap,F=Rt&&!!S.transmissionMap,ft=Rt&&!!S.thicknessMap,Y=!!S.gradientMap,j=!!S.alphaMap,gt=S.alphaTest>0,pt=!!S.alphaHash,Jt=!!S.extensions,De=qn;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(De=i.toneMapping);let Ke={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:X,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:ct,instancingColor:ct&&L.instanceColor!==null,instancingMorph:ct&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ii,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:at,envMap:Wt,envMapMode:Wt&&Z.mapping,envMapCubeUVHeight:V,aoMap:z,lightMap:Je,bumpMap:se,normalMap:re,displacementMap:d&&Ft,emissiveMap:ye,normalMapObjectSpace:re&&S.normalMapType===Jd,normalMapTangentSpace:re&&S.normalMapType===Tf,metalnessMap:Tt,roughnessMap:P,anisotropy:A,anisotropyMap:dt,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:le,clearcoatRoughnessMap:st,dispersion:J,iridescence:et,iridescenceMap:bt,iridescenceThicknessMap:Ot,sheen:$,sheenColorMap:kt,sheenRoughnessMap:St,specularMap:oe,specularColorMap:te,specularIntensityMap:be,transmission:Rt,transmissionMap:F,thicknessMap:ft,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Ss&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:gt,alphaHash:pt,combine:S.combine,mapUv:yt&&g(S.map.channel),aoMapUv:z&&g(S.aoMap.channel),lightMapUv:Je&&g(S.lightMap.channel),bumpMapUv:se&&g(S.bumpMap.channel),normalMapUv:re&&g(S.normalMap.channel),displacementMapUv:Ft&&g(S.displacementMap.channel),emissiveMapUv:ye&&g(S.emissiveMap.channel),metalnessMapUv:Tt&&g(S.metalnessMap.channel),roughnessMapUv:P&&g(S.roughnessMap.channel),anisotropyMapUv:dt&&g(S.anisotropyMap.channel),clearcoatMapUv:_t&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&g(S.sheenRoughnessMap.channel),specularMapUv:oe&&g(S.specularMap.channel),specularColorMapUv:te&&g(S.specularColorMap.channel),specularIntensityMapUv:be&&g(S.specularIntensityMap.channel),transmissionMapUv:F&&g(S.transmissionMap.channel),thicknessMapUv:ft&&g(S.thicknessMap.channel),alphaMapUv:j&&g(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(yt||j),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Lt,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===xe,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_e,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&S.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let b=x[S.type],R;if(b){let U=Vn[b];R=Hs.clone(U.uniforms)}else R=S.uniforms;return R}function w(S,b){let R;for(let U=0,L=h.length;U<L;U++){let N=h[U];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Rx(i,b,S,r),h.push(R)),R}function T(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:I}}function Lx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,x,g,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),t++,p}function o(f,d,u,x,g,m){let p=a(f,d,u,x,g,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,x,g,m){let p=a(f,d,u,x,g,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Dx),n.length>1&&n.sort(d||Vu),s.length>1&&s.sort(d||Vu)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hu,i.set(n,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new xt};break;case"SpotLight":e={position:new D,direction:new D,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new It,a=new It;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,x=0,g=0,m=0,p=0,M=0,y=0,v=0,w=0,T=0,E=0;c.sort(Ox);for(let S=0,b=c.length;S<b;S++){let R=c[S],U=R.color,L=R.intensity,N=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*L,f+=U.g*L,d+=U.b*L;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],L);E++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=R.shadow.matrix,M++}n.directional[u]=H,u++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(L),H.distance=N,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[g]=H;let Z=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Z.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[g]=Z.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=k,v++}g++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(U).multiplyScalar(L),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=R.shadow.matrix,y++}n.point[x]=H,x++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(L),H.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==u||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.directionalLength=u,I.pointLength=x,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=w,I.numLightProbes=E,n.version=zx++)}function l(c,h){let f=0,d=0,u=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Gu(i){let t=new Bx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gu(i),t.set(s,[o])):r>=a.length?(o=new Gu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zs=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Gx(i,t,e){let n=new Mr,s=new ot,r=new ot,a=new fe,o=new zs({depthPacking:ho}),l=new Sc,c={},h=e.maxTextureSize,f={[Ai]:tn,[tn]:Ai,[_e]:_e},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let x=new ue;x.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ae(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let p=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Wn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==li&&this.type===li,N=p===li&&this.type!==li;for(let k=0,H=T.length;k<H;k++){let Z=T[k],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||L===!0||N===!0){let wt=this.type!==li?{minFilter:mn,magFilter:mn}:{};V.map!==null&&V.map.dispose(),V.map=new Ne(s.x,s.y,wt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ut=V.getViewportCount();for(let wt=0;wt<ut;wt++){let Nt=V.getViewport(wt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),U.viewport(a),V.updateMatrices(Z,wt),n=V.getFrustum(),v(E,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===li&&M(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,R)};function M(T,E){let I=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ne(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,I,d,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,I,u,g,null)}function y(T,E,I,S){let b=null,R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=I.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=b.uuid,L=E.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let k=N[L];k===void 0&&(k=b.clone(),N[L]=k,E.addEventListener("dispose",w)),b=k}if(b.visible=E.visible,b.wireframe=E.wireframe,S===li?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:f[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=I}return b}function v(T,E,I,S,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===li)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let L=t.update(T),N=T.material;if(Array.isArray(N)){let k=L.groups;for(let H=0,Z=k.length;H<Z;H++){let V=k[H],Q=N[V.materialIndex];if(Q&&Q.visible){let ut=y(T,Q,S,b);T.onBeforeShadow(i,T,E,I,L,ut,V),i.renderBufferDirect(I,null,L,ut,T,V),T.onAfterShadow(i,T,E,I,L,ut,V)}}}else if(N.visible){let k=y(T,N,S,b);T.onBeforeShadow(i,T,E,I,L,k,null),i.renderBufferDirect(I,null,L,k,T,null),T.onAfterShadow(i,T,E,I,L,k,null)}}let U=T.children;for(let L=0,N=U.length;L<N;L++)v(U[L],E,I,S,b)}function w(T){T.target.removeEventListener("dispose",w);for(let I in c){let S=c[I],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Wx={[Rl]:Pl,[Il]:Ul,[Ll]:Nl,[Es]:Dl,[Pl]:Rl,[Ul]:Il,[Nl]:Ll,[Dl]:Es};function qx(i,t){function e(){let F=!1,ft=new fe,Y=null,j=new fe(0,0,0,0);return{setMask:function(gt){Y!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),Y=gt)},setLocked:function(gt){F=gt},setClear:function(gt,pt,Jt,De,Ke){Ke===!0&&(gt*=De,pt*=De,Jt*=De),ft.set(gt,pt,Jt,De),j.equals(ft)===!1&&(i.clearColor(gt,pt,Jt,De),j.copy(ft))},reset:function(){F=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,Y=null,j=null,gt=null;return{setReversed:function(pt){if(ft!==pt){let Jt=t.get("EXT_clip_control");ft?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let De=gt;gt=null,this.setClear(De)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(pt){Y!==pt&&!F&&(i.depthMask(pt),Y=pt)},setFunc:function(pt){if(ft&&(pt=Wx[pt]),j!==pt){switch(pt){case Rl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=pt}},setLocked:function(pt){F=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){F=!1,Y=null,j=null,gt=null,ft=!1}}}function s(){let F=!1,ft=null,Y=null,j=null,gt=null,pt=null,Jt=null,De=null,Ke=null;return{setTest:function(me){F||(me?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(me){ft!==me&&!F&&(i.stencilMask(me),ft=me)},setFunc:function(me,An,ei){(Y!==me||j!==An||gt!==ei)&&(i.stencilFunc(me,An,ei),Y=me,j=An,gt=ei)},setOp:function(me,An,ei){(pt!==me||Jt!==An||De!==ei)&&(i.stencilOp(me,An,ei),pt=me,Jt=An,De=ei)},setLocked:function(me){F=me},setClear:function(me){Ke!==me&&(i.clearStencil(me),Ke=me)},reset:function(){F=!1,ft=null,Y=null,j=null,gt=null,pt=null,Jt=null,De=null,Ke=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],x=null,g=!1,m=null,p=null,M=null,y=null,v=null,w=null,T=null,E=new xt(0,0,0),I=0,S=!1,b=null,R=null,U=null,L=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let Q=null,ut={},wt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Zt=new fe().fromArray(wt),X=new fe().fromArray(Nt);function nt(F,ft,Y,j){let gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(F,pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<Y;Jt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ft+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}let Mt={};Mt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Es),se(!1),re(Xh),lt(i.CULL_FACE),z(Wn);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ct(F,ft){return f[F]!==ft?(i.bindFramebuffer(F,ft),f[F]=ft,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ft),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function vt(F,ft){let Y=u,j=!1;if(F){Y=d.get(ft),Y===void 0&&(Y=[],d.set(ft,Y));let gt=F.textures;if(Y.length!==gt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Jt=gt.length;pt<Jt;pt++)Y[pt]=i.COLOR_ATTACHMENT0+pt;Y.length=gt.length,j=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,j=!0);j&&i.drawBuffers(Y)}function yt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let at={[Wi]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};at[Td]=i.MIN,at[Ad]=i.MAX;let Wt={[Qc]:i.ZERO,[th]:i.ONE,[Ed]:i.SRC_COLOR,[gr]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[xr]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(F,ft,Y,j,gt,pt,Jt,De,Ke,me){if(F===Wn){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),F!==jc){if(F!==m||me!==S){if((p!==Wi||v!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,v=Wi),me)switch(F){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,w=null,T=null,E.set(0,0,0),I=0,m=F,S=me}return}gt=gt||ft,pt=pt||Y,Jt=Jt||j,(ft!==p||gt!==v)&&(i.blendEquationSeparate(at[ft],at[gt]),p=ft,v=gt),(Y!==M||j!==y||pt!==w||Jt!==T)&&(i.blendFuncSeparate(Wt[Y],Wt[j],Wt[pt],Wt[Jt]),M=Y,y=j,w=pt,T=Jt),(De.equals(E)===!1||Ke!==I)&&(i.blendColor(De.r,De.g,De.b,Ke),E.copy(De),I=Ke),m=F,S=!1}function Je(F,ft){F.side===_e?Lt(i.CULL_FACE):lt(i.CULL_FACE);let Y=F.side===tn;ft&&(Y=!Y),se(Y),F.blending===Ss&&F.transparent===!1?z(Wn):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let j=F.stencilWrite;o.setTest(j),j&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function re(F){F!==Md?(lt(i.CULL_FACE),F!==R&&(F===Xh?i.cullFace(i.BACK):F===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),R=F}function Ft(F){F!==U&&(H&&i.lineWidth(F),U=F)}function ye(F,ft,Y){F?(lt(i.POLYGON_OFFSET_FILL),(L!==ft||N!==Y)&&(i.polygonOffset(ft,Y),L=ft,N=Y)):Lt(i.POLYGON_OFFSET_FILL)}function Tt(F){F?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+k-1),Q!==F&&(i.activeTexture(F),Q=F)}function A(F,ft,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+k-1:Y=Q);let j=ut[Y];j===void 0&&(j={type:void 0,texture:void 0},ut[Y]=j),(j.type!==F||j.texture!==ft)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(F,ft||Mt[F]),j.type=F,j.texture=ft)}function G(){let F=ut[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){Zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function St(F){X.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function oe(F,ft){let Y=c.get(ft);Y===void 0&&(Y=new WeakMap,c.set(ft,Y));let j=Y.get(F);j===void 0&&(j=i.getUniformBlockIndex(ft,F.name),Y.set(F,j))}function te(F,ft){let j=c.get(ft).get(F);l.get(ft)!==j&&(i.uniformBlockBinding(ft,j,F.__bindingPointIndex),l.set(ft,j))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ut={},f={},d=new WeakMap,u=[],x=null,g=!1,m=null,p=null,M=null,y=null,v=null,w=null,T=null,E=new xt(0,0,0),I=0,S=!1,b=null,R=null,U=null,L=null,N=null,Zt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:ct,drawBuffers:vt,useProgram:yt,setBlending:z,setMaterial:Je,setFlipSided:se,setCullFace:re,setLineWidth:Ft,setPolygonOffset:ye,setScissorTest:Tt,activeTexture:P,bindTexture:A,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:bt,texImage3D:Ot,updateUBOMapping:oe,uniformBlockBinding:te,texStorage2D:le,texStorage3D:st,texSubImage2D:$,texSubImage3D:Rt,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:kt,viewport:St,reset:be}}function Wu(i,t,e,n){let s=Xx(n);switch(e){case yf:return i*t;case Mf:return i*t;case bf:return i*t*2;case sh:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case Sf:return i*t*2/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case _f:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case oh:return i*t*4/s.components*s.byteLength;case Ea:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case Bl:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case ac:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wf:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(i){switch(i){case di:case gf:return{byteLength:1,components:1};case vr:case xf:case rn:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case pi:case eh:case In:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return u?new OffscreenCanvas(P,A):_r("canvas")}function g(P,A,G){let J=1,et=Tt(P);if((et.width>G||et.height>G)&&(J=G/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(J*et.width),Rt=Math.floor(J*et.height);f===void 0&&(f=x($,Rt));let dt=A?x($,Rt):f;return dt.width=$,dt.height=Rt,dt.getContext("2d").drawImage(P,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Rt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,A,G,J,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=A;if(A===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),A===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),A===i.RGBA){let Rt=et?uo:ce.getTransfer(J);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=Rt===xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,A){let G;return P?A===null||A===pi||A===Is?G=i.DEPTH24_STENCIL8:A===In?G=i.DEPTH32F_STENCIL8:A===vr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pi||A===Is?G=i.DEPTH_COMPONENT24:A===In?G=i.DEPTH_COMPONENT32F:A===vr&&(G=i.DEPTH_COMPONENT16),G}function w(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==bn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),I(A),A.isVideoTexture&&h.delete(A)}function E(P){let A=P.target;A.removeEventListener("dispose",E),b(A)}function I(P){let A=n.get(P);if(A.__webglInit===void 0)return;let G=P.source,J=d.get(G);if(J){let et=J[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(P),Object.keys(J).length===0&&d.delete(G)}n.remove(P)}function S(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let G=P.source,J=d.get(G);delete J[A.__cacheKey],a.memory.textures--}function b(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let et=0;et<A.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(A.__webglFramebuffer[J][et]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=P.textures;for(let J=0,et=G.length;J<et;J++){let $=n.get(G[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(P)}let R=0;function U(){R=0}function L(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function N(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function k(P,A){let G=n.get(P);if(P.isVideoTexture&&Ft(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function H(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){X(G,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function Z(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){X(G,P,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function V(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let Q={[Ps]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ol]:i.MIRRORED_REPEAT},ut={[mn]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},wt={[Kd]:i.NEVER,[ip]:i.ALWAYS,[jd]:i.LESS,[Af]:i.LEQUAL,[Qd]:i.EQUAL,[np]:i.GEQUAL,[tp]:i.GREATER,[ep]:i.NOTEQUAL};function Nt(P,A){if(A.type===In&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===bn||A.magFilter===qo||A.magFilter===jr||A.magFilter===Gn||A.minFilter===bn||A.minFilter===qo||A.minFilter===jr||A.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==jr&&A.minFilter!==Gn||A.type===In&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Zt(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let J=A.source,et=d.get(J);et===void 0&&(et={},d.set(J,et));let $=N(A);if($!==P.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[$].usedTimes++;let Rt=et[P.__cacheKey];Rt!==void 0&&(et[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(A)),P.__cacheKey=$,P.__webglTexture=et[$].texture}return G}function X(P,A,G){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let et=Zt(P,A),$=A.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+G);let Rt=n.get($);if($.version!==Rt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let dt=ce.getPrimaries(ce.workingColorSpace),_t=A.colorSpace===Hn?null:ce.getPrimaries(A.colorSpace),le=A.colorSpace===Hn||dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let st=g(A.image,!1,s.maxTextureSize);st=ye(A,st);let bt=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),kt=y(A.internalFormat,bt,Ot,A.colorSpace,A.isVideoTexture);Nt(J,A);let St,oe=A.mipmaps,te=A.isVideoTexture!==!0,be=Rt.__version===void 0||et===!0,F=$.dataReady,ft=w(A,st);if(A.isDepthTexture)kt=v(A.format===Ls,A.type),be&&(te?e.texStorage2D(i.TEXTURE_2D,1,kt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,kt,st.width,st.height,0,bt,Ot,null));else if(A.isDataTexture)if(oe.length>0){te&&be&&e.texStorage2D(i.TEXTURE_2D,ft,kt,oe[0].width,oe[0].height);for(let Y=0,j=oe.length;Y<j;Y++)St=oe[Y],te?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,bt,Ot,St.data):e.texImage2D(i.TEXTURE_2D,Y,kt,St.width,St.height,0,bt,Ot,St.data);A.generateMipmaps=!1}else te?(be&&e.texStorage2D(i.TEXTURE_2D,ft,kt,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,bt,Ot,st.data)):e.texImage2D(i.TEXTURE_2D,0,kt,st.width,st.height,0,bt,Ot,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){te&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,oe[0].width,oe[0].height,st.depth);for(let Y=0,j=oe.length;Y<j;Y++)if(St=oe[Y],A.format!==cn)if(bt!==null)if(te){if(F)if(A.layerUpdates.size>0){let gt=Wu(St.width,St.height,A.format,A.type);for(let pt of A.layerUpdates){let Jt=St.data.subarray(pt*gt/St.data.BYTES_PER_ELEMENT,(pt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,pt,St.width,St.height,1,bt,Jt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,st.depth,bt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,kt,St.width,St.height,st.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,st.depth,bt,Ot,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,kt,St.width,St.height,st.depth,0,bt,Ot,St.data)}else{te&&be&&e.texStorage2D(i.TEXTURE_2D,ft,kt,oe[0].width,oe[0].height);for(let Y=0,j=oe.length;Y<j;Y++)St=oe[Y],A.format!==cn?bt!==null?te?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,kt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,bt,Ot,St.data):e.texImage2D(i.TEXTURE_2D,Y,kt,St.width,St.height,0,bt,Ot,St.data)}else if(A.isDataArrayTexture)if(te){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,st.width,st.height,st.depth),F)if(A.layerUpdates.size>0){let Y=Wu(st.width,st.height,A.format,A.type);for(let j of A.layerUpdates){let gt=st.data.subarray(j*Y/st.data.BYTES_PER_ELEMENT,(j+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,bt,Ot,gt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,Ot,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,st.width,st.height,st.depth,0,bt,Ot,st.data);else if(A.isData3DTexture)te?(be&&e.texStorage3D(i.TEXTURE_3D,ft,kt,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,Ot,st.data)):e.texImage3D(i.TEXTURE_3D,0,kt,st.width,st.height,st.depth,0,bt,Ot,st.data);else if(A.isFramebufferTexture){if(be)if(te)e.texStorage2D(i.TEXTURE_2D,ft,kt,st.width,st.height);else{let Y=st.width,j=st.height;for(let gt=0;gt<ft;gt++)e.texImage2D(i.TEXTURE_2D,gt,kt,Y,j,0,bt,Ot,null),Y>>=1,j>>=1}}else if(oe.length>0){if(te&&be){let Y=Tt(oe[0]);e.texStorage2D(i.TEXTURE_2D,ft,kt,Y.width,Y.height)}for(let Y=0,j=oe.length;Y<j;Y++)St=oe[Y],te?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,bt,Ot,St):e.texImage2D(i.TEXTURE_2D,Y,kt,bt,Ot,St);A.generateMipmaps=!1}else if(te){if(be){let Y=Tt(st);e.texStorage2D(i.TEXTURE_2D,ft,kt,Y.width,Y.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ot,st)}else e.texImage2D(i.TEXTURE_2D,0,kt,bt,Ot,st);m(A)&&p(J),Rt.__version=$.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function nt(P,A,G){if(A.image.length!==6)return;let J=Zt(P,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let $=n.get(et);if(et.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let Rt=ce.getPrimaries(ce.workingColorSpace),dt=A.colorSpace===Hn?null:ce.getPrimaries(A.colorSpace),_t=A.colorSpace===Hn||Rt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let le=A.isCompressedTexture||A.image[0].isCompressedTexture,st=A.image[0]&&A.image[0].isDataTexture,bt=[];for(let j=0;j<6;j++)!le&&!st?bt[j]=g(A.image[j],!0,s.maxCubemapSize):bt[j]=st?A.image[j].image:A.image[j],bt[j]=ye(A,bt[j]);let Ot=bt[0],kt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),oe=y(A.internalFormat,kt,St,A.colorSpace),te=A.isVideoTexture!==!0,be=$.__version===void 0||J===!0,F=et.dataReady,ft=w(A,Ot);Nt(i.TEXTURE_CUBE_MAP,A);let Y;if(le){te&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,oe,Ot.width,Ot.height);for(let j=0;j<6;j++){Y=bt[j].mipmaps;for(let gt=0;gt<Y.length;gt++){let pt=Y[gt];A.format!==cn?kt!==null?te?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,kt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,oe,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,kt,St,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,oe,pt.width,pt.height,0,kt,St,pt.data)}}}else{if(Y=A.mipmaps,te&&be){Y.length>0&&ft++;let j=Tt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,oe,j.width,j.height)}for(let j=0;j<6;j++)if(st){te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,bt[j].width,bt[j].height,kt,St,bt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,oe,bt[j].width,bt[j].height,0,kt,St,bt[j].data);for(let gt=0;gt<Y.length;gt++){let Jt=Y[gt].image[j].image;te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,Jt.width,Jt.height,kt,St,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,oe,Jt.width,Jt.height,0,kt,St,Jt.data)}}else{te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,kt,St,bt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,oe,kt,St,bt[j]);for(let gt=0;gt<Y.length;gt++){let pt=Y[gt];te?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,kt,St,pt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,oe,kt,St,pt.image[j])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),$.__version=et.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Mt(P,A,G,J,et,$){let Rt=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),_t=y(G.internalFormat,Rt,dt,G.colorSpace),le=n.get(A),st=n.get(G);if(st.__renderTarget=A,!le.__hasExternalTextures){let bt=Math.max(1,A.width>>$),Ot=Math.max(1,A.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,_t,bt,Ot,A.depth,0,Rt,dt,null):e.texImage2D(et,$,_t,bt,Ot,0,Rt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),re(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,st.__webglTexture,0,se(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let J=A.depthTexture,et=J&&J.isDepthTexture?J.type:null,$=v(A.stencilBuffer,et),Rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=se(A);re(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,$,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,$,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,P)}else{let J=A.textures;for(let et=0;et<J.length;et++){let $=J[et],Rt=r.convert($.format,$.colorSpace),dt=r.convert($.type),_t=y($.internalFormat,Rt,dt,$.colorSpace),le=se(A);G&&re(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,_t,A.width,A.height):re(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let et=J.__webglTexture,$=se(A);if(A.depthTexture.format===ws)re(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(A.depthTexture.format===Ls)re(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ct(P){let A=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=J}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(A.__webglFramebuffer,P)}else if(G){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),lt(A.__webglDepthbuffer[J],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),lt(A.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,A,G){let J=n.get(P);A!==void 0&&Mt(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ct(P)}function yt(P){let A=P.texture,G=n.get(P),J=n.get(A);P.addEventListener("dispose",E);let et=P.textures,$=P.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let _t=0;_t<A.mipmaps.length;_t++)G.__webglFramebuffer[dt][_t]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let dt=0,_t=et.length;dt<_t;dt++){let le=n.get(et[dt]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&re(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let _t=et[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);let le=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),bt=y(_t.internalFormat,le,st,_t.colorSpace,P.isXRRenderTarget===!0),Ot=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)Mt(G.__webglFramebuffer[dt][_t],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else Mt(G.__webglFramebuffer[dt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let dt=0,_t=et.length;dt<_t;dt++){let le=et[dt],st=n.get(le);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Nt(i.TEXTURE_2D,le),Mt(G.__webglFramebuffer,P,le,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(le)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),Nt(dt,A),A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)Mt(G.__webglFramebuffer[_t],P,A,i.COLOR_ATTACHMENT0,dt,_t);else Mt(G.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,dt,0);m(A)&&p(dt),e.unbindTexture()}P.depthBuffer&&ct(P)}function at(P){let A=P.textures;for(let G=0,J=A.length;G<J;G++){let et=A[G];if(m(et)){let $=M(P),Rt=n.get(et).__webglTexture;e.bindTexture($,Rt),p($),e.unbindTexture()}}}let Wt=[],z=[];function Je(P){if(P.samples>0){if(re(P)===!1){let A=P.textures,G=P.width,J=P.height,et=i.COLOR_BUFFER_BIT,$=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(P),dt=A.length>1;if(dt)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let le=n.get(A[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,et,i.NEAREST),l===!0&&(Wt.length=0,z.length=0,Wt.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Wt.push($),z.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let le=n.get(A[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function re(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ft(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function ye(P,A){let G=P.colorSpace,J=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ii&&G!==Hn&&(ce.getTransfer(G)===xe?(J!==cn||et!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=vt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=re}function Zx(i,t){function e(n,s=Hn){let r,a=ce.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.BYTE;if(n===xf)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===_f)return i.RGB;if(n===cn)return i.RGBA;if(n===Mf)return i.LUMINANCE;if(n===bf)return i.LUMINANCE_ALPHA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===Sf)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===Ea||n===Ca||n===Ra||n===Pa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===kl||n===Vl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Wl||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Wl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===ac||n===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wf||n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ye=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},$x={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,x=.005;c.inputState.pinching&&d>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($x)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,x=null,g=new Tc,m=e.getContextAttributes(),p=null,M=null,y=[],v=[],w=new ot,T=null,E=new Xe;E.viewport=new fe;let I=new Xe;I.viewport=new fe;let S=[E,I],b=new wc,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=y[X];return nt===void 0&&(nt=new dr,y[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=y[X];return nt===void 0&&(nt=new dr,y[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=y[X];return nt===void 0&&(nt=new dr,y[X]=nt),nt.getHandSpace()};function L(X){let nt=v.indexOf(X.inputSource);if(nt===-1)return;let Mt=y[nt];Mt!==void 0&&(Mt.update(X.inputSource,X.frame,c||a),Mt.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let X=0;X<y.length;X++){let nt=v[X];nt!==null&&(v[X]=null,y[X].disconnect(nt))}R=null,U=null,g.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Ne(u.framebufferWidth,u.framebufferHeight,{format:cn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,Mt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Ls:ws,Mt=m.stencil?Is:pi);let Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ne(d.textureWidth,d.textureHeight,{format:cn,type:di,depthTexture:new Fs(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(X){for(let nt=0;nt<X.removed.length;nt++){let Mt=X.removed[nt],lt=v.indexOf(Mt);lt>=0&&(v[lt]=null,y[lt].disconnect(Mt))}for(let nt=0;nt<X.added.length;nt++){let Mt=X.added[nt],lt=v.indexOf(Mt);if(lt===-1){for(let ct=0;ct<y.length;ct++)if(ct>=v.length){v.push(Mt),lt=ct;break}else if(v[ct]===null){v[ct]=Mt,lt=ct;break}if(lt===-1)break}let Lt=y[lt];Lt&&Lt.connect(Mt)}}let H=new D,Z=new D;function V(X,nt,Mt){H.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(Mt.matrixWorld);let lt=H.distanceTo(Z),Lt=nt.projectionMatrix.elements,ct=Mt.projectionMatrix.elements,vt=Lt[14]/(Lt[10]-1),yt=Lt[14]/(Lt[10]+1),at=(Lt[9]+1)/Lt[5],Wt=(Lt[9]-1)/Lt[5],z=(Lt[8]-1)/Lt[0],Je=(ct[8]+1)/ct[0],se=vt*z,re=vt*Je,Ft=lt/(-z+Je),ye=Ft*-z;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ye),X.translateZ(Ft),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Lt[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Tt=vt+Ft,P=yt+Ft,A=se-ye,G=re+(lt-ye),J=at*yt/P*Tt,et=Wt*yt/P*Tt;X.projectionMatrix.makePerspective(A,G,J,et,Tt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,Mt=X.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),b.near=I.near=E.near=nt,b.far=I.far=E.far=Mt,(R!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,U=b.far),E.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,b.layers.mask=E.layers.mask|I.layers.mask;let lt=X.parent,Lt=b.cameras;Q(b,lt);for(let ct=0;ct<Lt.length;ct++)Q(Lt[ct],lt);Lt.length===2?V(b,E,I):b.projectionMatrix.copy(E.projectionMatrix),ut(X,b,lt)};function ut(X,nt,Mt){Mt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(Mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Na*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let wt=null;function Nt(X,nt){if(h=nt.getViewerPose(c||a),x=nt,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let lt=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,lt=!0);for(let ct=0;ct<Mt.length;ct++){let vt=Mt[ct],yt=null;if(u!==null)yt=u.getViewport(vt);else{let Wt=f.getViewSubImage(d,vt);yt=Wt.viewport,ct===0&&(t.setRenderTargetTextures(M,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(M))}let at=S[ct];at===void 0&&(at=new Xe,at.layers.enable(ct),at.viewport=new fe,S[ct]=at),at.matrix.fromArray(vt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(vt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(yt.x,yt.y,yt.width,yt.height),ct===0&&(b.matrix.copy(at.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),lt===!0&&b.cameras.push(at)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let ct=f.getDepthInformation(Mt[0]);ct&&ct.isValid&&ct.texture&&g.init(t,ct,s.renderState)}}for(let Mt=0;Mt<y.length;Mt++){let lt=v[Mt],Lt=y[Mt];lt!==null&&Lt!==void 0&&Lt.update(lt,nt,c||a)}wt&&wt(X,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),x=null}let Zt=new Pf;Zt.setAnimationLoop(Nt),this.setAnimationLoop=function(X){wt=X},this.dispose=function(){}}},Hi=new Sn,jx=new It;function Qx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(Hi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let v=y.program;n.uniformBlockBinding(M,v)}function c(M,y){let v=s[M.id];v===void 0&&(x(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(M,w);let T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){let y=f();M.__bindingPointIndex=y;let v=i.createBuffer(),w=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,E=v.length;T<E;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,b=I.length;S<b;S++){let R=I[S];if(u(R,T,S,w)===!0){let U=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],N=0;for(let k=0;k<L.length;k++){let H=L[k],Z=g(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+N,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,y,v,w){let T=M.value,E=y+"_"+v;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let I=w[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function x(M){let y=M.uniforms,v=0,w=16;for(let E=0,I=y.length;E<I;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,R=S.length;b<R;b++){let U=S[b],L=Array.isArray(U.value)?U.value:[U.value];for(let N=0,k=L.length;N<k;N++){let H=L[N],Z=g(H),V=v%w,Q=V%Z.boundary,ut=V+Q;v+=Q,ut!==0&&w-ut<Z.storage&&(v+=w-ut),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Z.storage}}}let T=v%w;return T>0&&(v+=w-T),M.__size=v,M.__cache={},this}function g(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ga=class{constructor(t={}){let{canvas:e=rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=qn,this.toneMappingExposure=1;let v=this,w=!1,T=0,E=0,I=null,S=-1,b=null,R=new fe,U=new fe,L=null,N=new xt(0),k=0,H=e.width,Z=e.height,V=1,Q=null,ut=null,wt=new fe(0,0,H,Z),Nt=new fe(0,0,H,Z),Zt=!1,X=new Mr,nt=!1,Mt=!1,lt=new It,Lt=new It,ct=new D,vt=new fe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Wt(){return I===null?V:1}let z=n;function Je(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),z===null){let O="webgl2";if(z=Je(O,C),z===null)throw Je(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let se,re,Ft,ye,Tt,P,A,G,J,et,$,Rt,dt,_t,le,st,bt,Ot,kt,St,oe,te,be,F;function ft(){se=new gg(z),se.init(),te=new Zx(z,se),re=new hg(z,se,t,te),Ft=new qx(z,se),re.reverseDepthBuffer&&d&&Ft.buffers.depth.setReversed(!0),ye=new yg(z),Tt=new Lx,P=new Yx(z,se,Ft,Tt,re,te,ye),A=new fg(v),G=new mg(v),J=new Ap(z),be=new lg(z,J),et=new xg(z,J,ye,be),$=new Mg(z,et,J,ye),kt=new _g(z,re,P),st=new ug(Tt),Rt=new Ix(v,A,G,se,re,be,st),dt=new Qx(v,Tt),_t=new Ux,le=new kx(se),Ot=new og(v,A,G,Ft,$,u,l),bt=new Gx(v,$,re),F=new tv(z,ye,re,Ft),St=new cg(z,se,ye),oe=new vg(z,se,ye),ye.programs=Rt.programs,v.capabilities=re,v.extensions=se,v.properties=Tt,v.renderLists=_t,v.shadowMap=bt,v.state=Ft,v.info=ye}ft();let Y=new Ac(v,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(H,Z,!1))},this.getSize=function(C){return C.set(H,Z)},this.setSize=function(C,O,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,Z=O,e.width=Math.floor(C*V),e.height=Math.floor(O*V),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(H*V,Z*V).floor()},this.setDrawingBufferSize=function(C,O,W){H=C,Z=O,V=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(wt)},this.setViewport=function(C,O,W,q){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,O,W,q),Ft.viewport(R.copy(wt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,O,W,q){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,O,W,q),Ft.scissor(U.copy(Nt).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(C){Ft.setScissorTest(Zt=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(C=!0,O=!0,W=!0){let q=0;if(C){let B=!1;if(I!==null){let rt=I.texture.format;B=rt===oh||rt===ah||rt===rh}if(B){let rt=I.texture.type,mt=rt===di||rt===pi||rt===vr||rt===Is||rt===nh||rt===ih,At=Ot.getClearColor(),Et=Ot.getClearAlpha(),Gt=At.r,Kt=At.g,Ct=At.b;mt?(x[0]=Gt,x[1]=Kt,x[2]=Ct,x[3]=Et,z.clearBufferuiv(z.COLOR,0,x)):(g[0]=Gt,g[1]=Kt,g[2]=Ct,g[3]=Et,z.clearBufferiv(z.COLOR,0,g))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT),W&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),_t.dispose(),le.dispose(),Tt.dispose(),A.dispose(),G.dispose(),$.dispose(),be.dispose(),F.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Oh),Y.removeEventListener("sessionend",Bh),Fi.stop()};function j(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=ye.autoReset,O=bt.enabled,W=bt.autoUpdate,q=bt.needsUpdate,B=bt.type;ft(),ye.autoReset=C,bt.enabled=O,bt.autoUpdate=W,bt.needsUpdate=q,bt.type=B}function pt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){let O=C.target;O.removeEventListener("dispose",Jt),De(O)}function De(C){Ke(C),Tt.remove(C)}function Ke(C){let O=Tt.get(C).programs;O!==void 0&&(O.forEach(function(W){Rt.releaseProgram(W)}),C.isShaderMaterial&&Rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,q,B,rt){O===null&&(O=yt);let mt=B.isMesh&&B.matrixWorld.determinant()<0,At=vd(C,O,W,q,B);Ft.setMaterial(q,mt);let Et=W.index,Gt=1;if(q.wireframe===!0){if(Et=et.getWireframeAttribute(W),Et===void 0)return;Gt=2}let Kt=W.drawRange,Ct=W.attributes.position,he=Kt.start*Gt,Se=(Kt.start+Kt.count)*Gt;rt!==null&&(he=Math.max(he,rt.start*Gt),Se=Math.min(Se,(rt.start+rt.count)*Gt)),Et!==null?(he=Math.max(he,0),Se=Math.min(Se,Et.count)):Ct!=null&&(he=Math.max(he,0),Se=Math.min(Se,Ct.count));let Ee=Se-he;if(Ee<0||Ee===1/0)return;be.setup(B,q,At,W,Et);let on,de=St;if(Et!==null&&(on=J.get(Et),de=oe,de.setIndex(on)),B.isMesh)q.wireframe===!0?(Ft.setLineWidth(q.wireframeLinewidth*Wt()),de.setMode(z.LINES)):de.setMode(z.TRIANGLES);else if(B.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),Ft.setLineWidth(Pt*Wt()),B.isLineSegments?de.setMode(z.LINES):B.isLineLoop?de.setMode(z.LINE_LOOP):de.setMode(z.LINE_STRIP)}else B.isPoints?de.setMode(z.POINTS):B.isSprite&&de.setMode(z.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)de.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))de.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pt=B._multiDrawStarts,ni=B._multiDrawCounts,pe=B._multiDrawCount,En=Et?J.get(Et).bytesPerElement:1,as=Tt.get(q).currentProgram.getUniforms();for(let fn=0;fn<pe;fn++)as.setValue(z,"_gl_DrawID",fn),de.render(Pt[fn]/En,ni[fn])}else if(B.isInstancedMesh)de.renderInstances(he,Ee,B.count);else if(W.isInstancedBufferGeometry){let Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ni=Math.min(W.instanceCount,Pt);de.renderInstances(he,Ee,ni)}else de.render(he,Ee)};function me(C,O,W){C.transparent===!0&&C.side===_e&&C.forceSinglePass===!1?(C.side=tn,C.needsUpdate=!0,Kr(C,O,W),C.side=Ai,C.needsUpdate=!0,Kr(C,O,W),C.side=_e):Kr(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),p=le.get(W),p.init(O),y.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==W&&C.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let q=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let rt=B.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let At=rt[mt];me(At,W,B),q.add(At)}else me(rt,W,B),q.add(rt)}),y.pop(),p=null,q},this.compileAsync=function(C,O,W=null){let q=this.compile(C,O,W);return new Promise(B=>{function rt(){if(q.forEach(function(mt){Tt.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){B(C);return}setTimeout(rt,10)}se.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let An=null;function ei(C){An&&An(C)}function Oh(){Fi.stop()}function Bh(){Fi.start()}let Fi=new Pf;Fi.setAnimationLoop(ei),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){An=C,Y.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},Y.addEventListener("sessionstart",Oh),Y.addEventListener("sessionend",Bh),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,O,I),p=le.get(C,y.length),p.init(O),y.push(p),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(Lt),Mt=this.localClippingEnabled,nt=st.init(this.clippingPlanes,Mt),m=_t.get(C,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&Wo(rt,O,-1/0,v.sortObjects)}Wo(C,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,ut),at=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,at&&Ot.addToRenderList(m,C),this.info.render.frame++,nt===!0&&st.beginShadows();let W=p.state.shadowsArray;bt.render(W,C,O),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let rt=O.cameras;if(B.length>0)for(let mt=0,At=rt.length;mt<At;mt++){let Et=rt[mt];Vh(q,B,C,Et)}at&&Ot.render(C);for(let mt=0,At=rt.length;mt<At;mt++){let Et=rt[mt];kh(m,C,Et,Et.viewport)}}else B.length>0&&Vh(q,B,C,O),at&&Ot.render(C),kh(m,C,O);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(v,C,O),be.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Wo(C,O,W,q){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){q&&vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);let mt=$.update(C),At=C.material;At.visible&&m.push(C,mt,At,W,vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let mt=$.update(C),At=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),vt.copy(C.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),vt.copy(mt.boundingSphere.center)),vt.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){let Et=mt.groups;for(let Gt=0,Kt=Et.length;Gt<Kt;Gt++){let Ct=Et[Gt],he=At[Ct.materialIndex];he&&he.visible&&m.push(C,mt,he,W,vt.z,Ct)}}else At.visible&&m.push(C,mt,At,W,vt.z,null)}}let rt=C.children;for(let mt=0,At=rt.length;mt<At;mt++)Wo(rt[mt],O,W,q)}function kh(C,O,W,q){let B=C.opaque,rt=C.transmissive,mt=C.transparent;p.setupLightsView(W),nt===!0&&st.setGlobalState(v.clippingPlanes,W),q&&Ft.viewport(R.copy(q)),B.length>0&&Jr(B,O,W),rt.length>0&&Jr(rt,O,W),mt.length>0&&Jr(mt,O,W),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Vh(C,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ne(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?rn:di,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],mt=q.viewport||R;rt.setSize(mt.z,mt.w);let At=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(N),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),at&&Ot.render(W);let Et=v.toneMapping;v.toneMapping=qn;let Gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),nt===!0&&st.setGlobalState(v.clippingPlanes,q),Jr(C,W,q),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ct=0,he=O.length;Ct<he;Ct++){let Se=O[Ct],Ee=Se.object,on=Se.geometry,de=Se.material,Pt=Se.group;if(de.side===_e&&Ee.layers.test(q.layers)){let ni=de.side;de.side=tn,de.needsUpdate=!0,Hh(Ee,W,q,on,de,Pt),de.side=ni,de.needsUpdate=!0,Kt=!0}}Kt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}v.setRenderTarget(At),v.setClearColor(N,k),Gt!==void 0&&(q.viewport=Gt),v.toneMapping=Et}function Jr(C,O,W){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,rt=C.length;B<rt;B++){let mt=C[B],At=mt.object,Et=mt.geometry,Gt=q===null?mt.material:q,Kt=mt.group;At.layers.test(W.layers)&&Hh(At,O,W,Et,Gt,Kt)}}function Hh(C,O,W,q,B,rt){C.onBeforeRender(v,O,W,q,B,rt),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(v,O,W,q,C,rt),B.transparent===!0&&B.side===_e&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,v.renderBufferDirect(W,O,q,B,C,rt),B.side=Ai,B.needsUpdate=!0,v.renderBufferDirect(W,O,q,B,C,rt),B.side=_e):v.renderBufferDirect(W,O,q,B,C,rt),C.onAfterRender(v,O,W,q,B,rt)}function Kr(C,O,W){O.isScene!==!0&&(O=yt);let q=Tt.get(C),B=p.state.lights,rt=p.state.shadowsArray,mt=B.state.version,At=Rt.getParameters(C,B.state,rt,O,W),Et=Rt.getProgramCacheKey(At),Gt=q.programs;q.environment=C.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(C.isMeshStandardMaterial?G:A).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",Jt),Gt=new Map,q.programs=Gt);let Kt=Gt.get(Et);if(Kt!==void 0){if(q.currentProgram===Kt&&q.lightsStateVersion===mt)return Wh(C,At),Kt}else At.uniforms=Rt.getUniforms(C),C.onBeforeCompile(At,v),Kt=Rt.acquireProgram(At,Et),Gt.set(Et,Kt),q.uniforms=At.uniforms;let Ct=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ct.clippingPlanes=st.uniform),Wh(C,At),q.needsLights=_d(C),q.lightsStateVersion=mt,q.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Kt,q.uniformsList=null,Kt}function Gh(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=As.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Wh(C,O){let W=Tt.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function vd(C,O,W,q,B){O.isScene!==!0&&(O=yt),P.resetTextureUnits();let rt=O.fog,mt=q.isMeshStandardMaterial?O.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ii,Et=(q.isMeshStandardMaterial?G:A).get(q.envMap||mt),Gt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,Ee=qn;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let on=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=on!==void 0?on.length:0,Pt=Tt.get(q),ni=p.state.lights;if(nt===!0&&(Mt===!0||C!==b)){let _n=C===b&&q.id===S;st.setState(q,C,_n)}let pe=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ni.state.version||Pt.outputColorSpace!==At||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Et||q.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==Gt||Pt.vertexTangents!==Kt||Pt.morphTargets!==Ct||Pt.morphNormals!==he||Pt.morphColors!==Se||Pt.toneMapping!==Ee||Pt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Pt.__version=q.version);let En=Pt.currentProgram;pe===!0&&(En=Kr(q,O,B));let as=!1,fn=!1,tr=!1,Ce=En.getUniforms(),kn=Pt.uniforms;if(Ft.useProgram(En.program)&&(as=!0,fn=!0,tr=!0),q.id!==S&&(S=q.id,fn=!0),as||b!==C){Ft.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),op(lt),lp(lt),Ce.setValue(z,"projectionMatrix",lt)):Ce.setValue(z,"projectionMatrix",C.projectionMatrix),Ce.setValue(z,"viewMatrix",C.matrixWorldInverse);let vi=Ce.map.cameraPosition;vi!==void 0&&vi.setValue(z,ct.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&Ce.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,fn=!0,tr=!0)}if(B.isSkinnedMesh){Ce.setOptional(z,B,"bindMatrix"),Ce.setOptional(z,B,"bindMatrixInverse");let _n=B.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ce.setValue(z,"boneTexture",_n.boneTexture,P))}B.isBatchedMesh&&(Ce.setOptional(z,B,"batchingTexture"),Ce.setValue(z,"batchingTexture",B._matricesTexture,P),Ce.setOptional(z,B,"batchingIdTexture"),Ce.setValue(z,"batchingIdTexture",B._indirectTexture,P),Ce.setOptional(z,B,"batchingColorTexture"),B._colorsTexture!==null&&Ce.setValue(z,"batchingColorTexture",B._colorsTexture,P));let er=W.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&kt.update(B,W,En),(fn||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,Ce.setValue(z,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(kn.envMap.value=Et,kn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(kn.envMapIntensity.value=O.environmentIntensity),fn&&(Ce.setValue(z,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&yd(kn,tr),rt&&q.fog===!0&&dt.refreshFogUniforms(kn,rt),dt.refreshMaterialUniforms(kn,q,V,Z,p.state.transmissionRenderTarget[C.id]),As.upload(z,Gh(Pt),kn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(As.upload(z,Gh(Pt),kn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(z,"center",B.center),Ce.setValue(z,"modelViewMatrix",B.modelViewMatrix),Ce.setValue(z,"normalMatrix",B.normalMatrix),Ce.setValue(z,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let _n=q.uniformsGroups;for(let vi=0,yi=_n.length;vi<yi;vi++){let qh=_n[vi];F.update(qh,En),F.bind(qh,En)}}return En}function yd(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function _d(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,O,W){Tt.get(C.texture).__webglTexture=O,Tt.get(C.depthTexture).__webglTexture=W;let q=Tt.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){let W=Tt.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,W=0){I=C,T=O,E=W;let q=!0,B=null,rt=!1,mt=!1;if(C){let Et=Tt.get(C);if(Et.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(z.FRAMEBUFFER,null),q=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Et.__hasExternalTextures)P.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ct=C.depthTexture;if(Et.__boundDepthTexture!==Ct){if(Ct!==null&&Tt.has(Ct)&&(C.width!==Ct.image.width||C.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(mt=!0);let Kt=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?B=Kt[O][W]:B=Kt[O],rt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?B=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[W]:B=Kt,R.copy(C.viewport),U.copy(C.scissor),L=C.scissorTest}else R.copy(wt).multiplyScalar(V).floor(),U.copy(Nt).multiplyScalar(V).floor(),L=Zt;if(Ft.bindFramebuffer(z.FRAMEBUFFER,B)&&q&&Ft.drawBuffers(C,B),Ft.viewport(R),Ft.scissor(U),Ft.setScissorTest(L),rt){let Et=Tt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,W)}else if(mt){let Et=Tt.get(C.texture),Gt=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.__webglTexture,W||0,Gt)}S=-1},this.readRenderTargetPixels=function(C,O,W,q,B,rt,mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),At){Ft.bindFramebuffer(z.FRAMEBUFFER,At);try{let Et=C.texture,Gt=Et.format,Kt=Et.type;if(!re.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-q&&W>=0&&W<=C.height-B&&z.readPixels(O,W,q,B,te.convert(Gt),te.convert(Kt),rt)}finally{let Et=I!==null?Tt.get(I).__webglFramebuffer:null;Ft.bindFramebuffer(z.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,q,B,rt,mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),At){let Et=C.texture,Gt=Et.format,Kt=Et.type;if(!re.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-q&&W>=0&&W<=C.height-B){Ft.bindFramebuffer(z.FRAMEBUFFER,At);let Ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),z.readPixels(O,W,q,B,te.convert(Gt),te.convert(Kt),0);let he=I!==null?Tt.get(I).__webglFramebuffer:null;Ft.bindFramebuffer(z.FRAMEBUFFER,he);let Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ap(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(Ct),z.deleteSync(Se),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,W=0){C.isTexture!==!0&&(ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);let q=Math.pow(2,-W),B=Math.floor(C.image.width*q),rt=Math.floor(C.image.height*q),mt=O!==null?O.x:0,At=O!==null?O.y:0;P.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,mt,At,B,rt),Ft.unbindTexture()},this.copyTextureToTexture=function(C,O,W=null,q=null,B=0){C.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let rt,mt,At,Et,Gt,Kt,Ct,he,Se,Ee=C.isCompressedTexture?C.mipmaps[B]:C.image;W!==null?(rt=W.max.x-W.min.x,mt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,Gt=W.min.y,Kt=W.isBox3?W.min.z:0):(rt=Ee.width,mt=Ee.height,At=Ee.depth||1,Et=0,Gt=0,Kt=0),q!==null?(Ct=q.x,he=q.y,Se=q.z):(Ct=0,he=0,Se=0);let on=te.convert(O.format),de=te.convert(O.type),Pt;O.isData3DTexture?(P.setTexture3D(O,0),Pt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),Pt=z.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),Pt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let ni=z.getParameter(z.UNPACK_ROW_LENGTH),pe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),En=z.getParameter(z.UNPACK_SKIP_PIXELS),as=z.getParameter(z.UNPACK_SKIP_ROWS),fn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Et),z.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Kt);let tr=C.isDataArrayTexture||C.isData3DTexture,Ce=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let kn=Tt.get(C),er=Tt.get(O),_n=Tt.get(kn.__renderTarget),vi=Tt.get(er.__renderTarget);Ft.bindFramebuffer(z.READ_FRAMEBUFFER,_n.__webglFramebuffer),Ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let yi=0;yi<At;yi++)tr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,B,Kt+yi),C.isDepthTexture?(Ce&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(O).__webglTexture,B,Se+yi),z.blitFramebuffer(Et,Gt,rt,mt,Ct,he,rt,mt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ce?z.copyTexSubImage3D(Pt,B,Ct,he,Se+yi,Et,Gt,rt,mt):z.copyTexSubImage2D(Pt,B,Ct,he,Se+yi,Et,Gt,rt,mt);Ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ce?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Pt,B,Ct,he,Se,rt,mt,At,on,de,Ee.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,B,Ct,he,Se,rt,mt,At,on,Ee.data):z.texSubImage3D(Pt,B,Ct,he,Se,rt,mt,At,on,de,Ee):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,B,Ct,he,rt,mt,on,de,Ee.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,B,Ct,he,Ee.width,Ee.height,on,Ee.data):z.texSubImage2D(z.TEXTURE_2D,B,Ct,he,rt,mt,on,de,Ee);z.pixelStorei(z.UNPACK_ROW_LENGTH,ni),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,En),z.pixelStorei(z.UNPACK_SKIP_ROWS,as),z.pixelStorei(z.UNPACK_SKIP_IMAGES,fn),B===0&&O.generateMipmaps&&z.generateMipmap(Pt),Ft.unbindTexture()},this.copyTextureToTexture3D=function(C,O,W=null,q=null,B=0){return C.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,C=arguments[2],O=arguments[3],B=arguments[4]||0),ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,W,q,B)},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Ft.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,Ft.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}},Wa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qu=new D,Xu=new fe,Yu=new fe,ev=new D,Zu=new It,ya=new D,Ml=new gn,$u=new It,bl=new Ds,qa=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ya),this.boundingBox.expandByPoint(ya)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ya),this.boundingSphere.expandByPoint(ya)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(s),t.ray.intersectsSphere(Ml)!==!1&&($u.copy(s).invert(),bl.copy(t.ray).applyMatrix4($u),!(this.boundingBox!==null&&bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Xu.fromBufferAttribute(s.attributes.skinIndex,t),Yu.fromBufferAttribute(s.attributes.skinWeight,t),qu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Yu.getComponent(r);if(a!==0){let o=Xu.getComponent(r);Zu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ev.copy(qu).applyMatrix4(Zu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},br=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pi=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=mn,h=mn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ju=new It,nv=new It,Xa=class i{constructor(t=[],e=[]){this.uuid=Vs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:nv;Ju.multiplyMatrices(o,e[r]),Ju.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Pi(e,t,t,cn,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new br),this.bones.push(a),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Os=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new It,Ku=new It,_a=[],ju=new Xn,iv=new It,or=new ae,lr=new gn,Ln=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),ju.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),lr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Ku.multiplyMatrices(n,Ms),or.matrixWorld=Ku,or.raycast(t,_a);for(let a=0,o=_a.length;a<o;a++){let l=_a[a];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(s*this.count),s,this.count,sh,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Sr=class extends mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ya=new D,Za=new D,Qu=new It,cr=new Ds,Ma=new gn,Sl=new D,tf=new D,Ec=class extends Oe{constructor(t=new ue,e=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ya.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(Za);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Qu.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=u,m=x-1;g<m;g+=c){let p=h.getX(g),M=h.getX(g+1),y=ba(this,t,cr,l,p,M);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(u),p=ba(this,t,cr,l,g,m);p&&e.push(p)}}else{let u=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=u,m=x-1;g<m;g+=c){let p=ba(this,t,cr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=ba(this,t,cr,l,x-1,u);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ba(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ya.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ya,Za,Sl,tf)>n)return;Sl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sl);if(!(l<t.near||l>t.far))return{distance:l,point:tf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ef=new D,nf=new D,$a=class extends Ec{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ef.fromBufferAttribute(e,s),nf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ef.distanceTo(nf);t.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cc=class extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sf=new It,Rc=new Ds,Sa=new gn,wa=new D,wr=class extends Oe{constructor(t=new ue,e=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;sf.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let x=d,g=u;x<g;x++){let m=c.getX(x);wa.fromBufferAttribute(f,m),rf(wa,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let x=d,g=u;x<g;x++)wa.fromBufferAttribute(f,x),rf(wa,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rf(i,t,e,n,s,r,a){let o=Rc.distanceSqToPoint(i);if(o<e){let l=new D;Rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zi=class extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],a=[],o=new D,l=new It;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(qe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(qe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ta=new D,wl=new ch,Tl=new ch,Al=new ch,Ic=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),c=Ta);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),wl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,x,g,m),Tl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,x,g,m),Al.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Tl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Al.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(wl.calc(l),Tl.calc(l),Al.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function af(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function sv(i,t){let e=1-i;return e*e*t}function rv(i,t){return 2*(1-i)*i*t}function av(i,t){return i*i*t}function pr(i,t,e,n){return sv(i,t)+rv(i,e)+av(i,n)}function ov(i,t){let e=1-i;return e*e*e*t}function lv(i,t){let e=1-i;return 3*e*e*i*t}function cv(i,t){return 3*(1-i)*i*i*t}function hv(i,t){return i*i*i*t}function mr(i,t,e,n,s){return ov(i,t)+lv(i,e)+cv(i,n)+hv(i,s)}var Ja=class extends Tn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends Tn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y),mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends Tn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends Tn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Tn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends Tn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y),pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(af(o,l.x,c.x,h.x,f.x),af(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},of=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Ic,CubicBezierCurve:Ja,CubicBezierCurve3:Lc,EllipseCurve:Tr,LineCurve:Ka,LineCurve3:Dc,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Uc,SplineCurve:Qa}),Nc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new of[s.type]().fromJSON(s))}return this}},Fc=class extends Nc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ja(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ja(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Tr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zc=class i extends ue{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new D,d=new ot,u=new D,x=new D,g=new D,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(x)}for(let M=0;M<=e;M++){let y=n+M*h*s,v=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*v,f.y=t[T].y,f.z=t[T].x*w,a.push(f.x,f.y,f.z),d.x=M/e,d.y=T/(t.length-1),o.push(d.x,d.y);let E=l[3*T+0]*v,I=l[3*T+1],S=l[3*T+0]*w;c.push(E,I,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let v=y+M*t.length,w=v,T=v+t.length,E=v+t.length+1,I=v+1;r.push(w,T,I),r.push(E,I,T)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ar=class i extends zc{constructor(t=1,e=1,n=4,s=8){let r=new Fc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Bs=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dn=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],x=0,g=[],m=n/2,p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(u,2));function M(){let v=new D,w=new D,T=0,E=(e-t)/n;for(let I=0;I<=r;I++){let S=[],b=I/r,R=b*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,N=L*l+o,k=Math.sin(N),H=Math.cos(N);w.x=R*k,w.y=-b*n+m,w.z=R*H,f.push(w.x,w.y,w.z),v.set(k,E,H).normalize(),d.push(v.x,v.y,v.z),u.push(L,1-b),S.push(x++)}g.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let b=g[S][I],R=g[S+1][I],U=g[S+1][I+1],L=g[S][I+1];(t>0||S!==0)&&(h.push(b,R,L),T+=3),(e>0||S!==r-1)&&(h.push(R,U,L),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){let w=x,T=new ot,E=new D,I=0,S=v===!0?t:e,b=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*b,0),d.push(0,b,0),u.push(.5,.5),x++;let R=x;for(let U=0;U<=s;U++){let N=U/s*l+o,k=Math.cos(N),H=Math.sin(N);E.x=S*H,E.y=m*b,E.z=S*k,f.push(E.x,E.y,E.z),d.push(0,b,0),T.x=k*.5+.5,T.y=H*.5*b+.5,u.push(T.x,T.y),x++}for(let U=0;U<s;U++){let L=w+U,N=R+U;v===!0?h.push(N,N+1,L):h.push(N+1,N,L),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class i extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var eo=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new D,x=new ot;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,h.push(x.x,x.y)}f+=d}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let M=p+m,y=M,v=M+n+1,w=M+n+2,T=M+1;o.push(y,v,T),o.push(v,w,T)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var no=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,d=new D,u=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let T=w/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+y*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(T+v,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let y=h[p][M+1],v=h[p][M],w=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&u.push(y,v,T),(p!==n-1||l<Math.PI)&&u.push(v,w,T)}this.setIndex(u),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Le=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Aa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,o=2*e-n;break;case jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:a=t,l=2*n-e;break;case jh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-u)*m+(1.5+u)*g+.5*x,v=u*m-u*g;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+M*a[c+w]+y*a[l+w]+v*a[f+w];return r}},Bc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},kc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&uv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let x=0;x!==n;++x){let g=e[f+x];if(g!==e[d+x]||g!==e[u+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=uc;var $i=class extends Un{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Da;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Un{};Vc.prototype.ValueTypeName="color";var Hc=class extends Un{};Hc.prototype.ValueTypeName="number";var Gc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Re.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends Un{InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Un{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Da;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Un{};Wc.prototype.ValueTypeName="vector";var lf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],x=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null}}},fv=new qc,Er=class{constructor(t){this.manager=t!==void 0?t:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xc=class extends Er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=lf.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=_r("img");function l(){h(),lf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var so=class extends Er{constructor(t){super(t)}load(t,e,n,s){let r=new sn,a=new Xc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Cr=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var El=new It,cf=new D,hf=new D,Rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yc=class extends Rr{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Na*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ro=class extends Cr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},uf=new It,hr=new D,Cl=new D,Zc=class extends Rr{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),Cl.copy(n.position),Cl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cl),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),uf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf)}},ao=class extends Cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$c=class extends Rr{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oo=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ff(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ff();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ff(){return performance.now()}var hh="\\[\\]\\.:\\/",dv=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",pv="[^"+hh.replace("\\.","")+"]",mv=/((?:WC+[\/:])*)/.source.replace("WC",uh),gv=/(WCOD+)?/.source.replace("WCOD",pv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),yv=new RegExp("^"+mv+gv+xv+vv+"$"),_v=["material","materials","bones","map"],Jc=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(t){let e=yv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Jc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var po={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Mv=new Ri(-1,1,1,-1,0,1),fh=class extends ue{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},bv=new fh,Li=class{constructor(t){this._mesh=new ae(bv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Mv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ws=class extends xn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Li(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Dr=class extends xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mo=class extends xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var go=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new Ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ws(po),this.copyPass.material.blending=Wn,this.clock=new lo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Dr!==void 0&&(a instanceof Dr?n=!0:a instanceof mo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xo=class extends xn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Nf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qs=class i extends xn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new xt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ne(r,a,{type:rn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Ne(r,a,{type:rn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ne(r,a,{type:rn});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Nf;this.highPassUniforms=Hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=po;this.copyUniforms=Hs.clone(h.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:La,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xt,this.oldClearAlpha=1,this.basic=new wn,this.fsQuad=new Li(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};qs.BlurDirectionX=new ot(1,0);qs.BlurDirectionY=new ot(0,1);var Bt={uTime:{value:0},uSun:{value:new D(0,1,0)},uSunCol:{value:new xt},uFogSun:{value:new xt},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uFS:{value:12288},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uRkD:{value:null},uRkN:{value:null},uSnN:{value:null},uRid:{value:new D},uWind:{value:.3}},Nn=$t;Nn.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;Nn.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;Nn.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;
#endif`;Nn.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float hf=clamp(1.-fv.y*1.5,.35,1.4);
float ff=1.-exp(-pow(fd*fogDensity*hf,1.15));
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;Nn.lights_fragment_begin=Nn.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #endif
`);function Ue(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Bt),t&&t(e),i.isMeshStandardMaterial&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var ji=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,ji[t]=i/4294967296}var Xs=(i,t,e=0)=>ji[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function Ki(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return(ji[a|l]*(1-s)+ji[o|l]*s)*(1-r)+(ji[a|c]*(1-s)+ji[o|c]*s)*r}var Te=(i,t=0,e=1)=>i<t?t:i>e?e:i,vn=(i,t,e)=>(e=Te((e-i)/(t-i)),e*e*(3-2*e));function Ff(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let f=h/i*l,d=c/i*l,u=f|0,x=d|0,g=f-u,m=d-x;g=g*g*(3-2*g),m=m*m*(3-2*m);let p=(M,y)=>Xs(M%l,y%l,n+o*7);s[c*i+h]+=r*((p(u,x)*(1-g)+p(u+1,x)*g)*(1-m)+(p(u,x+1)*(1-g)+p(u+1,x+1)*g)*m)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function Ur(i,t,e){let n=new Pi(i,t,t,cn);return n.wrapS=n.wrapT=Ps,n.magFilter=bn,n.minFilter=Gn,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=Ge),n.needsUpdate=!0,n}async function zf(){let i=new so,t=async(e,n)=>{let s=await i.loadAsync("tex/"+e);return s.wrapS=s.wrapT=Ps,s.anisotropy=8,s.colorSpace=n?Ge:Hn,s};[Bt.uRkD.value,Bt.uRkN.value,Bt.uSnN.value]=await Promise.all([t("rock_d.webp",1),t("rock_n.webp"),t("snow_n.webp")])}function Of(i){i&&(Nn.shadowmap_pars_fragment=Nn.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),Nn.lights_fragment_begin=Nn.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var Bf=null;function kf(){let t=Ff(256,4,6,1),e=Ff(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);Bf=[t.map(r=>Te((r-.5)*1.9+.5)),e.map(r=>Te((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=Te((t[r]-.5)*1.9+.5)*255,n[r*4+1]=Te((e[r]-.5)*1.8+.5)*255,n[r*4+2]=ji[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,c=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,h=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=Te(.5+c*.5)*255,s[r*4+1]=Te(.5+h*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}Bt.uNoise.value=Ur(n,256),Bt.uBump.value=Ur(s,256)}var Sv=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
float gBake,gGl,gSky,gBo,gAO;uniform sampler2D uRkD,uRkN,uSnN;uniform float uCloud,uFS;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
 gSky=1.;gBo=0.;gAO=1.;vec3 toC=cameraPosition-vW;float ds=length(toC);vec3 V=toC/ds;
 vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec4 m=vec4(0.,0.,0.,1.);
 #ifndef FAR
 vec2 uv=vW.xz/uS+.5;m=texture2D(uMask,uv);
 vec4 nq=texture2D(uNrm,uv);vec3 bn=vec3(nq.x*2.-1.,0.,nq.z*2.-1.);bn.y=sqrt(max(1.-dot(bn,bn),.02));gSky=nq.a;gBo=nq.y;
 #ifndef KICK
 wn=normalize(mix(wn,bn,smoothstep(90.,420.,ds)*.9));
 #endif
 #else
 wn=normalize(texture2D(uNrmF,vW.xz/uFS+.5).xyz*2.-1.);vec3 bn=wn;
 #endif
 float piste=smoothstep(.25,.6,m.r);
 #ifdef KICK
 piste=1.;m.g=0.;
 #endif
 vec4 n1=texture2D(uNoise,vW.xz*.013),n2=texture2D(uNoise,vW.xz*.11),n3=texture2D(uNoise,vW.xz*.0011);
 vec2 b1=texture2D(uBump,vW.xz*.045).xy-.5,b2=texture2D(uBump,vW.xz*.31+n1.xy).xy-.5,b3=(texture2D(uSnN,vW.xz*.83).xy-.5)*1.5+(texture2D(uSnN,vW.xz*.171).xy-.5)*.8;
 float nr=1.-smoothstep(10.,70.,ds),md=1.-smoothstep(60.,500.,ds);
 vec2 bump=(b1*.55*md+b2*.30*nr)*(1.-piste*.85)+b3*.34*nr*(1.-piste*.35);
 // groomed corduroy, laid in passes along the fall line
 float an=atan(bn.x,bn.z+1e-5);an=floor(an/.3927+.5)*.3927;vec2 ac=vec2(cos(an),-sin(an));
 float cx=dot(vW.xz,ac),fw=fwidth(cx)*64.;float cd=(1.-smoothstep(1.2,3.2,fw))*piste*(.55+.45*smoothstep(.3,.6,n2.x));
 bump+=ac*sin(cx*64.)*.27*clamp(uSun.y*1.7,.42,1.)*cd;
 {float tk=0.;vec2 td=vec2(0.);for(int i=0;i<3;i++){float a=float(i)*.31-.31;vec2 d=vec2(cos(a),sin(a));float q=dot(vW.xz,d)+(n1.x-.5)*(9.+float(i)*5.)+(n1.y-.5)*6.;float f=abs(fract(q/(7.3+float(i)*2.9))-.5)*(7.3+float(i)*2.9);float g=smoothstep(.15,.02,abs(f-.11));tk+=g;td+=d*g*sign(f-.11);}bump+=td*.20*nr*piste;bump*=1.-min(tk,1.)*.35*piste*nr;}bump+=(texture2D(uBump,vW.xz*.12).xy-.5)*.85*(1.-piste)*(1.-smoothstep(30.,140.,ds));
 float seam=smoothstep(.06,.0,abs(fract(cx/5.2)-.5)*5.2)*piste*(1.-smoothstep(30.,160.,ds));bump+=ac*seam*.25;
 // rock on steep faces
 float st=wn.y+(n1.x-.5)*.16+(n2.y-.5)*.08+(n3.x-.5)*.06;
 #ifdef FAR
 st=wn.y-.035+(texture2D(uNoise,vW.xz*.0031).x-.5)*.16+(n1.y-.5)*.10;
 #endif
 float rock=(1.-smoothstep(.60,.70,st))*(1.-piste);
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
 tuv*=.12;
 #endif
 vec3 kA=texture2D(uRkD,tuv*.115).rgb,kB=texture2D(uRkD,tuv*.0137+.3).rgb;vec3 tA=texture2D(uRkN,tuv*.115).xyz,tB=texture2D(uRkN,tuv*.0137+.3).xyz;
 float kn=1.-smoothstep(40.,260.,ds);vec3 rc=mix(kB*1.0,kA*kB*3.4,kn)*(.62+.55*r1.x);rc=mix(vec3(dot(rc,vec3(.33))),rc,.6)*1.45;
 rock*=smoothstep(.25,.5,r1.y*.6+r2.x*.5+(.66-st)*1.2);
 vec3 sc=mix(vec3(.90,.925,.96),vec3(.955,.965,.98),n1.y);
 sc*=1.-.05*seam;sc=mix(sc,vec3(.80,.90,.97),m.b*.25*smoothstep(.45,.7,n1.x));
 float fo=m.g;
 #ifdef FAR
 fo=smoothstep(uTreeY+130.,uTreeY-160.,vW.y+(n3.x-.5)*420.+(n1.x-.5)*160.)*smoothstep(.25,.55,n1.y*.5+n3.y*.6)*smoothstep(1.0,.93,wn.y+.02);
 fo*=.85;
 #endif
 float ff=fo*smoothstep(350.,1100.,ds);
 sc=mix(sc,mix(vec3(.035,.06,.05),vec3(.25,.31,.33),smoothstep(.45,.8,n2.x)*.7),ff*.88);
 sc*=1.-fo*.16*(1.-smoothstep(350.,1100.,ds));
 #ifdef KICK
 sc=mix(sc,vec3(.04,.22,.75),vDye*.8);
 #endif
 diffuseColor.rgb=mix(sc,rc,rock);float ice=(1.-rock)*smoothstep(.60,.74,n1.y*.55+n1.x*.30+n2.x*.18+m.b*.10)*max(piste*.85,m.b)*(1.-smoothstep(120.,300.,ds));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.78,.88),ice*.55);bump*=1.-ice*.8;
 roughnessFactor=mix(mix(.62,.17,ice),mix(tB.z,tA.z,kn),rock);
 vec3 bw=vec3(bump.x,0.,bump.y);vec2 rb=-(tA.xy-.5)*1.9*kn-(tB.xy-.5)*2.3;vec3 rw=an3.y>max(an3.x,an3.z)?vec3(rb.x,0.,rb.y):an3.x>an3.z?vec3(0.,rb.y,rb.x):vec3(rb,0.);bw=mix(bw,rw,rock);
 wn=normalize(wn-bw*(1.-.5*ff));
 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
 gBake=m.a;{vec2 cq=(vW.xz-uSun.xz/max(uSun.y,.25)*vW.y)*.00023+uTime*vec2(.0011,.0005);float cn=texture2D(uNoise,cq).x*.7+texture2D(uNoise,cq*3.1).y*.3;gBake*=1.-uCloud*smoothstep(.53,.66,cn);}
 // ice-crystal glints
 float lod=max(ds*.0035,.012);float lv=exp2(floor(log2(lod)));vec3 cell=floor(vW/lv);vec3 h=h33(cell);vec3 gn=normalize(wn*.75+(h-.5)*1.7);
 vec3 H=normalize(V+uSun);gGl=pow(max(dot(gn,H),0.),260.)*step(.55,h.x)*(1.-rock)*(1.-ff)*(1.-smoothstep(25.,110.,ds));
}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.directDiffuse*=gBake;reflectedLight.directSpecular*=gBake;
 {float lit=dot(reflectedLight.directDiffuse,vec3(.33));reflectedLight.directSpecular+=uSunCol*gGl*lit*5.;
 reflectedLight.indirectDiffuse*=gSky;reflectedLight.indirectSpecular*=gSky;reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*gBo*.42;
 reflectedLight.indirectDiffuse*=mix(vec3(.88,.96,1.08),vec3(1.),clamp(lit*1.3,0.,1.));
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",Nn.fog_pars_fragment.replace("uniform vec3 uSun;","")).replace("varying vec3 vW;uniform","varying vec3 vW;uniform vec3 uSun;uniform")},dh=i=>{let t=new Le({roughness:.65,metalness:0});return t.defines={STANDARD:"",...i},Ue(t,Sv)},vo=class{constructor(t,e){this.scene=t,this.q=e,this.g=new Ye,t.add(this.g),this.mat=dh({}),this.kmat=dh({KICK:1}),this.kmat.side=_e,this.fmat=dh({FAR:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,c=o+33,h=c+1;e.push(o,c,l,l,c,h)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,c=s+(r+1)%128;e.push(a,o,l,o,c,l)}this.index=new ge(new Uint16Array(e),1)}async load(t,e,n){let[s,r]=await Promise.all([fetch(`data/${t}.json`).then(y=>y.json()),fetch(`data/${t}.bin`).then(y=>y.arrayBuffer())]);n&&n(.35);let a=new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());n&&n(.5),this.clear(),this.sg=null,this.fg=null,Object.assign(this,s),Bt.uFS.value=this.FS,this.id=t;for(let y of this.routes){let v=[];this.each(y.p,8,(w,T)=>{let E=v[v.length-1];(!E||Math.hypot(w-E[0],T-E[1])>3)&&v.push([w,T])}),v.push(y.p[y.p.length-1]),y.p=v}let o=this.N,l=o*o,c=this.FN**2,h=(y,v,w,T)=>{let E=new Float32Array(v*v),I=(T-w)/65535;for(let S=0;S<v;S++){let b=0;for(let R=0;R<v;R++){let U=S*v+R;b=b+(a[y+U]|a[y+v*v+U]<<8)&65535,E[U]=w+b*I}}return E};this.H=h(0,o,this.lo,this.hi),this.F=h(2*l,this.FN,this.flo,this.fhi);let f=2*l+2*c;this.mp=a.slice(f,f+l),this.mf=a.slice(f+l,f+2*l),this.mg=a.slice(f+2*l,f+3*l),this.noise=Bf,this.k=(o-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(l);for(let y of this.routes)this.each(y.p,3,(v,w)=>this.mark(v,w,7));for(let y of this.b)this.mark(y[0],y[1],Math.max(y[2],y[3])*.6+3);for(let y of this.lifts)this.each(y.p,4,(v,w)=>this.mark(v,w,7));this.setupPark(e);let d=this.HS=this.H.slice();{let y=this.S/(o-1);for(let v=0;v<o;v++)for(let w=0;w<o;w++){let T=this.sculpt(w*y-this.hd,v*y-this.hd);T&&(d[v*o+w]+=T)}}let u=new Uint8Array(l*4),x=new Uint8Array(l*4),g=2*this.S/o;for(let y=0;y<o;y++)for(let v=0;v<o;v++){let w=y*o+v,T=v?w-1:w,E=v<o-1?w+1:w,I=y?w-o:w,S=y<o-1?w+o:w,b=(d[T]-d[E])/g,R=(d[I]-d[S])/g,U=1/Math.hypot(b,1,R);x[w*4]=(b*U*.5+.5)*255,x[w*4+1]=(U*.5+.5)*255,x[w*4+2]=(R*U*.5+.5)*255,x[w*4+3]=255,u[w*4]=this.mp[w],u[w*4+1]=this.clr[w]?this.mf[w]*.25:this.mf[w],u[w*4+2]=this.mg[w],u[w*4+3]=255}this.M=u,this.Qd=x;let m=Ur(u,o),p=Ur(x,o);m.wrapS=m.wrapT=p.wrapS=p.wrapT=hi,Bt.uMask.value?.dispose(),Bt.uNrm.value?.dispose(),Bt.uMask.value=m,Bt.uNrm.value=p,Bt.uS.value=this.S;let M=[];for(let y=0;y<l;y+=37)this.mf[y]>128&&M.push(d[y]);M.sort((y,v)=>y-v),Bt.uTreeY.value=M.length>50?M[M.length*.97|0]:this.lo-500,n&&n(.6),this.features=[],this.rails=[],this.placeFeatures();for(let y of this.placed||[])this.addObj(y);this.buildFeatures(),this.buildFar(),this.buildVillage(),this.buildLifts(),this.buildExtras(),this.cells=new Map,n&&n(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=Math.hypot(o-r,l-a),h=Math.ceil(c/e);for(let f=0;f<h;f++)n(r+(o-r)*f/h,a+(l-a)*f/h)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),c=Math.floor((e+n+this.hd)/r);for(let h=Math.max(0,l);h<=Math.min(s-1,c);h++)for(let f=Math.max(0,a);f<=Math.min(s-1,o);f++)this.clr[h*s+f]=1}samp(t,e,n){let s=this.N,r=Te((e/this.S+.5)*s-.5,0,s-1.001),a=Te((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,c=r-o,h=a-l,f=l*s+o;return((t[f]*(1-c)+t[f+1]*c)*(1-h)+(t[f+s]*(1-c)+t[f+s+1]*c)*h)/255}piste(t,e){return vn(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=Te(n,1,e-2.001),s=Te(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,c=1-o,h=1-l,f=c*c*c/6,d=(3*o*o*o-6*o*o+4)/6,u=o*o*o/6,x=1-f-d-u,g=h*h*h/6,m=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,M=1-g-m-p,y=(a-1)*e+r-1,v=w=>t[w]*f+t[w+1]*d+t[w+2]*x+t[Math.min(w+3,t.length-1)]*u;return v(y)*g+v(y+e)*m+v(y+2*e)*M+v(Math.min(y+3*e,t.length-4))*p}base(t,e){let n=this.piste(t,e),s=n*(Ki(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((Ki(t/23,e/23)-.5)*1.5+(Ki(t/7,e/7)-.5)*.42+(Ki(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s+(this.sg?this.sculpt(t,e):0)}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.7?0:t.h*Math.pow(a/t.L,1.9)*(1-vn(t.w/2,t.w/2+.7,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}sculpt(t,e){let n=this.sg?.get((t+1024>>5)*4096+(e+1024>>5));if(!n)return 0;let s=0;for(let r of n){let a=e-r.z,o=Math.abs(t-r.x);if(r.k=="jump"){if(a<=0||a>r.T+r.Ld)continue;let l=r.h*.76,c=l+r.T*r.sl*.72,h=a<r.T?l+(c-l)*a/r.T:c*(1-vn(0,r.Ld,a-r.T));h*=vn(0,.5,a),s+=h*(1-vn(r.w/2+.6,r.w/2+.8+c*1.5,o))}else if(r.k=="pipe"){if(e<r.z0-24||e>r.z1+24||o>32)continue;let l=vn(r.z0-24,r.z0,e)*(1-vn(r.z1,r.z1+24,e)),c=o<3.5?0:o<10?6.62-Math.sqrt(Math.max(0,43.8-(o-3.5)**2)):o<14.5?5.75:5.75*(1-vn(14.5,32,o));s+=c*l}else if(r.k=="dome"){let l=(a*a+o*o)/(r.r*r.r);l<1&&(s+=r.h*(1-l)*(1-l))}else if(r.k=="cone"){let l=Math.sqrt(a*a+o*o)/r.r;l<1&&(s+=r.h*Math.pow(1-l,1.55))}else if(r.k=="roller"){if(a<0||a>r.len)continue;let l=Math.sin(a/r.len*Math.PI);s+=r.h*l*l*(1-vn(r.w/2,r.w/2+3,o))}else if(r.k=="cliff"){if(a<-r.run||a>1.3)continue;s+=r.h*(a<0?vn(-r.run,-2,a):1-a/1.3)*(1-vn(r.w/2-3,r.w/2+3,o+Ki(e*.2,t*.2)*2))}else if(r.k=="stairs"){if(a<-r.run||a>r.len)continue;s+=r.h*(a<0?(a+r.run)/r.run:1-a/r.len)*(1-vn(r.w/2,r.w/2+1.2,o))}}return s}setupPark(t){this.park=t;let e=new Map;this.sg=e;for(let n of t.sc){n.z??=(n.z0+n.z1)/2;let s=this.grad(n.x,n.z,20);n.sl=Math.max(.05,-s[1])}for(let n of t.sc){let s=n.k=="pipe"?33:n.r||n.w/2+(n.h||0)*3.5+4,r=n.k=="pipe"?n.z0-25:n.z-(n.run||n.r||0)-1,a=n.k=="pipe"?n.z1+25:n.z+(n.k=="jump"?n.T+n.Ld:n.len||n.r||2)+1;for(let o=n.x-s+1024>>5;o<=n.x+s+1024>>5;o++)for(let l=r+1024>>5;l<=a+1024>>5;l++){let c=o*4096+l;e.has(c)||e.set(c,[]),e.get(c).push(n)}this.each([[n.x,r-20],[n.x,a+25]],5,(o,l)=>this.mark(o,l,(n.w||n.r||30)*.6+4))}this.pipes=t.sc.filter(n=>n.k=="pipe");for(let n of t.lifts)this.lifts.push({n:null,c:n[0],p:n[1]});for(let n of t.b||[])this.b.push([...n]),this.mark(n[0],n[1],Math.max(n[2],n[3])*.6+3);for(let n of this.lifts)this.each(n.p,4,(s,r)=>this.mark(s,r,8));this.spots=t.spots.map(n=>({n:n[0],x:n[1],z:n[2],sp:n[3],yaw:0}));for(let n of this.spots)this.each([[n.x,n.z],[n.x,n.z+60]],5,(s,r)=>this.mark(s,r,9))}addObj(t){let e=t.a||0,n=Math.sin(e),s=Math.cos(e),r=(M,y)=>[t.x+n*M+s*y,t.z+s*M-n*y],a=(M,y=0)=>this.base(...r(M,y));if(t.t=="kicker"){this.features.push({x:t.x,z:t.z,s:n,c:s,L:t.L||8,w:5,h:t.h||1.9});return}let o=t.h??(t.t=="ledge"?.5:.62),l=t.L,c=a(0)+o,h=a(l)+o,f=h-c,d=[],u=M=>d.push(M);if(t.t=="kink")for(let[M,y]of[[0,0],[.35,.47],[.65,.53],[1,1]])u([M,c+f*y]);else if(t.t=="flatdown")for(let[M,y]of[[0,0],[.45,.06],[1,1]])u([M,c+f*y]);else if(t.t=="up")for(let[M,y]of[[0,0],[.38,1],[.62,1],[1,0]])u([M,c+f*M+y]);else if(t.t=="rainbow")for(let M=0;M<=20;M++)u([M/20,c+f*M/20+Math.sin(M/20*Math.PI)*(t.A||1.6)]);else{let M=t.t=="s"?20:6;for(let y=0;y<=M;y++)u([y/M,c+f*y/M])}let x=d.map(([M,y])=>{let v=t.t=="s"?Math.sin(M*6.283)*1.1:0,w=r(M*l,v);return[w[0],Math.max(y,this.base(...w)+o*.6),w[1]]}),g=[0];for(let M=1;M<x.length;M++)g.push(g[M-1]+Math.hypot(...[0,1,2].map(y=>x[M][y]-x[M-1][y])));let m={type:t.t,pts:x,cum:g,len:g[g.length-1],w:t.t=="box"?.42:t.t=="ledge"?.5:.12};this.rails.push(m),t.flush||this.features.push({x:t.x-n*(3.9+.55),z:t.z-s*(3.9+.55),s:n,c:s,L:3.9,w:2.5,h:o*.95});let p=r(l/2,0);return this.mark(p[0],p[1],l*.5+5),m}placeFeatures(){let t=this.park;for(let e of t.sc)e.k=="jump"&&this.features.push({x:e.x,z:e.z-e.R,s:0,c:1,L:e.R,w:e.w,h:e.h,big:e.h>3});for(let e of t.rails)this.addObj(e);if(t.stairRails){for(let e of t.sc)if(e.k=="stairs")for(let[n,s]of[[-3.2,"rail"],[3.2,e.h>2.4?"kink":"rail"]])this.addObj({t:s,x:e.x+n,z:e.z-1.2,L:e.len+2.6,h:.8})}}railAt(t,e){let n=1;for(;n<t.cum.length-1&&t.cum[n]<e;)n++;let s=t.pts[n-1],r=t.pts[n],a=t.cum[n]-t.cum[n-1],o=(e-t.cum[n-1])/a;return{p:new D(s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,s[2]+(r[2]-s[2])*o),d:new D((r[0]-s[0])/a,(r[1]-s[1])/a,(r[2]-s[2])/a)}}buildFeatures(){this.fg&&(this.g.remove(this.fg),this.fg.traverse(u=>u.geometry?.dispose()));let t=this.fg=new Ye;this.g.add(t);let e=[],n=[],s=[],r=[];for(let u of this.features){let x=Math.ceil(u.L/.35),g=Math.ceil((u.w+1.4)/.35),m=e.length/3,p=(y,v)=>{let w=u.x+u.s*y+u.c*v,T=u.z+u.c*y-u.s*v;return[w,this.base(w,T)+this.kick(u,w,T)+.03,T]};for(let y=0;y<=x;y++)for(let v=0;v<=g;v++){let w=y/x*u.L*.9999,T=(v/g-.5)*(u.w+1.4),E=p(w,T),I=p(Math.max(0,w-.2),T),S=p(w,T+.1),b=p(w,T-.1),R=new D(E[0]-I[0],E[1]-I[1],E[2]-I[2]);w<.2&&R.set(u.s,0,u.c);let U=new D(S[0]-b[0],S[1]-b[1],S[2]-b[2]),L=R.cross(U).normalize();L.y<0&&L.negate(),(v==0||v==g||y==0)&&(E[1]-=.25),e.push(...E),n.push(L.x,L.y,L.z);let N=u.w/2-Math.abs(T);s.push(u.L>5&&(w>u.L-.35&&N>-.1||N>.1&&N<.32&&w>u.L*.55)?.75:0)}for(let y=0;y<x;y++)for(let v=0;v<g;v++){let w=m+y*(g+1)+v,T=w+1,E=w+g+1,I=E+1;r.push(w,E,T,T,E,I)}let M=e.length/3;for(let y=0;y<=g;y++){let v=(y/g-.5)*(u.w+1.4),w=p(u.L*.9999,v),T=[w[0]+u.s*.2,this.base(w[0]+u.s*.2,w[2]+u.c*.2)-.4,w[2]+u.c*.2];e.push(...w,...T),n.push(u.s,.2,u.c,u.s,.2,u.c),s.push(0,0)}for(let y=0;y<g;y++){let v=M+y*2;r.push(v,v+1,v+2,v+2,v+1,v+3)}}let a=new ue;a.setAttribute("position",new Ut(e,3)),a.setAttribute("normal",new Ut(n,3)),a.setAttribute("dye",new Ut(s,1)),a.setIndex(r);let o=new ae(a,this.kmat);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,t.add(o);let l=this.rm||(this.rm={steel:Ue(new Le({color:1513757,metalness:.75,roughness:.26,side:_e})),box:Ue(new Le({color:2106411,roughness:.35,metalness:.2,side:_e})),top:Ue(new Le({color:15328470,roughness:.22,side:_e})),log:Ue(new Le({color:5913638,roughness:.9,side:_e})),con:Ue(new Le({color:9277330,roughness:.85,side:_e}),u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;uniform sampler2D uNoise;`).replace("#include <normal_fragment_maps>","diffuseColor.rgb*=.72+.5*texture2D(uNoise,vC.xz*.35+vC.yy*.4).x;")})}),c={},h=(u,x,g,m)=>{let p=c[u]||(c[u]={p:[],n:[],i:[]}),M=x.map((v,w)=>{let T=x[Math.max(0,w-1)],E=x[Math.min(x.length-1,w+1)],I=new D(E[0]-T[0],E[1]-T[1],E[2]-T[2]).normalize(),S=new D(0,1,0).cross(I).normalize();return[v,S,I.clone().cross(S)]}),y=(v,w)=>[0,1,2].map(T=>v[0][T]+v[1].getComponent(T)*w[0]+v[2].getComponent(T)*w[1]);for(let v=0;v<g.length;v++){let w=g[v],T=g[(v+1)%g.length],E=Math.hypot(T[0]-w[0],T[1]-w[1]),I=-(T[1]-w[1])/E,S=(T[0]-w[0])/E,b=p.p.length/3;for(let R of M)for(let U of[w,T]){p.p.push(...y(R,U));let L=g.length>6?[U[0],U[1]-g.cy]:[I,S],N=Math.hypot(...L)||1;for(let k=0;k<3;k++)p.n.push((R[1].getComponent(k)*L[0]+R[2].getComponent(k)*L[1])/N)}for(let R=0;R<M.length-1;R++){let U=b+R*2;p.i.push(U,U+2,U+1,U+1,U+2,U+3)}}if(m)for(let v of[M[0],M[M.length-1]]){let w=p.p.length/3,T=v[1].clone().cross(v[2]);v==M[0]&&T.negate();for(let E of g)p.p.push(...y(v,E)),p.n.push(T.x,T.y,T.z);for(let E=1;E<g.length-1;E++)p.i.push(w,w+E,w+E+1)}},f=(u,x,g=12)=>{let m=Array.from({length:g},(p,M)=>[Math.sin(-M/g*6.283)*u,Math.cos(M/g*6.283)*u+x]);return m.cy=x,m},d=(u,x,g=0)=>[[-u/2,g],[u/2,g],[u/2,g-x],[-u/2,g-x]];for(let u of this.rails){let x=u.pts;if(u.type=="box"?(h("box",x,d(.62,.2,-.012),1),h("top",x,d(.52,.012,0))):u.type=="log"?h("log",x,f(.2,-.2),1):u.type=="ledge"?h("con",x,d(.85,1.6),1):h("steel",x,f(.095,-.095,16),1),u.type!="ledge"){let g=Math.max(2,Math.round(u.len/4.5));for(let m=0;m<=g;m++){let p=this.railAt(u,Te(m/g,.03,.97)*u.len).p,M=this.base(p.x,p.z);p.y-M>.15&&h(u.type=="log"?"log":"steel",[[p.x,p.y-.08,p.z],[p.x+.001,M-.4,p.z+5e-4]],f(.055,0,9))}}}if(this.park.stairRails){for(let u of this.park.sc)if(u.k=="stairs"){let x=Math.round(u.h/.17);for(let g=0;g<x;g++){let m=(g+.5)/x*u.len,p=u.z+m,M=this.base(u.x,u.z)+(this.base(u.x,u.z+u.len)-this.base(u.x,u.z))*(g+1)/x+.1;h("con",[[u.x,M,p-u.len/x/2],[u.x,M,p+u.len/x/2]],d(u.w-1,.5),1)}}}for(let u in c){let x=new ue;x.setAttribute("position",new Ut(c[u].p,3)),x.setAttribute("normal",new Ut(c[u].n,3)),x.setIndex(c[u].i);let g=new ae(x,l[u]);g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,t.add(g)}}buildFlags(){let t=[];for(let a of this.park.sc)if(a.k=="jump")for(let o of[-1,1])t.push([a.x+o*(a.w/2+.5),a.z-.3,0]),t.push([a.x+o*(a.w/2+1.6),a.z+a.T,1]);for(let a=-this.L+20;a<this.L;a+=34)for(let o of[-1,1]){let l=o*(this.hw-9);this.samp(this.mf,l,a)<.4&&t.push([l,a,2])}for(let a of this.rails){let o=a.pts[0];t.push([o[0]+1.5,o[2]-1,1])}if(!t.length||this.mp.every(a=>a<9)&&this.park.sc.length>25)return;let e=new It,n=[16730652,1866720,15774720].map(a=>new xt(a)),s=new Ln(new Dn(.018,.026,2.1,6).translate(0,.95,0),Ue(new Le({color:13280874,roughness:.7})),t.length),r=new Ln(new Ci(.55,.34,4,1).translate(.29,1.8,0),Ue(new Le({color:16777215,roughness:.7,side:_e}),a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*9.-uTime*8.+instanceMatrix[3].z)*.07*position.x*2.;`)}),t.length);t.forEach(([a,o,l],c)=>{e.makeTranslation(a,this.base(a,o),o),s.setMatrixAt(c,e),r.setMatrixAt(c,e),r.setColorAt(c,n[l])});for(let a of[s,r])a.castShadow=!0,a.frustumCulled=!1,this.g.add(a)}buildExtras(){this.buildFlags(),this.lampP=[];let t=this.park.lamps||[];if(t.length){let e=[],n=[];for(let[o,l]of t){let c=this.base(o,l),h=this.park.stairRails?5.4:9;this.lampP.push(new D(o-Math.sign(o)*.9,c+h-.35,l));let f=-Math.sign(o)||1,d=!this.park.stairRails;if(e.push(new Dn(d?.09:.06,d?.16:.1,h+1,10).translate(o,c+h/2-.5,l)),d){e.push(new ze(.1,.1,2.7).translate(o+f*.12,c+h,l),new ze(.1,.1,2.7).translate(o+f*.12,c+h-.62,l));for(let u of[0,1])for(let x=0;x<4;x++){let g=new ze(.16,.44,.52).rotateZ(-f*.45).translate(o+f*.3,c+h-u*.62,l-.99+x*.66);n.push(g)}e.push(new ze(.5,.8,.4).translate(o,c+1.1,l))}else e.push(new ze(1.3,.08,.08).translate(o+f*.55,c+h,l)),n.push(new ze(.7,.12,.4).translate(o+f*.9,c+h-.08,l))}let s=o=>{let l=[],c=[],h=[];for(let d of o){let u=l.length/3;l.push(...d.attributes.position.array),c.push(...d.attributes.normal.array);for(let x of d.index.array)h.push(x+u)}let f=new ue;return f.setAttribute("position",new Ut(l,3)),f.setAttribute("normal",new Ut(c,3)),f.setIndex(h),f},r=new ae(s(e),Ue(new Le({color:2764081,metalness:.6,roughness:.5})));r.castShadow=!0;let a=this.lampH=new ae(s(n),Ue(new Le({color:8947848,emissive:16767392,emissiveIntensity:0})));for(let o of[r,a])o.frustumCulled=!1,this.g.add(o)}else this.lampH=null;if(this.lake){let[e,n,s,,r]=[this.lake[0],this.lake[1],this.lake[2],0,this.lake[3]],a=new ae(new Bs(s*1.5,64).rotateX(-Math.PI/2),Ue(new Le({color:401466,roughness:.07,metalness:0,envMapIntensity:1.5}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform sampler2D uBump;uniform float uTime;`).replace("#include <normal_fragment_maps>","{vec2 b=texture2D(uBump,vL.xz*.09+uTime*.012).xy+texture2D(uBump,vL.xz*.031-uTime*.008).xy-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(b.x*.22,1.,b.y*.22)),0.)).xyz);}")}));a.position.set(e,r,n),this.g.add(a)}}farH(t,e){let n=this.FS,s=this.FN,r=(t/n+.5)*s-.5,a=(e/n+.5)*s-.5,o=Te(Math.floor(r),0,s-2),l=Te(Math.floor(a),0,s-2),c=Te(r-o),h=Te(a-l),f=this.F,d=l*s+o,u=f[d],x=f[d+1],g=f[d+s],m=f[d+s+1],p=(u*(1-c)+x*c)*(1-h)+(g*(1-c)+m*c)*h,M=this.spl(f,s,r,a)*.45+p*.55,y=Math.min(1,Math.hypot(x-u,g-u)/(n/s)*1.15),v=n/49152,w=(T,E)=>1-Math.abs(Ki(t/T+E,e/T-E)*2-1);return M+y*y*v*((w(310*v,3)-.5)*70+(w(140*v,9)-.5)*40*w(310*v,3)+(w(63*v,1)-.5)*16)}buildFar(){let t=this.FS,e=this.q.farn,n=new Ci(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=t/e,a=this.hd;for(let d=0;d<s.count;d++){let u=s.getX(d),x=s.getZ(d),g=Math.max(Math.abs(u),Math.abs(x)),m;g<a-10?m=this.spl(this.H,this.N,(u+a)*this.k,(x+a)*this.k)-40-r*.6:(m=this.farH(u,x),g<a+r*1.3&&(m=Math.min(m,this.base(Te(u,5-a,a-5),Te(x,5-a,a-5)))-10)),s.setY(d,m)}n.computeVertexNormals();let o=new ae(n,this.fmat);o.frustumCulled=!1,this.g.add(o);let l=1024,c=new Float32Array(l*l),h=new Uint8Array(l*l*4),f=t/l;for(let d=0;d<l;d++)for(let u=0;u<l;u++)c[d*l+u]=this.farH((u+.5)*f-t/2,(d+.5)*f-t/2);for(let d=0;d<l;d++)for(let u=0;u<l;u++){let x=d*l+u,g=c[u?x-1:x],m=c[u<l-1?x+1:x],p=c[d?x-l:x],M=c[d<l-1?x+l:x],y=(g-m)/(2*f)*1.15,v=(p-M)/(2*f)*1.15,w=1/Math.hypot(y,1,v);h[x*4]=(y*w*.5+.5)*255,h[x*4+1]=(w*.5+.5)*255,h[x*4+2]=(v*w*.5+.5)*255,h[x*4+3]=255}Bt.uNrmF.value?.dispose(),Bt.uNrmF.value=Ur(h,l)}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let d=0;d<a;d++)for(let u=0;u<a;u++)o[d*a+u]=this.base(t.x+(u-1)*n,t.z+(d-1)*n);let l=o[a+1];for(let d=0;d<33;d++)for(let u=0;u<33;u++){let x=(d*33+u)*3,g=(d+1)*a+u+1;s[x]=u*n,s[x+1]=o[g]-l,s[x+2]=d*n;let m=o[g-1]-o[g+1],p=o[g-a]-o[g+a],M=1/Math.hypot(m,2*n,p);r[x]=m*M,r[x+1]=2*n*M,r[x+2]=p*M}let c=t.size*.05+1;this.ring.forEach((d,u)=>{let x=(1089+u)*3;for(let g=0;g<3;g++)s[x+g]=s[d*3+g],r[x+g]=r[d*3+g];s[x+1]-=c});let h=new ue;h.setAttribute("position",new ge(s,3)),h.setAttribute("normal",new ge(r,3)),h.setIndex(this.index),h.computeBoundingSphere();let f=new ae(h,this.mat);f.position.set(t.x,l,t.z),f.receiveShadow=!0,f.castShadow=t.size<=64,f.updateMatrixWorld(),f.matrixAutoUpdate=!1,f.visible=!1,t.mesh=f,this.g.add(f)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let c=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],h=!0;for(let f of c)f.mesh||(h=!1,s.push([o,f]));if(h||e>1e3){for(let f of c)r(f);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.HS,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,c=r/o,h=a/o,f=this.S/e,d=new Float32Array(512*512);for(let u=0;u<512;u++)for(let x=0;x<512;x++){let g=x*2+.5,m=u*2+.5,p=n[(m|0)*e+(g|0)]+1.5,M=1,y=3;for(;y<420;){let v=g+c*y,w=m+h*y;if(v<0||w<0||v>=e||w>=e)break;let T=p+y*f*l-n[(w|0)*e+(v|0)];if(T<0&&(M=Math.min(M,Te(1+T/(y*f*.035+2))),M<=0))break;y*=1.13}d[u*512+x]=M}this.sh=d,this.traceGI();for(let u=0;u<e;u++)for(let x=0;x<e;x++){let g=Te(x/2-.25,0,510.9),m=Te(u/2-.25,0,510.9),p=g|0,M=m|0,y=g-p,v=m-M,w=M*512+p;s[(u*e+x)*4+3]=255*((d[w]*(1-y)+d[w+1]*y)*(1-v)+(d[w+512]*(1-y)+d[w+513]*y)*v)}Bt.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.HS,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),c=new Float32Array(t*t),h=[];for(let d=0;d<8;d++)h.push([Math.cos(d*.7854+.2),Math.sin(d*.7854+.2)]);for(let d=0;d<t;d++)for(let u=0;u<t;u++){let x=(u+.5)*a,g=(d+.5)*a,m=n[(g|0)*e+(x|0)]+1,p=0,M=0;for(let[y,v]of h){let w=0,T=0,E=0;for(let S=2.5;S<170;S*=1.55){let b=x+y*S,R=g+v*S;if(b<0||R<0||b>=e||R>=e)break;let U=(n[(R|0)*e+(b|0)]-m)/(S*o);U>w&&(w=U,T=b,E=R)}let I=w*w/(1+w*w);p+=1-I,I>0&&(M+=I*s[(E>>1)*512+(T>>1)])}l[d*t+u]=p/8,c[d*t+u]=M/8}let f=(d,u,x)=>{let g=Te(u/a-.5,0,t-1.001),m=Te(x/a-.5,0,t-1.001),p=g|0,M=m|0,y=g-p,v=m-M,w=M*t+p;return(d[w]*(1-y)+d[w+1]*y)*(1-v)+(d[w+t]*(1-y)+d[w+t+1]*y)*v};for(let d=0;d<e;d++)for(let u=0;u<e;u++){let x=(d*e+u)*4;r[x+1]=Math.min(255,f(c,u,d)*255*1.6),r[x+3]=f(l,u,d)*255}Bt.uNrm.value.needsUpdate=!0}initTrees(t){let e=()=>{let R=document.createElement("canvas");return R.width=R.height=256,R},n=e(),s=n.getContext("2d");s.lineCap="round";let r=(()=>{let R=77;return()=>(R=R*16807%2147483647)/2147483647})(),a=(R,U,L,N,k)=>{s.strokeStyle=`rgb(${18+k*26},${34+k*38},${26+k*22})`,s.lineWidth=1.7,s.beginPath(),s.moveTo(R,U),s.lineTo(R+Math.cos(L)*N,U+Math.sin(L)*N),s.stroke()},o=(R,U,L,N)=>{s.strokeStyle="#2b2118",s.lineWidth=2,s.beginPath(),s.moveTo(R,U),s.lineTo(R+Math.cos(L)*N,U+Math.sin(L)*N),s.stroke();for(let k=0;k<N;k+=1.5){let H=R+Math.cos(L)*k,Z=U+Math.sin(L)*k;for(let V of[-1,1])a(H,Z,L+V*(.75+r()*.4),7+r()*6,r())}};s.strokeStyle="#33261a",s.lineWidth=5,s.beginPath(),s.moveTo(128,254),s.lineTo(128,16),s.stroke();for(let R=246;R>14;R-=11)for(let U of[-1,1]){let L=Math.min(112,(R+8)*.62)*(.75+r()*.3)*(R>215?.6:1);o(128,R,-Math.PI/2+U*(.95+r()*.15),L)}s.globalCompositeOperation="source-atop";for(let R=0;R<420;R++){let U=r()*256,L=r()*256,N=4+r()*13,k=s.createRadialGradient(U,L,0,U,L,N);k.addColorStop(0,`rgba(236,243,250,${.55+r()*.4})`),k.addColorStop(1,"rgba(236,243,250,0)"),s.fillStyle=k,s.fillRect(U-N,L-N,2*N,2*N)}let l=new Zi(n);l.colorSpace=Ge,l.anisotropy=8;let c=[],h=[],f=[],d=[],u=[],x=(R,U,L,N,k,H,Z)=>{let V=c.length/3;for(let Q of[R,U,L,N])c.push(Q.x,Q.y,Q.z);for(let Q=0;Q<4;Q++)h.push(k[Q].x,k[Q].y,k[Q].z),d.push(...Z);f.push(...H),u.push(V,V+1,V+2,V+2,V+1,V+3)},g=(R,U,L)=>new D(R,U,L);for(let R=0;R<6;R++){let U=R/6*6.283,L=(R+1)/6*6.283,N=.0135;x(g(Math.cos(U)*N,-.08,Math.sin(U)*N),g(Math.cos(L)*N,-.08,Math.sin(L)*N),g(Math.cos(U)*.003,.96,Math.sin(U)*.003),g(Math.cos(L)*.003,.96,Math.sin(L)*.003),[g(Math.cos(U),0,Math.sin(U)),g(Math.cos(L),0,Math.sin(L)),g(Math.cos(U),0,Math.sin(U)),g(Math.cos(L),0,Math.sin(L))],[.49,.02,.51,.02,.49,.5,.51,.5],[.45,.33,.25])}let m=19;for(let R=0;R<m;R++){let U=R/(m-1),L=.11+U*.845+(r()-.5)*.02,N=(.185*Math.pow(1-U,.72)*(U<.12?.72:1)+.02)*(.62+r()*.62),k=Math.round(6.4-U*2+r()*1.4);for(let H=0;H<k;H++){let Z=(H+r()*.5)/k*6.283+R*2.4,V=Math.cos(Z),Q=Math.sin(Z),ut=N*.5,wt=N*(.55-U*.62+r()*.12),Nt=N*(.62+r()*.72),Zt=-Q*ut,X=V*ut,nt=(r()-.5)*.03,Mt=g(V*.004,L,Q*.004),lt=g(V*Nt*.55,L-wt*.35,Q*Nt*.55),Lt=g(V*Nt,L-wt,Q*Nt),ct=g(Zt,nt,X),vt=g(V*.4,.8,Q*.4).normalize(),yt=g(V*.75,.6,Q*.75).normalize(),at=.5+.5*U,Wt=[at*.55,at*.55,at*.55],z=g(0,-ut*.38,0),Je=(Tt,P)=>[Tt.clone().addScaledVector(ct,P).add(z.clone().multiplyScalar(P)),Tt.clone(),Tt.clone().addScaledVector(ct,-P).add(z.clone().multiplyScalar(P))],se=Je(Mt,.8),re=Je(lt,1),Ft=Je(Lt,.9),ye=c.length/3;[[se,0,vt,Wt],[re,.5,yt,[.85*at+.15,.85*at+.15,.85*at+.15]],[Ft,1,yt,[1.15,1.15,1.15]]].forEach(([Tt,P,A,G])=>Tt.forEach((J,et)=>{c.push(J.x,J.y,J.z),h.push(A.x,A.y,A.z),f.push(et/2,P),d.push(...G)}));for(let Tt=0;Tt<2;Tt++)for(let P=0;P<2;P++){let A=ye+Tt*3+P;u.push(A,A+3,A+1,A+1,A+3,A+4)}}}let p=new ue;p.setAttribute("position",new Ut(c,3)),p.setAttribute("normal",new Ut(h,3)),p.setAttribute("uv",new Ut(f,2)),p.setAttribute("color",new Ut(d,3)),p.setIndex(u);let M=256,y=new Ne(M,M*2,{generateMipmaps:!0,minFilter:Gn}),v=new Yi,w=new wn({map:l,vertexColors:!0,alphaTest:.3,side:_e}),T=new ae(p,w);v.add(T);let E=new Ri(-.26,.26,1,-.02,.1,10);E.position.z=5;let I=t.getClearColor(new xt),S=t.getClearAlpha();t.setClearColor(2767412,0),t.setRenderTarget(y),t.clear(),t.render(v,E),t.setRenderTarget(null),t.setClearColor(I,S),this.nearMat=Ue(new Le({map:l,vertexColors:!0,alphaTest:.38,side:_e,roughness:.85}),R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}`).replace("#include <project_vertex>","#include <project_vertex>"),R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}").replace("#include <common>",`#include <common>
uniform float uNear;`)}),this.near=new Ln(p,this.nearMat,this.q.near),this.near.castShadow=!0,this.near.receiveShadow=!0,this.near.frustumCulled=!1,this.near.userData.keep=1,this.near.customDepthMaterial=new zs({depthPacking:ho,map:l,alphaTest:.38,side:_e});let b=new Ci(1,1,1,1);this.pg=b,this.bbMat=Ue(new Le({map:y.texture,alphaTest:.33,roughness:.9,side:_e}),R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;`).replace("#include <beginnormal_vertex>","vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);").replace("#include <begin_vertex>","float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;"),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;uniform float uNear;`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;`)}),this.bbD=new zs({depthPacking:ho,map:y.texture,alphaTest:.33,side:_e}),this.bbD.onBeforeCompile=R=>{Object.assign(R.uniforms,Bt),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;`).replace("#include <begin_vertex>","vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;")},this.nearPos=new D(1e9,0,0)}cell(t,e){let n=t*64+e,s=this.cells.get(n);if(s)return s;let r=128,a=-this.hd+t*r,o=-this.hd+e*r,l=this.q.tstep,c=Math.floor(r/l),h=[],f=-1e9,d=1e9;for(let u=0;u<c;u++)for(let x=0;x<c;x++){let g=t*c+x,m=e*c+u,p=a+(x+.15+Xs(g,m,1)*.7)*l,M=o+(u+.15+Xs(g,m,2)*.7)*l,y=this.samp(this.mf,p,M);if(y<.1||Xs(g,m,3)>y*(.35+.75*Ki(p/34,M/34)))continue;let v=this.N,w=Te((p+this.hd)/this.S*v|0,0,v-1),T=Te((M+this.hd)/this.S*v|0,0,v-1);if(this.clr[T*v+w]||this.mp[T*v+w]>60)continue;let E=this.grad(p,M);if(E[0]*E[0]+E[1]*E[1]>1.3)continue;let I=this.base(p,M),S=Te((Bt.uTreeY.value-I)/220+.35,.35,1);h.push(p,I-.15,M,(6+Xs(g,m,4)**1.5*13)*S),f=Math.max(f,I),d=Math.min(d,I)}if(s={a:new Float32Array(h),n:h.length/4,mesh:null},s.n){let u=new oo;u.index=this.pg.index,u.setAttribute("position",this.pg.attributes.position),u.setAttribute("normal",this.pg.attributes.normal),u.setAttribute("uv",this.pg.attributes.uv),u.setAttribute("ins",new Os(s.a,4)),u.instanceCount=s.n,u.boundingSphere=new gn(new D(a+64,(f+d)/2+8,o+64),100+(f-d)/2);let x=new ae(u,this.bbMat);x.receiveShadow=!1,x.castShadow=!0,x.customDepthMaterial=this.bbD,x.matrixAutoUpdate=!1,this.g.add(x),s.mesh=x}return this.cells.set(n,s),s}updateTrees(t){if(!this.near)return;this.near.parent||this.g.add(this.near);let e=this.q.far,n=128,s=this.S/n,r=(t.x+this.hd)/n,a=(t.z+this.hd)/n,o=Math.ceil(e/n),l=0,c=this.boot?1e9:2,h=[];for(let f=0;f<s;f++)for(let d=0;d<s;d++){let u=Math.hypot(d+.5-r,f+.5-a)*n,x=d*64+f,g=this.cells.get(x);u<e?g?g.mesh&&(g.mesh.visible=!0,g.mesh.geometry.instanceCount=u>700?Math.ceil(g.n*.6):g.n):h.push([u,d,f]):g?.mesh&&(g.mesh.visible=!1)}h.sort((f,d)=>f[0]-d[0]);for(let[,f,d]of h){if(l++>=c)break;this.cell(f,d)}if(this.nearPos.distanceTo(t)>6||l){this.nearPos.copy(t);let f=[],d=Bt.uNear.value+7;for(let y=Math.floor(a-1);y<=a+1;y++)for(let v=Math.floor(r-1);v<=r+1;v++){if(v<0||y<0||v>=s||y>=s)continue;let w=this.cells.get(v*64+y);if(w)for(let T=0;T<w.n;T++){let E=Math.hypot(w.a[T*4]-t.x,w.a[T*4+2]-t.z);E<d&&f.push([E,w.a,T*4])}}f.sort((y,v)=>y[0]-v[0]);let u=new It,x=new Re,g=new D(0,1,0),m=new D,p=new D,M=Math.min(f.length,this.q.near);for(let y=0;y<M;y++){let[,v,w]=f[y],T=v[w+3];x.setFromAxisAngle(g,v[w]*7.3),u.compose(m.set(v[w],v[w+1],v[w+2]),x,p.set(T*1.05,T,T*1.05)),this.near.setMatrixAt(y,u)}this.near.count=M,this.near.instanceMatrix.needsUpdate=!0}}hitTree(t,e,n,s){let r=Math.floor((t+this.hd)/128),a=Math.floor((n+this.hd)/128);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.cells.get(o*64+l);if(!c||o<0||l<0)continue;let h=c.a;for(let f=0;f<h.length;f+=4){let d=h[f]-t,u=h[f+2]-n;if(d*d+u*u<s*s&&e<h[f+1]+h[f+3]*.75)return[d,u]}}return null}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),c=r*o+a*l,h=-r*l+a*o;if(Math.abs(c)<s[2]/2+.3&&Math.abs(h)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildVillage(){let t=[],e=[],n=[],s=[],r=[],a=u=>new xt(u).toArray(),o=[7029798,8213040,4993568,9071178,13616306,12102296].map(a),l=[.93,.95,.98],c=(u,x,g,m)=>{let p=t.length/3,M=new D(...u[1]).sub(new D(...u[0])),y=new D(...u[3]).sub(new D(...u[0])),v=M.cross(y).normalize();for(let w of u)t.push(...w),e.push(v.x,v.y,v.z),n.push(...x);s.push(0,0,g,0,g,m,0,m),r.push(p,p+1,p+2,p,p+2,p+3)};if(this.b.forEach((u,x)=>{let[g,m,p,M,y,v]=u;v||(v=Math.min(p,M)>25?10:6.5);let w=Math.cos(y),T=Math.sin(y),E=(ct,vt,yt)=>[g+ct*w-vt*T,yt,m+ct*T+vt*w],I=1e9,S=-1e9;for(let[ct,vt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let yt=E(ct*p/2,vt*M/2,0),at=this.base(yt[0],yt[2]);I=Math.min(I,at),S=Math.max(S,at)}let b=I-1,R=Math.max(I+v,S+2.6),U=o[Math.floor(Xs(x,3)*6)],L=p/2,N=M/2,k=p>=M,H=Math.min((k?M:p)*.28,6);u.top=R+H;let Z=R-b,V=E(-L,-N,b),Q=E(L,-N,b),ut=E(L,N,b),wt=E(-L,N,b),Nt=ct=>[ct[0],R,ct[2]];c([Q,V,Nt(V),Nt(Q)],U,p,Z),c([ut,Q,Nt(Q),Nt(ut)],U,M,Z),c([wt,ut,Nt(ut),Nt(wt)],U,p,Z),c([V,wt,Nt(wt),Nt(V)],U,M,Z);let Zt=.9,X=R-.25,nt=R+H,Mt=.45,lt=(ct,vt)=>{let yt=(at,Wt,z)=>E(at,Wt,z+ct);if(k){let at=L+Zt,Wt=N+Zt;c([yt(at,-Wt,X),yt(-at,-Wt,X),yt(-at,0,nt),yt(at,0,nt)],vt,0,0),c([yt(-at,Wt,X),yt(at,Wt,X),yt(at,0,nt),yt(-at,0,nt)],vt,0,0)}else{let at=N+Zt,Wt=L+Zt;c([yt(-Wt,-at,X),yt(-Wt,at,X),yt(0,at,nt),yt(0,-at,nt)],vt,0,0),c([yt(Wt,at,X),yt(Wt,-at,X),yt(0,-at,nt),yt(0,at,nt)],vt,0,0)}};lt(0,[.13,.1,.08]),lt(Mt,l);let Lt=(ct,vt,yt,at)=>{c([ct,vt,yt,yt],at,0,0)};if(k)for(let ct of[-1,1]){let vt=E(ct*L,-N,R),yt=E(ct*L,N,R),at=E(ct*L,0,nt);ct>0?Lt(yt,vt,at,U):Lt(vt,yt,at,U)}else for(let ct of[-1,1]){let vt=E(-L,ct*N,R),yt=E(L,ct*N,R),at=E(0,ct*N,nt);ct>0?Lt(vt,yt,at,U):Lt(yt,vt,at,U)}if(k)for(let ct of[-1,1]){let vt=E(-L-Zt,ct*(N+Zt),X),yt=E(L+Zt,ct*(N+Zt),X),at=Wt=>[Wt[0],Wt[1]+Mt,Wt[2]];ct>0?c([vt,yt,at(yt),at(vt)],l,0,0):c([yt,vt,at(vt),at(yt)],l,0,0)}else for(let ct of[-1,1]){let vt=E(ct*(L+Zt),-N-Zt,X),yt=E(ct*(L+Zt),N+Zt,X),at=Wt=>[Wt[0],Wt[1]+Mt,Wt[2]];ct>0?c([yt,vt,at(vt),at(yt)],l,0,0):c([vt,yt,at(yt),at(vt)],l,0,0)}}),!t.length)return;let h=new ue;h.setAttribute("position",new Ut(t,3)),h.setAttribute("normal",new Ut(e,3)),h.setAttribute("color",new Ut(n,3)),h.setAttribute("wuv",new Ut(s,2)),h.setIndex(r);let f=Ue(new Le({vertexColors:!0,roughness:.85,side:_e}),u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=wuv;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}`)}),d=new ae(h,f);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,this.g.add(d)}buildLifts(){this.lf=[],this.tl=[],this.tb=null,this.cab=null;let t=[],e=[];for(let M of this.lifts){let y=M.c||"",v=y=="cable_car",w=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(y);if(/magic|rope|zip|goods/.test(y))continue;let T=[];if(this.each(M.p,8,(L,N)=>T.push([L,N])),T.length<8)continue;let E=v?60:w?8:12,I=v?22:w?6:11,S=[];for(let L=0;L<T.length;L+=E)S.push(L);S[S.length-1]!=T.length-1&&S.push(T.length-1);let b=S.map(L=>this.base(...T[L])+I),R=[];for(let L=0;L<S.length-1;L++){let N=S[L],k=S[L+1],H=0;for(let Z=N;Z<=k;Z++){let V=(Z-N)/(k-N);H=Math.max(H,this.base(...T[Z])+5-(b[L]*(1-V)+b[L+1]*V-V*(1-V)*(k-N)*.35))}b[L]+=H*.5,b[L+1]+=H*.6}for(let L=0;L<S.length-1;L++){let N=S[L],k=S[L+1];for(let H=N;H<k;H++){let Z=(H-N)/(k-N);R.push(new D(T[H][0],b[L]*(1-Z)+b[L+1]*Z-Z*(1-Z)*(k-N)*.35,T[H][1]))}}if(!v){let L=R.length,N=w?3.7:3;for(let k=0;k<6;k++){let H=vn(0,6,k);for(let Z of[k,L-1-k]){let V=R[Z],Q=this.base(V.x,V.z)+N;V.y=Q+(V.y-Q)*H}}b[0]=this.base(...T[0])+N+.3,b[b.length-1]=this.base(...T[T.length-1])+N+.3}S.forEach((L,N)=>{let k=Math.min(L,T.length-2),H=Math.atan2(T[k+1][0]-T[k][0],T[k+1][1]-T[k][1]),Z=this.base(...T[L]);t.push([T[L][0],Z,T[L][1],b[N]-Z,H])});let U=v?4:2.2;for(let L of[-1,1])for(let N=0;N<R.length-1;N++){let k=R[N],H=R[N+1],Z=H.x-k.x,V=H.z-k.z,Q=Math.hypot(Z,V)||1;e.push(k.x+V/Q*U*L,k.y,k.z-Z/Q*U*L,H.x+V/Q*U*L,H.y,H.z-Z/Q*U*L)}w?this.tl.push({path:R,wd:U,len:R.length,n:Math.floor(R.length/2.2)}):this.lf.push({path:R,wd:U,gap:v?1e4:/chair/.test(y)?3:8,cabin:!/chair/.test(y),len:R.length})}if(!t.length)return;let n=Ue(new Le({color:8226188,metalness:.7,roughness:.45})),s=new Ln(new Dn(.28,.45,1,10),n,t.length),r=new Ln(new ze(5.4,.35,.5),n,t.length),a=new It,o=new Re,l=new D(0,1,0);t.forEach((M,y)=>{o.setFromAxisAngle(l,M[4]),a.compose(new D(M[0],M[1]+M[3]/2-1,M[2]),o,new D(1,M[3]+2,1)),s.setMatrixAt(y,a),a.compose(new D(M[0],M[1]+M[3]+.2,M[2]),o,new D(1,1,1)),r.setMatrixAt(y,a)});for(let M of[s,r])M.frustumCulled=!1,M.castShadow=!0,this.g.add(M);this.towers=t;let c=new ue;c.setAttribute("position",new Ut(e,3));let h=new $a(c,Ue(new Sr({color:1711392})));h.frustumCulled=!1,this.g.add(h);let f=M=>{let y=[],v=[],w=[],T=[];for(let[I,S]of M){let b=y.length/3,R=new xt(S);y.push(...I.attributes.position.array),v.push(...I.attributes.normal.array);for(let U=0;U<I.attributes.position.count;U++)w.push(R.r,R.g,R.b);for(let U of I.index.array)T.push(U+b)}let E=new ue;return E.setAttribute("position",new Ut(y,3)),E.setAttribute("normal",new Ut(v,3)),E.setAttribute("color",new Ut(w,3)),E.setIndex(T),E},d=(M,y,v,w,T,E)=>new ze(M,y,v).translate(w,T,E),u=f([[d(.08,1.9,.08,0,-.95,0),3355443],[d(1.75,.75,1.9,0,-3.35,0),12855324],[d(1.7,1,1.85,0,-2.5,0),791576],[d(1.8,.14,1.95,0,-1.95,0),15331058]]),x=f([[d(.09,1.35,.09,0,-.7,0),9080982],[d(.34,.3,.26,0,-.08,0),6120296],[d(2.5,.1,.1,0,-1.38,-.02),9080982],[d(.08,1.35,.08,-1.22,-2,-.05),9080982],[d(.08,1.35,.08,1.22,-2,-.05),9080982],[d(2.4,.1,.52,0,-2.62,.1),1447964],[d(2.4,.62,.09,0,-2.24,-.17),1447964],[d(2.5,.06,.06,0,-2.3,.42),9080982],[d(.06,.06,.62,-1.22,-2.3,.12),9080982],[d(.06,.06,.62,1.22,-2.3,.12),9080982],[d(.05,.62,.05,0,-2.66,.5),9080982],[d(1.5,.05,.05,0,-2.98,.52),9080982]]),g=Ue(new Le({vertexColors:!0,roughness:.3,metalness:.2}));this.tl.length&&(this.tb=new Ln(f([[d(.05,3.6,.05,0,-1.8,0),15250432],[d(.26,.34,.26,0,-.25,0),2105893],[d(1.15,.07,.07,0,-3.6,0),2105893]]),g,this.tl.reduce((M,y)=>M+y.n*2,0)),this.tb.frustumCulled=!1,this.tb.castShadow=!0,this.g.add(this.tb));let m=0,p=0;for(let M of this.lf){let y=Math.min(70,Math.max(1,Math.floor(M.len/M.gap)));M.n=y,M.cabin?m+=y*2:p+=y*2}this.cab=new Ln(u,g,Math.max(1,m)),this.chr=new Ln(x,g,Math.max(1,p));for(let M of[this.cab,this.chr])M.frustumCulled=!1,M.castShadow=!0,this.g.add(M)}liftPos(t,e,n,s){let r=Bt.uTime.value*(s?.42:.5),a=((e/t.n*(t.len-2)+r*n)%(t.len-2)+t.len-2)%(t.len-2),o=a|0,l=t.path[o],c=t.path[o+1],h=c.x-l.x,f=c.z-l.z,d=Math.hypot(h,f)||1,u=new D().lerpVectors(l,c,a-o);return u.x+=f/d*t.wd*n,u.z-=h/d*t.wd*n,{p:u,yaw:Math.atan2(h*n,f*n),left:n>0?t.len-2-a:a}}nearLift(t){let e=null,n=3.4;for(let[s,r]of[[this.lf||[],0],[this.tl||[],1]])for(let a of s){if(!r&&a.cabin)continue;let o=Math.sign(a.path[a.len-1].y-a.path[0].y)||1;for(let l=0;l<a.n;l++){let c=this.liftPos(a,l,o,r),h=c.p.y-(r?3.6:2.55)-t.y;if(c.left<8||h>2.2||h<-2)continue;let f=Math.hypot(c.p.x-t.x,c.p.z-t.z);f<n&&(n=f,e={l:a,i:l,s:o,tb:r})}}return e}updateLifts(){if(!this.cab)return;let t=0,e=0;if(this.tb){let c=0,h=new It,f=new Re,d=new D(0,1,0),u=new D(1,1,1),x=Bt.uTime.value*.42;for(let g of this.tl)for(let m=0;m<g.n;m++)for(let p of[-1,1]){let M=((m/g.n*(g.len-2)+x*p)%(g.len-2)+g.len-2)%(g.len-2),y=M|0,v=g.path[y],w=g.path[y+1],T=w.x-v.x,E=w.z-v.z,I=Math.hypot(T,E)||1,S=new D().lerpVectors(v,w,M-y);S.x+=E/I*g.wd*p,S.z-=T/I*g.wd*p,f.setFromAxisAngle(d,Math.atan2(T*p,E*p)),h.compose(S,f,u),this.tb.setMatrixAt(c++,h)}this.tb.instanceMatrix.needsUpdate=!0}let n=new It,s=new Re,r=new D(0,1,0),a=new D(1,1,1),o=new D,l=Bt.uTime.value*.5;for(let c of this.lf)for(let h=0;h<c.n;h++)for(let f of[-1,1]){let d=((h/c.n*(c.len-2)+l*f)%(c.len-2)+c.len-2)%(c.len-2),u=d|0,x=c.path[u],g=c.path[u+1],m=g.x-x.x,p=g.z-x.z,M=Math.hypot(m,p)||1;o.lerpVectors(x,g,d-u),o.x+=p/M*c.wd*f,o.z-=m/M*c.wd*f,s.setFromAxisAngle(r,Math.atan2(m*f,p*f)),n.compose(o,s,a),c.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};var Vf="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Hf=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,yo=class extends xn{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new Ne(4,4,{count:2,type:rn,depthBuffer:!1}),this.black=new Pi(new Uint8Array([255,255,255,255]),1,1),this.black.needsUpdate=!0;let n=()=>({tD:{value:null},tC:{value:null},P:{value:new It},uR:{value:new ot}});this.a=new we({glslVersion:yr,depthTest:!1,depthWrite:!1,defines:{AO:e.ao,VOL:e.vol},uniforms:{...n(),...Bt,VI:{value:new It},sV:{value:new D},cam:{value:new D},S0:{value:null},S1:{value:null},M0:{value:new It},M1:{value:new It},uDen:{value:.001},uVC:{value:new xt}},vertexShader:Vf,fragmentShader:Hf+`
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
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`}),this.b=new we({glslVersion:yr,depthTest:!1,depthWrite:!1,defines:{SSR:e.ssr},uniforms:{...n(),t0:{value:null},t1:{value:null},hR:{value:new ot},uK:{value:1}},vertexShader:Vf,fragmentShader:Hf+`
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`}),this.q=new Li(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let l of[r,a])l.tD.value=n.depthTexture,l.tC.value=n.texture,l.P.value.copy(s.projectionMatrix);r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.VI.value.copy(s.matrixWorld),r.cam.value.copy(s.position),r.sV.value.copy(Bt.uSun.value).transformDirection(s.matrixWorldInverse);let o=this.lights;r.S0.value=o[0].shadow.map?.texture||this.black,r.S1.value=o[1].shadow.map?.texture||this.black,r.M0.value.copy(o[0].shadow.matrix),r.M1.value.copy(o[1].shadow.matrix),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.textures[0],a.t1.value=this.rt.textures[1],this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var mh={blending:jc,blendSrc:gr,blendDst:xr,blendSrcAlpha:Qc,blendDstAlpha:th},Dt=(i,t,e)=>new D(i,t,e),wv=(i,t=0,e=1)=>i<t?t:i>e?e:i,Qi=.185,Nr=.095,Ys=[["hips",Dt(0,.9,0),Dt(0,1.12,0),Dt(0,0,1)],["chest",Dt(0,1.12,0),Dt(0,1.46,0),Dt(0,0,1)],["head",Dt(0,1.5,0),Dt(0,1.72,0),Dt(0,0,1)]];for(let i of[1,-1])Ys.push(["ua",Dt(Qi*i,1.42,0),Dt((Qi+.2)*i,1.21,0),Dt(0,0,1)],["la",Dt((Qi+.2)*i,1.21,0),Dt((Qi+.385)*i,1.025,.02),Dt(0,0,1)],["ha",Dt((Qi+.385)*i,1.025,.02),Dt((Qi+.47)*i,.94,.03),Dt(0,0,1)],["th",Dt(Nr*i,.9,0),Dt((Nr+.025)*i,.5,.02),Dt(0,0,1)],["sh",Dt((Nr+.025)*i,.5,.02),Dt((Nr+.03)*i,.1,-.01),Dt(0,0,1)]);var Wf=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new It().makeBasis(n,s,e)},Tv=Ys.map(i=>Wf(i[2].clone().sub(i[1]),i[3]).invert()),qf={};async function Xf(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new ue,l=new Int16Array(t,s+a.p,a.nv*3),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;o.setAttribute("position",new ge(c,3)),o.setAttribute("normal",new ge(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new ge(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new ge(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new ge(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new ge(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}qf[i]=r}))}var Mo=[1052948,3816771,9278104,15657696,7031349,12159573,8134436,13647914,15239470,15319610,5008188,2050618,2781071,2047898,5913478,14256808],Or={top:["Hoodie","Knit","Tee and thermal"],pants:["Cargo","Denim","Camo","Cord"],head:["Beanie","Helmet","No hat"],eye:["Shades","Goggles","None"],skis:["Black","Stripes","Flame","Wood"]},bo=[{n:"Blackout",top:0,tc:0,ac:3,pants:1,pc:12,head:0,hc:0,eye:0,skis:0},{n:"Woodland",top:0,tc:0,ac:9,pants:2,pc:10,head:0,hc:10,eye:0,skis:0},{n:"Knitwear",top:1,tc:2,ac:3,pants:0,pc:4,head:0,hc:12,eye:2,skis:1},{n:"Skate dad",top:2,tc:1,ac:3,pants:1,pc:13,head:2,hc:4,eye:0,skis:3},{n:"Contest",top:0,tc:7,ac:0,pants:0,pc:0,head:1,hc:3,eye:1,skis:2},{n:"Lavender",top:0,tc:14,ac:3,pants:3,pc:5,head:0,hc:9,eye:0,skis:1}];function Av(){let e=[],n=[],s=[],r=[];for(let l=0;l<=44;l++){let c=l/44,h=(c-.47)*1.78,f=Math.abs(c-.5)*2,d=.053+.013*f*f;d*=Math.pow(wv(Math.min(c,1-c)/.075),.5)*.96+.04;let u=Math.max(0,(c-.84)/.16),x=Math.max(0,(.16-c)/.16),g=.15*Math.pow(u,1.9)+.145*Math.pow(x,1.9)+.012*(1-f*f);for(let[m,p]of[[-1,1],[1,1],[1,-1],[-1,-1]])e.push(m*d,g+(p>0?.014:0),h),s.push(m*.5+.5,p>0?c:-1)}let a=[];for(let l=0;l<44;l++)for(let c=0;c<4;c++){let h=l*4+c,f=l*4+(c+1)%4,d=h+4,u=f+4;r.push(h,f,d,f,u,d)}let o=new ue;return o.setAttribute("position",new Ut(e,3)),o.setAttribute("uv",new Ut(s,2)),o.setIndex(r),o=o.toNonIndexed(),o.computeVertexNormals(),o}var ph=null;function Ev(){if(ph)return ph;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),ph=new Zi(i)}var Gf=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},Fr=class{constructor(t=0,e=!1){let n=qf[e?"rider_lo":"rider"];this.root=new Ye,this.bones=Ys.map(()=>{let E=new br;return this.root.add(E),E});let s=Ys.map(E=>new It().makeTranslation(-E[1].x,-E[1].y,-E[1].z));this.uj={value:new xt},this.up={value:new xt},this.ua={value:new xt},this.uf={value:0},this.us={value:new ot};let r=Ue(new Le({roughness:.8,envMapIntensity:.95}),E=>{Gf(".6",!0,"uniform vec3 cJ,cP,cA;uniform vec2 uSty;uniform sampler2D tBack;")(E),Object.assign(E.uniforms,{cJ:this.uj,cP:this.up,cA:this.ua,uFlap:this.uf,uSty:this.us,tBack:{value:Ev()}}),E.fragmentShader=E.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   c=mix(c,vec3(.86,.90,.95),smoothstep(.34,.10,p.y)*smoothstep(.55,.72,b1.z)*.6);
   diffuseColor.rgb=c;roughnessFactor=mix(.86,.55,glove);
   normal=normalize(normal+vec3((b1.xy-.5)*.20+(wv.xy-.5)*.22,0.)+bn*.55*(1.-glove)*smoothstep(9.,2.5,length(vViewPosition)));}`)}),a=this.body=new qa(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new Xa(this.bones,s),new It);let o={value:0},l=(E,I=.5,S=0,b=".25")=>Ue(new Le({color:E,roughness:I,metalness:S}),R=>{Gf(b,!1)(R),R.uniforms.uFlap=o}),c=(E,I=.5,S=0)=>Ue(new Le({color:E,roughness:I,metalness:S}));this.accent=l(16777215,.55),this.acc2=c(16777215,.35);let h=(E,I,S,b=0,R=0,U=0)=>{let L=new ae(I,S);return L.position.set(b,R,U),L.castShadow=!0,L.receiveShadow=!0,E.add(L),L},f=this.head=new Ye;this.root.add(f);let d=l(1184534,.55),u=c(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let x=l(16742946,.05,1),g=l(723725,.08,.6);x.envMapIntensity=1.7,g.envMapIntensity=1.4,this.skin=l(12156767,.55,0,".4"),this.hair=l(3810327,.75,0,".5"),this.knit=l(2236962,.95,0,".8");let m=this.hm={};for(let[E,I]of[["face",this.skin],["hair",this.hair],["beanie",this.knit],["helmet",this.helm],["pads",d],["buff",this.buff],["strap",this.accent],["frame",d],["lens",x],["shades",g]])m[E]=h(f,n[E],I);this.skis=[],this.boots=[];let p=document.createElement("canvas");p.width=64,p.height=1024,this.cv=p,this.skTex=new Zi(p),this.skTex.colorSpace=Ge,this.skTex.anisotropy=8;let M=Ue(new Le({map:this.skTex,roughness:.5})),y=Av(),v=this.boot=l(2303531,.34),w=l(12830925,.28,.95),T=c(12107202,.3,.9);for(let E of[1,-1]){let I=new Ye;this.root.add(I),h(I,y,M),h(I,new ze(.062,.016,.34),u,0,.026,-.01),h(I,new Ar(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),h(I,new ze(.046,.03,.06),u,0,.04,.196),h(I,new ze(.05,.026,.05),T,0,.066,.15),h(I,new Ar(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),h(I,new ze(.046,.05,.058),u,0,.046,-.196),h(I,new ze(.03,.018,.085),u,0,.102,-.205).rotation.x=.35;let S=new Ye;this.root.add(S),h(S,n.shell,v),h(S,n.sole,d),h(S,n.buckle,w),this.boots.push(S),this.skis.push(I)}this.poles=[1,-1].map(()=>{let E=new Ye;return this.root.add(E),h(E,new Dn(.008,.005,1.12,8).translate(0,-.5,0),T),h(E,new Dn(.015,.013,.13,10),u,0,.02,0),h(E,new Dn(.043,.03,.012,14),this.acc2,0,-.97,0),E}),this.pose=null,this.setFit(t),this.hv=[Dt(0,0,0),Dt(0,0,0)]}setFit(t){let e=h=>Mo[h];this.uj.value.set(e(t.tc)),this.up.value.set(e(t.pc)),this.ua.value.set(e(t.ac)),this.us.value.set(t.top,t.pants),this.knit.color.set(e(t.hc)),this.helm.color.set(e(t.hc)),this.hair.color.set(t.head==2?e(t.hc):2890256),this.accent.color.set(e(t.ac)),this.acc2.color.set(2764082),this.buff.color.set(e(t.pc)).lerp(new xt(2236962),.4);let n=this.hm;n.beanie.visible=t.head==0,n.helmet.visible=n.pads.visible=t.head==1,n.hair.visible=t.head!=1,n.buff.visible=t.head==1,n.shades.visible=t.eye==0,n.frame.visible=n.lens.visible=n.strap.visible=t.eye==1;let s=t.head==1?1:t.head==0?.945:.86;n.strap.scale.set(s,1,s),n.strap.position.y=0;let r=this.cv.getContext("2d"),a=64,o=1024,l=(h,f,d)=>{r.fillStyle=d,r.fillRect(0,h,a,f)};l(0,o,"#0c0d0f");let c=(h,f,d=44)=>{r.save(),r.translate(47,f),r.rotate(-Math.PI/2),r.font=`900 ${d}px Fam,Arial`,r.fillStyle=h,r.fillText("FALL LINE",0,0),r.restore()};if(t.skis==0)l(0,60,"#e9e7e0"),l(o-60,60,"#e9e7e0"),c("#e9e7e0",930),r.fillStyle="#e9e7e0",r.beginPath(),r.moveTo(6,190),r.lineTo(26,120),r.lineTo(35,145),r.lineTo(42,130),r.lineTo(58,190),r.lineTo(47,190),r.lineTo(40,162),r.lineTo(33,176),r.lineTo(26,152),r.lineTo(16,190),r.fill();else if(t.skis==1){r.fillStyle="#f2f1ec";for(let h of[6,24,42])r.fillRect(h,0,10,o);l(430,190,"#0c0d0f")}else if(t.skis==2){let h=r.createLinearGradient(0,0,0,420);h.addColorStop(0,"#ffd23f"),h.addColorStop(.5,"#ff5a1f"),h.addColorStop(1,"#0c0d0f"),l(0,420,h),r.fillStyle="#0c0d0f";for(let f=0;f<7;f++)r.beginPath(),r.moveTo(f*11-6,430),r.quadraticCurveTo(f*11+3,250,f*11+1+f%2*4,120+f%3*50),r.quadraticCurveTo(f*11+7,270,f*11+9,430),r.fill();c("#ff5a1f",930)}else{l(0,o,"#b98a55"),r.strokeStyle="#7d5630",r.lineWidth=1.4;for(let h=0;h<13;h++)r.beginPath(),r.moveTo(h*5.4,0),r.bezierCurveTo(h*5.4+9,300,h*5.4-9,640,h*5.4+3,o),r.stroke();c("#2a1a0e",930)}this.skTex.needsUpdate=!0}static P(t={}){return{c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e){let n=this.pose||(this.pose=JSON.parse(JSON.stringify(t)));for(let s in t)if(typeof t[s]=="number")n[s]+=(t[s]-n[s])*e;else for(let r=0;r<t[s].length;r++)n[s][r]+=(t[s][r]-n[s][r])*e;this.apply(n)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(Wf(n,s).multiply(Tv[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let c=a.clone().divideScalar(o||1),h=(n*n-s*s+o*o)/(2*o),f=Math.sqrt(Math.max(0,n*n-h*h)),d=r.clone().addScaledVector(c,-r.dot(c)).normalize();return[t.clone().addScaledVector(c,h).addScaledVector(d,f),e,d]}parts(){return this._p||(this._p=[...this.bones,this.head,...this.skis,...this.boots,...this.poles])}points(){this.root.updateMatrixWorld(!0);let t=r=>r.applyMatrix4(this.root.matrixWorld),e=r=>this.bones[r].position.clone(),n=(r,a)=>Dt(0,0,0).copy(e(r)).add(Ys[r][2].clone().sub(Ys[r][1]).multiplyScalar(a||1).applyQuaternion(this.bones[r].quaternion)),s=[];s[0]=e(0),s[1]=e(2),s[2]=n(2,.85);for(let r=0;r<2;r++){let a=3+r*5;s[3+r]=e(a),s[5+r]=e(a+1),s[7+r]=e(a+2),s[9+r]=e(a+3),s[11+r]=e(a+4);let o=this.skis[r].matrix;s[13+r]=Dt(0,.17,-.05).applyMatrix4(o),s[15+r]=Dt(0,.09,.115).applyMatrix4(o),s[17+r*2]=Dt(0,.06,.86).applyMatrix4(o),s[18+r*2]=Dt(0,.05,-.8).applyMatrix4(o)}return s.map(t)}drive(t){let e=t.p,n=e[0],s=g=>e[g].clone().sub(n);this.root.position.copy(n),this.root.quaternion.identity();let r=Dt(0,0,0),a=s(1),o=a.clone().normalize(),l=s(3).sub(s(4)),c=s(9).sub(s(10)),h=l.clone().cross(o).normalize(),f=c.clone().cross(o).normalize();this.bone(0,r,o,f),this.bone(1,a.clone().multiplyScalar(.37),o,h);let d=s(2).sub(a).normalize();this.bone(2,a,d,h);let u=d.clone().cross(h).normalize(),x=u.clone().cross(d);this.head.position.copy(a).addScaledVector(d,.012),this.head.quaternion.setFromRotationMatrix(new It().makeBasis(u,d,x));for(let g=0;g<2;g++){let m=3+g*5,p=s(3+g),M=s(5+g),y=s(7+g),v=s(9+g),w=s(11+g),T=s(13+g),E=s(15+g),I=h.clone().addScaledVector(o,-.4);this.bone(m,p,M.clone().sub(p),I);let S=y.clone().sub(M);this.bone(m+1,M,S,I),this.bone(m+2,y,S,I),this.bone(m+3,v,w.clone().sub(v),f),this.bone(m+4,w,T.clone().sub(w),f);let b=(k,H)=>{let Z=k.clone().normalize(),V=H.clone().addScaledVector(Z,-H.dot(Z)).normalize(),Q=V.clone().cross(Z);return new Re().setFromRotationMatrix(new It().makeBasis(Q,V,Z))},R=b(E.clone().sub(T).addScaledVector(w.clone().sub(T).normalize(),.05),w.clone().sub(T)),U=this.boots[g];U.quaternion.copy(R),U.position.copy(T).sub(Dt(0,.17,-.05).applyQuaternion(R));let L=this.skis[g];if(t.ej[g]){let k=s(17+g*2),H=s(18+g*2);L.quaternion.copy(b(k.clone().sub(H),Dt(0,1,0))),L.position.copy(k).lerp(H,.52).sub(Dt(0,.02,0).applyQuaternion(L.quaternion))}else L.position.copy(U.position),L.quaternion.copy(R);L.updateMatrix();let N=this.poles[g];N.position.copy(y).addScaledVector(S.normalize(),.07),N.quaternion.slerp(new Re().setFromUnitVectors(Dt(0,-1,0),Dt(-h.x*.8,-.35,-h.z*.8).normalize()),.12)}}snap(){this.root.updateMatrixWorld(!0),this.sn=this.parts().map(t=>({p:t.getWorldPosition(Dt(0,0,0)),q:t.getWorldQuaternion(new Re)}))}blend(t){if(!this.sn)return;this.root.updateMatrixWorld(!0);let e=this.root.quaternion.clone().invert(),n=this.root.position;this.parts().forEach((s,r)=>{let a=this.sn[r],o=a.p.clone().sub(n).applyQuaternion(e),l=e.clone().multiply(a.q);s.position.lerpVectors(o,s.position.clone(),t),s.quaternion.copy(l.slerp(s.quaternion,t))}),t>=1&&(this.sn=null)}apply(t){let e=new Sn,n=new Re,s=[t.sl,t.sr];for(let d=0;d<2;d++){let u=s[d],x=this.skis[d];x.position.set(u[0],u[1],u[2]),x.rotation.set(u[3],u[4],u[5],"YXZ"),x.updateMatrix(),this.boots[d].position.copy(x.position),this.boots[d].quaternion.copy(x.quaternion)}let r=Dt(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz),a=new Re().setFromEuler(e.set(t.fw,t.tw,t.lx*-.5,"YXZ")),o=new Re().setFromEuler(e.set(t.fw*.55,t.tw*.35,t.lx*-.2,"YXZ")),l=Dt(0,1,0),c=Dt(0,0,1);this.bone(0,r,l.clone().applyQuaternion(o),c.clone().applyQuaternion(o));let h=r.clone().add(Dt(0,.22,0).applyQuaternion(o));this.bone(1,h,l.clone().applyQuaternion(a),c.clone().applyQuaternion(a));let f=h.clone().add(Dt(0,.38,0).applyQuaternion(a));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head,t.lx*-.2,"YXZ")),this.head.position.copy(f).add(Dt(0,.012,.012).applyQuaternion(a)),this.head.quaternion.copy(n),this.bone(2,f,l.clone().applyQuaternion(n),c.clone().applyQuaternion(n));for(let d=0;d<2;d++){let u=d?-1:1,x=3+d*5,g=h.clone().add(Dt(Qi*u,.3,0).applyQuaternion(a)),[m,p]=this.ik(g,Dt(...d?t.R:t.L),.29,.262,Dt(.75*u,-.6,-.55).applyQuaternion(a)),M=Dt(0,-.4,1).applyQuaternion(a);this.bone(x,g,m.clone().sub(g),M);let y=p.clone().sub(m);this.bone(x+1,m,y,M),this.bone(x+2,p,y,M),this.hv[d].copy(p);let v=r.clone().add(Dt(Nr*u,0,0).applyQuaternion(o)),w=Dt(0,.17,-.05).applyMatrix4(this.skis[d].matrix),T=Dt(.18*u,.15,1).applyQuaternion(o).add(Dt(0,0,.6).applyQuaternion(this.skis[d].quaternion)),[E,I]=this.ik(v,w,.401,.36,T),S=T.clone();this.bone(x+3,v,E.clone().sub(v),S),this.bone(x+4,E,I.clone().sub(E),S);let b=this.poles[d],R=Dt(...d?t.pr:t.pl).normalize();b.position.copy(p).addScaledVector(y.normalize(),.078),b.quaternion.setFromUnitVectors(Dt(0,-1,0),R)}}},Yf=()=>new we({side:tn,depthWrite:!1,uniforms:{...Bt,cZ:{value:new xt},cM:{value:new xt},cC:{value:new xt(1,1,1)},cH:{value:new xt},cS:{value:new xt},uCl:{value:.5},uStar:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 cZ,cH,cM,cC,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(cH,cM,smoothstep(0.,.26,y)),cZ,smoothstep(.16,.85,y));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+(uStar>0.?0.:smoothstep(.99985,.99993,s)*60.*uDisc));if(uStar>0.){vec3 mx=normalize(cross(uSun,vec3(0.,1.,0.))),my=cross(mx,uSun);vec2 q=vec2(dot(v,mx),dot(v,my))/.034;if(s>.9){float dm=length(q),d2=length(q-vec2(.42,.22));c+=vec3(1.5,1.55,1.7)*smoothstep(1.,.93,dm)*smoothstep(.80,.92,d2)*1.6;}}
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.115,.040)+uTime*.0011).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl,1.25-uCl*.55,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*.7+cM*.3,cC,.72)*1.15+cS*pow(s,10.)*.8;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`}),_o=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3),this.d.fill(0);let n=this.g=new ue;n.setAttribute("position",new ge(this.p,3).setUsage(Ir)),n.setAttribute("dat",new ge(this.d,3).setUsage(Ir)),this.m=new wr(n,new we({transparent:!0,depthWrite:!1,...mh,uniforms:{...Bt,uAmb:{value:new xt(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:"attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",fragmentShader:"varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}"})),this.m.frustumCulled=!1,t.add(this.m)}emit(t,e,n,s,r,a,o,l){let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=a,this.d[h]=o,this.d[h+1]=o,this.d[h+2]=l}update(t,e=0){for(let n=0;n<this.n*3;n+=3){if(this.d[n]<=0)continue;this.d[n]-=t;let s=this.d[n+2]>.08,r=Math.exp(-(s?2.4:.7)*t);this.v[n]*=r,this.v[n+2]*=r,this.v[n+1]=this.v[n+1]*r-(this.d[n+2]>1?-1.5:s?1.6:8.5)*t,this.d[n+2]>1&&(this.v[n]+=e*1.4*t),this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t}this.g.attributes.position.needsUpdate=this.g.attributes.dat.needsUpdate=!0}};function Zf(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new ue;e.setAttribute("position",new ge(t,3));let n=new wr(e,new we({transparent:!0,depthWrite:!1,...mh,uniforms:{...Bt,uC:{value:new D},uCol:{value:new xt(1,1,1)},uH:{value:800},uV:{value:new D}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,a*.85*smoothstep(1.,.2,d));}"}));return n.frustumCulled=!1,n}var zr=class{constructor(t,e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+2,a+1,a+1,a+2,a+3)}let s=this.g=new ue;s.setAttribute("position",new ge(this.p,3).setUsage(Ir)),s.setAttribute("q",new ge(this.a,2).setUsage(Ir)),s.setIndex(n),this.m=new ae(s,new we({transparent:!0,depthWrite:!1,...mh,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{...Bt,uD:{value:new xt(.42,.56,.8)}},vertexShader:"attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}add(t,e,n,s,r,a,o,l){let c=this.i,h=c*6;this.p.set([t+s*o,e+r*o,n+a*o,t-s*o,e-r*o,n-a*o],h),this.a.set([0,l,1,l],c*4);let f=(c+1)%this.n;this.p.set(this.p.subarray(h,h+6),f*6),this.a[f*4+1]=this.a[f*4+3]=0,this.a[f*4+2]=1,this.i=f==this.n-1?0:f,this.i==0&&(this.a[1]=this.a[3]=0),this.g.attributes.position.needsUpdate=this.g.attributes.q.needsUpdate=!0}reset(){this.a.fill(0),this.p.fill(0),this.g.attributes.q.needsUpdate=!0}};var We=window.FallNative,So=i=>{let t=Math.abs(i);return t<.16?0:Math.sign(i)*(t-.16)/.84},wo=class{constructor(){this.k={},this.t={},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",(/Arrow|Space|Tab|F1$|F4|Alt/.test(t.code)||t.ctrlKey&&/Key[ADSRFGEC]/.test(t.code))&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(We&&We.pad){let e=We.pad();if(e){let n=e.split(",").map(Number),s=n[6],r=[];for(let a=0;a<17;a++)r.push({pressed:!!(s>>a&1),value:s>>a&1});return r[6]={value:n[4],pressed:n[4]>.2},r[7]={value:n[5],pressed:n[5]>.2},{axes:n.slice(0,4),buttons:r}}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return t}read(){let t=this.k,e=this.pad(),n=this.t,s=(...l)=>l.some(c=>t[c])?1:0,r=s("AltLeft","AltRight"),a={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0,a:0,b:0,x:0,y:0,up:0,down:0,left:0,right:0,r3:0,start:0,resp:0,f1:0,f4:0};if(r?(a.up=s("ArrowUp"),a.down=s("ArrowDown"),a.left=s("ArrowLeft"),a.right=s("ArrowRight")):(a.lx=s("KeyD")-s("KeyA","KeyQ"),a.ly=s("KeyW","KeyZ")-s("KeyS"),a.rx=s("ArrowRight","KeyL")-s("ArrowLeft","KeyJ"),a.ry=s("ArrowUp","KeyI")-s("ArrowDown","KeyK")),a.hold=s("ControlLeft","ControlRight","Space"),a.lb=s("KeyF","Digit1"),a.rb=s("KeyG","Digit3"),a.resp=s("KeyR"),a.start=s("Escape"),a.f1=s("F1"),a.f4=s("F4"),a.r3=s("KeyC"),a.a=s("Digit0","Enter"),a.x=s("Digit2"),a.b=s("Backspace"),a.y=s("KeyT"),a.kup=s("KeyE"),a.kdn=s("KeyV"),e){let l=e.axes,c=g=>e.buttons[g]?.pressed?1:0,h=g=>e.buttons[g]?.value||0,f=So(l[0]||0),d=-So(l[1]||0),u=So(l[2]||0),x=-So(l[3]||0);(Math.abs(f)+Math.abs(d)+Math.abs(u)+Math.abs(x)>.1||e.buttons.some(g=>g.pressed))&&(this.kind="pad"),(f||d)&&(a.lx=f,a.ly=d),(u||x)&&(a.rx=u,a.ry=x),a.lt=Math.max(a.lt,h(6)),a.rt=Math.max(a.rt,h(7)),a.lb|=c(4),a.rb|=c(5),a.a|=c(0),a.b|=c(1),a.x|=c(2),a.y|=c(3),a.resp|=c(3),a.start|=c(9),a.f4|=c(8),a.r3|=c(11),a.up|=c(12),a.down|=c(13),a.left|=c(14),a.right|=c(15)}for(let l of["lx","ly","rx","ry"])n[l]&&(a[l]=n[l]);a.hold|=n.popl|n.popr,a.tl=n.popl|0,a.tr=n.popr|0,a.lb|=n.lb|0,a.rb|=n.rb|0,a.resp|=n.resp|0,a.nx=a.right-a.left||(Math.abs(a.lx)>.6?Math.sign(a.lx):0),a.ny=a.down-a.up||(Math.abs(a.ly)>.6?-Math.sign(a.ly):0);let o={};for(let l of["a","b","x","y","up","down","left","right","r3","start","resp","f1","f4","nx","ny","lt","rt","hold"]){let c=l=="lt"||l=="rt"?+(a[l]>.5):a[l];o[l]=c&&this.prev[l]!==c?c:0,this.prev[l]=c}return a.e=o,a}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t;for(let n of["l","r"]){let s=document.getElementById("tz"+n),r=document.getElementById("ts"+n),a=r.firstElementChild,o=null,l=0,c=0;s.addEventListener("pointerdown",f=>{o==null&&(this.kind="touch",o=f.pointerId,s.setPointerCapture(o),l=f.clientX,c=f.clientY,r.style.left=l+"px",r.style.top=c+"px",r.style.opacity=1)}),s.addEventListener("pointermove",f=>{if(f.pointerId!=o)return;let d=(f.clientX-l)/54,u=(f.clientY-c)/54,x=Math.hypot(d,u);x>1&&(d/=x,u/=x),e[n+"x"]=Math.abs(d)<.12?0:d,e[n+"y"]=Math.abs(u)<.16?0:-u,a.style.transform=`translate(${d*38}px,${u*38}px)`});let h=f=>{f.pointerId==o&&(o=null,e[n+"x"]=e[n+"y"]=0,a.style.transform="",r.style.opacity=.4)};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h)}for(let n of t.querySelectorAll("button[data-k]")){let s=n.dataset.k;n.addEventListener("pointerdown",a=>{a.preventDefault(),this.kind="touch",n.setPointerCapture(a.pointerId),e[s]=1,n.classList.add("on")});let r=()=>{e[s]=0,n.classList.remove("on")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}}},To=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(We&&We.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",We&&We.send?We.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},Ao=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,c,h)=>{let f=e.createBufferSource();f.buffer=n,f.loop=!0,f.start(0,Math.random()*2);let d=e.createBiquadFilter();d.type=l,d.frequency.value=c,d.Q.value=h;let u=e.createGain();return u.gain.value=0,f.connect(d).connect(u).connect(this.m),{f:d.frequency,g:u.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(h,f)=>h.setTargetAtTime(f,a,.06),l=this.on?1:0,c=Math.min(t/32,1);o(this.wind.f,260+c*900),o(this.wind.g,l*(.02+c*c*.42)),o(this.gl.f,300+c*1500),o(this.gl.g,l*(e?c*.32:0)),o(this.edge.f,1700+c*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],c=(f,d,u,x,g,m=0)=>{let p=t.createOscillator(),M=t.createBiquadFilter(),y=t.createGain();p.type=f,p.frequency.value=d,p.detune.value=m,M.type="lowpass",M.frequency.setValueAtTime(g,r),M.frequency.exponentialRampToValueAtTime(Math.max(90,g*.3),r+x),y.gain.setValueAtTime(0,r),y.gain.linearRampToValueAtTime(u,r+.008),y.gain.exponentialRampToValueAtTime(8e-4,r+x),p.connect(M).connect(y).connect(this.mg),p.start(r),p.stop(r+x+.02)},h=(f,d,u,x)=>{let g=t.createBufferSource(),m=t.createBiquadFilter(),p=t.createGain();g.buffer=this.n,m.type=f,m.frequency.value=d,p.gain.setValueAtTime(u,r),p.gain.exponentialRampToValueAtTime(8e-4,r+x),g.connect(m).connect(p).connect(this.mg),g.start(r,Math.random()*2),g.stop(r+x+.02)};if(a%4==0||e>.6&&a==14){let f=t.createOscillator(),d=t.createGain();f.frequency.setValueAtTime(140,r),f.frequency.exponentialRampToValueAtTime(42,r+.11),d.gain.setValueAtTime(.95,r),d.gain.exponentialRampToValueAtTime(.001,r+.26),f.connect(d).connect(this.mg),f.start(r),f.stop(r+.28)}if((a==4||a==12)&&h("bandpass",1900,.42,.17),(a%2==0||e>.45)&&h("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&c("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let f of l)for(let d of[-7,7])c("sawtooth",n(f+24),.034,1.85,700+e*1600,d);if(e>.22){let f=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&c("square",n(f+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}hit(t=1,e=260){if(!this.c||!this.on)return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var $f=(i=0,t=0,e=0)=>new D(i,t,e),Cv=(i,t=0,e=1)=>i<t?t:i>e?e:i;var gh=[.14,.13,.125,.1,.1,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],Jf=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8],Rv=[[0,1,.6],[1,2,.2],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.1],[0,10,.1],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(i=>[i[0],i[1],i[2],i[2],1]),Pv=[[3,9,.44,.6,.6],[4,10,.44,.6,.6],[3,10,.5,.68,.6],[4,9,.5,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.8,.5],[2,3,.19,.3,.6],[2,4,.19,.3,.6],[3,7,.2,.545,.8],[4,8,.2,.545,.8],[9,13,.3,.752,.8],[10,14,.3,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.3,.46,.7],[12,16,.3,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]],Iv=[[17,18,1.7],[19,20,1.7]].map(i=>[i[0],i[1],i[2],i[2],1]),Lv=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.8,1.12,.6],[12,19,.8,1.12,.6]],Eo=class{constructor(t){this.w=t,this.k=1,this.p=gh.map(()=>$f()),this.o=gh.map(()=>$f()),this.on=!1}start(t,e,n,s){let r=t[0];t.forEach((o,l)=>{this.p[l].copy(o);let c=o.clone().sub(r),h=e.clone().add(n.clone().cross(c));this.o[l].copy(o).addScaledVector(h,-1/120)}),this.ej=[s,s],this.on=!0,this.t=0,this.rest=0,this.imp=0,this.vel=e.clone(),this.brace=1;let a=r;this.rails=this.w.rails.filter(o=>o.pts.some(l=>Math.abs(l[0]-a.x)<22&&Math.abs(l[2]-a.z)<30))}con(t){let[e,n,s,r,a]=t,o=this.p[e],l=this.p[n],c=l.x-o.x,h=l.y-o.y,f=l.z-o.z,d=Math.hypot(c,h,f)||1e-5,u=d<s?s:d>r?r:d;if(u==d)return;let x=Jf[e],g=Jf[n],m=(d-u)/d*a/(x+g);o.x+=c*m*x,o.y+=h*m*x,o.z+=f*m*x,l.x-=c*m*g,l.y-=h*m*g,l.z-=f*m*g}step(t,e){this.t+=t;let n=this.w,s=this.p,r=this.o,a=.9992;this.brace=Math.max(0,this.brace-t*.9);let o=s[0],l=s[1],c=s[0].x-r[0].x,h=s[0].y-r[0].y,f=s[0].z-r[0].z;for(let m=0;m<s.length;m++){let p=s[m],M=r[m],y=(p.x-M.x)*a,v=(p.y-M.y)*a,w=(p.z-M.z)*a,T=Math.hypot(y,v,w),E=.42;T>E&&(y*=E/T,v*=E/T,w*=E/T),M.copy(p),p.x+=y,p.y+=v-e*t*t,p.z+=w}if(this.brace>0&&this.t<1.3){let m=Math.hypot(c,f)||1,p=.0011*this.brace*this.k;for(let M of[7,8])s[M].x+=c/m*p,s[M].z+=f/m*p,s[M].y+=p*.4}let d=(m,p,M,y)=>{let v=s[m],w=s[p],T=v.distanceTo(w)||1,E=(T-M)/T*y;for(let I of["x","y","z"]){let S=(w[I]-v[I])*E;v[I]+=S*.5,w[I]-=S*.5}},u=(.004+.02*this.brace)*this.k;d(9,13,.6,u),d(10,14,.6,u),d(3,7,.44,u),d(4,8,.44,u),d(1,11,.78,u*.6),d(1,12,.78,u*.6);for(let m=0;m<9;m++){for(let v of Rv)this.con(v);for(let v of Pv)this.con(v);for(let v of Iv)this.con(v);Lv.forEach((v,w)=>{let T=w<3||w==6?0:1;this.ej[T]||this.con(v)});let p=l.clone().sub(o).normalize(),M=s[9].clone().sub(s[10]),y=M.cross(p).normalize();for(let[v,w,T,E]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let I=s[v].x+s[T].x,S=s[v].y+s[T].y,b=s[v].z+s[T].z,R=(s[w].x-I/2)*y.x+(s[w].y-S/2)*y.y+(s[w].z-b/2)*y.z;if(R*E<0){let U=-R*.5;s[w].addScaledVector(y,U),s[v].addScaledVector(y,-U*.4),s[T].addScaledVector(y,-U*.4)}}m%3==2&&this.collide(t)}let x=Math.hypot(s[0].x-r[0].x,s[0].y-r[0].y,s[0].z-r[0].z)/t;this.vel.set(s[0].x-r[0].x,s[0].y-r[0].y,s[0].z-r[0].z).divideScalar(t);let g=0;for(let m=0;m<17;m++)g+=s[m].distanceTo(r[m]);return this.rest=g/17/t<.45?this.rest+t:0,x}collide(){let t=this.w,e=this.p,n=this.o;for(let s=0;s<e.length;s++){let r=e[s],a=n[s],o=gh[s],l=t.height(r.x,r.z)+o;if(r.y<l){let h=-(t.height(r.x+.25,r.z)-t.height(r.x-.25,r.z))/.5,f=-(t.height(r.x,r.z+.25)-t.height(r.x,r.z-.25))/(2*.25),d=1/Math.hypot(h,1,f),u=(l-r.y)*d,x=h*d,g=d,m=f*d,p=r.x-a.x,M=r.y-a.y,y=r.z-a.z,v=p*x+M*g+y*m;-v>.02&&s<17&&(this.imp=Math.max(this.imp,-v*120)),r.x+=x*u,r.y+=g*u,r.z+=m*u;let w=p-x*v,T=M-g*v,E=y-m*v,I=Math.hypot(w,T,E)||1e-6,S=s>16?.03:s>12&&!this.ej[(s+1)%2]?.05:.3,b=Math.min(1,(Math.max(0,-v)*S*1.5+u*S*.9)/I);a.x+=w*b+x*v*.92,a.y+=T*b+g*v*.92,a.z+=E*b+m*v*.92}if(s<17){let c=t.hitTree(r.x,r.y,r.z,.22+o);if(c){let h=Math.hypot(...c)||1,f=.22+o-h;r.x-=c[0]/h*f,r.z-=c[1]/h*f;let d=((r.x-a.x)*c[0]+(r.z-a.z)*c[1])/h;d>.03&&(this.imp=Math.max(this.imp,d*120),a.x+=c[0]/h*d*.95,a.z+=c[1]/h*d*.95)}for(let h of this.rails)for(let f=1;f<h.pts.length;f++){let d=h.pts[f-1],u=h.pts[f],x=u[0]-d[0],g=u[1]-d[1],m=u[2]-d[2],p=Cv(((r.x-d[0])*x+(r.y-d[1])*g+(r.z-d[2])*m)/(x*x+g*g+m*m)),M=r.x-d[0]-x*p,y=r.y-d[1]-g*p,v=r.z-d[2]-m*p,w=Math.hypot(M,y,v),T=o+.09+(h.w>.3?.2:0);if(w<T&&w>1e-4){let E=(T-w)/w;r.x+=M*E,r.y+=y*E,r.z+=v*E,a.lerp(r,.06)}}if(s<3){let h=t.hitHouse(r.x,r.y,r.z);if(h){for(let f of e)f.x-=h[0]*.002,f.z-=h[1]*.002;a.copy(r)}}}}}};var Fn=(i,t,e,n,s,r,a)=>({k:"jump",x:i,z:t,R:e,h:n,T:s,Ld:r,w:a}),Vt=(i,t,e,n,s={})=>({t:i,x:t,z:e,L:n,...s}),an=(i,t,e,n,s)=>Array.from({length:e},(r,a)=>s(i,t+a*n,a)),Yn={cloudline:{n:"Cloudline Park",d:"Three jump lines, sixteen rails, a superpipe",time:"day",sc:[...an(-112,-385,9,84,(i,t)=>Fn(i,t,7,1.45,6,10,6)),...an(-70,-370,7,112,(i,t)=>Fn(i,t,10,2.5,11,16,8)),...an(-18,-330,4,190,(i,t)=>Fn(i,t,16,4.7,25,30,11)),{k:"pipe",x:112,z0:-330,z1:-60},{k:"dome",x:112,z:30,r:13,h:2.6},{k:"roller",x:112,z:90,w:16,h:1.5,len:16},{k:"roller",x:112,z:120,w:16,h:1.7,len:16},{k:"cone",x:46,z:94,r:7,h:2.2},{k:"cone",x:58,z:-121,r:5.5,h:1.6},...an(-142,-330,6,120,(i,t,e)=>({k:"dome",x:i,z:t,r:15,h:3.2+e%2})),...an(84,-20,3,150,(i,t)=>({k:"cone",x:i,z:t,r:8,h:3.4})),{k:"dome",x:-40,z:420,r:18,h:3.6},{k:"dome",x:30,z:440,r:14,h:2.8}],rails:[Vt("box",34,-400,9),Vt("box",58,-400,12),Vt("rail",34,-350,11),Vt("flatdown",58,-350,13),Vt("kink",34,-298,15),Vt("rainbow",58,-298,11,{A:1.5}),Vt("s",34,-242,14),Vt("up",58,-242,12),Vt("kink",34,-186,18),Vt("box",58,-186,10,{h:.7}),Vt("rail",34,-128,20),Vt("rainbow",58,-128,14,{A:2.1}),Vt("flatdown",34,-64,17),Vt("ledge",58,-64,14),Vt("kink",34,8,22),Vt("s",58,8,18),Vt("rainbow",46,85,18,{A:2.7}),Vt("rail",34,150,24),Vt("kink",58,150,20),Vt("ledge",112,180,16),Vt("rail",100,240,14),Vt("rainbow",124,240,12,{A:1.6}),Vt("box",5,330,16),Vt("kink",46,240,18),Vt("rainbow",46,320,14,{A:1.8})],spots:[["Medium line",-70,-425,46],["Small line",-112,-425,36],["XL line",-18,-420,62],["Rail garden",46,-440,34],["Superpipe",112,-372,42]],lifts:[["t-bar",[[156,430],[156,-440]]],["chair_lift",[[-158,440],[-158,-450]]]],lamps:[[14,-380],[14,-300],[74,-340],[74,-180],[14,-160],[14,-60],[74,-60],[74,60],[14,90],[14,190],[74,200],[74,300],[-92,-330],[-92,-200],[-92,-80],[-92,40],[-92,160],[-92,260],[96,-280],[96,-200],[96,-110]],b:[[-148,-452,14,10,.2,5],[140,452,20,12,-.2,6],[-128,455,13,10,.3,5],[96,470,12,9,.1,5]]},dropside:{n:"Dropside",d:"Steep trees, cliff bands and pillows",time:"teal",sc:[...an(0,-440,8,122,(i,t,e)=>({k:"cliff",x:[-14,30,-34,12,-8,38,-26,8][e],z:t,w:[24,20,22,34,20,20,26,36][e],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][e],run:26})),...an(0,-400,26,34,(i,t,e)=>({k:"dome",x:Math.sin(e*2.4)*62,z:t+Math.cos(e*3.1)*10,r:5+e%3*1.6,h:1.5+e%4*.45})),Fn(-60,-250,9,2.2,8,18,8),Fn(58,60,11,2.8,10,22,9),Fn(-50,260,12,3,12,24,9)],rails:[Vt("log",6,-330,13),Vt("log",-22,-90,16),Vt("log",30,170,15),Vt("log",-6,390,18)],spots:[["Main face",0,-520,28],["Left trees",55,-500,26],["Right ridge",-60,-420,30],["Big cliff",8,360,38]],lifts:[["chair_lift",[[118,470],[118,-520]]]],lamps:[]},nightshift:{n:"Nightshift",d:"Street spots: stair sets, ledges, handrails",time:"night",sc:[...an(0,-360,8,96,(i,t,e)=>({k:"stairs",x:0,z:t,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][e],run:30,len:[6,7,8,7,9.5,8,11,12.5][e]}))],stairRails:1,rails:[...an(0,-318,7,96,(i,t,e)=>[Vt("ledge",-5,t,11),Vt("ledge",6,t+3,9,{h:.75}),Vt("kink",-1,t+14,13)][e%3]),...an(0,-300,6,110,(i,t,e)=>Vt(["flatdown","rainbow","rail"][e%3],[14.5,-14.5][e%2],t,12,{A:1.7}))],spots:[["Top of the street",0,-418,30],["Middle stairs",0,-130,32],["The big set",0,170,38]],lifts:[],lamps:an(0,-400,17,50,(i,t,e)=>[e%2?11.5:-11.5,t]),b:[...an(0,-390,16,54,(i,t,e)=>[30+e%3*3,t,18,26+e%2*8,0,9+e*7%4*3]),...an(0,-370,16,54,(i,t,e)=>[-31-e%4*2,t,18,28,0,8+e*5%4*3])]},cove:{n:"The Cove",d:"Mellow laps to the lake, big rainbow rails",time:"sunset",sc:[...an(-60,-340,6,58,(i,t)=>({k:"roller",x:i,z:t,w:18,h:1.3,len:18})),Fn(0,-300,8,1.8,8,12,8),Fn(0,-200,9,2.1,9,14,8),Fn(0,-95,10,2.5,11,16,9),Fn(0,30,12,3.1,14,20,10),Fn(0,165,14,3.8,18,24,11),{k:"dome",x:90,z:-150,r:16,h:3.4},{k:"dome",x:80,z:40,r:18,h:3.9},{k:"dome",x:95,z:210,r:20,h:4.6},{k:"cone",x:48,z:-80,r:8,h:2.5},{k:"cone",x:46,z:182,r:10,h:3.1},...an(-118,-300,5,115,(i,t)=>({k:"dome",x:i,z:t,r:17,h:3.8}))],rails:[Vt("rainbow",50,-330,12,{A:1.4}),Vt("rainbow",50,-265,15,{A:2}),Vt("box",50,-205,14),Vt("rainbow",48,-90,20,{A:3}),Vt("s",48,-20,20),Vt("rail",48,110,18),Vt("rainbow",46,170,24,{A:3.6}),Vt("kink",-62,60,18),Vt("flatdown",-62,120,15),Vt("box",-62,185,18),Vt("rail",-62,250,22),Vt("ledge",0,270,18)],spots:[["Lake line",0,-345,38],["Rainbow line",50,-375,32],["Rollers",-60,-385,30]],lifts:[["t-bar",[[130,360],[130,-370]]]],b:[[-112,455,13,9,.2,5],[-82,470,11,8,-.1,5],[96,440,15,10,-.3,6],[128,400,11,8,.4,5]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};var zt=i=>document.getElementById(i),Xt=(i,t=0,e=1)=>i<t?t:i>e?e:i,ve=(i,t,e)=>i+(t-i)*e,Yt=(i=0,t=0,e=0)=>new D(i,t,e),zn=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),ee=(i,t)=>1-Math.exp(-i*t),Me={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},ss={day:{n:"Midday",el:36,az:-38,sun:[1,.96,.88],si:4.2,z:[.018,.13,.47],m:[.09,.36,.74],h:[.5,.75,.92],c:[1.05,1.05,1.08],s:[1,.88,.66],env:.82,fog:1/17e3,fs:[.95,.92,.85],cl:.5,snow:0,ex:1.04,vol:5e-5,night:0,wind:.35},teal:{n:"Morning",el:25,az:-58,sun:[1,.78,.52],si:5.6,z:[.012,.2,.36],m:[.12,.52,.6],h:[1,.74,.46],c:[1.25,.72,.58],s:[1,.62,.32],env:.8,fog:1/14e3,fs:[1.15,.75,.45],cl:.56,snow:0,ex:1.08,vol:26e-5,night:0,wind:.3},sunset:{n:"Sunset",el:11,az:14,sun:[1,.52,.32],si:6.2,z:[.035,.045,.3],m:[.3,.13,.58],h:[1.12,.34,.42],c:[1.35,.58,.6],s:[1,.46,.2],env:.84,fog:1/13e3,fs:[1.15,.42,.34],cl:.6,snow:0,ex:1,vol:9e-5,night:0,wind:.3},violet:{n:"Dusk",el:24,az:-105,sun:[1,.62,.46],si:5.8,z:[.05,.07,.34],m:[.36,.28,.55],h:[1,.56,.62],c:[.85,.7,1.05],s:[.9,.45,.4],env:.8,fog:1/16e3,fs:[.95,.42,.6],cl:.54,snow:0,ex:1.1,vol:2e-4,night:0,wind:.3},haze:{n:"Pink haze",el:14,az:6,sun:[1,.6,.5],si:3.4,z:[.82,.42,.48],m:[.95,.46,.52],h:[1.02,.52,.55],c:[1.05,.6,.62],s:[1,.5,.4],env:.85,fog:1/520,fs:[1.3,.72,.62],cl:.2,snow:0,ex:.98,vol:6e-4,night:0,wind:.6},night:{n:"Night",el:40,az:30,sun:[.5,.66,1],si:.85,z:[.004,.007,.03],m:[.007,.012,.045],h:[.016,.026,.075],c:[.05,.06,.11],s:[.08,.11,.2],env:.8,fog:1/9e3,fs:[.03,.05,.1],cl:.36,snow:0,ex:1.7,vol:3e-4,night:1,wind:.25},storm:{n:"Snowfall",el:40,az:20,sun:[.86,.92,1],si:1.05,z:[.42,.48,.55],m:[.5,.56,.63],h:[.62,.68,.75],c:[.7,.75,.8],s:[.4,.4,.4],env:1.25,fog:1/520,fs:[.7,.75,.8],cl:.98,snow:1,ex:.92,vol:.0011,night:0,wind:1.6}},bh={low:{pr:.8,ms:0,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{pr:1,ms:2,sh:1536,near:200,nr:58,far:1e3,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6,vol:7,ssr:0},npc:3,soft:0},high:{pr:1.35,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,vol:14,ssr:20,hq:1},npc:5,soft:16},ultra:{pr:2,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:20,vol:26,ssr:34,hq:1},npc:6,soft:20}},No=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),K={place:Me.get("park","cloudline"),spot:0,sky:null,q:Me.get("q",No?"medium":"high"),look:{...bo[0],...Me.get("look",{})},snd:Me.get("snd",!0),cam:Me.get("cam",0),mus:Me.get("mus",!0),ov:Me.get("ov",!0),state:"boot"};Yn[K.place]||(K.place="cloudline");var Kn=new URLSearchParams(location.search);Kn.get("q")&&(K.q=Kn.get("q"));Kn.get("sky")&&(K.sky=Kn.get("sky"));Kn.get("place")&&(K.place=Kn.get("place"));var $e={...bh[K.q]||bh.medium},ti=new Ga({canvas:zt("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});ti.shadowMap.enabled=!0;ti.shadowMap.type=Kc;ti.toneMapping=qn;ti.outputColorSpace=Ii;var Ve=new Yi;Ve.fog=new Wa(16777215,1e-5);var Ht=new Xe(62,1,.12,6e4),un=new Pr(16777215,4);un.castShadow=!0;un.shadow.mapSize.set($e.sh,$e.sh);var Gr=34;Object.assign(un.shadow.camera,{left:-Gr,right:Gr,top:Gr,bottom:-Gr,near:1,far:420});un.shadow.bias=-4e-4;un.shadow.normalBias=.05;un.shadow.radius=2.2;Ve.add(un,un.target);var yn=new Pr(16777215,0);yn.castShadow=!0;yn.shadow.mapSize.set($e.sh2,$e.sh2);var Co=190;Object.assign(yn.shadow.camera,{left:-Co,right:Co,top:Co,bottom:-Co,near:1,far:1100});yn.shadow.bias=-9e-4;yn.shadow.normalBias=.35;yn.shadow.autoUpdate=!1;yn.shadow.needsUpdate=!0;Ve.add(yn,yn.target);var Sh=Yt(1e9,0,0);Of($e.soft);kf();var wh=Yf(),Bo=new ae(new no(100,48,32),wh);Bo.frustumCulled=!1;Bo.renderOrder=5;Ve.add(Bo);var Xr=Zf(No?2200:5e3);Ve.add(Xr);var tt=new vo(Ve,$e);tt.initTrees(ti);var xi=new _o(Ve,$e.spray),Js=new zr(Ve),Ks=new zr(Ve),Ae=null,hn=new wo,Pe=new Ao;Pe.on=K.snd;Pe.mus=K.mus;var Dv=new Ne(4,4,{type:rn,samples:$e.ms}),Bn=new go(ti,Dv);Bn.renderToScreen=!0;var Uv=new xo(Ve,Ht);Bn.addPass(Uv);var Di=null;if($e.L){for(let i of[Bn.renderTarget1,Bn.renderTarget2])i.depthTexture=new Fs(4,4,pi);Di=new yo(Ht,$e.L),Di.lights=[un,yn],Bn.addPass(Di)}var sd=new qs(new ot(256,256),.22,.55,1.15);sd.enabled=!!$e.bloom;Bn.addPass(sd);var is=new Ws({uniforms:{tDiffuse:{value:null},uEx:{value:1},uSp:{value:0},uSunP:{value:new D},uSunC:{value:new xt},uT:{value:0},uA:{value:1},uN:{value:0},uFl:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
if(uSunP.z>0.&&uSunP.x>0.&&uSunP.x<1.&&uSunP.y>0.&&uSunP.y<1.){float vis=smoothstep(2.5,8.,dot(texture2D(tDiffuse,uSunP.xy).rgb,vec3(.33)));vec2 q=(u-uSunP.xy)*vec2(uA,1.);float rr=length(q),an=atan(q.y,q.x);float st=pow(abs(cos(an*3.+.4)),60.)*exp(-rr*9.)+pow(abs(cos(an*7.+1.)),90.)*exp(-rr*16.)*.7;c+=uSunC*vis*(st*2.2+exp(-rr*26.)*1.6);}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.30);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`});Bn.addPass(is);var es=1;function ko(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,$e.pr)*es;ti.setPixelRatio(e),ti.setSize(i,t,!1),Bn.setPixelRatio(e),Bn.setSize(i,t),Ht.aspect=i/t,Ht.updateProjectionMatrix(),xi.m.material.uniforms.uH.value=Xr.material.uniforms.uH.value=t*e,is.uniforms.uA.value=i/t}addEventListener("resize",ko);ko();var Nv=$e.L?$e.L.hq?5:3:2,Ui=new ro(16773336,0,60,.62,.65,1.4),Eh=Array.from({length:Nv},()=>new ao(16763274,0,46,1.5));Ui.visible=!1;Ve.add(Ui,Ui.target);for(let i of Eh)i.visible=!1,Ve.add(i);function Fv(i){Ui.visible=!!i;for(let t of Eh)t.visible=!!i;Ui.intensity=i?60:0,tt.lampH&&(tt.lampH.material.emissiveIntensity=i?9:0)}var xh=null,zv=new Ns(ti);function Vo(i){K.sky=i,Me.set("sky",i);let t=ss[i]||ss.day,e=t.el*Math.PI/180,n=t.az*Math.PI/180+Math.PI;Bt.uSun.value.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize(),un.color.setRGB(...t.sun),un.intensity=t.si,Bt.uSunCol.value.setRGB(...t.sun).multiplyScalar(t.si/4),Bt.uFogSun.value.setRGB(...t.fs),Bt.uNight.value=t.night,Bt.uWind.value=t.wind,Bt.uCloud.value=i=="day"?.5:i=="storm"||i=="haze"?0:.35,Fv(t.night),Ve.fog.color.setRGB(...t.h),Ve.fog.density=t.fog;let s=wh.uniforms;s.cZ.value.setRGB(...t.z),s.cM.value.setRGB(...t.m),s.cC.value.setRGB(...t.c),s.cH.value.setRGB(...t.h),s.cS.value.setRGB(...t.s),s.uCl.value=t.cl,s.uStar.value=t.night,s.uDisc.value=0,is.uniforms.uEx.value=t.ex,is.uniforms.uSunC.value.setRGB(...t.s).multiplyScalar(i=="storm"?0:i=="sunset"?.22:Di?.5:1),Di&&(Di.a.uniforms.uDen.value=t.vol,Di.a.uniforms.uVC.value.setRGB(...t.sun).multiplyScalar(t.si),Di.b.uniforms.uK.value=i=="storm"?.2:1),Sh.x=1e9,xi.m.material.uniforms.uAmb.value.setRGB(...t.h).multiplyScalar(.7).addScalar(t.night?.02:.12),Xr.visible=!!t.snow,Xr.material.uniforms.uCol.value.setRGB(...t.h).multiplyScalar(1.35);let r=new Yi,a=new ae(Bo.geometry,wh);r.add(a);let o=new xt(...t.h).lerp(new xt(...t.sun),.25).multiplyScalar(t.night?.7:.62),l=new ae(new Bs(90,32).rotateX(-Math.PI/2),new wn({color:o}));l.position.y=-6,r.add(l),xh?.dispose(),xh=zv.fromScene(r,.02,.1,200),Ve.environment=xh.texture,Ve.environmentIntensity=t.env,s.uDisc.value=i=="storm"?0:1;for(let[c]of[[Js],[Ks]])c.m.material.uniforms.uD.value.setRGB(t.h[0]*.42+t.m[0]*.25,t.h[1]*.46+t.m[1]*.3,t.h[2]*.5+t.m[2]*.4);tt.H&&tt.bakeSun(Bt.uSun.value)}var Yr={grav:["Gravity",11.2,6,18,.1],air:["Air drag",.5,0,2,.05],slow:["Time scale",1,.2,1,.05],tough:["Knockout force",1,.4,2.5,.05],brace:["Strength",1,0,2,.05],drag:["Base friction",1,.2,2,.05],grip:["Edge hold",1,.4,2,.05],turn:["Turn speed",1,.5,1.8,.05],stab:["Takeoff stabilizer",1,0,1,1],mag:["Magnet strength",1,.3,2,.05],jib:["Turn speed on rails",1,.3,2,.05],pop:["Pop strength",1,.3,2,.05],spin:["Spin speed",1,.4,2,.05],flip:["Flip speed",1,.4,2,.05],land:["Assist",.45,0,1,.05]},Kf=[["General",["grav","air","slow"]],["Ragdoll",["brace","tough"]],["Ski",["drag","grip"]],["Steering",["turn"]],["Stabilizer",["stab"]],["Jib",["mag","jib"]],["Jump",["pop","spin","flip"]],["Landing assistant",["land"]]],jf={Default:{},Floaty:{grav:8,pop:1.2,spin:1.1,air:.2},Realistic:{land:.15,tough:.8,mag:.75,air:.7},Street:{grav:12.6,pop:1.15,mag:1.3,jib:1.25,drag:.8},Beginner:{land:.9,tough:1.9,mag:1.6,grav:9.6}},ne=Object.fromEntries(Object.entries(Yr).map(([i,t])=>[i,t[1]]));Object.assign(ne,Me.get("tw4",{}));var Zn=Me.get("pn","Default"),_={pos:Yt(),vel:Yt(),yaw:0,rot:new Re,st:"ground",lean:0,slip:0,crouch:0,prev:Yt(),n:Yt(0,1,0),rail:null,wind:0,press:0,sh:0,tk:[0,0],pr:0,wx:0,wy:0},it={air:0,spin:0,flip:0,grab:null,grabs:[],butter:0,time:0,maxv:0,tr:""},ie={x:0,z:0,yaw:0,sp:36,sw:!1,n:""},Ze=hn.read(),$s=Yt(0,1,0),js=(i=_.rot)=>Yt(0,0,1).applyQuaternion(i);function Wr(i,t,e,n){let s=Math.hypot(e,n),r=.45,a=e/s,o=n/s;s<.5&&(a=Math.sin(_.yaw),o=Math.cos(_.yaw));let l=tt.height(i,t),c=(l-tt.height(i-a*r,t-o*r))/r,h=(tt.height(i+o*.4,t-a*.4)-tt.height(i-o*.4,t+a*.4))/.8;return{h:l,n:Yt(-a*c-o*h,1,-o*c+a*h).normalize()}}function ns(i,t){let e=Yt(Math.sin(t),0,Math.cos(t));e.addScaledVector(i,-e.dot(i)).normalize();let n=i.clone().cross(e);return new Re().setFromRotationMatrix(new It().makeBasis(n,i,e))}function Zr(){tt.boot=1,tt.warm(_.pos),tt.boot=0}function On(){let i=ie.sp/3.6;_.pos.set(ie.x,tt.height(ie.x,ie.z),ie.z),_.prev.copy(_.pos),Qn.copy(_.pos),_.yaw=ie.yaw+(ie.sw?Math.PI:0),_.vel.set(Math.sin(ie.yaw)*i,0,Math.cos(ie.yaw)*i),en.on=!1,Ae&&(Ae.sn=null),_.gu=0,_.st="ground",_.rail=null,_.n=Wr(ie.x,ie.z,_.vel.x,_.vel.z).n,_.rot.copy(ns(_.n,_.yaw)),_.lean=_.wind=_.sh=_.slip=_.press=_.pr=_.wx=_.wy=0,_.arm=_.held=0,it.butter=it.butT=0,it.line=[],Js.reset(),Ks.reset(),qt.yaw=ie.yaw,qt.init=1,Jn("")}var Th=0;function jn(i,t=""){zt("n1").textContent=i,zt("n2").textContent=t,zt("note").className="on",Th=1.8}var Zs=0;function Jn(i,t){let e=zt("trick");if(!i){!t&&Zs<=0&&(e.className="");return}e.textContent=i,e.className="live",t&&(Zs=2.2,Ih.send({t:"trick",n:i,p:""}))}function Ho(i,t){try{if(We&&We.rumble)We.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function Ch(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();xi.emit(_.pos.x+Math.cos(n)*s*.5,_.pos.y+.05,_.pos.z+Math.sin(n)*s*.5,_.vel.x*.55+Math.cos(n)*s*3.4*t,_.vel.y*.3+(1+Math.random()*2.6)*t,_.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}var en=new Eo(tt);function Fo(i="fall",t=0){if(_.st=="crash"||!Ae)return;let e=_.vel,n=e.length(),s=_.rot,r=Yt(_.wx||0,_.wy||0,0).applyQuaternion(s),a=Yt(e.x,0,e.z);a.lengthSq()>.01&&a.normalize();let o=$s.clone().cross(a);i=="edge"||i=="rail"?r.addScaledVector(o,Math.min(7,n*.38)).addScaledVector(a,(Math.random()-.5)*5):i=="solid"?r.addScaledVector(o,-Math.min(4,n*.2)).add(Yt(0,(Math.random()-.5)*7,0)):r.addScaledVector(o,Math.min(3,n*.12)),r.clampLength(0,11),_.st="crash",_.ct=0,_.rail=null,en.k=ne.brace;let l=t+n*.45;en.start(Ae.points(),e,r,l>9/Math.max(.5,ne.tough)&&Math.random()<.8),_.pos.copy(en.p[0]),_.prev.copy(_.pos),Jn("Bail",1),Pe.hit(1,320),Ch(30+Math.min(60,n*4|0),1.1),Ho(300,1),qt.shake=.4,it.grab=null;for(let c of[Js,Ks])c.add(_.pos.x,_.pos.y,_.pos.z,0,0,0,.05,0)}function rd(){let i=en.p[0],t=tt.grad(i.x,i.z,8),e=Math.atan2(-t[0],-t[1]);Ae.snap(),en.on=!1,_.gu=.001,_.pos.set(i.x,tt.height(i.x,i.z),i.z),_.prev.copy(_.pos),Qn.copy(_.pos),_.yaw=e,_.vel.set(Math.sin(e)*.4,0,Math.cos(e)*.4),_.st="ground",_.n=Wr(i.x,i.z,_.vel.x,_.vel.z).n,_.rot.copy(ns(_.n,e)),_.wind=_.sh=_.lean=_.wy=_.wx=_.press=0,_.arm=2,qt.yaw=e,Js.reset(),Ks.reset()}var Ov={safety:"Safety",mute:"Mute",japan:"Japan",nose:"Nose",tail:"Tail",blunt:"Blunt",method:"Method",truck:"Double Nose"};function Bv(i){let t=i.lb,e=i.rb;if(!t&&!e)return null;if(t&&e)return{g:"truck",s:1};let n=t?1:-1,s=Math.hypot(i.lx,i.ly)>Math.hypot(i.rx,i.ry)?[i.lx,i.ly]:[i.rx,i.ry];if(Math.hypot(...s)<.35)return{g:"safety",s:n};let a=s[0]*n*-1,o=s[1];return Math.abs(o)>Math.abs(a)*1.6?{g:o>0?"nose":"tail",s:n}:Math.abs(a)>Math.abs(o)*1.6?{g:a>0?"method":"mute",s:n}:{g:o>0?"blunt":"japan",s:n}}function Rh(){let i=Math.round(Math.abs(it.spin)/Math.PI)*180,t=Math.round(Math.abs(it.flip)/(2*Math.PI)),e=["","","Double ","Triple ","Quad "][t]||"",n=[];t&&i>=180?n.push(`${e}${it.flip>0?"Rodeo":"Cork"} ${i}`):t?n.push(`${e}${it.flip>0?"Frontflip":"Backflip"}`):i&&n.push(`${it.spin>0?"Left":"Right"} ${i}`),it.shT>.35&&!i&&n.push("Shifty");let s=[...new Set(it.grabs)].map(r=>Ov[r]);return s.length&&n.push(s.join(" to ")),n.length||n.push("Straight Air"),(it.sw?"Switch ":"")+n.join(" ")}function Br(i=0){let t=_.vel,e=Ze,n=Xt(_.wind,-1.4,1.4),s=Math.sign(n),r=Xt(s*e.lx),a=e.ry*.95+(Math.abs(n)>.35?0:e.ly*.45);_.st="air",_.popped=i?1:0,it.air=0,it.spin=it.flip=0,it.grab=null,it.grabs=[],it.shT=0,it.sw=js().dot(t)<0&&Math.hypot(t.x,t.z)>2,_.wy=-n*(2.5+3.1*r)*ne.spin,_.wx=Math.abs(a)>.3?a*4.4*ne.flip:0,ne.stab||(_.wx-=Xt(_.pr*.55,-1.6,1.6)),Math.abs(n)>.4&&s*e.lx>.2&&e.ly<-.3&&(_.wx-=5.2*Math.min(1,(s*e.lx-e.ly)*.75)*ne.flip);for(let o of tt.pipes||[]){let l=_.pos.x-o.x;_.pos.z>o.z0-10&&_.pos.z<o.z1+10&&Math.abs(l)>7.5&&Math.abs(l)<12.5&&t.y>1.5&&(t.x=-Math.sign(l)*(.35+t.y*.03),_.pipe=1)}}function kv(i){let t=i.n,e=$s.clone().applyQuaternion(_.rot),n=e.dot(t),s=js(),r=Math.hypot(_.vel.x,_.vel.z),a=Math.atan2(s.x,s.z),o=Math.atan2(_.vel.x,_.vel.z),l=Math.abs(zn(a-o));l>Math.PI/2&&(l=Math.PI-l);let c=-_.vel.dot(t),h=ne.tough;if(_.pos.y=i.h,it.air>.3){let d=Rh();if(n<.8-.36*Math.min(h,1.6)||r>4&&l>.72*Math.min(h,1.6)+.1&&!_.pipe&&it.air>.4||c>13.5*h+3||it.grab&&it.air>.6&&n<.8)return _.yaw=a,Fo(l>.7&&n>.6?"edge":"fall",c*.6);Jn(d+(_.lineOff?" "+_.lineOff:""),1),it.tr=d}_.st="ground",_.pipe=0,_.vel.addScaledVector(t,c);let f=n<.74||l>.5;_.vel.multiplyScalar(f&&it.air>.3?.78:1-Math.min(.1,c*.006)),_.yaw=a,_.n=t,_.land=Xt(c/9,.12,1),_.wob=f?.5:0,it.air>.22&&(Pe.hit(Xt(c/12,.12,.9),220),Ch(Math.round(Xt(c*5,6,80)),Xt(c/8,.4,1.3)),Ho(90+c*8,Xt(c/14,.1,1)),qt.shake=Math.max(qt.shake,Xt(c/28,0,.4))),_.wind*=.3,_.sh=0,it.grab=null}var gi={t:9,p:Yt()},Qf=0;function Vv(){let i=_.pos.clone(),t=_.vel.clone();for(let e=0;e<3.2;e+=.08)if(i.addScaledVector(t,.08),t.y-=ne.grav*.08,i.y<tt.height(i.x,i.z))return{t:e,p:i};return{t:9,p:i}}function td(){if(_.vel.y>3.2)return!1;let i=_.pos;for(let t of tt.rails){let e=t.pts[0],n=t.pts[t.pts.length-1];if(!(i.x<Math.min(e[0],n[0])-2.5||i.x>Math.max(e[0],n[0])+2.5||i.z<Math.min(e[2],n[2])-1||i.z>Math.max(e[2],n[2])+1))for(let s=1;s<t.pts.length;s++){let r=t.pts[s-1],a=t.pts[s],o=t.cum[s]-t.cum[s-1],l=(a[0]-r[0])/o,c=(a[1]-r[1])/o,h=(a[2]-r[2])/o,f=(i.x-r[0])*l+(i.y-r[1])*c+(i.z-r[2])*h;if(f<-.25||f>o+.05)continue;let d=i.x-r[0]-l*f,u=i.y-r[1]-c*f,x=i.z-r[2]-h*f,g=Math.hypot(d,x),m=(.34+t.w*.7)*(.55+.45*ne.mag);if(g>m||u<-.42||u>.2||_.vel.y>.9&&u>.02)continue;let p=_.vel.x*l+_.vel.y*c+_.vel.z*h;if(Math.abs(p)<1.2)continue;let M=t.cum[s-1]+f;if(p>0&&M>t.len-.7||p<0&&M<.7)continue;it.on=it.air>.35&&Math.abs(it.spin)>1.2?Math.round(Math.abs(it.spin)/(Math.PI/2))*90:0,it.onS=Math.sign(it.spin),_.st="rail",_.rail={r:t,s:Xt(M,.02,t.len-.02),v:p},it.railT=0,it.sws=0;let y=js();_.yaw=Math.atan2(y.x,y.z);let v=Math.atan2(l*Math.sign(p),h*Math.sign(p)),w=zn(_.yaw-v);return _.rk=Math.round(w/(Math.PI/2)),_.bal=g/m*.45+Math.abs(w-_.rk*Math.PI/2)*.55,_.rs=0,Pe.hit(.5,900),Ho(60,.4),!0}}return!1}function Ah(){let i=(_.rk%4+4)%4;return(it.on?it.on+" On, ":"")+(i%2?"Rail Slide":i==2?"Switch 50-50":"50-50")+(it.sws?`, ${it.sws>1?it.sws+" ":""}Switch-up`:"")}function Hv(i,t){let e=0,n=Math.max(i.lt,i.rt);return n<.08?_.arm=0:_.arm==0&&(_.arm=1,_.at=0,_.ap=0),_.arm==1&&(_.at+=t,_.ap=Math.max(_.ap,n),(_.at>.05||n<_.ap-.04)&&(_.arm=2,e=_.ap)),i.hold?_.held=Math.min(1,(_.held||0)+t*2.4):_.held&&(e=Math.max(e,.3+.7*_.held),_.held=0),e}function ad(i){let t=Ze,e=_.pos,n=_.vel,s=ne.grav;if(_.prev.copy(e),_.tk[0]=ve(_.tk[0],Math.max(t.lt,t.tl||0,t.hold&&!t.tr?1:0),ee(14,i)),_.tk[1]=ve(_.tk[1],Math.max(t.rt,t.tr||0,t.hold&&!t.tl?1:0),ee(14,i)),_.st=="crash"){if(_.ct+=i,en.imp=0,en.step(i,s),e.copy(en.p[0]),n.copy(en.vel),en.imp>1.6&&(_.hc=(_.hc||0)-i)<=0){_.hc=.09;let l=Xt(en.imp/9);Pe.hit(.12+l*.7,180+120*Math.random()),Ch(3+l*26|0,.35+l*.7),l>.4&&(Ho(80,l),qt.shake=Math.max(qt.shake,l*.3))}else _.hc>0&&(_.hc-=i);let o=tt.hd-30;if(Math.abs(e.x)>o||Math.abs(e.z)>o||_.ct>14)return On();if(tt.lake&&e.y<tt.lake[3]-.1&&Math.hypot(e.x-tt.lake[0],e.z-tt.lake[1])<tt.lake[2]*1.4)return jn("Splash"),On();(en.rest>1.5||_.ct>.7&&(t.e.hold||t.e.lt||t.e.rt||t.e.a))&&rd();return}let r=Hv(t,i);if(_.st=="lift"){let o=_.lift,l=tt.liftPos(o.l,o.i,o.s,o.tb);_.yaw+=zn(l.yaw-_.yaw)*ee(6,i);let c=o.tb?tt.height(l.p.x,l.p.z):l.p.y-3.18;_.lt=Math.min(1,_.lt+i*1.6),e.lerp(Yt(l.p.x+(o.tb?0:Math.sin(l.yaw)*.16),c+(o.tb?0:.08),l.p.z+(o.tb?0:Math.cos(l.yaw)*.16)),ee(4+_.lt*26,i)),n.set(Math.sin(l.yaw)*4,0,Math.cos(l.yaw)*4);let h=o.tb?Wr(e.x,e.z,n.x,n.z).n:$s;_.rot.slerp(ns(h,_.yaw),ee(8,i)),_.n=h,(_.lt>=1&&(r||t.e.x)||l.left<3)&&(_.lift=null,o.tb||e.y<tt.height(e.x,e.z)+1.2?(_.st="ground",e.y=tt.height(e.x,e.z)):(Br(),n.y=.5),jn("Off the lift"));return}if(_.st=="rail"){let o=_.rail,l=o.r;it.railT+=i;let c=tt.railAt(l,o.s),h=Math.sign(o.v);o.v+=(-c.d.y*s-h*.3)*i,o.s+=o.v*i,c=tt.railAt(l,Xt(o.s,0,l.len)),e.lerp(c.p,ee(30,i)),n.copy(c.d).multiplyScalar(o.v);let f=Math.atan2(n.x,n.z),d=5.6*ne.jib;_.rs=ve(_.rs||0,-t.lx*d-t.rx*1.4,ee(9,i)),_.yaw+=_.rs*i;let u=zn(_.yaw-f),x=Math.round(u/(Math.PI/2));x!=_.rk&&(Math.abs(x-_.rk)>=1&&(x-_.rk)%4&&it.sws++,_.rk=x);let g=Math.abs(u-x*Math.PI/2);Math.abs(t.lx)<.3&&(_.yaw-=(u-x*Math.PI/2)*ee(9*ne.mag,i)),_.bal=Xt(_.bal+(g*1.5+(Math.abs(t.lx)>.85?.9:0)+Math.abs(t.ly)*.35-(.75+.5*ne.mag)*(Math.abs(t.lx)<.45?1:.3))*i*1.5,0,2);let m=$s.clone().addScaledVector(c.d,-c.d.y).normalize();if(_.rot.slerp(ns(m,_.yaw),ee(20,i)),_.wind=ve(_.wind,t.rx*1.25,ee(5,i)),_.crouch=ve(_.crouch,.45,ee(8,i)),_.bal>1){let p=c.d.z*(t.lx>0?-1:1);n.x+=p*1.6,Jn(Ah()+", slipped off",1),e.y+=.04,Br(),_.rcd=.6,_.rail=null,Math.abs(o.v)>11&&g>.5&&Fo("rail");return}if(r||(o.v>0?o.s>=l.len:o.s<=0)||Math.abs(o.v)<.4){let p=Ah();it.pend=p,e.y+=.05;let M=it.onS,y=it.on;Br(r),r&&(n.y+=(1+2.7*r)*ne.pop),_.wy+=_.rs*.55,_.rail=null,_.rcd=.4,Jn(p,1),_.pz=y?M:0}return}if(_.rcd=Math.max(0,(_.rcd||0)-i),_.st=="air"){if(r&&it.air<.17&&!_.popped){let m=(1.3+3.7*r)*ne.pop;n.y+=m,_.popped=1,Pe.hit(.12+.2*r,500)}it.air+=i,n.y-=s*i,n.multiplyScalar(1-.0038*ne.air*n.length()*i),(Qf-=i)<0?(gi=Vv(),Qf=.08):gi.t-=i;let o=Bv(t),l=(_.tk[0]+_.tk[1])/2;o&&it.air>.12?((!it.grab||it.grab.g!=o.g||it.grab.s!=o.s)&&(it.grab=o,it.gH=0),it.gH+=i,it.gH>.2&&it.grabs[it.grabs.length-1]!=o.g&&it.grabs.push(o.g)):it.grab=null;let c=t.lx*t.rx<-.12,h=it.grab?.35:1;_.sh=ve(_.sh,c?Xt(t.lx-t.rx,-1.6,1.6)*.75:0,ee(7,i)),c?(it.shT+=i,_.wy*=Math.exp(-1.8*i)):_.wy-=(t.rx*8.2+t.lx*3.4)*h*ne.spin*i,_.wx+=(t.ry*8.6+(Math.abs(t.lx)>.3?0:t.ly*2.6))*h*ne.flip*i,_.wy*=Math.exp(-.16*i),_.wx*=Math.exp(-(Math.abs(t.ry)<.2&&Math.abs(_.wx)<1.4?2.2:.1)*i),_.wy=Xt(_.wy,-11,11),_.wx=Xt(_.wx,-9,9),_.wind=ve(_.wind,t.rx,ee(5,i));let f=1+.6*l+(it.grab?.06:0),d=new Re,u=Math.hypot(_.wx,_.wy)*f;u>1e-4&&_.rot.multiply(d.setFromAxisAngle(Yt(_.wx*f/u,_.wy*f/u,0),u*i)).normalize(),it.spin+=_.wy*f*i,it.flip+=_.wx*f*i;let x=Math.abs(t.rx)<.2&&Math.abs(t.ry)<.2&&Math.abs(t.lx)<.3;if(ne.land>0&&x&&gi.t<.75&&it.air>.15){let m=tt.grad(gi.p.x,gi.p.z,1.2),p=Yt(-m[0],1,-m[1]).normalize(),M=Math.atan2(n.x,n.z),y=js(),v=$s.clone().applyQuaternion(_.rot),w=Math.atan2(y.x,y.z),T=ns(p,M+(Math.abs(zn(w-M))>Math.PI/2?Math.PI:0));if(_.rot.angleTo(T)<1.05&&v.y>.2){let I=ne.land*(gi.t<.35?13:6),S=Math.exp(-I*.9*i);_.wy*=S,_.wx*=S,_.rot.slerp(T,ee(I,i));let b=js();it.spin+=zn(Math.atan2(b.x,b.z)-w)}}if(e.addScaledVector(n,i),_.crouch=ve(_.crouch,it.grab?1.08:.45+.6*l,ee(8,i)),!_.rcd&&td())return;let g=tt.height(e.x,e.z);if(e.y<=g){kv(Wr(e.x,e.z,n.x,n.z));return}}else{let o=Wr(e.x,e.z,n.x,n.z),l=o.n,c=Math.asin(Xt(_.n.dot(n.clone().normalize()),-1,1));_.n.lerp(l,ee(34,i)).normalize();let h=e.y<=o.h+.02,f=n.length(),d=Yt(Math.sin(_.yaw),0,Math.cos(_.yaw));d.addScaledVector(l,-d.dot(l)).normalize();let u=l.clone().cross(d),x=tt.piste(e.x,e.z);_.wind=ve(_.wind,t.rx*1.3,ee(5.5,i));let g=Math.abs(t.lx)>.55&&t.ly<-.55,m=!g&&Math.abs(t.ly)>.4&&Math.abs(t.lx)<.75?t.ly:0;if(_.press=ve(_.press,m,ee(10,i)),_.stop=ve(_.stop||0,g?1:0,ee(10,i)),n.y-=s*i,h){let y=n.dot(l);if(y<0){let I=n.length();_.pr=ve(_.pr,-y/i/Math.max(f,3)*.12,ee(20,i)),n.addScaledVector(l,-y);let S=n.length();S>1&&-y<4&&n.multiplyScalar(Math.min(1,1+(I-S)/S*.85))}let v=n.dot(d),w=n.dot(u);_.lean=ve(_.lean,t.lx,ee(9,i));let T=Math.abs(_.press)>.35;if(T){if(_.wy=ve(_.wy||0,-(t.rx*5.2+t.lx*2.2),ee(6,i)),_.yaw+=_.wy*i,it.butter=(it.butter||0)+_.wy*i,it.butT=(it.butT||0)+i,w*=Math.exp(-.9*i),it.butT>.3){let I=Math.round(Math.abs(it.butter)/Math.PI)*180;Jn((_.press>0?"Nose":"Tail")+" Butter"+(I?" "+I:""))}}else{if(it.butT>.3){let k=Math.round(Math.abs(it.butter)/Math.PI)*180;Jn("Butter"+(k?" "+k:""),1)}it.butT=it.butter=0,_.wy=0,_.yaw-=_.lean*ne.turn*(.62+14/(f+8.5))*i*(1+_.stop*.9);let I=Math.atan2(n.x,n.z),S=zn(_.yaw-I),b=Math.abs(S)>Math.PI/2?zn(S+Math.PI):S;Math.abs(t.lx)<.1&&f>2&&(_.yaw-=b*ee(3.2,i));let R=ne.grip*ve(3.6,6.4,x)*(1-.6*_.stop),U=Math.exp(-R*i),L=w*U,N=Math.sqrt(v*v+(w*w-L*L)*.74)-Math.abs(v);v+=(v<0?-1:1)*N,_.slip=ve(_.slip,Math.abs(w)+Math.abs(_.lean)*f*.07,ee(12,i)),w=L}n.copy(d).multiplyScalar(v).addScaledVector(u,w),f=n.length();let E=(.003*f*f+.28+(1-x)*(.14+f*.011))*ne.drag+_.stop*8.5+Math.abs(_.press)*.5;if(f>0&&n.multiplyScalar(Math.max(0,1-E*i/Math.max(f,.3))),f<4&&_.stop<.2&&!T){let I=(1-f/4)*3+Math.max(0,d.y*(v<-.5?-1:1))*11;n.addScaledVector(d,I*(v<-.5?-1:1)*i),_.skate=1-f/4}else _.skate=0;if(f<1.2&&_.stop<.2){let I=tt.grad(e.x,e.z,4);_.yaw+=zn(Math.atan2(-I[0],-I[1])-_.yaw)*ee(t.lx?0:1.2,i)}}_.land=Math.max(0,(_.land||0)-i*2.6),_.wob=Math.max(0,(_.wob||0)-i);let p=_.arm==1||_.held;_.crouch=ve(_.crouch,Math.max(p?.55+.4*(_.held||.6):0,.2+_.land*.8,Math.abs(_.lean)*.4,Math.abs(_.wind)*.36),ee(13,i)),_.rot.slerp(ns(_.n,_.yaw),ee(30,i)),e.addScaledVector(n,i);let M=tt.height(e.x,e.z);if(r&&e.y<M+.35){let y=(1.3+3.7*r)*ne.pop;n.addScaledVector(_.n,y*.72),n.y+=y*.32,e.y=Math.max(e.y,M)+.05,Br(r),_.crouch=0,Pe.hit(.12+.2*r,500);return}e.y<M?e.y=M:e.y>M+.12&&Br(),_.st=="air"&&!_.rcd&&td()}if(_.st!="crash"&&_.st!="rail"){let o=n.length(),l=tt.hitTree(e.x,e.y,e.z,.5)||tt.hitHouse(e.x,e.y,e.z);if(l){let c=Math.hypot(...l)||1;o>5.5?(n.x=n.x*.1-l[0]/c*3,n.z=n.z*.1-l[1]/c*3,n.multiplyScalar(1),Fo("solid",o*.6)):(e.x-=l[0]/c*.3,e.z-=l[1]/c*.3,n.multiplyScalar(.5))}}tt.lake&&e.y<tt.lake[3]+.05&&Math.hypot(e.x-tt.lake[0],e.z-tt.lake[1])<tt.lake[2]*1.4&&(jn("Splash"),Pe.hit(.8,150),On());let a=tt.hd-40;(Math.abs(e.x)>a||Math.abs(e.z)>a)&&On()}var Gv=!1,Wv=Fr.P,qv=i=>{let t=n=>n&&[-n[0],n[1],n[2]],e=n=>n&&[-n[0],n[1],n[2],n[3],-n[4],-n[5]];return{...i,L:t(i.R),R:t(i.L),pl:t(i.pr),pr:t(i.pl),sl:e(i.sr),sr:e(i.sl),lx:-(i.lx||0),tw:-(i.tw||0),head:-(i.head||0),hx:-(i.hx||0)}},Xv={safety:{fw:1,lx:-.35,L:[.27,.07,.05],R:[-.72,1.16,-.18],sl:[.17,.03,0,-.1,0,.22],sr:[-.17,.03,0,-.1,0,.22]},mute:{fw:1,tw:-.3,L:[-.05,.1,.42],R:[-.7,1.2,-.2],sl:[.14,.1,.1,-.3,-.42,.2],sr:[-.1,.03,0,-.1,.34,0]},japan:{fw:.7,tw:.5,L:[.24,.1,-.3],R:[-.7,1.2,.1],sl:[.16,.05,0,.32,-.3,.4],sr:[-.16,.05,.05,.25,-.3,.3]},nose:{fw:1.25,hz:-.1,L:[.15,.36,.62],R:[-.74,1.1,-.1],sl:[.15,.05,.1,-.52,0,0],sr:[-.17,.05,.1,-.42,0,0]},tail:{fw:.35,tw:.75,hz:.12,L:[.18,.32,-.6],R:[-.72,1.2,.2],sl:[.17,.05,-.05,.52,0,0],sr:[-.17,.05,-.05,.38,0,0]},blunt:{fw:.4,tw:.7,hz:.1,L:[-.02,.3,-.58],R:[-.72,1.2,.2],sl:[.1,.02,0,.42,.3,0],sr:[-.1,.06,0,.45,-.38,0]},method:{fw:.25,lx:-.5,tw:.35,hz:.05,L:[.36,.12,-.1],R:[-.66,1.45,.1],sl:[.26,.1,-.18,.4,.15,.5],sr:[-.08,.1,-.18,.4,.15,.5]},truck:{fw:1.3,hz:-.12,L:[.16,.38,.6],R:[-.16,.38,.6],sl:[.16,.05,.08,-.5,0,0],sr:[-.16,.05,.08,-.5,0,0]}};function vh(i,t){let e=_.vel.length();if(_.st=="crash"&&en.on){Ae.uf.value=Xt(e/20,.05,1),Ae.drive(en),Gv=!0;return}let n={},s=_.lean*Xt(e/11,.25,1),r=_.wind||0;if(K.state=="menu"){let c=Yt(1,0,0).applyQuaternion(_.rot),h=x=>tt.height(_.pos.x+c.x*x,_.pos.z+c.z*x)-_.pos.y-c.y*x,f=h(.15),d=h(-.15),u=Math.atan2(f-d,.3);n={c:.12,fw:.12,L:[.36,.92,.22],R:[-.36,.92,.22],pl:[.12,-1,-.05],pr:[-.12,-1,-.05],head:Math.sin(t*.5)*.25,hx:Math.sin(t*.8)*.012,sl:[.15,f+.004,0,0,0,u],sr:[-.15,d+.004,0,0,0,u]}}else if(_.st=="ground"){let c=_.crouch,h=_.press;n={c,fw:.36+c*.5,lx:-s*.75,hx:-s*.05,tw:s*.38-r*.85,head:-s*.45-r*.35},n.L=[.46,1-c*.34,.32+r*.22],n.R=[-.46,1-c*.34,.32-r*.22];let f=.155+c*.03+Math.abs(s)*.03,d=Math.tan(Xt(s*.62,-.62,.62))*f*.92;n.sl=[f,-d,-s*.07,0,0,-s*.18],n.sr=[-f,d,s*.07,0,0,-s*.18],n.c+=.1*Math.abs(s);let u=tt.height(_.pos.x,_.pos.z),x=u-(_.by??u);if(_.by=u,_.bs=ve(_.bs||0,Xt(x/Math.max(i,.008)/Math.max(e,4)+.25,-.5,.7),ee(16,i)),_.bv2=(_.bv2||0)+((_.bs*.32-(_.bo||0))*160-(_.bv2||0)*15)*i,_.bo=Xt((_.bo||0)+_.bv2*i,-.16,.22),n.c+=_.bo+Math.sin(t*2.1)*.012+Math.sin(t*19)*.05*(_.wob||0),n.lx+=Math.sin(t*13)*.35*(_.wob||0),Math.abs(h)>.15&&(n.sl=[f+.04,.13*Math.abs(h),0,.3*h,.08*h,0],n.sr=[-f-.04,.13*Math.abs(h),0,.3*h,-.08*h,0],n.hz=h*.28,n.fw=.4+h*.25,n.c=.4,n.L=[.68,1.08,.05],n.R=[-.68,1.08,.05]),_.stop>.2){let g=_.lean>0?-1:1,m=_.stop;n.sl=[f,0,.05,0,g*1.05*m,-g*.4*m],n.sr=[-f,0,-.05,0,g*1.05*m,-g*.4*m],n.c=.5,n.tw=-g*.1}if((_.skate||0)>.15){let g=Math.sin(t*6.4),m=Math.min(1,_.skate*2);n.sl[4]=.3*m,n.sr[4]=-.3*m,n.sl[0]+=Math.max(0,g)*.16*m,n.sr[0]-=Math.max(0,-g)*.16*m,n.sl[1]+=Math.max(0,-g)*.09*m,n.sr[1]+=Math.max(0,g)*.09*m,n.L[2]+=g*.24*m,n.R[2]-=g*.24*m}(_.held||_.arm==1)&&(n.L[1]-=.2,n.R[1]-=.2,n.L[2]-=.4,n.R[2]-=.4)}else if(_.st=="air"){let c=_.wy||0,h=_.wx||0,f=_.tk;n={c:_.crouch,fw:.42+Math.min(.5,Math.abs(h)*.08)+Ze.ry*.35,tw:Xt(-r*.7+c*.05,-.9,.9)-_.sh*.55,head:Xt(c*.1,-.7,.7)-_.sh*.3,lx:Ze.rx*-.1};let d=Math.sin(t*7)*.05,u=Math.min(1,Math.abs(c)/6);n.L=[.66-.32*u,1.1+d-.2*u,.12+(c>0?-.4:.3)*u],n.R=[-.66+.32*u,1.1-d-.2*u,.12+(c>0?.3:-.4)*u];let x=_.sh*.95+Ze.lx*-.12,g=Ze.ly*.3;if(n.sl=[.17,.3*f[0]*(1-f[1]),0,-.06+g,x,0],n.sr=[-.17,.3*f[1]*(1-f[0]),0,-.06+g,x,0],n.pl=[.35,-.35,-.9],n.pr=[-.35,-.35,-.9],gi.t<.3&&(n.c=.26),it.grab){let m=Xv[it.grab.g];m={pl:[.3,-.2,-1],pr:[-.3,-.2,-1],...m},it.grab.s<0&&(m=qv(m)),n={...n,...m,c:1.12}}}else if(_.st=="lift"){let c=Math.sin(t*1.3)*.05;n=_.lift.tb?{c:.16,fw:.1,L:[.34,.95,.16],R:[-.34,.95,.16]}:{c:.92,hz:-.12,hy:.06,fw:.02,head:Math.sin(t*.4)*.5,L:[.34,.72,.3],R:[-.34,.72,.3],sl:[.16,.02,.22,.1+c,0,0],sr:[-.16,.02,.22,.1-c,0,0],pl:[.1,-.6,.6],pr:[-.1,-.6,.6]}}else if(_.st=="rail"){let c=Math.sin(t*5)*.06+(_.bal||0)*Math.sin(t*9)*.28;n={c:.42,fw:.38,lx:c,L:[.72,1.12+c*.6,.05],R:[-.72,1.12-c*.6,.05],sl:[.25,0,0,0,0,0],sr:[-.25,0,0,0,0,0],tw:.2-r*.7,head:_.rk%2?(_.rk>0?-1:1)*.9:0}}Ae.uf.value=Xt(e/24,.06,1.2),Ae.set(Wv(n),ee(_.st=="crash"?9:14,i));let a=_.rot,o=Qn,l=.92;if(Ae.root.quaternion.copy(a),_.st=="ground"&&Ae.root.quaternion.multiply(new Re().setFromAxisAngle(Yt(0,0,1),s*.62*(_.stop>.2?.4:1))),_.st=="air"){let c=1-Math.exp(-it.air*5);Ae.root.position.copy(o).add(Yt(0,l*c,0)).sub(Yt(0,l*c,0).applyQuaternion(a)),gi.t<.25&&Ae.root.position.lerp(o,1-gi.t/.25)}else Ae.root.position.copy(o);if(_.gu>0){_.gu=Math.min(1,_.gu+i/.75);let c=_.gu;Ae.blend(c*c*(3-2*c)),c>=1&&(_.gu=0)}}var kr=0;function Yv(i){let t=_.vel.length();if(_.st=="ground"&&_.pos.y<tt.height(_.pos.x,_.pos.z)+.06){let n=js(),s=Yt(1,0,0).applyQuaternion(_.rot),r=tt.piste(_.pos.x,_.pos.z);if(kr+=t*i,kr>.28){kr=0;let c=.055+Math.min(.1,_.slip*.012)+(1-r)*.05,h=.65+.35*(1-r)+_.slip*.03;for(let[f,d]of[[Js,.18],[Ks,-.18]]){let u=_.pos.x+s.x*d,x=_.pos.z+s.z*d;f.add(u,Math.max(tt.height(u,x),_.pos.y-.05)+.022,x,s.x,s.y,s.z,c,h)}}let o=(_.slip*.3+(_.stop||0)*t*.5+Math.abs(_.press)*t*.1+(1-r)*t*.15)*Math.min(1,t/7)*i*44;o=Math.floor(o)+(Math.random()<o%1?1:0);let l=_.lean>.05?1:_.lean<-.05?-1:0;for(let c=0;c<Math.min(o,14);c++){let h=Math.random()-.55,f=l||(Math.random()<.5?1:-1),d=.2*(Math.random()<.5?1:-1),u=Math.random();xi.emit(_.pos.x+n.x*h*1.3+s.x*d,_.pos.y+.03,_.pos.z+n.z*h*1.3+s.z*d,_.vel.x*(.35+u*.4)+s.x*f*t*.24*u,_.vel.y*.4+.5+u*Math.min(t*.17,3.2),_.vel.z*(.35+u*.4)+s.z*f*t*.24*u,.35+Math.random()*.75,Math.random()<.5?.02+Math.random()*.03:.16+Math.random()*.26)}}else if(kr<9){for(let n of[Js,Ks])n.add(_.pos.x,_.pos.y,_.pos.z,0,0,0,.05,0);kr=10}if(_.st=="rail"&&!/box|log/.test(_.rail.r.type)&&Math.random()<i*50){let n=_.pos;xi.emit(n.x,n.y+.02,n.z,_.vel.x*.45+Math.random()*4-2,1+Math.random()*2.6,_.vel.z*.45+Math.random()*4-2,.2+Math.random()*.35,.006)}{let n=tt.N,s=Xt((_.pos.x/tt.S+.5)*n|0,0,n-1),r=Xt((_.pos.z/tt.S+.5)*n|0,0,n-1),a=xi.m.material.uniforms.uLit;a.value=ve(a.value,tt.M[(r*n+s)*4+3]/255,ee(6,i))}let e=ss[K.sky].wind;if(Math.random()<i*e*24){let n=Math.random()*6.28,s=4+Math.random()*24,r=_.pos.x+_.vel.x+Math.cos(n)*s,a=_.pos.z+_.vel.z+Math.sin(n)*s;xi.emit(r,tt.base(r,a)+.15,a,3+e*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}xi.update(i,e)}function Zv(){if(!ss[K.sky]?.night)return;let i=K.state=="drone"?Yt(0,0,-1).applyQuaternion(Ht.quaternion):Yt(Math.sin(qt.yaw),0,Math.cos(qt.yaw)),t=K.state=="drone"?Ht.position:Qn;Ui.position.copy(t).add(Yt(0,1.5,0)).addScaledVector(i,.3),Ui.target.position.copy(t).addScaledVector(i,12).add(Yt(0,-1.2,0)),Ui.target.updateMatrixWorld();let e=(tt.lampP||[]).map(n=>[n.distanceToSquared(t.clone().addScaledVector(i,10)),n]).sort((n,s)=>n[0]-s[0]);Eh.forEach((n,s)=>{let r=e[s];n.intensity=r&&r[0]<16e3?150:0,r&&n.position.copy(r[1])})}var qt={yaw:0,pos:Yt(),look:Yt(),init:1,shake:0,fov:62},Qn=Yt(),$v=["Follow","Low and close","Wide","Rider view"];function Jv(i,t){let e=_.vel,n=Math.hypot(e.x,e.z),s=e.length();n>(_.st=="crash"?3:1.5)&&!_.pipe&&(qt.yaw+=zn(Math.atan2(e.x,e.z)-qt.yaw)*ee(_.st=="air"?1.4:_.st=="crash"?.8:4,i));let r=K.cam,a=qt.yaw,o=_.st=="air"?Math.min(1,it.air*1.2):0,[l,c,h]=[[4.5,2.05,.8],[2.9,.65,.85],[8,3.6,1],[0,0,0]][r],f=Ht.aspect<1?1.35:1,d=Yt(Math.sin(a),0,Math.cos(a)),u=Qn.clone();if(r==3){Ae.root.updateMatrixWorld();let g=Ae.head.getWorldPosition(Yt()),m=Ae.root.quaternion;g.add(Yt(0,.17,.14).applyQuaternion(m)),Ht.position.copy(g),Ht.up.copy($s).applyQuaternion(m),Ht.lookAt(g.clone().add(Yt(0,-.22,1).applyQuaternion(m))),Ae.head.visible=!1}else{let g=u.clone().addScaledVector(d,-(l+o*.8+s*.025)*f);g.y=u.y+(c+o*.2)*f-Xt(e.y/Math.max(n,3),-.75,.3)*l*.55;let m=tt.height(g.x,g.z)+.45;g.y<m&&(g.y=m),Ae.head.visible=!0,Ht.up.set(0,1,0);let p=u.clone().add(Yt(0,h,0)).addScaledVector(d,1+s*.03);qt.init&&(qt.pos.copy(g),qt.look.copy(p),qt.init=0),qt.pos.x=ve(qt.pos.x,g.x,ee(13,i)),qt.pos.z=ve(qt.pos.z,g.z,ee(13,i)),qt.pos.y=ve(qt.pos.y,g.y,ee(_.st=="air"?5:10,i)),qt.look.lerp(p,ee(18,i));let M=tt.height(qt.pos.x,qt.pos.z)+.35;qt.pos.y<M&&(qt.pos.y=M),Ht.position.copy(qt.pos),Ht.lookAt(qt.look),Ht.rotateZ(-_.lean*(_.st=="ground"?.04*Xt(s/20):0))}qt.shake*=Math.exp(-5*i);let x=qt.shake*.12+Xt((s-22)/40)*.012;Ht.position.x+=Math.sin(t*47)*x,Ht.position.y+=Math.sin(t*59)*x,qt.fov=ve(qt.fov,(r==3?84:62)+Xt(s/32)*20,ee(3,i)),Ht.fov=qt.fov*(Ht.aspect<1?1.12:1),Ht.updateProjectionMatrix()}var ts={y:0,c:0};function Kv(i,t){let e=K.page=="cust"?1:0;ts.c=ve(ts.c,e,ee(5,t)),ts.y+=-(Ze.rx||0)*2.2*t;let n=innerWidth>innerHeight,s=_.pos,r=Bt.uSun.value,a=_.yaw+Xt(zn(Math.atan2(r.x,r.z)-_.yaw),-.95,.95)+ts.y+(e?0:Math.sin(i*.09)*.22),o=ve(n?3.7:4.6,n?3:3.8,ts.c),l=ve(.62,1.02,ts.c);Ht.position.set(s.x+Math.sin(a)*o,s.y+l,s.z+Math.cos(a)*o);let c=tt.height(Ht.position.x,Ht.position.z)+.35;Ht.position.y<c&&(Ht.position.y=c),Ht.up.set(0,1,0),Ht.lookAt(s.x,s.y+ve(1.22,1,ts.c),s.z),Ht.fov=n?46:58,Ht.updateProjectionMatrix(),n?Ht.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):Ht.setViewOffset(innerWidth,innerHeight,0,innerHeight*.22,innerWidth,innerHeight),Ae.head.visible=!0}var Qt={p:Yt(),yaw:0,pit:-.35,obj:0},Ph=[["Rail",{t:"rail",L:12}],["Box",{t:"box",L:10}],["Kinked rail",{t:"kink",L:15}],["Rainbow rail",{t:"rainbow",L:14,A:1.9}],["Ledge",{t:"ledge",L:12}],["Small kicker",{t:"kicker",L:7,h:1.5}],["Big kicker",{t:"kicker",L:12,h:3.2}]],Ni=new Ye;{let i=new ae(new eo(.55,.8,40).rotateX(-Math.PI/2),new wn({color:16734751,transparent:!0,opacity:.9,side:_e,depthTest:!1})),t=new ae(new to(.3,.9,4).rotateX(Math.PI/2).translate(0,.02,1.5),new wn({color:16734751,depthTest:!1}));Ni.add(i,t),Ni.visible=!1,Ve.add(Ni)}function Qs(i){i?(K.state="drone",Qt.p.copy(_.pos).add(Yt(-Math.sin(qt.yaw)*7,5,-Math.cos(qt.yaw)*7)),Qt.yaw=qt.yaw,Qt.pit=-.35,Ni.visible=!0,zt("drone").hidden=!1,od()):(K.state="play",Ni.visible=!1,zt("drone").hidden=!0,qt.init=1)}var od=()=>{zt("dobj").textContent=Ph[Qt.obj][0]};function ld(i,t){let e=Yt(Math.sin(Qt.yaw),0,Math.cos(Qt.yaw)),n=Yt(-e.z,0,e.x),s=(10+Math.max(0,Qt.p.y-tt.height(Qt.p.x,Qt.p.z))*.8)*i;Qt.yaw-=t.rx*1.9*i,Qt.pit=Xt(Qt.pit+t.ry*1.3*i,-1.45,.7),Qt.p.addScaledVector(e,t.ly*s).addScaledVector(n,t.lx*s),Qt.p.y+=((t.rb||t.kup?1:0)-(t.lb||t.kdn?1:0))*s*.7;let r=tt.hd-45;Qt.p.x=Xt(Qt.p.x,-r,r),Qt.p.z=Xt(Qt.p.z,-r,r);let a=tt.height(Qt.p.x,Qt.p.z)+1;Qt.p.y<a&&(Qt.p.y=a),Ht.position.copy(Qt.p),Ht.up.set(0,1,0);let o=Yt(Math.sin(Qt.yaw)*Math.cos(Qt.pit),Math.sin(Qt.pit),Math.cos(Qt.yaw)*Math.cos(Qt.pit));Ht.lookAt(Qt.p.clone().add(o)),Ht.fov=62,Ht.updateProjectionMatrix();let l=Qt.p.clone();for(let h=0;h<160&&(l.addScaledVector(o,.6),!(l.y<tt.height(l.x,l.z)));h++);Qt.t=l,Ni.position.set(l.x,tt.height(l.x,l.z)+.06,l.z),Ni.rotation.y=Qt.yaw;let c=t.e;(c.a||c.x)&&zo(l.x,l.z,Qt.yaw,c.a),c.y&&(Qt.obj=(Qt.obj+1)%Ph.length,od()),(c.rt||c.hold)&&jv(),(c.lt||c.b)&&Qv(),(c.up||c.start)&&Qs(!1)}function zo(i,t,e,n){Object.assign(ie,{x:i,z:t,yaw:e,n:"Session marker"}),jn(n?"Spawn set":"Session marker set"),Pe.ping(1),n&&(Qs(!1),On(),Zr())}function jv(){let i=Qt.t;i&&(tt.placed.push({...Ph[Qt.obj][1],x:+i.x.toFixed(2),z:+i.z.toFixed(2),a:+Qt.yaw.toFixed(3)}),Me.set("ob."+K.place,tt.placed),tt.addObj(tt.placed[tt.placed.length-1]),tt.buildFeatures(),Pe.ping(2),$r())}function Qv(){if(tt.placed.length){tt.placed.pop(),Me.set("ob."+K.place,tt.placed),tt.features=[],tt.rails=[],tt.placeFeatures();for(let i of tt.placed)tt.addObj(i);tt.buildFeatures(),Pe.hit(.3,300),$r()}}var Ih=new To("game",i=>{if(i.t=="hello"&&$r(),i.t=="cmd"){Pe.init();let t=i.a;if(t=="reset"&&/play|drone/.test(K.state)&&(K.state=="drone"&&Qs(!1),On()),t=="mark"&&K.state=="play"&&zo(_.pos.x,_.pos.z,Math.atan2(_.vel.x,_.vel.z)),t=="cam"&&zh(),t=="sky"&&tt.H&&md(),t=="pause"&&$n(),t=="tp"&&K.state=="play"){let e=tt.grad(i.x,i.z,8);zo(Xt(i.x,-960,960),Xt(i.z,-960,960),Math.atan2(-e[0],-e[1]),1)}}});function $r(){if(!tt.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*tt.S*.995,a=(n/(i-1)-.5)*tt.S*.995;t[n*i+s]=Math.round(tt.base(r,a)*4)/4,e[n*i+s]=tt.samp(tt.mf,r,a)>.4?1:0}Ih.send({t:"map",n:i,h:t,f:e,S:tt.S,place:Yn[K.place].n,runs:[],lifts:tt.lifts.map(n=>n.p),route:null,lake:tt.lake,kick:tt.features.filter(n=>n.L>5).map(n=>[n.x,n.z]),rails:tt.rails.map(n=>n.pts.map(s=>[s[0],s[2]]))})}function rs(i){for(let t of["menu","hud","pause","tweak","load"])zt(t).hidden=t!=i;i!="hud"&&(zt("drone").hidden=!0,Ni.visible=!1),document.body.dataset.v=i,setTimeout(()=>{i!="hud"?(i=="menu"?document.querySelector(".mm button"):cd()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var cd=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a,.screen:not([hidden]) input")].filter(i=>i.offsetParent&&!i.disabled);function ty(i){let t=cd();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(e.dataset.c&&i.nx){Dh(e.dataset.c,i.nx);return}if(e.type=="range"&&i.nx){e.value=+e.value+i.nx*e.step,e.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,f=c.y+c.height/2-r,d=h*i.nx+f*(i.nx?0:i.ny),u=Math.abs(i.nx?f:h);if(d<=4)continue;let x=d+u*2.4;x<o&&(o=x,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.a&&hn.kind=="pad"&&e.click()}var Ro=(i,t,e,n)=>`<button data-${i}="${t}" aria-pressed="${e}">${n}</button>`;function Go(i){K.page=i;for(let e of document.querySelectorAll("#menu [data-pg]"))e.hidden=e.dataset.pg!=i;zt("go").hidden=i!="main"&&i!="park",document.body.dataset.pg=i;let t=document.querySelector(`#menu [data-pg="${i}"] button`);setTimeout(()=>t?.focus({preventScroll:!0}),30)}function hd(){zt("mpark").textContent=Yn[K.place].n,zt("places").innerHTML=Object.entries(Yn).map(([i,t])=>Ro("p",i,i==K.place,`<b>${t.n}</b><span>${t.d}</span>`)).join(""),zt("spots").innerHTML=(tt.spots||[]).map((i,t)=>Ro("r",t,t==K.spot,i.n)).join(""),zt("skies").innerHTML=Object.entries(ss).map(([i,t])=>Ro("s",i,i==K.sky,t.n)).join(""),zt("quals").innerHTML=Object.keys(bh).map(i=>Ro("q",i,i==K.q,i[0].toUpperCase()+i.slice(1))).join(""),Lh()}var yh=i=>"#"+Mo[i].toString(16).padStart(6,"0"),ey=[["top","Top"],["tc","Top colour"],["ac","Second colour"],["pants","Pants"],["pc","Pants colour"],["head","Head"],["hc","Head colour"],["eye","Eyewear"],["skis","Skis"]];function Lh(){zt("fits").innerHTML=bo.map((i,t)=>`<button data-f="${t}"><u style="background:${yh(i.tc)}"></u><u style="background:${yh(i.pc)}"></u>${i.n}</button>`).join(""),zt("cust").innerHTML=ey.map(([i,t])=>`<button class="row" data-c="${i}"><span>${t}</span><i data-step="-1">\u2039</i><b>${Or[i]?Or[i][K.look[i]]:`<em style="background:${yh(K.look[i])}"></em>`}</b><i data-step="1">\u203A</i></button>`).join("")}function Dh(i,t){let e=Or[i]?Or[i].length:Mo.length;K.look[i]=(K.look[i]+t+e)%e,Me.set("look",K.look),Ae.setFit(K.look),Lh(),document.querySelector(`[data-c=${i}]`)?.focus()}var qr="General";function Oo(){zt("pn").textContent=Zn,zt("tws").innerHTML=Kf.map(([i,t])=>`<button class="sec" data-o="${i}" aria-expanded="${i==qr}">${i}</button>`+(i==qr?t.map(e=>{let[n,,s,r,a]=Yr[e];return`<label for="t_${e}"><span>${n}: <output id="o_${e}"></output></span><input type="range" id="t_${e}" data-t="${e}" min="${s}" max="${r}" step="${a}" value="${ne[e]}"></label>`}).join(""):"")).join("");for(let[i,t]of Kf)i==qr&&t.forEach(ud)}var ud=i=>{zt("o_"+i).textContent=i=="stab"?ne[i]?"On":"Off":(+ne[i]).toFixed(i=="grav"?1:2)};function _h(i){let t=Me.get("mine",null),e=[...Object.keys(jf),...t?["My setup"]:[]];Zn=e[(Math.max(0,e.indexOf(Zn))+i+e.length)%e.length];for(let n in Yr)ne[n]=Yr[n][1];Object.assign(ne,Zn=="My setup"?t:jf[Zn]),Me.set("tw4",ne),Me.set("pn",Zn),Oo()}document.addEventListener("input",i=>{let t=i.target.dataset?.t;t&&(ne[t]=+i.target.value,ud(t),Me.set("tw4",ne),Zn!="My setup"&&(Zn="My setup",zt("pn").textContent=Zn),Me.set("mine",{...ne}))});function Uh(i){K.spot=i;let t=tt.spots[i];Object.assign(ie,{x:t.x,z:t.z,yaw:t.yaw,sp:t.sp,n:t.n,sw:!1})}async function Nh(i){K.state="load",K.place=i,Me.set("park",i),rs("load"),zt("ln").textContent=Yn[i].n;let t=e=>{zt("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30)),tt.placed=Me.get("ob."+i,[]);try{await tt.load(i,structuredClone(Yn[i]),t)}catch(e){zt("ln").textContent="Could not load this park. Check the connection, then reload.",console.error(e);return}t(.8),await new Promise(e=>setTimeout(e,20)),Vo(Kn.get("sky")||Yn[i].time),Uh(0),Fh(),$r()}function fd(){On(),_.vel.set(0,0,0);let i=tt.grad(_.pos.x,_.pos.z,4);_.yaw=Math.atan2(-i[0],-i[1])+1.45,_.rot.copy(ns(Yt(-i[0]*.12,1,-i[1]*.12).normalize(),_.yaw))}function Fh(){K.state="menu",Pe.music(!1),fd(),Qn.copy(_.pos),Zr(),hd(),rs("menu"),Go("main")}function dd(){On(),Zr(),K.state="play",it.time=0,it.maxv=0,rs("hud"),jn(Yn[K.place].n,ie.n),Pe.music(!0),$r()}function $n(){K.state=="play"||K.state=="drone"?(K.state="pause",Uo(),rs("pause")):K.state=="tweak"&&K.tm?(K.tm=0,Fh()):/pause|tweak/.test(K.state)&&(K.state="play",rs("hud"),qt.init=1)}function Uo(){zt("pspd").textContent=ie.sp+" km/h",zt("pstn").textContent=ie.sw?"Switch":"Regular"}function pd(){if(K.state=="tweak")return $n();/play|pause/.test(K.state)&&(K.state="tweak",Oo(),rs("tweak"))}function zh(){K.cam=(K.cam+1)%4,Me.set("cam",K.cam),qt.init=1,jn($v[K.cam])}function md(){let i=Object.keys(ss);Vo(i[(i.indexOf(K.sky)+1)%i.length]),jn(ss[K.sky].n)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.dataset.k)return;Pe.init();let e=t.dataset,n=s=>{hd(),document.querySelector(s)?.focus()};if(e.p&&e.p!=K.place)Nh(e.p);else if(e.r!=null)Uh(+e.r),fd(),Qn.copy(_.pos),Zr(),n(`[data-r="${e.r}"]`);else if(e.s)Vo(e.s),n(`[data-s=${e.s}]`);else if(e.f)Object.assign(K.look,bo[+e.f]),Me.set("look",K.look),Ae.setFit(K.look),Lh(),document.querySelector(`[data-f="${e.f}"]`)?.focus();else if(e.c)Dh(e.c,+(i.target.dataset.step||1));else if(e.o)qr=qr==e.o?"":e.o,Oo(),document.querySelector(`[data-o="${e.o}"]`)?.focus();else if(e.go)Go(e.go);else if(e.q)Me.set("q",e.q),location.reload();else if(e.g){let s={a:e.g=="a",x:e.g=="x",y:e.g=="y",rt:e.g=="rt",b:e.g=="b",up:e.g=="up"};ld(0,{rx:0,ry:0,lx:0,ly:0,e:s})}else({go:dd,resume:$n,pause:$n,tweak:pd,menu:Fh,reset(){On(),$n()},cam:zh,sky:md,drone(){K.state=="pause"&&$n(),K.state=="play"&&Qs(!0)},slow(){ie.sp=Xt(ie.sp-4,0,110),Uo()},fast(){ie.sp=Xt(ie.sp+4,0,110),Uo()},stance(){ie.sw=!ie.sw,Uo()},mark(){zo(_.pos.x,_.pos.z,Math.atan2(_.vel.x,_.vel.z)),K.state=="pause"&&$n()},twreset(){Zn="Default",_h(0)},pprev(){_h(-1)},pnext(){_h(1)},tweakm(){K.state="tweak",K.tm=1,Oo(),rs("tweak")},ride(){let s=tt.nearLift(_.pos)},ov(){K.ov=!K.ov,Me.set("ov",K.ov)},mus(){K.mus=Pe.mus=!K.mus,Me.set("mus",K.mus),K.mus||Pe.music(!1),t.textContent=K.mus?"Music on":"Music off"},snd(){K.snd=Pe.on=!Pe.on,Me.set("snd",K.snd),t.textContent=K.snd?"Sound on":"Sound off"},deck(){We&&We.toggleDeck?We.toggleDeck():window.open("deck.html","falldeck","width=720,height=620")},help(){zt("help").hidden=!zt("help").hidden},full(){let s=document.documentElement;document.fullscreenElement?document.exitFullscreen():s.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}})[e.a]?.()});zt("lift").addEventListener("pointerdown",()=>{hn.kind="touch",hn.t.x=1});document.addEventListener("visibilitychange",()=>{document.hidden&&K.state=="play"&&$n()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||We)&&(zt("inst").hidden=!0);(!document.documentElement.requestFullscreen||We)&&(zt("fullb").hidden=!0);zt("sndb").textContent=K.snd?"Sound on":"Sound off";zt("musb").textContent=K.mus?"Music on":"Music off";var Mh=0,Vr=null,ed=0,Po=0,Io=16,nd=0,Lo=0,Hr=0,Do=1/120;function gd(i){let t=i/1e3,e=Math.min(.05,t-ed||.016);if(ed=t,xd(e,t),Bn.render(e),K.state=="play"&&!window.__lock&&(Io=ve(Io,e*1e3,.05),++nd>90)){nd=0;let n=es;Io>21&&es>.6?es-=.1:Io<14.5&&es<1&&(es+=.05),n!=es&&ko()}requestAnimationFrame(gd)}var ny={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:0,rb:0,hold:0};function xd(i,t){Bt.uTime.value=t,Ze=hn.read(),window.__inp&&(Ze={...Ze,...ny,...window.__inp,e:{...Ze.e,...window.__inp.e}});let e=Ze.e;if(e.f1&&(K.ov=!K.ov,Me.set("ov",K.ov)),e.f4&&pd(),K.state=="play"){for(e.start?$n():e.up&&Qs(!0),e.r3&&zh(),(Mh=(Mh||0)-i)<0&&(Mh=.25,Vr=_.st=="ground"&&_.vel.length()<9?tt.nearLift(_.pos):null,zt("lift").hidden=!Vr,zt("lift").textContent=hn.kind=="key"?"Press 2 to ride the lift":hn.kind=="touch"?"Tap here to ride the lift":"Press X to ride the lift"),hn.t.x&&(e.x=1,hn.t.x=0),e.x&&Vr&&_.st=="ground"&&(_.st="lift",_.lift=Vr,_.lt=0,zt("lift").hidden=!0,Vr=null,it.butT=0,jn(_.lift.tb?"On the T-bar":"On the chairlift","Pop to get off")),(e.left||e.right)&&(ie.sp=Xt(ie.sp+(e.right?2:-2),0,110),jn("Spawn speed "+ie.sp+" km/h")),e.down&&(ie.sw=!ie.sw,jn(ie.sw?"Switch":"Regular")),Ze.resp?(Hr+=i,Hr>.28&&Hr<9&&(Hr=9,On(),tt.update(Ht.position,20))):Hr=0,Po+=i*ne.slow;Po>=Do&&K.state=="play";)ad(Do),Ze.e={...Ze.e,hold:0,lt:0,rt:0,a:0},Po-=Do;Qn.lerpVectors(_.prev,_.pos,Po/Do),_.pos.distanceTo(_.prev)>3&&Qn.copy(_.pos);let r=_.vel.length(),a=i*ne.slow;it.time+=i,it.maxv=Math.max(it.maxv,r),_.st=="air"&&it.air>.4?(Zs=0,Jn(Rh())):_.st=="rail"?(Zs=0,Jn(Ah())):Zs>0&&(Zs-=i)<=0&&Jn(""),vh(a,t),Yv(a),Jv(i,t),Pe.upd(r,_.st=="ground",_.slip*.12+(_.stop||0)*.8,_.st=="rail"),Pe.flow=.35+Xt(r/30)*.5,(Lo-=i)<0&&(Lo=.05,id(r))}else K.state=="drone"?(ld(i,Ze),Pe.upd(0,0,0,0),vh(i,t),(Lo-=i)<0&&(Lo=.1,id(0))):(K.state!="load"&&K.state!="boot"&&(/pause|tweak/.test(K.state)&&(e.start||e.b)?$n():K.state=="menu"&&e.b&&K.page!="main"?Go("main"):ty(e)),Pe.upd(0,0,0,0),K.state=="menu"&&(_.wy=0,vh(i,t),Kv(t,i),xi.update(i)));if(K.state!="menu"&&Ht.view&&Ht.clearViewOffset(),tt.H){Zv();let r=K.state=="menu"?_.pos:K.state=="drone"?Qt.t||_.pos:Qn;tt.update(Ht.position),Bt.uNear.value=$e.nr,Bt.uRid.value.copy(r);let a=Bt.uSun.value,o=Gr*2/$e.sh,l=K.state=="drone"?Qt.yaw:qt.yaw,c=r.clone().addScaledVector(Yt(Math.sin(l),0,Math.cos(l)),K.state=="drone"?0:14);un.target.position.set(Math.round(c.x/o/4)*o*4,Math.round(c.y/o/4)*o*4,Math.round(c.z/o/4)*o*4),un.position.copy(un.target.position).addScaledVector(a,200);let h=r.clone().addScaledVector(Yt(Math.sin(l),0,Math.cos(l)),95);Sh.distanceTo(h)>16&&(Sh.copy(h),yn.target.position.copy(h),yn.position.copy(h).addScaledVector(a,550),yn.shadow.needsUpdate=!0)}Xr.material.uniforms.uC.value.copy(Ht.position),Ht.updateMatrixWorld();let n=Ht.position.clone().addScaledVector(Bt.uSun.value,1e4).project(Ht),s=Yt(0,0,-1).applyQuaternion(Ht.quaternion).dot(Bt.uSun.value);is.uniforms.uSunP.value.set(n.x*.5+.5,n.y*.5+.5,s>0?Xt(s*2):0),is.uniforms.uT.value=t%10,is.uniforms.uSp.value=K.state=="play"?Xt((_.vel.length()-13)/22):0,Th>0&&(Th-=i)<=0&&(zt("note").className="")}function id(i){zt("kmh").textContent=Math.round(i*3.6),zt("sn").textContent=ie.n,zt("sst").textContent=ie.sw?"Switch":"Regular",zt("ssp").textContent=ie.sp+" km/h";let t=Ze,e=zt("ov");e.hidden=!K.ov||hn.kind=="touch",K.ov&&(zt("ol").style.transform=`translate(${t.lx*13}px,${-t.ly*13}px)`,zt("or").style.transform=`translate(${t.rx*13}px,${-t.ry*13}px)`,zt("olt").className=t.lt>.1||t.tl||t.hold?"on":"",zt("ort").className=t.rt>.1||t.tr||t.hold?"on":"",zt("olg").className=t.lb?"on":"",zt("org").className=t.rb?"on":""),zt("touch").hidden=!(hn.kind=="touch"||No&&hn.kind=="key"),zt("dbt").hidden=hn.kind!="touch"&&!(No&&hn.kind=="key"),Ih.send({t:"s",x:_.pos.x,z:_.pos.z,y:Math.atan2(_.vel.x,_.vel.z),al:_.pos.y,sp:i*3.6,st:_.st,tm:it.time,mx:it.maxv*3.6,mk:[ie.x,ie.z],sw:ie.sw,ss:ie.sp,gr:Math.round(Math.atan(Math.hypot(...tt.grad(_.pos.x,_.pos.z,6)))*57.3)})}window.__g={rag:en,crash:Fo,getUp:rd,look:Dh,page:Go,TW:Yr,P:_,G:it,S:K,Q:$e,K:ne,SP:ie,DR:Qt,world:tt,cam:Ht,cs:qt,step:ad,tick:xd,comp:Bn,start:dd,spawn:On,setSpot:Uh,applySky:Vo,R:ti,loadPlace:Nh,resize:ko,snd:Pe,scene:Ve,warm:Zr,drone:Qs,airName:Rh};"serviceWorker"in navigator&&location.protocol=="https:"&&!We&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([zf(),Xf(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>(Ae=new Fr(K.look),Ve.add(Ae.root),window.__g.sk=Ae,Nh(Kn.get("place")&&Yn[Kn.get("place")]?Kn.get("place"):K.place))).then(()=>requestAnimationFrame(gd));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
