# art.py    draws channel/art.js -> channel/out/teaplop_profile.png (800 x 800) and teaplop_banner.png (2560 x 1440)
import sys,os,base64,io
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D+'/../pennies-5min/tools')
from PIL import Image
from page import film
with film(1.33334) as g:
    g.evaluate(open(D+'/art.js',encoding='utf-8').read()+';0')
    def pic(n): return Image.open(io.BytesIO(base64.b64decode(g.evaluate("(()=>{X=ctx;X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=1;BOIL=0;"+n+"();return cv.toDataURL('image/png')})()").split(',')[1]))).convert('RGB')
    p=pic('profile'); h=p.height; x=(p.width-h)//2; p.crop((x,0,x+h,h)).resize((800,800),Image.LANCZOS).save(D+'/out/teaplop_profile.png')
    pic('banner').resize((2560,1440),Image.LANCZOS).save(D+'/out/teaplop_banner.png')
for n in ('profile','banner'): f=D+f'/out/teaplop_{n}.png'; print(Image.open(f).size,os.path.getsize(f)//1024,'KB')
