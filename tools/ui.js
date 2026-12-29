// screenshots of every screen. usage: node tools/ui.js <prefix> [name,name...]   VP=1280x720 or VP=853x480@2.25 (the Thor's real layout)
const {chromium}=require('playwright');(async()=>{const o=process.env.OUT||'/tmp/',U=process.env.FL||'http://localhost:8205',[pre='a',only]=process.argv.slice(2),[wh,d]=(process.env.VP||'1280x720').split('@'),[w,h]=wh.split('x').map(Number);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:+(d||1),...(process.env.TOUCH?{hasTouch:true,isMobile:true}:{})});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>m.type()=='error'&&console.log('CE',m.text().slice(0,300)));
await p.addInitScript(t=>{window.__lock=1;window.requestAnimationFrame=()=>0;if(!t){window.PADS={axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0})),connected:true,mapping:'standard'};navigator.getGamepads=()=>[PADS]}},!!process.env.TOUCH);
await p.goto(`${U}/?q=${process.env.Q||'low'}&place=cloudline&sky=${process.env.SKY||'day'}`);
const want=n=>!only||only.split(',').includes(n);
const shot=async n=>{await p.waitForTimeout(500);await p.screenshot({path:`${o}${pre}_${n}.png`,animations:'disabled'});console.log(n)};
if(want('load'))await shot('load');
await p.waitForFunction(()=>window.__g&&__g.S.state=='menu',undefined,{timeout:60000,polling:100});
await p.evaluate(()=>{window.T=1;window.adv=s=>{for(let k=0;k<Math.round(s*60);k++){T+=1/60;__g.tick(1/60,T)}};window.ren=()=>__g.comp.render(.016);window.pr=i=>{const B=window.PADS?.buttons[i];if(!B)return;B.pressed=true;B.value=1;adv(.1);B.pressed=false;B.value=0;adv(.06)}});
const st=async(n,f)=>{if(!want(n))return;try{const r=await p.evaluate(f=>{const r=eval(f);ren();return r},f);if(Array.isArray(r))console.log(...r);await shot(n)}catch(e){console.log('FAIL',n,e.message.slice(0,200))}};
await st('main',"{let k=0;while(k++<600&&!(__g.P.st=='air'&&__g.G.air>.7))adv(1/60);pr(13);pr(12)}");
for(const g of(process.env.PG||'park,cust,set,help').split(','))await st(g,`__g.page('main');adv(.1);__g.page('${g}');adv(1)`);
const go="{__g.page('main');adv(.1);__g.start();Object.assign(__g.SP,{x:-70,z:-425,yaw:0,sp:46});__g.spawn();window.__inp=null;adv(.5)}";
await st('ride',go+"adv(2);window.__inp=null;1");
await st('trick',go+"let k=0;while(k++<400&&!(__g.P.pos.z>-379))adv(1/60);k=0;while(k++<200&&__g.P.st!='air'){window.__inp={e:{},lt:__g.P.pos.z<-371.5?1:0,rx:1};adv(1/60)}k=0;while(k++<300&&!/ground|crash/.test(__g.P.st)){window.__inp={e:{},rx:0,lb:k>12&&k<60?1:0,lx:k>12&&k<40?.9:0};adv(1/60)}window.__inp=null;adv(.2);[__g.P.st,document.getElementById('trick').textContent]");
await st('fall',go+"let k=0;while(k++<400&&!(__g.P.pos.z>-379))adv(1/60);k=0;while(k++<200&&__g.P.st!='air'){window.__inp={e:{},lt:__g.P.pos.z<-371.5?1:0,rx:.5};adv(1/60)}k=0;while(k++<200&&__g.P.st!='crash'){window.__inp={e:{},rx:0,lt:1};adv(1/60)}window.__inp=null;if(__g.P.st!='crash')__g.crash('edge',5);adv(.5);[__g.P.st,document.getElementById('trick').textContent]");
await st('pause',go+"adv(1);pr(9);1");
await st('tweak',go+"adv(1);pr(8);1");
await st('drone',go+"adv(1);pr(12);adv(.3);1");
await st('replay',go+"adv(6);pr(9);document.querySelector('#pause [data-a=replay]').click();adv(1);1");
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
