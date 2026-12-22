# assemble.py NAME SCENE.js "{AT}" DUR 'TITLE' "KS" "MERGE"
import sys,re
name,scene,at,dur,title,ks,merge=sys.argv[1:8]
T=open('/home/claude/work/template.js').read().split('\n')
head=T[:133]; i_end=next(i for i,l in enumerate(T) if l.startswith('tl.end();')); tail=T[i_end:]
h='\n'.join(head)
h=re.sub(r'^// .*$', '// '+title, h, count=1, flags=re.M)
h=re.sub(r'^export const AT = .*$', 'export const AT = '+at+';', h, flags=re.M)
h=re.sub(r'^const DUR = .*$', 'const DUR = '+dur+';', h, flags=re.M)
h=re.sub(r'^const KS = .*$', 'const KS = '+ks+';', h, flags=re.M)
t='\n'.join(tail)
t=re.sub(r'\[38\.1, 2000, 1395', '['+dur+', 2000, 1395', t)
t=re.sub(r'const MERGE = .*;$', 'const MERGE = '+merge+';', t, flags=re.M)
open(f'/home/claude/ext/lemo-opuscar/films/{name}/film.js','w').write(h+'\n'+open(scene).read()+'\n'+t)
print('ok')
