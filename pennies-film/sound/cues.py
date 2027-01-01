# The sound of the film. Every time comes from the words, never from typed seconds.
#   MUSIC = [(start, end, 'file in sound/music', second inside the track, gain dB), ...]   gain 0 = normal bed level (17 dB under the voice)
#   SFX   = [(time, 'file in sound/sfx', gain dB, {'src': 0.0, 'dur': 0.8}), ...]           the last part is optional
import glob,importlib.util,os
from cuelib import ln,after,wt,DUR,S,E,at
SFX=[]
for p in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/cues/ch*.py')):   # one list per chapter
    q=importlib.util.spec_from_file_location('c'+os.path.basename(p)[:-3],p); m=importlib.util.module_from_spec(q); q.loader.exec_module(m); SFX+=m.SFX
MUSIC=[
  (S(1), at('forty',3,-.3), 'light-jazz.mp3', 0, 0),              # the plan. Stops dead before the number
  (S(4), at('weigh',5,-.3), 'sneaky.mp3', 0, 0),                  # the floor and the truck. Stops before the scale
  (S(7), E(8,.6), 'sneaky.mp3', 11, 0),                           # four years of counting, then the law
  (S(9), at('one',10,-.3,2), 'light-jazz.mp3', 15, 0),            # one seller says yes. Stops before "one penny short"
  (E(11,1.5), DUR, 'sneaky.mp3', 27.5, 3),                        # the last note of the tune, half a second after the plop
]
