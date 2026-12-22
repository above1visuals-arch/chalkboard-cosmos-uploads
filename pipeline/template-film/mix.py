"""Score, foley and voice → out/mix.wav (48 kHz stereo). Everything is synthesized here; reads events.json and voice/out/*.wav.
Run from anywhere: python3 mix.py"""
import json, os, wave
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
EV = json.load(open(os.path.join(HERE, 'events.json')))
DUR = EV['dur']; N = int((DUR + 1.0) * SR)
AT = {'l1': 0.05, 'l2': 3.25, 'l3': 10.82, 'l4': 16.49, 'l5': 24.07, 'l6': 30.66}
rng = np.random.default_rng(42)

def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, order=2): return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)
def env_ad(n, a, d):                                   # attack/decay envelope in samples
    e = np.ones(n); a = max(1, int(a)); d = max(1, int(d))
    e[:a] = np.linspace(0, 1, a)[:n] if a <= n else np.linspace(0, 1, n)
    if d < n: e[-d:] *= np.linspace(1, 0, d)
    return e
def add(bus, x, t, gain=1.0, pan=0.0):                 # bus: (N,2)
    i = int(t * SR)
    if i >= len(bus) or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    x = x[:len(bus) - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[i:i + len(x), 0] += x * gain * l * 1.414
    bus[i:i + len(x), 1] += x * gain * r * 1.414
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def db(x): return 10 ** (x / 20)
music = np.zeros((N, 2)); fx = np.zeros((N, 2)); voice = np.zeros((N, 2))
def bell(t, m, gain_db, pan=0.0, dur=2.4):                 # a soft glass bell (sine + inharmonic partials), on the music bus
    n = int(SR * dur); tt = np.arange(n) / SR; f = mtof(m)
    x = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 4) + .12 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 8)) * np.exp(-tt * 1.8)
    add(music, x * env_ad(n, SR * .002, SR * .3), t, db(gain_db), pan)


