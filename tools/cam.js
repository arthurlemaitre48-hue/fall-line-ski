// films whole runs through the game camera and writes a per-frame trace: node tools/cam.js <tag> <scene,scene> [fps] [w] [h] [dt]
const {chromium}=require('playwright'),fs=require('fs');
const [tag='a',sc='turns,jump,rail,fall',fps='6',W='480',H='270',HZ='60',camN='0',noimg='']=process.argv.slice(2);
const o=process.env.OUT||'/tmp/claude-0/s/506415956732/scratchpad/',FL=process.env.FL||'http://localhost:8123';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('pageerror',e=>console.log(e.stack.slice(0,500)));p.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,300)));
await p.addInitScript(()=>{window.__lock=1;window.requestAnimationFrame=()=>0;let s=7;Math.random=()=>((s=(s*16807)%2147483647)-1)/2147483646});
await p.goto(`${FL}/?q=${process.env.Q||'medium'}&place=cloudline&sky=${process.env.SKY||'day'}`);
await p.waitForFunction(()=>window.__g&&__g.S.state=='menu',undefined,{timeout:60000,polling:100});
await p.evaluate(([hz,camN])=>{const g=__g;g.S.cam=camN;g.sk.setFit?.({gear:0,top:0,tc:10,ac:3,pants:0,pc:5,head:0,hc:0,eye:0,skis:1});
 const near=(P,z)=>P.pos.z>z;
 const jump=(l,x)=>(P,G,t)=>P.st=='ground'&&P.pos.z<l?{lt:P.pos.z>l-9&&P.pos.z<l-.8?1:0,lx:Math.max(-.4,Math.min(.4,(P.pos.x-x)*.1+P.vel.x*.16))}:P.st=='air'?{ly:.3}:{lx:Math.sin(t*1.6)*.5};
 window.SCN={
  turns:{at:[0,-440,44],T:7,i:(P,G,t)=>({lx:t<.8?0:.85*Math.sign(Math.sin((t-.8)*1.9))*Math.min(1,Math.abs(Math.sin((t-.8)*1.9))*2)})},
  jump:{at:[-70,-425,46],T:7,i:jump(-370,-70)},
  xl:{at:[-18,-425,74],T:7.5,i:jump(-330,-18)},
  spin:{at:[-70,-425,46],T:6,i:(P,G,t)=>{const l=-370,g=P.st=='ground'&&P.pos.z<l;return{rx:g&&P.pos.z>l-15?-1:P.st=='air'&&G.air>1?.4:0,lx:g&&P.pos.z>l-3?-1:0,rt:g&&P.pos.z>l-9&&P.pos.z<l-1?1:0}}},
  rail:{at:[34,-376,30],T:5,i:(P,G,t)=>P.st=="rail"?{lx:G.railT>.3&&G.railT<.6?.85:0}:P.pos.z<-350?{lx:Math.max(-.4,Math.min(.4,(P.pos.x-34)*.3+P.vel.x*.3))}:{}},
  kink:{at:[34,-324,32],T:5,i:(P,G,t)=>P.st=="ground"&&P.pos.z<-298?{lx:Math.max(-.4,Math.min(.4,(P.pos.x-34)*.3+P.vel.x*.3))}:{}},
  fall:{at:[-70,-425,50],T:8,i:(P,G,t)=>{const l=-370,g=P.st=='ground'&&P.pos.z<l;return{ry:g&&P.pos.z>l-3?-1:0,rt:g&&P.pos.z>l-9&&P.pos.z<l-1?1:0,lt:P.st=='air'?1:0,...(P.st=='crash'&&P.ct>3?{e:{a:1}}:{})}}},
  pipe:{at:[112,-345,46],T:10,i:(P,G,t)=>{const u=P.pos.x-112;if(P.st!='ground')return{};window.pd=window.pd||1;if(u*pd>4)pd=-pd;return{lx:t<.6?0:-pd*.75}}},
  park:{at:[46,-440,34],T:10,i:(P,G,t)=>({lx:Math.max(-.6,Math.min(.6,(P.pos.x-(t<4.5?46:34))*.1+P.vel.x*.16))})},
  stop:{at:[0,-440,40],T:7,i:(P,G,t)=>t>1.5&&t<4.5?{lx:.9,ly:-.9}:{}},
  forest:{at:[-138,-300,45],T:7,i:(P,G,t)=>({lx:Math.max(-.7,Math.min(.7,(P.pos.x+140)*.1+P.vel.x*.16))})},
 };
 window.T=1;window.run=(n)=>{const s=SCN[n];Object.assign(g.SP,{x:s.at[0],z:s.at[1],yaw:s.yaw||0,sp:s.at[2],sw:false});g.start();for(const i of['hud','note','sp','trick'])document.getElementById(i)&&(document.getElementById(i).style.visibility='hidden');window.t0=T;window.cur=s;window.TR=[]};
 const D=1/hz;window.adv=()=>{T+=D;const t=T-t0;window.__inp={...cur.i(g.P,g.G,t),};if(!__inp.e)__inp.e={};g.tick(D,T);const c=g.cam,P=g.P;c.updateMatrixWorld();
  const e=c.matrixWorld.elements,fx=-e[8],fy=-e[9],fz=-e[10],pr=(dx,dy,dz)=>{const v=P.pos.clone();v.set(v.x+dx,v.y+dy,v.z+dz).project(c);return[+(v.x*.5+.5).toFixed(4),+(.5-v.y*.5).toFixed(4)]};
  const st=P.st=='crash';const a=pr(0,st?-.1:0,0),h=pr(0,st?.3:1.6,0);
  TR.push([t,P.st,c.position.x,c.position.y,c.position.z,Math.atan2(fx,fz)*57.2958,Math.asin(fy)*57.2958,Math.atan2(e[1],e[5])*57.2958,c.fov,P.pos.x,P.pos.y,P.pos.z,P.vel.x,P.vel.y,P.vel.z,a[0],a[1],h[0],h[1],g.world.height(c.position.x,c.position.z),.5+.5*Math.tan(Math.asin(fy))/Math.tan(c.fov/2/57.2958)])};
},[+HZ,+camN]);
const out={};for(const n of sc.split(',')){await p.evaluate(n=>run(n),n);const len=await p.evaluate(n=>SCN[n].T,n),k=Math.round(+HZ/+fps),N=Math.floor(len*+fps);const files=[];
 for(let i=0;i<N;i++){await p.evaluate(([k,im])=>{for(let j=0;j<k;j++)adv();if(im)__g.comp.render(.016)},[k,!noimg]);if(!noimg){const f=`${o}_${tag}_${n}_${String(i).padStart(3,'0')}.jpg`;await p.screenshot({path:f,type:'jpeg',quality:88,animations:'disabled'});files.push(f)}}
 out[n]=await p.evaluate(()=>TR);
 if(!noimg){const cols=+W<+H?8:4;fs.writeFileSync(o+'_m.txt',files.join('\n'));require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image,ImageDraw
fs=sys.argv[4:];c=int(sys.argv[2]);cw=1920//c
im=[Image.open(f).convert('RGB') for f in fs];w,h=im[0].size;ch=int(cw*h/w)
m=Image.new('RGB',(cw*c,ch*((len(im)+c-1)//c)))
for i,a in enumerate(im):
  a=a.resize((cw,ch));d=ImageDraw.Draw(a);d.text((4,3),'%.2f'%((i+1)/float(sys.argv[3])),fill=(255,255,0));m.paste(a,(i%c*cw,i//c*ch))
m.save(sys.argv[1],quality=86)`,`${o}${tag}_${n}.jpg`,String(cols),fps,...files]);if(!process.env.KEEP)files.forEach(f=>fs.unlinkSync(f))}
}
fs.writeFileSync(`${o}${tag}.json`,JSON.stringify(out));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
