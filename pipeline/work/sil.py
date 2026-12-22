import sys,wave,numpy as np
w=wave.open(sys.argv[1]); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; sr=w.getframerate()
win=240; n=len(a)//win; r=np.sqrt((a[:n*win].reshape(n,win)**2).mean(1)); q=r<0.012
out=[];i=0
while i<n:
  if q[i]:
    j=i
    while j<n and q[j]: j+=1
    if j-i>=4: out.append((round(i*win/sr,2),round(j*win/sr,2)))
    i=j
  else: i+=1
print('dur',round(len(a)/sr,2),out)
