nebula(t => t > 16.9 && t < 24.2 ? .45 : .8);
// an "invisible" lone black hole: dark shadow + thin lensing ring + background stars smeared into arcs around it
const rogueFX = (pos, r, tin, tout, off = 0) => { const RR = mulberry(69), AR = Array.from({ length: 7 }, () => ({ th: RR() * TAU, d: 1.5 + RR() * 1.2, L: .25 + RR() * .4, c: RR() < .4 ? [255, 215, 170] : [190, 215, 255] }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t);
    radial(g, x, y, r * 2.6, [[0, rgba([0, 0, 0], .95 * a)], [.38, rgba([2, 2, 6], .9 * a)], [.55, rgba([20, 25, 45], .35 * a)], [1, rgba([20, 25, 45], 0)]]); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t), q = t - off;
    g.strokeStyle = rgba([210, 225, 255], (.55 + .2 * Math.sin(q * 2.2)) * a); g.lineWidth = 3; g.beginPath(); g.arc(x, y, r * 1.05, 0, TAU); g.stroke();
    radial(g, x, y, r * 1.4, [[.7, rgba([150, 180, 255], 0)], [.76, rgba([150, 180, 255], .18 * a)], [1, rgba([150, 180, 255], 0)]]);
    AR.forEach(({ th, d, L, c }) => { const th0 = th + q * .25; g.strokeStyle = rgba(c, .8 * a); g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r * d, th0, th0 + L); g.stroke(); }); }); };
const RC = [2000, 1110], RE = [2330, 1360];
const loopScene = (off, tin, tout) => { rogueFX(t => [RC[0] - 40 * Math.sin((t - off) * .5), RC[1] + 15 * Math.cos((t - off) * .5)], 95, tin, tout, off); earthFX(() => RE, 42, tin, tout); };

// ═════════ SCENE A — a dark black hole drifting near a little Earth (0–3.68)
bigTitle('WHAT IF A BLACK HOLE', 'WAS DRIFTING TOWARD US?', -1);
loopScene(0, -1, 3.94);
tl.cue(0, 'hum', { dur: 3 }); tl.cue(wd('l1', 'invisible'), 'glow', { dur: 1 });

