// Sculpts the rider with signed distance fields and bakes meshes, skin weights and ambient occlusion.
import fs from 'fs';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,L=Math.hypot,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const cap=(x,y,z,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],h=cl((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return L(px-bx*h,py-by*h,pz-bz*h)-(r1+(r2-r1)*h)};
const sm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},el=(x,y,z,rx,ry,rz)=>{const k=L(x/rx,y/ry,z/rz),g=L(x/rx/rx,y/ry/ry,z/rz/rz);return g<1e-6?-Math.min(rx,ry,rz):k*(k-1)/g};
const bx=(x,y,z,a,b,c,r)=>{const u=Math.abs(x)-a+r,v=Math.abs(y)-b+r,w=Math.abs(z)-c+r;return L(Math.max(u,0),Math.max(v,0),Math.max(w,0))+Math.min(Math.max(u,v,w),0)-r};
const h3=(i,j,k)=>{let n=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return n-Math.floor(n)};
const vn=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const l=(a,b,t)=>a+(b-a)*t;return l(l(l(h3(i,j,k),h3(i+1,j,k),u),l(h3(i,j+1,k),h3(i+1,j+1,k),u),v),l(l(h3(i,j,k+1),h3(i+1,j,k+1),u),l(h3(i,j+1,k+1),h3(i+1,j+1,k+1),u),v),w)};
const ridge=(x,y,z)=>{const n=1-Math.abs(2*vn(x+vn(y*.7,z,x)*.9,y,z)-1);return n*n};
const SX=.185,HX=.095,J=s=>({sh:[SX*s,1.42,0],eb:[(SX+.2)*s,1.21,0],wr:[(SX+.385)*s,1.025,.02],hd:[(SX+.47)*s,.94,.03],hp:[HX*s,.90,0],kn:[(HX+.025)*s,.50,.02],an:[(HX+.03)*s,.10,-.01]}),JJ=[J(1),J(-1)];
const PR=[[.785,.192,.152,-.004],[.86,.186,.150,-.008],[1.0,.160,.124,-.004],[1.12,.164,.124,.002],[1.28,.180,.134,0],[1.38,.172,.120,-.006],[1.46,.120,.092,-.008],[1.55,.086,.080,.004]];
const prof=y=>{let i=0;while(i<PR.length-2&&y>PR[i+1][0])i++;const a=PR[i],b=PR[i+1],t=ss(0,1,cl((y-a[0])/(b[0]-a[0])));return[1,2,3].map(k=>a[k]+(b[k]-a[k])*t)};
function body(x,y,z){const ax=Math.abs(x),J0=x>=0?JJ[0]:JJ[1],s=x>=0?1:-1;
 // jacket
 const[wx,wz,oz]=prof(y),q=L(x/wx,(z-oz)/wz);let d=(q-1)*Math.min(wx,wz)*.93;d=Math.max(d,.787-y);d=Math.max(d,y-1.535);
 d=sm(d,cap(x,y,z,[-.125,1.405,-.012],[.125,1.405,-.012],.088,.088),.09);
 const fold=ridge(x*11,y*6.5+x*4*s,z*9)*.0085+ridge(x*19,y*13,z*17)*.003;d-=fold*(1-ss(1.33,1.47,y))*.95;d+=.004*(1-ss(.0,.012,Math.abs(y-.825)));
 // collar opening and folded hood
 if(y>1.42)d=Math.max(d,-cap(x,y,z,[0,1.47,.012],[0,1.66,.02],.062,.082));
 let hd=el(x,y-1.462,z+.118,.128,.062,.072);hd=Math.max(hd,-el(x,y-1.512,z+.098,.092,.062,.052));d=sm(d,hd-ridge(x*9,y*14,z*9)*.006,.035);
 // chest and hand pockets
 if(z>0){d=Math.min(d,bx(x-.082,y-1.212,z-.128,.045,.036,.018,.008));const u=ax-.112,v=y-.965,c=.94,t=.34;d=Math.min(d,bx(u*c+v*t,-u*t+v*c,z-.112,.010,.066,.020,.007))}
 // sleeve
 const al=(ax-SX)*.69-(y-1.42)*.724,ef=Math.exp(-Math.pow((al-.29)/.09,2)),wf=ss(.36,.5,al);const rg=Math.sin(al*105+Math.sin(z*38+x*20)*1.3);const sf=(ef*.0065+wf*.0045)*rg+ridge(x*15,y*15,z*12)*.0055;
 let a=cap(x,y,z,J0.sh,J0.eb,.081,.068);a=sm(a,cap(x,y,z,J0.eb,J0.wr,.071,.061),.035);a=Math.max(a-sf,al-.478);if(al>.1||ax>.16)d=sm(d,a,al<.16?.055:.02);else d=sm(d,a,.055);
 // pants
 let p=1;if(y<1){p=cap(x,y,z,J0.hp,J0.kn,.101,.086);const bell=.085+.021*ss(.42,.10,y);let c=cap(x,y,z,J0.kn,J0.an,bell,bell);c=Math.max(c,.105-y);p=sm(p,c,.06);p=sm(p,el(x-.066*s,y-.880,z+.040,.092,.100,.090),.06);p=sm(p,el(x,y-.93,z,.150,.10,.118),.05);
  const kn=Math.exp(-Math.pow((y-.50)/.09,2)),st=ss(.36,.14,y);p-=(kn*.0055+st*.0085)*Math.sin(y*92+Math.sin(z*30+x*24)*1.5)+ridge(x*13,y*7,z*13)*.0095+ridge(x*24,y*15,z*24)*.003;
  p=Math.min(p,bx(ax-.205,y-.64,z+.005,.014,.075,.062,.010)-.001);const id=cap(x,y,z,JJ[s>0?1:0].hp,JJ[s>0?1:0].kn,.101,.086);if(y>.74)p=sm(p,id,.02);p+=.034*ss(.790,.84,y);if(y<.735)p=Math.max(p,.013*ss(.735,.70,y)-ax);d=Math.min(d,p)}
 // glove: gauntlet, palm, curled fingers and thumb around the pole grip
 if(al>.40&&ax>.40){const A=[.69*s,-.724,.03],W=J0.wr,P=(t,n,w)=>[W[0]+A[0]*t-.724*s*n,W[1]+A[1]*t-.69*n,W[2]+w+t*.08];let g=cap(x,y,z,P(-.045,0,0),P(.012,0,0),.054,.043);g=sm(g,cap(x,y,z,P(.02,.002,-.018),P(.072,.004,-.018),.030,.028),.02);g=sm(g,cap(x,y,z,P(.02,.002,.018),P(.072,.004,.018),.030,.028),.02);
  for(let i=0;i<4;i++){const w=(i-1.5)*.0235,l=.096-Math.abs(i-1.3)*.005,k=P(.074,.004,w),m=P(l+.012,.022,w),t=P(l-.012,.052,w*.95),e=P(l-.040,.050,w*.95);g=sm(g,cap(x,y,z,k,m,.0155,.0145),.006);g=sm(g,cap(x,y,z,m,t,.0145,.0135),.005);g=sm(g,cap(x,y,z,t,e,.0135,.012),.005)}
  g=sm(g,cap(x,y,z,P(.018,.016,.034),P(.055,.044,.040),.0175,.0155),.012);g=sm(g,cap(x,y,z,P(.055,.044,.040),P(.076,.056,.014),.0155,.0135),.006);d=Math.min(d,g)}
 return d}
