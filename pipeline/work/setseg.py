# setseg.py words.json lN "t0-t1,t0-t1,..."  one span per punctuation-split segment of the line text
import sys,json,re
p,lid,spans=sys.argv[1:4]; W=json.load(open(p)); L={l['id']:l['text'] for l in json.load(open(p.replace('words.json','lines.json')))}
segs=[s for s in re.split(r'(?<=[.,?!;:])\s+',L[lid].strip()) if s]
sp=[tuple(map(float,x.split('-'))) for x in spans.split(',')]; assert len(sp)==len(segs),(len(sp),segs)
words=W[lid]['words']; k=0
for (t0,t1),s in zip(sp,segs):
  ws=s.split(); n=len(ws); ln=[len(re.sub(r'[^A-Za-z0-9]','',x))+1.5 for x in ws]; tot=sum(ln); t=t0
  for i in range(n):
    d=(t1-t0)*ln[i]/tot; words[k]['t0']=round(t,3); words[k]['t1']=round(t+d,3); t+=d; k+=1
assert k==len(words),(k,len(words))
json.dump(W,open(p,'w'),indent=1); print('ok',lid)
