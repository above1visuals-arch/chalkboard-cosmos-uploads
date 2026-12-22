#!/usr/bin/env python3
"""Chalkboard Cosmos episode helper. Run from anywhere.

  episode.py new    SLUG lines.txt          # film folder from template; one spoken line per row (6 rows)
  episode.py voice  SLUG                    # Kokoro TTS (am_michael 1.04) + align + envelope; prints AT, DUR, word times
  episode.py seg    SLUG lN "t0-t1,t2-t3"   # fix a collapsed alignment: one span per punctuation segment, then re-time
  episode.py sil    SLUG lN                 # list silences in a line (to choose seg spans)
  episode.py build  SLUG scene.js ks.txt "TITLE" t1 t2 ...   # assemble + events + NaN check + stills → /tmp/sheet_SLUG.jpg
  episode.py render SLUG                    # full video render (~3 min)
  episode.py finish SLUG EP "b0,b1,b2,b3,b4,b5,DUR" BELL_T  # score + mix + captions + package → /home/claude/deliver
"""
import json, os, re, subprocess, sys, shutil
W = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(W)
LIB = '/home/claude/ext/lemo-opuscar'; FILMS = LIB + '/films'
def sh(c, **k): print('$', c[:160]); return subprocess.run(c, shell=True, **k)
def at_of(slug):
    d = json.load(open(f'{FILMS}/{slug}/voice/words.json')); t = .05; AT = {}
    for k, v in d.items(): AT[k] = round(t, 2); t += v['dur'] + .3
    return AT, round(t - .3 + .35, 2), d
def show(slug):
    AT, DUR, d = at_of(slug)
    json.dump({'AT': AT, 'DUR': DUR}, open(f'{FILMS}/{slug}/at.json', 'w'))
    print('AT', AT, 'DUR', DUR)
    for k, v in d.items():
        ws = v['words']; print(k, ' '.join(f"{w['p']}@{w['t0']:.2f}" for w in ws))
        if len(ws) > 4 and ws[-1]['t0'] - ws[-4]['t0'] < .45: print(f'  !! {k}: last words bunched — alignment collapsed, use `sil` + `seg`')
cmd, slug = sys.argv[1], sys.argv[2]
F = f'{FILMS}/{slug}'
if cmd == 'new':
    os.makedirs(F + '/out', exist_ok=True)
    for x in os.listdir(P + '/template-film'):
        s = P + '/template-film/' + x
        (shutil.copytree(s, F + '/' + x, dirs_exist_ok=True) if os.path.isdir(s) else shutil.copy(s, F + '/' + x))
    L = [l.strip() for l in open(sys.argv[3]) if l.strip()]
    json.dump([{'id': f'l{i+1}', 'text': t} for i, t in enumerate(L)], open(F + '/voice/lines.json', 'w'), indent=1)
    sys.path.insert(0, F + '/voice'); from g2p import g2p
    miss = sorted({m for l in L for m in g2p(l)[1]})
    print('lines', len(L), '| missing words:', miss or 'none')
    if miss: print("add them to OVR in", F + '/voice/g2p.py', "(Kokoro symbols: O=oʊ A=eɪ I=aɪ W=aʊ; no hyphenated words in lines)")
elif cmd == 'voice':
    os.chdir(F)
    sh('python3 voice/tts.py voice/lines.json voice/out am_michael 1.04 >/dev/null && python3 voice/align.py >/dev/null && python3 voice/env.py >/dev/null', check=True)
    show(slug)
elif cmd == 'sil':
    sh(f'python3 {W}/sil.py {F}/voice/out/{sys.argv[3]}.wav')
elif cmd == 'seg':
    sh(f'python3 {W}/setseg.py {F}/voice/words.json {sys.argv[3]} "{sys.argv[4]}"', check=True)
    os.chdir(F); sh('python3 voice/env.py >/dev/null'); show(slug)
