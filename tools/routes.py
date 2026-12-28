import json,math,sys
FE={'zermatt':['Theodulgletscher','Matterhorn','Furggsattel','Gandegg'],'chamonix':['Charles Bozon','Nants','Col Cornu','Combe Vioz'],'kitz':['Streif-Rennstrecke','Streif Familienabfahrt','Asten','Hahnenkamm'],'whistler':['Dave Murray Downhill - Upper',"Franz's",'Peak to Creek - Lower','Ptarmigan'],'jackson':['Rendezvous Bowl',"Corbet's Couloir",'Rendezvous Trail','North Hoback','Gros Ventre','Rock Springs Bowl'],'verbier':['Mont-Fort','Gentianes - Tortin','FIS','Chassoure - Tortin','Attelas','Mt-Gelé - Chaux','Grande Journée']}
import gzip,numpy as np
for k in sys.argv[1:]:
  j=json.load(open(f'web/data/{k}.json'));N=j['N'];S=j['S'];n2=N*N
  r=gzip.decompress(open(f'web/data/{k}.bin','rb').read());d=np.frombuffer(r[:n2],np.uint8).astype(int)+(np.frombuffer(r[n2:2*n2],np.uint8).astype(int)<<8)
  H=(np.cumsum(d.reshape(N,N),1)&65535)/65535*(j['hi']-j['lo'])
  h=lambda p:H[min(N-1,max(0,int((p[1]+S/2)/S*(N-1))))][min(N-1,max(0,int((p[0]+S/2)/S*(N-1))))]
  ln=lambda p:sum(math.dist(a,b) for a,b in zip(p,p[1:]))
  R=j['runs'];out=[];base=lambda n:(n or '~').split(' (')[0].replace(' - Upper','').replace(' - Lower','')
  def chain(r):
    p=list(r['p']);used={id(r)}
    while ln(p)<4500:
      best=None
      for q in R:
        if id(q) in used:continue
        for i,v in enumerate(q['p'][:-1]):
          if math.dist(v,p[-1])<35:
            t=q['p'][i:];dr=h(t[0])-h(t[-1])
            if ln(t)>40 and dr>0.05*ln(t):
              sc=dr+(5000 if base(q['n'])==base(r['n']) else 0)
              if not best or sc>best[0]:best=(sc,q,t)
            break
      if not best:break
      used.add(id(best[1]));p+=best[2]
    return p
  names=FE[k]+[x['n'] for x in sorted(R,key=lambda x:-x['dr']) if x['n']]
  for n in names:
    if len(out)>=5 or any(base(o['n'])==base(n) for o in out):continue
    c=[x for x in R if x['n']==n]
    if not c:print(k,'missing',n);continue
    c=max(c,key=lambda x:h(x['p'][0]));p=chain(c);dr=h(p[0])-h(p[-1])
    if ln(p)<500 or dr<120:print(k,'short',n,ln(p));continue
    out.append(dict(n=base(n),d=c['d'],l=round(ln(p)),dr=round(dr),p=[list(map(lambda v:round(v,1),q)) for q in p]))
  j['routes']=out;json.dump(j,open(f'web/data/{k}.json','w'),separators=(',',':'),ensure_ascii=False)
  print(k,[(o['n'],o['l'],o['dr']) for o in out])
