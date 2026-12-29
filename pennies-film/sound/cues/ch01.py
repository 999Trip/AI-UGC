from cuelib import ln,after,wt,DUR,S,E,at
SFX=[
  (at('jar',1,.36),'coin-in-jar.mp3',-5),
  (at('decide',1),'marker.mp3',-13,{'dur':.55}),
  (at('house',1,-.35),'marker.mp3',-12,{'src':.6,'dur':.75}),
  (S(2,.25),'stool-creak.mp3',-12),
  (at('because',2,.3),'coin-desk3.mp3',-8),
  (at('spare',2,.05),'coin-desk2.mp3',-8),
  (S(3),'tone-street.mp3',-22,{'dur':at('so',3)-S(3)+3.8,'snap':0,'fo':.4}),
  (at('so',3,.1),'coin-pour.mp3',-9,{'dur':at('pennies',3)-at('so',3),'fo':.3}),
  (S(4,.1),'broom-coins.mp3',-15,{'fo':.4}),
  (at('because',4,.1),'ceiling-creak.mp3',-11,{'fo':.4}),
  (E(4,.36),'tea-plop.mp3',-2),
  (S(5),'tone-street.mp3',-22,{'dur':at('weigh',5)-S(5)-.1,'snap':0}),
  (at('forty',5,-.3),'coin-pour.mp3',-13,{'src':1.2,'dur':1.5,'fo':.3}),
  (at('tons',5,.3),'spring-twang.mp3',-9),
  (at('that',5,-.1),'lorries.mp3',-13,{'dur':S(6)-at('that',5)+.1,'fo':.4}),
]
