# Invents four snow-park mountains: jagged peaks around a rideable bowl. No real-world data.
import numpy as np,json,gzip,sys
S,N,FS,FN=2048,1024,12288,512
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def noise(x,z,seed):
  r=np.random.default_rng(seed);P=r.permutation(256);G=r.uniform(0,2*np.pi,256)
  i=np.floor(x).astype(int);j=np.floor(z).astype(int);u=x-i;v=z-j;fu=u*u*u*(u*(u*6-15)+10);fv=v*v*v*(v*(v*6-15)+10)
  g=lambda a,b,du,dv:(lambda t:np.cos(t)*du+np.sin(t)*dv)(G[(P[(P[a&255]+b)&255])])
  return ((g(i,j,u,v)*(1-fu)+g(i+1,j,u-1,v)*fu)*(1-fv)+(g(i,j+1,u,v-1)*(1-fu)+g(i+1,j+1,u-1,v-1)*fu)*fv)*1.5
def ridged(x,z,seed,octs,f0):
  h=0;w=1;a=1;tot=0
  for k in range(octs):
    c,s=np.cos(k*1.1),np.sin(k*1.1);f=f0*2.03**k
    n=1-np.abs(noise((x*c-z*s)*f,(x*s+z*c)*f,seed+k*13));n=np.clip(n,0,1)**2.2*w;h=h+n*a;tot+=a;w=np.clip(n*1.9,0,1);a*=.42
  return h/tot
def ridges(x,z,m):
  # snow ridges between the lanes: relief to look at, side hits to play on
  R=0*x
  for i,(x0,w,h) in enumerate(m.get('rid',[])):
    c=x0+m.get('wig',4)*np.sin(z/47+i*1.7);a=.30+.70*ss(-.18,.28,noise(z/58,0*z+i*3.3,m['s']+60+i));R=np.maximum(R,h*np.exp(-((x-c)/w)**2)*a)
  return R*ss(-m['L']+30,-m['L']+90,z)*ss(m['L']+40,m['L']-60,z)
def gully(z):return 34*np.sin(z/95.)+11*np.sin(z/41.+1)
def relief(x,z,m):
  L=m['L'];k=ss(-L-10,-L+70,z)*ss(L+60,L-40,z);y=m.get('ben',0)*np.sin(z/38.+x*.005+m['s'])*k+m.get('sw',0)*noise(x/95,z/170,m['s']+70)*k
  y=y+ridges(x,z,m)+m.get('bank',0)*ss(m['hw']-38,m['hw']+6,np.abs(x))**1.5*k
  if m.get('gul'):
    u=np.abs(x-gully(z));q=u/22.;d=m['gul'];y=y+k*(d*(ss(0,1,q)-1)+2.0*np.exp(-((u-24)/7.)**2))
    sp=(1-np.abs(noise(x/26,z/260,m['s']+80)))**3*6.5*ss(26,60,u);y=y+sp*k
    y=y+(noise(x/38,z/52,m['s']+81))*4.2*ss(24,44,u)*k
  return y
# ---- Cloudline: one run that funnels from a wide start bench through a rock notch into a finish bowl ----
CZ=[-520,-470,-380,-250,-150,-60,10,60,120,200,300,390,480,560]
CR=[-128,-134,-140,-146,-134,-104,-92,-84,-92,-88,-100,-104,-96,-90]   # skier's right edge
CL=[142,146,148,146,146,144,120,84,70,76,82,96,92,90]                     # skier's left edge
SLP=[(-520,.02),(-470,.05),(-440,.13),(-405,.25),(-380,.20),(-300,.20),(-250,.25),(-190,.20),(-140,.27),(-80,.21),(-20,.20),(30,.28),(75,.25),(130,.18),(200,.19),(250,.29),(300,.24),(350,.14),(410,.06),(470,.12)]
def sm(z,X,Y,w=26.):
  # smooth interpolation: average of the polyline over a window
  return sum(np.interp(z+o*w,X,Y)*k for o,k in((-1,.12),(-.6,.18),(-.2,.2),(.2,.2),(.6,.18),(1,.12)))
