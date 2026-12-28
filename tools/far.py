import re,json,gzip,sys,numpy as np
src=open('tools/bake.py').read();pre=src.split("H=blur(")[0].replace('if n<512','if n<1024');k=sys.argv[1]
exec(pre)
j=json.load(open(f'web/data/{k}.json'))
if j['FN']==256:
  far=dem(11,49152,512);fl,fh=float(far.min()),float(far.max());fu=np.round((far-fl)/(fh-fl)*65535).astype(np.int32)
  d=fu.copy();d[:,1:]=fu[:,1:]-fu[:,:-1];d=(d&65535).astype(np.uint16);nb=(d&255).astype(np.uint8).tobytes()+(d>>8).astype(np.uint8).tobytes()
  r=gzip.decompress(open(f'web/data/{k}.bin','rb').read());a=2*1024*1024;b=a+2*256*256
  open(f'web/data/{k}.bin','wb').write(gzip.compress(r[:a]+nb+r[b:],9,mtime=0));j.update(FN=512,flo=fl,fhi=fh);json.dump(j,open(f'web/data/{k}.json','w'),separators=(',',':'),ensure_ascii=False)
print(k,j['flo'],j['fhi'])
