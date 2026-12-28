import sys,json
import pyarrow.dataset as ds, pyarrow.compute as pc, pyarrow.fs as fs
F=fs.S3FileSystem(anonymous=True,region='us-west-2')
def rd(t,b):
  d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme=base/type={t}',filesystem=F)
  f=(pc.field('bbox','xmin')<b[2])&(pc.field('bbox','xmax')>b[0])&(pc.field('bbox','ymin')<b[3])&(pc.field('bbox','ymax')>b[1])
  return d.to_table(filter=f,columns=['subtype','class','names','geometry','source_tags']).to_pylist()
R={'zermatt':(7.70,45.93,7.80,46.03),'chamonix':(6.84,45.90,6.99,46.01),'kitz':(12.33,47.40,12.42,47.46),'whistler':(-122.99,50.04,-122.88,50.13),'jackson':(-110.90,43.57,-110.81,43.62),'verbier':(7.20,46.05,7.33,46.13)}
out={}
for k,b in R.items():
  for t in ('land_use','infrastructure'):
    try:
      tb=rd(t,b)
    except Exception as e: print(k,t,'ERR',e);continue
    from shapely import wkb
    for r in tb:
      if r.get('subtype') in('winter_sports','aerialway') or 'piste' in str(r.get('class')):
        g=wkb.loads(r['geometry']); n=(r.get('names') or {}).get('primary')
        out.setdefault(k,[]).append(dict(t=t,c=r.get('class'),n=n,g=g.geom_type,tags=dict(r.get('source_tags') or []),co=[list(map(lambda v:round(v,6),p[:2])) for p in (g.coords if g.geom_type=='LineString' else [])]))
  print(k,len(out.get(k,[])),flush=True)
json.dump(out,open('tools/ov.json','w'))
