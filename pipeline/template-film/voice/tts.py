# Kokoro v1.0 ONNX, phonemes from the misaki US dictionary (no espeak needed)
import json,sys,os,numpy as np,onnxruntime as ort,wave
sys.path.insert(0,os.path.dirname(__file__)); from g2p import g2p
K='/home/claude/ext/kokoro/'
vocab=json.load(open('/home/claude/ext/kokoro-onnx/src/kokoro_onnx/config.json'))['vocab']
voices=np.load(K+'voices-v1.0.bin')
sess=ort.InferenceSession(K+'kokoro-v1.0.onnx',providers=['CPUExecutionProvider'])
names=[i.name for i in sess.get_inputs()]; types={i.name:i.type for i in sess.get_inputs()}
lines=json.load(open(sys.argv[1])); out=sys.argv[2]; voice=sys.argv[3] if len(sys.argv)>3 else 'am_michael'
speed=float(sys.argv[4]) if len(sys.argv)>4 else 0.92
os.makedirs(out,exist_ok=True); dur={}
for L in lines:
    ph,miss=g2p(L['text']); assert not miss,miss
    toks=[vocab[c] for c in ph if c in vocab]
    st=voices[voice][len(toks)]
    tk='input_ids' if 'input_ids' in names else 'tokens'
    inp={tk:np.array([[0,*toks,0]],dtype=np.int64),'style':st.astype(np.float32),
         'speed':np.array([speed],dtype=np.int32 if 'int' in types['speed'] else np.float32)}
    a=sess.run(None,inp)[0].reshape(-1)
    nz=np.where(np.abs(a)>np.abs(a).max()*.02)[0]; a=a[max(0,nz[0]-720):nz[-1]+1920]
    pcm=(np.clip(a,-1,1)*32767).astype(np.int16)
    with wave.open(f"{out}/{L['id']}.wav",'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes(pcm.tobytes())
    dur[L['id']]=round(len(a)/24000,3); print(L['id'],dur[L['id']],ph)
json.dump(dur,open(f'{out}/dur.json','w'),indent=1)