// head, origin at the neck
const HE=(x,y,z)=>el(x,y-.148,z+.010,.121,.124,.146);
const lens=(x,y,z,k)=>{const a=Math.atan2(x,z),yy=y-.112-.014*Math.exp(-Math.pow(a/.16,2))*(y<.112?1:0);return Math.pow(Math.pow(Math.abs(a)/(.93*k),4)+Math.pow(Math.abs(yy)/(.050*(k*.6+.4*k*k)),4),.25)-1};
const H={
 helmet(x,y,z){let d=HE(x,y,z);const cut=.070+.105*ss(.015,.085,z)-.040*ss(-.02,-.10,z);d=Math.max(d,(cut-y)*.8);d=Math.max(d,-el(x,y-.125,z,.100,.104,.124));const r=sm(d,cap(Math.abs(x),y,z,[.0,.176,.137],[.088,.170,.088],.0075,.006),.018);d=r;for(let i=0;i<3;i++){d=Math.max(d,-cap(Math.abs(x),y,z,[.026+i*.002,.262-i*.012,.060-i*.052],[.030+i*.003,.268-i*.013,.030-i*.052],.0075,.0075))}d+=.0022*Math.max(0,1-Math.abs(Math.abs(x)-.062)/.004)*(y>.17?1:0);return d},
 pads(x,y,z){const a=Math.abs(x);let d=el(a-.098,y-.076,z+.012,.021,.048,.041);d=sm(d,el(x,y-.055,z+.085,.075,.030,.040),.02);return sm(d,cap(a,y,z,[.092,.045,.005],[.030,-.012,.062],.005,.005),.006)},
 frame(x,y,z){const s=Math.abs(el(x,y-.112,z-.002,.108,.30,.130))-.0085;const o=lens(x,y,z,1.0)*.045,i=lens(x,y,z,.86)*.045;return z<0?1:Math.max(s,o,-i)},
 lens(x,y,z){const bul=.007;const s=Math.max(el(x,y-.112,z-.002,.108+bul,.26,.130+bul),-el(x,y-.112,z-.002,.094,.24,.112));return z<0?1:Math.max(s,lens(x,y,z,.89)*.045)},
 strap(x,y,z){const a=Math.abs(Math.atan2(x,z));const s=Math.max(HE(x,y,z)-.0048,-HE(x,y,z)-.014);return Math.max(s,Math.abs(y-.118-.012*ss(1.2,3.1,a))-.0185,(.88-a)*.1)},
 face(x,y,z){let d=el(x,y-.108,z-.006,.079,.112,.092);d=sm(d,cap(x,y,z,[0,.108,.092],[0,.078,.110],.009,.0125),.014);return d},
 buff(x,y,z){let d=el(x,y-.058,z-.012,.082,.070,.098);d=sm(d,cap(x,y,z,[0,-.05,0],[0,.03,.004],.068,.070),.05);d=sm(d,el(x,y-.066,z-.098,.020,.020,.018),.03);d-=ridge(x*13,y*28,z*13)*.0045*ss(.05,-.02,y);return Math.max(d,y-.079+.02*ss(.02,.1,Math.abs(x)))}};
