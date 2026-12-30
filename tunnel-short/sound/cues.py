# the sounds of the long film, moved to where their lines are in the Short, and its own music
import os,re,json,importlib.util,sys
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T=D+'/../tunnel'
SEG=json.loads(re.search(r'SEG=(\[\[.*?\]\])',open(D+'/captions.js').read()).group(1))
import cuelib as short; del sys.modules['cuelib']
q=importlib.util.spec_from_file_location('cuelib',T+'/tools/cuelib.py'); long=importlib.util.module_from_spec(q); sys.modules['cuelib']=long; q.loader.exec_module(long)
q=importlib.util.spec_from_file_location('longcues',T+'/sound/cues.py'); m=importlib.util.module_from_spec(q); q.loader.exec_module(m); sys.modules['cuelib']=short
SFX=[]
for s,f,n in SEG:
    for t,file,g,*o in m.SFX:
        if f/24-.02<=t<(f+n)/24-.05:
            o=dict(o[0]) if o else {}; left=(f+n)/24-t+.25; o['dur']=min(o.get('dur',9),left); o.setdefault('fo',.2); SFX.append((s/24+t-f/24,file,g,o))
at,S,E=short.at,short.S,short.E
MUSIC=[(0,at('ninety',6,-.35),'marty-gots-a-plan.mp3',0,1),(S(7),at('nineteen',9,-.4),'no-good-layabout.mp3',110,1)]
