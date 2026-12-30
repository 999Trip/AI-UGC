# puck.py            script.txt -> voice/part1.wav with THE CHANNEL'S VOICE: Kokoro am_puck at speed 0.9 (Apache 2.0). Keep these settings in every film
# puck.py --lines 3,8   only those lines, to voice/test.wav
# needs: python 3.12 with kokoro 0.9.4 and torch 2.8.0
import os,re,sys,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
VOICE,SPEED,GAP='am_puck',.9,.6
SAY={'Lyttle':'lˈɪtᵊl','Dyar':'dˈIəɹ'}   # names the model could guess wrong
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rec(L):
    import torch; torch.set_num_threads(2)
    from kokoro import KPipeline
    p=KPipeline(lang_code='a',repo_id='hexgrad/Kokoro-82M'); o=[]
    for l in L:
        for k,v in SAY.items(): l=l.replace(k,f'[{k}](/{v}/)')
        o.append(np.concatenate([np.asarray(r.audio) for r in p(l,voice=VOICE,speed=SPEED,split_pattern=None)]))
    return o
if __name__=='__main__':
    L=[re.sub(r'\s*\|\s*[\d.]+$','',z.strip()) for z in open(D+'/script.txt',encoding='utf-8') if z.strip() and z[0]!='#']; name='part1'
    if len(sys.argv)>2: L=[L[int(i)-1] for i in sys.argv[2].split(',')]; name='test'
    h=len(L)//2 or 1
    with ProcessPoolExecutor(2) as e: A=sum(e.map(rec,[L[:h],L[h:]]) if len(L)>1 else [rec(L)],[])
    sf.write(f'{D}/voice/{name}.wav',np.concatenate([x for a in A for x in (a,np.zeros(int(24000*GAP),np.float32))]),24000); print(len(L),'lines %.1f s'%(sum(map(len,A))/24000),'of speech')
