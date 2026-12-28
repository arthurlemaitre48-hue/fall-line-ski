import numpy as np;from PIL import Image;from scipy.spatial import cKDTree;from scipy.ndimage import map_coordinates,gaussian_filter
N=1024;r=np.random.default_rng(5)
def sp(b,lo=1,hi=512,an=1.0):
  f=np.fft.fftfreq(N)*N;X,Y=np.meshgrid(f,f);k=np.hypot(X*an,Y);a=np.where((k>=lo)&(k<=hi),np.maximum(k,1)**-b,0);z=np.fft.ifft2(np.fft.fft2(r.normal(size=(N,N)))*a).real;return (z-z.mean())/z.std()
Y,X=np.mgrid[0:N,0:N]/N
def wor(n,wx,wy,an=1):
  p=r.random((n,2));P=np.concatenate([p+[i,j] for i in(-1,0,1) for j in(-1,0,1)]);q=np.stack([(X+wx)%1,(Y+wy)%1],-1).reshape(-1,2);s=np.array([1,an]);d,i=cKDTree(P*s).query(q*s,k=2);return (d[:,1]-d[:,0]).reshape(N,N)*np.sqrt(n),(i[:,0]%n).reshape(N,N)
w1,w2=sp(1.8,1,40)*.022,sp(1.8,1,40)*.022
e1,i1=wor(38,w1,w2,1.7);e2,i2=wor(260,w1*1.3,w2*1.3,1.5);e3,i3=wor(1700,w1,w2)
t1=r.random(38)[i1];t2=r.random(260)[i2];t3=r.random(1700)[i3];sm=lambda e,w:np.clip(e/w,0,1)**.6
strata=sp(1.3,2,200,5.)
h=t1*.55+t2*.24+t3*.07+sm(e1,.16)*.42+sm(e2,.14)*.2+sm(e3,.2)*.06+strata*.05+sp(1.5,8,500)*.035
h=(h-h.min())/(h.max()-h.min());ao=np.clip(1-(gaussian_filter(h,10,mode='wrap')-h)*3.2,.25,1)*np.clip(1-(gaussian_filter(h,3,mode='wrap')-h)*3,.4,1)
def nrm(h,s):
  gx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=np.sqrt(gx*gx+gy*gy+1);return -gx/l*.5+.5,-gy/l*.5+.5
t=np.clip(.5+sp(1.4,1,300)*.16+(t2-.5)*.35+strata*.07,0,1)[...,None];c=np.array([92,86,80])*(1-t)+np.array([168,157,143])*t
li=np.clip(sp(1.2,6,400)-1.35,0,1)[...,None];c=c*(1-li*.6)+np.array([120,122,86])*li*.6;c=c*(.35+.65*ao[...,None])+sp(.6,60,512)[...,None]*5
Image.fromarray(np.clip(c,0,255).astype(np.uint8)).save('web/tex/rock_d.webp',quality=82)
nx,ny=nrm(h,26);Image.fromarray((np.stack([nx,ny,np.clip(.72+sp(1.2)*.07-li[...,0]*.1,0,1)],-1)*255).astype(np.uint8)).save('web/tex/rock_n.webp',quality=90)
g,_=wor(5200,w1*.3,w2*.3);s=np.clip(sp(1.7,3,120)*.10+np.minimum(g,.8)*.16+sp(.9,60,512)*.05,-1,2);nx,ny=nrm(s,2.6)
Image.fromarray((np.stack([nx,ny,np.clip((s-s.min())/(s.max()-s.min()),0,1)],-1)*255).astype(np.uint8)).save('web/tex/snow_n.webp',quality=88)
