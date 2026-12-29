// drives the second screen like a thumb on the AYN Thor's lower panel (1240x1080, dpr 2.25)
const {chromium}=require('playwright');(async()=>{const U=process.env.FL||'http://localhost:8205',o=process.env.OUT||'/tmp/';const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:551,height:480},deviceScaleFactor:2.25});const p=await c.newPage();await p.setViewportSize({width:320,height:180});p.on('pageerror',e=>console.log('GAME',e.stack.slice(0,400)));await p.addInitScript(()=>{window.__lock=1;window.requestAnimationFrame=()=>0});await p.goto(U+'/?q=low&place=cloudline');await p.waitForFunction(()=>window.__g&&__g.S.state=='menu',undefined,{timeout:60000,polling:100});
await p.evaluate(()=>{window.T=1;window.adv=(s,i={})=>{for(let k=0;k<Math.round(s*60);k++){T+=1/60;window.__inp={e:{},...i};__g.tick(1/60,T);if(window.watch&&watch(__g))break}}});
const k=await c.newPage();k.on('pageerror',e=>console.log('DECK',e.stack.slice(0,400)));await k.goto(U+'/deck.html');await k.screenshot({path:o+'dk_wait.png'});await k.waitForSelector('#wait',{state:'hidden',timeout:15000});await k.waitForTimeout(300);
const st=()=>p.evaluate(()=>{adv(.12);const g=__g;return[g.S.state,g.P.pos.x|0,g.P.pos.z|0].join()});let n=0,bad=0;const shot=async()=>{await k.waitForTimeout(200);await k.screenshot({path:o+`dk${n++}.png`})},tap=async s=>{await k.click(s);await k.waitForTimeout(150)},ok=(n,v,t)=>{if(!t)bad++;console.log(t?'ok  ':'BAD ',n,v)};
await shot();await tap('[data-a=reset]');let r=await st();ok('ride from menu',r,/^play/.test(r));
await p.evaluate(()=>{adv(3)});await shot();
await tap('[data-s="2"]');r=await st();ok('spot',r,r.startsWith('play,-1')&&/-42/.test(r));
await k.mouse.click(300,260);await k.waitForTimeout(150);r=await st();ok('tap map',r,/^play/.test(r)&&!/-42\d$/.test(r));
await p.evaluate(()=>{adv(1);__g.crash('edge',6);adv(.3)});await shot();
await p.evaluate(()=>{adv(6)});await tap('[data-a=mark]');r=await p.evaluate(()=>__g.SP.n);ok('marker',r,/marker/i.test(r));
const c0=await p.evaluate(()=>__g.S.cam);await tap('[data-a=cam]');r=await p.evaluate(()=>__g.S.cam);ok('camera',[c0,r],c0!=r);
await tap('[data-a=pause]');r=await st();ok('pause',r,/^pause/.test(r));await shot();await tap('[data-a=pause]');r=await st();ok('resume',r,/^play/.test(r));
await tap('[data-a=open]');await p.evaluate(()=>adv(.4));await k.waitForTimeout(200);r=await st();ok('replay',r,/^replay/.test(r));await shot();
const t0=await p.evaluate(()=>__g.RS.t),bx=await k.locator('#tl').boundingBox();await k.mouse.click(bx.x+bx.width*.2,bx.y+20);await k.waitForTimeout(150);r=await p.evaluate(()=>[__g.RS.t,__g.rp.len]);ok('scrub',[t0,...r],Math.abs(r[0]/r[1]-.2)<.03);
await tap('[data-a=rcam]');await tap('[data-a=speed]');await tap('[data-a=play]');await tap('[data-a=close]');r=await st();ok('closed',r,/^pause/.test(r));await tap('[data-a=pause]');r=await st();ok('resumed',r,/^play/.test(r));
await b.close();console.log(bad?bad+' bad':'all good');require('child_process').execSync(`python3 -c "
from PIL import Image
m=Image.new('RGB',(1653,960))
for i in range(${n}):m.paste(Image.open('${o}dk%d.png'%i).convert('RGB').resize((551,480),Image.LANCZOS),(i%3*551,i//3*480))
m.save('${o}deck.jpg',quality=92)"`)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