LN={'xl':[(-18,-480),(-18,-265),(-6,-222),(5,-190),(12,-130),(0,-75),(-14,-36),(-20,25),(-6,85),(8,150),(12,205),(8,260),(0,330),(0,470)],
 'm':[(-70,-480),(-70,-335),(-77,-286),(-72,-240),(-62,-203),(-54,-150),(-62,-90),(-70,-28),(-62,40),(-46,95),(-52,150),(-56,180),(-46,245),(-28,320),(-8,390)],
 's':[(-112,-480),(-112,-350),(-101,-318),(-116,-282),(-98,-240),(-112,-196),(-92,-152),(-96,-112),(-74,-66),(-70,-28)],
 'r':[(46,-480),(46,-395),(52,-335),(44,-262),(34,-200),(44,-132),(54,-62),(46,4),(38,76),(46,150),(42,220),(28,300),(8,390)],
 'p':[(112,-480),(112,-50),(104,0),(78,55),(54,105),(46,150)]}
def lined(x,z,k):
  P=np.array(LN[k],float);X=np.interp(z,P[:,1],P[:,0]);g=np.gradient(sm(np.linspace(-600,600,1201),P[:,1],P[:,0],14.));X=sm(z,P[:,1],P[:,0],14.);sl=np.interp(z,np.linspace(-600,600,1201),g)
  return (x-X)/np.sqrt(1+sl*sl),(z>P[0,1])*(z<P[-1,1])