elif cmd == 'build':
    scene, ks, title, times = sys.argv[3], sys.argv[4], sys.argv[5], sys.argv[6:]
    a = json.load(open(F + '/at.json')); AT = '{ ' + ', '.join(f'{k}: {v}' for k, v in a['AT'].items()) + ' }'
    tmp = f'/tmp/scene_{slug}.js'; open(tmp, 'w').write(open(W + '/fx.js').read() + open(W + '/common.js').read() + open(scene).read())
    subprocess.run(['python3', W + '/assemble.py', slug, tmp, AT, str(a['DUR']), title, open(ks).read().strip(), '[]'], check=True)
    os.chdir(LIB)
    r = subprocess.run(f'node core/render/events.mjs films/{slug} --size 1080x1920', shell=True, capture_output=True, text=True)
    print('\n'.join(l for l in (r.stdout + r.stderr).split('\n') if l and not l.startswith('[note]')))
    nan = open(f'films/{slug}/events.json').read().count('NaN'); print('NaN in events:', nan)
    if times:
        shutil.rmtree(f'/tmp/st_{slug}', ignore_errors=True)
        r = subprocess.run(f'node core/render/still.mjs films/{slug} {" ".join(times)} --out /tmp/st_{slug} --size 1080x1920', shell=True, capture_output=True, text=True)
        print('\n'.join(l for l in (r.stdout + r.stderr).split('\n') if re.search('error|late|tight|Error', l)))
        fs = sorted(os.listdir(f'/tmp/st_{slug}'), key=lambda f: float(f[2:-4]))
        sh(f'cd /tmp/st_{slug} && python3 {LIB}/core/render/sheet.py /tmp/sheet_{slug}.jpg {" ".join(fs)} --cols 5 --w 360 >/dev/null')
        print('contact sheet: /tmp/sheet_' + slug + '.jpg')
elif cmd == 'render':
    os.chdir(LIB); sh(f'node core/render/video.mjs films/{slug} --fps 24 --workers 2 --size 1080x1920 --out films/{slug}/out/video.mp4 2>&1 | tail -1', check=True)
elif cmd == 'finish':
    ep, bnd, bell = sys.argv[3], [float(x) for x in sys.argv[4].split(',')], float(sys.argv[5])
    a = json.load(open(F + '/at.json'))
    SETS = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [38, 45, 50, 53], [40, 47, 52, 56, 59], [40, 47, 52, 55]]
    k = int(ep) % 6; first = SETS[k]; ch = [first, first, SETS[(k + 2) % 6], SETS[(k + 3) % 6], SETS[(k + 4) % 6], first]
    gains = (-20, -21, -21, -22, -21, -21); brights = (800, 800, 800, 1000, 1300, 800); L = []
    for i in range(6):
        t0 = 0.0 if i == 0 else bnd[i] - .15; fin = .1 if i == 0 else .5; fout = .3 if i == 5 else .5
        L.append(f"pad({ch[i]}, {t0:.2f}, {bnd[i+1]:.2f}, {gains[i]}, fin={fin}, fout={fout}, bright={brights[i]})")
    L.append(f"for k, m_ in enumerate([84, 88, 91, 96]): bell({bell} + .1 * k, m_, -29, (k - 1.5) * .3, 1.8)")
    sc = f'/tmp/score_{slug}.py'; open(sc, 'w').write('\n'.join(L) + '\n')
    AT = '{' + ', '.join(f"'{k}': {v}" for k, v in a['AT'].items()) + '}'
    os.chdir(LIB)
    sh(f'python3 {W}/setmix.py films/{slug}/mix.py "{AT}" {sc} && python3 films/{slug}/mix.py | tail -1', check=True)
    sh(f'LIB={LIB} node films/{slug}/tools_cues.mjs | tail -1 && python3 core/render/srt.py films/{slug}/cues.json films/{slug}/{slug}.srt', check=True)
    sh(f'sh {W}/package.sh {slug} {ep}', check=True)
else: print(__doc__)
