import sys,json,math,io,gzip,urllib.request,numpy as np
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
import pyarrow.dataset as ds,pyarrow.compute as pc,pyarrow.fs as fs
from shapely import wkb
F=fs.S3FileSystem(anonymous=True,region='us-west-2')
M={'zermatt':('Theodulgletscher',7.7105,45.9630),'chamonix':('Charles Bozon',6.8440,45.9345),'kitz':('Streif',12.3790,47.4330),'whistler':('Dave Murray Downhill - Lower',-122.9720,50.0850),'jackson':('Rendezvous Bowl',-110.8600,43.5945),'verbier':('Mont-Fort',7.3080,46.0880)}
k=sys.argv[1];_,lon,lat=M[k];S=4096;N=1024
mx=111320*math.cos(math.radians(lat));my=111132
def rd(theme,t,b,cols):
  d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={theme}/type={t}',filesystem=F)
  f=(pc.field('bbox','xmin')<b[2])&(pc.field('bbox','xmax')>b[0])&(pc.field('bbox','ymin')<b[3])&(pc.field('bbox','ymax')>b[1])
  return d.to_table(filter=f,columns=cols).to_pylist()
def tile(a):
  z,x,y=a
  for i in range(4):
    try:
      r=urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=20).read()
      p=np.asarray(Image.open(io.BytesIO(r)).convert('RGB')).astype(float);return p[...,0]*256+p[...,1]+p[...,2]/256-32768
    except Exception as e: err=e
  raise err
