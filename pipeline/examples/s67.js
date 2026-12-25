nebula(t => t > 9.3 && t < 16.3 ? .45 : .8);
const GC = [2000, 1110];
// painted spiral galaxy, seen at a slant; core(t) = 0..1 brightness of the centre
const galaxyFX = (c, S, tin, tout, off = 0, core = () => .25) => { const RR = mulberry(67), ST = Array.from({ length: 150 }, (_, i) => ({ arm: i % 2, u: RR(), j: (RR() - .5) * .5, s: RR() }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const rot = (t - off) * .06;
    radial(g, c[0], c[1], 330 * S, [[0, rgba([200, 190, 255], .22 * a)], [.6, rgba([120, 110, 220], .1 * a)], [1, rgba([80, 80, 200], 0)]]);
    ST.forEach(({ arm, u, j, s }) => { const th = u * 4.2 + arm * Math.PI + rot + j, r = (30 + u * 300) * S, x = c[0] + Math.cos(th) * r, y = c[1] + Math.sin(th) * r * .5; radial(g, x, y, (6 + s * 12) * S, [[0, rgba(s > .7 ? [255, 230, 200] : [190, 215, 255], (.55 + s * .4) * a)], [1, rgba([150, 180, 255], 0)]]); });
    const k = core(t); radial(g, c[0], c[1], (70 + 260 * k) * S, [[0, rgba([255, 245, 220], (.5 + .5 * k) * a)], [.35, rgba([255, 200, 130], (.25 + .5 * k) * a)], [1, rgba([255, 160, 80], 0)]]); });
  bhFX(...c, 9 * S, tin, tout, 0, null, { disk: 3 }); };
const loopScene = (off, tin, tout, core) => galaxyFX(GC, 1, tin, tout, off, core);
const tWo = wd('l1', 'woke');

// ═════════ SCENE A — the Milky Way, its centre stirs on "woke" (0–2.69)
bigTitle('WHAT IF THE MILKY WAY', 'BLACK HOLE WOKE UP?', -1);
loopScene(0, -1, 2.95, t => .25 + .75 * fa(t, tWo, 2.6, .4, .3));
tl.cue(0, 'hum', { dur: 2.5 }); tl.cue(tWo, 'glow', { dur: 1 });

