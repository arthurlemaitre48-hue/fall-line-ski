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
  m=M[k];c=np.arange(N)/(N-1)*S-S/2;X,Z=np.meshgrid(c,c);H,d=world(X,Z,m);c=(np.arange(FN)+.5)/FN*FS-FS/2;XF,ZF=np.meshgrid(c,c);F,_=world(XF,ZF,m);off=2200-H.min();H=H+off;F=F+off
  gy,gx=np.gradient(H,S/(N-1));g=np.hypot(gx,gy);p=ss(m['hw']+6,m['hw']-14,np.abs(X))*ss(-m['L']-30,-m['L']-5,Z)*ss(m['L']+130,m['L']+60,Z)
  RG=ridges(X,Z,m);tr=ss(1.3,2.6,RG)*(noise(X/23,Z/23,m['s']+90)>-.05);p=p*(1-ss(.7,1.7,RG))
  if k in('dropside','ridge'):p*=0
  fo=np.clip((noise(X/95,Z/95,m['s']+40)+.32)*2.2,0,1)*ss(4,30,d)*ss(330,180,d)*(g<.75)*ss(-m['L']-120,-m['L']+60,Z)
  fo=np.maximum(fo,tr*.75)
  if k=='ridge':fo=np.maximum(fo,np.clip((noise(X/70,Z/70,m['s']+41)-.02)*2.6,0,1)*ss(300,140,np.abs(X))*(g<.8)*(np.abs(X-gully(Z))>33)*(Z<760))
  if k=='dropside':fo=np.maximum(fo,np.clip((noise(X/60,Z/60,m['s']+41)-.02)*2.4,0,1)*ss(230,120,np.abs(X))*(g<.7)*(np.abs(X-20*np.sin(Z/70))>16)*(Z<700))
  if m.get('lake'):fo*=H>m['ly']+off+2.5
  q=lambda a:(np.round((a-a.min())/(a.max()-a.min())*65535).astype(np.int32),float(a.min()),float(a.max()));h,lo,hi=q(H);f,flo,fhi=q(F);b=lambda a:np.clip(a*255,0,255).astype(np.uint8).tobytes()
  open(f'web/data/{k}.bin','wb').write(gzip.compress(dl(h)+dl(f)+b(p)+b(fo)+b(H*0),9,mtime=0))
  json.dump(dict(lo=lo,hi=hi,flo=flo,fhi=fhi,S=S,N=N,FS=FS,FN=FN,L=m['L'],hw=m['hw'],lake=[*m['lake'],m['ly']+off] if m.get('lake') else None,runs=[],routes=[],lifts=[],b=[]),open(f'web/data/{k}.json','w'))
  li=np.clip((-gx*-.6+1.0+gy*-.5)/np.sqrt(gx*gx+gy*gy+1)*.62,0,1);im=np.stack([li*230*(1-fo*.5)*(np.where(g>.95,.45,1)),li*240*(1-fo*.4)*(np.where(g>.95,.42,1)),li*255*(1-fo*.5)*(np.where(g>.95,.42,1))],-1).astype(np.uint8)
  from PIL import Image;Image.fromarray(im).resize((700,700)).save(f'/tmp/claude-0/s/506415956732/scratchpad/p_{k}.png');print(k,round(lo),round(hi),round(flo),round(fhi),'rock%',round(float((g>1.0).mean()*100)),'forest%',round(fo.mean()*100,1),'park slope',round(float(np.median(g[(np.abs(X)<60)&(np.abs(Z)<300)])),3))

print('gully x at',{z:round(float(gully(np.float64(z))),1) for z in(-600,-560,-300,0,300)})
