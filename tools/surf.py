# Packs the scanned surfaces: python3 -I tools/surf.py <dir with Poly Haven 2k jpg/png> . Output web/tex/*.webp, RG = normal, B = value
import numpy as np,sys,os
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
Image.MAX_IMAGE_PIXELS=None
src=sys.argv[1];out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../web/tex/');N=1024
def img(n,m,mode='RGB',size=N):
  for e in('png','jpg'):
    f=f'{src}/{n}_{m}.{e}'
    if os.path.exists(f):
      a=Image.open(f)
      if mode=='H':
        a=np.asarray(a).astype(np.float32);a=a[...,0] if a.ndim==3 else a;a=np.asarray(Image.fromarray(a).resize((size,size),Image.BOX));lo,hi=np.percentile(a,[.5,99.5]);return np.clip((a-lo)/(hi-lo),0,1)
      return np.asarray(a.convert('RGB').resize((size,size),Image.BOX)).astype(np.float32)/255
  raise SystemExit('missing '+n+' '+m)
G=lambda a,s:gaussian_filter(a,s,mode='wrap')
def nrm(h,k):
  gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;gy=(np.roll(h,1,0)-np.roll(h,-1,0))*k;l=np.sqrt(gx*gx+gy*gy+1);return -gx/l,-gy/l
def save(n,x,y,b,q=90):
  a=np.stack([x*.5+.5,y*.5+.5,b],-1);Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(out+n,quality=q,method=6);print(n,os.path.getsize(out+n))
def rock(n,name,flat,bst):
  d=img(n,'Diffuse')**2.2;l=d@np.array([.3,.59,.11],np.float32);h=img(n,'Displacement','H');ao=img(n,'AO')[...,0];nn=img(n,'nor_gl')*2-1;l=l/(G(l,flat)+.02);l=np.clip(l*.5,0,1)**.8
  cav=np.clip(.5+(h-G(h,24))*1.4,0,1);v=np.clip(l*(.45+.55*ao)*(.55+.9*cav),0,1);v=np.clip((v-v.mean())*.8/v.std()*.2+.45,0,1);x2,y2=nrm(G(h,6),14);save(name,np.clip(nn[...,0]*bst+x2*.5,-1,1),np.clip(nn[...,1]*bst+y2*.5,-1,1),v)
rock('cliff_side','rock_a.webp',90,1.15);rock('marble_cliff_02','rock_b.webp',60,1.1)
soft=img('snow_02','Displacement','H');wind=img('snow_field_aerial','Displacement','H');chop=img('snow_03','Displacement','H');gr=img('snow_floor','Displacement','H')
hp=lambda a,s:a-G(a,s)
# soft: settled grain, prints of the capture removed by a high pass
pr=np.clip(G(np.abs(hp(soft,30)),7)*26-.55,0,1);s=np.clip(hp(soft,26),-.05,.05)*3*(1-pr)+hp(gr,8)*(.25+.35*pr);n2=img('snow_02','nor_gl')*2-1;x,y=nrm(s,7);save('snow_soft.webp',x*.8+hp(n2[...,0],16)*.7*(1-pr),y*.8+hp(n2[...,1],16)*.7*(1-pr),.5+hp(s,20)*.9)
n2=img('snow_field_aerial','nor_gl')*2-1;w=hp(wind,60);x,y=nrm(G(w,1),20);save('snow_wind.webp',x*.7+n2[...,0]*.8,y*.7+n2[...,1]*.8,.5+w*1.3)
r=np.random.default_rng(4);Y,X=np.mgrid[0:N,0:N].astype(np.float32)/N
def per(b,lo,hi,ax=1,ay=1):
  f=np.fft.fftfreq(N)*N;u,v=np.meshgrid(f,f);k=np.hypot(u*ax,v*ay);a=np.where((k>=lo)&(k<=hi),np.maximum(k,1)**-b,0);z=np.fft.ifft2(np.fft.fft2(r.normal(size=(N,N)))*a).real;return (z/z.std()).astype(np.float32)
# chopped: clods from the scan plus old ski grooves, tile 6 m
c=hp(chop,40)*.9+hp(gr,12)*.3
def groove(h,x0,am,ph,fr,w,d,al):
  cx=x0+am*np.sin(2*np.pi*(Y*fr+ph));cx=cx+per(1.6,1,4)[:,:1]*.006
  for o in(-.018,.018):
    q=(X-cx-o+.5)%1-.5;e=np.abs(q)/w;h=h*(1-al*np.exp(-(e*1.1)**4))-d*np.exp(-(e)**4)+d*.65*np.exp(-((e-1.75)/.45)**2)*(.6+.4*(q>0))
  return h
for i in range(6):c=groove(c,(i+.8*r.random())/6,.012+.035*r.random(),r.random(),1,.0075,.13+.12*r.random(),.55)
x,y=nrm(G(c,.7),9);save('snow_chop.webp',x,y,np.clip(.5+c*.55,0,1))
# groomer pass: 5.2 m across, 10.4 m long, 112 combs. tiller marks wander, crumble and leave a lip where passes overlap
wx=X+per(2.2,1,6,1,2.5)*.0011;ph=wx*112;t=(ph%1);rid=np.clip(1-np.abs(t-.5)*2.4,0,1)**.8;amp=np.clip(.82+per(1.0,2,60,5,1)*.17,0,1.15);brk=np.clip(per(1.35,2,200,1,2.6)*.95-.62,0,1);br2=np.clip(per(.9,14,300,1,.7)*.9-1.25,0,1)
rid=rid*(1+.12*r.random(112)[(np.floor(ph)%112).astype(int)]);cr=hp(chop,24)
h=rid*amp*.42*(1-np.clip(brk*1.7+br2*1.2,0,1))+cr*(.14+1.0*np.clip(brk+br2,0,1))+hp(gr,6)*.16
ed=np.minimum(X,1-X)*5.2;h=h*(1-.75*np.exp(-(ed/.07)**2))+.55*np.exp(-((X*5.2-.10)/.055)**2)*(.75+.35*per(1.,4,120,1,1))+.25*np.exp(-((X*5.2-5.08)/.05)**2)*(.6+.5*per(1.,4,120,1,1));h=h+per(2.6,1,9,1,.4)*.05
x,y=nrm(G(h,.6),2.9);save('snow_cord.webp',x,y,np.clip(.28+h*.75,0,1),92)
Image.fromarray(np.concatenate([np.concatenate([np.clip(.62-(q[...,0]*2-1)*.45-(q[...,1]*2-1)*.35,0,1) for q in[np.asarray(Image.open(out+f)).astype(np.float32)/255 for f in L]],1) for L in(['rock_a.webp','rock_b.webp','snow_cord.webp'],['snow_soft.webp','snow_wind.webp','snow_chop.webp'])]).__mul__(255).astype(np.uint8)).resize((1800,1200)).save(sys.argv[2])
