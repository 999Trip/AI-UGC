from cuelib import ln,after,wt,DUR,S,E,at
Z=E(11)                       # the last word. The penny tips 0.75 s later and lands 1.49 s later (see line 11 in ch02.js)
no=at('and',8,-.1); one=at('one',9,-.15)
SFX=[
  (S(6),'tone-bank.mp3',-20,{'dur':S(7)-S(6),'snap':0}),
  (at('one',7,.1),'coin-desk3.mp3',-7),
  (at('second',7,.1),'coin-desk2.mp3',-7),
  (at('eight',7),'paper-flutter.mp3',-16,{'dur':E(7)-at('eight',7),'fo':.3}),
  (E(7,.85),'coin-desk2.mp3',-4),
  (S(8,.5),'page-turn.mp3',-13),
  (no,'tone-street.mp3',-22,{'dur':one-no,'snap':0}),
  (no,'wheelbarrow.mp3',-17,{'dur':E(8)-no-.1,'fo':.3}),
  (at('nobody',8,.15),'sign1.mp3',-10),
  (at('house',8),'sign2.mp3',-10),
  (at('take',8,.1),'sign3.mp3',-10),
  (at('so',9),'wheelbarrow.mp3',-17,{'dur':one-at('so',9),'fo':.2}),
  (one,'door-open.mp3',-9),
  (at('yes',9,.2),'stamp.mp3',-6),
  (S(10),'tone-bank.mp3',-20,{'dur':S(11)-S(10),'snap':0}),
  (at('one',10,.3),'snore.mp3',-14),
  (at('penny',10,-.25),'marker.mp3',-14,{'src':.6,'dur':.4}),
  (Z+.75,'coin-roll.mp3',-7,{'dur':.6}),
  (Z+1.49,'tea-plop.mp3',0),
]
