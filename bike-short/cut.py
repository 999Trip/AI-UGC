# cut.py   picks lines out of the long film: writes world/timing.js (times in the Short), captions.js, voice/voice.wav. Run it first, then tools/mix.py, then short.py
import sys,os,re,json,numpy as np,soundfile as sf
D=os.path.dirname(os.path.abspath(__file__)); T=D+'/../bike'
s=open(T+'/world/timing.js').read(); LN=json.loads(re.search(r'LN=(\[\[.*?\]\]),WD',s).group(1)); WD=json.loads(re.search(r'WD=(\[\[.*?\]\]);',s).group(1))
PICK=[(1,.8),(2,.7),(7,.8),(25,.6),(26,1.0),(27,1.85),(29,.9),(46,.9),(47,.8),(50,.9),(51,.9),(52,1.1),(53,1.5)]   # line of the film, seconds kept after it
SKIP={46:4}   # words left out at the start of a line
WEAK=set("A AN THE OF TO AND YOUR YOU IN IT ONE THAT'S SO WITH ALL BY ON JUST ALMOST OVER LITTLE CUBIC SAY".split()); F=24; v,R=sf.read(T+'/voice/voice.wav'); seg=[]; t=0; o=[]; nl=[]; nw=[]; cap=[]
text=[re.sub(r'\s*\|.*','',l).strip() for l in open(T+'/script.txt') if l.strip() and l[0]!='#']
NUM=[('forty eight','48'),('eight hours','8 hours'),('eleven cents','11 cents'),('four years','4 years'),('two hundred','200')]
for n,tail in PICK:
    a,b=LN[n-1]; sk=SKIP.get(n,0); a=[x for w,x in WD if a-.05<=x<=b][sk]; f0=0 if n==1 else int(np.ceil((a-.09)*F)); f1=int(round((b+tail)*F)); d=t-f0/F; seg.append([round(t*F),f0,f1-f0]); y=v[int(f0/F*R):int(f1/F*R)].copy(); k=int(.01*R); y[:k]*=np.linspace(0,1,k); y[-k:]*=np.linspace(1,0,k); o.append(y)
    nl.append([round(a+d,3),round(b+d,3)]); W=[[w,round(x+d,3)] for w,x in WD if a-.05<=x<=b]; nw+=W
    raw=[q for q in re.split(r'[\s\-]+',text[n-1]) if re.search(r'\w',q)][sk:]; assert len(raw)==len(W),(n,len(raw),len(W)); i=0; L=[]
    while i<len(raw):
        low=[re.sub(r"[^a-z']",'',q.lower()) for q in raw]; m=1; show=raw[i]
        for p,q in sorted(NUM,key=lambda x:-len(x[0])):
            k=len(p.split())
            if low[i:i+k]==p.split(): m=k; end=raw[i+k-1][-1]; show=q+(end if end in ',.' else ''); break
        parts=show.split(); L+=[[parts[j],W[i+min(m-1,j if len(parts)==m else (0 if j==0 else m-len(parts)+j))][1]] for j in range(len(parts))]; i+=m
    ph=[[]]
    for q,x in L:
        ph[-1].append([q.upper().strip(',.'),x])
        if q[-1] in ',.': ph.append([])
    for p in ph:   # best way to break each phrase: no lonely words, no break after a small word or between a number and its unit
        if not p: continue
        B=[(0,[])]+[None]*len(p)
        for e in range(1,len(p)+1):
            for a0 in range(max(0,e-5),e):
                w=' '.join(q for q,_ in p[a0:e]); c=B[a0][0]+1+(9 if len(w)>17 else 0)+max(0,len(w)-14)*.5+(3 if len(w)<8 and len(p)>1 else 0)+(4 if e<len(p) and p[e-1][0] in WEAK or e<len(p) and p[e-1][0][0].isdigit() else 0)
                if B[e] is None or c<B[e][0]: B[e]=(c,B[a0][1]+[p[a0:e]])
        cap+=B[-1][1]
    t+=(f1-f0)/F
json_=json.dumps; c='const SEG=%s,CAP=%s,LNS=%s,LEN=%.4f;\n'%(json_(seg),json_(cap),json_(nl),t); open(D+'/captions.js','w').write(c)
open(D+'/world/timing.js','w').write('// the Short\nconst DUR=%.3f,LN=%s,WD=%s;\n'%(t,json_(nl),json_(nw))); sf.write(D+'/voice/voice.wav',np.concatenate(o),R)
print('%.2f s'%t,seg); print(' | '.join(' '.join(q for q,_ in g) for g in cap))
