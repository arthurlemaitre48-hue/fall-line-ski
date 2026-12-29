// pokes the camera with everything that could make it pop: respawn, pause, drone, view change, lift, get up. Prints the worst step per event
const {chromium}=require('playwright');const FL=process.env.FL||'http://localhost:8123';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>console.log(e.stack.slice(0,500)));
await p.addInitScript(()=>{window.__lock=1;window.requestAnimationFrame=()=>0;let s=7;Math.random=()=>((s=(s*16807)%2147483647)-1)/2147483646});
await p.goto(`${FL}/?q=medium&place=cloudline&sky=day`);await p.waitForFunction(()=>window.__g&&__g.S.state=='menu',undefined,{timeout:60000,polling:100});
console.log(await p.evaluate(()=>{const g=__g,P=g.P,c=g.cam,D=1/60;let T=1,log=[],L=null,V=null;
 const st=()=>{c.updateMatrixWorld();const e=c.matrixWorld.elements,q=c.quaternion;return{o:[c.position.x,c.position.y,c.position.z],r:c.position.clone().sub(P.pos),y:Math.atan2(-e[8],-e[10])*57.3,p:Math.asin(-e[9])*57.3}};
 const run=(n,name,i)=>{let mo=0,my=0,mp=0,ma=0,cl=9,off=0;for(let k=0;k<n;k++){T+=D;window.__inp={...(i?i(k):{}),e:(i&&i(k).e)||{}};g.tick(D,T);const s=st();const v=P.pos.clone().project(c);if(k>0&&(Math.abs(v.x)>.95||Math.abs(v.y)>.98))off++;
   if(k>1&&L){const d=s.r.distanceTo(L.r);mo=Math.max(mo,d);my=Math.max(my,Math.abs((s.y-L.y+540)%360-180));mp=Math.max(mp,Math.abs(s.p-L.p))}L=s;cl=Math.min(cl,c.position.y-g.world.height(c.position.x,c.position.z))}
   log.push(`${name.padEnd(26)} state ${P.st.padEnd(7)} per frame after the cut: move ${mo.toFixed(3)} m, yaw ${my.toFixed(2)}, pitch ${mp.toFixed(2)} deg; snow clearance ${cl.toFixed(2)} m; frames with rider out of view ${off}`)};
 const go=(x,z,sp)=>{Object.assign(g.SP,{x,z,yaw:0,sp,sw:false});g.start()};
 go(0,-440,44);run(60,'start');run(60,'carve',k=>({lx:.8}));
 g.spawn();run(60,'respawn while carving');
 run(30,'pause',k=>({e:k==0?{start:1}:{}}));run(40,'resume',k=>({e:k==0?{start:1}:{}}));
 run(40,'drone',k=>({e:k==0?{up:1}:{},ly:1}));run(60,'back from drone',k=>k==0?{e:{b:1}}:{});if(g.S.state=='drone'){g.drone(false);run(60,'back from drone')}
 for(let v=0;v<3;v++)run(90,'R3 view change '+v,k=>({e:k==0?{r3:1}:{}}));
 go(-70,-425,50);let up=0;run(330,'jump');g.crash('fall',6);run(200,'crash');run(420,'crash, look with right stick',k=>({rx:.8,ry:.4,e:k==200?{a:1}:{}}));run(200,'riding away');
 go(0,-440,3);run(120,'slow start');run(180,'spin on the spot',k=>({lx:1,ly:-1}));
 const l=g.world.lifts?.[0]?.p?.[0];if(l){const n=g.world.lf||[];go(154,380,3);for(let i=0;i<400&&P.st!='lift';i++){T+=D;const w=g.world.nearLift(P.pos);if(w){P.st='lift';P.lift=w;P.lt=0}else{window.__inp={e:{}};g.tick(D,T)}}run(300,'lift');run(120,'lift, look around',k=>({rx:1}));run(200,'off the lift',k=>({e:k==0?{x:1}:{}}))}
 return log.join('\n')}));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
