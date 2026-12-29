# versus.py out.jpg trailer.jpg:frames(320x320 tiles) ours.jpg:frames(320x280 tiles)  frames = a-b,c
import sys
from PIL import Image, ImageDraw
def tiles(a,h):
    f,r=a.split(':'); m=Image.open(f).convert('RGB'); n=[]
    for q in r.split(','):
        x=q.split('-'); n+=range(int(x[0]),int(x[-1])+1)
    return [m.crop((i%6*320,i//6*h,i%6*320+320,i//6*h+h)).crop((0,(h-280)//2,320,(h-280)//2+280)) for i in n]
A=tiles(sys.argv[2],320); B=tiles(sys.argv[3],280)
ra=-(-len(A)//6); rb=-(-len(B)//6)
o=Image.new('RGB',(1920,(ra+rb)*280+48),(16,16,18)); d=ImageDraw.Draw(o)
from PIL import ImageFont
F=ImageFont.load_default(18)
d.text((8,1),'Reference: official Jibbers trailer',fill='white',font=F)
for i,t in enumerate(A): o.paste(t,(i%6*320,24+i//6*280))
y=24+ra*280; d.text((8,y+1),'Fall Line, live game',fill='white',font=F)
for i,t in enumerate(B): o.paste(t,(i%6*320,y+24+i//6*280))
o.save(sys.argv[1],quality=88)
