# every sum in script.txt
import re
kwh=.075*8; p=.1864; home=29.1
print('bill',round(home*30.4*p),'| script 165'); print('one day of pedaling',kwh,'kWh =',round(kwh*p*100,1),'cents | script 0.6, eleven cents'); print('a month',round(30*kwh*p,2),'| script: about three dollars; months to pay 18.50:',round(18.5/(30*kwh*p),1))
print('one slice 0.021 kWh at 75 W',round(21/75*60,1),'min | script 17')
kc=kwh*3.6e6/.25/4184; print('food at 25% efficiency',round(kc),'kcal =',round(kc/105,1),'bananas | script 2,000 and twenty; cost at 0.645 a pound, 0.4 lb each',round(20*.4*.645,2))
sh=20*3.785*4186*27.8/3.6e6; print('10 min shower, 2 gallons a minute, 50 F warmer',round(sh,2),'kWh =',round(sh/kwh,1),'days | script: more than two, about four'); print('people for the house',round(home/kwh,1),'| script 48; bananas',48*20,'; people for 48 showers',round(48*sh/kwh))
print('fridge 1.1 kWh =',round(1.1/kwh,1),'of you'); print('what is left: 4 lamps 9 W 5 h + laptop 50 W 6 h + phone 0.015 + a slice of toast',round(.18+.3+.015+.021,2),'of',kwh); print('74 cm =',round(74/2.54,1),'inches')
print('years of pedaling for one bill',round(165/(kwh*p)/365,1),'| script: about four')
s=[l for l in open(__file__.replace('MATHS.py','script.txt')) if l.strip() and l[0]!='#']; w=[len(re.sub(r'\|.*','',l).split()) for l in s]; g=sum(float(l.split('|')[1]) if '|' in l else .38 for l in s)
print('lines',len(s),'words',sum(w),'average',round(sum(w)/len(w),1),'longest',max(w),[i+1 for i,x in enumerate(w) if x>24],'silence',round(g),'s, length about',round((sum(w)/163+0)*60),'s')
