(()=>{var Hf=0,dh=1,Gf=2;var Lu=1,Mc=2,Jn=3,xi=0,Je=1,Ie=2,zn=0,hs=1,aa=2,ph=3,mh=4,bc=5,Ni=100,Wf=101,Xf=102,qf=103,Yf=104,Sc=200,wc=201,$f=202,Zf=203,tr=204,er=205,Jf=206,Kf=207,jf=208,Qf=209,td=210,ed=211,nd=212,id=213,sd=214,Ko=0,jo=1,Qo=2,ps=3,tl=4,el=5,nl=6,il=7,Du=0,rd=1,ad=2,On=0,od=1,ld=2,cd=3,hd=4,ud=5,fd=6,dd=7,gh="attached",pd="detached",Uu=300,ms=301,gs=302,sl=303,rl=304,Ua=306,xs=1e3,jn=1001,al=1002,dn=1003,md=1004;var Ar=1005;var yn=1006,po=1007;var Fn=1008;var ei=1009,Nu=1010,Fu=1011,nr=1012,Tc=1013,ni=1014,Cn=1015,sn=1016,Ac=1017,Ec=1018,vs=1020,zu=35902,Ou=1021,Bu=1022,on=1023,ku=1024,Vu=1025,us=1026,_s=1027,Cc=1028,Rc=1029,Hu=1030,Pc=1031;var Ic=1033,ea=33776,na=33777,ia=33778,sa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,xl=37811,vl=37812,_l=37813,yl=37814,Ml=37815,bl=37816,Sl=37817,wl=37818,Tl=37819,Al=37820,El=37821,ra=36492,Cl=36494,Rl=36495,Gu=36283,Pl=36284,Il=36285,Ll=36286;var oa=2300,Dl=2301,mo=2302,xh=2400,vh=2401,_h=2402;var gd=3200,Na=3201;var Wu=0,xd=1,Nn="",Ue="srgb",bi="srgb-linear",Fa="linear",de="srgb";var $i=7680;var yh=519,vd=512,_d=513,yd=514,Xu=515,Md=516,bd=517,Sd=518,wd=519,Mh=35044,fr=35048;var ir="300 es",Qn=2e3,la=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,Ul=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function xo(i,t,e){return(1-e)*i+e*t}function Vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],_=s[4],y=s[7],A=s[2],S=s[5],E=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*g+o*_+l*S,r[6]=a*p+o*y+l*E,r[1]=c*x+h*v+u*A,r[4]=c*g+h*_+u*S,r[7]=c*p+h*y+u*E,r[2]=f*x+d*v+m*A,r[5]=f*g+d*_+m*S,r[8]=f*p+d*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vo.makeScale(t,e)),this}rotate(t){return this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Zt;function qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=sr("canvas");return i.style.display="block",i}var bh={};function Zs(i){i in bh||(bh[i]=!0,console.warn(i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],wh=[.2126,.7152,.0722],Th=[.3127,.329],Ah=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[bi]:{primaries:Sh,whitePoint:Th,transfer:Fa,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:wh,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Sh,whitePoint:Th,transfer:de,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:wh,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var Zi,Nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=sr("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_o(s[a].image)):r.push(_o(s[a]))}else r=_o(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,tn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=yn,a=Fn,o=on,l=ei,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Es(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Uu;tn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,A=(p+1)/2,S=(h+f)/4,E=(u+x)/4,P=(m+g)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-o,p=l*f+c*d+h*m+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,p*v);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A}let y=o*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new L,Ch=new me,Bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Cr.subVectors(this.max,Hs),Ji.subVectors(t.a,Hs),Ki.subVectors(t.b,Hs),ji.subVectors(t.c,Hs),ui.subVectors(Ki,Ji),fi.subVectors(ji,Ki),Ci.subVectors(Ji,ji);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ci.z,Ci.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ci.z,0,-Ci.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ci.y,Ci.x,0];return!Mo(e,Ji,Ki,ji,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,Ji,Ki,ji,Cr))?!1:(Rr.crossVectors(ui,fi),e=[Rr.x,Rr.y,Rr.z],Mo(e,Ji,Ki,ji,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new L,new L,new L,new L,new L,new L,new L,new L],Tn=new L,Er=new Bn,Ji=new L,Ki=new L,ji=new L,ui=new L,fi=new L,Ci=new L,Hs=new L,Cr=new L,Rr=new L,Ri=new L;function Mo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ld=new Bn,Gs=new L,bo=new L,pn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(bo)),this.expandByPoint(Gs.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new L,So=new L,Pr=new L,di=new L,wo=new L,Ir=new L,To=new L,ys=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pr),o=di.dot(this.direction),l=-di.dot(Pr),c=di.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(So).addScaledVector(Pr,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){wo.subVectors(e,t),Ir.subVectors(n,t),To.crossVectors(wo,Ir);let a=this.direction.dot(To),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);let l=o*this.direction.dot(Ir.crossVectors(di,Ir));if(l<0)return null;let c=o*this.direction.dot(wo.cross(di));if(c<0||l+c>a)return null;let h=-o*di.dot(To);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(n,un),pi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(n,un)),pi.normalize(),Lr.crossVectors(un,pi),s[0]=pi.x,s[4]=Lr.x,s[8]=un.x,s[1]=pi.y,s[5]=Lr.y,s[9]=un.y,s[2]=pi.z,s[6]=Lr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],y=n[11],A=n[15],S=s[0],E=s[4],P=s[8],b=s[12],M=s[1],R=s[5],U=s[9],D=s[13],N=s[2],H=s[6],k=s[10],Z=s[14],V=s[3],et=s[7],ut=s[11],wt=s[15];return r[0]=a*S+o*M+l*N+c*V,r[4]=a*E+o*R+l*H+c*et,r[8]=a*P+o*U+l*k+c*ut,r[12]=a*b+o*D+l*Z+c*wt,r[1]=h*S+u*M+f*N+d*V,r[5]=h*E+u*R+f*H+d*et,r[9]=h*P+u*U+f*k+d*ut,r[13]=h*b+u*D+f*Z+d*wt,r[2]=m*S+x*M+g*N+p*V,r[6]=m*E+x*R+g*H+p*et,r[10]=m*P+x*U+g*k+p*ut,r[14]=m*b+x*D+g*Z+p*wt,r[3]=v*S+_*M+y*N+A*V,r[7]=v*E+_*R+y*H+A*et,r[11]=v*P+_*U+y*k+A*ut,r[15]=v*b+_*D+y*Z+A*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=u*g*c-x*f*c+x*l*d-o*g*d-u*l*p+o*f*p,_=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,y=h*x*c-m*u*c+m*o*d-a*x*d-h*o*p+a*u*p,A=m*u*l-h*x*l-m*o*f+a*x*f+h*o*g-a*u*g,S=e*v+n*_+s*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=v*E,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*E,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=_*E,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*E,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=y*E,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=A*E,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*E,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,v=l*c,_=l*h,y=l*u,A=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+y)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+_)*E,s[9]=(g-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let c=1/r,h=1/a,u=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Qn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(o===Qn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===la)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,m,x;if(o===Qn)m=(a+r)*u,x=-2*u;else if(o===la)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new L,An=new Ut,Dd=new L(0,0,0),Ud=new L(1,1,1),pi=new L,Lr=new L,un=new L,Rh=new Ut,Ph=new me,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,Ih=new L,ts=new me,Yn=new Ut,Dr=new L,Ws=new L,Fd=new L,zd=new me,Lh=new L(1,0,0),Dh=new L(0,1,0),Uh=new L(0,0,1),Nh={type:"added"},Od={type:"removed"},es={type:"childadded",child:null},Ao={type:"childremoved",child:null},We=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new ln,n=new me,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Zt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ws,Dr,this.up):Yn.lookAt(Dr,Ws,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new L,$n=new L,Eo=new L,Zn=new L,ns=new L,is=new L,Fh=new L,Co=new L,Ro=new L,Po=new L,Io=new Se,Lo=new Se,Do=new Se,Fi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),$n.subVectors(n,e),Eo.subVectors(t,e);let a=En.dot(En),o=En.dot($n),l=En.dot(Eo),c=$n.dot($n),h=$n.dot(Eo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Io.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Io.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,n),Do.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),$n.subVectors(t,e),En.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),Co.subVectors(t,n);let l=ns.dot(Co),c=is.dot(Co);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,s);let h=ns.dot(Ro),u=is.dot(Ro);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ns,a);Po.subVectors(t,r);let d=ns.dot(Po),m=is.dot(Po);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(is,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Fh.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Fh,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Td(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uo(a,r,t+1/3),this.g=Uo(a,r,t),this.b=Uo(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return se.fromWorkingColorSpace(Ze.copy(this),t),Math.round(He(Ze.r*255,0,255))*65536+Math.round(He(Ze.g*255,0,255))*256+Math.round(He(Ze.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ue){se.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Ur);let n=xo(mi.h,Ur.h,e),s=xo(mi.s,Ur.s,e),r=xo(mi.l,Ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new _t;_t.NAMES=Yu;var Bd=0,ii=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Es(),this.name="",this.blending=hs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tr,this.blendDst=er,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tr&&(n.blendSrc=this.blendSrc),this.blendDst!==er&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kn=class extends ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new L,Nr=new ot,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mh&&(t.usage=this.usage),t}};var fa=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,_n=new Ut,No=new We,ss=new L,fn=new Bn,Xs=new Bn,Be=new L,he=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(fn.min,Xs.min),fn.expandByPoint(Be),Be.addVectors(fn.max,Xs.max),fn.expandByPoint(Be)):(fn.expandByPoint(Xs.min),fn.expandByPoint(Xs.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(t,c),Be.add(ss)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,f=new ot,d=new ot,m=new ot,x=new L,g=new L;function p(P,b,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),o[P].add(x),o[b].add(x),o[M].add(x),l[P].add(g),l[b].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,b=v.length;P<b;++P){let M=v[P],R=M.start,U=M.count;for(let D=R,N=R+U;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new L,y=new L,A=new L,S=new L;function E(P){A.fromBufferAttribute(s,P),S.copy(A);let b=o[P];_.copy(b),_.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(S,b);let R=y.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,R)}for(let P=0,b=v.length;P<b;++P){let M=v[P],R=M.start,U=M.count;for(let D=R,N=R+U;D<N;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new oe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new Ut,Pi=new ys,Fr=new pn,Oh=new L,zr=new L,Or=new L,Br=new L,Fo=new L,kr=new L,Bh=new L,Vr=new L,Qt=class extends We{constructor(t=new he,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Fo.fromBufferAttribute(u,t),a?kr.addScaledVector(Fo,h):kr.addScaledVector(Fo.sub(e),h))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Fr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Fr,Oh)===null||Pi.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=_;y<A;y+=3){let S=o.getX(y),E=o.getX(y+1),P=o.getX(y+2);s=Hr(this,p,t,n,c,h,u,S,E,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=Hr(this,a,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=_;y<A;y+=3){let S=y,E=y+1,P=y+2;s=Hr(this,p,t,n,c,h,u,S,E,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,y=g+2;s=Hr(this,a,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xi,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:i}}function Hr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,zr),i.getVertexPosition(l,Or),i.getVertexPosition(c,Br);let h=Vd(i,t,e,n,zr,Or,Br,Bh);if(h){let u=new L;Fi.getBarycoord(Bh,zr,Or,Br,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Fi.getNormal(zr,Or,Br,f.normal),h.face=f,h.barycoord=u}return h}var en=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function m(x,g,p,v,_,y,A,S,E,P,b){let M=y/E,R=A/P,U=y/2,D=A/2,N=S/2,H=E+1,k=P+1,Z=0,V=0,et=new L;for(let ut=0;ut<k;ut++){let wt=ut*R-D;for(let Nt=0;Nt<H;Nt++){let Wt=Nt*M-U;et[x]=Wt*v,et[g]=wt*_,et[p]=N,c.push(et.x,et.y,et.z),et[x]=0,et[g]=0,et[p]=S>0?1:-1,h.push(et.x,et.y,et.z),u.push(Nt/E),u.push(1-ut/P),Z+=1}}for(let ut=0;ut<P;ut++)for(let wt=0;wt<E;wt++){let Nt=f+wt+H*ut,Wt=f+wt+H*(ut+1),Y=f+(wt+1)+H*(ut+1),nt=f+(wt+1)+H*ut;l.push(Nt,Wt,nt),l.push(Wt,Y,nt),V+=6}o.addGroup(d,V,b),d+=V,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Cs={clone:Ms,merge:je},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pa=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new L,kh=new ot,Vh=new ot,Qe=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Vh),e.subVectors(Vh,kh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,as=1,Ol=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(rs,as,t,e);s.layers=this.layers,this.add(s);let r=new Qe(rs,as,t,e);r.layers=this.layers,this.add(r);let a=new Qe(rs,as,t,e);a.layers=this.layers,this.add(a);let o=new Qe(rs,as,t,e);o.layers=this.layers,this.add(o);let l=new Qe(rs,as,t,e);l.layers=this.layers,this.add(l);let c=new Qe(rs,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ma=class extends tn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:zn});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=yn),new Ol(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zo=new L,Xd=new L,qd=new Zt,Kn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zo.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new pn,Gr=new L,rr=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,g-d,y-p).normalize(),n[1].setComponents(l+r,f+c,g+d,y+p).normalize(),n[2].setComponents(l+a,f+h,g+m,y+v).normalize(),n[3].setComponents(l-a,f-h,g-m,y-v).normalize(),n[4].setComponents(l-o,f-u,g-x,y-_).normalize(),e===Qn)n[5].setComponents(l+o,f+u,g+x,y+_).normalize();else if(e===la)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vn=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-a;for(let _=0;_<c;_++){let y=_*u-r;m.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,y=v+c*(p+1),A=v+1+c*(p+1),S=v+1+c*p;d.push(_,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,qp=`struct PhysicalMaterial {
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
}`,Yp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,y0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:$d,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:Kd,alphatest_fragment:jd,alphatest_pars_fragment:Qd,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:fp,color_fragment:dp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:xp,cube_uv_reflection_fragment:vp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:Mp,emissivemap_fragment:bp,emissivemap_pars_fragment:Sp,colorspace_fragment:wp,colorspace_pars_fragment:Tp,envmap_fragment:Ap,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Cp,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:kp,envmap_vertex:Pp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Up,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Fp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:Yp,lights_fragment_maps:$p,lights_fragment_end:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Qp,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:um,normal_fragment_maps:fm,normal_pars_fragment:dm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:ym,opaque_fragment:Mm,packing:bm,premultiplied_alpha_fragment:Sm,project_vertex:wm,dithering_fragment:Tm,dithering_pars_fragment:Am,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Im,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Um,skinning_vertex:Nm,skinnormal_vertex:Fm,specularmap_fragment:zm,specularmap_pars_fragment:Om,tonemapping_fragment:Bm,tonemapping_pars_fragment:km,transmission_fragment:Vm,transmission_pars_fragment:Hm,uv_pars_fragment:Gm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:$m,backgroundCube_vert:Zm,backgroundCube_frag:Jm,cube_vert:Km,cube_frag:jm,depth_vert:Qm,depth_frag:t0,distanceRGBA_vert:e0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:a0,meshbasic_vert:o0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:f0,meshnormal_vert:d0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:x0,meshphysical_frag:v0,meshtoon_vert:_0,meshtoon_frag:y0,points_vert:M0,points_frag:b0,shadow_vert:S0,shadow_frag:w0,sprite_vert:T0,sprite_frag:A0},ht={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Un={basic:{uniforms:je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new _t(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:je([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:je([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new _t(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:je([ht.points,ht.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:je([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:je([ht.common,ht.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:je([ht.sprite,ht.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:je([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:je([ht.lights,ht.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Un.physical={uniforms:je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Wr={r:0,b:0,g:0},Li=new ln,E0=new Ut;function C0(i,t,e,n,s,r,a){let o=new _t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=m(v);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===Ua)?(h===void 0&&(h=new Qt(new en(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Ms(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(_.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(Li)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==de,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qt(new Vn(2,2),new _e({name:"BackgroundMaterial",uniforms:Ms(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Wr,$u(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:g}}function R0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,R,U,D,N){let H=!1,k=u(D,U,R);r!==k&&(r=k,c(r.object)),H=d(M,D,U,N),H&&m(M,D,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(M,R,U,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,U){let D=U.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let H=N[R.id];H===void 0&&(H={},N[R.id]=H);let k=H[D];return k===void 0&&(k=f(l()),H[D]=k),k}function f(M){let R=[],U=[],D=[];for(let N=0;N<e;N++)R[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,R,U,D){let N=r.attributes,H=R.attributes,k=0,Z=U.getAttributes();for(let V in Z)if(Z[V].location>=0){let ut=N[V],wt=H[V];if(wt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(M,R,U,D){let N={},H=R.attributes,k=0,Z=U.getAttributes();for(let V in Z)if(Z[V].location>=0){let ut=H[V];ut===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),N[V]=wt,k++}r.attributes=N,r.attributesNum=k,r.index=D}function x(){let M=r.newAttributes;for(let R=0,U=M.length;R<U;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){let U=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;U[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),N[M]!==R&&(i.vertexAttribDivisor(M,R),N[M]=R)}function v(){let M=r.newAttributes,R=r.enabledAttributes;for(let U=0,D=R.length;U<D;U++)R[U]!==M[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function _(M,R,U,D,N,H,k){k===!0?i.vertexAttribIPointer(M,R,U,N,H):i.vertexAttribPointer(M,R,U,D,N,H)}function y(M,R,U,D){x();let N=D.attributes,H=U.getAttributes(),k=R.defaultAttributeValues;for(let Z in H){let V=H[Z];if(V.location>=0){let et=N[Z];if(et===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let ut=et.normalized,wt=et.itemSize,Nt=t.get(et);if(Nt===void 0)continue;let Wt=Nt.buffer,Y=Nt.type,nt=Nt.bytesPerElement,Mt=Y===i.INT||Y===i.UNSIGNED_INT||et.gpuType===Tc;if(et.isInterleavedBufferAttribute){let lt=et.data,Dt=lt.stride,ct=et.offset;if(lt.isInstancedInterleavedBuffer){for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let xt=0;xt<V.locationSize;xt++)_(V.location+xt,wt/V.locationSize,Y,ut,Dt*nt,(ct+wt/V.locationSize*xt)*nt,Mt)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt,et.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<V.locationSize;lt++)g(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let lt=0;lt<V.locationSize;lt++)_(V.location+lt,wt/V.locationSize,Y,ut,wt*nt,wt/V.locationSize*lt*nt,Mt)}}else if(k!==void 0){let ut=k[Z];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(V.location,ut);break;case 3:i.vertexAttrib3fv(V.location,ut);break;case 4:i.vertexAttrib4fv(V.location,ut);break;default:i.vertexAttrib1fv(V.location,ut)}}}}v()}function A(){P();for(let M in n){let R=n[M];for(let U in R){let D=R[U];for(let N in D)h(D[N].object),delete D[N];delete R[U]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let U in R){let D=R[U];for(let N in D)h(D[N].object),delete D[N];delete R[U]}delete n[M.id]}function E(M){for(let R in n){let U=n[R];if(U[M.id]===void 0)continue;let D=U[M.id];for(let N in D)h(D[N].object),delete D[N];delete U[M.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function P0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function I0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==on&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ei&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function L0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(m,f,_,d);for(let A=0;A!==_;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function D0(i){let t=new WeakMap;function e(a,o){return o===sl?a.mapping=ms:o===rl&&(a.mapping=gs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===sl||o===rl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _i=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,Hh=[.125,.215,.35,.446,.526,.582],zi=20,Oo=new _i,Gh=new _t,Bo=null,ko=0,Vo=0,Ho=!1,Ui=(1+Math.sqrt(5))/2,os=1/Ui,Wh=[new L(-Ui,os,0),new L(Ui,os,0),new L(-os,0,Ui),new L(os,0,Ui),new L(0,Ui,-os),new L(0,Ui,os),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bo,ko,Vo),this._renderer.xr.enabled=Ho,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:sn,format:on,colorSpace:bi,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=N0(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Oo)}_sceneToCubeUV(t,e,n,s){let o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gh),h.toneMapping=On,h.autoClear=!1;let d=new kn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new Qt(new en,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Gh),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Xr(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Oo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],v=0;for(let E=0;E<zi;++E){let P=E/x,b=Math.exp(-P*P/2);p.push(b),E===0?v+=b:E<g&&(v+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[s],A=3*y*(s>_-cs?s-_+cs:0),S=4*(this._cubeSize-y);Xr(e,A,S,3*y,2*y),l.setRenderTarget(e),l.render(u,Oo)}};function U0(i){let t=[],e=[],n=[],s=i,r=i-cs+1+Hh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-cs?l=Hh[a-i+cs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,P=S>2?0:-1,b=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];v.set(b,x*m*S),_.set(f,g*m*S);let M=[S,S,S,S,S,S];y.set(M,p*m*S)}let A=new he;A.setAttribute("position",new oe(v,x)),A.setAttribute("uv",new oe(_,g)),A.setAttribute("faceIndex",new oe(y,p)),t.push(A),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){let n=new Le(i,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function N0(i,t,e){let n=new Float32Array(zi),s=new L(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function qh(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Yh(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function F0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===sl||l===rl,h=l===ms||l===gs;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new bs(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new bs(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let A=v[_+0],S=v[_+1],E=v[_+2];f.push(A,S,S,E,E,A)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let A=_+0,S=_+1,E=_+2;f.push(A,S,S,E,E,A)}}else return;let g=new(qu(f)?da:fa)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function B0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*A*4*u),E=new ha(S,y,A,u);E.type=Cn,E.needsUpdate=!0;let P=_*4;for(let M=0;M<u;M++){let R=g[M],U=p[M],D=v[M],N=y*A*4*M;for(let H=0;H<R.count;H++){let k=H*P;d===!0&&(s.fromBufferAttribute(R,H),S[N+k+0]=s.x,S[N+k+1]=s.y,S[N+k+2]=s.z,S[N+k+3]=0),m===!0&&(s.fromBufferAttribute(U,H),S[N+k+4]=s.x,S[N+k+5]=s.y,S[N+k+6]=s.z,S[N+k+7]=0),x===!0&&(s.fromBufferAttribute(D,H),S[N+k+8]=s.x,S[N+k+9]=s.y,S[N+k+10]=s.z,S[N+k+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ot(y,A)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ss=class extends tn{constructor(t,e,n,s,r,a,o,l,c,h=us){if(h!==us&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=ni),n===void 0&&h===_s&&(n=vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ju=new tn,$h=new Ss(1,1),Ku=new ha,ju=new zl,Qu=new ma,Zh=[],Jh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function za(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Fe(e,n)}}function $0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Fe(e,n)}}function Z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),Fe(e,n)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=Xu,r=$h):r=Ju,e.setTexture2D(t||r,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ju,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qu,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ku,s)}function lg(i){switch(i){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}function cg(i,t){i.uniform1fv(this.addr,t)}function hg(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function fg(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pg(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mg(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gg(i,t){i.uniform1iv(this.addr,t)}function xg(i,t){i.uniform2iv(this.addr,t)}function vg(i,t){i.uniform3iv(this.addr,t)}function _g(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function Mg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function wg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ju,r[a])}function Tg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function Ag(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Qu,r[a])}function Eg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ku,r[a])}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Eg}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lg(e.type)}},Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function Rg(i,t,e){let n=i.name,s=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),a=Go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tu(e,c===void 0?new kl(o,i,t):new Vl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hl(o),tu(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Rg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pg=37297,Ig=0;function Lg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var nu=new Zt;function Dg(i){se._getMatrix(nu,se.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lg(i.getShaderSource(t),a)}else return s}function Ug(i,t){let e=Dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(i,t){let e;switch(t){case od:e="Linear";break;case ld:e="Reinhard";break;case cd:e="Cineon";break;case hd:e="ACESFilmic";break;case fd:e="AgX";break;case dd:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new L;function Fg(){se.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Js(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(kg,Hg)}var Vg=new Map;function Hg(i,t){let e=Xt[t];if(e===void 0){let n=Vg.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(Gg,Wg)}function Wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ou(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function $g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Du:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Xg(e),c=qg(e),h=Yg(e),u=$g(e),f=Zg(e),d=zg(e),m=Og(r),x=s.createProgram(),g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(g=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Xt.tonemapping_pars_fragment:"",e.toneMapping!==On?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=Gl(a),a=su(a,e),a=ru(a,e),o=Gl(o),o=su(o,e),o=ru(o,e),a=au(a),o=au(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ir?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ir?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+g+a,y=v+p+o,A=eu(s,s.VERTEX_SHADER,_),S=eu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(A).trim(),N=s.getShaderInfoLog(S).trim(),H=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,S);else{let Z=iu(s,A,"vertex"),V=iu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(k=!1);k&&(R.diagnostics={runnable:H,programLog:U,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(A),s.deleteShader(S),P=new ds(s,x),b=Bg(s,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Pg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var Kg=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xl(t),e.set(t,n)),n}},Xl=class{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}};function jg(i,t,e,n,s,r,a){let o=new ua,l=new Wl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,R,U,D){let N=U.fog,H=D.geometry,k=b.isMeshStandardMaterial?U.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),V=Z&&Z.mapping===Ua?Z.image.height:null,et=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,wt=ut!==void 0?ut.length:0,Nt=0;H.morphAttributes.position!==void 0&&(Nt=1),H.morphAttributes.normal!==void 0&&(Nt=2),H.morphAttributes.color!==void 0&&(Nt=3);let Wt,Y,nt,Mt;if(et){let ue=Un[et];Wt=ue.vertexShader,Y=ue.fragmentShader}else Wt=b.vertexShader,Y=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),Mt=l.getFragmentShaderID(b);let lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),ct=D.isInstancedMesh===!0,xt=D.isBatchedMesh===!0,vt=!!b.map,at=!!b.matcap,Ht=!!Z,z=!!b.aoMap,qe=!!b.lightMap,te=!!b.bumpMap,ee=!!b.normalMap,Ft=!!b.displacementMap,pe=!!b.emissiveMap,At=!!b.metalnessMap,I=!!b.roughnessMap,T=b.anisotropy>0,G=b.clearcoat>0,K=b.dispersion>0,tt=b.iridescence>0,J=b.sheen>0,Pt=b.transmission>0,dt=T&&!!b.anisotropyMap,yt=G&&!!b.clearcoatMap,ie=G&&!!b.clearcoatNormalMap,st=G&&!!b.clearcoatRoughnessMap,bt=tt&&!!b.iridescenceMap,zt=tt&&!!b.iridescenceThicknessMap,kt=J&&!!b.sheenColorMap,St=J&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Kt=!!b.specularColorMap,xe=!!b.specularIntensityMap,F=Pt&&!!b.transmissionMap,ft=Pt&&!!b.thicknessMap,$=!!b.gradientMap,j=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,Yt=!!b.extensions,Re=On;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Re=i.toneMapping);let Ye={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:Wt,fragmentShader:Y,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:xt,batchingColor:xt&&D._colorsTexture!==null,instancing:ct,instancingColor:ct&&D.instanceColor!==null,instancingMorph:ct&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:bi,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:at,envMap:Ht,envMapMode:Ht&&Z.mapping,envMapCubeUVHeight:V,aoMap:z,lightMap:qe,bumpMap:te,normalMap:ee,displacementMap:f&&Ft,emissiveMap:pe,normalMapObjectSpace:ee&&b.normalMapType===xd,normalMapTangentSpace:ee&&b.normalMapType===Wu,metalnessMap:At,roughnessMap:I,anisotropy:T,anisotropyMap:dt,clearcoat:G,clearcoatMap:yt,clearcoatNormalMap:ie,clearcoatRoughnessMap:st,dispersion:K,iridescence:tt,iridescenceMap:bt,iridescenceThicknessMap:zt,sheen:J,sheenColorMap:kt,sheenRoughnessMap:St,specularMap:ne,specularColorMap:Kt,specularIntensityMap:xe,transmission:Pt,transmissionMap:F,thicknessMap:ft,gradientMap:$,opaque:b.transparent===!1&&b.blending===hs&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:vt&&x(b.map.channel),aoMapUv:z&&x(b.aoMap.channel),lightMapUv:qe&&x(b.lightMap.channel),bumpMapUv:te&&x(b.bumpMap.channel),normalMapUv:ee&&x(b.normalMap.channel),displacementMapUv:Ft&&x(b.displacementMap.channel),emissiveMapUv:pe&&x(b.emissiveMap.channel),metalnessMapUv:At&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:dt&&x(b.anisotropyMap.channel),clearcoatMapUv:yt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:St&&x(b.sheenRoughnessMap.channel),specularMapUv:ne&&x(b.specularMap.channel),specularColorMapUv:Kt&&x(b.specularColorMap.channel),specularIntensityMapUv:xe&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:j&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(vt||j),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Nt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ie,flipSided:b.side===Je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=m[b.type],R;if(M){let U=Un[M];R=Cs.clone(U.uniforms)}else R=b.uniforms;return R}function A(b,M){let R;for(let U=0,D=h.length;U<D;U++){let N=h[U];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Jg(i,M,b,r),h.push(R)),R}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:P}}function Qg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||tx),n.length>1&&n.sort(f||lu),s.length>1&&s.sort(f||lu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new cu,i.set(n,[a])):s>=r.length?(a=new cu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new _t};break;case"SpotLight":e={position:new L,direction:new L,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sx=0;function rx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ax(i){let t=new nx,e=ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ut,a=new Ut;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,_=0,y=0,A=0,S=0,E=0;c.sort(rx);for(let b=0,M=c.length;b<M;b++){let R=c[b],U=R.color,D=R.intensity,N=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*D,u+=U.g*D,f+=U.b*D;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],D);E++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(U).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;let Z=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,Z.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=Z.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=H,y++}x++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(U).multiplyScalar(D),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=k,g++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,_++}n.point[m]=k,m++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(D),k.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=E,n.version=sx++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function hu(i){let t=new ax(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hu(i),t.set(s,[o])):r>=a.length?(o=new hu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ws=class extends ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`;function hx(i,t,e){let n=new rr,s=new ot,r=new ot,a=new Se,o=new ws({depthPacking:Na}),l=new ql,c={},h=e.maxTextureSize,u={[xi]:Je,[Je]:xi,[Ie]:Ie},f=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let p=this.type;this.render=function(S,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(zn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==Jn&&this.type===Jn,N=p===Jn&&this.type!==Jn;for(let H=0,k=S.length;H<k;H++){let Z=S[H],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();if(s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y)),V.map===null||D===!0||N===!0){let wt=this.type!==Jn?{minFilter:dn,magFilter:dn}:{};V.map!==null&&V.map.dispose(),V.map=new Le(s.x,s.y,wt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ut=V.getViewportCount();for(let wt=0;wt<ut;wt++){let Nt=V.getViewport(wt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),U.viewport(a),V.updateMatrices(Z,wt),n=V.getFrustum(),y(E,P,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&v(V,P),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,R)};function v(S,E){let P=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Le(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,P,d,x,null)}function _(S,E,P,b){let M=null,R=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=M.uuid,D=E.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let H=N[D];H===void 0&&(H=M.clone(),N[D]=H,E.addEventListener("dispose",A)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Jn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=P}return M}function y(S,E,P,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Jn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let D=t.update(S),N=S.material;if(Array.isArray(N)){let H=D.groups;for(let k=0,Z=H.length;k<Z;k++){let V=H[k],et=N[V.materialIndex];if(et&&et.visible){let ut=_(S,et,b,M);S.onBeforeShadow(i,S,E,P,D,ut,V),i.renderBufferDirect(P,null,D,ut,S,V),S.onAfterShadow(i,S,E,P,D,ut,V)}}}else if(N.visible){let H=_(S,N,b,M);S.onBeforeShadow(i,S,E,P,D,H,null),i.renderBufferDirect(P,null,D,H,S,null),S.onAfterShadow(i,S,E,P,D,H,null)}}let U=S.children;for(let D=0,N=U.length;D<N;D++)y(U[D],E,P,b,M)}function A(S){S.target.removeEventListener("dispose",A);for(let P in c){let b=c[P],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var ux={[Ko]:jo,[Qo]:nl,[tl]:il,[ps]:el,[jo]:Ko,[nl]:Qo,[il]:tl,[el]:ps};function fx(i,t){function e(){let F=!1,ft=new Se,$=null,j=new Se(0,0,0,0);return{setMask:function(gt){$!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){F=gt},setClear:function(gt,pt,Yt,Re,Ye){Ye===!0&&(gt*=Re,pt*=Re,Yt*=Re),ft.set(gt,pt,Yt,Re),j.equals(ft)===!1&&(i.clearColor(gt,pt,Yt,Re),j.copy(ft))},reset:function(){F=!1,$=null,j.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,$=null,j=null,gt=null;return{setReversed:function(pt){if(ft!==pt){let Yt=t.get("EXT_clip_control");ft?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Re=gt;gt=null,this.setClear(Re)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(pt){$!==pt&&!F&&(i.depthMask(pt),$=pt)},setFunc:function(pt){if(ft&&(pt=ux[pt]),j!==pt){switch(pt){case Ko:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=pt}},setLocked:function(pt){F=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){F=!1,$=null,j=null,gt=null,ft=!1}}}function s(){let F=!1,ft=null,$=null,j=null,gt=null,pt=null,Yt=null,Re=null,Ye=null;return{setTest:function(ue){F||(ue?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ue){ft!==ue&&!F&&(i.stencilMask(ue),ft=ue)},setFunc:function(ue,Sn,Gn){($!==ue||j!==Sn||gt!==Gn)&&(i.stencilFunc(ue,Sn,Gn),$=ue,j=Sn,gt=Gn)},setOp:function(ue,Sn,Gn){(pt!==ue||Yt!==Sn||Re!==Gn)&&(i.stencilOp(ue,Sn,Gn),pt=ue,Yt=Sn,Re=Gn)},setLocked:function(ue){F=ue},setClear:function(ue){Ye!==ue&&(i.clearStencil(ue),Ye=ue)},reset:function(){F=!1,ft=null,$=null,j=null,gt=null,pt=null,Yt=null,Re=null,Ye=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,A=null,S=null,E=new _t(0,0,0),P=0,b=!1,M=null,R=null,U=null,D=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Z>=2);let et=null,ut={},wt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Wt=new Se().fromArray(wt),Y=new Se().fromArray(Nt);function nt(F,ft,$,j){let gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(F,pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<$;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ft+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}let Mt={};Mt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ps),te(!1),ee(dh),lt(i.CULL_FACE),z(zn);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Dt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ct(F,ft){return u[F]!==ft?(i.bindFramebuffer(F,ft),u[F]=ft,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function xt(F,ft){let $=d,j=!1;if(F){$=f.get(ft),$===void 0&&($=[],f.set(ft,$));let gt=F.textures;if($.length!==gt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Yt=gt.length;pt<Yt;pt++)$[pt]=i.COLOR_ATTACHMENT0+pt;$.length=gt.length,j=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,j=!0);j&&i.drawBuffers($)}function vt(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let at={[Ni]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};at[qf]=i.MIN,at[Yf]=i.MAX;let Ht={[Sc]:i.ZERO,[wc]:i.ONE,[$f]:i.SRC_COLOR,[tr]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[er]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(F,ft,$,j,gt,pt,Yt,Re,Ye,ue){if(F===zn){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),F!==bc){if(F!==g||ue!==b){if((p!==Ni||y!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,y=Ni),ue)switch(F){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,_=null,A=null,S=null,E.set(0,0,0),P=0,g=F,b=ue}return}gt=gt||ft,pt=pt||$,Yt=Yt||j,(ft!==p||gt!==y)&&(i.blendEquationSeparate(at[ft],at[gt]),p=ft,y=gt),($!==v||j!==_||pt!==A||Yt!==S)&&(i.blendFuncSeparate(Ht[$],Ht[j],Ht[pt],Ht[Yt]),v=$,_=j,A=pt,S=Yt),(Re.equals(E)===!1||Ye!==P)&&(i.blendColor(Re.r,Re.g,Re.b,Ye),E.copy(Re),P=Ye),g=F,b=!1}function qe(F,ft){F.side===Ie?Dt(i.CULL_FACE):lt(i.CULL_FACE);let $=F.side===Je;ft&&($=!$),te($),F.blending===hs&&F.transparent===!1?z(zn):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let j=F.stencilWrite;o.setTest(j),j&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ee(F){F!==Hf?(lt(i.CULL_FACE),F!==R&&(F===dh?i.cullFace(i.BACK):F===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),R=F}function Ft(F){F!==U&&(k&&i.lineWidth(F),U=F)}function pe(F,ft,$){F?(lt(i.POLYGON_OFFSET_FILL),(D!==ft||N!==$)&&(i.polygonOffset(ft,$),D=ft,N=$)):Dt(i.POLYGON_OFFSET_FILL)}function At(F){F?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+H-1),et!==F&&(i.activeTexture(F),et=F)}function T(F,ft,$){$===void 0&&(et===null?$=i.TEXTURE0+H-1:$=et);let j=ut[$];j===void 0&&(j={type:void 0,texture:void 0},ut[$]=j),(j.type!==F||j.texture!==ft)&&(et!==$&&(i.activeTexture($),et=$),i.bindTexture(F,ft||Mt[F]),j.type=F,j.texture=ft)}function G(){let F=ut[et];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){Wt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Wt.copy(F))}function St(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function ne(F,ft){let $=c.get(ft);$===void 0&&($=new WeakMap,c.set(ft,$));let j=$.get(F);j===void 0&&(j=i.getUniformBlockIndex(ft,F.name),$.set(F,j))}function Kt(F,ft){let j=c.get(ft).get(F);l.get(ft)!==j&&(i.uniformBlockBinding(ft,j,F.__bindingPointIndex),l.set(ft,j))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ut={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,A=null,S=null,E=new _t(0,0,0),P=0,b=!1,M=null,R=null,U=null,D=null,N=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Dt,bindFramebuffer:ct,drawBuffers:xt,useProgram:vt,setBlending:z,setMaterial:qe,setFlipSided:te,setCullFace:ee,setLineWidth:Ft,setPolygonOffset:pe,setScissorTest:At,activeTexture:I,bindTexture:T,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:bt,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:Kt,texStorage2D:ie,texStorage3D:st,texSubImage2D:J,texSubImage3D:Pt,compressedTexSubImage2D:dt,compressedTexSubImage3D:yt,scissor:kt,viewport:St,reset:xe}}function uu(i,t,e,n){let s=dx(n);switch(e){case Ou:return i*t;case ku:return i*t;case Vu:return i*t*2;case Cc:return i*t/s.components*s.byteLength;case Rc:return i*t/s.components*s.byteLength;case Hu:return i*t*2/s.components*s.byteLength;case Pc:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Ic:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ra:case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gu:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dx(i){switch(i){case ei:case Nu:return{byteLength:1,components:1};case nr:case Fu:case sn:return{byteLength:2,components:1};case Ac:case Ec:return{byteLength:2,components:4};case ni:case Tc:case Cn:return{byteLength:4,components:1};case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function px(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):sr("canvas")}function x(I,T,G){let K=1,tt=At(I);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*tt.width),Pt=Math.floor(K*tt.height);u===void 0&&(u=m(J,Pt));let dt=T?m(J,Pt):u;return dt.width=J,dt.height=Pt,dt.getContext("2d").drawImage(I,0,0,J,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+Pt+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,T,G,K,tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=T;if(T===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),T===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),T===i.RGBA){let Pt=tt?Fa:se.getTransfer(K);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Pt===de?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,T){let G;return I?T===null||T===ni||T===vs?G=i.DEPTH24_STENCIL8:T===Cn?G=i.DEPTH32F_STENCIL8:T===nr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ni||T===vs?G=i.DEPTH_COMPONENT24:T===Cn?G=i.DEPTH_COMPONENT32F:T===nr&&(G=i.DEPTH_COMPONENT16),G}function A(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),P(T),T.isVideoTexture&&h.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),M(T)}function P(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,K=f.get(G);if(K){let tt=K[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(I),Object.keys(K).length===0&&f.delete(G)}n.remove(I)}function b(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,K=f.get(G);delete K[T.__cacheKey],a.memory.textures--}function M(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let tt=0;tt<T.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=I.textures;for(let K=0,tt=G.length;K<tt;K++){let J=n.get(G[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(I)}let R=0;function U(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function N(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function H(I,T){let G=n.get(I);if(I.isVideoTexture&&Ft(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,T);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function k(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Y(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function V(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){nt(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let et={[xs]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},ut={[dn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[po]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},wt={[vd]:i.NEVER,[wd]:i.ALWAYS,[_d]:i.LESS,[Xu]:i.LEQUAL,[yd]:i.EQUAL,[Sd]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function Nt(I,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===yn||T.magFilter===po||T.magFilter===Ar||T.magFilter===Fn||T.minFilter===yn||T.minFilter===po||T.minFilter===Ar||T.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ut[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==Ar&&T.minFilter!==Fn||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let K=T.source,tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));let J=N(T);if(J!==I.__cacheKey){tt[J]===void 0&&(tt[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[J].usedTimes++;let Pt=tt[I.__cacheKey];Pt!==void 0&&(tt[I.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(T)),I.__cacheKey=J,I.__webglTexture=tt[J].texture}return G}function Y(I,T,G){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let tt=Wt(I,T),J=T.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+G);let Pt=n.get(J);if(J.version!==Pt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let dt=se.getPrimaries(se.workingColorSpace),yt=T.colorSpace===Nn?null:se.getPrimaries(T.colorSpace),ie=T.colorSpace===Nn||dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let st=x(T.image,!1,s.maxTextureSize);st=pe(T,st);let bt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),kt=_(T.internalFormat,bt,zt,T.colorSpace,T.isVideoTexture);Nt(K,T);let St,ne=T.mipmaps,Kt=T.isVideoTexture!==!0,xe=Pt.__version===void 0||tt===!0,F=J.dataReady,ft=A(T,st);if(T.isDepthTexture)kt=y(T.format===_s,T.type),xe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,kt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,kt,st.width,st.height,0,bt,zt,null));else if(T.isDataTexture)if(ne.length>0){Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,ne[0].width,ne[0].height);for(let $=0,j=ne.length;$<j;$++)St=ne[$],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,St.width,St.height,bt,zt,St.data):e.texImage2D(i.TEXTURE_2D,$,kt,St.width,St.height,0,bt,zt,St.data);T.generateMipmaps=!1}else Kt?(xe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,bt,zt,st.data)):e.texImage2D(i.TEXTURE_2D,0,kt,st.width,st.height,0,bt,zt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,ne[0].width,ne[0].height,st.depth);for(let $=0,j=ne.length;$<j;$++)if(St=ne[$],T.format!==on)if(bt!==null)if(Kt){if(F)if(T.layerUpdates.size>0){let gt=uu(St.width,St.height,T.format,T.type);for(let pt of T.layerUpdates){let Yt=St.data.subarray(pt*gt/St.data.BYTES_PER_ELEMENT,(pt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pt,St.width,St.height,1,bt,Yt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,st.depth,bt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,kt,St.width,St.height,st.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,st.depth,bt,zt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,kt,St.width,St.height,st.depth,0,bt,zt,St.data)}else{Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,ne[0].width,ne[0].height);for(let $=0,j=ne.length;$<j;$++)St=ne[$],T.format!==on?bt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,$,kt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,St.width,St.height,bt,zt,St.data):e.texImage2D(i.TEXTURE_2D,$,kt,St.width,St.height,0,bt,zt,St.data)}else if(T.isDataArrayTexture)if(Kt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,st.width,st.height,st.depth),F)if(T.layerUpdates.size>0){let $=uu(st.width,st.height,T.format,T.type);for(let j of T.layerUpdates){let gt=st.data.subarray(j*$/st.data.BYTES_PER_ELEMENT,(j+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,bt,zt,gt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,zt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,st.width,st.height,st.depth,0,bt,zt,st.data);else if(T.isData3DTexture)Kt?(xe&&e.texStorage3D(i.TEXTURE_3D,ft,kt,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,kt,st.width,st.height,st.depth,0,bt,zt,st.data);else if(T.isFramebufferTexture){if(xe)if(Kt)e.texStorage2D(i.TEXTURE_2D,ft,kt,st.width,st.height);else{let $=st.width,j=st.height;for(let gt=0;gt<ft;gt++)e.texImage2D(i.TEXTURE_2D,gt,kt,$,j,0,bt,zt,null),$>>=1,j>>=1}}else if(ne.length>0){if(Kt&&xe){let $=At(ne[0]);e.texStorage2D(i.TEXTURE_2D,ft,kt,$.width,$.height)}for(let $=0,j=ne.length;$<j;$++)St=ne[$],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt,zt,St):e.texImage2D(i.TEXTURE_2D,$,kt,bt,zt,St);T.generateMipmaps=!1}else if(Kt){if(xe){let $=At(st);e.texStorage2D(i.TEXTURE_2D,ft,kt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,zt,st)}else e.texImage2D(i.TEXTURE_2D,0,kt,bt,zt,st);g(T)&&p(K),Pt.__version=J.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function nt(I,T,G){if(T.image.length!==6)return;let K=Wt(I,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let J=n.get(tt);if(tt.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+G);let Pt=se.getPrimaries(se.workingColorSpace),dt=T.colorSpace===Nn?null:se.getPrimaries(T.colorSpace),yt=T.colorSpace===Nn||Pt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ie=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let j=0;j<6;j++)!ie&&!st?bt[j]=x(T.image[j],!0,s.maxCubemapSize):bt[j]=st?T.image[j].image:T.image[j],bt[j]=pe(T,bt[j]);let zt=bt[0],kt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),ne=_(T.internalFormat,kt,St,T.colorSpace),Kt=T.isVideoTexture!==!0,xe=J.__version===void 0||K===!0,F=tt.dataReady,ft=A(T,zt);Nt(i.TEXTURE_CUBE_MAP,T);let $;if(ie){Kt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ne,zt.width,zt.height);for(let j=0;j<6;j++){$=bt[j].mipmaps;for(let gt=0;gt<$.length;gt++){let pt=$[gt];T.format!==on?kt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,kt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,ne,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,pt.width,pt.height,kt,St,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,ne,pt.width,pt.height,0,kt,St,pt.data)}}}else{if($=T.mipmaps,Kt&&xe){$.length>0&&ft++;let j=At(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ne,j.width,j.height)}for(let j=0;j<6;j++)if(st){Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,bt[j].width,bt[j].height,kt,St,bt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ne,bt[j].width,bt[j].height,0,kt,St,bt[j].data);for(let gt=0;gt<$.length;gt++){let Yt=$[gt].image[j].image;Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,Yt.width,Yt.height,kt,St,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,ne,Yt.width,Yt.height,0,kt,St,Yt.data)}}else{Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,kt,St,bt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ne,kt,St,bt[j]);for(let gt=0;gt<$.length;gt++){let pt=$[gt];Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,kt,St,pt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,ne,kt,St,pt.image[j])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),J.__version=tt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Mt(I,T,G,K,tt,J){let Pt=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),yt=_(G.internalFormat,Pt,dt,G.colorSpace),ie=n.get(T),st=n.get(G);if(st.__renderTarget=T,!ie.__hasExternalTextures){let bt=Math.max(1,T.width>>J),zt=Math.max(1,T.height>>J);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,yt,bt,zt,T.depth,0,Pt,dt,null):e.texImage2D(tt,J,yt,bt,zt,0,Pt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,st.__webglTexture,0,te(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let K=T.depthTexture,tt=K&&K.isDepthTexture?K.type:null,J=y(T.stencilBuffer,tt),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=te(T);ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,J,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,I)}else{let K=T.textures;for(let tt=0;tt<K.length;tt++){let J=K[tt],Pt=r.convert(J.format,J.colorSpace),dt=r.convert(J.type),yt=_(J.internalFormat,Pt,dt,J.colorSpace),ie=te(T);G&&ee(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,yt,T.width,T.height):ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let tt=K.__webglTexture,J=te(T);if(T.depthTexture.format===us)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(T.depthTexture.format===_s)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function ct(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=K}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Dt(T.__webglFramebuffer,I)}else if(G){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),lt(T.__webglDepthbuffer[K],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),lt(T.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(I,T,G){let K=n.get(I);T!==void 0&&Mt(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ct(I)}function vt(I){let T=I.texture,G=n.get(I),K=n.get(T);I.addEventListener("dispose",E);let tt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Pt=tt.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)G.__webglFramebuffer[dt][yt]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let dt=0,yt=tt.length;dt<yt;dt++){let ie=n.get(tt[dt]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ee(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){let yt=tt[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);let ie=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),bt=_(yt.internalFormat,ie,st,yt.colorSpace,I.isXRRenderTarget===!0),zt=te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)Mt(G.__webglFramebuffer[dt][yt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else Mt(G.__webglFramebuffer[dt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let dt=0,yt=tt.length;dt<yt;dt++){let ie=tt[dt],st=n.get(ie);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Nt(i.TEXTURE_2D,ie),Mt(G.__webglFramebuffer,I,ie,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),g(ie)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),Nt(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)Mt(G.__webglFramebuffer[yt],I,T,i.COLOR_ATTACHMENT0,dt,yt);else Mt(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,dt,0);g(T)&&p(dt),e.unbindTexture()}I.depthBuffer&&ct(I)}function at(I){let T=I.textures;for(let G=0,K=T.length;G<K;G++){let tt=T[G];if(g(tt)){let J=v(I),Pt=n.get(tt).__webglTexture;e.bindTexture(J,Pt),p(J),e.unbindTexture()}}}let Ht=[],z=[];function qe(I){if(I.samples>0){if(ee(I)===!1){let T=I.textures,G=I.width,K=I.height,tt=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(I),dt=T.length>1;if(dt)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[yt]);let ie=n.get(T[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,tt,i.NEAREST),l===!0&&(Ht.length=0,z.length=0,Ht.push(i.COLOR_ATTACHMENT0+yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ht.push(J),z.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[yt]);let ie=n.get(T[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function te(I){return Math.min(s.maxSamples,I.samples)}function ee(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function pe(I,T){let G=I.colorSpace,K=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==bi&&G!==Nn&&(se.getTransfer(G)===de?(K!==on||tt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function At(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=xt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ee}function mx(i,t){function e(n,s=Nn){let r,a=se.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===on)return i.RGBA;if(n===ku)return i.LUMINANCE;if(n===Vu)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Hu)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gu||n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ge=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:xx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new $l,g=e.getContextAttributes(),p=null,v=null,_=[],y=[],A=new ot,S=null,E=new Qe;E.viewport=new Se;let P=new Qe;P.viewport=new Se;let b=[E,P],M=new Yl,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=_[Y];return nt===void 0&&(nt=new Ks,_[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=_[Y];return nt===void 0&&(nt=new Ks,_[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=_[Y];return nt===void 0&&(nt=new Ks,_[Y]=nt),nt.getHandSpace()};function D(Y){let nt=y.indexOf(Y.inputSource);if(nt===-1)return;let Mt=_[nt];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,c||a),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<_.length;Y++){let nt=y[Y];nt!==null&&(y[Y]=null,_[Y].disconnect(nt))}R=null,U=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Le(d.framebufferWidth,d.framebufferHeight,{format:on,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,Mt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?_s:us,Mt=g.stencil?vs:ni);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Le(f.textureWidth,f.textureHeight,{format:on,type:ei,depthTexture:new Ss(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let nt=0;nt<Y.removed.length;nt++){let Mt=Y.removed[nt],lt=y.indexOf(Mt);lt>=0&&(y[lt]=null,_[lt].disconnect(Mt))}for(let nt=0;nt<Y.added.length;nt++){let Mt=Y.added[nt],lt=y.indexOf(Mt);if(lt===-1){for(let ct=0;ct<_.length;ct++)if(ct>=y.length){y.push(Mt),lt=ct;break}else if(y[ct]===null){y[ct]=Mt,lt=ct;break}if(lt===-1)break}let Dt=_[lt];Dt&&Dt.connect(Mt)}}let k=new L,Z=new L;function V(Y,nt,Mt){k.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(Mt.matrixWorld);let lt=k.distanceTo(Z),Dt=nt.projectionMatrix.elements,ct=Mt.projectionMatrix.elements,xt=Dt[14]/(Dt[10]-1),vt=Dt[14]/(Dt[10]+1),at=(Dt[9]+1)/Dt[5],Ht=(Dt[9]-1)/Dt[5],z=(Dt[8]-1)/Dt[0],qe=(ct[8]+1)/ct[0],te=xt*z,ee=xt*qe,Ft=lt/(-z+qe),pe=Ft*-z;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pe),Y.translateZ(Ft),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Dt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let At=xt+Ft,I=vt+Ft,T=te-pe,G=ee+(lt-pe),K=at*vt/I*At,tt=Ht*vt/I*At;Y.projectionMatrix.makePerspective(T,G,K,tt,At,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,Mt=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),M.near=P.near=E.near=nt,M.far=P.far=E.far=Mt,(R!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,U=M.far),E.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=E.layers.mask|P.layers.mask;let lt=Y.parent,Dt=M.cameras;et(M,lt);for(let ct=0;ct<Dt.length;ct++)et(Dt[ct],lt);Dt.length===2?V(M,E,P):M.projectionMatrix.copy(E.projectionMatrix),ut(Y,M,lt)};function ut(Y,nt,Mt){Mt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ul*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let wt=null;function Nt(Y,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let lt=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let ct=0;ct<Mt.length;ct++){let xt=Mt[ct],vt=null;if(d!==null)vt=d.getViewport(xt);else{let Ht=u.getViewSubImage(f,xt);vt=Ht.viewport,ct===0&&(t.setRenderTargetTextures(v,Ht.colorTexture,f.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(v))}let at=b[ct];at===void 0&&(at=new Qe,at.layers.enable(ct),at.viewport=new Se,b[ct]=at),at.matrix.fromArray(xt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(xt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(vt.x,vt.y,vt.width,vt.height),ct===0&&(M.matrix.copy(at.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(at)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let ct=u.getDepthInformation(Mt[0]);ct&&ct.isValid&&ct.texture&&x.init(t,ct,s.renderState)}}for(let Mt=0;Mt<_.length;Mt++){let lt=y[Mt],Dt=_[Mt];lt!==null&&Dt!==void 0&&Dt.update(lt,nt,c||a)}wt&&wt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Wt=new Zu;Wt.setAnimationLoop(Nt),this.setAnimationLoop=function(Y){wt=Y},this.dispose=function(){}}},Di=new ln,_x=new Ut;function yx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,$u(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Di.copy(y),Di.x*=-1,Di.y*=-1,Di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Di)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(v,A);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),A=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=y.length;S<E;S++){let P=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=P.length;b<M;b++){let R=P[b];if(d(R,S,b,A)===!0){let U=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let H=0;H<D.length;H++){let k=D[H],Z=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+N,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,A){let S=v.value,E=_+"_"+y;if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:A[E]=S.clone(),!0;{let P=A[E];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return A[E]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function m(v){let _=v.uniforms,y=0,A=16;for(let E=0,P=_.length;E<P;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,R=b.length;M<R;M++){let U=b[M],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,H=D.length;N<H;N++){let k=D[N],Z=x(k),V=y%A,et=V%Z.boundary,ut=V+et;y+=et,ut!==0&&A-ut<Z.storage&&(y+=A-ut),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Z.storage}}}let S=y%A;return S>0&&(y+=A-S),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ga=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=On,this.toneMappingExposure=1;let y=this,A=!1,S=0,E=0,P=null,b=-1,M=null,R=new Se,U=new Se,D=null,N=new _t(0),H=0,k=e.width,Z=e.height,V=1,et=null,ut=null,wt=new Se(0,0,k,Z),Nt=new Se(0,0,k,Z),Wt=!1,Y=new rr,nt=!1,Mt=!1,lt=new Ut,Dt=new Ut,ct=new L,xt=new Se,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Ht(){return P===null?V:1}let z=n;function qe(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),z===null){let O="webgl2";if(z=qe(O,C),z===null)throw qe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let te,ee,Ft,pe,At,I,T,G,K,tt,J,Pt,dt,yt,ie,st,bt,zt,kt,St,ne,Kt,xe,F;function ft(){te=new z0(z),te.init(),Kt=new mx(z,te),ee=new I0(z,te,t,Kt),Ft=new fx(z,te),ee.reverseDepthBuffer&&f&&Ft.buffers.depth.setReversed(!0),pe=new k0(z),At=new Qg,I=new px(z,te,Ft,At,ee,Kt,pe),T=new D0(y),G=new F0(y),K=new Yd(z),xe=new R0(z,K),tt=new O0(z,K,pe,xe),J=new H0(z,tt,K,pe),kt=new V0(z,ee,I),st=new L0(At),Pt=new jg(y,T,G,te,ee,xe,st),dt=new yx(y,At),yt=new ex,ie=new ox(te),zt=new C0(y,T,G,Ft,J,d,l),bt=new hx(y,J,ee),F=new Mx(z,pe,ee,Ft),St=new P0(z,te,pe),ne=new B0(z,te,pe),pe.programs=Pt.programs,y.capabilities=ee,y.extensions=te,y.properties=At,y.renderLists=yt,y.shadowMap=bt,y.state=Ft,y.info=pe}ft();let $=new Zl(y,z);this.xr=$,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(k,Z,!1))},this.getSize=function(C){return C.set(k,Z)},this.setSize=function(C,O,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,Z=O,e.width=Math.floor(C*V),e.height=Math.floor(O*V),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(k*V,Z*V).floor()},this.setDrawingBufferSize=function(C,O,W){k=C,Z=O,V=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(wt)},this.setViewport=function(C,O,W,X){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,O,W,X),Ft.viewport(R.copy(wt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,O,W,X){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,O,W,X),Ft.scissor(U.copy(Nt).multiplyScalar(V).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){Ft.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(C=!0,O=!0,W=!0){let X=0;if(C){let B=!1;if(P!==null){let rt=P.texture.format;B=rt===Ic||rt===Pc||rt===Rc}if(B){let rt=P.texture.type,mt=rt===ei||rt===ni||rt===nr||rt===vs||rt===Ac||rt===Ec,Et=zt.getClearColor(),Ct=zt.getClearAlpha(),Vt=Et.r,$t=Et.g,Rt=Et.b;mt?(m[0]=Vt,m[1]=$t,m[2]=Rt,m[3]=Ct,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Vt,x[1]=$t,x[2]=Rt,x[3]=Ct,z.clearBufferiv(z.COLOR,0,x))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),yt.dispose(),ie.dispose(),At.dispose(),T.dispose(),G.dispose(),J.dispose(),xe.dispose(),F.dispose(),Pt.dispose(),$.dispose(),$.removeEventListener("sessionstart",rh),$.removeEventListener("sessionend",ah),Ei.stop()};function j(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=pe.autoReset,O=bt.enabled,W=bt.autoUpdate,X=bt.needsUpdate,B=bt.type;ft(),pe.autoReset=C,bt.enabled=O,bt.autoUpdate=W,bt.needsUpdate=X,bt.type=B}function pt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yt(C){let O=C.target;O.removeEventListener("dispose",Yt),Re(O)}function Re(C){Ye(C),At.remove(C)}function Ye(C){let O=At.get(C).programs;O!==void 0&&(O.forEach(function(W){Pt.releaseProgram(W)}),C.isShaderMaterial&&Pt.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,X,B,rt){O===null&&(O=vt);let mt=B.isMesh&&B.matrixWorld.determinant()<0,Et=Bf(C,O,W,X,B);Ft.setMaterial(X,mt);let Ct=W.index,Vt=1;if(X.wireframe===!0){if(Ct=tt.getWireframeAttribute(W),Ct===void 0)return;Vt=2}let $t=W.drawRange,Rt=W.attributes.position,re=$t.start*Vt,ve=($t.start+$t.count)*Vt;rt!==null&&(re=Math.max(re,rt.start*Vt),ve=Math.min(ve,(rt.start+rt.count)*Vt)),Ct!==null?(re=Math.max(re,0),ve=Math.min(ve,Ct.count)):Rt!=null&&(re=Math.max(re,0),ve=Math.min(ve,Rt.count));let Me=ve-re;if(Me<0||Me===1/0)return;xe.setup(B,X,Et,W,Ct);let rn,le=St;if(Ct!==null&&(rn=K.get(Ct),le=ne,le.setIndex(rn)),B.isMesh)X.wireframe===!0?(Ft.setLineWidth(X.wireframeLinewidth*Ht()),le.setMode(z.LINES)):le.setMode(z.TRIANGLES);else if(B.isLine){let It=X.linewidth;It===void 0&&(It=1),Ft.setLineWidth(It*Ht()),B.isLineSegments?le.setMode(z.LINES):B.isLineLoop?le.setMode(z.LINE_LOOP):le.setMode(z.LINE_STRIP)}else B.isPoints?le.setMode(z.POINTS):B.isSprite&&le.setMode(z.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)le.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let It=B._multiDrawStarts,Wn=B._multiDrawCounts,ce=B._multiDrawCount,wn=Ct?K.get(Ct).bytesPerElement:1,Yi=At.get(X).currentProgram.getUniforms();for(let hn=0;hn<ce;hn++)Yi.setValue(z,"_gl_DrawID",hn),le.render(It[hn]/wn,Wn[hn])}else if(B.isInstancedMesh)le.renderInstances(re,Me,B.count);else if(W.isInstancedBufferGeometry){let It=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Wn=Math.min(W.instanceCount,It);le.renderInstances(re,Me,Wn)}else le.render(re,Me)};function ue(C,O,W){C.transparent===!0&&C.side===Ie&&C.forceSinglePass===!1?(C.side=Je,C.needsUpdate=!0,Tr(C,O,W),C.side=xi,C.needsUpdate=!0,Tr(C,O,W),C.side=Ie):Tr(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),p=ie.get(W),p.init(O),_.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==W&&C.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let rt=B.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let Et=rt[mt];ue(Et,W,B),X.add(Et)}else ue(rt,W,B),X.add(rt)}),_.pop(),p=null,X},this.compileAsync=function(C,O,W=null){let X=this.compile(C,O,W);return new Promise(B=>{function rt(){if(X.forEach(function(mt){At.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){B(C);return}setTimeout(rt,10)}te.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Sn=null;function Gn(C){Sn&&Sn(C)}function rh(){Ei.stop()}function ah(){Ei.start()}let Ei=new Zu;Ei.setAnimationLoop(Gn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(C){Sn=C,$.setAnimationLoop(C),C===null?Ei.stop():Ei.start()},$.addEventListener("sessionstart",rh),$.addEventListener("sessionend",ah),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,O,P),p=ie.get(C,_.length),p.init(O),_.push(p),Dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(Dt),Mt=this.localClippingEnabled,nt=st.init(this.clippingPlanes,Mt),g=yt.get(C,v.length),g.init(),v.push(g),$.enabled===!0&&$.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&fo(rt,O,-1/0,y.sortObjects)}fo(C,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(et,ut),at=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,at&&zt.addToRenderList(g,C),this.info.render.frame++,nt===!0&&st.beginShadows();let W=p.state.shadowsArray;bt.render(W,C,O),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let rt=O.cameras;if(B.length>0)for(let mt=0,Et=rt.length;mt<Et;mt++){let Ct=rt[mt];lh(X,B,C,Ct)}at&&zt.render(C);for(let mt=0,Et=rt.length;mt<Et;mt++){let Ct=rt[mt];oh(g,C,Ct,Ct.viewport)}}else B.length>0&&lh(X,B,C,O),at&&zt.render(C),oh(g,C,O);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,O),xe.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],nt===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function fo(C,O,W,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){X&&xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);let mt=J.update(C),Et=C.material;Et.visible&&g.push(C,mt,Et,W,xt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let mt=J.update(C),Et=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xt.copy(C.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),xt.copy(mt.boundingSphere.center)),xt.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(Et)){let Ct=mt.groups;for(let Vt=0,$t=Ct.length;Vt<$t;Vt++){let Rt=Ct[Vt],re=Et[Rt.materialIndex];re&&re.visible&&g.push(C,mt,re,W,xt.z,Rt)}}else Et.visible&&g.push(C,mt,Et,W,xt.z,null)}}let rt=C.children;for(let mt=0,Et=rt.length;mt<Et;mt++)fo(rt[mt],O,W,X)}function oh(C,O,W,X){let B=C.opaque,rt=C.transmissive,mt=C.transparent;p.setupLightsView(W),nt===!0&&st.setGlobalState(y.clippingPlanes,W),X&&Ft.viewport(R.copy(X)),B.length>0&&wr(B,O,W),rt.length>0&&wr(rt,O,W),mt.length>0&&wr(mt,O,W),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function lh(C,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Le(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?sn:ei,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let rt=p.state.transmissionRenderTarget[X.id],mt=X.viewport||R;rt.setSize(mt.z,mt.w);let Et=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(N),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),at&&zt.render(W);let Ct=y.toneMapping;y.toneMapping=On;let Vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&st.setGlobalState(y.clippingPlanes,X),wr(C,W,X),I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt),te.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Rt=0,re=O.length;Rt<re;Rt++){let ve=O[Rt],Me=ve.object,rn=ve.geometry,le=ve.material,It=ve.group;if(le.side===Ie&&Me.layers.test(X.layers)){let Wn=le.side;le.side=Je,le.needsUpdate=!0,ch(Me,W,X,rn,le,It),le.side=Wn,le.needsUpdate=!0,$t=!0}}$t===!0&&(I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt))}y.setRenderTarget(Et),y.setClearColor(N,H),Vt!==void 0&&(X.viewport=Vt),y.toneMapping=Ct}function wr(C,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,rt=C.length;B<rt;B++){let mt=C[B],Et=mt.object,Ct=mt.geometry,Vt=X===null?mt.material:X,$t=mt.group;Et.layers.test(W.layers)&&ch(Et,O,W,Ct,Vt,$t)}}function ch(C,O,W,X,B,rt){C.onBeforeRender(y,O,W,X,B,rt),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(y,O,W,X,C,rt),B.transparent===!0&&B.side===Ie&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,C,rt),B.side=xi,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,C,rt),B.side=Ie):y.renderBufferDirect(W,O,X,B,C,rt),C.onAfterRender(y,O,W,X,B,rt)}function Tr(C,O,W){O.isScene!==!0&&(O=vt);let X=At.get(C),B=p.state.lights,rt=p.state.shadowsArray,mt=B.state.version,Et=Pt.getParameters(C,B.state,rt,O,W),Ct=Pt.getProgramCacheKey(Et),Vt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?G:T).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",Yt),Vt=new Map,X.programs=Vt);let $t=Vt.get(Ct);if($t!==void 0){if(X.currentProgram===$t&&X.lightsStateVersion===mt)return uh(C,Et),$t}else Et.uniforms=Pt.getUniforms(C),C.onBeforeCompile(Et,y),$t=Pt.acquireProgram(Et,Ct),Vt.set(Ct,$t),X.uniforms=Et.uniforms;let Rt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=st.uniform),uh(C,Et),X.needsLights=Vf(C),X.lightsStateVersion=mt,X.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.lightProbe.value=B.state.probe,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.directionalShadowMap.value=B.state.directionalShadowMap,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotShadowMap.value=B.state.spotShadowMap,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMap.value=B.state.pointShadowMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=$t,X.uniformsList=null,$t}function hh(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=ds.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function uh(C,O){let W=At.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Bf(C,O,W,X,B){O.isScene!==!0&&(O=vt),I.resetTextureUnits();let rt=O.fog,mt=X.isMeshStandardMaterial?O.environment:null,Et=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bi,Ct=(X.isMeshStandardMaterial?G:T).get(X.envMap||mt),Vt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,ve=!!W.morphAttributes.color,Me=On;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Me=y.toneMapping);let rn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=rn!==void 0?rn.length:0,It=At.get(X),Wn=p.state.lights;if(nt===!0&&(Mt===!0||C!==M)){let vn=C===M&&X.id===b;st.setState(X,C,vn)}let ce=!1;X.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Wn.state.version||It.outputColorSpace!==Et||B.isBatchedMesh&&It.batching===!1||!B.isBatchedMesh&&It.batching===!0||B.isBatchedMesh&&It.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&It.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&It.instancing===!1||!B.isInstancedMesh&&It.instancing===!0||B.isSkinnedMesh&&It.skinning===!1||!B.isSkinnedMesh&&It.skinning===!0||B.isInstancedMesh&&It.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&It.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&It.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&It.instancingMorph===!1&&B.morphTexture!==null||It.envMap!==Ct||X.fog===!0&&It.fog!==rt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==$t||It.morphTargets!==Rt||It.morphNormals!==re||It.morphColors!==ve||It.toneMapping!==Me||It.morphTargetsCount!==le)&&(ce=!0):(ce=!0,It.__version=X.version);let wn=It.currentProgram;ce===!0&&(wn=Tr(X,O,B));let Yi=!1,hn=!1,Bs=!1,be=wn.getUniforms(),Dn=It.uniforms;if(Ft.useProgram(wn.program)&&(Yi=!0,hn=!0,Bs=!0),X.id!==b&&(b=X.id,hn=!0),Yi||M!==C){Ft.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),Cd(lt),Rd(lt),be.setValue(z,"projectionMatrix",lt)):be.setValue(z,"projectionMatrix",C.projectionMatrix),be.setValue(z,"viewMatrix",C.matrixWorldInverse);let ci=be.map.cameraPosition;ci!==void 0&&ci.setValue(z,ct.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&be.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,hn=!0,Bs=!0)}if(B.isSkinnedMesh){be.setOptional(z,B,"bindMatrix"),be.setOptional(z,B,"bindMatrixInverse");let vn=B.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),be.setValue(z,"boneTexture",vn.boneTexture,I))}B.isBatchedMesh&&(be.setOptional(z,B,"batchingTexture"),be.setValue(z,"batchingTexture",B._matricesTexture,I),be.setOptional(z,B,"batchingIdTexture"),be.setValue(z,"batchingIdTexture",B._indirectTexture,I),be.setOptional(z,B,"batchingColorTexture"),B._colorsTexture!==null&&be.setValue(z,"batchingColorTexture",B._colorsTexture,I));let ks=W.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&kt.update(B,W,wn),(hn||It.receiveShadow!==B.receiveShadow)&&(It.receiveShadow=B.receiveShadow,be.setValue(z,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Dn.envMap.value=Ct,Dn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),hn&&(be.setValue(z,"toneMappingExposure",y.toneMappingExposure),It.needsLights&&kf(Dn,Bs),rt&&X.fog===!0&&dt.refreshFogUniforms(Dn,rt),dt.refreshMaterialUniforms(Dn,X,V,Z,p.state.transmissionRenderTarget[C.id]),ds.upload(z,hh(It),Dn,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ds.upload(z,hh(It),Dn,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(z,"center",B.center),be.setValue(z,"modelViewMatrix",B.modelViewMatrix),be.setValue(z,"normalMatrix",B.normalMatrix),be.setValue(z,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let vn=X.uniformsGroups;for(let ci=0,hi=vn.length;ci<hi;ci++){let fh=vn[ci];F.update(fh,wn),F.bind(fh,wn)}}return wn}function kf(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Vf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,O,W){At.get(C.texture).__webglTexture=O,At.get(C.depthTexture).__webglTexture=W;let X=At.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){let W=At.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,W=0){P=C,S=O,E=W;let X=!0,B=null,rt=!1,mt=!1;if(C){let Ct=At.get(C);if(Ct.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(Ct.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ct.__hasExternalTextures)I.rebindTextures(C,At.get(C.texture).__webglTexture,At.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Rt=C.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&At.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(mt=!0);let $t=At.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[O])?B=$t[O][W]:B=$t[O],rt=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?B=At.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[W]:B=$t,R.copy(C.viewport),U.copy(C.scissor),D=C.scissorTest}else R.copy(wt).multiplyScalar(V).floor(),U.copy(Nt).multiplyScalar(V).floor(),D=Wt;if(Ft.bindFramebuffer(z.FRAMEBUFFER,B)&&X&&Ft.drawBuffers(C,B),Ft.viewport(R),Ft.scissor(U),Ft.setScissorTest(D),rt){let Ct=At.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,W)}else if(mt){let Ct=At.get(C.texture),Vt=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,W||0,Vt)}b=-1},this.readRenderTargetPixels=function(C,O,W,X,B,rt,mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){Ft.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Ct=C.texture,Vt=Ct.format,$t=Ct.type;if(!ee.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&W>=0&&W<=C.height-B&&z.readPixels(O,W,X,B,Kt.convert(Vt),Kt.convert($t),rt)}finally{let Ct=P!==null?At.get(P).__webglFramebuffer:null;Ft.bindFramebuffer(z.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,X,B,rt,mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=At.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let Ct=C.texture,Vt=Ct.format,$t=Ct.type;if(!ee.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-X&&W>=0&&W<=C.height-B){Ft.bindFramebuffer(z.FRAMEBUFFER,Et);let Rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Rt),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),z.readPixels(O,W,X,B,Kt.convert(Vt),Kt.convert($t),0);let re=P!==null?At.get(P).__webglFramebuffer:null;Ft.bindFramebuffer(z.FRAMEBUFFER,re);let ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ed(z,ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(Rt),z.deleteSync(ve),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,W=0){C.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(C.image.width*X),rt=Math.floor(C.image.height*X),mt=O!==null?O.x:0,Et=O!==null?O.y:0;I.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,mt,Et,B,rt),Ft.unbindTexture()},this.copyTextureToTexture=function(C,O,W=null,X=null,B=0){C.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let rt,mt,Et,Ct,Vt,$t,Rt,re,ve,Me=C.isCompressedTexture?C.mipmaps[B]:C.image;W!==null?(rt=W.max.x-W.min.x,mt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Vt=W.min.y,$t=W.isBox3?W.min.z:0):(rt=Me.width,mt=Me.height,Et=Me.depth||1,Ct=0,Vt=0,$t=0),X!==null?(Rt=X.x,re=X.y,ve=X.z):(Rt=0,re=0,ve=0);let rn=Kt.convert(O.format),le=Kt.convert(O.type),It;O.isData3DTexture?(I.setTexture3D(O,0),It=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),It=z.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),It=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Wn=z.getParameter(z.UNPACK_ROW_LENGTH),ce=z.getParameter(z.UNPACK_IMAGE_HEIGHT),wn=z.getParameter(z.UNPACK_SKIP_PIXELS),Yi=z.getParameter(z.UNPACK_SKIP_ROWS),hn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),z.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,$t);let Bs=C.isDataArrayTexture||C.isData3DTexture,be=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Dn=At.get(C),ks=At.get(O),vn=At.get(Dn.__renderTarget),ci=At.get(ks.__renderTarget);Ft.bindFramebuffer(z.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let hi=0;hi<Et;hi++)Bs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(C).__webglTexture,B,$t+hi),C.isDepthTexture?(be&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(O).__webglTexture,B,ve+hi),z.blitFramebuffer(Ct,Vt,rt,mt,Rt,re,rt,mt,z.DEPTH_BUFFER_BIT,z.NEAREST)):be?z.copyTexSubImage3D(It,B,Rt,re,ve+hi,Ct,Vt,rt,mt):z.copyTexSubImage2D(It,B,Rt,re,ve+hi,Ct,Vt,rt,mt);Ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else be?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(It,B,Rt,re,ve,rt,mt,Et,rn,le,Me.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(It,B,Rt,re,ve,rt,mt,Et,rn,Me.data):z.texSubImage3D(It,B,Rt,re,ve,rt,mt,Et,rn,le,Me):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,B,Rt,re,rt,mt,rn,le,Me.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,B,Rt,re,Me.width,Me.height,rn,Me.data):z.texSubImage2D(z.TEXTURE_2D,B,Rt,re,rt,mt,rn,le,Me);z.pixelStorei(z.UNPACK_ROW_LENGTH,Wn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ce),z.pixelStorei(z.UNPACK_SKIP_PIXELS,wn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,hn),B===0&&O.generateMipmaps&&z.generateMipmap(It),Ft.unbindTexture()},this.copyTextureToTexture3D=function(C,O,W=null,X=null,B=0){return C.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],O=arguments[3],B=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,W,X,B)},this.initRenderTarget=function(C){At.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Ft.unbindTexture()},this.resetState=function(){S=0,E=0,P=null,Ft.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}},xa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fu=new L,du=new Se,pu=new Se,bx=new L,mu=new Ut,Yr=new L,Wo=new pn,gu=new Ut,Xo=new ys,va=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yr),this.boundingBox.expandByPoint(Yr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yr),this.boundingSphere.expandByPoint(Yr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(s),t.ray.intersectsSphere(Wo)!==!1&&(gu.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(gu),!(this.boundingBox!==null&&Xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;du.fromBufferAttribute(s.attributes.skinIndex,t),pu.fromBufferAttribute(s.attributes.skinWeight,t),fu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=pu.getComponent(r);if(a!==0){let o=du.getComponent(r);mu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(bx.copy(fu).applyMatrix4(mu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ar=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},yi=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=dn,h=dn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xu=new Ut,Sx=new Ut,_a=class i{constructor(t=[],e=[]){this.uuid=Es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Sx;xu.multiplyMatrices(o,e[r]),xu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new yi(e,t,t,on,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ts=class extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new Ut,vu=new Ut,$r=[],_u=new Bn,wx=new Ut,qs=new Qt,Ys=new pn,Mn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),_u.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ys.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),vu.multiplyMatrices(n,ls),qs.matrixWorld=vu,qs.raycast(t,$r);for(let a=0,o=$r.length;a<o;a++){let l=$r[a];l.instanceId=r,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(s*this.count),s,this.count,Cc,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var or=class extends ii{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ya=new L,Ma=new L,yu=new Ut,$s=new ys,Zr=new pn,qo=new L,Mu=new L,Jl=class extends We{constructor(t=new he,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ya.fromBufferAttribute(e,s-1),Ma.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ya.distanceTo(Ma);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;yu.copy(s).invert(),$s.copy(t.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),_=Jr(this,t,$s,l,p,v);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Jr(this,t,$s,l,x,g);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){let p=Jr(this,t,$s,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Jr(this,t,$s,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),Ma.fromBufferAttribute(a,r),e.distanceSqToSegment(ya,Ma,qo,Mu)>n)return;qo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qo);if(!(l<t.near||l>t.far))return{distance:l,point:Mu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var bu=new L,Su=new L,ba=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bu.fromBufferAttribute(e,s),Su.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bu.distanceTo(Su);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kl=class extends ii{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new Ut,jl=new ys,Kr=new pn,jr=new L,lr=class extends We{constructor(t=new he,e=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;wu.copy(s).invert(),jl.copy(t.ray).applyMatrix4(wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);jr.fromBufferAttribute(u,g),Tu(jr,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)jr.fromBufferAttribute(u,m),Tu(jr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,t,e,n,s,r,a){let o=jl.distanceSqToPoint(i);if(o<e){let l=new L;jl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var si=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new Ut;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},cr=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qr=new L,Yo=new Dc,$o=new Dc,Zo=new Dc,tc=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qr.subVectors(s[0],s[1]).add(s[0]),c=Qr);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Yo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),$o.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Zo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$o.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yo.calc(l),$o.calc(l),Zo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Au(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Tx(i,t){let e=1-i;return e*e*t}function Ax(i,t){return 2*(1-i)*i*t}function Ex(i,t){return i*i*t}function js(i,t,e,n){return Tx(i,t)+Ax(i,e)+Ex(i,n)}function Cx(i,t){let e=1-i;return e*e*e*t}function Rx(i,t){let e=1-i;return 3*e*e*i*t}function Px(i,t){return 3*(1-i)*i*i*t}function Ix(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return Cx(i,t)+Rx(i,e)+Px(i,n)+Ix(i,s)}var Sa=class extends bn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends bn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y),Qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends bn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends bn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends bn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(js(t,s.x,r.x,a.x),js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends bn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(js(t,s.x,r.x,a.x),js(t,s.y,r.y,a.y),js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Au(o,l.x,c.x,h.x,u.x),Au(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:tc,CubicBezierCurve:Sa,CubicBezierCurve3:ec,EllipseCurve:cr,LineCurve:wa,LineCurve3:nc,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:ic,SplineCurve:Aa}),sc=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Eu[s.type]().fromJSON(s))}return this}},rc=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wa(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ta(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Sa(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ac=class i extends he{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,f=new ot,d=new L,m=new L,x=new L,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=e;v++){let _=n+v*h*s,y=Math.sin(_),A=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*A,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);let E=l[3*S+0]*y,P=l[3*S+1],b=l[3*S+0]*A;c.push(E,P,b)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,A=y,S=y+t.length,E=y+t.length+1,P=y+1;r.push(A,S,P),r.push(E,P,S)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Mi=class i extends ac{constructor(t=1,e=1,n=4,s=8){let r=new rc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ea=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nn=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function v(){let y=new L,A=new L,S=0,E=(e-t)/n;for(let P=0;P<=r;P++){let b=[],M=P/r,R=M*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,N=D*l+o,H=Math.sin(N),k=Math.cos(N);A.x=R*H,A.y=-M*n+g,A.z=R*k,u.push(A.x,A.y,A.z),y.set(H,E,k).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),b.push(m++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let M=x[b][P],R=x[b+1][P],U=x[b+1][P+1],D=x[b][P+1];(t>0||b!==0)&&(h.push(M,R,D),S+=3),(e>0||b!==r-1)&&(h.push(R,U,D),S+=3)}c.addGroup(p,S,0),p+=S}function _(y){let A=m,S=new ot,E=new L,P=0,b=y===!0?t:e,M=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let R=m;for(let U=0;U<=s;U++){let N=U/s*l+o,H=Math.cos(N),k=Math.sin(N);E.x=b*k,E.y=g*M,E.z=b*H,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=H*.5+.5,S.y=k*.5*M+.5,d.push(S.x,S.y),m++}for(let U=0;U<s;U++){let D=A+U,N=R+U;y===!0?h.push(N,N+1,D):h.push(N+1,N,D),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oc=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new L,y=new L,A=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],y),d(e[S+2],A),l(_,y,A,v)}function l(v,_,y,A){let S=A+1,E=[];for(let P=0;P<=S;P++){E[P]=[];let b=v.clone().lerp(y,P/S),M=_.clone().lerp(y,P/S),R=S-P;for(let U=0;U<=R;U++)U===0&&P===S?E[P][U]=b:E[P][U]=b.clone().lerp(M,U/R)}for(let P=0;P<S;P++)for(let b=0;b<2*(S-P)-1;b++){let M=Math.floor(b/2);b%2===0?(f(E[P][M+1]),f(E[P+1][M]),f(E[P][M])):(f(E[P][M+1]),f(E[P+1][M+1]),f(E[P+1][M]))}}function c(v){let _=new L;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(y,1-A)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],A=a[v+4],S=Math.max(_,y,A),E=Math.min(_,y,A);S>.9&&E<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function m(){let v=new L,_=new L,y=new L,A=new L,S=new ot,E=new ot,P=new ot;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),A.copy(v).add(_).add(y).divideScalar(3);let R=g(A);x(S,M+0,v,R),x(E,M+2,_,R),x(P,M+4,y,R)}}function x(v,_,y,A){A<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ca=class i extends oc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ra=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let S=A/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],A=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&d.push(_,y,S),(p!==n-1||l<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var we=class extends ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ta(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-n;break;case _h:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*n-e;break;case _h:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[c+A]+_*a[l+A]+y*a[u+A];return r}},cc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},hc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Dl;var Bi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=oa;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Rn{};uc.prototype.ValueTypeName="color";var fc=class extends Rn{};fc.prototype.ValueTypeName="number";var dc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)me.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends Rn{InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Rn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=oa;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Rn{};pc.prototype.ValueTypeName="vector";var Cu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},mc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Dx=new mc,hr=class{constructor(t){this.manager=t!==void 0?t:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gc=class extends hr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Cu.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=sr("img");function l(){h(),Cu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Ia=class extends hr{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new gc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},xc=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Jo=new Ut,Ru=new L,Pu=new L,vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _c=class extends vc{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends xc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var La=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Da=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Iu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Iu(){return performance.now()}var Uc="\\[\\]\\.:\\/",Ux=new RegExp("["+Uc+"]","g"),Nc="[^"+Uc+"]",Nx="[^"+Uc.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",Nc),zx=/(WCOD+)?/.source.replace("WCOD",Nx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),kx=new RegExp("^"+Fx+zx+Ox+Bx+"$"),Vx=["material","materials","bones","map"],yc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=yc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Hx=new _i(-1,1,1,-1,0,1),Fc=class extends he{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}},Gx=new Fc,Si=class{constructor(t){this._mesh=new Qt(Gx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ps=class extends mn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cs.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Si(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pr=class extends mn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ba=class extends mn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ka=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ps(Oa),this.copyPass.material.blending=zn,this.clock=new Da}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pr!==void 0&&(a instanceof pr?n=!0:a instanceof Ba&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Va=class extends mn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _t}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var tf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Is=class i extends mn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new _t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,a,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Le(r,a,{type:sn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Le(r,a,{type:sn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=tf;this.highPassUniforms=Cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Oa;this.copyUniforms=Cs.clone(h.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:aa,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _t,this.oldClearAlpha=1,this.basic=new kn,this.fsQuad=new Si(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new _e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Is.BlurDirectionX=new ot(1,0);Is.BlurDirectionY=new ot(0,1);var Gt={uTime:{value:0},uSun:{value:new L(0,1,0)},uSunCol:{value:new _t},uFogSun:{value:new _t},uMask:{value:null},uNrm:{value:null},uNrmF:{value:null},uNoise:{value:null},uBump:{value:null},uS:{value:4096},uTreeY:{value:1500},uNight:{value:0},uCloud:{value:.4},uNear:{value:70},uRkD:{value:null},uRkN:{value:null},uSnN:{value:null},uRid:{value:new L},uWind:{value:.3}},Pn=Xt;Pn.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogV;
#endif`;Pn.fog_vertex=`#ifdef USE_FOG
vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;Pn.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSun;uniform vec3 uFogSun;
#endif`;Pn.fog_fragment=`#ifdef USE_FOG
{float fd=length(vFogV);vec3 fv=vFogV/fd;float hf=clamp(1.-fv.y*1.5,.35,1.4);
float ff=1.-exp(-pow(fd*fogDensity*hf,1.15));
gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,.75*pow(max(dot(fv,uSun),0.),6.)),ff);}
#endif`;Pn.lights_fragment_begin=Pn.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,`
 #if UNROLLED_LOOP_INDEX == 0 && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow){vec3 s0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;vec2 e0=abs(s0.xy-.5);float k0=smoothstep(.42,.49,max(e0.x,e0.y));float a0=1.,a1=1.;
 if(k0<1.)a0=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[0]);
 if(k0>0.)a1=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);
 directLight.color*=mix(a0,a1,k0);}
 #endif
`);function Ee(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Gt),t&&t(e),i.isMeshStandardMaterial&&(e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
{float rs=1.-roughnessFactor;gl_FragColor.a=clamp(rs*rs*mix(.55,1.,metalnessFactor)*smoothstep(.55,.3,roughnessFactor),0.,1.);}`))},i.customProgramCacheKey=()=>(t?t.toString():"")+JSON.stringify(i.defines||{}),i}var Vi=new Float32Array(65536);{let i=1234567;for(let t=0;t<65536;t++)i=i*1664525+1013904223>>>0,Vi[t]=i/4294967296}var ze=(i,t,e=0)=>Vi[i*73+e*151&255|(t*37+e*29+(i>>8)*17&255)<<8];function ri(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(n&255)<<8,c=(n+1&255)<<8;return(Vi[a|l]*(1-s)+Vi[o|l]*s)*(1-r)+(Vi[a|c]*(1-s)+Vi[o|c]*s)*r}var ye=(i,t=0,e=1)=>i<t?t:i>e?e:i,ef=(i,t,e)=>(e=ye((e-i)/(t-i)),e*e*(3-2*e));function nf(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let l=t<<o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*l,f=c/i*l,d=u|0,m=f|0,x=u-d,g=f-m;x=x*x*(3-2*x),g=g*g*(3-2*g);let p=(v,_)=>ze(v%l,_%l,n+o*7);s[c*i+h]+=r*((p(d,m)*(1-x)+p(d+1,m)*x)*(1-g)+(p(d,m+1)*(1-x)+p(d+1,m+1)*x)*g)}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function mr(i,t,e){let n=new yi(i,t,t,on);return n.wrapS=n.wrapT=xs,n.magFilter=yn,n.minFilter=Fn,n.generateMipmaps=!0,n.anisotropy=8,e&&(n.colorSpace=Ue),n.needsUpdate=!0,n}async function sf(){let i=new Ia,t=async(e,n)=>{let s=await i.loadAsync("tex/"+e);return s.wrapS=s.wrapT=xs,s.anisotropy=8,s.colorSpace=n?Ue:Nn,s};[Gt.uRkD.value,Gt.uRkN.value,Gt.uSnN.value]=await Promise.all([t("rock_d.webp",1),t("rock_n.webp"),t("snow_n.webp")])}function rf(i){i&&(Pn.shadowmap_pars_fragment=Pn.shadowmap_pars_fragment.replace(/#endif\s*$/,`
float pcss(sampler2D m,vec2 ms,float bias,vec4 c){vec3 s=c.xyz/c.w;s.z+=bias;if(s.z>1.||s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;float a0=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float bs=0.,bn=0.;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*.011,a=float(i)*2.39996+a0;float d=unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r));if(d<s.z){bs+=d;bn+=1.;}}float w=bn<.5?1.1/ms.x:clamp((s.z-bs/bn)*419.*.022/68.,1.1/ms.x,.012),o=0.;for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/float(${i}))*w,a=float(i)*2.39996+a0;o+=step(s.z,unpackRGBAToDepth(texture2D(m,s.xy+vec2(cos(a),sin(a))*r)));}return o/float(${i});}
#endif`),Pn.lights_fragment_begin=Pn.lights_fragment_begin.replace(/a0=getShadow\([^;]*;/,"a0=pcss(directionalShadowMap[0],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowBias,vDirectionalShadowCoord[0]);"))}var af=null;function of(){let t=nf(256,4,6,1),e=nf(256,8,5,9),n=new Uint8Array(256*256*4),s=new Uint8Array(256*256*4);af=[t.map(r=>ye((r-.5)*1.9+.5)),e.map(r=>ye((r-.5)*1.8+.5))];for(let r=0;r<256*256;r++){n[r*4]=ye((t[r]-.5)*1.9+.5)*255,n[r*4+1]=ye((e[r]-.5)*1.8+.5)*255,n[r*4+2]=Vi[r%65536]*255,n[r*4+3]=(1-Math.abs(t[r]*2-1)*2.2>0?1-Math.abs(t[r]*2-1)*2.2:0)*255;let a=r%256,o=r/256|0,l=9,c=(e[o*256+(a+1)%256]-e[o*256+(a+256-1)%256])*l,h=(e[(o+1)%256*256+a]-e[(o+256-1)%256*256+a])*l;s[r*4]=ye(.5+c*.5)*255,s[r*4+1]=ye(.5+h*.5)*255,s[r*4+2]=e[r]*255,s[r*4+3]=255}Gt.uNoise.value=mr(n,256),Gt.uBump.value=mr(s,256)}var Wx=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
float gBake,gGl,gSky,gBo,gAO;uniform sampler2D uRkD,uRkN,uSnN;uniform float uCloud;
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
 wn=normalize(texture2D(uNrmF,vW.xz/49152.+.5).xyz*2.-1.);vec3 bn=wn;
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
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.15,.20)*uSunCol*.12*(1.-clamp(lit*2.,0.,1.))*(1.-uNight);}`),i.fragmentShader=i.fragmentShader.replace("uniform vec3 uSun;uniform vec3 uFogSun;","").replace("#include <fog_pars_fragment>",Pn.fog_pars_fragment.replace("uniform vec3 uSun;","")).replace("varying vec3 vW;uniform","varying vec3 vW;uniform vec3 uSun;uniform")},zc=i=>{let t=new we({roughness:.65,metalness:0});return t.defines={STANDARD:"",...i},Ee(t,Wx)},Ha=class{constructor(t,e){this.scene=t,this.q=e,this.g=new Ge,t.add(this.g),this.mat=zc({}),this.kmat=zc({KICK:1}),this.kmat.side=Ie,this.fmat=zc({FAR:1}),this.nodes=new Map,this.queue=[],this.makeIndex()}makeIndex(){let e=[];for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=r*33+a,l=o+1,c=o+33,h=c+1;e.push(o,c,l,l,c,h)}let n=[];for(let r=0;r<32;r++)n.push(r);for(let r=0;r<32;r++)n.push(r*33+32);for(let r=32;r>0;r--)n.push(1056+r);for(let r=32;r>0;r--)n.push(r*33);this.ring=n;let s=1089;for(let r=0;r<128;r++){let a=n[r],o=n[(r+1)%128],l=s+r,c=s+(r+1)%128;e.push(a,o,l,o,c,l)}this.index=new oe(new Uint16Array(e),1)}async load(t,e){let[n,s]=await Promise.all([fetch(`data/${t}.json`).then(p=>p.json()),fetch(`data/${t}.bin`).then(p=>p.arrayBuffer())]);e&&e(.35);let r=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());e&&e(.5),this.clear(),Object.assign(this,n),this.id=t;for(let p of this.routes){let v=[];this.each(p.p,8,(_,y)=>{let A=v[v.length-1];(!A||Math.hypot(_-A[0],y-A[1])>3)&&v.push([_,y])}),v.push(p.p[p.p.length-1]),p.p=v}let a=this.N,o=a*a,l=this.FN**2,c=(p,v,_,y)=>{let A=new Float32Array(v*v),S=(y-_)/65535;for(let E=0;E<v;E++){let P=0;for(let b=0;b<v;b++){let M=E*v+b;P=P+(r[p+M]|r[p+v*v+M]<<8)&65535,A[M]=_+P*S}}return A};this.H=c(0,a,this.lo,this.hi),this.F=c(2*o,this.FN,this.flo,this.fhi);let h=2*o+2*l;this.mp=r.slice(h,h+o),this.mf=r.slice(h+o,h+2*o),this.mg=r.slice(h+2*o,h+3*o),this.noise=af,this.k=(a-1)/this.S,this.hd=this.S/2,this.clr=new Uint8Array(o);for(let p of this.routes)this.each(p.p,3,(v,_)=>this.mark(v,_,7));for(let p of this.b)this.mark(p[0],p[1],Math.max(p[2],p[3])*.6+3);for(let p of this.lifts)this.each(p.p,4,(v,_)=>this.mark(v,_,7));let u=new Uint8Array(o*4),f=new Uint8Array(o*4),d=this.H;for(let p=0;p<a;p++)for(let v=0;v<a;v++){let _=p*a+v,y=v?_-1:_,A=v<a-1?_+1:_,S=p?_-a:_,E=p<a-1?_+a:_,P=(d[y]-d[A])/8,b=(d[S]-d[E])/8,M=1/Math.hypot(P,1,b);f[_*4]=(P*M*.5+.5)*255,f[_*4+1]=(M*.5+.5)*255,f[_*4+2]=(b*M*.5+.5)*255,f[_*4+3]=255,u[_*4]=this.mp[_],u[_*4+1]=this.clr[_]?this.mf[_]*.25:this.mf[_],u[_*4+2]=this.mg[_],u[_*4+3]=255}this.M=u,this.Qd=f;let m=mr(u,a),x=mr(f,a);m.wrapS=m.wrapT=x.wrapS=x.wrapT=jn,Gt.uMask.value?.dispose(),Gt.uNrm.value?.dispose(),Gt.uMask.value=m,Gt.uNrm.value=x,Gt.uS.value=this.S;let g=[];for(let p=0;p<o;p+=37)this.mf[p]>128&&g.push(d[p]);g.sort((p,v)=>p-v),Gt.uTreeY.value=g.length>50?g[g.length*.97|0]:this.lo-500,e&&e(.6);for(let p of this.routes){let v=p.p.map(P=>this.spl(d,a,(P[0]+this.hd)*this.k,(P[1]+this.hd)*this.k)),_=[0];for(let P=1;P<p.p.length;P++)_.push(_[P-1]+Math.hypot(p.p[P][0]-p.p[P-1][0],p.p[P][1]-p.p[P-1][1]));let y=[0];for(let P=1;P<v.length;P++){let b=v[P-1]-v[P],M=_[P]-_[P-1];y.push(y[P-1]+Math.min(b,M*.5)-M*.085)}let A=-1e9,S=0,E=v.length-1;for(let P=0;P<v.length-20;P+=2)for(let b=P+20;b<v.length;b+=2){let M=_[b]-_[P];if(M>2600)break;let R=(y[b]-y[P])*(P<4?1.12:1)+Math.min(M,1500)*.05;R>A&&(A=R,S=P,E=b)}p.p=p.p.slice(S,E+1),p.l=Math.round(_[E]-_[S]),p.dr=Math.round(v[S]-v[E])}this.features=[],this.rails=[],this.placeFeatures(),this.buildFeatures(),this.buildFar(),this.buildVillage(),this.buildLifts(),this.cells=new Map,e&&e(.7)}clear(){for(let e of this.nodes.values())e.mesh?.geometry.dispose();this.nodes.clear(),this.queue=[];let t=[...this.g.children];for(let e of t)this.g.remove(e),e.traverse?.(n=>{n.geometry&&!n.userData.keep&&n.geometry.dispose()})}each(t,e,n){for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=Math.hypot(o-r,l-a),h=Math.ceil(c/e);for(let u=0;u<h;u++)n(r+(o-r)*u/h,a+(l-a)*u/h)}}mark(t,e,n){let s=this.N,r=this.S/s,a=Math.floor((t-n+this.hd)/r),o=Math.floor((t+n+this.hd)/r),l=Math.floor((e-n+this.hd)/r),c=Math.floor((e+n+this.hd)/r);for(let h=Math.max(0,l);h<=Math.min(s-1,c);h++)for(let u=Math.max(0,a);u<=Math.min(s-1,o);u++)this.clr[h*s+u]=1}samp(t,e,n){let s=this.N,r=ye((e/this.S+.5)*s-.5,0,s-1.001),a=ye((n/this.S+.5)*s-.5,0,s-1.001),o=r|0,l=a|0,c=r-o,h=a-l,u=l*s+o;return((t[u]*(1-c)+t[u+1]*c)*(1-h)+(t[u+s]*(1-c)+t[u+s+1]*c)*h)/255}piste(t,e){return ef(.25,.6,this.samp(this.mp,t,e))}spl(t,e,n,s){n=ye(n,1,e-2.001),s=ye(s,1,e-2.001);let r=n|0,a=s|0,o=n-r,l=s-a,c=1-o,h=1-l,u=c*c*c/6,f=(3*o*o*o-6*o*o+4)/6,d=o*o*o/6,m=1-u-f-d,x=h*h*h/6,g=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,v=1-x-g-p,_=(a-1)*e+r-1,y=A=>t[A]*u+t[A+1]*f+t[A+2]*m+t[Math.min(A+3,t.length-1)]*d;return y(_)*x+y(_+e)*g+y(_+2*e)*v+y(Math.min(_+3*e,t.length-4))*p}base(t,e){let n=this.piste(t,e),s=n*(ri(t/9,e/9)-.5)*.1;return n<1&&(s+=(1-n)*((ri(t/23,e/23)-.5)*1.5+(ri(t/7,e/7)-.5)*.42+(ri(t/2.7,e/2.7)-.5)*.09)),this.spl(this.H,this.N,(t+this.hd)*this.k,(e+this.hd)*this.k)+s}kick(t,e,n){let s=e-t.x,r=n-t.z,a=s*t.s+r*t.c;if(a<0||a>t.L)return 0;let o=Math.abs(s*t.c-r*t.s);return o>t.w/2+.7?0:t.h*Math.pow(a/t.L,1.9)*(1-ef(t.w/2,t.w/2+.7,o))}height(t,e){let n=this.base(t,e);for(let s of this.features){let r=t-s.x,a=e-s.z;r*r+a*a<400&&(n+=this.kick(s,t,e))}return n}grad(t,e,n=3){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}placeFeatures(){let t=0,e=[];for(let n of this.routes){let s=0,r=90,a=null;this.each(n.p,2,(o,l)=>{a&&(s+=Math.hypot(o-a[0],l-a[1]));let c=a;if(a=[o,l],!c||s<r||s>n.l-120)return;let[h,u]=this.grad(o,l,7),f=Math.hypot(h,u);if(f<.11||f>.62)return;let d=-h/f,m=-u/f,x=o-c[0],g=l-c[1],p=Math.hypot(x,g)||1;if((d*x+m*g)/p<.72)return;d=d*.6+x/p*.4,m=m*.6+g/p*.4;let v=Math.hypot(d,m);if(d/=v,m/=v,e.some(E=>Math.hypot(E[0]-o,E[1]-l)<60))return;let _=t++%5,y=(t%2?1:-1)*(_==1||_==3?3.5:4.5),A=o+m*y,S=l-d*y;if(!this.b.some(E=>Math.hypot(E[0]-A,E[1]-S)<30)){e.push([o,l]);for(let E=-10;E<65;E+=4)this.mark(A+d*E,S+m*E,6);if(_==1||_==3){let E=_==1?14:18,P=.75,b=[A,this.base(A,S)+P,S],M=A+d*E,R=S+m*E,U=[M,this.base(M,R)+P,R],D=0;for(let N=1;N<8;N++){let H=N/8;D=Math.max(D,this.base(A+d*E*H,S+m*E*H)+.35-(b[1]+(U[1]-b[1])*H))}b[1]+=D,U[1]+=D,this.rails.push({a:b,b:U,len:Math.hypot(U[0]-b[0],U[1]-b[1],U[2]-b[2]),type:_==1?"rail":Gt.uTreeY.value>this.base(A,S)?"log":"box"}),this.features.push({x:A-d*5.2,z:S-m*5.2,s:d,c:m,L:4,w:2.6,h:.75+D*.6})}else{let E=_==4,P=E?12:8.5;this.features.push({x:A,z:S,s:d,c:m,L:P,w:E?7:5,h:ye(P*(f*.5+(E?.17:.13)),1.1,4.6),big:E})}r=s+(_==0?95:125)+ze(t,7)*60}})}}buildFeatures(){let t=[],e=[],n=[],s=[];for(let x of this.features){let g=Math.ceil(x.L/.35),p=Math.ceil((x.w+1.4)/.35),v=t.length/3,_=(A,S)=>{let E=x.x+x.s*A+x.c*S,P=x.z+x.c*A-x.s*S;return[E,this.base(E,P)+this.kick(x,E,P)+.03,P]};for(let A=0;A<=g;A++)for(let S=0;S<=p;S++){let E=A/g*x.L*.9999,P=(S/p-.5)*(x.w+1.4),b=_(E,P),M=_(Math.max(0,E-.2),P),R=_(E,P+.1),U=_(E,P-.1),D=new L(b[0]-M[0],b[1]-M[1],b[2]-M[2]);E<.2&&D.set(x.s,0,x.c);let N=new L(R[0]-U[0],R[1]-U[1],R[2]-U[2]),H=D.cross(N).normalize();H.y<0&&H.negate(),(S==0||S==p||A==0)&&(b[1]-=.25),t.push(...b),e.push(H.x,H.y,H.z);let k=x.w/2-Math.abs(P);n.push(E>x.L-.6&&k>-.1?1:k>.1&&k<.5&&E>x.L*.3?.8:0)}for(let A=0;A<g;A++)for(let S=0;S<p;S++){let E=v+A*(p+1)+S,P=E+1,b=E+p+1,M=b+1;s.push(E,b,P,P,b,M)}let y=t.length/3;for(let A=0;A<=p;A++){let S=(A/p-.5)*(x.w+1.4),E=_(x.L*.9999,S),P=[E[0]+x.s*.35,this.base(E[0]+x.s*.35,E[2]+x.c*.35)-.4,E[2]+x.c*.35];t.push(...E,...P),e.push(x.s,.2,x.c,x.s,.2,x.c),n.push(0,0)}for(let A=0;A<p;A++){let S=y+A*2;s.push(S,S+1,S+2,S+2,S+1,S+3)}}let r=new he;r.setAttribute("position",new Ot(t,3)),r.setAttribute("normal",new Ot(e,3)),r.setAttribute("dye",new Ot(n,1)),r.setIndex(s);let a=new Qt(r,this.kmat);a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.g.add(a);let o=Ee(new we({color:10134445,metalness:.95,roughness:.22})),l=Ee(new we({color:14168607,roughness:.35})),c=Ee(new we({color:5913638,roughness:.9})),h=Ee(new we({color:1094601,roughness:.25,metalness:.1})),u=new L,f=new me,d=new L(0,1,0),m=new L(0,0,1);for(let x of this.rails){let g=new L(...x.a),p=new L(...x.b);u.subVectors(p,g).normalize();let v=(y,A)=>{let S=new Qt(y,A);return S.castShadow=S.receiveShadow=!0,this.g.add(S),S},_;x.type=="rail"?(_=v(new nn(.045,.045,x.len,12),o),_.quaternion.setFromUnitVectors(d,u),_.position.copy(g).lerp(p,.5),_.position.y-=.045):x.type=="log"?(_=v(new nn(.17,.21,x.len,12),c),_.quaternion.setFromUnitVectors(d,u),_.position.copy(g).lerp(p,.5),_.position.y-=.18):(_=v(new en(.55,.16,x.len),h),_.position.copy(g).lerp(p,.5),_.lookAt(p.clone().add(new L(0,-.08,0))),_.position.y-=.08);for(let y=0;y<=3;y++){let A=g.clone().lerp(p,.06+y*.293),S=A.y-this.base(A.x,A.z)+.5;v(new nn(.05,.05,S,8),x.type=="log"?c:l).position.set(A.x,A.y-.1-S/2,A.z)}}}farH(t,e){let n=this.FS,s=this.FN,r=(t/n+.5)*s-.5,a=(e/n+.5)*s-.5,o=ye(Math.floor(r),0,s-2),l=ye(Math.floor(a),0,s-2),c=ye(r-o),h=ye(a-l),u=this.F,f=l*s+o,d=u[f],m=u[f+1],x=u[f+s],g=u[f+s+1],p=(d*(1-c)+m*c)*(1-h)+(x*(1-c)+g*c)*h,v=this.spl(u,s,r,a)*.45+p*.55,_=Math.min(1,Math.hypot(m-d,x-d)/96*1.15),y=(A,S)=>1-Math.abs(ri(t/A+S,e/A-S)*2-1);return v+_*_*((y(310,3)-.5)*95+(y(140,9)-.5)*52*y(310,3)+(y(63,1)-.5)*20)}buildFar(){let t=this.FS,e=this.q.farn,n=new Vn(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=t/e,a=this.hd;for(let f=0;f<s.count;f++){let d=s.getX(f),m=s.getZ(f),x=Math.max(Math.abs(d),Math.abs(m)),g;x<a-10?g=this.spl(this.H,this.N,(d+a)*this.k,(m+a)*this.k)-90-r*.6:(g=this.farH(d,m),x<a+r*1.3&&(g=Math.min(g,this.base(ye(d,5-a,a-5),ye(m,5-a,a-5)))-10)),s.setY(f,g)}n.computeVertexNormals();let o=new Qt(n,this.fmat);o.frustumCulled=!1,this.g.add(o);let l=1024,c=new Float32Array(l*l),h=new Uint8Array(l*l*4),u=t/l;for(let f=0;f<l;f++)for(let d=0;d<l;d++)c[f*l+d]=this.farH((d+.5)*u-t/2,(f+.5)*u-t/2);for(let f=0;f<l;f++)for(let d=0;d<l;d++){let m=f*l+d,x=c[d?m-1:m],g=c[d<l-1?m+1:m],p=c[f?m-l:m],v=c[f<l-1?m+l:m],_=(x-g)/(2*u)*1.15,y=(p-v)/(2*u)*1.15,A=1/Math.hypot(_,1,y);h[m*4]=(_*A*.5+.5)*255,h[m*4+1]=(A*.5+.5)*255,h[m*4+2]=(y*A*.5+.5)*255,h[m*4+3]=255}Gt.uNrmF.value?.dispose(),Gt.uNrmF.value=mr(h,l)}build(t){let n=t.size/32,s=new Float32Array(1217*3),r=new Float32Array(s.length),a=35,o=new Float32Array(a*a);for(let f=0;f<a;f++)for(let d=0;d<a;d++)o[f*a+d]=this.base(t.x+(d-1)*n,t.z+(f-1)*n);let l=o[a+1];for(let f=0;f<33;f++)for(let d=0;d<33;d++){let m=(f*33+d)*3,x=(f+1)*a+d+1;s[m]=d*n,s[m+1]=o[x]-l,s[m+2]=f*n;let g=o[x-1]-o[x+1],p=o[x-a]-o[x+a],v=1/Math.hypot(g,2*n,p);r[m]=g*v,r[m+1]=2*n*v,r[m+2]=p*v}let c=t.size*.05+1;this.ring.forEach((f,d)=>{let m=(1089+d)*3;for(let x=0;x<3;x++)s[m+x]=s[f*3+x],r[m+x]=r[f*3+x];s[m+1]-=c});let h=new he;h.setAttribute("position",new oe(s,3)),h.setAttribute("normal",new oe(r,3)),h.setIndex(this.index),h.computeBoundingSphere();let u=new Qt(h,this.mat);u.position.set(t.x,l,t.z),u.receiveShadow=!0,u.castShadow=t.size<=64,u.updateMatrixWorld(),u.matrixAutoUpdate=!1,u.visible=!1,t.mesh=u,this.g.add(u)}node(t,e,n){let s=t*1048576+e*1024+n,r=this.nodes.get(s);if(!r){let a=this.S/(1<<t);r={k:s,l:t,i:e,j:n,size:a,x:-this.hd+e*a,z:-this.hd+n*a,mesh:null,t:0,q:!1},this.nodes.set(s,r)}return r.t=this.tick,r}update(t,e=2.5){this.tick=(this.tick||0)+1;let n=this.q.lod;for(let a of this.nodes.values())a.mesh&&(a.mesh.visible=!1);let s=[],r=a=>{let o=Math.max(0,Math.hypot(a.x+a.size/2-t.x,a.z+a.size/2-t.z)-a.size*.7);if(a.l<7&&o<a.size*n){let c=[this.node(a.l+1,a.i*2,a.j*2),this.node(a.l+1,a.i*2+1,a.j*2),this.node(a.l+1,a.i*2,a.j*2+1),this.node(a.l+1,a.i*2+1,a.j*2+1)],h=!0;for(let u of c)u.mesh||(h=!1,s.push([o,u]));if(h||e>1e3){for(let u of c)r(u);return}}a.mesh||this.build(a),a.mesh.visible=!0};for(let a=0;a<4;a++)for(let o=0;o<4;o++)r(this.node(2,a,o));if(s.length){s.sort((o,l)=>o[0]-l[0]);let a=performance.now();for(let[,o]of s)if(o.mesh||this.build(o),performance.now()-a>e)break}if(this.nodes.size>900)for(let[a,o]of this.nodes)this.tick-o.t>240&&(o.mesh&&(o.mesh.geometry.dispose(),this.g.remove(o.mesh)),this.nodes.delete(a));this.updateTrees(t),this.updateLifts()}warm(t){for(let e=0;e<8;e++)this.update(t,1e9)}bakeSun(t){let e=this.N,n=this.H,s=this.M,r=t.x,a=t.z,o=Math.hypot(r,a)||.001,l=t.y/o,c=r/o,h=a/o,u=this.S/e,f=new Float32Array(512*512);for(let d=0;d<512;d++)for(let m=0;m<512;m++){let x=m*2+.5,g=d*2+.5,p=n[(g|0)*e+(x|0)]+1.5,v=1,_=3;for(;_<420;){let y=x+c*_,A=g+h*_;if(y<0||A<0||y>=e||A>=e)break;let S=p+_*u*l-n[(A|0)*e+(y|0)];if(S<0&&(v=Math.min(v,ye(1+S/(_*u*.035+2))),v<=0))break;_*=1.13}f[d*512+m]=v}this.sh=f,this.traceGI();for(let d=0;d<e;d++)for(let m=0;m<e;m++){let x=ye(m/2-.25,0,510.9),g=ye(d/2-.25,0,510.9),p=x|0,v=g|0,_=x-p,y=g-v,A=v*512+p;s[(d*e+m)*4+3]=255*((f[A]*(1-_)+f[A+1]*_)*(1-y)+(f[A+512]*(1-_)+f[A+513]*_)*y)}Gt.uMask.value.needsUpdate=!0}traceGI(){let t=this.q.gi,e=this.N,n=this.H,s=this.sh,r=this.Qd,a=e/t,o=this.S/e,l=new Float32Array(t*t),c=new Float32Array(t*t),h=[];for(let f=0;f<8;f++)h.push([Math.cos(f*.7854+.2),Math.sin(f*.7854+.2)]);for(let f=0;f<t;f++)for(let d=0;d<t;d++){let m=(d+.5)*a,x=(f+.5)*a,g=n[(x|0)*e+(m|0)]+1,p=0,v=0;for(let[_,y]of h){let A=0,S=0,E=0;for(let b=2.5;b<170;b*=1.55){let M=m+_*b,R=x+y*b;if(M<0||R<0||M>=e||R>=e)break;let U=(n[(R|0)*e+(M|0)]-g)/(b*o);U>A&&(A=U,S=M,E=R)}let P=A*A/(1+A*A);p+=1-P,P>0&&(v+=P*s[(E>>1)*512+(S>>1)])}l[f*t+d]=p/8,c[f*t+d]=v/8}let u=(f,d,m)=>{let x=ye(d/a-.5,0,t-1.001),g=ye(m/a-.5,0,t-1.001),p=x|0,v=g|0,_=x-p,y=g-v,A=v*t+p;return(f[A]*(1-_)+f[A+1]*_)*(1-y)+(f[A+t]*(1-_)+f[A+t+1]*_)*y};for(let f=0;f<e;f++)for(let d=0;d<e;d++){let m=(f*e+d)*4;r[m+1]=Math.min(255,u(c,d,f)*255*1.6),r[m+3]=u(l,d,f)*255}Gt.uNrm.value.needsUpdate=!0}initTrees(t){let e=()=>{let R=document.createElement("canvas");return R.width=R.height=256,R},n=e(),s=n.getContext("2d");s.lineCap="round";let r=(()=>{let R=77;return()=>(R=R*16807%2147483647)/2147483647})(),a=(R,U,D,N,H)=>{s.strokeStyle=`rgb(${18+H*26},${34+H*38},${26+H*22})`,s.lineWidth=1.7,s.beginPath(),s.moveTo(R,U),s.lineTo(R+Math.cos(D)*N,U+Math.sin(D)*N),s.stroke()},o=(R,U,D,N)=>{s.strokeStyle="#2b2118",s.lineWidth=2,s.beginPath(),s.moveTo(R,U),s.lineTo(R+Math.cos(D)*N,U+Math.sin(D)*N),s.stroke();for(let H=0;H<N;H+=1.5){let k=R+Math.cos(D)*H,Z=U+Math.sin(D)*H;for(let V of[-1,1])a(k,Z,D+V*(.75+r()*.4),7+r()*6,r())}};s.strokeStyle="#33261a",s.lineWidth=5,s.beginPath(),s.moveTo(128,254),s.lineTo(128,16),s.stroke();for(let R=246;R>14;R-=11)for(let U of[-1,1]){let D=Math.min(112,(R+8)*.62)*(.75+r()*.3)*(R>215?.6:1);o(128,R,-Math.PI/2+U*(.95+r()*.15),D)}s.globalCompositeOperation="source-atop";for(let R=0;R<420;R++){let U=r()*256,D=r()*256,N=4+r()*13,H=s.createRadialGradient(U,D,0,U,D,N);H.addColorStop(0,`rgba(236,243,250,${.55+r()*.4})`),H.addColorStop(1,"rgba(236,243,250,0)"),s.fillStyle=H,s.fillRect(U-N,D-N,2*N,2*N)}let l=new si(n);l.colorSpace=Ue,l.anisotropy=8;let c=[],h=[],u=[],f=[],d=[],m=(R,U,D,N,H,k,Z)=>{let V=c.length/3;for(let et of[R,U,D,N])c.push(et.x,et.y,et.z);for(let et=0;et<4;et++)h.push(H[et].x,H[et].y,H[et].z),f.push(...Z);u.push(...k),d.push(V,V+1,V+2,V+2,V+1,V+3)},x=(R,U,D)=>new L(R,U,D);for(let R=0;R<6;R++){let U=R/6*6.283,D=(R+1)/6*6.283,N=.016;m(x(Math.cos(U)*N,-.08,Math.sin(U)*N),x(Math.cos(D)*N,-.08,Math.sin(D)*N),x(Math.cos(U)*.003,.96,Math.sin(U)*.003),x(Math.cos(D)*.003,.96,Math.sin(D)*.003),[x(Math.cos(U),0,Math.sin(U)),x(Math.cos(D),0,Math.sin(D)),x(Math.cos(U),0,Math.sin(U)),x(Math.cos(D),0,Math.sin(D))],[.49,.02,.51,.02,.49,.5,.51,.5],[.45,.33,.25])}let g=21;for(let R=0;R<g;R++){let U=R/(g-1),D=.09+U*.86,N=(.205*Math.pow(1-U,.8)+.022)*(.88+r()*.24),H=Math.round(9-U*4);for(let k=0;k<H;k++){let Z=(k+r()*.5)/H*6.283+R*2.4,V=Math.cos(Z),et=Math.sin(Z),ut=N*.5,wt=N*(.42-U*.55),Nt=N*(.85+r()*.3),Wt=-et*ut,Y=V*ut,nt=(r()-.5)*.03,Mt=x(V*.004,D,et*.004),lt=x(V*Nt*.55,D-wt*.35,et*Nt*.55),Dt=x(V*Nt,D-wt,et*Nt),ct=x(Wt,nt,Y),xt=x(V*.4,.8,et*.4).normalize(),vt=x(V*.75,.6,et*.75).normalize(),at=.5+.5*U,Ht=[at*.55,at*.55,at*.55],z=x(0,-ut*.38,0),qe=(At,I)=>[At.clone().addScaledVector(ct,I).add(z.clone().multiplyScalar(I)),At.clone(),At.clone().addScaledVector(ct,-I).add(z.clone().multiplyScalar(I))],te=qe(Mt,.8),ee=qe(lt,1),Ft=qe(Dt,.9),pe=c.length/3;[[te,0,xt,Ht],[ee,.5,vt,[.85*at+.15,.85*at+.15,.85*at+.15]],[Ft,1,vt,[1.15,1.15,1.15]]].forEach(([At,I,T,G])=>At.forEach((K,tt)=>{c.push(K.x,K.y,K.z),h.push(T.x,T.y,T.z),u.push(tt/2,I),f.push(...G)}));for(let At=0;At<2;At++)for(let I=0;I<2;I++){let T=pe+At*3+I;d.push(T,T+3,T+1,T+1,T+3,T+4)}}}let p=new he;p.setAttribute("position",new Ot(c,3)),p.setAttribute("normal",new Ot(h,3)),p.setAttribute("uv",new Ot(u,2)),p.setAttribute("color",new Ot(f,3)),p.setIndex(d);let v=256,_=new Le(v,v*2,{generateMipmaps:!0,minFilter:Fn}),y=new Oi,A=new kn({map:l,vertexColors:!0,alphaTest:.3,side:Ie}),S=new Qt(p,A);y.add(S);let E=new _i(-.26,.26,1,-.02,.1,10);E.position.z=5;let P=t.getClearColor(new _t),b=t.getClearAlpha();t.setClearColor(2767412,0),t.setRenderTarget(_),t.clear(),t.render(y,E),t.setRenderTarget(null),t.setClearColor(P,b),this.nearMat=Ee(new we({map:l,vertexColors:!0,alphaTest:.38,side:Ie,roughness:.85}),R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float w=sin(uTime*1.3+ip.x*.1+ip.z*.07)+.4*sin(uTime*3.1+position.y*9.+ip.x);transformed.x+=w*position.y*position.y*.012*uWind;}`).replace("#include <project_vertex>","#include <project_vertex>"),R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<ld)discard;}").replace("#include <common>",`#include <common>
uniform float uNear;`)}),this.near=new Mn(p,this.nearMat,this.q.near),this.near.castShadow=!0,this.near.receiveShadow=!0,this.near.frustumCulled=!1,this.near.userData.keep=1,this.near.customDepthMaterial=new ws({depthPacking:Na,map:l,alphaTest:.38,side:Ie});let M=new Vn(1,1,1,1);this.pg=M,this.bbMat=Ee(new we({map:_.texture,alphaTest:.33,roughness:.9,side:Ie}),R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform float uNear;uniform sampler2D uMask;uniform float uS;varying float vB;`).replace("#include <beginnormal_vertex>","vec3 toC=normalize(vec3(cameraPosition.x-ins.x,0.,cameraPosition.z-ins.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 objectNormal=normalize(toC*.55+vec3(0.,.55,0.)+rt*position.x*1.7);").replace("#include <begin_vertex>","float td=distance(cameraPosition.xz,ins.xz);vec3 transformed=td<uNear-16.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;vB=texture2D(uMask,ins.xz/uS+.5).a;"),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;uniform float uNear;`).replace("#include <clipping_planes_fragment>","{float ld=smoothstep(uNear-14.,uNear,length(vFogV.xz));if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=ld)discard;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vB*(.45+.55*vMapUv.y);reflectedLight.indirectDiffuse*=.6+.4*vMapUv.y;reflectedLight.directSpecular*=0.;`)}),this.bbD=new ws({depthPacking:Na,map:_.texture,alphaTest:.33,side:Ie}),this.bbD.onBeforeCompile=R=>{Object.assign(R.uniforms,Gt),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ins;uniform vec3 uRid,uSun;uniform float uNear;`).replace("#include <begin_vertex>","vec3 toC=normalize(vec3(uSun.x,0.,uSun.z));vec3 rt=vec3(toC.z,0.,-toC.x);vec3 transformed=distance(uRid.xz,ins.xz)<36.?vec3(0.,-1e5,0.):ins.xyz+(rt*position.x*.52+vec3(0.,position.y*1.02+.49,0.))*ins.w;")},this.nearPos=new L(1e9,0,0)}cell(t,e){let n=t*64+e,s=this.cells.get(n);if(s)return s;let r=128,a=-this.hd+t*r,o=-this.hd+e*r,l=this.q.tstep,c=Math.floor(r/l),h=[],u=-1e9,f=1e9;for(let d=0;d<c;d++)for(let m=0;m<c;m++){let x=t*c+m,g=e*c+d,p=a+(m+.15+ze(x,g,1)*.7)*l,v=o+(d+.15+ze(x,g,2)*.7)*l,_=this.samp(this.mf,p,v);if(_<.1||ze(x,g,3)>_*(.35+.75*ri(p/34,v/34)))continue;let y=this.N,A=ye((p+this.hd)/this.S*y|0,0,y-1),S=ye((v+this.hd)/this.S*y|0,0,y-1);if(this.clr[S*y+A]||this.mp[S*y+A]>60)continue;let E=this.grad(p,v);if(E[0]*E[0]+E[1]*E[1]>1.3)continue;let P=this.base(p,v),b=ye((Gt.uTreeY.value-P)/220+.35,.35,1);h.push(p,P-.15,v,(6+ze(x,g,4)**1.5*13)*b),u=Math.max(u,P),f=Math.min(f,P)}if(s={a:new Float32Array(h),n:h.length/4,mesh:null},s.n){let d=new La;d.index=this.pg.index,d.setAttribute("position",this.pg.attributes.position),d.setAttribute("normal",this.pg.attributes.normal),d.setAttribute("uv",this.pg.attributes.uv),d.setAttribute("ins",new Ts(s.a,4)),d.instanceCount=s.n,d.boundingSphere=new pn(new L(a+64,(u+f)/2+8,o+64),100+(u-f)/2);let m=new Qt(d,this.bbMat);m.receiveShadow=!1,m.castShadow=!0,m.customDepthMaterial=this.bbD,m.matrixAutoUpdate=!1,this.g.add(m),s.mesh=m}return this.cells.set(n,s),s}updateTrees(t){if(!this.near)return;this.near.parent||this.g.add(this.near);let e=this.q.far,n=128,s=this.S/n,r=(t.x+this.hd)/n,a=(t.z+this.hd)/n,o=Math.ceil(e/n),l=0,c=this.boot?1e9:2,h=[];for(let u=0;u<s;u++)for(let f=0;f<s;f++){let d=Math.hypot(f+.5-r,u+.5-a)*n,m=f*64+u,x=this.cells.get(m);d<e?x?x.mesh&&(x.mesh.visible=!0,x.mesh.geometry.instanceCount=d>700?Math.ceil(x.n*.6):x.n):h.push([d,f,u]):x?.mesh&&(x.mesh.visible=!1)}h.sort((u,f)=>u[0]-f[0]);for(let[,u,f]of h){if(l++>=c)break;this.cell(u,f)}if(this.nearPos.distanceTo(t)>6||l){this.nearPos.copy(t);let u=[],f=Gt.uNear.value+7;for(let _=Math.floor(a-1);_<=a+1;_++)for(let y=Math.floor(r-1);y<=r+1;y++){if(y<0||_<0||y>=s||_>=s)continue;let A=this.cells.get(y*64+_);if(A)for(let S=0;S<A.n;S++){let E=Math.hypot(A.a[S*4]-t.x,A.a[S*4+2]-t.z);E<f&&u.push([E,A.a,S*4])}}u.sort((_,y)=>_[0]-y[0]);let d=new Ut,m=new me,x=new L(0,1,0),g=new L,p=new L,v=Math.min(u.length,this.q.near);for(let _=0;_<v;_++){let[,y,A]=u[_],S=y[A+3];m.setFromAxisAngle(x,y[A]*7.3),d.compose(g.set(y[A],y[A+1],y[A+2]),m,p.set(S*1.05,S,S*1.05)),this.near.setMatrixAt(_,d)}this.near.count=v,this.near.instanceMatrix.needsUpdate=!0}}hitTree(t,e,n,s){let r=Math.floor((t+this.hd)/128),a=Math.floor((n+this.hd)/128);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=this.cells.get(o*64+l);if(!c||o<0||l<0)continue;let h=c.a;for(let u=0;u<h.length;u+=4){let f=h[u]-t,d=h[u+2]-n;if(f*f+d*d<s*s&&e<h[u+1]+h[u+3]*.75)return[f,d]}}return null}hitHouse(t,e,n){for(let s of this.b){let r=t-s[0],a=n-s[1];if(r*r+a*a>3600)continue;let o=Math.cos(s[4]),l=Math.sin(s[4]),c=r*o+a*l,h=-r*l+a*o;if(Math.abs(c)<s[2]/2+.3&&Math.abs(h)<s[3]/2+.3&&e<s.top)return[-r,-a]}return null}buildVillage(){let t=[],e=[],n=[],s=[],r=[],a=d=>new _t(d).toArray(),o=[7029798,8213040,4993568,9071178,13616306,12102296].map(a),l=[.93,.95,.98],c=(d,m,x,g)=>{let p=t.length/3,v=new L(...d[1]).sub(new L(...d[0])),_=new L(...d[3]).sub(new L(...d[0])),y=v.cross(_).normalize();for(let A of d)t.push(...A),e.push(y.x,y.y,y.z),n.push(...m);s.push(0,0,x,0,x,g,0,g),r.push(p,p+1,p+2,p,p+2,p+3)};if(this.b.forEach((d,m)=>{let[x,g,p,v,_,y]=d;y||(y=Math.min(p,v)>25?10:6.5);let A=Math.cos(_),S=Math.sin(_),E=(ct,xt,vt)=>[x+ct*A-xt*S,vt,g+ct*S+xt*A],P=1e9,b=-1e9;for(let[ct,xt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let vt=E(ct*p/2,xt*v/2,0),at=this.base(vt[0],vt[2]);P=Math.min(P,at),b=Math.max(b,at)}let M=P-1,R=Math.max(P+y,b+2.6),U=o[Math.floor(ze(m,3)*6)],D=p/2,N=v/2,H=p>=v,k=Math.min((H?v:p)*.28,6);d.top=R+k;let Z=R-M,V=E(-D,-N,M),et=E(D,-N,M),ut=E(D,N,M),wt=E(-D,N,M),Nt=ct=>[ct[0],R,ct[2]];c([et,V,Nt(V),Nt(et)],U,p,Z),c([ut,et,Nt(et),Nt(ut)],U,v,Z),c([wt,ut,Nt(ut),Nt(wt)],U,p,Z),c([V,wt,Nt(wt),Nt(V)],U,v,Z);let Wt=.9,Y=R-.25,nt=R+k,Mt=.45,lt=(ct,xt)=>{let vt=(at,Ht,z)=>E(at,Ht,z+ct);if(H){let at=D+Wt,Ht=N+Wt;c([vt(at,-Ht,Y),vt(-at,-Ht,Y),vt(-at,0,nt),vt(at,0,nt)],xt,0,0),c([vt(-at,Ht,Y),vt(at,Ht,Y),vt(at,0,nt),vt(-at,0,nt)],xt,0,0)}else{let at=N+Wt,Ht=D+Wt;c([vt(-Ht,-at,Y),vt(-Ht,at,Y),vt(0,at,nt),vt(0,-at,nt)],xt,0,0),c([vt(Ht,at,Y),vt(Ht,-at,Y),vt(0,-at,nt),vt(0,at,nt)],xt,0,0)}};lt(0,[.13,.1,.08]),lt(Mt,l);let Dt=(ct,xt,vt,at)=>{c([ct,xt,vt,vt],at,0,0)};if(H)for(let ct of[-1,1]){let xt=E(ct*D,-N,R),vt=E(ct*D,N,R),at=E(ct*D,0,nt);ct>0?Dt(vt,xt,at,U):Dt(xt,vt,at,U)}else for(let ct of[-1,1]){let xt=E(-D,ct*N,R),vt=E(D,ct*N,R),at=E(0,ct*N,nt);ct>0?Dt(xt,vt,at,U):Dt(vt,xt,at,U)}if(H)for(let ct of[-1,1]){let xt=E(-D-Wt,ct*(N+Wt),Y),vt=E(D+Wt,ct*(N+Wt),Y),at=Ht=>[Ht[0],Ht[1]+Mt,Ht[2]];ct>0?c([xt,vt,at(vt),at(xt)],l,0,0):c([vt,xt,at(xt),at(vt)],l,0,0)}else for(let ct of[-1,1]){let xt=E(ct*(D+Wt),-N-Wt,Y),vt=E(ct*(D+Wt),N+Wt,Y),at=Ht=>[Ht[0],Ht[1]+Mt,Ht[2]];ct>0?c([vt,xt,at(xt),at(vt)],l,0,0):c([xt,vt,at(vt),at(xt)],l,0,0)}}),!t.length)return;let h=new he;h.setAttribute("position",new Ot(t,3)),h.setAttribute("normal",new Ot(e,3)),h.setAttribute("color",new Ot(n,3)),h.setAttribute("wuv",new Ot(s,2)),h.setIndex(r);let u=Ee(new we({vertexColors:!0,roughness:.85,side:Ie}),d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=wuv;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vQ.x>0.){diffuseColor.rgb*=.78+.3*step(.12,fract(vQ.y*4.5));vec2 c=vec2(vQ.x/2.6,(vQ.y-1.3)/2.7),f=fract(c),id=floor(c);float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.76)*step(0.,c.y);float fr=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.81)*step(0.,c.y)-w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.06),w);roughnessFactor=mix(roughnessFactor,.08,w);totalEmissiveRadiance+=w*vec3(1.,.55,.2)*step(.45,fract(sin(dot(id,vec2(12.9,78.2)))*437.))*uNight*2.2;}`)}),f=new Qt(h,u);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,this.g.add(f)}buildLifts(){this.lf=[];let t=[],e=[];for(let v of this.lifts){let _=v.c||"",y=_=="cable_car",A=/drag|t-bar|j-bar|platter|rope|magic|zip/.test(_);if(/magic|rope|zip|goods/.test(_))continue;let S=[];if(this.each(v.p,8,(D,N)=>S.push([D,N])),S.length<8)continue;let E=y?60:A?8:12,P=y?22:A?6:11,b=[];for(let D=0;D<S.length;D+=E)b.push(D);b[b.length-1]!=S.length-1&&b.push(S.length-1);let M=b.map(D=>this.base(...S[D])+P),R=[];for(let D=0;D<b.length-1;D++){let N=b[D],H=b[D+1],k=0;for(let Z=N;Z<=H;Z++){let V=(Z-N)/(H-N);k=Math.max(k,this.base(...S[Z])+5-(M[D]*(1-V)+M[D+1]*V-V*(1-V)*(H-N)*.35))}M[D]+=k*.5,M[D+1]+=k*.6}for(let D=0;D<b.length-1;D++){let N=b[D],H=b[D+1];for(let k=N;k<H;k++){let Z=(k-N)/(H-N);R.push(new L(S[k][0],M[D]*(1-Z)+M[D+1]*Z-Z*(1-Z)*(H-N)*.35,S[k][1]))}}b.forEach((D,N)=>{let H=Math.min(D,S.length-2),k=Math.atan2(S[H+1][0]-S[H][0],S[H+1][1]-S[H][1]),Z=this.base(...S[D]);t.push([S[D][0],Z,S[D][1],M[N]-Z,k])});let U=y?4:2.2;for(let D of[-1,1])for(let N=0;N<R.length-1;N++){let H=R[N],k=R[N+1],Z=k.x-H.x,V=k.z-H.z,et=Math.hypot(Z,V)||1;e.push(H.x+V/et*U*D,H.y,H.z-Z/et*U*D,k.x+V/et*U*D,k.y,k.z-Z/et*U*D)}A||this.lf.push({path:R,wd:U,gap:y?1e4:/chair/.test(_)?3:8,cabin:!/chair/.test(_),len:R.length})}if(!t.length)return;let n=Ee(new we({color:8226188,metalness:.7,roughness:.45})),s=new Mn(new nn(.28,.45,1,10),n,t.length),r=new Mn(new en(5.4,.35,.5),n,t.length),a=new Ut,o=new me,l=new L(0,1,0);t.forEach((v,_)=>{o.setFromAxisAngle(l,v[4]),a.compose(new L(v[0],v[1]+v[3]/2-1,v[2]),o,new L(1,v[3]+2,1)),s.setMatrixAt(_,a),a.compose(new L(v[0],v[1]+v[3]+.2,v[2]),o,new L(1,1,1)),r.setMatrixAt(_,a)});for(let v of[s,r])v.frustumCulled=!1,v.castShadow=!0,this.g.add(v);this.towers=t;let c=new he;c.setAttribute("position",new Ot(e,3));let h=new ba(c,Ee(new or({color:1711392})));h.frustumCulled=!1,this.g.add(h);let u=v=>{let _=[],y=[],A=[],S=[];for(let[P,b]of v){let M=_.length/3,R=new _t(b);_.push(...P.attributes.position.array),y.push(...P.attributes.normal.array);for(let U=0;U<P.attributes.position.count;U++)A.push(R.r,R.g,R.b);for(let U of P.index.array)S.push(U+M)}let E=new he;return E.setAttribute("position",new Ot(_,3)),E.setAttribute("normal",new Ot(y,3)),E.setAttribute("color",new Ot(A,3)),E.setIndex(S),E},f=(v,_,y,A,S,E)=>new en(v,_,y).translate(A,S,E),d=u([[f(.08,1.9,.08,0,-.95,0),3355443],[f(1.75,.75,1.9,0,-3.35,0),12855324],[f(1.7,1,1.85,0,-2.5,0),791576],[f(1.8,.14,1.95,0,-1.95,0),15331058]]),m=u([[f(.07,2.3,.07,0,-1.15,0),4473924],[f(2.1,.08,.5,0,-2.5,.1),1714746],[f(2.1,.6,.07,0,-2.15,-.15),1714746],[f(.06,.6,.06,-1.02,-2.1,0),6710886],[f(.06,.6,.06,1.02,-2.1,0),6710886],[f(2.1,.05,.05,0,-2.35,0),6710886]]),x=Ee(new we({vertexColors:!0,roughness:.3,metalness:.2})),g=0,p=0;for(let v of this.lf){let _=Math.min(70,Math.max(1,Math.floor(v.len/v.gap)));v.n=_,v.cabin?g+=_*2:p+=_*2}this.cab=new Mn(d,x,Math.max(1,g)),this.chr=new Mn(m,x,Math.max(1,p));for(let v of[this.cab,this.chr])v.frustumCulled=!1,v.castShadow=!0,this.g.add(v)}updateLifts(){if(!this.lf?.length)return;let t=0,e=0,n=new Ut,s=new me,r=new L(0,1,0),a=new L(1,1,1),o=new L,l=Gt.uTime.value*.5;for(let c of this.lf)for(let h=0;h<c.n;h++)for(let u of[-1,1]){let f=((h/c.n*(c.len-2)+l*u)%(c.len-2)+c.len-2)%(c.len-2),d=f|0,m=c.path[d],x=c.path[d+1],g=x.x-m.x,p=x.z-m.z,v=Math.hypot(g,p)||1;o.lerpVectors(m,x,f-d),o.x+=p/v*c.wd*u,o.z-=g/v*c.wd*u,s.setFromAxisAngle(r,Math.atan2(g*u,p*u)),n.compose(o,s,a),c.cabin?this.cab.setMatrixAt(t++,n):this.chr.setMatrixAt(e++,n)}this.cab.instanceMatrix.needsUpdate=this.chr.instanceMatrix.needsUpdate=!0}};var lf="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",cf=`precision highp float;in vec2 u;uniform highp sampler2D tD;uniform sampler2D tC;uniform mat4 P;uniform vec2 uR;
float vz(vec2 q){float d=texture(tD,q).x*2.-1.;return -P[3][2]/(d+P[2][2]);}
vec3 vp(vec2 q,float z){vec2 n=q*2.-1.;return vec3(-z*(n.x+P[2][0])/P[0][0],-z*(n.y+P[2][1])/P[1][1],z);}
vec3 vp(vec2 q){return vp(q,vz(q));}
vec2 pj(vec3 p){vec4 c=P*vec4(p,1.);return c.xy/c.w*.5+.5;}
vec3 nr(vec2 q,vec3 p){vec2 e=1./uR;vec3 a=vp(q+vec2(e.x,0.))-p,b=p-vp(q-vec2(e.x,0.)),c=vp(q+vec2(0.,e.y))-p,d=p-vp(q-vec2(0.,e.y));vec3 x=abs(a.z)<abs(b.z)?a:b,y=abs(c.z)<abs(d.z)?c:d;return normalize(cross(x,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`,Ga=class extends mn{constructor(t,e){super(),this.cam=t,this.o=e,this.needsSwap=!0,this.rt=new Le(4,4,{count:2,type:sn,depthBuffer:!1}),this.black=new yi(new Uint8Array([255,255,255,255]),1,1),this.black.needsUpdate=!0;let n=()=>({tD:{value:null},tC:{value:null},P:{value:new Ut},uR:{value:new ot}});this.a=new _e({glslVersion:ir,depthTest:!1,depthWrite:!1,defines:{AO:e.ao,VOL:e.vol},uniforms:{...n(),...Gt,VI:{value:new Ut},sV:{value:new L},cam:{value:new L},S0:{value:null},S1:{value:null},M0:{value:new Ut},M1:{value:new Ut},uDen:{value:.001},uVC:{value:new _t}},vertexShader:lf,fragmentShader:cf+`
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
 o0=vec4(gi,ao);o1=vec4(uVC*L*ph,cs);}`}),this.b=new _e({glslVersion:ir,depthTest:!1,depthWrite:!1,defines:{SSR:e.ssr},uniforms:{...n(),t0:{value:null},t1:{value:null},hR:{value:new ot},uK:{value:1}},vertexShader:lf,fragmentShader:cf+`
layout(location=0) out vec4 o;uniform sampler2D t0,t1;uniform vec2 hR;uniform float uK;
void main(){vec4 c=texture(tC,u);float d=texture(tD,u).x,z=vz(u);vec4 a=vec4(0.),b=vec4(0.);float W=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 q=u+(vec2(x,y)-.5)/hR;float w=exp(-abs(vz(q)-z)/(.04-z*.022))+1e-4;a+=texture(t0,q)*w;b+=texture(t1,q)*w;W+=w;}a/=W;b/=W;
 if(d<1.){float l=dot(c.rgb,vec3(.3,.6,.1));c.rgb*=mix(1.,b.a,.55*smoothstep(.10,.5,l)*uK);c.rgb*=mix(a.a,1.,.45*smoothstep(.25,1.1,l));c.rgb+=a.rgb*min(c.rgb*1.4+.02,vec3(1.));
#if SSR>0
  if(c.a>.05&&-z<260.){vec3 p=vp(u,z),n=nr(u,p),v=normalize(p),r=reflect(v,n);float F=c.a*(.30+.70*pow(1.-max(dot(-v,n),0.),4.)),t=.05,s=.05+-z*.006,pt=0.;vec3 hit=vec3(0.);float cf=0.;float j=ign(gl_FragCoord.xy);t+=s*j;for(int i=0;i<SSR;i++){vec3 q=p+r*t;if(q.z>-.1)break;vec2 e=pj(q);if(e.x<0.||e.y<0.||e.x>1.||e.y>1.)break;float D=vz(e),dz=D-q.z;if(dz>0.&&dz<s*2.2+.1){float lo=pt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 h=p+r*m;if(vz(pj(h))>h.z)hi=m;else lo=m;}e=pj(p+r*hi);vec2 g=smoothstep(vec2(0.),vec2(.12),e)*smoothstep(vec2(0.),vec2(.12),1.-e);cf=g.x*g.y;hit=min(textureLod(tC,e,0.).rgb,vec3(6.));break;}pt=t;t+=s;s*=1.22;}c.rgb=mix(c.rgb,hit,clamp(F*cf,0.,.85));}
#endif
 }c.rgb+=b.rgb;o=vec4(max(c.rgb,0.),1.);}`}),this.q=new Si(this.a)}setSize(t,e){this.w=t,this.h=e;let n=this.o.hq?.5:.4;this.rt.setSize(Math.max(2,t*n|0),Math.max(2,e*n|0))}render(t,e,n){let s=this.cam,r=this.a.uniforms,a=this.b.uniforms;for(let l of[r,a])l.tD.value=n.depthTexture,l.tC.value=n.texture,l.P.value.copy(s.projectionMatrix);r.uR.value.set(this.rt.width,this.rt.height),a.uR.value.set(this.w,this.h),a.hR.value.set(this.rt.width,this.rt.height),r.VI.value.copy(s.matrixWorld),r.cam.value.copy(s.position),r.sV.value.copy(Gt.uSun.value).transformDirection(s.matrixWorldInverse);let o=this.lights;r.S0.value=o[0].shadow.map?.texture||this.black,r.S1.value=o[1].shadow.map?.texture||this.black,r.M0.value.copy(o[0].shadow.matrix),r.M1.value.copy(o[1].shadow.matrix),this.q.material=this.a,t.setRenderTarget(this.rt),this.q.render(t),a.t0.value=this.rt.textures[0],a.t1.value=this.rt.textures[1],this.q.material=this.b,t.setRenderTarget(this.renderToScreen?null:e),this.q.render(t)}};var Bc={blending:bc,blendSrc:tr,blendDst:er,blendSrcAlpha:Sc,blendDstAlpha:wc},qt=(i,t,e)=>new L(i,t,e),Xx=(i,t=0,e=1)=>i<t?t:i>e?e:i,Hi=.185,gr=.095,Wa=[["hips",qt(0,.9,0),qt(0,1.12,0),qt(0,0,1)],["chest",qt(0,1.12,0),qt(0,1.46,0),qt(0,0,1)],["head",qt(0,1.5,0),qt(0,1.72,0),qt(0,0,1)]];for(let i of[1,-1])Wa.push(["ua",qt(Hi*i,1.42,0),qt((Hi+.2)*i,1.21,0),qt(0,0,1)],["la",qt((Hi+.2)*i,1.21,0),qt((Hi+.385)*i,1.025,.02),qt(0,0,1)],["ha",qt((Hi+.385)*i,1.025,.02),qt((Hi+.47)*i,.94,.03),qt(0,0,1)],["th",qt(gr*i,.9,0),qt((gr+.025)*i,.5,.02),qt(0,0,1)],["sh",qt((gr+.025)*i,.5,.02),qt((gr+.03)*i,.1,-.01),qt(0,0,1)]);var uf=(i,t)=>{let e=i.clone().normalize(),n=t.clone().cross(e).normalize(),s=e.clone().cross(n);return new Ut().makeBasis(n,s,e)},qx=Wa.map(i=>uf(i[2].clone().sub(i[1]),i[3]).invert()),ff={};async function df(){await Promise.all(["rider","rider_lo"].map(async i=>{let t=await(await fetch("data/"+i+".bin")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let a of n){let o=new he,l=new Int16Array(t,s+a.p,a.nv*3),c=new Float32Array(l.length);for(let h=0;h<l.length;h++)c[h]=l[h]/16e3;o.setAttribute("position",new oe(c,3)),o.setAttribute("normal",new oe(new Int8Array(t,s+a.no,a.nv*3),3,!0)),o.setAttribute("ao",new oe(new Uint8Array(t,s+a.a,a.nv),1,!0)),a.s!=null&&(o.setAttribute("skinIndex",new oe(new Uint8Array(t,s+a.s,a.nv*4),4)),o.setAttribute("skinWeight",new oe(new Uint8Array(t,s+a.w,a.nv*4),4,!0))),o.setIndex(new oe(new Uint16Array(t,s+a.i,a.ni),1)),r[a.n]=o}ff[i]=r}))}var xr=[{n:"Glacier",j:15328472,p:2832962,a:16734751,s:16734751,h:15790058},{n:"Pine",j:3104070,p:12626040,a:15327172,s:15251770,h:1846052},{n:"Signal",j:14234397,p:1776930,a:2369325,s:16185076,h:1382170},{n:"Cobalt",j:1920983,p:11187130,a:16765471,s:1185050,h:16765471},{n:"Sunset",j:15764028,p:4861006,a:13188971,s:16761466,h:4861006,need:8},{n:"Blackout",j:1513499,p:1052948,a:4014151,s:2105895,h:789775,need:20},{n:"Gold",j:14066206,p:2761752,a:16773312,s:16766042,h:14066206,need:40}];function Yx(){let e=[],n=[],s=[],r=[];for(let l=0;l<=44;l++){let c=l/44,h=(c-.47)*1.78,u=Math.abs(c-.5)*2,f=.046+.017*u*u;f*=Math.pow(Xx(Math.min(c,1-c)/.075),.5)*.96+.04;let d=Math.max(0,(c-.84)/.16),m=Math.max(0,(.12-c)/.12),x=.15*Math.pow(d,1.9)+.085*Math.pow(m,1.9)+.012*(1-u*u);for(let[g,p]of[[-1,1],[1,1],[1,-1],[-1,-1]])e.push(g*f,x+(p>0?.014:0),h),s.push(g*.5+.5,p>0?c:-1)}let a=[];for(let l=0;l<44;l++)for(let c=0;c<4;c++){let h=l*4+c,u=l*4+(c+1)%4,f=h+4,d=u+4;r.push(h,u,f,u,d,f)}let o=new he;return o.setAttribute("position",new Ot(e,3)),o.setAttribute("uv",new Ot(s,2)),o.setIndex(r),o=o.toNonIndexed(),o.computeVertexNormals(),o}var Oc=null;function $x(){if(Oc)return Oc;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle="#fff",t.textAlign="center",t.font="850 92px Fam,Arial",t.fillText("FALL",256,330),t.fillText("LINE",256,410),t.beginPath(),t.moveTo(110,240),t.lineTo(215,90),t.lineTo(265,160),t.lineTo(305,112),t.lineTo(402,240),t.lineTo(350,240),t.lineTo(303,176),t.lineTo(262,232),t.lineTo(214,160),t.lineTo(160,240),t.fill(),Oc=new si(i)}var hf=(i,t,e="")=>n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float ao;varying float vAO;varying vec3 vP;uniform float uFlap,uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAO=ao;vP=position;`+(t?"{float m=smoothstep(.98,.80,position.y)*step(.74,position.y)+smoothstep(.34,.12,position.y)*.8+smoothstep(.22,.45,abs(position.x))*.55;transformed+=normal*(sin(position.y*46.+position.x*30.+uTime*31.)+.6*sin(position.y*83.-uTime*47.+position.z*40.))*.0042*uFlap*m;}":"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vP;uniform sampler2D uBump,uNoise;
`+e).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 {float ao=vAO*vAO;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(.62,1.,vAO);reflectedLight.directSpecular*=vAO;float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(diffuseColor.rgb+.03)*fr*${i}*ao;}`)},Gi=class{constructor(t=0,e=!1){let n=ff[e?"rider_lo":"rider"];this.root=new Ge,this.bones=Wa.map(()=>{let A=new ar;return this.root.add(A),A});let s=Wa.map(A=>new Ut().makeTranslation(-A[1].x,-A[1].y,-A[1].z));this.uj={value:new _t},this.up={value:new _t},this.ua={value:new _t},this.uf={value:0};let r=Ee(new we({roughness:.74,envMapIntensity:.95}),A=>{hf(".55",!0,"uniform vec3 cJ,cP,cA;uniform sampler2D tBack;")(A),A.uniforms.cJ=this.uj,A.uniforms.cP=this.up,A.uniforms.cA=this.ua,A.uniforms.uFlap=this.uf,A.uniforms.tBack={value:$x()},A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_maps>",`
   {vec3 p=vP;float ax=abs(p.x),along=(ax-.185)*.69-(p.y-1.42)*.724;bool arm=ax>.2&&p.y>.88&&along>.03;
   float glove=arm?smoothstep(.476,.479,along):0.,pants=arm?0.:1.-smoothstep(.789,.792,p.y);
   float w=.0016,stitch=0.;vec3 c=cJ;
   float yk=p.y+ax*.22-(p.z<0.?.02:0.);float yoke=smoothstep(1.292,1.2935,yk);c=mix(c,cA,yoke);stitch+=smoothstep(w,0.,abs(yk-1.286))+smoothstep(w,0.,abs(yk-1.300));
   if(!arm&&p.z>0.){float zp=smoothstep(.0065,.0055,ax);c=mix(c,vec3(.018),zp);c=mix(c,vec3(.22),smoothstep(.0022,.0014,ax)*step(.4,fract(p.y*190.)));stitch+=smoothstep(w,0.,abs(ax-.014));vec2 hq=vec2((ax-.112)*.94+(p.y-.965)*.34,-(ax-.112)*.34+(p.y-.965)*.94);c=mix(c,vec3(.02),smoothstep(.0045,.0035,abs(hq.x))*step(abs(hq.y),.058));if(p.x>0.)c=mix(c,vec3(.02),smoothstep(.0035,.0025,abs(p.y-1.235))*step(abs(p.x-.082),.034));}
   if(!arm){stitch+=smoothstep(w,0.,abs(p.y-.815))*step(.79,p.y);float sd=smoothstep(w*1.3,0.,abs(p.z+.012))*step(.12,ax);stitch+=sd*step(.79,p.y);}
   if(!arm&&p.z<-.03&&p.y<1.29&&p.y>.98){vec2 u=vec2(.5-p.x*3.3,(p.y-.985)*3.3);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)c=mix(c,cA,texture2D(tBack,u).r*.95);}
   if(p.y>1.44&&p.z<-.045)c=mix(cJ*.55,cA,step(1.49,p.y+p.z*.2)*.35+.2);
   if(arm){c=mix(c,vec3(.022),smoothstep(.438,.440,along));stitch+=smoothstep(w,0.,abs(along-.432))+smoothstep(w,0.,abs(along-.245))*.8;c=mix(c,cA,step(abs(along-.155),.011)*step(p.x,0.));}
   vec3 pc=cP*(.93+.07*step(.12,ax));float kn=step(abs(p.y-.52),.105)*step(.015,p.z);pc=mix(pc,cP*.78,kn);float sm=smoothstep(w,0.,abs(abs(p.y-.52)-.105))*step(.015,p.z)+smoothstep(w,0.,abs(p.z+.004))*step(.12,ax)+smoothstep(w,0.,abs(p.y-.695))*step(.195,ax);pc=mix(pc,vec3(.02),smoothstep(.150,.147,p.y)*step(p.z,.4));pc=mix(pc,cA,step(abs(p.y-.70),.007)*step(.205,ax)*.0);
   c=mix(c,pc,pants);stitch=mix(stitch,sm,pants);
   c=mix(c,vec3(.03),glove);c=mix(c,cA*.85,glove*step(abs(along-.500),.007));c=mix(c,vec3(.075,.055,.04),glove*step(.555,along)*.8);
   vec4 b1=texture2D(uBump,p.xy*vec2(3.1,4.2)+p.zz*1.7),wv=texture2D(uBump,p.xy*31.+p.zz*27.);c*=.90+.16*b1.z+.05*(wv.z-.5);c*=1.-.45*clamp(stitch,0.,1.);
   c=mix(c,vec3(.86,.90,.95),smoothstep(.40,.12,p.y)*smoothstep(.52,.70,b1.z)*.55);
   diffuseColor.rgb=c;roughnessFactor=mix(mix(.70,.80,pants),.52,glove);
   normal=normalize(normal+vec3((b1.xy-.5)*.22+(wv.xy-.5)*.16,0.));}`)}),a=this.body=new va(n.body,r);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,this.root.add(a),a.bind(new _a(this.bones,s),new Ut);let o={value:0},l=(A,S=.5,E=0,P=".25")=>Ee(new we({color:A,roughness:S,metalness:E}),b=>{hf(P,!1)(b),b.uniforms.uFlap=o}),c=(A,S=.5,E=0)=>Ee(new we({color:A,roughness:S,metalness:E}));this.accent=l(16777215,.55),this.acc2=c(16777215,.35);let h=(A,S,E,P=0,b=0,M=0)=>{let R=new Qt(S,E);return R.position.set(P,b,M),R.castShadow=!0,R.receiveShadow=!0,A.add(R),R},u=this.head=new Ge;this.root.add(u);let f=l(1184534,.55),d=c(1184534,.5);this.helm=l(15921903,.32),this.buff=l(3355443,.9,0,".5");let m=l(16742946,.05,1);m.envMapIntensity=1.7,h(u,n.face,l(12156767,.55,0,".4")),h(u,n.buff,this.buff),h(u,n.helmet,this.helm),h(u,n.pads,f),h(u,n.strap,this.accent),h(u,n.frame,f),h(u,n.lens,m),this.skis=[];let x=document.createElement("canvas");x.width=64,x.height=1024,this.cv=x,this.skTex=new si(x),this.skTex.colorSpace=Ue,this.skTex.anisotropy=8;let g=Ee(new we({map:this.skTex,roughness:.25})),p=Yx(),v=this.boot=l(2303531,.34),_=l(12830925,.28,.95),y=c(12107202,.3,.9);for(let A of[1,-1]){let S=new Ge;this.root.add(S),h(S,p,g),h(S,new en(.062,.016,.34),d,0,.026,-.01),h(S,new Mi(.019,.03,6,12).rotateZ(Math.PI/2),this.acc2,0,.052,.18),h(S,new en(.046,.03,.06),d,0,.04,.196),h(S,new en(.05,.026,.05),y,0,.066,.15),h(S,new Mi(.024,.018,6,12).rotateZ(Math.PI/2),this.acc2,0,.076,-.188),h(S,new en(.046,.05,.058),d,0,.046,-.196),h(S,new en(.03,.018,.085),d,0,.102,-.205).rotation.x=.35,h(S,n.shell,v),h(S,n.sole,f),h(S,n.buckle,_),this.skis.push(S)}this.poles=[1,-1].map(()=>{let A=new Ge;return this.root.add(A),h(A,new nn(.008,.005,1.12,8).translate(0,-.5,0),y),h(A,new nn(.015,.013,.13,10),d,0,.02,0),h(A,new nn(.043,.03,.012,14),this.acc2,0,-.97,0),A}),this.pose=null,this.setFit(t),this.hv=[qt(0,0,0),qt(0,0,0)]}setFit(t){let e=xr[t%xr.length];this.uj.value.set(e.j),this.up.value.set(e.p),this.ua.value.set(e.a),this.accent.color.set(e.a),this.acc2.color.set(e.a),this.helm.color.set(e.h),this.buff.color.set(e.p).lerp(new _t(e.a),.25);let n=this.cv.getContext("2d"),s=r=>"#"+r.toString(16).padStart(6,"0");n.fillStyle=s(e.s),n.fillRect(0,0,64,1024),n.fillStyle=s(e.p),n.beginPath(),n.moveTo(0,330),n.lineTo(64,250),n.lineTo(64,560),n.lineTo(0,640),n.fill(),n.fillStyle=s(e.j);for(let r=0;r<5;r++)n.beginPath(),n.moveTo(0,130+r*22),n.lineTo(64,90+r*22),n.lineTo(64,98+r*22),n.lineTo(0,138+r*22),n.fill();n.save(),n.translate(44,960),n.rotate(-Math.PI/2),n.font="900 46px Arial",n.fillStyle=s(e.p),n.fillText("FALL LINE",0,0),n.restore(),this.skTex.needsUpdate=!0}static P(t={}){return{c:.25,fw:.4,lx:0,tw:0,hx:0,hz:0,head:0,hy:0,L:[.4,.92,.34],R:[-.4,.92,.34],sl:[.15,0,0,0,0,0],sr:[-.15,0,0,0,0,0],pl:[.18,-.55,-.8],pr:[-.18,-.55,-.8],...t}}set(t,e){let n=this.pose||(this.pose=JSON.parse(JSON.stringify(t)));for(let s in t)if(typeof t[s]=="number")n[s]+=(t[s]-n[s])*e;else for(let r=0;r<t[s].length;r++)n[s][r]+=(t[s][r]-n[s][r])*e;this.apply(n)}bone(t,e,n,s){let r=this.bones[t];r.position.copy(e),r.quaternion.setFromRotationMatrix(uf(n,s).multiply(qx[t]))}ik(t,e,n,s,r){let a=e.clone().sub(t),o=a.length(),l=(n+s)*.998;o>l&&(a.multiplyScalar(l/o),o=l,e=t.clone().add(a));let c=a.clone().divideScalar(o||1),h=(n*n-s*s+o*o)/(2*o),u=Math.sqrt(Math.max(0,n*n-h*h)),f=r.clone().addScaledVector(c,-r.dot(c)).normalize();return[t.clone().addScaledVector(c,h).addScaledVector(f,u),e,f]}apply(t){let e=new ln,n=new me,s=[t.sl,t.sr];for(let f=0;f<2;f++){let d=s[f],m=this.skis[f];m.position.set(d[0],d[1],d[2]),m.rotation.set(d[3],d[4],d[5],"YXZ"),m.updateMatrix()}let r=qt(t.hx+t.lx*.1,.93-t.c*.46+t.hy,-.03-t.c*.2+t.hz),a=new me().setFromEuler(e.set(t.fw,t.tw,t.lx*-.5,"YXZ")),o=new me().setFromEuler(e.set(t.fw*.55,t.tw*.35,t.lx*-.2,"YXZ")),l=qt(0,1,0),c=qt(0,0,1);this.bone(0,r,l.clone().applyQuaternion(o),c.clone().applyQuaternion(o));let h=r.clone().add(qt(0,.22,0).applyQuaternion(o));this.bone(1,h,l.clone().applyQuaternion(a),c.clone().applyQuaternion(a));let u=h.clone().add(qt(0,.38,0).applyQuaternion(a));n.setFromEuler(e.set(t.fw*.32-.08+(t.hpitch||0),t.tw*.5+t.head,t.lx*-.2,"YXZ")),this.head.position.copy(u).add(qt(0,.012,.012).applyQuaternion(a)),this.head.quaternion.copy(n),this.bone(2,u,l.clone().applyQuaternion(n),c.clone().applyQuaternion(n));for(let f=0;f<2;f++){let d=f?-1:1,m=3+f*5,x=h.clone().add(qt(Hi*d,.3,0).applyQuaternion(a)),[g,p]=this.ik(x,qt(...f?t.R:t.L),.29,.262,qt(.75*d,-.6,-.55).applyQuaternion(a)),v=qt(0,-.4,1).applyQuaternion(a);this.bone(m,x,g.clone().sub(x),v);let _=p.clone().sub(g);this.bone(m+1,g,_,v),this.bone(m+2,p,_,v),this.hv[f].copy(p);let y=r.clone().add(qt(gr*d,0,0).applyQuaternion(o)),A=qt(0,.17,-.05).applyMatrix4(this.skis[f].matrix),S=qt(.18*d,.15,1).applyQuaternion(o).add(qt(0,0,.6).applyQuaternion(this.skis[f].quaternion)),[E,P]=this.ik(y,A,.401,.36,S),b=S.clone();this.bone(m+3,y,E.clone().sub(y),b),this.bone(m+4,E,P.clone().sub(E),b);let M=this.poles[f],R=qt(...f?t.pr:t.pl).normalize();M.position.copy(p).addScaledVector(_.normalize(),.078),M.quaternion.setFromUnitVectors(qt(0,-1,0),R)}}},pf=()=>new _e({side:Je,depthWrite:!1,uniforms:{...Gt,cZ:{value:new _t},cH:{value:new _t},cS:{value:new _t},uCl:{value:.5},uStar:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 cZ,cH,cS,uSun;uniform float uCl,uStar,uDisc,uTime;uniform sampler2D uNoise;
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(cH,cZ,1.-exp(-y*3.6));float s=max(dot(v,uSun),0.);c+=cS*(pow(s,6.)*.16*(1.-y*.5)+pow(s,60.)*.45+pow(s,900.)*2.5+smoothstep(.99985,.99993,s)*60.*uDisc);
if(v.y>.015){vec2 u=v.xz/(v.y+.16);float a=texture2D(uNoise,u*vec2(.09,.05)+uTime*.0006).x,b=texture2D(uNoise,u*vec2(.35,.21)+a*.25+uTime*.001).y,e=texture2D(uNoise,u*.9+b*.3).x;float n=a*.55+b*.32+e*.13;vec2 so=(uSun.xz-v.xz*dot(uSun.xz,v.xz))*.35;float n2=texture2D(uNoise,(u+so)*vec2(.09,.05)+uTime*.0006).x*.62+texture2D(uNoise,(u+so)*vec2(.35,.21)+a*.25+uTime*.001).y*.38;float k=smoothstep(1.-uCl,1.25-uCl*.55,n+.12)*smoothstep(.015,.16,v.y);float shd=exp(-max(n2-.42,0.)*4.2)*(1.-.35*k);vec3 cc=mix(cH*1.05,vec3(1.)*dot(cH,vec3(.4))+cS*.25,.55)*1.3+cS*pow(s,14.)*.7;cc*=mix(.55,1.18,shd);c=mix(c,cc,k*.9);
if(uStar>0.){vec2 g=v.xz/(1.+v.y)*190.;vec2 id=floor(g);float h=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=uStar*(1.-k)*step(.965,h)*smoothstep(.22,.0,length(f))*(h-.95)*30.;}}
gl_FragColor=vec4(c,1.);}`}),Ls=class{constructor(t,e){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.d=new Float32Array(e*3),this.d.fill(0);let n=this.g=new he;n.setAttribute("position",new oe(this.p,3).setUsage(fr)),n.setAttribute("dat",new oe(this.d,3).setUsage(fr)),this.m=new lr(n,new _e({transparent:!0,depthWrite:!1,...Bc,uniforms:{...Gt,uAmb:{value:new _t(.5,.6,.8)},uLit:{value:1},uAv:{value:0},uH:{value:800}},vertexShader:"attribute vec3 dat;varying float a;varying vec2 r;uniform float uH;varying float vs;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float l=dat.x/max(dat.y,.01);a=l>0.?min(l*1.6,1.)*min((1.-l)*9.,1.):0.;float s=dat.z<.012?.03:dat.z>2.9?dat.z*(1.+(1.-l)*1.1):dat.z*(1.+(1.-l)*2.6);vs=dat.z;gl_PointSize=a>0.?min(uH*s/-m.z,uH*(dat.z>2.9?.75:.28)):0.;a*=min(1.,-m.z*.6);r=vec2(fract(position.x*7.),dat.z*9.);}",fragmentShader:"varying float a;varying vec2 r;varying float vs;uniform vec3 uSunCol,uAmb;uniform float uLit,uAv;uniform sampler2D uNoise;void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.;if(d>1.||a<=0.)discard;float big=smoothstep(.05,.12,vs);float n=texture2D(uNoise,gl_PointCoord*.35+r).x;float k=mix(smoothstep(1.,.2,d),smoothstep(1.,.0,d)*smoothstep(.25,.75,n+.22*(1.-d)),big);if(vs<.012){gl_FragColor=vec4(vec3(14.,5.2,1.1)*a,smoothstep(1.,.1,d)*a);return;}if(uAv>.5&&vs>1.){vec2 q=gl_PointCoord*.42+r;float n1=texture2D(uNoise,q).x,n3=texture2D(uNoise,q+vec2(-.03,.05)).x,e=smoothstep(1.,.45,d+(.5-n1)*.9);if(e<.02)discard;float li=clamp(.50-u.y*.75+(n1-n3)*3.2,0.,1.);gl_FragColor=vec4(mix(uAmb*.62,uAmb*.8+uSunCol*.62,li),e*a*.80);return;}bool sm=vs>1.;vec3 c=(uAmb+uSunCol*uLit*(.36+.22*(.5-u.y)))*(sm?.62:1.);gl_FragColor=vec4(c,k*a*(sm?.20:mix(.95,.42,big)));}"})),this.m.frustumCulled=!1,t.add(this.m)}emit(t,e,n,s,r,a,o,l){let c=this.i=(this.i+1)%this.n,h=c*3;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.v[h]=s,this.v[h+1]=r,this.v[h+2]=a,this.d[h]=o,this.d[h+1]=o,this.d[h+2]=l}update(t,e=0){for(let n=0;n<this.n*3;n+=3){if(this.d[n]<=0)continue;this.d[n]-=t;let s=this.d[n+2]>.08,r=Math.exp(-(s?2.4:.7)*t);this.v[n]*=r,this.v[n+2]*=r,this.v[n+1]=this.v[n+1]*r-(this.d[n+2]>1?-1.5:s?1.6:8.5)*t,this.d[n+2]>1&&(this.v[n]+=e*1.4*t),this.p[n]+=this.v[n]*t,this.p[n+1]+=this.v[n+1]*t,this.p[n+2]+=this.v[n+2]*t}this.g.attributes.position.needsUpdate=this.g.attributes.dat.needsUpdate=!0}};function mf(i){let t=new Float32Array(i*3);for(let s=0;s<i*3;s++)t[s]=Math.random();let e=new he;e.setAttribute("position",new oe(t,3));let n=new lr(e,new _e({transparent:!0,depthWrite:!1,...Bc,uniforms:{...Gt,uC:{value:new L},uCol:{value:new _t(1,1,1)},uH:{value:800},uV:{value:new L}},vertexShader:"uniform vec3 uC,uV;uniform float uTime,uH;varying float a;void main(){vec3 b=vec3(44.,30.,44.);vec3 q=position*b+vec3(uTime*1.7+sin(uTime+position.z*40.)*.5,-uTime*(1.6+position.x*1.4),sin(uTime*.7+position.x*50.)*.6);q=mod(q-uC,b)-b*.5+uC;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uH*.035/-m.z,1.,14.);a=smoothstep(22.,9.,-m.z)*smoothstep(.4,1.6,-m.z);}",fragmentShader:"varying float a;uniform vec3 uCol;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uCol,a*.85*smoothstep(1.,.2,d));}"}));return n.frustumCulled=!1,n}var vr=class{constructor(t,e=1400){this.n=e,this.i=0,this.p=new Float32Array(e*6),this.a=new Float32Array(e*4);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+2,a+1,a+1,a+2,a+3)}let s=this.g=new he;s.setAttribute("position",new oe(this.p,3).setUsage(fr)),s.setAttribute("q",new oe(this.a,2).setUsage(fr)),s.setIndex(n),this.m=new Qt(s,new _e({transparent:!0,depthWrite:!1,...Bc,side:Ie,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{...Gt,uD:{value:new _t(.42,.56,.8)}},vertexShader:"attribute vec2 q;varying vec2 v;varying float d;varying vec3 w;void main(){v=q;w=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 v;varying float d;varying vec3 w;uniform vec3 uD,uSunCol,uSun;uniform sampler2D uMask,uNoise;uniform float uS;void main(){float x=v.x*2.-1.,e=abs(x);vec3 sx=normalize(dFdx(w)*dFdx(v.x)+dFdy(w)*dFdy(v.x)+vec3(1e-6));vec3 up=normalize(cross(dFdx(w),dFdy(w)));if(up.y<0.)up=-up;
 float wall=smoothstep(.40,.62,e)*smoothstep(.80,.62,e),berm=smoothstep(.72,.86,e)*smoothstep(1.,.88,e);float sl=sign(x)*(wall*1.5-smoothstep(.88,1.,e)*berm*1.6+smoothstep(.86,.74,e)*berm*.7);float n=texture2D(uNoise,w.xz*1.3).y-.5;vec3 nn=normalize(up-sx*sl+vec3(n,0.,n)*.35);
 float bk=texture2D(uMask,w.xz/uS+.5).a,df=max(dot(nn,uSun),0.)*bk,in1=1.-smoothstep(.40,.72,e);vec3 c=uD*(.62-.16*in1)+uSunCol*vec3(.93,.95,.97)*df*(.92-.10*in1);float al=clamp(v.y,0.,1.)*(1.-smoothstep(80.,200.,d))*smoothstep(1.,.90,e);gl_FragColor=vec4(c,al*.88);}`})),this.m.frustumCulled=!1,this.m.renderOrder=1,t.add(this.m)}add(t,e,n,s,r,a,o,l){let c=this.i,h=c*6;this.p.set([t+s*o,e+r*o,n+a*o,t-s*o,e-r*o,n-a*o],h),this.a.set([0,l,1,l],c*4);let u=(c+1)%this.n;this.p.set(this.p.subarray(h,h+6),u*6),this.a[u*4+1]=this.a[u*4+3]=0,this.a[u*4+2]=1,this.i=u==this.n-1?0:u,this.i==0&&(this.a[1]=this.a[3]=0),this.g.attributes.position.needsUpdate=this.g.attributes.q.needsUpdate=!0}reset(){this.a.fill(0),this.p.fill(0),this.g.attributes.q.needsUpdate=!0}};var ai=(i,t=0,e=1)=>i<t?t:i>e?e:i,Xa=(i=0,t=0,e=0)=>new L(i,t,e),Zx=(i,t,e)=>(e=ai((e-i)/(t-i)),e*e*(3-2*e)),_r={free:{n:"Freestyle",t:"Score big before the finish. Repeats pay less."},race:{n:"Race",t:"Hit every gate. Each miss costs 2 seconds."},aval:{n:"Avalanche",t:"The slope lets go behind you. Do not stop."}},kc={chill:{n:"Chill",lives:99,ud:.38,off:1.22,sk:.62,help:1,near:1,hold:0,rail:0,rocks:.35,npc:.5,gw:3.6,av:.95,ice:.45,mul:.6},pro:{n:"Pro",lives:3,ud:.55,off:.88,sk:.46,help:.5,near:.25,hold:1,rail:1,rocks:.62,npc:1,gw:2.8,av:1.18,ice:.8,mul:1},legend:{n:"Legend",lives:1,ud:.68,off:.6,sk:.34,help:.14,near:0,hold:1,rail:1.5,rocks:1,npc:1.4,gw:2.3,av:1.36,ice:1,mul:1.6}},qa=class{constructor(t,e,n){this.w=e,this.q=n,this.g=new Ge,t.add(this.g),this.scene=t,this.cloud=new Ls(t,n.npc>3?1500:800),this.cloud.m.material.uniforms.uAv.value=1,this.npcs=[],this.rocks=[],this.gates=[],this.rockM=Ee(new we({roughness:.9,vertexColors:!0}),o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vR,vRn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vR=(instanceMatrix*vec4(position,1.)).xyz;vRn=normalize(mat3(instanceMatrix)*normal);
#endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR,vRn;uniform sampler2D uRkD,uRkN,uNoise;`).replace("#include <normal_fragment_maps>","{vec3 a=abs(vRn);vec2 u=a.x>a.z?vR.zy:vR.xy;if(a.y>max(a.x,a.z))u=vR.xz;u*=.42;vec3 c=texture2D(uRkD,u).rgb*1.25;vec3 n=texture2D(uRkN,u).xyz;float sn=smoothstep(.52,.74,vRn.y+(texture2D(uNoise,vR.xz*.35).x-.5)*.5);diffuseColor.rgb=mix(c,vec3(.92,.94,.97),sn);roughnessFactor=mix(n.z,.65,sn);normal=normalize(normal+vec3(n.xy-.5,0.)*1.5*(1.-sn));}")});let s=new Ca(1,4),r=s.attributes.position,a=new Float32Array(r.count*3).fill(1);for(let o=0;o<r.count;o++){let l=Xa(r.getX(o),r.getY(o),r.getZ(o)),c=.78+.42*ri(l.x*1.7+9,l.z*1.7+l.y*2.1)+.16*ri(l.x*4+l.y*3,l.z*4);for(let[h,u,f,d]of[[.8,.3,.5,.74],[-.6,.5,.62,.78],[.1,.2,-.97,.72],[-.85,.1,-.5,.8],[.2,.95,.2,.7]]){let m=l.x*h+l.y*u+l.z*f;m*c>d&&(c=d/m)}l.multiplyScalar(c),r.setXYZ(o,l.x,l.y,l.z)}s.computeVertexNormals(),s.setAttribute("color",new oe(a,3)),this.rockG=s}clear(){for(let t of[...this.g.children])this.g.remove(t),t.geometry&&t.geometry!=this.rockG&&t.geometry.dispose();for(let t of this.npcs)this.scene.remove(t.k.root);this.npcs=[],this.rocks=[],this.gates=[],this.cloud.d.fill(0)}at(t){let e=this.R,n=ai(t,0,this.len-.01)/this.st|0;n=Math.min(n,e.length-2);let s=t<0?t/this.st:ai(t/this.st-n),r=e[n],a=e[n+1];return{x:r[0]+(a[0]-r[0])*s,z:r[1]+(a[1]-r[1])*s,dx:r[2]+(a[2]-r[2])*s,dz:r[3]+(a[3]-r[3])*s}}setup(t,e,n){this.clear();let s=this.w,r=this.D=kc[n];this.df=n,this.mode=e,this.route=t,this.t=0,this.lives=r.lives,this.miss=0,this.hit=0,this.streak=0,this.flow=0,this.seen={},this.close=0,this.crashes=0,this.sp=0,this.maxCombo=0,this.big=0;let a=[];s.each(t.p,1,(u,f)=>a.push([u,f])),this.st=4;let o=[];for(let u=0;u<a.length;u+=4)o.push([a[u][0],a[u][1],0,1]);for(let u=0;u<3;u++)for(let f=1;f<o.length-1;f++)o[f][0]=(o[f-1][0]+o[f][0]*2+o[f+1][0])/4,o[f][1]=(o[f-1][1]+o[f][1]*2+o[f+1][1])/4;for(let u=0;u<o.length;u++){let f=o[Math.max(0,u-3)],d=o[Math.min(o.length-1,u+3)],m=Math.hypot(d[0]-f[0],d[1]-f[1])||1;o[u][2]=(d[0]-f[0])/m,o[u][3]=(d[1]-f[1])/m}this.R=o,this.len=(o.length-1)*4;let l=[];for(let u of s.features)l.push([u.x,u.z,u.s,u.c]);let c=(u,f)=>!l.some(d=>{let m=(u-d[0])*d[2]+(f-d[1])*d[3],x=(u-d[0])*d[3]-(f-d[1])*d[2];return m>-24&&m<58&&Math.abs(x)<5.5}),h=0;this.spd=[];for(let u=0;u<this.len;u+=20){let f=this.at(u),d=this.at(u+20),m=(s.base(f.x,f.z)-s.base(d.x,d.z))/20,x=ai(Math.sqrt(Math.max(.02,m-.02)*12/.0046)*.62,9,24);this.spd.push(x),h+=20/x}if(this.par=h*1.04+3,e=="race"){let u=1,f=70;for(;f<this.len-60;){let d=this.at(f),m=this.spd[f/20|0],x=u*(3.4+ze(f|0,3)*3.6)*(n=="chill"?.7:n=="legend"?1.2:1),g=d.x+d.dz*x,p=d.z-d.dx*x;c(g,p)&&!s.b.some(v=>Math.hypot(v[0]-g,v[1]-p)<Math.max(v[2],v[3])*.6+5)&&(this.gates.push({s:f,x:g,z:p,dx:d.dx,dz:d.dz,sd:u,st:0}),u=-u),f+=ai(m*1.9,24,42)}this.buildGates()}if(e!="race"){for(let u=130;u<this.len-70;u+=26+ze(u|0,8)*34){if(ze(u|0,11)>r.rocks)continue;let f=this.at(u),d=(ze(u|0,12)-.5)*(e=="aval"?15:21),m=f.x+f.dz*d,x=f.z-f.dx*d;if(!c(m,x)||s.hitTree(m,s.base(m,x),x,3))continue;let g=.55+ze(u|0,13)**2*1.25;this.rocks.push({x:m,z:x,r:g,y:s.base(m,x),s:u,c:0})}if(this.rocks.length){let u=new Mn(this.rockG,this.rockM,this.rocks.length),f=new me,d=new Ut;this.rocks.forEach((m,x)=>{f.setFromEuler(new ln(ze(x,1)*.6-.3,ze(x,2)*6.3,ze(x,3)*.6-.3)),d.compose(Xa(m.x,m.y+m.r*.22,m.z),f,Xa(m.r*1.1,m.r*(.75+ze(x,4)*.35),m.r)),u.setMatrixAt(x,d)}),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,this.g.add(u)}}if(e=="free"){let u=Math.round(this.q.npc*r.npc);for(let f=0;f<u;f++){let d=new Gi(1+f%3,!0);d.root.traverse(m=>{m.isMesh&&(m.castShadow=this.q.npc>3||m==d.body)}),this.scene.add(d.root),this.npcs.push({k:d,s:90+f*70,ph:f*2.1,v:7.5+f%3*1.7,a:3+ze(f,6)*4,wl:22+ze(f,7)*14,c:0,p:Xa(),yaw:0})}}this.av=-(n=="legend"?75:n=="pro"?95:130),this.furnish(t)}furnish(t){let e={novice:3120727,easy:2846688,intermediate:14169386,advanced:1382170,expert:1382170}[t.d]||15245824,n=[],s=this.w;for(let g=20;g<this.len-20;g+=38)for(let p of[-1,1]){let v=this.at(g),_=v.x+v.dz*17*p,y=v.z-v.dx*17*p;s.samp(s.mf,_,y)>.6||n.push([_,s.base(_,y),y])}let r=new Ut,a=new me,o=new Mn(new nn(.03,.03,2.2,6).translate(0,1,0),Ee(new we({color:e,roughness:.5})),n.length),l=new Mn(new nn(.034,.034,.5,8).translate(0,1.9,0),Ee(new we({color:16742938,roughness:.5,emissive:16734720,emissiveIntensity:.15})),n.length);n.forEach((g,p)=>{r.makeTranslation(...g),o.setMatrixAt(p,r),l.setMatrixAt(p,r)});for(let g of[o,l])g.castShadow=!0,g.frustumCulled=!1,this.g.add(g);let c=document.createElement("canvas");c.width=1024,c.height=128;let h=c.getContext("2d");h.fillStyle="#ff5a1f",h.fillRect(0,0,1024,128),h.fillStyle="#fff",h.font="850 92px Fam,Arial",h.textAlign="center",h.fillText("FINISH",512,97);for(let g=0;g<10;g++)for(let p=0;p<4;p++)(g+p)%2&&(h.fillRect(g*22,p*32,22,32),h.fillRect(804+g*22,p*32,22,32));let u=new si(c);u.colorSpace=Ue;let f=this.at(this.len-26),d=new Ge,m=Ee(new we({color:16734751,roughness:.45}));for(let g of[-1,1]){let p=new Qt(new Mi(.55,5.4,8,18),m);p.position.set(6.2*g,2.6,0),d.add(p)}let x=new Qt(new Mi(.6,12,8,18).rotateZ(Math.PI/2),m);x.position.y=5.9,d.add(x);for(let g of[-1,1]){let p=new Qt(new Vn(11,1.35),Ee(new we({map:u,roughness:.6})));p.position.set(0,5.9,.64*g),g<0&&(p.rotation.y=Math.PI),d.add(p)}d.traverse(g=>{g.castShadow=!0}),d.position.set(f.x,s.base(f.x,f.z),f.z),d.rotation.y=Math.atan2(f.dx,f.dz)+Math.PI,this.g.add(d)}buildGates(){let t=r=>Ee(new we({color:r,roughness:.5,side:Ie})),e={1:t(14690844),[-1]:t(2053856)},n=new nn(.022,.022,1.9,8).translate(0,.9,0),s=this.D.gw;for(let r of this.gates){let a=new Ge;for(let o of[-1,1]){let l=r.x+r.dz*s*o,c=r.z-r.dx*s*o,h=this.w.base(l,c);for(let f of[0,.62]){let d=new Qt(n,e[r.sd]);d.position.set(l+r.dz*f*o,h,c-r.dx*f*o),d.castShadow=!0,a.add(d)}let u=new Qt(new Vn(.62,.5),e[r.sd]);u.position.set(l+r.dz*.31*o,h+1.45,c-r.dx*.31*o),u.rotation.y=Math.atan2(r.dx,r.dz),u.castShadow=!0,a.add(u)}r.o=a,this.g.add(a)}}progress(t){let e=1e9,n=0,s=this.sp/4|0,r=this.t<.5?0:Math.max(0,s-30),a=this.t<.5?this.R.length:Math.min(this.R.length,s+45);for(let o=r;o<a;o++){let l=(this.R[o][0]-t.x)**2+(this.R[o][1]-t.z)**2;l<e&&(e=l,n=o)}if(e>8100)for(let o=0;o<this.R.length;o++){let l=(this.R[o][0]-t.x)**2+(this.R[o][1]-t.z)**2;l<e&&(e=l,n=o)}return this.sp=n*4,Math.sqrt(e)}ice(t,e){let n=this.w.noise;if(!n)return 0;let s=(a,o,l)=>{o=(o%1+1)%1*256,l=(l%1+1)%1*256;let c=o|0,h=l|0,u=o-c,f=l-h,d=c+1&255,m=h+1&255;return(a[(h&255)*256+(c&255)]*(1-u)+a[(h&255)*256+d]*u)*(1-f)+(a[m*256+(c&255)]*(1-u)+a[m*256+d]*u)*f},r=s(n[1],t*.013,e*.013)*.55+s(n[0],t*.013,e*.013)*.3+s(n[0],t*.11,e*.11)*.18+this.w.samp(this.w.mg,t,e)*.1;return Zx(.6,.74,r)*Math.max(this.w.piste(t,e)*.85,this.w.samp(this.w.mg,t,e))}step(t,e,n){this.t+=t;let s=[],r=e.pos,a=e.vel.length(),o=this.w;this.dist=this.progress(r),this.flow=Math.max(0,this.flow-t*(this.flow>.98?.012:.022));for(let l of this.gates){if(l.st)continue;let c=(r.x-l.x)*l.dx+(r.z-l.z)*l.dz;if(c>0&&c<14){let h=Math.abs((r.x-l.x)*l.dz-(r.z-l.z)*l.dx);h<this.D.gw?(l.st=1,this.hit++,this.streak++,this.flow=ai(this.flow+.035),l.o.visible=!1,s.push(["gate",this.streak])):h<60&&(l.st=2,this.miss++,this.streak=0,s.push(["miss"]))}else this.sp>l.s+40&&(l.st=2,this.miss++,this.streak=0,s.push(["miss"]))}for(let l of this.rocks){let c=r.x-l.x,h=r.z-l.z,u=c*c+h*h;if(u>16)continue;let f=Math.sqrt(u);r.y<l.y+l.r*.85&&f<l.r*.95+.2?s.push(["solid",c/f,h/f,"Rock"]):!l.c&&a>9&&f<l.r+1.25&&(l.c=1,s.push(n&&f<l.r+.5?["close","Rock gap",160]:["close","Close call",90]))}for(let l of this.npcs){if(l.s+=l.v*t,(l.s>this.len-40||l.s<this.sp-55)&&(l.s=this.sp+110+Math.random()*120,l.c=0,l.s>this.len-60)){l.k.root.visible=!1,l.s=this.sp-20,l.off=1;continue}if(l.off)continue;let c=this.at(l.s),h=l.s/l.wl*6.283+l.ph,u=Math.sin(h)*l.a,f=c.x+c.dz*u,d=c.z-c.dx*u,m=Math.cos(h)*l.a*6.283/l.wl;l.p.set(f,o.height(f,d),d),l.yaw=Math.atan2(c.dx+c.dz*m,c.dz-c.dx*m),l.ln=ai(Math.sin(h)*l.a*.16,-1,1);let x=r.x-f,g=r.z-d,p=Math.hypot(x,g);p<.62&&Math.abs(r.y-l.p.y)<1.5?s.push(["solid",x/(p||1),g/(p||1),"Skier"]):!l.c&&p<2&&a>9&&(l.c=1,s.push(["close","Close call",120]))}if(this.mode=="aval"){let l=this.sp-this.av,c=this.t<3?0:(this.spd[ai(this.av,0,this.len-1)/20|0]||9)*this.D.av*1.12*(1+Math.min(.1,this.t*9e-4));l>150&&(c*=1+(l-150)*.006),this.av<0&&this.t>3&&(c=Math.max(c,12)),c*=ai(.45+(this.t-3)/22,0,1),this.av+=c*t,this.gap=l,l<2&&s.push(["buried"])}return s}visuals(t,e,n){if(this.fr=(this.fr||0)+1,this.npcs.forEach((s,r)=>{if(s.off)return;let a=s.p.distanceTo(e.pos);s.k.root.visible=a<260,!(a>260||a>90&&(this.fr+r)%3)&&n(s,a>90?t*3:t)}),this.mode=="aval"&&this.t>.15){let s=this.cloud,r=this.gap<260,a=r?46:18,o=(this.t<1?90:a)*t*5;o=(o|0)+(Math.random()<o%1?1:0);for(let l=0;l<o;l++){let c=(Math.random()+Math.random()-1)*36,h=this.at(this.av-Math.random()*14-Math.abs(c)*.35),u=h.x+h.dz*c,f=h.z-h.dx*c,d=Math.random();s.emit(u,this.w.base(u,f)+d*d*11*(1-Math.abs(c)/50),f,h.dx*(15+Math.random()*10),1+Math.random()*7,h.dz*(15+Math.random()*10),1.5+Math.random()*1.7,3+Math.random()*4.5)}for(let l=0;l<o*.6;l++){let c=this.at(this.av+2),h=(Math.random()-.5)*44,u=c.x+c.dz*h,f=c.z-c.dx*h;s.emit(u,this.w.base(u,f)+.6,f,c.dx*20,3+Math.random()*6,c.dz*20,.9,.05+Math.random()*.07)}}this.cloud.update(t,0)}goals(){let t=this.D.mul,e=this.len||0,n=Math.max(500,Math.round(e*1.9*t/100)*100),s=r=>`${r/60|0}:${String(r%60|0).padStart(2,"0")}`;return this.mode=="race"?[["Finish under "+s(this.par*1.22),r=>r.t<=this.par*1.22],["Finish under "+s(this.par*1.04),r=>r.t<=this.par*1.04],["Hit every gate",r=>!this.miss]]:this.mode=="aval"?[["Get out alive",()=>!0],["No crashes",()=>!this.crashes],["Score "+Math.round(n*.45/100)*100,r=>r.s>=Math.round(n*.45/100)*100]]:[["Score "+n.toLocaleString(),r=>r.s>=n],["Score "+(n*2).toLocaleString(),r=>r.s>=n*2],["Land a 4 trick line",()=>this.maxCombo>=4]]}};var ke=window.FallNative,Ya=i=>{let t=Math.abs(i);return t<.16?0:Math.sign(i)*(t-.16)/.84},$a=class{constructor(){this.k={},this.t={sx:0,sy:0,gx:0,gy:0},this.prev={},this.kind="key",addEventListener("keydown",t=>{t.target.tagName!="INPUT"&&(this.k[t.code]=1,this.kind="key",/Arrow|Space|Tab/.test(t.code)&&t.preventDefault())}),addEventListener("keyup",t=>{this.k[t.code]=0}),addEventListener("blur",()=>{this.k={}}),this.touch()}pad(){if(ke&&ke.pad){let e=ke.pad();if(e){let n=e.split(",").map(Number),s=n[6],r=[];for(let a=0;a<17;a++)r.push({pressed:!!(s>>a&1),value:s>>a&1});return r[6]={value:n[4],pressed:n[4]>.2},r[7]={value:n[5],pressed:n[5]>.2},{axes:n.slice(0,4),buttons:r}}}let t=null;for(let e of navigator.getGamepads?.()||[])e&&e.connected&&(!t||e.mapping=="standard"&&t.mapping!="standard"||e.buttons.some(n=>n.pressed))&&(t=e);return t}read(){let t=this.k,e=this.pad(),n=this.t,s={sx:0,sy:0,cx:0,cy:0,gx:0,gy:0,jump:0,brake:0,tuck:0,butter:0,grab:-1,reset:0,cam:0,rear:0,pause:0,ok:0,back:0,nx:0,ny:0,tl:0,tr:0},r=(o,l)=>(o.some(c=>t[c])?1:0)-(l.some(c=>t[c])?1:0);s.sx=r(["ArrowRight","KeyD"],["ArrowLeft","KeyA","KeyQ"]),s.sy=r(["ArrowUp","KeyW","KeyZ"],["ArrowDown","KeyS"]),s.jump=t.Space?1:0,s.brake=t.ShiftLeft||t.ShiftRight?1:0,s.butter=t.KeyB?1:0;for(let o=1;o<=8;o++)(t["Digit"+o]||t["Numpad"+o])&&(s.grab=o-1);if((t.KeyG||t.KeyE)&&(s.grab=0),s.reset=t.KeyR?1:0,s.cam=t.KeyC?1:0,s.rear=t.KeyV?1:0,s.pause=t.Escape||t.KeyP?1:0,s.ok=t.Enter||t.Space?1:0,s.back=t.Escape||t.Backspace?1:0,e){let o=e.axes,l=m=>e.buttons[m]?.pressed?1:0,c=m=>e.buttons[m]?.value||0,h=Ya(o[0]||0),u=-Ya(o[1]||0),f=Ya(o[2]||0),d=-Ya(o[3]||0);(Math.abs(h)+Math.abs(u)+Math.abs(f)+Math.abs(d)>.1||e.buttons.some(m=>m.pressed))&&(this.kind="pad"),(h||u)&&(s.sx=h,s.sy=u),s.gx=f,s.gy=d,s.cx=f,s.cy=d,s.jump|=l(0),s.butter|=l(4)|l(5),s.brake=Math.max(s.brake,c(6)),s.tuck=Math.max(s.tuck,c(7)),l(2)&&(s.grab=0),l(3)&&(s.grab=2),l(1)&&(s.grab=3),s.reset|=l(12),s.rear|=l(13),s.cam|=l(11)|l(8),s.pause|=l(9),s.ok|=l(0),s.back|=l(1),s.nx=l(15)-l(14)||(Math.abs(h)>.6?Math.sign(h):0),s.ny=l(13)-l(12)||(Math.abs(u)>.6?-Math.sign(u):0),s.tl=l(4),s.tr=l(5)}if(s.nx||(s.nx=s.sx>.5?1:s.sx<-.5?-1:0),s.ny||(s.ny=s.sy>.5?-1:s.sy<-.5?1:0),(n.sx||n.sy)&&(s.sx=n.sx,s.sy=n.sy),s.jump|=n.jump|0,s.brake=Math.max(s.brake,n.brake|0),s.butter|=n.butter|0,s.rear|=n.rear|0,n.grab&&(s.gx=n.gx,s.gy=n.gy,Math.hypot(n.gx,n.gy)<.35&&(s.grab=0)),Math.hypot(s.gx,s.gy)>.5){let o=Math.round(Math.atan2(s.gx,s.gy)/(Math.PI/4));s.grab=[4,3,1,6,5,7,0,2][(o+8)%8]}s.sy>.3&&(s.tuck=Math.max(s.tuck,s.sy));let a={};for(let o of["jump","reset","cam","pause","ok","back","nx","ny","tl","tr"])a[o]=s[o]&&this.prev[o]!==s[o]?s[o]:0;return this.prev={...s},s.e=a,s}touch(){let t=document.getElementById("touch");if(!t)return;let e=this.t,n=document.getElementById("stick"),s=n.firstElementChild,r=null,a=0,o=0,l=document.getElementById("tpad");l.addEventListener("pointerdown",h=>{this.kind="touch",r=h.pointerId,l.setPointerCapture(r),a=h.clientX,o=h.clientY,n.style.left=a+"px",n.style.top=o+"px",n.style.opacity=1}),l.addEventListener("pointermove",h=>{if(h.pointerId!=r)return;let u=(h.clientX-a)/52,f=(h.clientY-o)/52,d=Math.hypot(u,f);d>1&&(u/=d,f/=d),e.sx=Math.abs(u)<.12?0:u,e.sy=Math.abs(f)<.22?0:-f,s.style.transform=`translate(${u*40}px,${f*40}px)`});let c=h=>{h.pointerId==r&&(r=null,e.sx=e.sy=0,s.style.transform="",n.style.opacity=.35)};l.addEventListener("pointerup",c),l.addEventListener("pointercancel",c);for(let h of t.querySelectorAll("button[data-k]")){let u=h.dataset.k,f,d;h.addEventListener("pointerdown",x=>{x.preventDefault(),this.kind="touch",h.setPointerCapture(x.pointerId),e[u]=1,f=x.clientX,d=x.clientY,h.classList.add("on")}),u=="grab"&&h.addEventListener("pointermove",x=>{e.grab&&(e.gx=Math.max(-1,Math.min(1,(x.clientX-f)/46)),e.gy=-Math.max(-1,Math.min(1,(x.clientY-d)/46)))});let m=()=>{e[u]=0,u=="grab"&&(e.gx=e.gy=0),h.classList.remove("on")};h.addEventListener("pointerup",m),h.addEventListener("pointercancel",m)}}},Za=class{constructor(t,e){this.role=t;let n=s=>{s&&s.to==t&&e(s)};if(ke&&ke.send)window.onNative=s=>n(JSON.parse(s));else try{this.b=new BroadcastChannel("fall-line"),this.b.onmessage=s=>n(s.data)}catch{}}send(t){t.to=this.role=="game"?"deck":"game",ke&&ke.send?ke.send(this.role,JSON.stringify(t)):this.b?.postMessage(t)}},Ja=class{constructor(){this.on=!0}init(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.n=n,this.m=e.createGain(),this.m.gain.value=.8;let r=e.createDynamicsCompressor();this.m.connect(r).connect(e.destination);let a=(l,c,h)=>{let u=e.createBufferSource();u.buffer=n,u.loop=!0,u.start(0,Math.random()*2);let f=e.createBiquadFilter();f.type=l,f.frequency.value=c,f.Q.value=h;let d=e.createGain();return d.gain.value=0,u.connect(f).connect(d).connect(this.m),{f:f.frequency,g:d.gain}};this.wind=a("bandpass",400,.7),this.gl=a("lowpass",900,.4),this.edge=a("bandpass",3200,.6),this.rail=a("bandpass",2100,9),this.rum=a("lowpass",95,.8);let o=this.mg=e.createGain();o.gain.value=0,o.connect(this.m)}upd(t,e,n,s,r=0){if(!this.c)return;let a=this.c.currentTime,o=(h,u)=>h.setTargetAtTime(u,a,.06),l=this.on?1:0,c=Math.min(t/32,1);o(this.wind.f,260+c*900),o(this.wind.g,l*(.02+c*c*.42)),o(this.gl.f,300+c*1500),o(this.gl.g,l*(e?c*.32:0)),o(this.edge.f,1700+c*2200),o(this.edge.g,l*(e?Math.min(n,1)*.42:0)),o(this.rail.g,l*(s?.7:0)),o(this.rum.g,l*r*r*2.2),this.seq()}music(t){this.play=t,this.c&&(this.mg.gain.setTargetAtTime(t&&this.on&&this.mus?.42:0,this.c.currentTime,.4),t&&!this.nx&&(this.nx=this.c.currentTime+.1,this.b=0),t||(this.nx=0))}seq(){let t=this.c;if(!this.play||!this.nx||!this.mus||!this.on)return;this.nx<t.currentTime-.5&&(this.nx=t.currentTime+.05);let e=this.flow||0,n=r=>55*Math.pow(2,r/12),s=60/124/4;for(;this.nx<t.currentTime+.18;){let r=this.nx+(this.b%2?s*.12:0),a=this.b%16,o=this.b/16|0,l=[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]][o%4],c=(u,f,d,m,x,g=0)=>{let p=t.createOscillator(),v=t.createBiquadFilter(),_=t.createGain();p.type=u,p.frequency.value=f,p.detune.value=g,v.type="lowpass",v.frequency.setValueAtTime(x,r),v.frequency.exponentialRampToValueAtTime(Math.max(90,x*.3),r+m),_.gain.setValueAtTime(0,r),_.gain.linearRampToValueAtTime(d,r+.008),_.gain.exponentialRampToValueAtTime(8e-4,r+m),p.connect(v).connect(_).connect(this.mg),p.start(r),p.stop(r+m+.02)},h=(u,f,d,m)=>{let x=t.createBufferSource(),g=t.createBiquadFilter(),p=t.createGain();x.buffer=this.n,g.type=u,g.frequency.value=f,p.gain.setValueAtTime(d,r),p.gain.exponentialRampToValueAtTime(8e-4,r+m),x.connect(g).connect(p).connect(this.mg),x.start(r,Math.random()*2),x.stop(r+m+.02)};if(a%4==0||e>.6&&a==14){let u=t.createOscillator(),f=t.createGain();u.frequency.setValueAtTime(140,r),u.frequency.exponentialRampToValueAtTime(42,r+.11),f.gain.setValueAtTime(.95,r),f.gain.exponentialRampToValueAtTime(.001,r+.26),u.connect(f).connect(this.mg),u.start(r),u.stop(r+.28)}if((a==4||a==12)&&h("bandpass",1900,.42,.17),(a%2==0||e>.45)&&h("highpass",8500,a%4==2?.17:.075,a%4==2?.1:.035),[0,3,6,8,11,14].includes(a)&&c("sawtooth",n(l[0]-(l[0]>7?12:0)),.34,.19,500+e*1500),a==0)for(let u of l)for(let f of[-7,7])c("sawtooth",n(u+24),.034,1.85,700+e*1600,f);if(e>.22){let u=l[[0,2,1,3,2,0,3,1][(a>>1)%8]];(a%2==0||e>.75)&&c("square",n(u+36+(a%8==6?12:0)),.045+e*.04,.16,1400+e*3600)}this.b++,this.nx+=s}}hit(t=1,e=260){if(!this.c||!this.on)return;let n=this.c,s=n.currentTime,r=n.createBufferSource();r.buffer=this.n;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(e*4,s),a.frequency.exponentialRampToValueAtTime(e*.4,s+.3);let o=n.createGain();o.gain.setValueAtTime(t,s),o.gain.exponentialRampToValueAtTime(.001,s+.4),r.connect(a).connect(o).connect(this.m),r.start(s,Math.random()),r.stop(s+.45)}ping(t=0){if(!this.c||!this.on)return;let e=this.c,n=e.currentTime;[0,4,7].forEach((s,r)=>{let a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=392*Math.pow(2,(s+Math.min(t,8)*2)/12),o.gain.setValueAtTime(0,n+r*.05),o.gain.linearRampToValueAtTime(.09,n+r*.05+.01),o.gain.exponentialRampToValueAtTime(.001,n+r*.05+.5),a.connect(o).connect(this.m),a.start(n+r*.05),a.stop(n+r*.05+.55)})}};var Tt=i=>document.getElementById(i),ge=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ce=(i,t,e)=>i+(t-i)*e,jt=(i=0,t=0,e=0)=>new L(i,t,e),In=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),ae=(i,t)=>1-Math.exp(-i*t),fe={get(i,t){try{return JSON.parse(localStorage.getItem("fl."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("fl."+i,JSON.stringify(t))}catch{}}},Yc=[{id:"chamonix",n:"Chamonix",r:"Br\xE9vent, France"},{id:"zermatt",n:"Zermatt",r:"Trockener Steg, Switzerland"},{id:"kitz",n:"Kitzb\xFChel",r:"Hahnenkamm, Austria"},{id:"verbier",n:"Verbier",r:"Mont Fort, Switzerland"},{id:"whistler",n:"Whistler",r:"British Columbia, Canada"},{id:"jackson",n:"Jackson Hole",r:"Wyoming, USA"}],Jx={novice:"#2f9e57",easy:"#2b6fe0",intermediate:"#d8352a",advanced:"#15171a",expert:"#15171a",freeride:"#e8a200",extreme:"#e8a200"};var Os={clear:{n:"Bluebird",el:34,az:-38,sun:[1,.95,.86],si:4.2,z:[.045,.16,.46],h:[.5,.68,.9],s:[1,.86,.62],env:.8,fog:1/52e3,fs:[.95,.88,.75],cl:.3,snow:0,ex:1.06,vol:35e-6,night:0,wind:.35},golden:{n:"Golden hour",el:17,az:-62,sun:[1,.7,.42],si:6.6,z:[.1,.27,.6],h:[1,.72,.48],s:[1,.55,.24],env:.82,fog:1/26e3,fs:[1.25,.62,.28],cl:.46,snow:0,ex:1.15,vol:34e-5,night:0,wind:.3},storm:{n:"Storm day",el:40,az:20,sun:[.86,.92,1],si:1.05,z:[.42,.48,.55],h:[.62,.68,.75],s:[.4,.4,.4],env:1.25,fog:1/520,fs:[.7,.75,.8],cl:.98,snow:1,ex:.92,vol:.0011,night:0,wind:1.6},night:{n:"Full moon",el:42,az:35,sun:[.55,.7,1],si:1.5,z:[.006,.014,.042],h:[.03,.055,.11],s:[.1,.14,.22],env:1,fog:1/3e4,fs:[.05,.08,.14],cl:.34,snow:0,ex:1.5,vol:5e-4,night:1,wind:.25}},Gc={low:{pr:.8,ms:0,sh:1024,near:110,nr:42,far:620,lod:1.05,tstep:9,bloom:0,spray:900,farn:256,gi:192,sh2:1024,L:null,npc:2,soft:0},medium:{pr:1,ms:2,sh:1536,near:200,nr:58,far:1e3,lod:1.35,tstep:7.6,bloom:1,spray:1800,farn:320,gi:256,sh2:1024,L:{ao:6,vol:7,ssr:0},npc:3,soft:0},high:{pr:1.35,ms:4,sh:2048,near:340,nr:80,far:1600,lod:1.7,tstep:6.8,bloom:1,spray:3200,farn:512,gi:384,sh2:2048,L:{ao:12,vol:14,ssr:20,hq:1},npc:5,soft:16},ultra:{pr:2,ms:4,sh:4096,near:520,nr:110,far:2300,lod:2.2,tstep:6.4,bloom:1,spray:5e3,farn:640,gi:512,sh2:4096,L:{ao:20,vol:26,ssr:34,hq:1},npc:6,soft:20}},ao=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),Q={place:fe.get("place","chamonix"),route:0,sky:fe.get("sky","clear"),q:fe.get("q",ao?"medium":"high"),fit:fe.get("fit",0),snd:fe.get("snd",!0),cam:fe.get("cam",0),mode:fe.get("mode","free"),df:fe.get("df","pro"),mus:fe.get("mus",!0),state:"boot"},Ns=new URLSearchParams(location.search);Ns.get("q")&&(Q.q=Ns.get("q"));Ns.get("sky")&&(Q.sky=Ns.get("sky"));Ns.get("place")&&(Q.place=Ns.get("place"));var Ke={...Gc[Q.q]||Gc.medium},Hn=new ga({canvas:Tt("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});Hn.shadowMap.enabled=!0;Hn.shadowMap.type=Mc;Hn.toneMapping=On;Hn.outputColorSpace=bi;var Xe=new Oi;Xe.fog=new xa(16777215,1e-5);var Jt=new Qe(62,1,.12,6e4),cn=new ur(16777215,4);cn.castShadow=!0;cn.shadow.mapSize.set(Ke.sh,Ke.sh);var Mr=34;Object.assign(cn.shadow.camera,{left:-Mr,right:Mr,top:Mr,bottom:-Mr,near:1,far:420});cn.shadow.bias=-4e-4;cn.shadow.normalBias=.05;cn.shadow.radius=2.2;Xe.add(cn,cn.target);var xn=new ur(16777215,0);xn.castShadow=!0;xn.shadow.mapSize.set(Ke.sh2,Ke.sh2);var Ka=190;Object.assign(xn.shadow.camera,{left:-Ka,right:Ka,top:Ka,bottom:-Ka,near:1,far:1100});xn.shadow.bias=-9e-4;xn.shadow.normalBias=.35;xn.shadow.autoUpdate=!1;xn.shadow.needsUpdate=!0;Xe.add(xn,xn.target);var Wc=jt(1e9,0,0);rf(Ke.soft);of();var Xc=pf(),oo=new Qt(new Ra(100,48,32),Xc);oo.frustumCulled=!1;oo.renderOrder=5;Xe.add(oo);var Sr=mf(ao?2200:5e3);Xe.add(Sr);var it=new Ha(Xe,Ke);it.initTrees(Hn);var gn=new Ls(Xe,Ke.spray),no=new vr(Xe),io=new vr(Xe),Pe=null,Lt=new qa(Xe,it,Ke),Ai=new $a,Ae=new Ja;Ae.on=Q.snd;Ae.mus=Q.mus;var Kx=new Le(4,4,{type:sn,samples:Ke.ms}),Ln=new ka(Hn,Kx);Ln.renderToScreen=!0;var jx=new Va(Xe,Jt);Ln.addPass(jx);var wi=null;if(Ke.L){for(let i of[Ln.renderTarget1,Ln.renderTarget2])i.depthTexture=new Ss(4,4,ni);wi=new Ga(Jt,Ke.L),wi.lights=[cn,xn],Ln.addPass(wi)}var Cf=new Is(new ot(256,256),.22,.55,1.15);Cf.enabled=!!Ke.bloom;Ln.addPass(Cf);var Xi=new Ps({uniforms:{tDiffuse:{value:null},uEx:{value:1},uSp:{value:0},uSunP:{value:new L},uSunC:{value:new _t},uT:{value:0},uA:{value:1},uN:{value:0},uFl:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uEx,uSp,uT,uA,uN,uFl;uniform vec3 uSunP,uSunC;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec3 c=texture2D(tDiffuse,u).rgb;
if(uSp>.01){float k=uSp*smoothstep(.09,.5,r2)*.024;for(int i=1;i<6;i++)c+=texture2D(tDiffuse,u-d*k*float(i)).rgb;c/=6.;}
if(uSunP.z>0.){vec2 s=uSunP.xy-u;vec3 g=vec3(0.);float n=fract(sin(dot(u,vec2(12.9898,78.233))+uT)*43758.5);for(int i=0;i<10;i++){vec3 q=texture2D(tDiffuse,clamp(u+s*(float(i)+n)/10.*.85,0.,1.)).rgb;g+=max(min(q,vec3(9.))-1.6,0.)*(1.-float(i)*.06);}vec2 a=s*vec2(uA,1.);c+=g*.028*uSunC*exp(-dot(a,a)*2.2)*uSunP.z;}
c*=uEx;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.14);c=mix(c,c*c*(3.-2.*c),.30);c=mix(c*vec3(.95,.99,1.06),c*vec3(1.03,1.005,.965),smoothstep(.15,.85,l));c*=1.-r2*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+uT)*43758.5)-.5)/170.;gl_FragColor=vec4(c+uFl,1.);}`});Ln.addPass(Xi);var Wi=1;function lo(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,Ke.pr)*Wi;Hn.setPixelRatio(e),Hn.setSize(i,t,!1),Ln.setPixelRatio(e),Ln.setSize(i,t),Jt.aspect=i/t,Jt.updateProjectionMatrix(),gn.m.material.uniforms.uH.value=Sr.material.uniforms.uH.value=t*e,Xi.uniforms.uA.value=i/t}addEventListener("resize",lo);lo();var Vc=null,Qx=new bs(Hn);function co(i){Q.sky=i,fe.set("sky",i);let t=Os[i],e=t.el*Math.PI/180,n=t.az*Math.PI/180+Math.PI;Gt.uSun.value.set(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)).normalize(),cn.color.setRGB(...t.sun),cn.intensity=t.si,Gt.uSunCol.value.setRGB(...t.sun).multiplyScalar(t.si/4),Gt.uFogSun.value.setRGB(...t.fs),Gt.uNight.value=t.night,Gt.uWind.value=t.wind,Gt.uCloud.value={clear:.55,golden:.45,storm:0,night:.35}[i],Lt.cloud.m.material.uniforms.uAmb.value.setRGB(...t.h).multiplyScalar(.75).addScalar(t.night?.02:.14),Xe.fog.color.setRGB(...t.h),Xe.fog.density=t.fog;let s=Xc.uniforms;s.cZ.value.setRGB(...t.z),s.cH.value.setRGB(...t.h),s.cS.value.setRGB(...t.s),s.uCl.value=t.cl,s.uStar.value=t.night,s.uDisc.value=0,Xi.uniforms.uEx.value=t.ex,Xi.uniforms.uSunC.value.setRGB(...t.s).multiplyScalar(i=="storm"?0:wi?.55:1),wi&&(wi.a.uniforms.uDen.value=t.vol,wi.a.uniforms.uVC.value.setRGB(...t.sun).multiplyScalar(t.si),wi.b.uniforms.uK.value=i=="storm"?.2:1),Wc.x=1e9,gn.m.material.uniforms.uAmb.value.setRGB(...t.h).multiplyScalar(.7).addScalar(t.night?.02:.12),Sr.visible=!!t.snow,Sr.material.uniforms.uCol.value.setRGB(...t.h).multiplyScalar(1.35);let r=new Oi,a=new Qt(oo.geometry,Xc);r.add(a);let o=new _t(...t.h).lerp(new _t(...t.sun),.25).multiplyScalar(t.night?.7:.62),l=new Qt(new Ea(90,32).rotateX(-Math.PI/2),new kn({color:o}));l.position.y=-6,r.add(l),Vc?.dispose(),Vc=Qx.fromScene(r,.02,.1,200),Xe.environment=Vc.texture,Xe.environmentIntensity=t.env,s.uDisc.value=i=="storm"?0:1;for(let[c]of[[no],[io]])c.m.material.uniforms.uD.value.setRGB(...t.night?[.04,.07,.15]:i=="golden"?[.48,.47,.7]:i=="storm"?[.52,.6,.72]:[.38,.53,.82]);it.H&&it.bakeSun(Gt.uSun.value)}var w={pos:jt(),vel:jt(),yaw:0,rot:new me,st:"ground",lean:0,edge:0,slip:0,crouch:0,charge:0,prev:jt(),n:jt(0,1,0),rail:null},q={score:0,pend:0,mult:1,combo:[],comboT:0,time:0,best:{s:0,n:""},maxv:0,air:0,spin:0,flip:0,grabs:[],grab:-1,grabT:0,railD:0,railT:0,butter:0,butT:0,fin:!1,n:0,prog:0,dist:0},tv=["Safety","Right Safety","Mute","Japan","Nose Grab","Tail Grab","Blunt","Truck Driver"],Ve,Oe=Ai.read(),so=jt(0,1,0);function eo(i,t,e,n){let s=Math.hypot(e,n),r=.5,a=e/s,o=n/s;s<.5&&(a=Math.sin(w.yaw),o=Math.cos(w.yaw));let l=it.height(i,t),c=(l-it.height(i-a*r,t-o*r))/r,h=(it.height(i+o*.4,t-a*.4)-it.height(i-o*.4,t+a*.4))/.8;return{h:l,n:jt(-a*c-o*h,1,-o*c+a*h).normalize()}}var Fs=(i=w.rot)=>jt(0,0,1).applyQuaternion(i);function Us(i,t){let e=jt(Math.sin(t),0,Math.cos(t));e.addScaledVector(i,-e.dot(i)).normalize();let n=i.clone().cross(e);return new me().setFromRotationMatrix(new Ut().makeBasis(n,i,e))}function $c(i=0){let t=Ve.p,e=Math.min(i,t.length-2);if(!i){let l=c=>it.base(c[0],c[1]);for(;e<t.length*.25&&l(t[e])-l(t[e+6])<48*.1;)e++;e>=t.length*.25&&(e=0)}let n=t[e],s=t[e+1],r=e+1;for(;r<t.length-1&&Math.hypot(t[r][0]-n[0],t[r][1]-n[1])<12;)r++;let a=t[r][0]-n[0],o=t[r][1]-n[1];ho(n[0],n[1],Math.atan2(a,o),3)}function ho(i,t,e,n=2){w.pos.set(i,it.height(i,t),t),w.prev.copy(w.pos),w.yaw=e,w.vel.set(Math.sin(e)*n,0,Math.cos(e)*n),w.st="ground",w.rail=null,w.n=eo(i,t,w.vel.x,w.vel.z).n,w.rot.copy(Us(w.n,e)),w.lean=w.charge=w.slip=0,q.butter=0,no.reset(),io.reset(),Bt.yaw=e,Bt.init=1,q.pend=0,q.combo=[],q.comboT=0}function uo(){let i=0,t=1e9;Ve.p.forEach((e,n)=>{let s=Math.hypot(e[0]-w.pos.x,e[1]-w.pos.z);s<t&&(t=s,i=n)}),$c(i)}function Zc(){Lt.setup(it.routes[Q.route]||it.routes[0],Q.mode,Q.df),ev(),w.dead=0,Object.assign(q,{score:0,pend:0,mult:1,combo:[],comboT:0,time:0,best:{s:0,n:""},maxv:0,fin:!1,n:0,prog:0}),Ve=it.routes[Q.route]||it.routes[0],$c(0),it.boot=1,it.warm(w.pos),it.boot=0,Q.state="play",zs("hud"),li(_r[Q.mode].n+": "+Ve.n,_r[Q.mode].t),Ae.music(!0),eh()}function ev(){Tt("goals").innerHTML=Lt.goals().map(i=>`<li>${i[0]}</li>`).join(""),Tt("goals").className="",Tt("goals").offsetWidth,Tt("goals").className="show"}function Jc(i){let t=Lt.flow;Lt.flow=ge(Lt.flow+i),t<1&&Lt.flow>=1&&(li("In the flow","Double points, faster skis"),Ae.ping(7))}function nv(){Lt.crashes++,Lt.flow=0,Lt.lives<99&&--Lt.lives<=0&&(w.dead=1.6)}function Kc(){let i=Math.round(Math.abs(q.spin)/Math.PI)*180,t=Math.round(Math.abs(q.flip)/(2*Math.PI)),e=[],n=q.sw?"Switch ":"",s=["","","Double ","Triple ","Quad "];t&&i>=180?e.push(`${s[t]||""}${q.flip>0?"Rodeo":"Cork"} ${i}`):t?e.push(`${s[t]||""}${q.flip>0?"Frontflip":"Backflip"}`):i&&e.push(`${q.spin>0?"Left":"Right"} ${i}`);let r=[...new Set(q.grabs)].map(a=>tv[a]);return r.length&&e.push(r.join(" to ")),e.length?n+e.join(" "):q.air>.9?"Straight Air":""}function Rf(){return Math.round((Math.pow(Math.round(Math.abs(q.spin)/Math.PI),1.35)*110+Math.round(Math.abs(q.flip)/(2*Math.PI))*520+q.grabT*320+[...new Set(q.grabs)].length*120+q.air*90)*(q.sw?1.25:1)/10)*10}function ro(i,t){if(!i||t<=0)return;let e=i.replace(/^(Perfect|Sketchy) /,""),n=Lt.seen[e]||0;Lt.seen[e]=n+1,t=Math.round(t*Math.max(.2,1-.28*n)/10)*10,n&&(i+=" (repeat)"),Jc(ge(t/3600,.03,.28)*(n?.4:1)),q.combo.push(i),q.pend+=t,q.mult=q.combo.length,Lt.maxCombo=Math.max(Lt.maxCombo,q.mult),q.comboT=2.6,q.n++,t>q.best.s&&(q.best={s:t,n:i}),Ae.ping(q.combo.length);let s=Tt("trick");s.textContent=i,s.className="",s.offsetWidth,s.className="pop",th.send({t:"trick",n:i,p:t})}function Pf(){if(!q.pend)return;let i=Math.round(q.pend*(1+(q.mult-1)*.5)*(1+Lt.flow));q.score+=i,li("+"+i.toLocaleString(),q.combo.length>1?q.combo.length+" trick line":""),q.pend=0,q.combo=[],q.mult=1}var qc=0;function li(i,t=""){Tt("n1").textContent=i,Tt("n2").textContent=t,Tt("note").className="on",qc=2.4}function br(i){w.st!="crash"&&(w.st="crash",w.ct=0,nv(),w.rail=null,w.av=jt((Math.random()-.5)*9,(Math.random()-.5)*7,(Math.random()-.5)*9),w.vel.length()<4&&w.av.multiplyScalar(.4),q.pend=0,q.combo=[],q.comboT=0,q.mult=1,li(i||"Wipeout"),Ae.hit(1,320),Qc(90,1.4),jc(300,1),Bt.shake=.7)}function jc(i,t){try{if(ke&&ke.rumble)ke.rumble(i,t);else for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:i,strongMagnitude:t,weakMagnitude:t*.6})}catch{}}function Qc(i,t=1){for(let e=0;e<i;e++){let n=Math.random()*6.28,s=Math.random();gn.emit(w.pos.x+Math.cos(n)*s*.5,w.pos.y+.05,w.pos.z+Math.sin(n)*s*.5,w.vel.x*.55+Math.cos(n)*s*3.4*t,w.vel.y*.3+(1+Math.random()*2.6)*t,w.vel.z*.55+Math.sin(n)*s*3.4*t,.5+Math.random()*.8,Math.random()<.45?.03+Math.random()*.03:.22+Math.random()*.3)}}function Hc(){w.st="air",q.air=0,q.spin=0,q.flip=0,q.grabs=[],q.grab=-1,q.grabT=0,w.wy=w.wx=0;let i=w.vel;q.sw=Fs().dot(i)<0&&Math.hypot(i.x,i.z)>3,q.y0=w.pos.y,q.gap=0}function iv(i,t){let e=i.n,n=so.clone().applyQuaternion(w.rot),s=n.dot(e),r=Fs(),a=Math.hypot(w.vel.x,w.vel.z),o=Math.atan2(r.x,r.z),l=Math.atan2(w.vel.x,w.vel.z),c=Math.abs(In(o-l));c>Math.PI/2&&(c=Math.PI-c);let h=-w.vel.dot(e);w.pos.y=i.h;let u=Kc(),f=Rf(),d=q.air>.55,m=Lt.D,x=m.hold&&q.grab>=0&&q.gH>.25&&q.air>.5;if(s<m.ud||a>5&&c>m.off&&d||h>19||x)return w.yaw=o,br(s<m.ud?"Under-rotated":h>19?"Too flat, too big":x?"Let go of the grab before landing":"Caught an edge");let g=d&&u&&s>.955&&c<.16;w.st="ground",w.vel.addScaledVector(e,h);let p=s<Math.max(.72,m.ud+.14)||c>m.sk;w.vel.multiplyScalar(p?.72:1-Math.min(.12,h*.008)),w.yaw=o,w.n=e,w.land=ge(h/9,.15,1),q.air>.25&&(Ae.hit(ge(h/12,.12,.9),220),Qc(Math.round(ge(h*5,6,80)),ge(h/8,.4,1.3)),jc(90+h*8,ge(h/14,.1,1)),Bt.shake=Math.max(Bt.shake,ge(h/26,0,.45))),(d||Math.abs(q.spin)>2.6)&&(ro((p&&u?"Sketchy ":g?"Perfect ":"")+u,p?f>>1:g?f*1.3:f),g&&Jc(.06)),q.grab=-1}function sv(){let i=w.pos.clone(),t=w.vel.clone();for(let e=0;e<2.4;e+=.08)if(i.addScaledVector(t,.08),t.y-=9.81*.08,i.y<it.height(i.x,i.z))return{t:e,p:i,v:t};return{t:9,p:i,v:t}}var oi={t:9},gf=0;function xf(){if(!(w.vel.y>2.5&&q.air<.12)){for(let i of it.rails){let t=i.a[0],e=i.a[2];if(Math.abs(w.pos.x-t)>26||Math.abs(w.pos.z-e)>26)continue;let n=jt(...i.b).sub(jt(...i.a)).normalize(),s=w.pos.clone().sub(jt(...i.a)),r=s.dot(n);if(r<-.3||r>i.len-.6)continue;let a=s.addScaledVector(n,-r);if(Math.hypot(a.x,a.z)<.85&&a.y>-.55&&a.y<.42&&(w.vel.y<1.2||a.y<.1)){let l=w.vel.dot(n);if(Math.abs(l)<2.5)continue;let c=Kc(),h=Rf();w.st=="air"&&q.air>.4&&(Math.abs(q.spin)>2.4||q.grabs.length||Math.abs(q.flip)>5)&&ro(c+" On",h),w.st="rail",w.rail={r:i,d:n,s:r,v:l},q.railT=0;let u=Fs();return w.yaw=Math.atan2(u.x,u.z),w.ry0=w.yaw,w.ryv=0,w.rin=0,w.bal=(Math.random()<.5?-1:1)*.12,w.bv=0,w.rsd=Oe.sx>.2?-1:1,Ae.hit(.5,900),jc(60,.4),!0}}return!1}}function If(i){let t=Oe,e=w.pos,n=w.vel;w.prev.copy(e);let s=9.81;if(w.st=="crash"){w.ct+=i,n.y-=s*i,e.addScaledVector(n,i);let a=it.height(e.x,e.z);if(e.y<a+.12){let l=eo(e.x,e.z,n.x,n.z);e.y=a+.12;let c=n.dot(l.n);c<0&&n.addScaledVector(l.n,-c*1.25);let h=Math.exp(-1.7*i);n.multiplyScalar(h),w.av.multiplyScalar(Math.exp(-1.1*i)),Math.random()<n.length()*.03&&Qc(3,.7)}let o=w.av.length();if(o>.01&&w.rot.premultiply(new me().setFromAxisAngle(w.av.clone().divideScalar(o),o*i)),!w.dead&&(w.ct>1.7||w.ct>.5&&t.e.jump)){let l=it.grad(e.x,e.z,8),c=Math.atan2(-l[0],-l[1]),h=it.hitTree(e.x,e.y,e.z,1.6),u=e.x,f=e.z;h&&(u-=h[0]*1.5,f-=h[1]*1.5);let d=[q.score];ho(u,f,c,3),q.score=d[0]}return}if(w.st=="rail"){let a=w.rail;q.railT+=i,a.v+=-a.d.y*s*i-Math.sign(a.v)*.35*i,a.s+=a.v*i;let o=jt(...a.r.a).addScaledVector(a.d,a.s);if(e.lerp(o,ae(25,i)),n.copy(a.d).multiplyScalar(a.v),w.ryv=Ce(w.ryv,-t.sx*7,ae(6,i)),Math.abs(t.sx)<.1){let h=Math.atan2(n.x,n.z),u=Math.round(In(w.yaw-h)/(Math.PI/2));!w.rin&&u%2==0&&(u=u?1:w.rsd);let f=u*Math.PI/2+h;w.yaw+=In(f-w.yaw)*ae(7,i)}if(w.yaw+=w.ryv*i,Lt.D.rail){let h=Lt.D.rail;if(w.bv+=(w.bal*(2.6+q.railT*.5)*h+Math.sin(q.railT*3.1+a.r.a[0])*1.5*h+t.sx*7.5)*i,w.bv*=Math.exp(-1.6*i),w.bal+=w.bv*i,w.ryv=0,Math.abs(w.bal)>1){e.y+=.05,w.vel.x+=a.d.z*w.bal*2,w.vel.z-=a.d.x*w.bal*2,br("Lost your balance");return}}else Math.abs(t.sx)>.3&&(w.rin=1);let l=so.clone().addScaledVector(a.d,-a.d.y).normalize();w.rot.slerp(Us(l,w.yaw),ae(18,i)),w.crouch=Ce(w.crouch,.5,ae(8,i)),t.jump&&(w.charge=Math.min(1,w.charge+i*2.4));let c=!t.jump&&w.charge>0;if(c||a.s>a.r.len||a.s<-.2){let h=Math.atan2(n.x,n.z),u=Math.abs(In(w.yaw-h)),f=u>.7&&u<2.45?a.r.type=="log"?"Log Slide":a.r.type=="box"?"Box Slide":"Rail Slide":u>=2.45?"Switch 50-50":"50-50",d=Math.round(Math.abs(In(w.yaw-w.ry0))/Math.PI)*180;ro(f+(d?" "+d:""),Math.round((q.railT*260+d*.8+60)/10)*10),e.y+=.05,Hc(),n.y+=c?2.4+w.charge*2.6:.5,w.charge=0,w.rail=null,w.rcd=.35}return}if(w.rcd=Math.max(0,(w.rcd||0)-i),w.st=="air"){q.air+=i,n.y-=s*i,n.multiplyScalar(1-.0022*n.length()*i),(gf-=i)<0?(oi=sv(),gf=.09):oi.t-=i;let a=t.grab;a>=0&&q.air>.1?(q.grab!=a&&(q.grab=a,q.gH=0),q.gH+=i,q.gH>.22&&(q.grabT+=i,q.grabs[q.grabs.length-1]!=a&&q.grabs.push(a))):q.grab=-1;let o=q.grab>=0?1.12:1,l=-t.sx*8.2*o,c=t.sy*7.6*o,h=oi.t<.42;w.wy=Ce(w.wy,l,ae(Math.abs(l)>Math.abs(w.wy)?4.2:2.6,i)),w.wx=Ce(w.wx,Math.abs(t.sy)>.25?c:0,ae(4,i));let u=new me().setFromAxisAngle(jt(0,1,0),w.wy*i);w.rot.multiply(u),w.rot.multiply(u.setFromAxisAngle(jt(1,0,0),w.wx*i)).normalize(),q.spin+=w.wy*i,q.flip+=w.wx*i;let f=Math.abs(t.sx)<.2&&Math.abs(t.sy)<.25;if(f||h){let m=it.grad(oi.p.x,oi.p.z,1.5),x=jt(-m[0],1,-m[1]).normalize(),g=Math.atan2(n.x,n.z),p=Fs(),v=so.clone().applyQuaternion(w.rot),_=Math.atan2(p.x,p.z);v.y<0&&(_+=Math.PI);let y=g+(Math.abs(In(_-g))>Math.PI/2?Math.PI:0),A=Us(x,y),S=w.rot.angleTo(A),E=f?Lt.D.help:Lt.D.near;if(E>0&&S<(f?2:.9)){let P=(f?oi.t<.6?7.5:2.2:3.2)*E,b=w.rot.clone();w.rot.slerp(A,ae(P,i));let M=Fs();v.y>.3&&(q.spin+=In(Math.atan2(M.x,M.z)-Math.atan2(p.x,p.z)))}f&&(w.wy*=Math.exp(-3*i),Lt.D.help>.3&&S>=2&&v.y<.5&&Math.abs(q.flip)>1.6?w.wx=Ce(w.wx,Math.sign(q.flip)*8.4,ae(9,i)):w.wx*=Math.exp(-5*i))}if(e.addScaledVector(n,i),w.crouch=Ce(w.crouch,q.grab>=0?1.1:.6,ae(6,i)),!w.rcd&&xf())return;let d=it.height(e.x,e.z);if(q.gap=Math.max(q.gap,e.y-d),e.y<=d){iv(eo(e.x,e.z,n.x,n.z),i);return}}else{let a=eo(e.x,e.z,n.x,n.z),o=a.n;w.n.lerp(o,ae(30,i)).normalize();let l=e.y<=a.h+.02,c=n.length(),h=jt(Math.sin(w.yaw),0,Math.cos(w.yaw));h.addScaledVector(o,-h.dot(o)).normalize();let u=o.clone().cross(h),f=it.piste(e.x,e.z),d=t.butter&&!t.jump;if(n.y-=s*1.22*i,l){let g=n.dot(o);if(g<0){let A=n.length();n.addScaledVector(o,-g);let S=n.length();S>1&&-g<4&&n.multiplyScalar(Math.min(1,1+(A-S)/S*.8))}let p=n.dot(h),v=n.dot(u);w.lean=Ce(w.lean,t.sx,ae(9,i));let _=(.75+15/(c+8.5))*(1-t.tuck*.35)*(t.brake>.3?1.35:1);if(d){w.wy=Ce(w.wy||0,-t.sx*6.5,ae(7,i)),w.yaw+=w.wy*i,q.butter+=w.wy*i,q.butT+=i;let A=Math.exp(-.8*i);v*=A,w.press=t.sy}else{if(q.butT>.2){let D=Math.round(Math.abs(q.butter)/Math.PI)*180;D&&ro(`${(w.press||0)>=0?"Nose":"Tail"} Butter ${D}`,D*.9|0)}q.butT=q.butter=0,w.wy=0,w.yaw-=w.lean*_*i;let A=Math.atan2(n.x,n.z),S=In(w.yaw-A),E=Math.abs(S)>Math.PI/2?In(S+Math.PI):S;Math.abs(t.sx)<.1&&c>2&&(w.yaw-=E*ae(3.2,i));let P=w.ice=Ce(w.ice||0,Lt.ice(e.x,e.z)*Lt.D.ice,ae(14,i)),b=Ce(3.6,6.6,f)*(t.brake>.2?.45:1)*(1-.8*P),M=Math.exp(-b*i),R=v*M,U=Math.sqrt(p*p+(v*v-R*R)*.72)-Math.abs(p);p+=(p<0?-1:1)*U,w.slip=Ce(w.slip,Math.abs(v)+Math.abs(w.lean)*c*.07,ae(12,i)),v=R}n.copy(h).multiplyScalar(p).addScaledVector(u,v),c=n.length();let y=Ce(.0046,.003,t.tuck)*(1-.16*Lt.flow)*c*c+.32+(1-f)*(.22+c*.018)+t.brake*7.5*(1-.6*(w.ice||0));if(c>0&&n.multiplyScalar(Math.max(0,1-y*i/Math.max(c,.3))),c<10&&t.brake<.2&&!d){let A=p<-.5?-1:1,S=(1-c/10)*5.5+Math.max(0,h.y*A)*12;n.addScaledVector(h,S*A*i),w.skate=1-c/10}else w.skate=0;if(c<1.4&&!t.brake){let A=it.grad(e.x,e.z,5),S=Math.hypot(A[0],A[1])||1;n.x+=h.x*2.4*i,n.z+=h.z*2.4*i,w.yaw+=In(Math.atan2(-A[0]/S,-A[1]/S)-w.yaw)*ae(t.sx?0:1.2,i)}}t.jump&&(w.charge=Math.min(1,w.charge+i*2.6));let m=t.jump?.55+w.charge*.45:t.tuck*.75;w.land=Math.max(0,(w.land||0)-i*2.6),w.crouch=Ce(w.crouch,Math.max(m,.22+w.land*.8,Math.abs(w.lean)*.42),ae(12,i)),w.rot.slerp(Us(w.n,w.yaw),ae(28,i)),e.addScaledVector(n,i);let x=it.height(e.x,e.z);if(!t.jump&&w.charge>0&&e.y<x+.3){let g=2.5+w.charge*3.3;w.charge=0,n.addScaledVector(w.n,g*.75),n.y+=g*.3,e.y=Math.max(e.y,x)+.06,Hc(),w.wy=-t.sx*3.6,w.wx=t.sy*2.2,w.crouch=0,Ae.hit(.22,500);return}e.y<x?e.y=x:e.y>x+.16&&(Hc(),w.charge=t.jump?w.charge:0,w.wy=-t.sx*2.5),!w.rcd&&w.st=="air"&&xf()}if(w.st!="crash"&&w.st!="rail"){let a=n.length(),o=it.hitTree(e.x,e.y,e.z,.62)||it.hitHouse(e.x,e.y,e.z);if(o){let l=Math.hypot(...o)||1;a>6?(n.x=n.x*.1-o[0]/l*3,n.z=n.z*.1-o[1]/l*3,br(w.st=="air"?"Tree hit":"Hit something solid")):(e.x-=o[0]/l*.3,e.z-=o[1]/l*.3,n.multiplyScalar(.5))}}if(!w.dead)for(let a of Lt.step(i,w,w.st=="air"))if(a[0]=="gate"){Ae.ping(Math.min(8,a[1]>>1)),wf(!0),a[1]%10==0&&li(a[1]+" gates in a row");let o=20+Math.min(30,a[1])*4;q.score+=o}else a[0]=="miss"?(Ae.hit(.4,140),wf(!1),li("Missed gate","+2 seconds")):a[0]=="close"?(q.score+=a[2],Jc(.05),q.pend||li(a[1],"+"+a[2]),Ae.ping(1)):a[0]=="solid"&&w.st!="crash"?n.length()>4?(n.x=n.x*.15+a[1]*3,n.z=n.z*.15+a[2]*3,n.y=Math.max(n.y,1.5),br(a[3]=="Rock"?"Hit a rock":"Hit another skier")):(e.x+=a[1]*.2,e.z+=a[2]*.2):a[0]=="buried"&&!w.dead&&(br("Buried"),Lt.lives=0,w.dead=1.6);let r=it.hd-45;(Math.abs(e.x)>r||Math.abs(e.z)>r)&&(li("Edge of the map","Back to the run"),uo())}var Lf=Gi.P;function vf(i,t){let e=w.vel.length(),n={},s=w.lean*ge(e/11,.25,1);if(w.st=="ground"){let l=w.crouch,c=Oe.brake,h=q.butT>0;n={c:l,fw:.38+l*.55,lx:-s*.55,hx:s*.3*-1,tw:s*.38,hz:0,head:-s*.5},n.L=[.42,1.02-l*.36,.36],n.R=[-.42,1.02-l*.36,.36],s>0?(n.R[1]-=.12*s,n.L[1]+=.1*s):(n.L[1]+=.12*s,n.R[1]-=.1*s),Oe.tuck>.5&&!Oe.jump&&l>.5&&(n.L=[.12,.8,.5],n.R=[-.12,.8,.5],n.fw=1.05,n.pl=[.08,-.12,-1],n.pr=[-.08,-.12,-1]),Oe.jump&&(n.L=[.46,.62,-.12],n.R=[-.46,.62,-.12]);let u=.155+l*.03+Math.abs(s)*.03,f=-s*.18,d=Math.tan(ge(s*.62,-.62,.62))*u*.92;n.sl=[u,-d,-s*.07,0,0,f],n.sr=[-u,d,s*.07,0,0,f],n.lx=-s*.75,n.hx=-s*.05,n.c+=.1*Math.abs(s);let m=it.height(w.pos.x,w.pos.z),x=m-(w.by??m);if(w.by=m,w.bs=Ce(w.bs||0,ge(x/Math.max(i,.008)/Math.max(e,4)+.25,-.5,.7),ae(16,i)),w.bv2=(w.bv2||0)+((w.bs*.32-(w.bo||0))*160-(w.bv2||0)*15)*i,w.bo=ge((w.bo||0)+w.bv2*i,-.16,.22),n.c+=w.bo+Math.sin(t*2.1)*.012,(w.skate||0)>.15&&Q.state=="play"&&!Oe.jump){let p=Math.sin(t*6.4),v=Math.min(1,w.skate*2);n.sl[4]=.3*v,n.sr[4]=-.3*v,n.sl[0]+=Math.max(0,p)*.16*v,n.sr[0]-=Math.max(0,-p)*.16*v,n.sl[1]+=Math.max(0,-p)*.09*v,n.sr[1]+=Math.max(0,p)*.09*v,n.hx+=p*.07*v,n.L[2]+=p*.24*v,n.R[2]-=p*.24*v,n.c+=.1*v}let g=s>.18?1:s<-.18?-1:0;if(g&&g!=w.sgn&&(w.sgn=g,w.plant=.34),(w.plant=Math.max(0,(w.plant||0)-i))>0&&e>3){let p=Math.sin((1-w.plant/.34)*Math.PI);w.sgn>0?(n.R[2]+=.22*p,n.R[1]-=.1*p,n.pr=[-.16,-1,-.1]):(n.L[2]+=.22*p,n.L[1]-=.1*p,n.pl=[.16,-1,-.1])}if(c>.2){let p=w.lean>0?-1:1;n.sl=[u,0,.05,0,p*1.05*c,-p*.4*c],n.sr=[-u,0,-.05,0,p*1.05*c,-p*.4*c],n.c=.5,n.tw=-p*.1}if(h){let p=Oe.sy>=0?1:-1;n.sl=[u+.04,0+(p>0?.12:.1),0,.26*p,.1*p,0],n.sr=[-u-.04,p>0?.12:.1,0,.26*p,-.1*p,0],n.hz=p*.26,n.c=.42,n.L=[.62,1.05,.1],n.R=[-.62,1.05,.1]}}else if(w.st=="air"){let l=w.wy||0,c=w.wx||0;if(n={c:w.crouch,fw:.5+Math.min(.5,Math.abs(c)*.09),tw:ge(l*.09,-.7,.7),head:ge(l*.09,-.6,.6)},n.L=[.56,1,.2],n.R=[-.56,1,.2],Math.abs(l)>3){let h=Math.sign(l);n.L=h>0?[.3,.85,-.3]:[.3,.86,.4],n.R=h>0?[-.3,.86,.4]:[-.3,.85,-.3]}else{let h=Math.sin(t*7)*.05;n.L[1]+=h,n.R[1]-=h}if(n.sl=[.17,.02,0,-.08,0,0],n.sr=[-.17,.02,0,-.08,0,0],oi.t<.35&&(n.c=.28),q.grab>=0){n.c=1.12,n.fw=1;let u=q.grab,f=d=>[d*.7,1.18,-.18];if(n.pl=[.3,-.2,-1],n.pr=[-.3,-.2,-1],u==0||u==1){let d=u?-1:1,m=[d*.27,.07,.05];d>0?(n.L=m,n.R=f(-1),n.lx=-.35):(n.R=m,n.L=f(1),n.lx=.35),n.sl=[.17,.03,0,-.1,0,d*.22],n.sr=[-.17,.03,0,-.1,0,d*.22]}else u==2?(n.L=[-.05,.1,.42],n.R=f(-1),n.sl=[.14,.1,.1,-.3,-.42,.2],n.sr=[-.1,.03,0,-.1,.34,0],n.tw=-.3):u==3?(n.R=[-.24,.1,-.3],n.L=f(1),n.sl=[.16,.05,.05,.25,.3,-.3],n.sr=[-.16,.05,0,.32,.3,-.4],n.tw=-.5,n.fw=.7):u==4?(n.R=[-.15,.36,.62],n.L=f(1),n.sl=[.17,.05,.1,-.42,0,0],n.sr=[-.15,.05,.1,-.52,0,0],n.fw=1.25,n.hz=-.1):u==5?(n.R=[-.18,.32,-.6],n.L=f(1),n.sl=[.17,.05,-.05,.38,0,0],n.sr=[-.17,.05,-.05,.52,0,0],n.fw=.35,n.tw=-.75,n.hz=.12):u==6?(n.R=[.02,.3,-.58],n.L=f(1),n.sl=[.1,.06,0,.45,.38,0],n.sr=[-.1,.02,0,.42,-.3,0],n.tw=-.7,n.fw=.4,n.hz=.1):(n.L=[.16,.38,.6],n.R=[-.16,.38,.6],n.sl=[.16,.05,.08,-.5,0,0],n.sr=[-.16,.05,.08,-.5,0,0],n.fw=1.3,n.hz=-.12)}}else if(w.st=="rail"){let l=(w.bal||0)*.9+Math.sin(t*5)*.06;n={c:.52,fw:.45,lx:l,L:[.66,1.02+l*.5,.05],R:[-.66,1.02-l*.5,.05],sl:[.24,0,0,0,0,0],sr:[-.24,0,0,0,0,0],tw:.25}}else{let l=c=>Math.sin(t*c)*.4;n={c:.6+l(5)*.5,fw:.4+l(4),lx:l(3),tw:l(4.4),L:[.6+l(7)*.3,.95+l(6),l(5)],R:[-.6+l(5)*.3,.95+l(8),l(6.5)],sl:[.26,.05,0,l(4),l(3)*1.2,l(5)],sr:[-.24,0,.1,l(5),-l(4),l(3.4)]}}if(Q.state=="menu"&&(n={c:.12,fw:.12,L:[.36,.92,.22],R:[-.36,.92,.22],pl:[.12,-1,-.05],pr:[-.12,-1,-.05],head:Math.sin(t*.5)*.25,hx:Math.sin(t*.8)*.012}),Q.state=="menu"){let l=jt(1,0,0).applyQuaternion(w.rot),c=d=>it.height(w.pos.x+l.x*d,w.pos.z+l.z*d)-w.pos.y-l.y*d,h=c(.15),u=c(-.15),f=Math.atan2(h-u,.3);n.sl=[.15,h+.004,0,0,0,f],n.sr=[-.15,u+.004,0,0,0,f]}Pe.uf.value=ge(e/24,.06,1.2),Pe.set(Lf(n),ae(w.st=="crash"?9:13,i));let r=.92,a=w.rot,o=Ti;if(w.st=="ground"){let l=new me().setFromAxisAngle(jt(0,0,1),s*.62*(q.butT>0?.2:1)*(Oe.brake>.2?.4:1));Pe.root.quaternion.copy(a).multiply(l),Pe.root.position.copy(o)}else if(w.st=="crash")Pe.root.quaternion.copy(a),Pe.root.position.copy(o).add(jt(0,.35,0)).sub(jt(0,.75,0).applyQuaternion(a));else if(w.st=="rail")Pe.root.quaternion.copy(a),Pe.root.position.copy(o);else{Pe.root.quaternion.copy(a);let l=1-Math.exp(-q.air*4);Pe.root.position.copy(o).add(jt(0,r*l,0)).sub(jt(0,r*l,0).applyQuaternion(a)),oi.t<.3&&Pe.root.position.lerp(o,1-oi.t/.3)}}function rv(i,t){let e=i.ln||0,n=Math.tan(e*.5)*.17;i.k.uf.value=.4,i.k.set(Lf({c:.34+Math.abs(e)*.12,fw:.5,lx:-e*.6,tw:e*.3,head:-e*.4,L:[.42,.95,.36],R:[-.42,.95,.36],sl:[.17,-n,0,0,0,-e*.15],sr:[-.17,n,0,0,0,-e*.15]}),ae(9,t));let s=it.grad(i.p.x,i.p.z,2);i.k.root.position.copy(i.p),i.k.root.quaternion.copy(Us(jt(-s[0],1,-s[1]).normalize(),i.yaw)).multiply(new me().setFromAxisAngle(jt(0,0,1),e*.5)),Math.random()<t*14*Math.abs(e)&&gn.emit(i.p.x,i.p.y+.05,i.p.z,Math.random()*2-1,1.2,Math.random()*2-1,.6,.22)}var yr=0;function av(i){if(w.st=="ground"&&w.pos.y<it.height(w.pos.x,w.pos.z)+.06){let t=w.vel.length(),e=Fs(),n=jt(1,0,0).applyQuaternion(w.rot),s=it.piste(w.pos.x,w.pos.z);if(yr+=t*i,yr>.28){yr=0;let c=.055+Math.min(.1,w.slip*.012)+(1-s)*.05,h=.65+.35*(1-s)+w.slip*.03;for(let[u,f]of[[no,.18],[io,-.18]]){let d=w.pos.x+n.x*f,m=w.pos.z+n.z*f;u.add(d,Math.max(it.height(d,m),w.pos.y-.05)+.022,m,n.x,n.y,n.z,c,h)}}let r=w.lean,o=(w.slip*.3+Oe.brake*t*.5+(1-s)*t*.13)*Math.min(1,t/7)*i*42;o=Math.floor(o)+(Math.random()<o%1?1:0);let l=r>.05?1:r<-.05?-1:0;for(let c=0;c<Math.min(o,14);c++){let h=Math.random()-.55,u=l||(Math.random()<.5?1:-1),f=.2*(Math.random()<.5?1:-1),d=Math.random();gn.emit(w.pos.x+e.x*h*1.3+n.x*f,w.pos.y+.03,w.pos.z+e.z*h*1.3+n.z*f,w.vel.x*(.35+d*.4)+n.x*u*t*.24*d,w.vel.y*.4+.5+d*Math.min(t*.17,3.2),w.vel.z*(.35+d*.4)+n.z*u*t*.24*d,.35+Math.random()*.75,Math.random()<.5?.02+Math.random()*.03:.16+Math.random()*.26)}}else if(yr<9){for(let t of[no,io])t.add(w.pos.x,w.pos.y,w.pos.z,0,0,0,.05,0);yr=10}if(w.st=="rail"&&Math.random()<.4){let t=w.pos;for(let e=0;e<2;e++)gn.emit(t.x,t.y,t.z,w.vel.x*.6+Math.random()*2-1,1+Math.random(),w.vel.z*.6+Math.random()*2-1,.4,.025)}if(w.st=="rail"&&w.rail.r.type=="rail")for(let t=0;t<3;t++){let e=w.pos;gn.emit(e.x,e.y+.02,e.z,w.vel.x*.45+Math.random()*5-2.5,1+Math.random()*3.2,w.vel.z*.45+Math.random()*5-2.5,.25+Math.random()*.4,.006)}Df(i);{let t=it.N,e=ge((w.pos.x/it.S+.5)*t|0,0,t-1),n=ge((w.pos.z/it.S+.5)*t|0,0,t-1),s=gn.m.material.uniforms.uLit;s.value=Ce(s.value,it.M[(n*t+e)*4+3]/255,ae(6,i))}gn.update(i,Os[Q.sky].wind)}var _f=[],yf=0;function Df(i){(yf-=i)<0&&(yf=1.2,_f=it.b.filter(e=>e.top&&Math.min(e[2],e[3])>6&&(e[0]*7+e[1]*3|0)%3==0&&Math.hypot(e[0]-w.pos.x,e[1]-w.pos.z)<260).slice(0,9));for(let e of _f)Math.random()<i*2.4&&gn.emit(e[0],e.top+.6,e[1],Math.random()-.3,1.5,Math.random()-.5,6+Math.random()*3,1.3);let t=Os[Q.sky].wind;if(Math.random()<i*t*26){let e=Math.random()*6.28,n=4+Math.random()*24,s=w.pos.x+w.vel.x+Math.cos(e)*n,r=w.pos.z+w.vel.z+Math.sin(e)*n;gn.emit(s,it.base(s,r)+.15,r,3+t*4,.35,1.2,.9+Math.random(),.3+Math.random()*.35)}}var Bt={yaw:0,pos:jt(),look:jt(),init:1,shake:0,fov:62,ox:0,oy:0},Ti=jt(),ov=["Chase","Close follow","Wide","Rider view"];function Mf(i,t){let e=w.vel,n=Math.hypot(e.x,e.z),s=e.length();n>1.5&&w.st!="crash"&&(Bt.yaw+=In(Math.atan2(e.x,e.z)-Bt.yaw)*ae(w.st=="air"?1.6:4.2,i)),Bt.ox=Ce(Bt.ox,w.st=="ground"&&!Oe.butter?Oe.cx*2.4:0,ae(4,i)),Bt.oy=Ce(Bt.oy,w.st=="ground"?Oe.cy*1.2:0,ae(4,i));let r=Q.cam,a=Bt.yaw-Bt.ox,o=w.st=="air"?Math.min(1,q.air*1.2):0,[l,c,h]=[[4.9,1.75,1],[3.2,.95,.95],[8.5,3.4,1.1],[0,0,0]][r],u=Jt.aspect<1?1.35:1,f=jt(Math.sin(a),0,Math.cos(a)),d=Ti.clone(),m=d.clone().addScaledVector(f,-(l+o*1.5+s*.028)*u);m.y=d.y+(c+o*.35-Bt.oy)*u-ge(e.y/Math.max(n,3),-.75,.3)*l*.62;let x=it.height(m.x,m.z)+.55;if(m.y<x&&(m.y=x),r==3){Pe.root.updateMatrixWorld();let p=Pe.head.getWorldPosition(jt()),v=Pe.root.quaternion;p.add(jt(0,.17,.14).applyQuaternion(v)),Jt.position.copy(p),Jt.up.copy(so).applyQuaternion(v),Jt.lookAt(p.clone().add(jt(0,-.22,1).applyQuaternion(v))),Pe.head.visible=!1}else{if(Pe.head.visible=!0,Jt.up.set(0,1,0),Oe.rear||Q.mode=="aval"&&Q.state=="play"&&Lt.t<2.7){let _=Oe.rear?5.5:7.5-Lt.t*.6,y=d.clone().addScaledVector(f,_);y.y=Math.max(it.height(y.x,y.z)+1.1,d.y+1.4),Jt.position.copy(y),Jt.lookAt(d.clone().add(jt(0,1.7,0))),Bt.init=1,Jt.fov=64,Jt.updateProjectionMatrix();return}let p=d.clone().add(jt(0,h,0)).addScaledVector(f,1.2+s*.03);Bt.init&&(Bt.pos.copy(m),Bt.look.copy(p),Bt.init=0),Bt.pos.x=Ce(Bt.pos.x,m.x,ae(14,i)),Bt.pos.z=Ce(Bt.pos.z,m.z,ae(14,i)),Bt.pos.y=Ce(Bt.pos.y,m.y,ae(w.st=="air"?5:10,i)),Bt.look.lerp(p,ae(18,i)),Bt.look.y=Ce(Bt.look.y,p.y,ae(18,i));let v=it.height(Bt.pos.x,Bt.pos.z)+.4;Bt.pos.y<v&&(Bt.pos.y=v),Jt.position.copy(Bt.pos),Jt.lookAt(Bt.look),Jt.rotateZ(-w.lean*(w.st=="ground"?.05*ge(s/20):0))}Q.mode=="aval"&&Q.state=="play"&&Lt.t>3&&(Bt.shake=Math.max(Bt.shake,ge(1-Lt.gap/110)*.5)),Bt.shake*=Math.exp(-5*i);let g=Bt.shake*.12+ge((s-24)/40)*.012;Jt.position.x+=Math.sin(t*47)*g,Jt.position.y+=Math.sin(t*59)*g,Bt.fov=Ce(Bt.fov,(r==3?84:60)+ge(s/34)*20,ae(3,i)),Jt.fov=Bt.fov*(Jt.aspect<1?1.12:1),Jt.updateProjectionMatrix()}function lv(i){let t=Ve||it.routes[0],e=t.p[0],n=w.yaw+.1+Math.sin(i*.09)*.4,s=innerWidth>innerHeight,r=w.pos.x,a=w.pos.y,o=w.pos.z,l=s?3.5:4.4;Jt.position.set(r+Math.sin(n+.95)*l,a+1.25,o+Math.cos(n+.95)*l);let c=it.height(Jt.position.x,Jt.position.z)+.7;Jt.position.y<c&&(Jt.position.y=c),Jt.up.set(0,1,0),Jt.lookAt(r,a+1.15,o),Jt.fov=s?46:58,Jt.updateProjectionMatrix(),s?Jt.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,0,innerWidth,innerHeight):Jt.setViewOffset(innerWidth,innerHeight,0,innerHeight*.24,innerWidth,innerHeight),Pe.head.visible=!0}var th=new Za("game",i=>{if(i.t=="hello"&&eh(),i.t=="cmd"){Ae.init();let t=i.a;if(t=="reset"&&Q.state=="play"&&uo(),t=="restart"&&it.H&&Zc(),t=="cam"&&ih(),t=="sky"&&it.H){let e=Object.keys(Os);co(e[(e.indexOf(Q.sky)+1)%4])}if(t=="pause"&&qi(),t=="tp"&&Q.state=="play"){let e=it.grad(i.x,i.z,8);ho(ge(i.x,-1980,1980),ge(i.z,-1980,1980),Math.atan2(-e[0],-e[1]),2),it.boot=1,it.warm(w.pos),it.boot=0}}});function eh(){if(!it.H)return;let i=288,t=new Array(i*i),e=new Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*it.S*.995,a=(n/(i-1)-.5)*it.S*.995;t[n*i+s]=Math.round(it.spl(it.H,it.N,(r+it.hd)*it.k,(a+it.hd)*it.k)),e[n*i+s]=it.samp(it.mf,r,a)>.4?1:0}th.send({t:"map",n:i,h:t,f:e,S:it.S,place:Yc.find(n=>n.id==Q.place).n,runs:it.runs.filter(n=>n.l>80).map(n=>({n:n.n,d:n.d,p:n.p})),lifts:it.lifts.map(n=>n.p),route:Ve?{n:Ve.n,p:Ve.p}:null,kick:it.features.map(n=>[n.x,n.z]),rails:it.rails.map(n=>[n.a[0],n.a[2]])})}function zs(i){for(let t of["menu","hud","pause","end","load"])Tt(t).hidden=t!=i;Tt("touch").hidden=!(i=="hud"&&(Ai.kind=="touch"||ao&&Ai.kind!="pad")),document.body.dataset.v=i,cv=0,setTimeout(()=>{i!="hud"?(i=="menu"?Tt("go"):Uf()[0])?.focus({preventScroll:!0}):document.activeElement?.blur()},30)}var cv=0,Uf=()=>[...document.querySelectorAll(".screen:not([hidden]) button,.screen:not([hidden]) a")].filter(i=>i.offsetParent);function hv(i){let t=Uf();if(!t.length)return;let e=document.activeElement;if(!t.includes(e)){t[0].focus();return}if(i.nx||i.ny){let n=e.getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=null,o=1e9;for(let l of t){if(l==e)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-s,u=c.y+c.height/2-r,f=h*i.nx+u*(i.nx?0:i.ny),d=Math.abs(i.nx?u:h);if(f<=4)continue;let m=f+d*2.4;m<o&&(o=m,a=l)}a&&(a.focus(),a.scrollIntoView({block:"nearest",inline:"nearest"}))}i.ok&&Ai.kind=="pad"&&e.click()}function Ds(){Tt("places").innerHTML=Yc.map(t=>`<button data-p="${t.id}" aria-pressed="${t.id==Q.place}"><b>${t.n}</b><span>${t.r}</span></button>`).join(""),Tt("runs").innerHTML=(it.H?it.routes:[]).map((t,e)=>`<button data-r="${e}" aria-pressed="${e==Q.route}"><i style="background:${Jx[t.d]||"#888"}"></i><b>${t.n.replace(/</g,"")}</b><span>${(t.l/1e3).toFixed(1)} km, ${t.dr} m drop${" "+[0,1,2].map(n=>fe.get("st."+Q.place+t.n+Q.mode+Q.df,[0,0,0])[n]?'<s class="on"></s>':"<s></s>").join("")}</span></button>`).join("");let i=fe.get("stars",0);Tt("stars").textContent=i+(i==1?" star":" stars"),Tt("modes").innerHTML=Object.entries(_r).map(([t,e])=>`<button data-m="${t}" aria-pressed="${t==Q.mode}">${e.n}</button>`).join(""),Tt("modet").textContent=_r[Q.mode].t,Tt("diffs").innerHTML=Object.entries(kc).map(([t,e])=>`<button data-d="${t}" aria-pressed="${t==Q.df}">${e.n}</button>`).join(""),Tt("difft").textContent={chill:"Easy landings. Crash as much as you like.",pro:"Three lives. Balance the rails, let go of grabs, watch the ice.",legend:"One life. No landing help. Good luck."}[Q.df],Tt("musb").textContent=Q.mus?"Music on":"Music off",Tt("skies").innerHTML=Object.entries(Os).map(([t,e])=>`<button data-s="${t}" aria-pressed="${t==Q.sky}">${e.n}</button>`).join(""),Tt("fits").innerHTML=xr.map((t,e)=>`<button data-f="${e}" ${t.need>i?"disabled":""} title="${t.need>i?t.need+" stars to unlock":t.n}" aria-label="${t.n} outfit${t.need>i?", needs "+t.need+" stars":""}" aria-pressed="${e==Q.fit}"><u style="background:#${t.j.toString(16).padStart(6,"0")}"></u><u style="background:#${t.p.toString(16).padStart(6,"0")}"></u></button>`).join(""),Tt("quals").innerHTML=Object.keys(Gc).map(t=>`<button data-q="${t}" aria-pressed="${t==Q.q}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}async function nh(i){Q.state="load",Q.place=i,fe.set("place",i),zs("load"),Tt("ln").textContent=Yc.find(e=>e.id==i).n;let t=e=>{Tt("lb").style.transform=`scaleX(${e})`};t(.05),await new Promise(e=>setTimeout(e,30));try{await it.load(i,t)}catch(e){Tt("ln").textContent="Could not load this mountain. Check the connection, then reload.",console.error(e);return}Q.route=0,Ve=it.routes[0],co(Q.sky),t(.8),await new Promise(e=>setTimeout(e,20)),Ff(),eh()}function Nf(){$c(0),w.vel.set(0,0,0);let i=it.grad(w.pos.x,w.pos.z,4);w.yaw=Math.atan2(-i[0],-i[1])+1.45,w.rot.copy(Us(jt(-i[0]*.12,1,-i[1]*.12).normalize(),w.yaw))}function Ff(){Q.state="menu",Lt.clear(),Ae.music(!1),Nf(),Ti.copy(w.pos),it.boot=1,it.warm(w.pos),it.boot=0,Ds(),zs("menu")}function qi(){Q.state=="play"?(Q.state="pause",zs("pause")):Q.state=="pause"&&(Q.state="play",zs("hud"))}function ih(){Q.cam=(Q.cam+1)%4,fe.set("cam",Q.cam),Bt.init=1,li(ov[Q.cam])}function bf(i){i||Pf(),q.fin=!0,Q.state="end",Ae.music(!1);let t=Q.mode+Q.df,e=q.time+Lt.miss*2,n=i?[0,0,0]:Lt.goals().map(d=>d[1]({s:q.score,t:e})?1:0),s="st."+Q.place+Ve.n+t,r=fe.get(s,[0,0,0]),a=r.map((d,m)=>d|n[m]),o=a.reduce((d,m)=>d+m,0)-r.reduce((d,m)=>d+m,0);fe.set(s,a),o&&fe.set("stars",fe.get("stars",0)+o),Tt("egoals").innerHTML=Lt.goals().map((d,m)=>`<li class="${n[m]?"ok":""}">${d[0]}</li>`).join("");let l="hs."+Q.place+Ve.n+t,c=fe.get(l,0),h=!i&&q.score>c;h&&fe.set(l,q.score);let u=n.reduce((d,m)=>d+m,0),f=i?Q.mode=="aval"?"Buried":"Out of lives":["Finished","Good run","Great run","Flawless"][u];Tt("emd").textContent=f,Tt("ert").textContent=Ve.n,Tt("esc").textContent=q.score.toLocaleString(),Tt("ehs").textContent=h?"New personal best":`Best ${c.toLocaleString()}`,Tt("est").innerHTML=[["Time",zf(e)],...Q.mode=="race"?[["Gates",`${Lt.hit} of ${Lt.gates.length}`]]:[],["Stars",`${fe.get("stars",0)} total`],["Top speed",Math.round(q.maxv*3.6)+" km/h"],["Tricks landed",q.n],["Best trick",q.best.n||"None"]].map(([d,m])=>`<div><dt>${d}</dt><dd>${m}</dd></div>`).join(""),zs("end")}var Sf=0;function wf(i){let t=Tt("info");t.style.color=i?"#9dffb0":"#ff9a80",clearTimeout(Sf),Sf=setTimeout(()=>t.style.color="",350)}var zf=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}.${Math.floor(i%1*10)}`;document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;Ae.init();let e=t.dataset;if(e.p&&e.p!=Q.place)nh(e.p);else if(e.r!=null)Q.route=+e.r,Ve=it.routes[Q.route],Nf(),Ti.copy(w.pos),it.boot=1,it.warm(w.pos),it.boot=0,Ds(),Tt("runs").children[Q.route].focus();else if(e.s)co(e.s),Ds(),document.querySelector(`[data-s=${e.s}]`)?.focus();else if(e.m)Q.mode=e.m,fe.set("mode",e.m),Ds(),document.querySelector(`[data-m=${e.m}]`).focus();else if(e.d)Q.df=e.d,fe.set("df",e.d),Ds(),document.querySelector(`[data-d=${e.d}]`).focus();else if(e.a=="mus")Q.mus=Ae.mus=!Q.mus,fe.set("mus",Q.mus),Q.mus||Ae.music(!1),Tt("musb").textContent=Q.mus?"Music on":"Music off";else if(e.f)Q.fit=+e.f,fe.set("fit",Q.fit),Pe.setFit(Q.fit),Ds(),Tt("fits").children[Q.fit].focus();else if(e.q)fe.set("q",e.q),fe.set("place",Q.place),location.reload();else if(e.a=="go")Zc();else if(e.a=="resume")qi();else if(e.a=="pause")qi();else if(e.a=="menu")Ff();else if(e.a=="reset")uo(),qi();else if(e.a=="cam")ih();else if(e.a=="snd")Q.snd=Ae.on=!Ae.on,fe.set("snd",Q.snd),Tt("sndb").textContent=Q.snd?"Sound on":"Sound off";else if(e.a=="deck")ke&&ke.toggleDeck?ke.toggleDeck():window.open("deck.html","falldeck","width=720,height=620");else if(e.a=="help")Tt("help").hidden=!Tt("help").hidden;else if(e.a=="full"){let n=document.documentElement;document.fullscreenElement?document.exitFullscreen():n.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}});document.addEventListener("visibilitychange",()=>{document.hidden&&Q.state=="play"&&qi()});(matchMedia("(display-mode: standalone)").matches||navigator.standalone||ke)&&(Tt("inst").hidden=!0);(!document.documentElement.requestFullscreen||ke)&&(Tt("fullb").hidden=!0);Tt("sndb").textContent=Q.snd?"Sound on":"Sound off";var Tf=0,ja=0,Qa=16,Af=0;var Ef=0,to=1/120;function sh(i){let t=i/1e3,e=Math.min(.05,t-Tf||.016);if(Tf=t,Of(e,t),Ln.render(e),Q.state=="play"&&!window.__lock&&(Qa=Ce(Qa,e*1e3,.05),++Af>90)){Af=0;let n=Wi;Qa>21&&Wi>.6?Wi-=.1:Qa<14.5&&Wi<1&&(Wi+=.05),n!=Wi&&lo()}requestAnimationFrame(sh)}function Of(i,t){Gt.uTime.value=t,Oe=window.__inp?{...Ai.read(),...window.__inp}:Ai.read();let e=Oe.e;if(Q.state=="play"){for(e.pause&&qi(),e.cam&&ih(),e.reset&&uo(),ja+=i;ja>=to;)If(to),Oe.e.jump=0,ja-=to;Ti.lerpVectors(w.prev,w.pos,ja/to),w.pos.distanceTo(w.prev)>3&&Ti.copy(w.pos);let r=w.vel.length();if(q.time+=i,q.maxv=Math.max(q.maxv,r),w.dead&&(w.dead-=i)<=0){w.dead=0,bf(!0);return}Lt.visuals(i,w,rv),w.st=="ground"&&q.comboT>0&&!q.butT&&(q.comboT-=i,q.comboT<=0&&Pf()),vf(i,t),av(i),Mf(i,t),Ae.upd(r,w.st=="ground",w.slip*.12+Oe.brake*.8+(w.ice||0)*.7,w.st=="rail",Q.mode=="aval"?ge(1-Lt.gap/170):0),Ae.flow=Q.mode=="aval"?.7:Lt.flow,(Ef-=i)<0&&(Ef=.066,uv(r));let a=Ve.p[Ve.p.length-1];!w.dead&&w.st!="crash"&&(Math.hypot(a[0]-w.pos.x,a[1]-w.pos.z)<24||Lt.sp>Lt.len-20&&Lt.dist<30)&&bf()}else Q.state!="load"&&Q.state!="boot"&&(Q.state=="pause"&&e.pause?qi():hv(e)),Ae.upd(0,0,0,0),Q.state=="menu"?(w.wy=0,vf(i,t),lv(t),Df(i),gn.update(i,Os[Q.sky].wind)):Q.state=="end"&&(Bt.yaw+=i*.12,w.vel.multiplyScalar(Math.exp(-2*i)),Mf(i,t),gn.update(i));if(Q.state!="menu"&&Jt.view&&Jt.clearViewOffset(),it.H){it.update(Jt.position),Gt.uNear.value=Ke.nr,Gt.uRid.value.copy(Q.state=="menu"?w.pos:Ti);let r=Gt.uSun.value,a=Mr*2/Ke.sh,o=Q.state=="menu"?w.pos:Ti,l=o.clone().addScaledVector(jt(Math.sin(Bt.yaw),0,Math.cos(Bt.yaw)),14);cn.target.position.set(Math.round(l.x/a/4)*a*4,Math.round(l.y/a/4)*a*4,Math.round(l.z/a/4)*a*4),cn.position.copy(cn.target.position).addScaledVector(r,200);let c=o.clone().addScaledVector(jt(Math.sin(Bt.yaw),0,Math.cos(Bt.yaw)),95);Wc.distanceTo(c)>16&&(Wc.copy(c),xn.target.position.copy(c),xn.position.copy(c).addScaledVector(r,550),xn.shadow.needsUpdate=!0)}Sr.material.uniforms.uC.value.copy(Jt.position),Jt.updateMatrixWorld();let n=Jt.position.clone().addScaledVector(Gt.uSun.value,1e4).project(Jt),s=jt(0,0,-1).applyQuaternion(Jt.quaternion).dot(Gt.uSun.value);Xi.uniforms.uSunP.value.set(n.x*.5+.5,n.y*.5+.5,s>0?ge(s*2):0),Xi.uniforms.uT.value=t%10,Xi.uniforms.uSp.value=Q.state=="play"?ge((w.vel.length()-13)/22):0,qc>0&&(qc-=i)<=0&&(Tt("note").className="")}function uv(i){Tt("kmh").textContent=Math.round(i*3.6),Tt("score").textContent=q.score.toLocaleString(),Tt("pend").textContent=q.pend?`${Math.round(q.pend).toLocaleString()} \xD7 ${1+(q.mult-1)*.5}`:"";let t="";if(w.st=="air"&&q.air>.35?t=Kc():w.st=="rail"&&(t="Grinding"),t){let s=Tt("trick");s.textContent=t,s.className="live"}else Tt("trick").className=="live"&&(Tt("trick").className="");let e=0,n=1e9;Ve.p.forEach((s,r)=>{let a=(s[0]-w.pos.x)**2+(s[1]-w.pos.z)**2;a<n&&(n=a,e=r)}),q.prog=e/(Ve.p.length-1),Tt("prog").style.transform=`scaleY(${q.prog})`,Tt("lives").innerHTML=Lt.lives>9?"":"<i></i>".repeat(Math.max(0,Lt.lives)),Tt("flow").style.transform=`scaleX(${Lt.flow})`,Tt("flow").parentNode.className=Lt.flow>=.98?"full":"",Tt("info").textContent=Q.mode=="race"?`${zf(q.time+Lt.miss*2)}   gate ${Lt.hit+Lt.miss}/${Lt.gates.length}`:Q.mode=="aval"?Lt.t<3?"Go!":`Avalanche ${Math.max(0,Math.round(Lt.gap))} m behind`:"",Tt("info").className=Q.mode=="aval"&&Lt.gap<45?"hot":"",Tt("bal").hidden=!(w.st=="rail"&&Lt.D.rail),Tt("balm").style.left=50+w.bal*48+"%",Tt("alt").textContent=Math.round(w.pos.y).toLocaleString()+" m",Tt("chg").style.transform=`scaleX(${w.charge})`,Tt("touch").hidden=!(Ai.kind=="touch"||ao&&Ai.kind=="key"),Tt("rearb").hidden=Q.mode!="aval",th.send({t:"s",x:w.pos.x,z:w.pos.z,y:w.yaw,al:w.pos.y,sp:i*3.6,sc:q.score,pe:q.pend,mu:1+(q.mult-1)*.5,st:w.st,tr:t,tm:q.time,pg:q.prog,rn:Ve.n,mx:q.maxv*3.6,gr:it.spl?Math.round(Math.atan(Math.hypot(...it.grad(w.pos.x,w.pos.z,6)))*57.3):0})}window.__g={play:Lt,snd:Ae,P:w,G:q,S:Q,Q:Ke,world:it,cam:Jt,cs:Bt,step:If,tick:Of,comp:Ln,startRun:Zc,applySky:co,sk:Pe,place:ho,R:Hn,loadPlace:nh,resize:lo,frame:sh,scene:Xe};"serviceWorker"in navigator&&location.protocol=="https:"&&!ke&&navigator.serviceWorker.register("sw.js").catch(()=>{});Promise.all([sf(),df(),document.fonts?.load?.("850 40px Fam")]).catch(i=>console.error(i)).then(()=>((xr[Q.fit]?.need||0)>fe.get("stars",0)&&(Q.fit=0),Pe=new Gi(Q.fit),Xe.add(Pe.root),window.__g.sk=Pe,nh(Q.place))).then(()=>requestAnimationFrame(sh));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