// boot, ski-local
const BT={shell(x,y,z){let d=bx(x*(1-.25*ss(.02,.16,z)*-1),y-.078,z-.005,.047,.036,.158,.026);d=sm(d,cap(x,y,z,[0,.105,.075],[0,.135,.02],.040,.050),.04);d=sm(d,cap(x*1.08,y,z,[0,.115,-.062],[0,.165,-.056],.058,.060),.04);let c=cap(x*1.05,y,z,[0,.17,-.056],[0,.325,-.006],.066,.071);c=Math.max(c,y-.335+z*.1);const g=Math.min(d,c);return sm(d,c,.008)+.0016*Math.max(0,1-Math.abs(x)/.003)*(z>0?1:0)},
 sole(x,y,z){return bx(x,y-.045,z,.036,.012,.163,.006)},
 buckle(x,y,z){let m=1;for(const[Y,Z,w,t]of[[.128,.070,.052,.32],[.150,.030,.060,.42],[.225,.030,.076,.3],[.285,.050,.079,.3]]){const v=(y-Y)*Math.cos(t)+(z-Z)*Math.sin(t)*.6,sh=BT.shell(x,y,z);m=Math.min(m,Math.max(sh-.0055,Math.abs(v)-.0085,-(z+.035)));m=Math.min(m,bx(x-(w-.004)*1,y-Y+.004,z-Z+.012,.007,.011,.024,.003))}return m}};
const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
function mesh(f,lo,hi,h){const nx=Math.ceil((hi[0]-lo[0])/h)+1,ny=Math.ceil((hi[1]-lo[1])/h)+1,nz=Math.ceil((hi[2]-lo[2])/h)+1,D=new Float32Array(nx*ny*nz),id=(i,j,k)=>(k*ny+j)*nx+i;for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)D[id(i,j,k)]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);const vi=new Int32Array(D.length).fill(-1),P=[],I=[];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const c=[];let n=0;for(let q=0;q<8;q++){const v=D[id(i+(q&1),j+(q>>1&1),k+(q>>2))];c.push(v);if(v<0)n++}if(!n||n==8)continue;let x=0,y=0,z=0,m=0;for(const[a,b]of E)if((c[a]<0)!=(c[b]<0)){const t=c[a]/(c[a]-c[b]);x+=(a&1)*(1-t)+(b&1)*t;y+=(a>>1&1)*(1-t)+(b>>1&1)*t;z+=(a>>2)*(1-t)+(b>>2)*t;m++}vi[id(i,j,k)]=P.length/3;P.push(lo[0]+(i+x/m)*h,lo[1]+(j+y/m)*h,lo[2]+(k+z/m)*h)}
 const F=(a,b,c,d,s)=>{if(Math.min(a,b,c,d)<0)return;s?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=D[id(i,j,k)]<0;if(a!=(D[id(i+1,j,k)]<0))F(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],a);if(a!=(D[id(i,j+1,k)]<0))F(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],a);if(a!=(D[id(i,j,k+1)]<0))F(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],a)}
 const N=[],e=Math.min(.004,h*.45);for(let v=0;v<P.length;v+=3){for(let it=0;it<2;it++){const[x,y,z]=[P[v],P[v+1],P[v+2]],d=f(x,y,z),g=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)],l=L(...g)||1;if(it==0){const m=cl(d,-h*.5,h*.5)*.7;for(let q=0;q<3;q++)P[v+q]-=g[q]/l*m}else N.push(g[0]/l,g[1]/l,g[2]/l)}}
 const A=[];for(let v=0;v<P.length;v+=3){let o=0;for(const[t,w]of[[.012,1.2],[.028,.9],[.055,.7],[.10,.5]])o+=w*cl((t-f(P[v]+N[v]*t,P[v+1]+N[v+1]*t,P[v+2]+N[v+2]*t))/t);A.push(cl(1-o*.36,.12,1))}return{P,N,A,I}}
