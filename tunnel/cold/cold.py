# the 2.5 s opening that stands in front of the film: the dentist's floor, pushed in.  cold.py look | render | sound
import sys,os,base64,io,subprocess,numpy as np,soundfile as sf
D=os.path.dirname(os.path.abspath(__file__)); T=D+'/..'; sys.path.insert(0,T+'/tools'); N=60; R=48000
JS="""f=>{const k=ease(clamp(f/22)),u=f/60,z=lerp(1.18,1.38,k)+.07*u,cx=lerp(1080,1255,k),cy=lerp(620,655,k);X=ctx;X.globalAlpha=1;BOIL=0;const x=Math.min(Math.max(cx,960/z),1920-960/z),y=Math.min(Math.max(cy,540/z),1080-540/z);X.setTransform(SS*z,0,0,SS*z,SS*(960-x*z),SS*(540-y*z));FILM(8476+Math.round(f*(f<34?1:1.35)));return cv.toDataURL('image/jpeg',.95)}"""
if sys.argv[1]=='sound':
    m,_=sf.read(T+'/sound/mix.wav'); v=lambda y:np.sqrt(np.mean(y[np.abs(y)>.02]**2)); a=np.zeros((int(N/24*R),2))
    l=subprocess.run(['ffmpeg','-v','error','-i',D+'/line.wav','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout; l=np.frombuffer(l,np.float32)[int(.2*R):int(1.62*R)].astype(float); l[:480]*=np.linspace(0,1,480); l[-2000:]*=np.linspace(1,0,2000)
    l*=v(m[int(.1*R):int(5.8*R)])/v(l); i=int(.14*R); a[i:i+len(l)]+=l[:,None]
    def fx(f,t,src,dur,g,fo=.15):
        y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(src),'-t',str(dur),'-i',T+'/sound/sfx/'+f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float); y=y/np.abs(y).max()*10**(g/20); n=int(fo*R); y[-n:]*=np.linspace(1,0,n)[:,None]; i=int(t*R); y=y[:len(a)-i]; a[i:i+len(y)]+=y
    fx('slam.mp3',0,0,1.0,-15,.5); fx('dirt.mp3',1.55,1.6,.7,-17)
    a=np.clip(a,-.83,.83); sf.write(D+'/cold.wav',a,R); [sf.write(o,np.concatenate([a,sf.read(p)[0]]),R) for p,o in ((T+'/sound/mix.wav',D+'/film.wav'),(T+'/../tunnel-short/sound/mix.wav',D+'/short.wav'))]; print('peak',np.abs(a).max())
else:
    from page import film; from PIL import Image
    with film(1) as g:
        j=lambda f:base64.b64decode(g.evaluate(JS,f).split(',')[1])
        if sys.argv[1]=='look':
            im=Image.new('RGB',(1920,720)); [im.paste(Image.open(io.BytesIO(j(f))).resize((640,360)),(k%3*640,k//3*360)) for k,f in enumerate((0,6,14,30,45,59))]; im.save(T+'/out/cold.jpg')
        else:
            p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-r','24','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','-r','24',D+'/cold.mp4'],stdin=subprocess.PIPE); [p.stdin.write(j(f)) for f in range(N)]; p.stdin.close(); p.wait()
