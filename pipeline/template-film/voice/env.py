# mouth envelope for Dusty: RMS at 48 values/s, normalised so loud speech ≈ 1.0–1.2
import json,wave,numpy as np
L=json.load(open('voice/lines.json')); E={}; raw={}
for l in L:
    w=wave.open(f"voice/out/{l['id']}.wav"); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
    h=500; raw[l['id']]=np.array([np.sqrt(np.mean(a[i:i+h]**2)) for i in range(0,len(a)-h,h)])
ref=np.percentile(np.concatenate(list(raw.values())),92)
for k,v in raw.items():
    v=np.convolve(v,[.25,.5,.25],'same')/ref; E[k]=[round(float(min(1.2,x if x>.06 else 0)),3) for x in v]
json.dump(E,open('voice/env.json','w'))
