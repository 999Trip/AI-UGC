# thumb.py out.jpg    draws world/thumb.js at 1280 x 720, under YouTube's 2 MB limit
import sys,os,base64,io
from PIL import Image
from page import film
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with film(1) as g:
    g.evaluate(open(D+'/world/thumb.js',encoding='utf-8').read()+';0')
    b=g.evaluate("(()=>{X=ctx;X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=1;BOIL=0;thumb();return cv.toDataURL('image/png')})()")
im=Image.open(io.BytesIO(base64.b64decode(b.split(',')[1]))).convert('RGB').resize((1280,720),Image.LANCZOS); im.save(sys.argv[1],quality=93); print(im.size,os.path.getsize(sys.argv[1])//1024,'KB')