// ═════════ SCENE B — asleep, 150 quadrillion miles away, 4 million Suns (2.69–9.30)
wipe(2.84);
const E2 = [1640, 1110], B2 = [2330, 1110];
earthFX(() => E2, 48, 2.8, 9.45);
bhFX(...B2, 16, 2.8, 9.45, 0, null, { disk: 3 });
tl.draw(P2, T('ASLEEP... FOR NOW', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l2', 'Right') - .05, { by: wd('l2', 'asleep', 1, true) + .2 });
tl.draw(B, T('Z  Z  Z', B2[0] + 40, 960, { h: 36, align: 'center', w: 6 }), wd('l2', 'asleep') - .1, { by: wd('l2', 'asleep', 1, true) + .3 });
tl.draw(P, [W.dashed([[E2[0] + 70, E2[1]], [B2[0] - 70, B2[1]]], { w: 4, dash: 14, gap: 10, color: INK.white }), ...T('26,000 LIGHT YEARS', 1985, 1060, { h: 30, align: 'center', w: 5 })], wd('l2', 'hundred') - .2, { by: wd('l2', 'away', 1, true) });
tl.draw(O2, T('150 QUADRILLION MILES', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), wd('l2', 'hundred') - .1, { by: wd('l2', 'away', 1, true) + .3 });
tl.draw(B, T('4 MILLION SUNS HEAVY', 2000, 1530, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l2', 'heavy') - .1, { by: wd('l2', 'Suns', 1, true) + .3 });
tl.cue(wd('l2', 'million'), 'thunk', {});

// ═════════ SCENE C — feed it gas → a quasar that could outshine the galaxy (9.30–16.21)
wipe(9.45);
const QC = [2000, 1110], tQ = wd('l3', 'quasar');
tl.draw(P2, T('FEED IT GAS...', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }).map(s => (until([s], tQ), s)), wd('l3', 'Pour') - .05, { by: wd('l3', 'gas', 1, true) + .2 });
bhFX(...QC, 22, 9.4, 16.4, 0, null, { disk: 4 });
GLOW.push((g, t) => { const a = fa(t, 9.5, tQ + .3); if (a <= 0) return; for (let k = 0; k < 40; k++) { const u = (((t * .35 + k / 40) % 1) + 1) % 1, th = k * 2.4 + u * 7, r = 360 * (1 - u) + 30; radial(g, QC[0] + Math.cos(th) * r, QC[1] + Math.sin(th) * r * .45, 14, [[0, rgba([255, 190, 120], .7 * a * Math.sin(u * Math.PI))], [1, rgba([255, 150, 80], 0)]]); } });
GLOW.push((g, t) => { const a = fa(t, tQ - .05, 16.35, .35); if (a <= 0) return; const p = 1 + .06 * Math.sin(t * 9);
  radial(g, ...QC, 300 * p, [[0, rgba([255, 255, 250], .95 * a)], [.25, rgba([255, 235, 200], .6 * a)], [1, rgba([255, 190, 120], 0)]]);
  [-1, 1].forEach(d => { const lg = g.createLinearGradient(QC[0], QC[1], QC[0], QC[1] + d * 300); lg.addColorStop(0, rgba([200, 230, 255], .85 * a)); lg.addColorStop(1, rgba([150, 200, 255], 0)); g.fillStyle = lg; g.beginPath(); g.moveTo(QC[0] - 10, QC[1]); g.lineTo(QC[0] - 34, QC[1] + d * 300); g.lineTo(QC[0] + 34, QC[1] + d * 300); g.lineTo(QC[0] + 10, QC[1]); g.closePath(); g.fill(); }); });
tl.draw(RD, T('QUASAR!', 2000, 710, { h: 70, align: 'center', w: 10 }), tQ, { by: wd('l3', 'quasar', 1, true) + .2 });
tl.cue(tQ, 'boom', { dur: 1.2 });
tl.draw(O2, T('OUTSHINES THE GALAXY?', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), wd('l3', 'outshine') - .1, { by: wd('l3', 'galaxy', 1, true) + .3 });
tl.draw(B, T('SCIENTISTS THINK SO', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l3', 'Scientists') - .1, { by: wd('l3', 'think', 1, true) + .5 });

// ═════════ SCENE D — it happened before: giant bubbles, a few million years ago (16.21–22.65)
wipe(16.36);
const D4 = [2000, 1130], tBb = wd('l4', 'bubbles');
tl.draw(P2, T('IT HAPPENED BEFORE', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 900 }), wd('l4', 'And') - .05, { by: wd('l4', 'before', 1, true) + .2 });
PAINT.push((g, t) => { const a = fa(t, 16.3, 22.8); if (a <= 0) return; radial(g, ...D4, 60, [[0, rgba([255, 240, 210], .9 * a)], [1, rgba([255, 200, 140], 0)]]); const lg = g.createLinearGradient(D4[0] - 400, 0, D4[0] + 400, 0); lg.addColorStop(0, rgba([170, 190, 255], 0)); lg.addColorStop(.5, rgba([230, 225, 255], .8 * a)); lg.addColorStop(1, rgba([170, 190, 255], 0)); g.fillStyle = lg; g.beginPath(); g.ellipse(...D4, 400, 16, 0, 0, TAU); g.fill(); });
PAINT.push((g, t) => { const a = fa(t, tBb - .2, 22.8, .9); if (a <= 0) return; const u = ss((t - tBb + .2) / 1.4); [-1, 1].forEach(d => { const cy = D4[1] + d * 125 * u, ry = 125 * u, rx = 105 * u; if (rx < 1) return; const bg = g.createRadialGradient(D4[0], cy, 0, D4[0], cy, rx * 1.2); bg.addColorStop(0, rgba([200, 120, 230], .12 * a)); bg.addColorStop(1, rgba([200, 120, 230], .5 * a)); g.fillStyle = bg; g.beginPath(); g.ellipse(D4[0], cy, rx, ry, 0, 0, TAU); g.fill(); }); });
tl.draw(P, [W.line(D4[0] - 390, D4[1], D4[0] + 390, D4[1], { w: 5, bow: 0 })], wd('l4', 'happened') - .1, { by: wd('l4', 'before', 1, true) });
tl.draw(O, [ellipse(D4[0], D4[1] - 125, 105, 125, { w: 6, color: INK.orange }), ellipse(D4[0], D4[1] + 125, 105, 125, { w: 6, color: INK.orange })], tBb + .3, { by: wd('l4', 'see', 1, true) });
tl.draw(P, T('23,000 LIGHT YEARS TALL', 2000, 860, { h: 28, align: 'center', w: 5 }), wd('l4', 'still') - .1, { by: wd('l4', 'today', 1, true) + .2 });
tl.cue(tBb, 'chime', {});
tl.draw(O2, T('FERMI BUBBLES', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tBb - .1, { by: wd('l4', 'see', 1, true) + .2 });
tl.draw(B, T('A FEW MILLION YEARS AGO', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l4', 'few') - .1, { by: wd('l4', 'ago', 1, true) + .3 });

// ═════════ SCENE E — would it hurt us? most likely not, we are far enough away (22.65–27.01)
wipe(22.8);
const E5 = [2250, 1110], Q5 = [1660, 1110];
tl.draw(P2, T('WOULD IT HURT US?', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'Would') - .05, { by: wd('l5', 'us', 1, true) + .2 });
earthFX(() => E5, 90, 22.75, 27.2);
GLOW.push((g, t) => { const a = fa(t, 22.75, 27.2); if (a <= 0) return; radial(g, ...Q5, 80, [[0, rgba([255, 250, 235], .95 * a)], [1, rgba([255, 200, 130], 0)]]); });
tl.draw(O, [W.line(E5[0] - 40, E5[1] - 150, E5[0] - 10, E5[1] - 115, { w: 8, bow: 0 }), W.line(E5[0] - 10, E5[1] - 115, E5[0] + 50, E5[1] - 190, { w: 8, bow: 0 })], wd('l5', 'not') - .1, { by: wd('l5', 'not', 1, true) + .1 });
tl.cue(wd('l5', 'not'), 'ding', {});
tl.draw(O2, T('MOST LIKELY NOT', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l5', 'Most') - .1, { by: wd('l5', 'not', 1, true) + .3 });
tl.draw(B, T('WE ARE FAR ENOUGH AWAY', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l5', 'far') - .1, { by: wd('l5', 'safe', 1, true) + .2 });

// ═════════ SCENE F — it can't wake up tonight, needs a huge meal… but picture it → back (27.01–31.51)
wipe(27.16);
const tBu = wd('l6', 'But');
tempText(O2, 'NEEDS A HUGE MEAL FIRST', 2000, 1110, 50, wd('l6', 'needs') - .1, wd('l6', 'first', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
loopScene(DUR, tBu, 1e9, () => .25);
tl.cue(tBu, 'glow', { dur: 1 });
smallTitle('WHAT IF THE MILKY WAY', 'BLACK HOLE WOKE UP?', wd('l6', 'picture') - .2, DUR - .25);
