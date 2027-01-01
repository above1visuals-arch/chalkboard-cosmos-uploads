nebula(t => t > 13.4 && t < 20.7 ? .45 : .8);
// a star being shredded: the star on the right, its stretched stream spiralling into the black hole's disk
const shredFX = (C, r, tin, tout, off = 0, o = {}) => { const S = o.star ?? [C[0] + 300, C[1] - 170], N = 46;
  const sp = s => { const th0 = Math.atan2(S[1] - C[1], S[0] - C[0]), R0 = Math.hypot(S[0] - C[0], S[1] - C[1]); const th = th0 + s * 3.4, R = lerp(R0, r * 2.4, Math.pow(s, .8)); return [C[0] + Math.cos(th) * R, C[1] + Math.sin(th) * R * .55]; };
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const q = t - off;
    for (let i = 0; i < N; i++) { const s = (((i / N) + q * .12) % 1 + 1) % 1, [x, y] = sp(s), w = lerp(26, 6, s);
      radial(g, x, y, w * 2.2, [[0, rgba([255, 235, 190], .55 * a * (1 - s * .4))], [.5, rgba([255, 150, 70], .3 * a)], [1, rgba([230, 90, 40], 0)]]); }
    // star stretched toward the hole
    g.save(); g.translate(S[0], S[1]); g.rotate(Math.atan2(C[1] - S[1], C[0] - S[0]) + .35);
    const st = 1.35 + .08 * Math.sin(q * 2.5); g.scale(st, 1 / st);
    radial(g, 0, 0, 62, [[0, rgba([255, 252, 235], a)], [.45, rgba([255, 215, 130], .95 * a)], [.75, rgba([255, 150, 60], .5 * a)], [1, rgba([255, 120, 40], 0)]]);
    g.restore(); });
  bhFX(C[0], C[1], r, tin, tout, 0, null, { disk: 3.3 }); };
const LC0 = [1980, 1130];
const loopScene = (off, tin, tout) => shredFX(LC0, 70, tin, tout, off);

// ═════════ SCENE A — the loop image: a star being torn into a black hole (0–3.13)
bigTitle('WHAT IF A BLACK HOLE', 'SHREDDED A STAR?', -1);
loopScene(0, -1, 3.35);
tl.cue(0, 'hum', { dur: 3 }); tl.cue(wd('l1', 'shredded'), 'crush', {});

// ═════════ SCENE B — gravity pulls harder on the near side → a noodle of hot gas (3.13–9.08)
wipe(3.28);
const BH2 = [1720, 1130], ST2 = [2230, 1100], tSo = wd('l2', 'stretches');
bhFX(...BH2, 50, 3.25, 9.25, 0, null, { disk: 3 });
const stretch = t => 1 + 1.6 * ss((t - tSo + .2) / 1.6);
PAINT.push((g, t) => { const a = fa(t, 3.25, 9.25); if (a <= 0) return; const k = stretch(t);
  g.save(); g.translate(ST2[0] - 60 * (k - 1), ST2[1]); g.scale(k, 1 / Math.sqrt(k));
  radial(g, 0, 0, 80, [[0, rgba([255, 252, 235], a)], [.45, rgba([255, 215, 130], .95 * a)], [.75, rgba([255, 150, 60], .5 * a)], [1, rgba([255, 120, 40], 0)]]); g.restore(); });
