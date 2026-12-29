# Raises the mountains around a park and writes web/data/<map>.far: python3 tools/far.py cloudline ...
# The park itself is never touched: everything inside w=0 keeps the heights of <map>.bin. Rerun after <map>.bin changes.
import numpy as np,json,gzip,sys,os,subprocess,tempfile
from scipy.ndimage import map_coordinates,gaussian_filter,zoom
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');D=os.path.join(root,'web/data/')
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def noise(x,z,seed):
  r=np.random.default_rng(seed);P=r.permutation(256);G=r.uniform(0,2*np.pi,256);i=np.floor(x).astype(int);j=np.floor(z).astype(int);u=x-i;v=z-j;fu=u*u*u*(u*(u*6-15)+10);fv=v*v*v*(v*(v*6-15)+10)
  g=lambda a,b,du,dv:(lambda t:np.cos(t)*du+np.sin(t)*dv)(G[(P[(P[a&255]+b)&255])])
  return ((g(i,j,u,v)*(1-fu)+g(i+1,j,u-1,v)*fu)*(1-fv)+(g(i,j+1,u,v-1)*(1-fu)+g(i+1,j+1,u-1,v-1)*fu)*fv)*1.5
def load(id):
  j=json.load(open(D+id+'.json'));b=np.frombuffer(gzip.open(D+id+'.bin').read(),np.uint8);n=j['N'];a=b[:n*n].astype(np.int64)+256*b[n*n:2*n*n].astype(np.int64);a=np.cumsum(a.reshape(n,n),1)&65535;return j,j['lo']+a*(j['hi']-j['lo'])/65535
# distance outside the park, in metres. Same formula as World.wild() in src/world.js
def wild(x,z,j):
  d=np.hypot(np.maximum(np.abs(x)-j['hw'],0),np.maximum(np.abs(z)-j['L'],0)*np.where(z>0,.55,1.))
  if j.get('lake'):l=j['lake'];d=np.minimum(d,np.maximum(np.hypot(x-l[0],z-l[1])-l[2],0)*1.3)
  return d
seeds=dict(cloudline=5,crown=77,ridge=203,dropside=47,nightshift=83,cove=129)
high=dict(cloudline=1.,crown=1.05,ridge=1.25,dropside=1.15,nightshift=.8,cove=.95)
def grid(n,FS):c=(np.arange(n)+.5)/n*FS-FS/2;return np.meshgrid(c,c)
def run(Z,W,S,dx,drops,ln,R,st,tr):
  with tempfile.TemporaryDirectory() as t:
    np.stack([Z,W,S]).astype(np.float32).tofile(t+'/a');subprocess.check_call([os.environ.get('FARBIN','/tmp/far')]+[str(q) for q in(Z.shape[0],dx,drops,ln,R,st,tr)]+[t+'/a',t+'/b']);return np.fromfile(t+'/b',np.float32).reshape(2,*Z.shape)
def ridged(x,z,seed,octs,f0,gain=.47,sharp=1.6):
  h=0;w=1;a=1;tot=0
  for k in range(octs):
    c,s=np.cos(k*1.1+.3),np.sin(k*1.1+.3);f=f0*2.03**k;n=np.clip(1-np.abs(noise((x*c-z*s)*f,(x*s+z*c)*f,seed+k*13)),0,1)**sharp*w;h=h+n*a;tot+=a;w=np.clip(n*1.7,0,1);a*=gain
  return h/tot
# rock beds: hard layers stand as cliffs, soft ones lie back as snow benches
def beds(Z,X,Y,fr,th,amt):
  q=(Z+.13*X+.07*Y+.35*th*fr)/th;i=np.floor(q);t=q-i;g=t+amt*np.sin(2*np.pi*t)*-.159*1.0;return Z+(g-t)*th
def near(H,j,x,z):
  n=j['N'];hd=j['S']/2;return map_coordinates(H,[np.clip((z+hd)/j['S']*(n-1),0,n-1),np.clip((x+hd)/j['S']*(n-1),0,n-1)],order=1)
