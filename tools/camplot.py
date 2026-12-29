# numbers and plots from tools/cam.js traces: camplot.py stats a.json [b.json..] | camplot.py plot out.png scene new.json [old.json]
import sys,json,math
import numpy as np
def col(T,i):return np.array([r[i] for r in T],float)
def unw(a):return np.degrees(np.unwrap(np.radians(a)))
def stats(f):
    D=json.load(open(f))
    for n,T in D.items():
        t=col(T,0);dt=np.median(np.diff(t));P=np.array([r[2:5] for r in T],float);R=np.array([r[9:12] for r in T],float)
        st=[r[1] for r in T];y=unw(col(T,5));p=col(T,6);o=P-R
        va=np.diff(o,axis=0)/dt;aa=np.linalg.norm(np.diff(va,axis=0),axis=1)/dt
        yr=np.diff(y)/dt;pr=np.diff(p)/dt;ya=np.abs(np.diff(yr))/dt;pa=np.abs(np.diff(pr))/dt
        ca=np.linalg.norm(np.diff(np.diff(P,axis=0)/dt,axis=0)/dt,axis=1)
        feet=col(T,16);head=col(T,18);hz=col(T,20);h=np.abs(feet-head);d=np.linalg.norm(o,axis=1)
        print(f"{f.split('/')[-1]:14s}{n:7s} {1/dt:4.0f}Hz states {''.join(s for s in dict.fromkeys(st)):s}")
        q=lambda a:f"{np.percentile(a,5):.2f}/{np.median(a):.2f}/{np.percentile(a,95):.2f}"
        print(f"   rider h {q(h)} feet y {q(feet)} x {q(col(T,15))} horizon {q(hz)} pitch {q(p)} dist {q(d)} fov {q(col(T,8))}")
        vy=np.degrees(np.arctan2(col(T,12),col(T,14)));lag=(vy-y+180)%360-180;hs=np.hypot(col(T,12),col(T,14));g=np.array([a=='ground' for a in st])&(hs>3)
        print(f"   lag behind his path on snow {q(np.abs(lag[g])) if g.any() else '-'} deg")
        print(f"   max: yaw rate {np.abs(yr).max():.0f} deg/s, yaw acc {ya.max():.0f}, pitch rate {np.abs(pr).max():.0f}, pitch acc {pa.max():.0f}, camera acc {ca.max():.0f} m/s2 at {t[ca.argmax()]:.2f}s, roll {np.abs(col(T,7)).max():.1f}, snow clearance min {(P[:,1]-col(T,19)).min():.2f} m, min dist {d.min():.2f}")
def plot(out,n,new,old=None):
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
    A=json.load(open(new))[n];B=json.load(open(old))[n] if old and n in json.load(open(old)) else None
    ink,mut,grid='#1a1a1a','#767676','#e6e6e6'
    plt.rcParams.update({'font.size':9,'axes.edgecolor':grid,'text.color':ink,'axes.labelcolor':mut,'xtick.color':mut,'ytick.color':mut,'font.family':'DejaVu Sans'})
    rows=[('Eye above the rider, m',lambda T:col(T,3)-col(T,10)),('Distance to the rider, m',lambda T:np.linalg.norm(np.array([[r[2]-r[9],r[3]-r[10],r[4]-r[11]] for r in T]),axis=1)),
      ('Yaw, degrees',lambda T:unw(col(T,5))),('Pitch, degrees',lambda T:col(T,6)),('Yaw rate, degrees/s',lambda T:np.gradient(unw(col(T,5)),col(T,0))),('Pitch rate, degrees/s',lambda T:np.gradient(col(T,6),col(T,0))),
      ('Field of view, degrees',lambda T:col(T,8)),('Rider in frame: head and feet, 0 = top',None)]
    f,ax=plt.subplots(len(rows)//2,2,figsize=(13,8.6),sharex=True)
    for a,(l,fn) in zip(ax.flat,rows):
        t=col(A,0);st=[r[1] for r in A];i=0
        while i<len(st):
            j=i
            while j<len(st) and st[j]==st[i]:j+=1
            if st[i]!='ground':
                a.axvspan(t[i],t[j-1],color='#f1f1f1',lw=0)
                if a in ax[0]:a.text((t[i]+t[j-1])/2,1.01,st[i],transform=a.get_xaxis_transform(),ha='center',va='bottom',fontsize=8,color=mut)
            i=j
        if fn:
            if B:a.plot(col(B,0),fn(B),color='#a3a3a3',lw=1.4,label='Before')
            a.plot(t,fn(A),color='#257de0',lw=2,label='Now')
        else:
            if B:a.plot(col(B,0),col(B,18),color='#a3a3a3',lw=1.4);a.plot(col(B,0),col(B,16),color='#a3a3a3',lw=1.4)
            a.plot(t,col(A,18),color='#257de0',lw=2);a.plot(t,col(A,16),color='#257de0',lw=2);a.set_ylim(1,0)
        a.set_title(l,loc='left',fontsize=9.5,color=ink,pad=12);a.grid(axis='y',color=grid,lw=.8);a.set_axisbelow(True)
        for s in('top','right','left'):a.spines[s].set_visible(False)
        a.tick_params(length=0)
    for a in ax[-1]:a.set_xlabel('Seconds')
    if B:ax[0][0].legend(frameon=False,fontsize=8.5,loc='upper left',ncol=2)
    f.tight_layout();f.savefig(out,dpi=110,facecolor='#ffffff')
if sys.argv[1]=='stats':[stats(f) for f in sys.argv[2:]]
else:plot(*sys.argv[2:])