# ───────────────────────── voice: compress, light room, place
def read_wav(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    return a, w.getframerate()
def compress(x, thr=-20, ratio=3.0, att=.004, rel=.08):
    e = np.abs(x); out = np.zeros_like(x); g = 0.0
    a1, r1 = np.exp(-1 / (att * SR)), np.exp(-1 / (rel * SR))
    lev = np.zeros_like(x)
    for i in range(len(x)):                            # envelope follower
        c = a1 if e[i] > g else r1; g = c * g + (1 - c) * e[i]; lev[i] = g
    ldb = 20 * np.log10(lev + 1e-9); over = np.maximum(0, ldb - thr)
    return x * db(-over * (1 - 1 / ratio))
ir_n = int(.35 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / (SR * .07)); ir = lp(ir, 5000); ir /= np.abs(ir).sum() / 6
vo_act = np.zeros(N)
for k, t0 in AT.items():
    a, sr = read_wav(os.path.join(HERE, 'voice', 'out', k + '.wav'))
    a = resample_poly(a, SR, sr); a = hp(a, 80); a = compress(a); a /= np.abs(a).max()
    wet = np.convolve(a, ir)[:len(a) + ir_n] * .07
    add(voice, a, t0, .62); add(voice, wet, t0, .62, -.3); add(voice, wet, t0 + .011, .62, .3)
    i = int(t0 * SR); vo_act[i:i + len(a)] = 1

# ───────────────────────── foley: chalk on slate
def chalk(dur, kind='stroke', seed=0):
    r = np.random.default_rng(seed); n = max(int(dur * SR), 200)
    u = np.linspace(0, 1, n); speed = 1 - .8 * np.cos(2 * np.pi * u)              # matches the stroke's slow-fast-slow hand
    noise = r.standard_normal(n)
    hiss = bp(noise, 1800, 7000) * 1.0 + bp(noise, 450, 1300) * .55
    grains = np.zeros(n); rate = r.uniform(70, 160)                                # stick-slip grains of a dry chalk tip
    pos = np.cumsum(r.exponential(SR / rate, int(dur * rate * 2) + 4)).astype(int); pos = pos[pos < n]
    grains[pos] = r.uniform(.5, 1.0, len(pos)); grains = np.convolve(grains, np.hanning(int(SR * .006)), 'same')
    s = hiss * (.35 + .9 * grains) * speed * env_ad(n, SR * .004, SR * .02)
    tick = np.zeros(n); m = min(n, int(SR * .012)); tick[:m] = bp(r.standard_normal(m), 900, 5000) * np.exp(-np.arange(m) / (SR * .002)) * 2.2
    s += tick
    if kind == 'write': s *= .8
    if kind == 'dash': s *= .7
    return s
for i, e in enumerate(EV['ev']):
    if e.get('pen') == 'ghost' or e.get('dur', 0) is None: continue          # strokes that appear on their own make no chalk sound
    if e['type'] in ('stroke', 'write', 'dash'):
        x = chalk(max(.05, e['dur']), e['type'], i)
        if e['type'] == 'stroke' and e.get('len', 0) > 500 and i % 4 == 0:      # the occasional chalk squeak
            n = int(SR * .16); tt = np.arange(n) / SR; f = rng.uniform(1900, 2500)
            sq = np.sin(2 * np.pi * (f * tt + 6 * np.sin(2 * np.pi * 11 * tt))) * np.hanning(n) * .35
            x[:n] += sq[:len(x)] if len(x) >= n else 0
        pan = np.clip((e.get('x', 0) % 1080 - 540) / 900, -.5, .5)
        add(fx, x, e['t'], db(-21), pan)
    elif e['type'] == 'tap':
        n = int(SR * .03); x = bp(rng.standard_normal(n), 800, 5000) * np.exp(-np.arange(n) / (SR * .004))
        add(fx, x, e['t'], db(-20))
    elif e['type'] == 'erase':                                                    # damp sponge rubbed in rows
        n = int(e['dur'] * SR) + int(.3 * SR); tt = np.arange(n) / SR
        rub = .55 + .45 * np.abs(np.sin(np.pi * tt * 7 / e['dur']))
        x = (bp(rng.standard_normal(n), 250, 2200) * .8 + bp(rng.standard_normal(n), 2500, 6000) * .15) * rub * env_ad(n, SR * .06, SR * .25)
        add(fx, x, e['t'], db(-17))
        n2 = int(SR * .18); add(fx, lp(rng.standard_normal(n2), 900) * np.exp(-np.arange(n2) / (SR * .04)), e['t'] - .05, db(-18))   # lands on the board
    elif e['type'] == 'fall':
        n = int(e['dur'] * SR); tt = np.linspace(0, 1, n); x = rng.standard_normal(n)
        f = 1800 * (1 - tt) + 300
        y = np.zeros(n)
        for j in range(0, n, 2400):                                               # downward sweep, piecewise band-pass
            seg = x[j:j + 2400]; c = f[j]; y[j:j + len(seg)] = bp(seg, c * .6, min(c * 1.6, 20000))
        add(fx, y * np.sin(np.pi * tt) ** 1.5, e['t'], db(-19))
    elif e['type'] == 'whip':
        n = int(e['dur'] * SR); tt = np.linspace(0, 1, n); x = bp(rng.standard_normal(n), 500, 6000)
        add(fx, x * np.sin(np.pi * tt) ** 2, e['t'], db(-16), .2)
    elif e['type'] == 'stretch':                                                  # rubber band being pulled
        n = int(e['dur'] * SR); tt = np.arange(n) / SR; u = tt / e['dur']
        f = 140 - 70 * u + 4 * np.sin(2 * np.pi * 7 * tt)
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = (np.sin(ph) + .5 * np.sin(2 * ph) + .25 * np.sin(3 * ph)) * .5 + bp(rng.standard_normal(n), 300, 1200) * .5 * (.5 + .5 * np.sin(2 * np.pi * 23 * tt))
        add(fx, x * np.sin(np.pi * u) ** .7, e['t'], db(-20))
    elif e['type'] == 'boing':
        n = int(SR * .7); tt = np.arange(n) / SR; f = 260 * (1 + .25 * np.sin(2 * np.pi * 11 * tt) * np.exp(-tt * 5))
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 6)
        add(fx, x, e['t'], db(-17))
    elif e['type'] == 'boom':                                                     # sub boom at the horizon crossing
        n = int(SR * 3.0); tt = np.arange(n) / SR; f = 34 + 40 * np.exp(-tt * 3)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.3)
        x += .5 * np.sin(2 * 2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.8)   # 2nd harmonic: it speaks on phone speakers
        x += lp(rng.standard_normal(n), 400) * np.exp(-tt * 9) * .6
        add(fx, x * env_ad(n, SR * .005, SR * .4), e['t'], db(-8))
    elif e['type'] == 'tick':
        n = int(SR * .05); tt = np.arange(n) / SR
        x = (np.sin(2 * np.pi * 3100 * tt) * .6 + np.sin(2 * np.pi * 1250 * tt)) * np.exp(-tt * 140) + bp(rng.standard_normal(n), 2000, 8000) * np.exp(-tt * 400) * .5
        add(fx, x, e['t'], db(-16), .35)
    elif e['type'] == 'streak':                                                   # a shooting star: airy whoosh, high to low, with a glint
        n = int(e['dur'] * SR); tt = np.linspace(0, 1, n); x = rng.standard_normal(n); y = np.zeros(n)
        for j in range(0, n, 1200):
            seg = x[j:j + 1200]; c = 6000 * (1 - tt[j]) + 900; y[j:j + len(seg)] = bp(seg, c * .55, min(c * 1.7, 20000))
        add(fx, y * np.sin(np.pi * tt) ** 1.2, e['t'], db(-15), -.2)
        bell(e['t'] + .05, 88, -26, .35); bell(e['t'] + .17, 95, -30, -.35)
    elif e['type'] == 'scratch':                                                  # a hard chalk strike-through
        add(fx, chalk(.32, 'stroke', 777) * 1.6, e['t'], db(-14))
    elif e['type'] == 'impact':                                                   # tiny fiery pop at the top of the air
        n = int(SR * .5); tt = np.arange(n) / SR
        x = bp(rng.standard_normal(n), 1200, 7000) * np.exp(-tt * 9) + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 14) * .8
        add(fx, x, e['t'], db(-13), .25)
    elif e['type'] == 'sizzle':                                                   # the grain burning: hiss and crackle, swelling
        n = int(e['dur'] * SR); tt = np.arange(n) / SR; u = tt / e['dur']
        hiss = bp(rng.standard_normal(n), 2500, 9000) * (.25 + .75 * u ** 1.5)
        cr = np.zeros(n); pos = rng.integers(0, n, int(e['dur'] * 90)); cr[pos] = rng.uniform(.4, 1, len(pos)) * (u[pos] ** .7)
        cr = bp(np.convolve(cr, np.hanning(int(SR * .003)), 'same'), 1500, 8000) * 3
        add(fx, (hiss + cr) * env_ad(n, SR * .3, SR * .05), e['t'], db(-19), .2)
    elif e['type'] == 'puff':
        n = int(SR * .45); tt = np.arange(n) / SR
        add(fx, lp(rng.standard_normal(n), 1600) * np.exp(-tt * 8), e['t'], db(-15))
    elif e['type'] == 'rain':                                                     # space dust pattering onto Earth
        n = int(e['dur'] * SR) + SR // 2
        for k in range(70):
            tk = rng.uniform(0, e['dur']); m = int(SR * .03); tt = np.arange(m) / SR
            x = np.sin(2 * np.pi * rng.uniform(2500, 5200) * tt) * np.exp(-tt * 180) * .6 + bp(rng.standard_normal(m), 3000, 9000) * np.exp(-tt * 300) * .4
            add(fx, x, e['t'] + tk, db(-20), rng.uniform(-.6, .6))
        for k, m_ in enumerate([76, 79, 83, 86, 88, 91]): bell(e['t'] + .35 * k + .2, m_, -31, rng.uniform(-.5, .5))
    elif e['type'] == 'shower':                                                   # many shooting stars at once
        for k in range(6):
            n = int(SR * .5); tt = np.linspace(0, 1, n); x = rng.standard_normal(n); y = np.zeros(n)
            for j in range(0, n, 1200):
                seg = x[j:j + 1200]; c = 7000 * (1 - tt[j]) + 1200; y[j:j + len(seg)] = bp(seg, c * .55, min(c * 1.7, 20000))
            add(fx, y * np.sin(np.pi * tt), e['t'] + k * .22 + rng.uniform(0, .08), db(-20), rng.uniform(-.7, .7))
        for k, m_ in enumerate([88, 86, 83, 81, 79, 76, 74, 71]): bell(e['t'] + .12 * k, m_, -27, (k % 3 - 1) * .4)
    elif e['type'] == 'ding':
        bell(e['t'], 83, -18, -.1); bell(e['t'] + .14, 90, -21, .15)
    elif e['type'] == 'blaze':                                                    # the whole sky catching fire: a rising roar
        n = int(e['dur'] * SR); tt = np.arange(n) / SR; u = tt / e['dur']
        x = bp(rng.standard_normal(n), 120, 2500) * u ** 1.4 + bp(rng.standard_normal(n), 2500, 8000) * .35 * u ** 2
        add(fx, x * env_ad(n, SR * .1, SR * .5), e['t'], db(-17))
    elif e['type'] == 'party':                                                    # a tiny party horn for the universe's birthday
        n = int(SR * .55); tt = np.arange(n) / SR; f = 520 + 140 * np.minimum(1, tt / .12)
        ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sign(np.sin(ph)) * .4 + np.sin(ph)) * env_ad(n, SR * .02, SR * .15)
        add(fx, lp(x, 3500) + bp(rng.standard_normal(n), 1500, 5000) * .15, e['t'], db(-21), .2)
    elif e['type'] == 'glow':                                                     # the sky lights up: a shimmering swell of bells
        for k, m_ in enumerate([69, 73, 76, 81, 85, 88, 93]): bell(e['t'] + .45 * k, m_, -28, (k % 3 - 1) * .45, 3.0)
    elif e['type'] == 'tvon':                                                     # the old set clunks on
        n = int(SR * .25); tt = np.arange(n) / SR
        x = bp(rng.standard_normal(n), 800, 4000) * np.exp(-tt * 60) + np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 12) * .7
        add(fx, x, e['t'] - .03, db(-12))
    elif e['type'] == 'static':                                                   # snow on the screen (kept low under the voice)
        n = int(e['dur'] * SR); x = bp(rng.standard_normal(n), 700, 9000)
        add(fx, x * env_ad(n, SR * .05, SR * .6), e['t'], db(-24))
    elif e['type'] == 'darkness':                                                 # lights out: a low drop and a soft air-pressure thud
        n = int(SR * (e['dur'] + 1.5)); tt = np.arange(n) / SR; f = 90 * np.exp(-tt * 1.2) + 32
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.4) + .5 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2)
        add(fx, x * env_ad(n, SR * .01, SR * .5) + lp(rng.standard_normal(n), 300) * np.exp(-tt * 4) * .5, e['t'], db(-11))
    elif e['type'] == 'freeze':                                                   # ice forming: crackles and a glassy creak
        n = int(e['dur'] * SR); cr = np.zeros(n); pos = rng.integers(0, n, 140); cr[pos] = rng.uniform(.3, 1, len(pos))
        x = bp(np.convolve(cr, np.hanning(int(SR * .002)), 'same'), 2500, 9000) * 2.5
        tt = np.arange(n) / SR; x += np.sin(2 * np.pi * (1800 - 500 * tt / e['dur']) * tt) * .08 * np.sin(np.pi * tt / e['dur'])
        add(fx, x, e['t'], db(-17), .25)
    elif e['type'] == 'bubbles':                                                  # warm water rising from a vent
        for k in range(26):
            m = int(SR * .09); tt = np.arange(m) / SR; f0 = rng.uniform(350, 900)
            x = np.sin(2 * np.pi * (f0 + f0 * 2.5 * tt / .09) * tt) * np.exp(-tt * 40)
            add(fx, x, e['t'] + rng.uniform(0, e['dur']), db(-22), .35)
        n = int(e['dur'] * SR); add(fx, lp(rng.standard_normal(n), 400) * env_ad(n, SR * .3, SR * .5), e['t'], db(-24))
    elif e['type'] == 'crush':                                                    # a can crumpled by the pressure
        n = int(SR * .45); tt = np.arange(n) / SR; x = np.zeros(n)
        for k in range(9):
            i0 = int(rng.uniform(0, .3) * SR); m = int(SR * .05)
            x[i0:i0 + m] += bp(rng.standard_normal(m), 900, 6000) * np.exp(-np.arange(m) / (SR * .008)) * rng.uniform(.4, 1)
        x += np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 18) * .4
        add(fx, x, e['t'], db(-14), -.3)
    elif e['type'] == 'counting':                                                 # rapid little pops, rising: counting Earths
        n = max(2, int(e['dur'] * 34))
        for k in range(n):
            m = int(SR * .03); tt = np.arange(m) / SR; f = 700 * 2 ** (k / n * 1.6)
            add(fx, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 140), e['t'] + e['dur'] * k / n, db(-21), (k / n - .5) * .8)
    elif e['type'] == 'thunk':                                                    # the scale slams down
        n = int(SR * .6); tt = np.arange(n) / SR
        x = np.sin(2 * np.pi * 75 * tt) * np.exp(-tt * 9) + bp(rng.standard_normal(n), 300, 3000) * np.exp(-tt * 30) * .6
        x += np.sin(2 * np.pi * 880 * tt) * np.exp(-tt * 6) * .12                 # a little metal ring
        add(fx, x, e['t'], db(-11), -.25)
    elif e['type'] == 'pebbles':                                                  # tiny crumbs dropped on the pan
        for k in range(7):
            m = int(SR * .05); tt = np.arange(m) / SR
            add(fx, bp(rng.standard_normal(m), 2000, 8000) * np.exp(-tt * 120) + np.sin(2 * np.pi * rng.uniform(1800, 3200) * tt) * np.exp(-tt * 90) * .4, e['t'] + rng.uniform(0, e['dur']), db(-20), .3)
    elif e['type'] == 'hum':                                                      # the Perseus black hole, pitched up to be audible: a deep groaning drone
        n = int(e['dur'] * SR); tt = np.arange(n) / SR
        f = 55 * 2 ** (.25 * np.sin(2 * np.pi * .35 * tt) - .1 * tt / max(e['dur'], 1))
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = (np.sin(ph) + .55 * np.sin(2 * ph + .3) + .3 * np.sin(3 * ph) + .15 * np.sin(5 * ph)) * (1 + .25 * np.sin(2 * np.pi * 3.1 * tt))
        x += lp(rng.standard_normal(n), 300) * .25
        add(fx, x * env_ad(n, SR * .25, SR * .5), e['t'], db(-23))
    elif e['type'] == 'thump':                                                    # molecules passing the push along: soft ticks in waves
        for k in range(int(e['dur'] / 1.7) + 1):
            for i in range(8):
                m = int(SR * .05); tt = np.arange(m) / SR
                add(fx, np.sin(2 * np.pi * (520 + 40 * i) * tt) * np.exp(-tt * 90), e['t'] + k * 1.7 + i * .2, db(-28), -.6 + i * .17)
    elif e['type'] == 'radio':                                                    # a radio chirp and crackle
        n = int(e['dur'] * SR); tt = np.arange(n) / SR
        x = np.sin(2 * np.pi * (1200 + 600 * np.sin(2 * np.pi * 6 * tt)) * tt) * .3 * (tt < .15) + bp(rng.standard_normal(n), 1500, 5000) * .35 * env_ad(n, SR * .02, SR * .3)
        add(fx, x, e['t'], db(-17), .3)
    elif e['type'] == 'drips':                                                    # water drops plinking down, one per drop
        for k in range(10):
            m_ = int(SR * .12); tt = np.arange(m_) / SR; f0 = rng.uniform(900, 1400)
            x = np.sin(2 * np.pi * (f0 * tt + f0 * 3 * tt ** 2 / .12 * .5)) * np.exp(-tt * 45)
            add(fx, x, e['t'] + e['dur'] * k / 10, db(-21), (k % 5 - 2) * .2)
    elif e['type'] == 'vroom':                                                    # a little chalk car putters off
        n = int(e['dur'] * SR); tt = np.arange(n) / SR; u = tt / e['dur']
        f = 38 + 22 * u; ph = 2 * np.pi * np.cumsum(f) / SR
        x = (np.sign(np.sin(ph)) * .3 + np.sin(ph)) * (.6 + .4 * np.sin(2 * np.pi * 9 * tt))
        x = lp(x, 900) + bp(rng.standard_normal(n), 200, 1500) * .15
        add(fx, x * env_ad(n, SR * .15, SR * .9), e['t'], db(-22), -.2)
        bell(e['t'] - .05, 79, -27, -.3, 1.0); bell(e['t'] + .12, 79, -29, -.3, 1.0)        # beep beep
    elif e['type'] == 'chime':
        for j, m in enumerate([76, 83, 79]):                                      # E5 B5 G5
            n = int(SR * 2.2); tt = np.arange(n) / SR; f = mtof(m)
            x = (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 3) + .2 * np.sin(2 * np.pi * f * 5.4 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 1.6)
            add(music, x * env_ad(n, SR * .003, SR * .3), e['t'] + j * .28, db(-23), (j - 1) * .3)

