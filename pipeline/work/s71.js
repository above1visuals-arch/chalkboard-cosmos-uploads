nebula(t => t > 8.6 && t < 26.2 ? .45 : .8);
// painted spiral galaxy: glowing core + two arms of star dots; rotates with (t-off) → loop-safe
const galaxyFX = (pos, R, tilt, ang, col, tin, tout, off = 0, seed = 71, spin = .12) => { const RR = mulberry(seed), N = 150, ST = Array.from({ length: N }, (_, i) => ({ arm: i % 2, u: Math.sqrt(RR()), j: (RR() - .5) * .5, s: 3 + RR() * 5, w: RR() }));
  const xy = (x, y, r, th) => { const px = r * Math.cos(th), py = r * Math.sin(th) * tilt; return [x + px * Math.cos(ang) - py * Math.sin(ang), y + px * Math.sin(ang) + py * Math.cos(ang)]; };
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t);
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(1, tilt); radial(g, 0, 0, R * 1.15, [[0, rgba(col, .38 * a)], [.5, rgba(col, .14 * a)], [1, rgba(col, 0)]]); g.restore(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t), q = t - off;
    ST.forEach(({ arm, u, j, s, w }) => { const th = arm * Math.PI + u * 4.2 + j - q * spin, [px, py] = xy(x, y, u * R, th); radial(g, px, py, s * 2, [[0, rgba(w < .7 ? [235, 240, 255] : [255, 205, 150], .9 * a)], [1, rgba([200, 210, 255], 0)]]); });
    radial(g, x, y, R * .28, [[0, rgba([255, 245, 220], .95 * a)], [.4, rgba([255, 215, 160], .5 * a)], [1, rgba([255, 190, 120], 0)]]); }); };
const MW = [1760, 1170], AN = [2250, 1000];
const loopScene = (off, tin, tout) => { galaxyFX(() => MW, 210, .42, -.25, [150, 170, 255], tin, tout, off, 7); galaxyFX(() => AN, 230, .34, .5, [220, 160, 255], tin, tout, off, 31); };

// ═════════ SCENE A — Andromeda looming next to the Milky Way (0–2.86)
bigTitle('WHAT IF ANOTHER GALAXY', 'CRASHED INTO OURS?', -1);
loopScene(0, -1, 3.12);
tl.cue(0, 'hum', { dur: 2.5 }); tl.cue(wd('l1', 'crashed'), 'glow', { dur: 1 });

