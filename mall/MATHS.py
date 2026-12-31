# every sum in script.txt
import re
print('food',12*3*30,'| script 1,080'); print('left after food and gym',1776-1080-40,'| script: more than 600'); print('love song: days 10 to 60 or so at 11 h / 3 h tape =',round(11/3,2),'a day; 60 days =',round(60*11/3),'| script: more than 200, in the second month')
s=[l for l in open(__file__.replace('MATHS.py','script.txt')) if l.strip() and l[0]!='#']; w=[len(re.sub(r'\|.*','',l).split()) for l in s]; g=sum(float(l.split('|')[1]) if '|' in l else .38 for l in s)
print('lines',len(s),'words',sum(w),'average',round(sum(w)/len(w),1),'longest',max(w),[(i+1,x) for i,x in enumerate(w) if x>24],'silence',round(g),'s, length about',round(sum(w)/163*60),'s')