const BN=[];BN.push([[0,.9,0],[0,1.12,0]],[[0,1.12,0],[0,1.46,0]],[[0,1.5,0],[0,1.72,0]]);for(const j of JJ)BN.push([j.sh,j.eb],[j.eb,j.wr],[j.wr,j.hd],[j.hp,j.kn],[j.kn,j.an]);
function skin(P){const S=[],W=[];for(let v=0;v<P.length;v+=3){const x=P[v],y=P[v+1],z=P[v+2],ax=Math.abs(x),al=(ax-SX)*.69-(y-1.42)*.724;const pf=prof(y),q0=L(x/pf[0],(z-pf[2])/pf[1]),jt=x>=0?JJ[0]:JJ[1],da=Math.min(cap(x,y,z,jt.sh,jt.eb,0,0),cap(x,y,z,jt.eb,jt.wr,0,0),cap(x,y,z,jt.wr,jt.hd,0,0));const isArm=al>-.03&&da<.13&&(y>1.31?ax>.17:ax>.30||q0>1.06),k=ss(.0,.11,al)*(isArm?1:0);const w=[];const jac=y>.80&&!isArm;
  BN.forEach((b,i)=>{const d=Math.max(0,cap(x,y,z,b[0],b[1],0,0));let q=Math.exp(-d*34);if(i>=3){const s=i<8?1:-1,arm=(i-3)%5<3;if(x*s<(arm?.10:-.03))q=0;if(arm)q*=k;else q*=(isArm?0:1)*(jac?ss(.94,.80,y)*.20:y<.78?ss(-.004,.03,x*s):1)}else{q*=isArm?1-k:1;if(i==2)q*=y>1.49?.7:0;if(i<2&&y<.80)q*=ss(.70,.86,y);if(i==0&&y<.86&&y>.70)q+=.55*ss(.07,.0,ax)*ss(.70,.76,y);if(i==0)q*=ss(1.2,1.0,y)}w.push([q,i])});
  w.sort((a,b)=>b[0]-a[0]);const u=w.slice(0,4),t=u.reduce((a,b)=>a+b[0],0)||1;let r=255;u.forEach((q,i)=>{const n=i==3?r:Math.min(r,Math.round(q[0]/t*255));r-=n;S.push(q[1]);W.push(n)});if(r>0)W[W.length-4]+=r}return{S,W}}
for(const[file,K]of[['rider',1],['rider_lo',2.1]]){const out=[],meta=[];let off=0;const put=b=>{const u=Buffer.from(b.buffer,b.byteOffset,b.byteLength),p=(4-u.length%4)%4;out.push(u,Buffer.alloc(p));const o=off;off+=u.length+p;return o};
const job=(n,f,lo,hi,h,sk)=>{const m=mesh(f,lo,hi,h*(sk?Math.min(K,1.75):K)),nv=m.P.length/3;const e={n,nv,ni:m.I.length};e.p=put(Int16Array.from(m.P,v=>Math.round(v*16000)));e.no=put(Int8Array.from(m.N,v=>Math.round(v*127)));e.a=put(Uint8Array.from(m.A,v=>Math.round(v*255)));if(sk){const s=skin(m.P);e.s=put(Uint8Array.from(s.S));e.w=put(Uint8Array.from(s.W))}e.i=put(Uint16Array.from(m.I));meta.push(e);console.log(n,nv,m.I.length/3);if(nv>65535)throw n};
job('body',body,[-.70,.07,-.24],[.70,1.60,.22],.0112,1);
const hb=[[-.15,-.075,-.19],[.15,.29,.17]];job('helmet',H.helmet,...hb,.0062);job('pads',H.pads,...hb,.0068);job('frame',H.frame,...hb,.0052);job('lens',H.lens,...hb,.0052);job('strap',H.strap,...hb,.0056);job('face',H.face,...hb,.0070);job('buff',H.buff,...hb,.0066);
const bb=[[-.10,.02,-.19],[.10,.36,.19]];job('shell',BT.shell,...bb,.0072);job('sole',BT.sole,...bb,.0085);job('buckle',BT.buckle,...bb,.0050);
const hj=Buffer.from(JSON.stringify(meta)),pad=(4-(hj.length+4)%4)%4,hl=Buffer.alloc(4);hl.writeUInt32LE(hj.length+pad);fs.writeFileSync('/home/user/ski/web/data/'+file+'.bin',Buffer.concat([hl,hj,Buffer.alloc(pad,32),...out]));console.log((off/1024|0)+' KB');}