# room tone
rt = lp(rng.standard_normal(N), 300) * db(-52); fx[:, 0] += rt; fx[:, 1] += np.roll(rt, 900)

# ───────────────────────── score: dark ambient pad, D minor
def pad_voice(m, n, bright=1200, det=.08, seed=0):
    r = np.random.default_rng(seed); tt = np.arange(n) / SR; f = mtof(m); x = np.zeros(n)
    for d in (-det, 0, det):                                                      # three detuned band-limited saws
        ph = r.uniform(0, 2 * np.pi); ff = f * 2 ** (d / 12)
        for h in range(1, 10):
            if ff * h > 6000: break
            x += np.sin(2 * np.pi * ff * h * tt + ph * h) / h
    x *= (1 + .12 * np.sin(2 * np.pi * r.uniform(.07, .15) * tt))                  # slow breathing
    return lp(x, bright, 2)
def pad(notes, t0, t1, gain_db, fin=1.5, fout=1.5, bright=1100):
    n = int((t1 - t0) * SR); y = np.zeros(n)
    for j, m in enumerate(notes): y += pad_voice(m, n, bright, seed=int(m * 7 + t0 * 13 + j))
    y /= len(notes) ** .5 * 3; y *= env_ad(n, fin * SR, fout * SR)
    st = np.stack([y, np.roll(y, int(.013 * SR))], 1)                           # a little width
    i = int(t0 * SR); music[i:i + n] += st[:N - i] * db(gain_db)