# wooded knolls between the lines: x,z,half width,half length,height,tilt
ISL=[(14,-384,6,17,2.0,.05),(-44,-378,6,18,1.8,.1),(-92,-398,5,13,1.6,0),(42,40,5,12,1.4,.2),(-38,20,5,14,1.6,-.1),(28,176,5,14,1.6,0),(-30,222,6,16,2.0,.1),(-44,-306,9,34,3.0,.05),(-42,-150,8,26,2.6,.22),(-38,-62,7,20,2.2,.0),(16,-292,8,30,2.6,-.10),(24,-88,8,28,3.0,.12),(80,-392,8,20,2.2,.0),(76,-200,7,62,3.2,.0),(74,-48,8,26,2.8,-.25),(-92,-300,6,22,2.0,.25),(-84,-190,6,26,2.3,-.1),(-34,140,8,30,3.0,-.12),(26,118,6,18,2.0,.1),(24,262,7,22,2.4,-.2),(-74,275,9,26,3.4,.3),(-20,30,5,12,1.5,0)]
# rock buttresses that pinch or edge the run: x,z,radius x,radius z,height
CRG=[(-116,48,24,34,17),(104,66,26,30,19),(-148,-168,18,40,12),(-122,-14,14,24,9),(92,152,18,36,11),(-112,208,20,34,12),(168,-250,16,60,9),(-168,-330,18,60,9),(116,300,22,40,12),(-118,340,18,30,8)]
def cloud(x,z,m):
  L=m['L'];zz=np.linspace(-600,600,2401);s=np.interp(zz,*zip(*SLP));Y=-np.cumsum(s)*.5;Y-=np.interp(0,zz,Y);tot=np.interp(-L,zz,Y)-np.interp(L,zz,Y);Y*=211.5/tot;off=105.75-np.interp(-L,zz,Y);Y+=off
  y=np.interp(np.clip(z,-L,L),zz,Y)-np.where(z>L,(1-np.exp(-(z-L)/90))*.225*90,0)+np.where(z<-L,(1-np.exp((z+L)/60))*.05*60,0)
  wob=9*noise(z/47,0*z+3.1,m['s']+5)+5*noise(z/19,0*z+7.7,m['s']+6);R=sm(z,CZ,CR)+wob;Lf=sm(z,CZ,CL)-9*noise(z/43,0*z+9.3,m['s']+7)-5*noise(z/21,0*z+1.7,m['s']+8)
  d=np.maximum(np.maximum(x-Lf,R-x),0);dt=np.maximum(-(z+L+45),0);db=np.maximum(z-L-m['bot'],0);dd=np.sqrt(d*d+dt*dt+db*db*.55)
  k=ss(-L-10,-L+50,z)*ss(L+70,L-30,z)
  # shoulders: a lip of wind-packed snow, higher where the noise says so, then the valley side
  sh=(3.5+5.5*ss(-.35,.5,noise(x/62,z/62,m['s']+60)))*ss(0,24,d)*k
  bowl=.0021*np.minimum(dd,110)**2+np.maximum(dd-110,0)*.30*ss(2400,300,dd)
  wx=x+95*noise(x/420,z/420,m['s']+1)+9*noise(x/110,z/110,m['s']+2);wz=z+95*noise(x/420,z/420,m['s']+3)+9*noise(x/110,z/110,m['s']+4)
  mt=ridged(wx,wz,m['s'],6,1/(m['ws']*2.1));amp=m['amp']*ss(30,900,dd)*(.55+.75*(noise(x/1900,z/1900,m['s']+9)*.5+.5))*ss(6300,2500,dd)
  open_=1-m['open']*ss(300,1500,z)*np.exp(-(x/900)**2);y=y+bowl*open_+(mt-.18)*amp*open_+sh
  y=y-ss(3500,6000,np.hypot(x,z))*180
  # distance to the nearest line, groomed lanes and the free snow between them
  D=np.full(np.shape(x),1e3);W={'xl':17,'m':14,'s':9,'r':15,'p':12}
  for q in LN:
    u,on=lined(x,z,q);D=np.where(on,np.minimum(D,np.abs(u)-W[q]),D)
  free=ss(-2,14,D)
  roll=2.7*noise(x/58,z/74,m['s']+70)+1.5*noise(x/27,z/33,m['s']+71);y=y+roll*k*(.25+.75*free)*ss(90,20,d)+(2.6*noise(x/170,z/46,m['s']+72)+1.1*noise(x/90,z/21,m['s']+73))*k*(.55+.45*free)*ss(70,10,d)*ss(-440,-400,z)
  # the creek: a snowed-in gully that the small line follows, banks on the outside of every bend
  u,on=lined(x,z,'s');P=np.array(LN['s'],float);zl=np.linspace(-600,600,1201);X=sm(zl,P[:,1],P[:,0],14.);from scipy.ndimage import gaussian_filter1d as g1;cv=np.interp(z,zl,g1(np.gradient(np.gradient(X)),12));cv=np.tanh(cv*420)
  ck=ss(-352,-322,z)*ss(-62,-104,z);y=y+ck*(-2.6*np.exp(-(u/8.5)**2)+(1.2-cv*np.tanh(u/6)*1.7)*np.exp(-((np.abs(u)-13.5)/5.)**2))
  # knolls
  isl=0*x
  for cx,cz,a,b,h,t in ISL:
    c_,s_=np.cos(t),np.sin(t);uu=((x-cx)*c_-(z-cz)*s_)/a;vv=((x-cx)*s_+(z-cz)*c_)/b;q=np.sqrt(uu*uu+vv*vv)+.42*noise(x/19,z/19,m['s']+80)+.2*noise(x/8,z/8,m['s']+82);e=ss(1.5,.25,q);y=y+h*e*(1+.35*noise(x/13,z/13,m['s']+81));isl=np.maximum(isl,ss(1.25,.8,q))
  # buttresses: broken, stepped, steeper on the run side
  crag=0*x
  for i,(cx,cz,a,b,h) in enumerate(CRG):
    dx=(x-cx)*(-1 if cx>0 else 1);dx=np.where(dx<0,dx/2.3,dx)   # runs back into the hillside, breaks off towards the run
    q=np.sqrt((dx/a)**2+((z-cz)/b)**2)+.34*noise(x/16,z/16,m['s']+90+i)+.13*noise(x/6,z/6,m['s']+100+i);e=ss(1.0,.30,q);t=e*2.4;st=(np.floor(t)+ss(.3,.9,t-np.floor(t)))/2.4;y=y+h*(.55*e+.45*st)*(.86+.55*noise(x/13,z/17,m['s']+110+i));crag=np.maximum(crag,ss(1.35,.8,q))
  # finish bowl rises gently at the sides so every line drains to the lift
  y=y+2.6*ss(12,62,np.abs(x-4))*ss(300,370,z)*ss(520,440,z)
  return y,d,dict(D=D,isl=isl,crag=crag,R=R,Lf=Lf,d=d)
