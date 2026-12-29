# Turns 4k Poly Haven skies into small encoded domes plus the light that belongs to them: python3 -I tools/sky.py <hdr dir>
# writes web/tex/sky_*.webp and src/skydata.js. Stored as e = sqrt(c/(c+1)), rows run from the zenith down to elevation LO.
import sys,os,json,importlib.util,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
here=os.path.dirname(os.path.abspath(__file__));sp=importlib.util.spec_from_file_location('hdr',here+'/hdr.py');hdr=importlib.util.module_from_spec(sp);sp.loader.exec_module(hdr)
# name: file, dome rows down to this elevation, sun elevation in the game, exposure target for the median, saturation, tint
K=dict(day=('table_mountain_1_puresky',-3,None,.42,1.25,(1,1,1)),gold=('belfast_sunset_puresky',-3,None,.40,1.12,(1.05,.96,1.0)),night=('rogland_clear_night',23,(150,40),.035,.35,(.62,.86,1.25)))
o={}
for n,(f,lo,fix,med,sat,ti) in K.items():
  im=hdr.read(next(q for q in(f'{d}/{f}.hdr' for d in sys.argv[1:]) if os.path.exists(q)));h,w=im.shape[:2];el,az,mx=hdr.sun(im)
  if fix:az,el=fix
  rows=int((90-lo)/180*h);im=im[:rows];l=im@np.array([.2126,.7152,.0722],np.float32);im=np.clip(l[...,None]+(im-l[...,None])*sat,0,None)*np.array(ti,np.float32)
  e=(90-(np.arange(rows)+.5)/h*180);im=im*med/np.median(l[(e>3)]);
  if n=='gold':
    l2=(im@np.array([.2126,.7152,.0722],np.float32))[...,None];k=np.clip((l2-.55)/1.6,0,1)*.85;im=im*(1-k)+l2*np.array([1.36,.93,.66],np.float32)*k
  if n=='night':
    # city glow and haze go, stars stay
    b=np.stack([gaussian_filter(im[...,c],(26,26),mode=('nearest','wrap')) for c in range(3)],-1);st=np.clip(im-b*1.12,0,None);lb=b@np.array([.3,.6,.1],np.float32);b=b/lb[...,None]*np.minimum(lb,.10)[...,None]*.6;im=b*.75+np.minimum(st*1.6,1.6)
  a=(np.arange(w)+.5)/w*360;E,A=np.meshgrid(np.radians(e),np.radians(a),indexing='ij');D=np.stack([np.sin(A-np.radians(az))*np.cos(E),np.sin(E),np.cos(A-np.radians(az))*np.cos(E)],-1).astype(np.float32)  # sun at +z
  sd=np.array([0,np.sin(np.radians(el)),np.cos(np.radians(el))]);cs=D@sd;amb=np.minimum(im,np.where(cs>.97,3.,9.)[...,None])
  Y=lambda d:np.stack([.282095+0*d[...,0],.488603*d[...,1],.488603*d[...,2],.488603*d[...,0],1.092548*d[...,0]*d[...,1],1.092548*d[...,1]*d[...,2],.315392*(3*d[...,2]**2-1),1.092548*d[...,0]*d[...,2],.546274*(d[...,0]**2-d[...,1]**2)],-1)
  st=4;d=D[::st,::st];c=amb[::st,::st];dw=(np.pi/h*st)*(2*np.pi/w*st)*np.cos(E[::st,::st]);up=d[...,1]>0;sh=np.einsum('ijk,ijc,ij->kc',Y(d),c,dw*up)
  hz=(e>1)&(e<9) if n!='night' else (e<30);H=lambda m:im[hz][:,:][m].mean(0);cz=cs[hz];side=H(cz<.35);sun=H((cz>.80)&(cz<.97)) if n!='night' else side
  o[n]=dict(lo=lo,el=round(float(el),2),sh=[[round(float(v),4) for v in q] for q in sh],hz=[round(float(v),4) for v in side],hs=[round(float(v),4) for v in sun])
  enc=np.sqrt(im/(im+1));r=np.random.default_rng(1);enc=np.concatenate([enc,enc],1);enc=np.roll(enc,-int(az/360*w),1)[:,:w]
  P=Image.fromarray(np.clip(enc*255+r.uniform(0,1,enc.shape[:2]+(1,)),0,255).astype(np.uint8));W2=4096 if n=='night' else 5120;P=P.resize((W2,int(rows*W2/w)),Image.LANCZOS);q=os.path.join(here,f'../web/tex/sky_{n}.webp');P.save(q,quality=95,method=6);print(n,f,P.size,os.path.getsize(q),o[n]['hz'],o[n]['hs'],'E up',(sh[0]*.886+sh[1]*1.023))
open(os.path.join(here,'../src/skydata.js'),'w').write('// written by tools/sky.py: light measured from the sky photographs (sun at +z)\nexport default '+json.dumps(o)+';\n')
