# Fetches the film's sounds and music again (they are not in the repository). CC0 recordings from FSD50K, music by Kevin MacLeod (CC BY 4.0: credit needed).
# python sound/get_sounds.py FOLDER_WITH_dev.json_AND_eval.json   (metadata/*_clips_info_FSD50K.json of the FSD50K dataset). Refuses any clip that is not CC0.
import json,os,subprocess,sys,urllib.parse
from concurrent.futures import ThreadPoolExecutor
D=os.path.dirname(os.path.abspath(__file__)); M={}
for f in('dev','eval'):
    for k,v in json.load(open(f'{sys.argv[1]}/{f}.json')).items(): M[k]=(f,v)
SFX=dict(shovel=386145,dirt=353799,gravel=398778,hammer=420054,hammer1=386226,gavel=80448,knock=413270,bang=412857,doorclose=350963,dooropen=402464,creak=159645,stairs=265754,scissors=412865,dial=414472,ring=389604,typing=387930,crumple=398898,rustle=426815,newspaper=332112,pencil=426376,scribble=387927,spray=164685,can=390334,mower=431478,carstart=404431,truckidle=433866,truckstart=405062,airbrake=393663,buspass=138247,cardoor=404300,gasp=324895,ooh=333398,birds=414710,street=387991,watermove=431627,splash=425824,drip=433887,coin=423337,coin2=423336,piggy=400116,coins=334969,printer=235249,ding=149270,mosquito=188708,dog=390804,sidewalk=272380,duck=11567,plane=251963,shutter=403069,flag=244976,pop=434143,thud=389665,slam=406197,drill=193059,swish=391952,mug=345599,clock=237210,clap=432329,bubbles=388549,
  shower=132240,kettle=265017,kettleoff=94210,spark=232841,hum=434344,lightswitch=249931,cheer=400590,fridgedoor=212956,vacuum=117669,oven=372542,register=209578,bite=405629,dryer=256529,fan=219247,crickets=424871,sniff=218307,panting=345464,sizzle=201936,groan=166124,bikebell=323124,bike=378353,wheel=378365)
MUSIC=['Marty Gots a Plan','Investigations','No Good Layabout','Local Forecast - Elevator','Walking Along']
def run(u,o,cut=[]):
    if os.path.exists(o): return
    t=o+'.tmp'; subprocess.run(['curl','-sfL','--retry','3','-o',t,u],check=True); subprocess.run(['ffmpeg','-v','error','-y','-i',t,*cut,'-b:a','192k',o],check=True); os.remove(t)
def sfx(kv):
    n,i=kv; f,v=M[str(i)]; assert 'publicdomain/zero' in v['license'],n
    run(f'https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/clips/{f}/{i}.wav',f'{D}/sfx/{n}.mp3'); return f"{n}.mp3  CC0  \"{v['title']}\" by {v['uploader']}  https://freesound.org/s/{i}/"
def mus(t): run('https://incompetech.com/music/royalty-free/mp3-royaltyfree/'+urllib.parse.quote(t)+'.mp3',f"{D}/music/{t.lower().replace(' ','-')}.mp3"); return f'"{t}" Kevin MacLeod (incompetech.com), CC BY 4.0'
with ThreadPoolExecutor(4) as p: a=list(p.map(sfx,SFX.items())); b=list(p.map(mus,MUSIC))
open(D+'/SOURCES.txt','w').write('SOUNDS: real recordings, all CC0 (free for commercial use, no credit needed), from Freesound through the FSD50K dataset\n'+'\n'.join(sorted(a))+'\n\nMUSIC: free for commercial use WITH this credit in the video description\n'+'\n'.join(b)+'\nLicensed under Creative Commons: By Attribution 4.0 License, http://creativecommons.org/licenses/by/4.0/\n\nVOICE: Kokoro, voice am_puck, speed 0.9 (Apache 2.0)\n')
print(len(a),len(b))
