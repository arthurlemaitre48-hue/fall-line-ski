import sys,json,numpy as np
from PIL import Image,ImageDraw
f,o=sys.argv[1:3];d=json.load(open(f+'.json'));w,h,st=d['w'],d['h'],d['st'];H=np.fromfile(f,np.float32).reshape(h,w);gy,gx=np.gradient(H,st)
n=np.stack([-gx,np.ones_like(gx),-gy],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);L=np.array([-.72,.52,.30]);L/=np.linalg.norm(L);li=np.clip(n@L,0,1)
M=np.array(d['M'],float).reshape((h+1)//2,(w+1)//2).repeat(2,0).repeat(2,1)[:h,:w]/9;sl=np.hypot(gx,gy)
im=np.stack([li*250-M*12,li*250-M*4,li*255+6],-1)+8;im[sl>1.05]*=.55;I=Image.fromarray(np.clip(im,0,255).astype(np.uint8));D=ImageDraw.Draw(I)
P=lambda x,z:((x-d['x0'])/st,(z-d['z0'])/st)
for x,z,s in d['trees']:
  a,b=P(x,z);r=max(1,s*.16/st);D.ellipse([a-r,b-r,a+r,b+r],fill=(30,70,45))
for x,z,r in d['rocks']:
  a,b=P(x,z);r=r*.4/st;D.rectangle([a-r,b-r,a+r,b+r],outline=(130,70,20))
for r in d['rails']:D.line([P(*q) for q in r],fill=(20,30,200),width=3)
for l in d['lifts']:D.line([P(*q) for q in l],fill=(200,40,40),width=1)
for x,z in d['lamps'] or []:
  a,b=P(x,z);D.ellipse([a-3,b-3,a+3,b+3],fill=(255,60,20))
for b in d['b']:
  a,c=P(b[0],b[1]);D.rectangle([a-6,c-4,a+6,c+4],fill=(140,80,30))
if w>h*1.0 or len(sys.argv)>3:I.save(o)
else:I.save(o)
print(I.size)