// ═════════ SCENE B — we found one, wandering alone, almost 30 quadrillion miles away (3.68–10.25)
wipe(3.83);
const B2 = [2250, 1080], E2 = [1680, 1150];
rogueFX(t => [B2[0] + 25 * Math.sin(t * .6), B2[1]], 55, 3.8, 10.4);
earthFX(() => E2, 40, wd('l2', 'almost') - .2, 10.4);
tl.draw(P2, T('WANDERING ALONE', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'wandering') - .1, { by: wd('l2', 'alone', 1, true) + .2 });
tl.draw(B, [W.dashed([[B2[0] - 260, B2[1] + 190], [B2[0] - 90, B2[1] + 60]], { w: 4, dash: 14, gap: 10, color: INK.blue }), ...T('FIRST ONE FOUND', B2[0], 1240, { h: 30, align: 'center', w: 5 })], wd('l2', 'found') - .1, { by: wd('l2', 'one', 1, true) + .4 });
tl.draw(P, [W.dashed([[E2[0] + 60, E2[1] - 20], [B2[0] - 80, B2[1] + 5]], { w: 4, dash: 14, gap: 10, color: INK.white }), ...T('5,000 LIGHT YEARS', 1965, 1065, { h: 28, align: 'center', w: 5 })], wd('l2', 'almost') - .1, { by: wd('l2', 'away', 1, true) });
tl.draw(O2, T('30 QUADRILLION MILES', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), wd('l2', 'thirty') - .2, { by: wd('l2', 'away', 1, true) });
tl.draw(B, T('FROM EARTH', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l2', 'miles') - .1, { by: wd('l2', 'away', 1, true) + .2 });
tl.cue(wd('l2', 'found'), 'ding', {}); tl.cue(wd('l2', 'quadrillion'), 'thunk', {});

// ═════════ SCENE C — seven Suns heavy, over 100,000 mph (10.25–16.88)
wipe(10.4);
const tSv = wd('l3', 'seven'), tRa = wd('l3', 'races');
tl.draw(P2, T('7 SUNS HEAVY', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), tSv - .1, { by: wd('l3', 'Sun', 1, true) + .2 });
for (let i = 0; i < 7; i++) { const x0 = 1640 + i * 120; sunFX(() => [x0, 900], 34, tSv + i * .12, tRa); }
rogueFX(t => [lerp(1650, 2380, ss((t - tRa) / 2.8)), 1150], 60, tRa - .25, 17.05);
tl.draw(P, [W.line(1560, 1240, 1760, 1240, { w: 5, bow: 0 }), W.line(1600, 1280, 1820, 1280, { w: 5, bow: 0 }), W.line(1580, 1200, 1700, 1200, { w: 5, bow: 0 })], tRa + .2, { by: wd('l3', 'space', 1, true) + .3 });
tl.cue(tRa, 'whip', { dur: .5 });
tl.draw(O2, T('OVER 100,000 MPH', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l3', 'over') - .1, { by: wd('l3', 'hour', 1, true) });
tl.draw(B, T('7 × THE MASS OF THE SUN', 2000, 1050, { h: 40, align: 'center', w: 6, maxW: 880 }).map(s => (until([s], tRa - .1), s)), wd('l3', 'heavier') - .1, { by: wd('l3', 'Sun', 1, true) + .3 });

// ═════════ SCENE D — it bent the light of a star behind it; the star glowed brighter for ~9 months (16.88–24.06)
wipe(17.03);
const S4 = [2000, 960], tBe = wd('l4', 'bent'), tGl = wd('l4', 'glowed');
const pass = t => ss((t - tBe + .3) / 5.2);
rogueFX(t => [lerp(1640, 2360, pass(t)), S4[1] + 30], 55, 17, 24.2);
const kS = t => 1 + 1.6 * Math.exp(-(((lerp(1640, 2360, pass(t)) - S4[0]) / 150) ** 2));
sunFX(() => S4, 18, 17, 24.2, { k: kS, c1: [255, 245, 220], c2: [180, 200, 255] });
tl.draw(P2, T('IT BENT STARLIGHT', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l4', 'spotted') - .1, { by: wd('l4', 'light', 1, true) + .2 });
// light curve: flat, a bump, flat
const LC = Array.from({ length: 40 }, (_, i) => { const x = 1620 + i * 20, u = (x - 2000) / 140; return [x, 1300 - 120 * Math.exp(-u * u)]; });
tl.draw(P, [W.line(1600, 1320, 2420, 1320, { w: 4, bow: 0 }), ...T('BRIGHTNESS', 1700, 1180, { h: 26, align: 'center', w: 4 })], tGl - .6, { by: tGl - .1 });
tl.draw(O, [W.curve(LC, { w: 7, color: INK.orange })], tGl - .1, { by: wd('l4', 'months', 1, true) });
tl.cue(tGl, 'chime', {});
tl.draw(O2, T('THE STAR BRIGHTENED', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), tGl - .1, { by: wd('l4', 'brighter', 1, true) + .4 });
tl.draw(B, T('FOR ABOUT 270 DAYS', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l4', 'about') - .1, { by: wd('l4', 'months', 1, true) + .3 });

// ═════════ SCENE E — maybe a hundred million more, hiding in our galaxy (24.06–27.93)
wipe(24.21);
const tMi = wd('l5', 'million');
const DOTS = (() => { const R = mulberry(5); return Array.from({ length: 34 }, (_, i) => { const th = R() * TAU, rr = Math.sqrt(R()); return [2000 + Math.cos(th) * 400 * rr, 1080 + Math.sin(th) * 230 * rr, .15 * i / 34]; }); })();
PAINT.push((g, t) => { const a = fa(t, 24.15, 28.1); if (a <= 0) return; radial(g, 2000, 1080, 450, [[0, rgba([230, 215, 255], .3 * a)], [.5, rgba([140, 130, 230], .14 * a)], [1, rgba([100, 100, 220], 0)]]);
  DOTS.forEach(([x, y, d]) => { const b = fa(t, tMi - .3 + d * 8, 28.1, .3); if (b <= 0) return; radial(g, x, y, 22, [[0, rgba([0, 0, 0], .95 * b * a)], [.55, rgba([0, 0, 0], .8 * b * a)], [1, rgba([0, 0, 0], 0)]]); }); });
GLOW.push((g, t) => { const a = fa(t, 24.15, 28.1); if (a <= 0) return; DOTS.forEach(([x, y, d]) => { const b = fa(t, tMi - .3 + d * 8, 28.1, .3); if (b <= 0) return; g.strokeStyle = rgba([200, 220, 255], .6 * a * b); g.lineWidth = 2; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.stroke(); }); });
tl.draw(P2, T('MORE OUT THERE?', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'And') - .05, { by: wd('l5', 'more', 1, true) + .2 });
tl.draw(O2, T('MAYBE 100 MILLION', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tMi - .3, { by: wd('l5', 'more', 1, true) + .4 });
tl.draw(B, T('IN THE MILKY WAY', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l5', 'hiding') - .1, { by: wd('l5', 'galaxy', 1, true) + .2 });
tl.cue(tMi, 'pebbles', { dur: 1.4 });

// ═════════ SCENE F — space is empty, a close visit is very unlikely… but picture it → back (27.93–32.69)
wipe(28.08);
const tBu = wd('l6', 'But');
tempText(O2, 'A CLOSE VISIT?', 2000, 1060, 56, wd('l6', 'close') - .2, wd('l6', 'visit', 1, true) + .2, tBu - .05);
tempText(B, 'VERY UNLIKELY', 2000, 1170, 50, wd('l6', 'very') - .1, wd('l6', 'unlikely', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
loopScene(DUR, tBu, 1e9);
tl.cue(tBu, 'glow', { dur: 1 });
smallTitle('WHAT IF A BLACK HOLE', 'WAS DRIFTING TOWARD US?', wd('l6', 'picture') - .2, DUR - .25);