def bass(m, t0, t1, gain_db, fin=.8, fout=2.0):
    n = int((t1 - t0) * SR); tt = np.arange(n) / SR; f = mtof(m)
    x = np.sin(2 * np.pi * f * tt) + .45 * np.sin(4 * np.pi * f * tt) + .25 * np.sin(6 * np.pi * f * tt)
    x *= env_ad(n, fin * SR, fout * SR)
    i = int(t0 * SR); music[i:i + n, 0] += x[:N - i] * db(gain_db); music[i:i + n, 1] += x[:N - i] * db(gain_db)

# threat that dissolves: low C minor menace, distance (open fifths), a crowd of dark notes, a relieved major ending
pad([40, 47, 52, 55], 0.00, 3.40, -20, fin=0.1, fout=0.5, bright=800)
pad([40, 47, 52, 55], 3.25, 10.97, -21, fin=0.5, fout=0.5, bright=800)
pad([45, 52, 57, 60], 10.82, 16.64, -21, fin=0.5, fout=0.5, bright=800)
pad([43, 50, 55, 59], 16.49, 24.22, -22, fin=0.5, fout=0.5, bright=1000)
pad([38, 45, 50, 53], 24.07, 30.81, -21, fin=0.5, fout=0.5, bright=1300)
pad([40, 47, 52, 55], 30.66, 34.63, -21, fin=0.5, fout=0.3, bright=800)
for k, m_ in enumerate([84, 88, 91, 96]): bell(20.33 + .1 * k, m_, -29, (k - 1.5) * .3, 1.8)

