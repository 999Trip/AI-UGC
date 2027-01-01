# cuecheck.py   finds sound cues that would play nothing, or almost nothing: cut before the sound starts, or past the end of the recording
import sys,os,subprocess,numpy as np
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0]=[D+'/tools',D+'/sound']
import cues
from concurrent.futures import ThreadPoolExecutor as T
F=sorted({c[1] for c in cues.SFX}); L=lambda f:np.abs(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{D}/sound/sfx/{f}','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32))
with T(2) as p: A=dict(zip(F,p.map(L,F)))
bad=0
for t,f,g,*o in cues.SFX:
    o=o[0] if o else {}; a=A[f]; y=a[int(o.get('src',0)*16000):]; y=y[:int(o['dur']*16000)] if 'dur' in o else y
    pk=y.max() if len(y) else 0; on=int(np.argmax(y>pk*.12)) if pk else 0; left=(len(y)-on)/16000; q=pk/(a.max() or 1)
    if left<.25 or q<.15: bad+=1; print(f'{t:7.2f} {f} src {o.get("src",0)} dur {o.get("dur")}: plays {left:.2f} s, {q:.2f} of the file\'s loudest')
print(len(cues.SFX),'cues, weak:',bad)
for a,b,*r in cues.MUSIC:
    if b-a<2: print('SHORT MUSIC',round(a,1),round(b,1))