def world(x,z,m):
  wx=x+95*noise(x/420,z/420,m['s']+1)+9*noise(x/110,z/110,m['s']+2);wz=z+95*noise(x/420,z/420,m['s']+3)+9*noise(x/110,z/110,m['s']+4)
  hw=m['hw']+22*noise(z/210,z*0+.5,m['s']+5)
  L=m['L'];sl=m['sl'];zz=np.clip(z,-L,L)
  y=-sl*zz-np.where(z>L,(1-np.exp(-(z-L)/90))*sl*90,0)+np.where(z<-L,(1-np.exp((z+L)/60))*sl*60,0)
  d=np.maximum(np.abs(x)-hw,0);dt=np.maximum(-(z+L+45),0);db=np.maximum(z-L-m['bot'],0);d=np.sqrt(d*d+dt*dt+db*db*.55)
  bowl=.0021*np.minimum(d,110)**2+np.maximum(d-110,0)*.30*ss(2400,300,d)
  mt=ridged(wx,wz,m['s'],6,1/(m['ws']*2.1));amp=m['amp']*ss(30,900,d)*(.55+.75*(noise(x/1900,z/1900,m['s']+9)*.5+.5))*ss(6300,2500,d)
  open_=1-m['open']*ss(300,1500,z)*np.exp(-(x/900)**2)
  y=y+bowl*open_+(mt-.18)*amp*open_
  y=y+relief(x,z,m)
  far=np.hypot(x,z);y=y-ss(3500,6000,far)*180
  y=y+noise(x/70,z/70,m['s']+20)*m['roll']*ss(m['hw']+60,m['hw']-20,np.abs(x))*ss(-L,-L+60,z)
  if m.get('lake'):
    lx,lz,lr=m['lake'];q=np.hypot((x-lx),(z-lz)*1.25)+18*noise(x/60,z/60,m['s']+30);k=ss(lr+45,lr,q);y=y*(1-k)+(m['ly']-3)*k
  return y,d
M={'cloudline':dict(s=11,hw=172,L=470,sl=.225,amp=900,ws=560,roll=.0,open=.55,bot=230,lake=(40,760,120),ly=-122,ben=2.1,sw=1.0,bank=9,rid=[(-91,6.5,3.4),(-42,7,3.6),(76,7,4.2),(-141,8,4.4)]),
 'crown':dict(s=77,hw=112,L=540,sl=.235,amp=980,ws=600,roll=0.,open=.6,bot=170,ben=1.5,sw=.7,bank=10,rid=[(-68,7,3.6),(78,6,3.4)]),
 'ridge':dict(s=203,hw=130,L=620,sl=.315,amp=1250,ws=500,roll=2.2,open=.7,bot=130,ben=3.0,sw=4,bank=14,gul=7.0),
 'dropside':dict(s=47,hw=95,L=560,sl=.36,amp=1150,ws=520,roll=6.5,open=.7,bot=160,ben=3.2,sw=4.5,bank=10),
 'nightshift':dict(s=83,hw=75,L=430,sl=.15,amp=700,ws=680,roll=0.,open=.8,bot=200),
 'cove':dict(s=129,hw=155,L=400,sl=.17,amp=860,ws=560,roll=1.0,open=.35,bot=260,lake=(-60,660,150),ly=-80,ben=1.8,sw=1.1,bank=9,rid=[(-32,7,3.2),(70,8,4.0),(-90,8,3.6)])}
def dl(a):
  d=a.copy();d[:,1:]=a[:,1:]-a[:,:-1];d=(d&65535).astype(np.uint16);return (d&255).astype(np.uint8).tobytes()+(d>>8).astype(np.uint8).tobytes()
