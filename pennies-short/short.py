# short.py sheet out.jpg [per shot]   stills of every shot
# short.py at 1.2,3.4 out.jpg         exact seconds
# short.py edges                      looks for places where the scenery does not reach the edge of the picture
# short.py render                     the finished Short -> out/pennies_short.mp4
import sys,os,base64,io,subprocess,glob
from concurrent.futures import ThreadPoolExecutor
D=os.path.dirname(os.path.abspath(__file__)); F=D+'/../pennies-film'; sys.path.insert(0,F+'/tools')
import page; page.B=os.path.dirname(D); from page import film; from PIL import Image,ImageDraw
import cuelib; N=int(round(cuelib.DUR*24)); H='pennies-short/index.html'; P=D+'/out/pieces'; a=sys.argv[1:]
def jpg(g,f): return base64.b64decode(g.evaluate(f'frame({int(f)})').split(',')[1])
def pics(ts,o):
    c=8; im=Image.new('RGB',(270*c,480*((len(ts)+c-1)//c))); d=ImageDraw.Draw(im)
    with film(.5,H) as g:
        for k,t in enumerate(ts): x,y=k%c*270,k//c*480; im.paste(Image.open(io.BytesIO(jpg(g,round(t*24)))).resize((270,480),Image.LANCZOS),(x,y)); d.text((x+4,y+3),'%.2f'%t,fill='red')
    im.save(o,quality=90); print(len(ts),'pictures')
def shots():
    with film(.1,H) as g: return g.evaluate('S.map(q=>[q[0],q[1]])')
def piece(k):
    A,Z,p=k; f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-r','24','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p',p],stdin=subprocess.PIPE)
    r=subprocess.run([sys.executable,__file__,'pipe',str(A),str(Z)],stdout=f.stdin,stderr=subprocess.PIPE); f.stdin.close(); f.wait(); return f'{A} {r.stderr.decode()[-300:]}'
if a[0]=='sheet': n=int(a[2]) if len(a)>2 else 2; pics([x+(z-x)*u for x,z in shots() for u in ({1:[.6],2:[.2,.85],3:[.08,.5,.92]}[n])],a[1])
elif a[0]=='at': pics([float(x) for x in a[1].split(',')],a[2])
elif a[0]=='edges':
    bad=0
    with film(.25,H) as g:
        g.evaluate("HOLE='#00ff00';0")
        for f in range(0,N,3):
            n=g.evaluate("f=>{draw(f);const w=cv.width,h=cv.height,d=ctx.getImageData(0,0,w,h).data;let n=0,y0=1e9,y1=0;for(let i=0;i<d.length;i+=4)if(d[i+1]>150&&d[i]<110&&d[i+2]<110){n++;const y=i/4/w|0;y0=Math.min(y0,y);y1=Math.max(y1,y)}return[n,y0*4,y1*4]}",f)
            if n[0]>40: bad+=1; print('%.2f'%(f/24),n)
    print('uncovered frames:',bad)
elif a[0]=='pipe':
    o=os.dup(1); os.dup2(2,1)
    with film(1,H) as g, os.fdopen(o,'wb') as w:
        for f in range(int(a[1]),int(a[2])): w.write(jpg(g,f))
elif a[0]=='render':
    os.makedirs(P,exist_ok=True); [os.remove(x) for x in glob.glob(P+'/*')]; s=N//4+1
    with ThreadPoolExecutor(4) as e:
        for m in e.map(piece,[(k,min(N,k+s),f'{P}/{k:05d}.mp4') for k in range(0,N,s)]): print(m,flush=True)
    open(P+'/l.txt','w').write(''.join(f"file '{x}'\n" for x in sorted(glob.glob(P+'/*.mp4')))); o=D+'/out/pennies_short.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',P+'/l.txt','-i',F+'/sound/mix.wav','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','256k','-ar','48000','-shortest','-movflags','+faststart',o],check=True); print(o,os.path.getsize(o)>>20,'MB')
