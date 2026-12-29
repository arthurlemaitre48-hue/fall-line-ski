// films the menu clips: node tools/demo.js <tag> <clip,clip> [fps] [w] [h] ; also "menu" and "cust" for the standing rider
const {chromium}=require('playwright'),fs=require('fs');const [tag='d',L='0,1,2',fps='3',W='480',H='270',max='24',ui='1']=process.argv.slice(2);
const o=process.env.OUT||'/tmp/claude-0/s/506415956732/scratchpad/',FL=process.env.FL||'http://localhost:8123';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('pageerror',e=>console.log(e.stack.slice(0,500)));p.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,300)));
await p.addInitScript(()=>{window.__lock=1;window.requestAnimationFrame=()=>0;let s=7;Math.random=()=>((s=(s*16807)%2147483647)-1)/2147483646});
await p.goto(`${FL}/?q=${process.env.Q||'medium'}&place=cloudline&sky=${process.env.SKY||'day'}`);
await p.waitForFunction(()=>window.__g&&__g.S.state=='menu',undefined,{timeout:60000,polling:100});
await p.evaluate(ui=>{window.T=1;window.TR=[];if(ui=='0')for(const e of document.querySelectorAll('.screen'))e.style.visibility='hidden';window.adv=n=>{for(let i=0;i<n;i++){T+=1/60;__g.tick(1/60,T);const c=__g.cam;TR.push([c.position.x,c.position.y,c.position.z,c.fov,__g.P.pos.x,__g.P.pos.y,__g.P.pos.z,__g.world.height(c.position.x,c.position.z)])}__g.comp.render(.016)}},ui);
const files=[];for(const c of L.split(',')){
 if(c=='menu'||c=='cust'){await p.evaluate(c=>{__g.demo(false);if(c=='cust')__g.page('cust')},c);await p.evaluate(()=>adv(90));const f=`${o}_${tag}_${c}.jpg`;await p.screenshot({path:f,type:'jpeg',quality:90});files.push(f);continue}
 await p.evaluate(c=>{const g=__g;if(!g.DM.on)g.demo(true);g.DM.i=c-1;g.DM.t=99;g.DM.land=99;g.tick(1/60,T+=1/60)},+c);
 console.log(c,await p.evaluate(()=>JSON.stringify({m:__g.DM.c.m,z:__g.DM.c.l,sp:__g.DM.c.sp,n:__g.DM.L.length})));
 let k=0;for(;k<+max;k++){const i=await p.evaluate(()=>__g.DM.i);await p.evaluate(n=>adv(n),Math.round(60/+fps));if(await p.evaluate(()=>__g.DM.i)!=i)break;const f=`${o}_${tag}_${c}_${String(k).padStart(2,'0')}.jpg`;await p.screenshot({path:f,type:'jpeg',quality:86});files.push(f)}
}
const cols=+W<+H?8:4;require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image,ImageDraw
import os
fs=sys.argv[3:];c=int(sys.argv[2]);cw=1920//c
im=[Image.open(f).convert('RGB') for f in fs];w,h=im[0].size;ch=int(cw*h/w)
m=Image.new('RGB',(cw*c,ch*((len(im)+c-1)//c)))
for i,a in enumerate(im):
  a=a.resize((cw,ch));d=ImageDraw.Draw(a);d.text((4,3),os.path.basename(fs[i])[1:-4],fill=(255,255,0));m.paste(a,(i%c*cw,i//c*ch))
m.save(sys.argv[1],quality=86)`,`${o}${tag}.jpg`,String(cols),...files]);files.forEach(f=>fs.unlinkSync(f));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
