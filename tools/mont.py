import sys
from PIL import Image
o=sys.argv[1];f=sys.argv[2:];W=960;I=[Image.open(x).convert('RGB').resize((W,540)) for x in f];c=2
m=Image.new('RGB',(W*c,540*((len(I)+1)//c)));[m.paste(i,(W*(k%c),540*(k//c))) for k,i in enumerate(I)];m.save(o,quality=88)