// ═════════ SCENE B — Andromeda racing toward us at a quarter million mph (2.86–8.46)
wipe(3.01);
const tRa = wd('l2', 'racing');
const A2 = t => [lerp(2300, 2120, ss((t - tRa) / 4.5)), 1060];
galaxyFX(() => [1700, 1080], 110, .42, -.2, [150, 170, 255], 2.95, 8.65, 0, 7);
galaxyFX(A2, 170, .36, .45, [220, 160, 255], wd('l2', 'Andromeda') - .3, 8.65, 0, 31);
tl.draw(P2, T('ANDROMEDA', 2000, 710, { h: 66, align: 'center', w: 10, maxW: 880 }), wd('l2', 'Andromeda') - .05, { by: wd('l2', 'Andromeda', 1, true) + .3 });
tl.draw(B, T('MILKY WAY', 1700, 1230, { h: 30, align: 'center', w: 5 }), wd('l2', 'Our') - .05, { by: wd('l2', 'neighbor', 1, true) + .1 });
tl.draw(P, [W.line(2040, 1060, 1850, 1060, { w: 6, bow: 0 }), W.line(1850, 1060, 1885, 1035, { w: 6, bow: 0 }), W.line(1850, 1060, 1885, 1085, { w: 6, bow: 0 })], tRa, { by: wd('l2', 'us', 1, true) + .2 });
tl.cue(tRa, 'whip', { dur: .6 });
tl.draw(B, T('15 QUINTILLION MILES AWAY', 2000, 880, { h: 30, align: 'center', w: 5, maxW: 800 }), wd('l2', 'is') - .1, { by: wd('l2', 'toward', 1, true) + .2 });
tl.draw(O2, T('250,000 MPH', 2000, 1440, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'quarter') - .1, { by: wd('l2', 'hour', 1, true) + .2 });
tl.draw(B, T('HEADED OUR WAY', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l2', 'miles') - .1, { by: 8.2 });

// ═════════ SCENE C — a trillion stars, but they almost never hit (8.46–14.9)
wipe(8.61);
const tTr = wd('l3', 'trillion'), tBu3 = wd('l3', 'But');
const DOT = (() => { const R = mulberry(9); return Array.from({ length: 110 }, () => [1580 + R() * 840, 870 + R() * 520, R()]); })();
GLOW.push((g, t) => { const a = fa(t, tTr - .3, tBu3 + .2, .3); if (a <= 0) return; DOT.forEach(([x, y, d]) => { const b = ss((t - tTr + .3 - d * .8) / .3); if (b <= 0) return; radial(g, x, y, 10, [[0, rgba([240, 240, 255], .9 * a * b)], [1, rgba([200, 210, 255], 0)]]); }); });
tl.cue(tTr, 'pebbles', { dur: 1.2 });
// two lone stars sliding past each other, far apart
const tFa = wd('l3', 'far'), sA = t => [lerp(1600, 2400, ss((t - tFa + .2) / 3.2)), 1000], sB = t => [lerp(2400, 1600, ss((t - tFa + .2) / 3.2)), 1270];
sunFX(sA, 26, tBu3, 15.05); sunFX(sB, 22, tBu3, 15.05, { c1: [200, 220, 255], c2: [120, 160, 255] });
tl.draw(P, [W.dashed([[1590, 1000], [2410, 1000]], { w: 4, dash: 16, gap: 12, color: INK.white }), W.dashed([[2410, 1270], [1590, 1270]], { w: 4, dash: 16, gap: 12, color: INK.white })], tBu3 + .1, { by: wd('l3', 'apart', 1, true) });
tl.draw(B, [W.line(2000, 1040, 2000, 1230, { w: 4, bow: 0 }), ...T('HUGE GAP', 2110, 1135, { h: 28, align: 'center', w: 4 })], wd('l3', 'apart') - .2, { by: wd('l3', 'none', 1, true) });
tl.draw(P2, T('A TRILLION STARS', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l3', 'holds') - .05, { by: wd('l3', 'stars', 1, true) + .3 });
tl.draw(O2, T('STARS ALMOST NEVER HIT', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), wd('l3', 'almost') - .1, { by: wd('l3', 'hit', 1, true) + .3 });
tl.cue(wd('l3', 'none'), 'ding', {});

// ═════════ SCENE D — the Sun flung far out; the sky blazes with new stars (14.9–20.18)
wipe(15.05);
const tFl = wd('l4', 'flung'), tBl = wd('l4', 'blazes');
galaxyFX(() => [2000, 1100], 260, .5, .1, [210, 170, 255], 15, 20.35, 0, 44, .08);
const sunPath = u => [lerp(2060, 2380, u), 1120 - 180 * Math.sin(u * Math.PI * .6)];
sunFX(t => sunPath(ss((t - tFl + .1) / 1.6)), 16, wd('l4', 'Sun') - .2, 20.35);
tl.draw(P, [W.dashed(Array.from({ length: 12 }, (_, i) => sunPath(i / 11)), { w: 4, dash: 14, gap: 10, color: INK.white })], tFl, { by: tFl + 1.2 });
tl.draw(B, T('THE SUN', 2380, 1020, { h: 28, align: 'center', w: 4 }), tFl + 1, { by: wd('l4', 'while', 1, true) + .3 });
tl.cue(tFl, 'whip', { dur: .5 });
const KN = (() => { const R = mulberry(12); return Array.from({ length: 18 }, () => [1640 + R() * 720, 900 + R() * 420, R()]); })();
GLOW.push((g, t) => { const a = fa(t, tBl - .2, 20.35, .4); if (a <= 0) return; KN.forEach(([x, y, d]) => { const b = ss((t - tBl - d * 1.2) / .3) * (.7 + .3 * Math.sin(t * 5 + d * 9)); if (b <= 0) return;
  radial(g, x, y, 34, [[0, rgba([255, 230, 250], .95 * a * b)], [.35, rgba([255, 120, 200], .5 * a * b)], [1, rgba([255, 90, 180], 0)]]); }); });
tl.cue(tBl, 'shower', { dur: 1.2 });
tl.draw(P2, T('OUR SUN GETS FLUNG', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l4', 'Our') - .05, { by: wd('l4', 'out', 1, true) + .3 });
tl.draw(O2, T('A SKY ON FIRE', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tBl - .1, { by: wd('l4', 'stars', 1, true) + .3 });
tl.draw(B, T('WITH BRAND NEW STARS', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l4', 'brand') - .1, { by: 20.0 });

// ═════════ SCENE E — two giant black holes spiral together and merge (20.18–26.0)
wipe(20.33);
const tSp = wd('l5', 'spiral'), tMe = wd('l5', 'merge'), BC = [2000, 1110];
const orb = (s, t) => { const u = ss((t - tSp + 1) / (tMe - tSp + 1)), r = lerp(260, 0, u), th = s * Math.PI + (t - 20) * (1.2 + 5 * u * u); return [BC[0] + r * Math.cos(th), BC[1] + r * Math.sin(th) * .45]; };
bhFX(0, 0, 22, wd('l5', 'two') - .2, tMe + .15, 0, t => orb(0, t), { disk: 3.2 });
bhFX(0, 0, 34, wd('l5', 'two') - .2, tMe + .15, 0, t => orb(1, t), { disk: 3.2 });
bhFX(BC[0], BC[1], 50, tMe, 26.15, 0, null, { disk: 4 });
GLOW.push((g, t) => { const a = fa(t, tMe, 26.15, .1); if (a <= 0) return; for (let k = 0; k < 4; k++) { const u = ((t - tMe) * .5 + k / 4) % 1; g.strokeStyle = rgba([200, 220, 255], .55 * a * (1 - u)); g.lineWidth = 4; g.beginPath(); g.ellipse(BC[0], BC[1], 80 + u * 360, (80 + u * 360) * .45, 0, 0, TAU); g.stroke(); } });
tl.cue(tMe, 'boom', {});
tl.draw(P2, T('TWO GIANT BLACK HOLES', 2000, 710, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l5', 'center') - .05, { by: wd('l5', 'holes', 1, true) + .3 });
tl.draw(P, T('OURS  4 MILLION SUNS', 2000, 860, { h: 28, align: 'center', w: 4, maxW: 700 }).map(s => (until([s], tMe), s)), wd('l5', 'black') - .1, { by: wd('l5', 'spiral', 1, true) });
tl.draw(B, T('THEIRS  100 MILLION OR MORE', 2000, 1350, { h: 28, align: 'center', w: 4, maxW: 700 }).map(s => (until([s], tMe), s)), wd('l5', 'holes') - .1, { by: wd('l5', 'together', 1, true) });
tl.draw(O2, T('ONE MONSTER', 2000, 1440, { h: 62, align: 'center', w: 9, maxW: 880 }), tMe - .05, { by: wd('l5', 'monster', 1, true) + .3 });
tl.draw(B, T('MERGED INTO ONE', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), tMe + .2, { by: 25.8 });

// ═════════ SCENE F — only a coin flip in ten billion years… so, imagine it → back (26.0–31.45)
wipe(26.15);
const tSo = wd('l6', 'So');
tempText(O2, 'A COIN FLIP', 2000, 1060, 60, wd('l6', 'coin') - .2, wd('l6', 'flip', 1, true) + .2, tSo - .05);
tempText(B, '50 PERCENT IN 10 BILLION YEARS', 2000, 1170, 40, wd('l6', 'over') - .15, wd('l6', 'years', 1, true) + .2, tSo - .05);
tempText(P, 'NEW HUBBLE AND GAIA DATA', 2000, 950, 32, wd('l6', 'measurements') - .05, wd('l6', 'say', 1, true) + .3, tSo - .05);
tl.cue(wd('l6', 'flip'), 'tap', {}); tl.cue(tSo - .05, 'puff', {});
loopScene(DUR, tSo, 1e9);
tl.cue(tSo, 'glow', { dur: 1 });
smallTitle('WHAT IF ANOTHER GALAXY', 'CRASHED INTO OURS?', wd('l6', 'imagine') - .3, DUR - .25);
