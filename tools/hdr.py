import numpy as np
def read(f):
    b=open(f,'rb').read();i=b.index(b'\n\n')+2;e=b.index(b'\n',i);_,h,_,w=b[i:e].split();h,w=int(h),int(w);p=e+1;o=np.zeros((h,w,4),np.uint8);a=np.frombuffer(b,np.uint8)
    for y in range(h):
        assert a[p]==2 and a[p+1]==2;p+=4
        for c in range(4):
            x=0;r=o[y,:,c]
            while x<w:
                n=int(a[p]);p+=1
                if n>128:n-=128;r[x:x+n]=a[p];p+=1
                else:r[x:x+n]=a[p:p+n];p+=n
                x+=n
    m=o[...,:3].astype(np.float32);ex=np.ldexp(1.0,o[...,3].astype(int)-136).astype(np.float32);return m*ex[...,None]*(o[...,3:]>0)
def dirs(h,w):
    t=(np.arange(h)+.5)/h*np.pi;p=(np.arange(w)+.5)/w*2*np.pi;return np.pi/2-t,p
def sun(im):
    h,w=im.shape[:2];l=im@np.array([.2126,.7152,.0722],np.float32);l=l[:h//2+4]
    t=np.percentile(l,99.97);m=l>=max(t,l.max()*.3);y,x=np.nonzero(m);ww=l[m];y0=np.average(y,weights=ww);x0=x[np.argmax(ww)];dx=(x-x0+w/2)%w-w/2;x0=x0+np.average(dx,weights=ww);return 90-(y0+.5)/h*180,(x0+.5)/w*360,l.max()
