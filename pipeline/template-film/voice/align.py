# word timings without ASR: split each line at its real pauses (clauses), then spread words by phoneme length
import json,wave,numpy as np,re,sys
sys.path.insert(0,'voice'); from g2p import g2p,look
L=json.load(open('voice/lines.json')); res={}
for l in L:
    w=wave.open(f"voice/out/{l['id']}.wav"); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; sr=24000
    hop=240; env=np.array([np.sqrt(np.mean(a[i:i+hop]**2)) for i in range(0,len(a)-hop,hop)])
    thr=env.max()*0.04; quiet=env<thr
    # pauses >= 120ms
    pauses=[];i=0
    while i<len(quiet):
        if quiet[i]:
            j=i
            while j<len(quiet) and quiet[j]: j+=1
            if (j-i)*hop/sr>=0.12 and i>0 and j<len(quiet): pauses.append(((i*hop)/sr,(j*hop)/sr))
            i=j
        else: i+=1
    clauses=[c.strip() for c in re.split(r'(?<=[.,?:!])\s+',l['text']) if c.strip()]
    if len(clauses)-1>len(pauses): clauses=[c.strip() for c in re.split(r'(?<=[.?:!])\s+',l['text']) if c.strip()]
    nb=len(clauses)-1
    pk=sorted(sorted(pauses,key=lambda p:p[0]-p[1])[:nb])
    if len(pk)<nb: clauses=[l['text']]; nb=0; pk=[]
    if len(pk)<nb: print('WARN',l['id'],len(pk),nb)
    bounds=[0.0]+[x for p in pk for x in p]+[len(a)/sr]
    words=[]
    for ci,c in enumerate(clauses):
        t0,t1=bounds[2*ci],bounds[2*ci+1] if 2*ci+1<len(bounds) else len(a)/sr
        ws=re.findall(r"[A-Za-z']+",c); ps=c.split(); assert len(ws)==len(ps),(ws,ps)
        wt=[len(look(x) or x)+1.5 for x in ws]; tot=sum(wt); t=t0
        for x,p,ww in zip(ws,ps,wt):
            d=(t1-t0)*ww/tot; words.append({'w':x,'p':p,'t0':round(t,3),'t1':round(t+d,3)}); t+=d
    res[l['id']]={'dur':round(len(a)/sr,3),'words':words,'pauses':[[round(p[0],2),round(p[1],2)] for p in pk]}
    print(l['id'],res[l['id']]['pauses'])
json.dump(res,open('voice/words.json','w'),indent=1)
