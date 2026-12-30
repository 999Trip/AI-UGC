# The sound of the film. Every time comes from the words, never from typed seconds.
#   MUSIC = [(start, end, 'file in sound/music', second inside the track, gain dB), ...]   gain 0 = normal bed level (17 dB under the voice)
#   SFX   = [(time, 'file in sound/sfx', gain dB, {'src': 0.0, 'dur': 0.8}), ...]           the last part is optional
import glob,importlib.util,os
from cuelib import ln,after,wt,DUR,S,E,at
SFX=[]
for p in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/cues/ch*.py')):   # one list per chapter
    q=importlib.util.spec_from_file_location('c'+os.path.basename(p)[:-3],p); m=importlib.util.module_from_spec(q); q.loader.exec_module(m); SFX+=m.SFX
SFX=[(t,f,g if f.startswith(('birds','street','clock','mower')) else g+2,*o) for t,f,g,*o in SFX]   # effects a little up, the room tones stay
P,I_,J,EL,W='marty-gots-a-plan.mp3','investigations.mp3','no-good-layabout.mp3','local-forecast---elevator.mp3','walking-along.mp3'
MUSIC=[
  (S(1), at('nobody',3,-.2), J, 0, 0),                 # traffic. Stops before nobody at all
  (S(4), at('ten',11,-.4), P, 0, 0),                    # the plan. Stops before the number
  (S(13), at('ninety',17,-.35), I_, 0, 0),              # the dirt. Stops before the pile
  (S(18), at('seven',18,-.3), J, 20, 0),                # the truck
  (S(20), at('lost',23,-.25), P, 40, 0),                # the Mole Man. Stops with the lights
  (S(25), E(26,1.2), I_, 20, 0),                        # the court, he enjoys digging
  (S(27), at('sixty',27,-.3), J, 40, 0),                # the distance
  # 28 to 32 without music: the ceiling, and the law about trenches
  (S(33), at('folder',35,-.5), J, 62, 0),               # the engineer. Stops with the folder
  (S(37), at('somebodys',39,-.1), P, 70, 0),            # the flags
  (S(41), at('they',42,-.1), I_, 40, 0),                # the doors. Stops when they take the cookies
  (S(43), E(44,1.2), J, 90, 0),
  (S(45), at('sank',48,-.2), I_, 55, 0),                # the insect man. Stops when the truck falls in
  (S(49), at('eight',51,-.35), P, 95, 0),
  (S(53), at('look',54,-.05), J, 110, 0),               # one degree off. Stops at the dentist
  (S(57), E(57,1.2), EL, 20, 0),                        # a very long bath
  (S(59), at('forty',61,-.3), W, 0, 0),                 # what it costs. Stops before the price
  (S(63), at('nineteen',64,-.4), P, 20, 0),             # the team. Stops before the years
  (E(65,.9), E(67,.5), W, 40, 1),                       # nineteen years, and the answer
  (S(70), at('nowhere',71,-.3), I_, 0, 0),              # the walk back
  (at('because',72,-.1), at('it',73,-.4,2), W, 80, 0),  # the sidewalk. Stops before the last words
]