def go(id):
  j,H=load(id);FS=j['FS'];sd=seeds[id];hg=high[id];n=1024;dx=FS/n;X,Z=grid(n,FS);r=np.hypot(X,Z);d=wild(X,Z,j)
  base=float(near(H,j,np.array([0.]),np.array([min(j['L']+260,1000.)]))[0]);nh=near(H,j,X,Z)
  wx=X+170*noise(X/800,Z/800,sd)+34*noise(X/190,Z/190,sd+6);wz=Z+170*noise(X/800,Z/800,sd+1)+34*noise(X/190,Z/190,sd+7)
  # a valley leaves the park downhill and winds away; it carries the cloud sea
  vx=420*np.sin(Z/1500+sd)*ss(900,2600,Z);vd=np.abs(X-vx);vw=170+ss(900,4200,Z)*620;val=ss(j['L']+120,j['L']+700,Z)*ss(4700,3300,Z)*ss(vw+750,vw*.6,vd)
  mas=np.clip(.62+.75*noise(wx/2600,wz/2600,sd+2)+.25*noise(wx/1100,wz/1100,sd+3),.18,1.3)
  env=(.30*ss(20,420,d)+.70*ss(260,1500,d))*ss(6140,5300,np.maximum(np.abs(X),np.abs(Z)))*(1-val)*(1+.25*ss(500,-600,Z)*ss(3000,700,r))
  rg=ridged(wx,wz,sd+20,7,1/1300.,.45,1.25);hard=noise(wx/520,wz/520,sd+4)*.5+.5;fr=noise(wx/210,wz/210,sd+5)
  zb=nh*ss(700,60,d)+(base+90)*(1-ss(700,60,d));zb=zb*(1-val)+(base-50*ss(j['L']+300,1500,Z)-260*ss(1200,5200,Z))*val
  tw=ss(.18,.62,noise(wx/330,wz/330,sd+8))*ss(90,260,d)*ss(1500,700,d)*(1-val);M=zb+env*mas*hg*(1350*(rg-.13)+60*fr)+tw*(95+60*fr)*hg;M=beds(M,X,Z,fr,95.,ss(.40,.70,hard)*4.6*ss(.05,.4,env))
  W=ss(60,260,d)*(1-.8*val);S=.86+.95*ss(.3,.75,hard);F,A=run(M,W,S,dx,520000,64,2,.55,4);gy,gx=np.gradient(gaussian_filter(F,2),dx);g=ss(.35,.9,np.hypot(gx,gy))*ss(200,600,d)
  F=F+g*(62*(ridged(wx,wz,sd+60,5,1/310.,.52,1.1)-.42));return j,H,F,A
# finer pass around the park at 4 m
def fine(j,H,F,id):
  sd=seeds[id];n=512;FS=j['S'];X,Z=grid(n,FS);M=F.shape[0];Z0=map_coordinates(F,[(Z/j['FS']+.5)*M-.5,(X/j['FS']+.5)*M-.5],order=3)
  d=wild(X,Z,j);nh=near(H,j,X,Z);w=ss(110,300,d);gy,gx=np.gradient(gaussian_filter(Z0,3),4);g=ss(.35,.95,np.hypot(gx,gy))
  wx=X+16*noise(X/90,Z/90,sd+31);wz=Z+16*noise(X/90,Z/90,sd+32);hard=noise(wx/230,wz/230,sd+14)*.5+.5;fr=noise(wx/60,wz/60,sd+15)
  Z1=Z0+g*(34*(ridged(wx,wz,sd+40,4,1/230.,.45,1.2)-.4));Z1=beds(Z1,X,Z,fr,34.,ss(.42,.66,hard)*4.4*g)
  Z1=nh*(1-w)+Z1*w;edge=ss(0,60,FS/2-np.maximum(np.abs(X),np.abs(Z)));N,A=run(Z1,w*edge*(.25+.75*g),1.05+1.5*ss(.35,.7,hard),4.,170000,60,1,.5,3);N=N+w*edge*g*(17*(ridged(wx+N*.35,wz-N*.2,sd+70,4,1/64.,.55,1.1)-.42));return N,A
def q2(a,st):
  q=np.round((a-a.min())/st).astype(np.int32);p=q.copy();p[1:,1:]=q[1:,1:]-q[1:,:-1]-q[:-1,1:]+q[:-1,:-1];p[0,1:]=q[0,1:]-q[0,:-1];p[1:,0]=q[1:,0]-q[:-1,0];p=(p&65535).astype(np.uint16);return (p&255).astype(np.uint8).tobytes()+(p>>8).astype(np.uint8).tobytes(),float(a.min())
if __name__=='__main__':
  for id in sys.argv[1:]:
    j,H,F,A=go(id);N,An=fine(j,H,F,id);np.savez_compressed(os.environ.get('DBG','/tmp')+f'/far_{id}.npz',F=F,A=A,N=N,H=H)
    a,la=q2(F,.35);b,lb=q2(N,.12);h=json.dumps(dict(n=F.shape[0],lo=la,st=.35,m=N.shape[0],mlo=lb,mst=.12)).encode();h=h+b' '*(256-len(h));open(D+id+'.far','wb').write(gzip.compress(h+a+b,9,mtime=0))
    print(id,F.shape,round(F.min()),round(F.max()),N.shape,os.path.getsize(D+id+'.far'))