tl.draw(P2, T('GRAVITY PULLS UNEVENLY', 2000, 710, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l2', 'gravity') - .1, { by: wd('l2', 'side', 1, true) + .2 });
tl.draw(O, [...W.arrow(ST2[0] - 90, ST2[1] - 150, ST2[0] - 330, ST2[1] - 150, { w: 6, head: 18 }), ...T('NEAR SIDE', ST2[0] - 210, ST2[1] - 200, { h: 30, align: 'center', w: 5 })], wd('l2', 'harder') - .1, { by: wd('l2', 'side', 1, true) });
tl.draw(B, [...W.arrow(ST2[0] + 90, ST2[1] + 150, ST2[0] - 20, ST2[1] + 150, { w: 4, head: 12 }), ...T('FAR SIDE', ST2[0] + 60, ST2[1] + 205, { h: 28, align: 'center', w: 4 })], wd('l2', 'near') - .1, { by: wd('l2', 'side', 1, true) + .4 });
tl.cue(tSo, 'stretch', { dur: 1.2 });
tl.draw(O2, T('SPAGHETTIFICATION', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tSo - .1, { by: wd('l2', 'noodle', 1, true) });
tl.draw(B, T('A NOODLE OF HOT GAS', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l2', 'noodle') - .1, { by: wd('l2', 'gas', 1, true) + .3 });

// ═════════ SCENE C — some gas flung away, the rest spirals into a disk (9.08–13.53)
wipe(9.23);
const C3 = [2000, 1120], tFl = wd('l3', 'flung'), tRe = wd('l3', 'rest');
const FL = (() => { const R = mulberry(76); return Array.from({ length: 22 }, () => ({ th: -.9 + R() * 1.1, v: 260 + R() * 260, d: R() * .3 })); })();
PAINT.push((g, t) => { const a = fa(t, 9.2, 13.7); if (a <= 0) return;
  FL.forEach(({ th, v, d }) => { const u = Math.max(0, t - tFl - d); if (u <= 0) return; const x = C3[0] + 120 + Math.cos(th) * v * u, y = C3[1] + Math.sin(th) * v * u * .8, b = a * Math.max(0, 1 - u / 4);
    radial(g, x, y, 24, [[0, rgba([255, 220, 160], .8 * b)], [1, rgba([255, 120, 50], 0)]]); }); });
bhFX(...C3, 60, 9.2, 13.7, 0, null, { disk: 3.2 });
lightFX(C3[0], C3[1], 420, [255, 170, 90], .25, tRe, 13.7);
tl.draw(P2, T('SOME IS FLUNG AWAY', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), tFl - .3, { by: wd('l3', 'away', 1, true) + .2 });
tl.cue(tFl, 'whip', { dur: .5 });
tl.draw(O2, T('THE REST SPIRALS IN', 2000, 1440, { h: 54, align: 'center', w: 9, maxW: 880 }), tRe - .2, { by: wd('l3', 'into', 1, true) });
tl.draw(B, T('A BLAZING DISK', 2000, 1530, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l3', 'into') - .1, { by: wd('l3', 'disk', 1, true) });
tl.cue(wd('l3', 'blazing'), 'glow', { dur: 1 });

// ═════════ SCENE D — a flare like 10 trillion suns; most likely a torn star (13.53–20.58)
wipe(13.68);
const tTe = wd('l4', 'ten'), tSc = wd('l4', 'Scientists');
const flareK = t => ss((t - tTe + .4) / 1.2) * (1 - .35 * ss((t - tSc) / 3));
PAINT.push((g, t) => { const a = fa(t, 13.65, 20.75); if (a <= 0) return; const b = flareK(t);
  radial(g, 2000, 1010, 90 + 230 * b, [[0, rgba([255, 255, 245], a * (.5 + .5 * b))], [.3, rgba([255, 225, 160], .8 * a * b)], [1, rgba([255, 140, 60], 0)]]); });
GLOW.push((g, t) => { const a = fa(t, 13.65, 20.75); if (a <= 0) return; const b = flareK(t); g.strokeStyle = rgba([255, 235, 190], .5 * a * b); g.lineWidth = 4;
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + t * .15, r0 = 130 + 40 * b, r1 = r0 + 140 * b; g.beginPath(); g.moveTo(2000 + Math.cos(an) * r0, 1010 + Math.sin(an) * r0); g.lineTo(2000 + Math.cos(an) * r1, 1010 + Math.sin(an) * r1); g.stroke(); } });
tl.draw(P2, T('BRIGHTEST FLARE EVER', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l4', 'Telescopes') - .05, { by: wd('l4', 'shining', 1, true) + .2 });
tl.draw(B, T('SPOTTED IN 2018', 1700, 1290, { h: 30, align: 'center', w: 5 }), wd('l4', 'caught') - .1, { by: wd('l4', 'one', 1, true) + .5 });
tl.draw(O2, T('10 TRILLION SUNS', 2000, 1440, { h: 58, align: 'center', w: 9, maxW: 880 }), tTe - .2, { by: wd('l4', 'suns', 1, true) + .2 });
tl.cue(tTe, 'boom', {});
tl.draw(B, T('MOST LIKELY A TORN STAR', 2000, 1530, { h: 42, align: 'center', w: 7, maxW: 880 }), tSc - .1, { by: wd('l4', 'apart', 1, true) + .2 });

// ═════════ SCENE E — at least 30 Suns heavy; its light is older than Earth (20.58–26.93)
wipe(20.73);
const tTh = wd('l5', 'thirty'), tLi = wd('l5', 'light'), tEa = wd('l5', 'Earth');
sunFX(() => [1780, 1000], 110, tTh - .3, tLi - .1, { c1: [200, 220, 255], c2: [120, 160, 255] });
sunFX(() => [2120, 1060], 20, wd('l5', 'our') - .3, tLi - .1);
tl.draw(B, [...T('OUR SUN', 2120, 1130, { h: 26, align: 'center', w: 4 })].map(s => (until([s], tLi - .1), s)), wd('l5', 'Sun') - .3, { by: wd('l5', 'Sun', 1, true) + .2 });
tl.draw(P2, T('AT LEAST 30 SUNS', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), tTh - .2, { by: wd('l5', 'Sun', 1, true) + .2 });
// light beam travelling from far left to a tiny Earth
earthFX(() => [2330, 1120], 44, tEa - .25, 27.1);
PAINT.push((g, t) => { const a = fa(t, tLi - .1, 27.1); if (a <= 0) return; const u = ss((t - tLi) / 2.2), x = lerp(1600, 2270, u);
  const lg = g.createLinearGradient(1600, 0, x, 0); lg.addColorStop(0, rgba([255, 220, 150], 0)); lg.addColorStop(1, rgba([255, 235, 190], .9 * a)); g.strokeStyle = lg; g.lineWidth = 8; g.beginPath(); g.moveTo(1600, 1120); g.lineTo(x, 1120); g.stroke();
  radial(g, x, 1120, 30, [[0, rgba([255, 250, 230], a)], [1, rgba([255, 200, 120], 0)]]); });
tl.draw(O2, T('10 BILLION LIGHT YEARS', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), tLi - .1, { by: wd('l5', 'before', 1, true) + .2 });
tl.draw(B, T('OLDER THAN EARTH', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), tEa - .1, { by: wd('l5', 'existed', 1, true) + .1 });
tl.cue(tTh, 'thunk', {}); tl.cue(tEa, 'chime', {});

// ═════════ SCENE F — time stretched: quarter speed … now, picture this → back (26.93–31.52)
wipe(27.08);
const tNo = wd('l6', 'Now');
tempText(O2, 'QUARTER SPEED', 2000, 1020, 60, wd('l6', 'Time') - .05, wd('l6', 'speed', 1, true) + .1, tNo - .05);
tempText(B, '7 YEARS HERE, 2 THERE', 2000, 1130, 44, wd('l6', 'watch') - .2, wd('l6', 'speed', 1, true) + .2, tNo - .05);
tl.cue(wd('l6', 'Time'), 'tick', {}); tl.cue(tNo - .05, 'puff', {});
loopScene(DUR, tNo, 1e9);
tl.cue(tNo, 'glow', { dur: 1 });
smallTitle('WHAT IF A BLACK HOLE', 'SHREDDED A STAR?', wd('l6', 'picture') - .2, DUR - .25);