# ───────────────────────── duck music under the voice, master
k = int(.25 * SR); dk = np.convolve(vo_act, np.ones(k) / k, 'same')
duck = db(-1.5 - 8.0 * np.clip(dk, 0, 1))
# stems for reuse (before ducking): the score alone, and score + foley without the voice
stems = os.path.join(HERE, 'out', 'stems'); os.makedirs(stems, exist_ok=True)
def save(path, x):
    x = np.stack([hp(x[:, 0], 28), hp(x[:, 1], 28)], 1)[:int(DUR * SR)]; x = x * (.7 / np.abs(x).max())
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
save(os.path.join(stems, 'music.wav'), music.copy())
save(os.path.join(stems, 'music_and_sfx.wav'), music + fx * db(-5.5))
music *= duck[:, None]
fxg = db(-5.5) * db(4.0 * (1 - np.clip(dk, 0, 1)))        # chalk ASMR: foley lifts +4 dB whenever Dusty is quiet
mix = voice + music + fx * fxg[:, None]
# tidy the low end and peaks
mix = np.stack([hp(mix[:, 0], 28), hp(mix[:, 1], 28)], 1)
from scipy.ndimage import maximum_filter1d, uniform_filter1d   # gentle limiter: keep the boom and transients from spiking
pk = maximum_filter1d(np.abs(mix).max(1), int(.012 * SR)); pk = uniform_filter1d(pk, int(.006 * SR))
lim = np.percentile(pk[pk > 1e-4], 99.0); mix *= np.minimum(1, lim / np.maximum(pk, 1e-9))[:, None]
peak = np.abs(mix).max(); mix *= .89 / peak
out = os.path.join(HERE, 'out', 'mix.wav'); os.makedirs(os.path.dirname(out), exist_ok=True)
pcm = (np.clip(mix[:int(DUR * SR)], -1, 1) * 32767).astype(np.int16)
with wave.open(out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
def band(x, lo, hi): y = bp(x, lo, hi, 4); return 10 * np.log10(np.mean(y ** 2) + 1e-12)
m = mix[:, 0]; print('mix →', out, 'peak scale', round(.89 / peak, 3), '| low 20–120 Hz vs 120–4k:', round(band(m, 20, 120) - band(m, 120, 4000), 1), 'dB')
# balance report (where the voice speaks): voice should sit ~10 dB over music, foley ~11 dB under voice
on = vo_act[:N] > 0
r = lambda b: 10 * np.log10(np.mean(b[on] ** 2) + 1e-12)
print('voice', round(r(voice), 1), '| music', round(r(music), 1), '| foley', round(r(fx * db(-5.5)), 1), 'dB (under speech)')
