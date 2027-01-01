# The sound of the film. Every time comes from the words, never from typed seconds.
#   MUSIC = [(start, end, 'file in sound/music', second inside the track, gain dB), ...]   gain 0 = normal bed level (17 dB under the voice)
#   SFX   = [(time, 'file in sound/sfx', gain dB, {'src': 0.0, 'dur': 0.8}), ...]           the last part is optional
import glob,importlib.util,os
from cuelib import ln,after,wt,DUR,S,E,at
SFX=[]
for p in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/cues/ch*.py')):   # one list per chapter
    q=importlib.util.spec_from_file_location('c'+os.path.basename(p)[:-3],p); m=importlib.util.module_from_spec(q); q.loader.exec_module(m); SFX+=m.SFX
SFX=[(t,f,g if f.startswith('tone') else g+2.5,*o) for t,f,g,*o in SFX]   # all the effects a little up, the room tones stay
MUSIC=[
  (S(1), at('forty',3,-.3), 'light-jazz.mp3', 0, 0),              # the plan. Stops dead before the number
  (S(4), S(8,-.2), 'caper.mp3', 0, 0),   # the easy part, the tea, the bank. Stops before they stopped making them
  (S(9), at('about',10,-.35), 'sneaky.mp3', 0, 0),                # two rolls a day. Stops before the thousand years
  (S(11), at('all',14,-.35), 'light-jazz.mp3', 14, 0),            # jars, the sign, the bedroom. Stops before the floor
  (S(16), at('fee',18,-.3), 'caper.mp3', 12, 0),                  # rolls and the machine. Stops before the fee
  (S(20), S(22,-.1), 'sneaky.mp3', 9, 0),                         # the worse idea. Stops before the law
  (S(23), E(23,1.6), 'waltz.mp3', 0, 0),                          # home sweet cell
  (S(24), at('jammed',26,-.1), 'caper.mp3', 0, 0),                # the man who did it. Stops with the machine
  (S(27), at('six',27,-.3), 'light-jazz.mp3', 5, 0),              # very encouraged
  (S(28), at('weigh',28,-.3), 'sneaky.mp3', 0, 0),                # the truck. Stops before the scale
  (S(29), S(31,-.1), 'sneaky.mp3', 6, 0),                         # the man at the bank, up to the smile
  (S(32), E(32,.6), 'sneaky.mp3', 11, 0),                         # four years of counting
  (S(33), at('sees',33,-.2), 'light-jazz.mp3', 15, 0),            # the first seller stops laughing
  (S(34), at('nobody',36,-.3), 'caper.mp3', 18, 0),               # the door and the law. Stops before nobody owes you
  (S(37), at('theyve',37,-.2), 'light-jazz.mp3', 20, 0),          # every street. Stops with the lights
  (S(38), at('then',40,-.2), 'waltz.mp3', 4, 1),                  # the landlady. Stops while she thinks
  (E(40,.35), S(42,-.1), 'light-jazz.mp3', 0, 1),                 # yes
  (S(43), at('one',43,-.3), 'sneaky.mp3', 0, 0),                  # stops before one penny short
  (E(44,1.5), DUR, 'sneaky.mp3', 27.5, 3),                        # the last note of the tune, half a second after the plop
]