for k in sys.argv[1:] or M:
  m=M[k];c=np.arange(N)/(N-1)*S-S/2;X,Z=np.meshgrid(c,c);cl_=k=='cloudline'
  if cl_:H,d,E=cloud(X,Z,m)
  else:H,d=world(X,Z,m)
  c=(np.arange(FN)+.5)/FN*FS-FS/2;XF,ZF=np.meshgrid(c,c);F=(cloud if cl_ else world)(XF,ZF,m)[0];off=2200-H.min();H=H+off;F=F+off
  gy,gx=np.gradient(H,S/(N-1));g=np.hypot(gx,gy);p=ss(m['hw']+6,m['hw']-14,np.abs(X))*ss(-m['L']-30,-m['L']-5,Z)*ss(m['L']+130,m['L']+60,Z)
  if cl_:
    # groomed lanes with ragged edges, forest that thickens away from the run and thins with height
    ed=6*noise(X/31,Z/31,m['s']+50)+3*noise(X/11,Z/11,m['s']+51);inn=ss(4,-6,E['d']+ed*.6)*ss(-L_-40,-L_-14,Z)*ss(L_+70,L_+10,Z) if (L_:=m['L']) else 0
    p=ss(9,-1,E['D']+ed)*inn;p=np.maximum(p,ss(-408,-440,Z)*inn);p=np.maximum(p,ss(330,372,Z)*ss(62,46,np.abs(X-2)+ed)*inn);p*=(1-E['isl'])*(1-E['crag'])
    big=noise(X/74,Z/74,m['s']+40)*.7+noise(X/31,Z/31,m['s']+41)*.5;d_=E['d']
    fo=np.clip((big+.20)*3.,0,1)*ss(2,14,d_)*ss(300,120,d_)*(g<.8)*ss(-L_-110,-L_-30,Z)*(1-E['crag']*.75)
    fo=np.maximum(fo,.22*ss(1,10,d_)*ss(200,90,d_)*(g<.8)*ss(-L_-110,-L_-30,Z))
    fo=np.maximum(fo,E['isl']*np.clip(.8+1.2*noise(X/12,Z/12,m['s']+42),0,1));fo=np.maximum(fo,ss(1.,.4,E['crag'])*E['crag']*.35*(g<.9))
  RG=ridges(X,Z,m);tr=ss(1.3,2.6,RG)*(noise(X/23,Z/23,m['s']+90)>-.05);p=p if cl_ else p*(1-ss(.7,1.7,RG))
  if k in('dropside','ridge'):p*=0
  if not cl_:fo=np.clip((noise(X/95,Z/95,m['s']+40)+.32)*2.2,0,1)*ss(4,30,d)*ss(330,180,d)*(g<.75)*ss(-m['L']-120,-m['L']+60,Z)
  if not cl_:fo=np.maximum(fo,tr*.75)
  if k=='ridge':fo=np.maximum(fo,np.clip((noise(X/70,Z/70,m['s']+41)-.02)*2.6,0,1)*ss(300,140,np.abs(X))*(g<.8)*(np.abs(X-gully(Z))>33)*(Z<760))
  if k=='dropside':fo=np.maximum(fo,np.clip((noise(X/60,Z/60,m['s']+41)-.02)*2.4,0,1)*ss(230,120,np.abs(X))*(g<.7)*(np.abs(X-20*np.sin(Z/70))>16)*(Z<700))
  if m.get('lake'):fo*=H>m['ly']+off+2.5
  q=lambda a:(np.round((a-a.min())/(a.max()-a.min())*65535).astype(np.int32),float(a.min()),float(a.max()));h,lo,hi=q(H);f,flo,fhi=q(F);b=lambda a:np.clip(a*255,0,255).astype(np.uint8).tobytes()
  open(f'web/data/{k}.bin','wb').write(gzip.compress(dl(h)+dl(f)+b(p)+b(fo)+b(H*0),9,mtime=0))
  json.dump(dict(lo=lo,hi=hi,flo=flo,fhi=fhi,S=S,N=N,FS=FS,FN=FN,L=m['L'],hw=m['hw'],lake=[*m['lake'],m['ly']+off] if m.get('lake') else None,runs=[],routes=[],lifts=[],b=[]),open(f'web/data/{k}.json','w'))
  g=np.hypot(gx,gy);li=np.clip((-gx*-.6+1.0+gy*-.5)/np.sqrt(gx*gx+gy*gy+1)*.62,0,1);im=np.stack([li*230*(1-fo*.5)*(np.where(g>.95,.45,1)),li*240*(1-fo*.4)*(np.where(g>.95,.42,1)),li*255*(1-fo*.5)*(np.where(g>.95,.42,1))],-1).astype(np.uint8)
  from PIL import Image;Image.fromarray(im).crop((400,240,624,800)).resize((900,2250)).save(f'/tmp/claude-0/s/506415956732/scratchpad/p_{k}.png');print(k,round(lo),round(hi),round(flo),round(fhi),'rock%',round(float((g>1.0).mean()*100)),'forest%',round(fo.mean()*100,1),'park slope',round(float(np.median(g[(np.abs(X)<60)&(np.abs(Z)<300)])),3))

print('gully x at',{z:round(float(gully(np.float64(z))),1) for z in(-600,-560,-300,0,300)})
