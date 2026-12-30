# The sound of the film. Every time comes from the words, never from typed seconds.
#   MUSIC = [(start, end, 'file in sound/music', second inside the track, gain dB), ...]   gain 0 = normal bed level (17 dB under the voice)
#   SFX   = [(time, 'file in sound/sfx', gain dB, {'src': 0.0, 'dur': 0.8}), ...]           the last part is optional
import glob,importlib.util,os
from cuelib import ln,after,wt,DUR,S,E,at
SFX=[]
for p in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/cues/ch*.py')):   # one list per chapter
    q=importlib.util.spec_from_file_location('c'+os.path.basename(p)[:-3],p); m=importlib.util.module_from_spec(q); q.loader.exec_module(m); SFX+=m.SFX
SFX=[(t,f,g if f.startswith(('birds','clock','crickets','hum','fan','vacuum')) else g+2,*o) for t,f,g,*o in SFX]   # effects a little up, the room tones stay
P,I_,J,EL,W='marty-gots-a-plan.mp3','investigations.mp3','no-good-layabout.mp3','local-forecast---elevator.mp3','walking-along.mp3'
MUSIC=[
  (0, at('hundred',4,-.35), J, 0, 0),                  # the toast, the bill. Stops before the number
  (S(5), E(9,.9), P, 0, 0),                             # the plan
  (S(10), at('kill',11,-.3), I_, 0, 0),
  (S(12), at('twenty',13,-.35), J, 20, 0),
  (S(14), at('warm',16,-.3), P, 40, 0),                 # stops before the cold toast
  (S(17), at('lie',20,-.15), J, 40, 1),                 # the race
  (S(21), E(23,.6), EL, 10, 0),                         # the slow way
  (S(24), at('hungrier',24,-.2), W, 0, 0),
  (S(25), E(26,.2), P, 70, 0),                          # the first day. Silence, then eleven cents
  (S(28,.2), at('four',29,-.4), I_, 20, 0),
  (S(30), at('eleven',31,-.35), J, 62, 0),
  (S(32), at('very',33,-.1), I_, 40, 0),
  (S(34), at('notice',34,-.1), P, 95, 0),
  (S(35), at('shower',36,-.2), EL, 20, 0),
  (S(37), at('toast',37,-.15), W, 40, 0),
  (S(39), at('eighty',40,-.3), J, 90, 0),               # England
  (S(41), at('thirty',42,-.35), EL, 45, 0),
  (S(43), at('dark',44,-.25), P, 20, 1),                # the whole house goes dark
  (S(46), at('forty',46,-.35), I_, 55, 0),
  (S(47), E(48,1), J, 110, 0),                          # one wonderful day
  (S(49), at('hot',50,-.15), I_, 70, 0),
  (S(51), at('shower',52,-.15), P, 95, 0),
  (S(53), at('empty',54,-.2), J, 20, 0),
  (S(55), E(60,1.4), W, 60, 1),                         # the ten lamps
  (S(61), at('quiet',62,-.2), P, 0, 0),
  (S(63), at('pull',63,-.1), EL, 60, 0),
  (S(65), E(65,1.2), W, 20, 0),
  (S(66), at('turn',67,-.3), J, 62, 0),
  (S(68), at('doesnt',68,-.3), P, 40, 0),
  (S(70), at('eighteen',70,-.4), I_, 0, 0),             # the last bill
  (S(72), at('summer',72,-.15), J, 0, 0),
  (S(74), at('butter',75,-.15), EL, 10, 0),             # the toast. Stops at the butter
]