def dem(z,size,n):
  c=(np.arange(n)+.5)/n*size-size/2 if n<512 else np.arange(n)/(n-1)*size-size/2
  X,Z=np.meshgrid(c,c);lo=lon+X/mx;la=np.radians(lat-Z/my);w=256*2**z
  px=(lo+180)/360*w-.5;py=(1-np.log(np.tan(la)+1/np.cos(la))/np.pi)/2*w-.5
  x0,x1=int(px.min()//256),int((px.max()+2)//256);y0,y1=int(py.min()//256),int((py.max()+2)//256)
  T=[(z,x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)]
  with ThreadPoolExecutor(16) as ex:R=list(ex.map(tile,T))
  A=np.block([[R[(y-y0)*(x1-x0+1)+x-x0] for x in range(x0,x1+1)] for y in range(y0,y1+1)])
  px-=x0*256;py-=y0*256;i=px.astype(int);j=py.astype(int);u=px-i;v=py-j
  return (A[j,i]*(1-u)+A[j,i+1]*u)*(1-v)+(A[j+1,i]*(1-u)+A[j+1,i+1]*u)*v
def blur(a,s):
  r=int(3*s)+1;g=np.exp(-.5*(np.arange(-r,r+1)/s)**2);g/=g.sum()
  for ax in(0,1):
    p=np.pad(a,[(r,r) if i==ax else (0,0) for i in(0,1)],mode='edge');a=sum(w*np.take(p,range(q,q+a.shape[ax]),axis=ax) for q,w in enumerate(g))
  return a
H=blur(dem(14,S,N),1.3);far=dem(10,49152,256)
lo,hi=float(H.min()),float(H.max())
u=np.round((H-lo)/(hi-lo)*65535).astype(np.int32)
fl,fh=float(far.min()),float(far.max());fu=np.round((far-fl)/(fh-fl)*65535).astype(np.int32)
def dl(a): # row delta, split bytes
  d=a.copy();d[:,1:]=a[:,1:]-a[:,:-1];d=(d&65535).astype(np.uint16);return (d&255).astype(np.uint8).tobytes()+(d>>8).astype(np.uint8).tobytes()
hd=S/2;b=(lon-hd/mx,lat-hd/my,lon+hd/mx,lat+hd/my)
P=lambda p:(round((p[0]-lon)*mx,1),round(-(p[1]-lat)*my,1))
U=rd('base','land_use',b,['subtype','class','names','geometry','source_tags']);I=rd('base','infrastructure',b,['subtype','class','names','geometry']);L=rd('base','land',b,['subtype','class','geometry']);C=rd('base','land_cover',b,['subtype','geometry']);B=rd('buildings','building',b,['geometry','height','num_floors'])
ss=2;W=N*ss;px=lambda p:((P(p)[0]+hd)/S*W,(P(p)[1]+hd)/S*W)
def polys(g):return [g] if g.geom_type=='Polygon' else list(getattr(g,'geoms',[])) if g.geom_type in('MultiPolygon','GeometryCollection') else []
im=[Image.new('L',(W,W)) for _ in range(3)];dr=[ImageDraw.Draw(i) for i in im]
def fill(i,g):
  for p in polys(g):
    if p.geom_type!='Polygon':continue
    dr[i].polygon([px(c) for c in p.exterior.coords],fill=255)
    for h in p.interiors:dr[i].polygon([px(c) for c in h.coords],fill=0)
osm=0
for r in L:
  g=wkb.loads(r['geometry'])
  if r['subtype']=='forest' and polys(g):fill(1,g);osm+=1
  if r['subtype']=='glacier' or r['class']=='glacier':fill(2,g)
if osm<4:
  for r in C:
    if r['subtype']=='forest':fill(1,wkb.loads(r['geometry']))
runs=[]
def hat(x,z):
  i=int(np.clip((z+hd)/S*(N-1),0,N-1));j=int(np.clip((x+hd)/S*(N-1),0,N-1));return H[i,j]
for r in U:
  if r['subtype']!='winter_sports' and 'piste' not in str(r['class']):continue
  g=wkb.loads(r['geometry']);t=dict(r['source_tags'] or [])
  if r['class']!='downhill':continue
  if polys(g):fill(0,g);continue
  if g.geom_type!='LineString':continue
  df=t.get('piste:difficulty') or 'intermediate'
  free=df in('freeride','extreme') or t.get('piste:grooming')=='backcountry'
  if not free:
    q=[px(c) for c in g.coords];wd=int((14 if df in('novice','easy') else 30)/S*W);dr[0].line(q,fill=255,width=wd,joint='curve')
  c=[P(p) for p in g.coords];c=[p for p in c if abs(p[0])<hd-60 and abs(p[1])<hd-60]
  if len(c)<2:continue
  if hat(*c[0])<hat(*c[-1]):c=c[::-1]
  n=(r['names'] or {}).get('primary');ln=sum(math.dist(a,z) for a,z in zip(c,c[1:]))
  runs.append(dict(n=n,d=df,l=round(ln),dr=round(hat(*c[0])-hat(*c[-1])),g=int(not free),p=c))
lifts=[]
for r in I:
  if r['subtype']=='aerialway':
    g=wkb.loads(r['geometry'])
    if g.geom_type=='LineString':
      c=[P(p) for p in g.coords];c=[p for p in c if abs(p[0])<hd-30 and abs(p[1])<hd-30]
      if len(c)>1:lifts.append(dict(n=(r['names'] or {}).get('primary'),c=r['class'],p=c))
bl=[]
for r in B:
  g=wkb.loads(r['geometry']).minimum_rotated_rectangle
  if g.geom_type!='Polygon':continue
  q=[P(p) for p in g.exterior.coords];cx=sum(p[0] for p in q[:4])/4;cz=sum(p[1] for p in q[:4])/4
  if max(abs(cx),abs(cz))>hd-20:continue
  a,bb=math.dist(q[0],q[1]),math.dist(q[1],q[2]);an=math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0])
  if min(a,bb)<3:continue
  bl.append([round(cx,1),round(cz,1),round(a,1),round(bb,1),round(an,3),round(r['height'] or (r['num_floors'] or 2)*3,1)])
m=[np.asarray(i.resize((N,N),Image.BOX)).astype(float) for i in im];m[0]=blur(m[0],1.0)
m[1]=np.where(m[0]>25,0,m[1])
rock=0
raw=dl(u)+dl(fu)+b''.join(np.clip(x,0,255).astype(np.uint8).tobytes() for x in m)
open(f'web/data/{k}.bin','wb').write(gzip.compress(raw,9,mtime=0))
json.dump(dict(lo=lo,hi=hi,flo=fl,fhi=fh,S=S,N=N,FS=49152,FN=256,lon=lon,lat=lat,runs=runs,lifts=lifts,b=bl),open(f'web/data/{k}.json','w'),separators=(',',':'),ensure_ascii=False)
nm=sorted([r for r in runs if r['n']],key=lambda r:-r['l'])
print(k,round(lo),round(hi),'far',round(fl),round(fh),'forest',osm,m[1].mean()//1,'glac',m[2].mean()//1,'lifts',len(lifts),'bld',len(bl),[(r['n'],r['l'],r['dr'],r['d']) for r in nm[:14]])
