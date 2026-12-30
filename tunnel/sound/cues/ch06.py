from cuelib import ln,after,wt,DUR,S,E,at
# lines 67 to 73: the answer, the empty office, the sidewalk. The end is almost silent
SFX=[
  (S(68,.1),'clock.mp3',-9,{'dur':6.6,'fo':.8,'snap':0}),
  (at('tie',68,-.1),'rustle.mp3',-10,{'dur':.6}),
  (E(69,.8),'crumple.mp3',-11,{'dur':.8}),
  (S(70,.2),'dirt.mp3',-11,{'dur':4.4,'fo':.4}),
  (E(70,.2),'duck.mp3',-8),
  (S(71,.1),'birds.mp3',-15,{'dur':6.5,'fo':1}),
  (at('sidewalk',72,-.2),'sidewalk.mp3',-7,{'dur':3.4,'fo':.5}),
  (E(72,.8),'dog.mp3',-9,{'src':2,'dur':1.2}),
  (S(73,.1),'birds.mp3',-15,{'dur':7.2,'fo':1.5}),
  (E(73,1.6),'birds.mp3',-13,{'src':2.5,'dur':3,'fo':1}),
]
