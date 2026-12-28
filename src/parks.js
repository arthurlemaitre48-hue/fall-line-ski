// Original park layouts. z runs downhill, x runs across (negative = rider's right when facing down).
const J=(x,z,R,h,T,Ld,w)=>({k:'jump',x,z,R,h,T,Ld,w}),r=(t,x,z,L,o={})=>({t,x,z,L,...o});
const line=(x,z,n,gap,f)=>Array.from({length:n},(_,i)=>f(x,z+i*gap,i));
export const PARKS={
 cloudline:{n:'Cloudline Park',d:'Three jump lines, sixteen rails, a superpipe',time:'day',
  sc:[...line(-112,-385,9,84,(x,z)=>J(x,z,7,1.45,6,10,6)),...line(-70,-370,7,112,(x,z)=>J(x,z,10,2.5,11,16,8)),...line(-18,-330,4,190,(x,z)=>J(x,z,16,4.7,25,30,11)),{k:'pipe',x:112,z0:-330,z1:-60},{k:'dome',x:112,z:30,r:13,h:2.6},{k:'roller',x:112,z:90,w:16,h:1.5,len:16},{k:'roller',x:112,z:120,w:16,h:1.7,len:16}],
  rails:[r('box',34,-400,9),r('box',58,-400,12),r('rail',34,-350,11),r('flatdown',58,-350,13),r('kink',34,-298,15),r('rainbow',58,-298,11,{A:1.5}),r('s',34,-242,14),r('up',58,-242,12),r('kink',34,-186,18),r('box',58,-186,10,{h:.7}),r('rail',34,-128,20),r('rainbow',58,-128,14,{A:2.1}),r('flatdown',34,-64,17),r('ledge',58,-64,14),r('kink',34,8,22),r('s',58,8,18),r('rainbow',46,85,18,{A:2.7}),r('rail',34,150,24),r('kink',58,150,20),r('ledge',112,180,16),r('rail',100,240,14),r('rainbow',124,240,12,{A:1.6}),r('box',5,330,16),r('kink',46,240,18),r('rainbow',46,320,14,{A:1.8})],
  spots:[['Medium line',-70,-425,46],['Small line',-112,-425,36],['XL line',-18,-420,62],['Rail garden',46,-440,34],['Superpipe',112,-372,42]],lifts:[['t-bar',[[156,430],[156,-440]]],['chair_lift',[[-158,440],[-158,-450]]]],lamps:[[18,-300],[78,-180],[18,-60],[78,60],[18,190],[78,300],[-90,-200],[-90,40],[-90,260],[96,-200],[96,-90]]},
 dropside:{n:'Dropside',d:'Steep trees, cliff bands and pillows',time:'teal',
  sc:[...line(0,-440,8,122,(x,z,i)=>({k:'cliff',x:[-14,30,-34,12,-8,38,-26,8][i],z,w:[24,20,22,34,20,20,26,36][i],h:[2.6,3.6,4.2,5.4,3.2,5,6.5,7.5][i],run:26})),...line(0,-400,26,34,(x,z,i)=>({k:'dome',x:Math.sin(i*2.4)*62,z:z+Math.cos(i*3.1)*10,r:5+i%3*1.6,h:1.5+i%4*.45})),J(-60,-250,9,2.2,8,18,8),J(58,60,11,2.8,10,22,9),J(-50,260,12,3,12,24,9)],
  rails:[r('log',6,-330,13),r('log',-22,-90,16),r('log',30,170,15),r('log',-6,390,18)],spots:[['Main face',0,-520,28],['Left trees',55,-500,26],['Right ridge',-60,-420,30],['Big cliff',8,360,38]],lifts:[],lamps:[]},
 nightshift:{n:'Nightshift',d:'Street spots: stair sets, ledges, handrails',time:'night',
  sc:[...line(0,-360,8,96,(x,z,i)=>({k:'stairs',x:0,z,w:20,h:[1.7,2.1,2.5,2.2,2.9,2.4,3.3,3.8][i],run:30,len:[6,7,8,7,9.5,8,11,12.5][i]}))],
  stairRails:1,rails:[...line(0,-318,7,96,(x,z,i)=>[r('ledge',-5,z,11),r('ledge',6,z+3,9,{h:.75}),r('kink',-1,z+14,13)][i%3]),...line(0,-300,6,110,(x,z,i)=>r(['flatdown','rainbow','rail'][i%3],[14.5,-14.5][i%2],z,12,{A:1.7}))],
  spots:[['Top of the street',0,-418,30],['Middle stairs',0,-130,32],['The big set',0,170,38]],lifts:[],
  lamps:line(0,-400,17,50,(x,z,i)=>[i%2?11.5:-11.5,z]),b:[...line(0,-390,16,54,(x,z,i)=>[30+i%3*3,z,18,26+i%2*8,0,9+i*7%4*3]),...line(0,-370,16,54,(x,z,i)=>[-31-i%4*2,z,18,28,0,8+i*5%4*3])]},
 cove:{n:'The Cove',d:'Mellow laps to the lake, big rainbow rails',time:'sunset',
  sc:[...line(-60,-340,6,58,(x,z)=>({k:'roller',x,z,w:18,h:1.3,len:18})),J(0,-300,8,1.8,8,12,8),J(0,-200,9,2.1,9,14,8),J(0,-95,10,2.5,11,16,9),J(0,30,12,3.1,14,20,10),J(0,165,14,3.8,18,24,11),{k:'dome',x:90,z:-150,r:16,h:3.4},{k:'dome',x:80,z:40,r:18,h:3.9},{k:'dome',x:95,z:210,r:20,h:4.6}],
  rails:[r('rainbow',50,-330,12,{A:1.4}),r('rainbow',50,-265,15,{A:2}),r('box',50,-205,14),r('rainbow',48,-90,20,{A:3}),r('s',48,-20,20),r('rail',48,110,18),r('rainbow',46,170,24,{A:3.6}),r('kink',-62,60,18),r('flatdown',-62,120,15),r('box',-62,185,18),r('rail',-62,250,22),r('ledge',0,270,18)],
  spots:[['Lake line',0,-345,38],['Rainbow line',50,-375,32],['Rollers',-60,-385,30]],lifts:[['t-bar',[[130,360],[130,-370]]]],lamps:[[25,-260],[25,-120],[25,30],[25,180],[-85,120]]}};
