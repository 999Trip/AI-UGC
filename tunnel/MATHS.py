# every sum in script.txt
ft=2*5280; a=3*6; yd=ft*a/27
print('distance ft',ft,'| script 10,560'); print('dirt in the ground, cubic yards',yd,'| feet a day at 1 yard',27/a,'| script 1.5')
print('years',round(yd/365.25,2),'| script: a little over nineteen')
L=yd*1.25; print('loose yards (+25%)',L,'| trucks of 12 yards',round(L/12),'| script: more than 700')
Y=50*50; print('yard 50 x 50 ft: depth after a year',round(365*1.25*27/Y,2),'ft | script: almost five; at the end',round(L*27/Y,1),'| script 95')
import math; print('one degree off',round(ft*math.tan(math.radians(1)),1),'ft | script: more than 180'); print('Dyar 1300 ft =',round(1300/5280,3),'mile; you need',round(ft/1300,1),'of him')
print('Lyttle 60 ft passed after',60/1.5,'days'); print('walk 2 miles at 3 mph',2/3*60,'min | script 40'); print('Las Vegas $ per inch',round(47e6/(1.7*5280*12)),'so two inches =',round(2*47e6/(1.7*5280*12)))
import re; s=[l for l in open(__file__.replace('MATHS.py','script.txt')) if l[0]!='#']; w=[len(re.sub(r'\|.*','',l).split()) for l in s]; t=' '.join(re.sub(r'\s*\|.*','',l).strip() for l in s); g=sum(float(l.split('|')[1]) if '|' in l else .38 for l in s)
print('lines',len(s),'words',sum(w),'average',round(sum(w)/len(w),1),'longest',max(w),[i+1 for i,x in enumerate(w) if x>24],'characters',len(t),'silence',round(g),'s | length at 5-min film speed: see below')
