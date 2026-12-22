import sys,re
p,at,score=sys.argv[1:4]; s=open(p).read()
s=re.sub(r'^AT = .*$', 'AT = '+at, s, count=1, flags=re.M)
i=re.search(r'^pad\(\[', s, re.M).start(); j=re.search(r'^# ─+ duck', s, re.M).start()
s=s[:i]+open(score).read()+'\n'+s[j:]
open(p,'w').write(s); print('ok')
