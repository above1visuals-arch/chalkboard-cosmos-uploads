nebula(t => t > 2.8 && t < 31.1 ? .4 : .8);
// painted bubble universe: soft body, iridescent rim, highlight, tiny galaxies drifting inside (periodic in t-off → loop-safe)
const bubbleFX = (pos, R, col, tin, tout, off = 0, seed = 73, k = () => 1) => { const RR = mulberry(seed), G = Array.from({ length: 22 }, () => ({ u: Math.sqrt(RR()) * .8, th: RR() * TAU, s: 3 + RR() * 5, sp: (RR() - .5) * .25 }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout) * k(t); if (a <= 0) return; const [x, y] = pos(t);
    radial(g, x, y, R * 1.25, [[.7, rgba(col, .0)], [.86, rgba(col, .22 * a)], [1, rgba(col, 0)]]);
    radial(g, x, y, R, [[0, rgba(col, .05 * a)], [.75, rgba(col, .1 * a)], [.96, rgba(col, .3 * a)], [1, rgba(col, 0)]]);
    g.save(); g.globalAlpha = a; const rim = g.createLinearGradient(x - R, y - R, x + R, y + R); rim.addColorStop(0, 'rgba(150,230,255,.85)'); rim.addColorStop(.35, 'rgba(255,170,230,.75)'); rim.addColorStop(.7, 'rgba(255,230,140,.7)'); rim.addColorStop(1, 'rgba(140,255,200,.75)');
    g.strokeStyle = rim; g.lineWidth = Math.max(4, R * .028); g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(5, R * .045); g.lineCap = 'round'; g.beginPath(); g.arc(x, y, R * .8, -2.6, -1.9); g.stroke(); g.restore(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout) * k(t); if (a <= 0) return; const [x, y] = pos(t), q = t - off;
    G.forEach(({ u, th, s, sp }) => { const an = th + q * sp, px = x + Math.cos(an) * u * R, py = y + Math.sin(an) * u * R; radial(g, px, py, s * 2.2 * R / 230, [[0, rgba([240, 240, 255], .85 * a)], [1, rgba([200, 210, 255], 0)]]); }); }); };
// painted CMB map: mottled oval of warm/cool patches; optional bruise disk at (bx,by); scan(t) 0..1 = scanning line
const CM = [2000, 1080], CRX = 420, CRY = 230, BR = [2130, 1030];
const cmbFX = (tin, tout, bruise = () => 0, scan = () => -1) => { const RR = mulberry(380), PT = Array.from({ length: 140 }, () => ({ x: (RR() * 2 - 1), y: (RR() * 2 - 1), r: .05 + RR() * .1, c: RR() < .5 ? [235, 140, 60] : [70, 120, 220], al: .25 + RR() * .4 }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = CM; g.save(); g.globalAlpha = a;
    g.beginPath(); g.ellipse(x, y, CRX, CRY, 0, 0, TAU); g.fillStyle = 'rgba(150,110,120,.55)'; g.fill(); g.clip();
    PT.forEach(({ x: px, y: py, r, c, al }) => radial(g, x + px * CRX, y + py * CRY, r * CRX, [[0, rgba(c, al)], [1, rgba(c, 0)]]));
    const b = bruise(t); if (b > 0) { radial(g, BR[0], BR[1], 95, [[0, rgba([120, 200, 255], .55 * b)], [.85, rgba([120, 200, 255], .45 * b)], [1, rgba([120, 200, 255], 0)]]); g.strokeStyle = rgba([210, 240, 255], .6 * b); g.lineWidth = 4; g.beginPath(); g.arc(BR[0], BR[1], 88, 0, TAU); g.stroke(); }
    const s = scan(t); if (s >= 0 && s <= 1) { const sx = x - CRX + s * 2 * CRX; const lg = g.createLinearGradient(sx - 60, 0, sx + 8, 0); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(255,255,255,.5)'); g.fillStyle = lg; g.fillRect(sx - 60, y - CRY, 68, 2 * CRY); }
    g.restore(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, CRX, CRY, 0, 0, TAU); g.stroke(); g.globalAlpha = 1; }); };
const US = [1830, 1160], THEM = [2250, 990];
const loopScene = (off, tin, tout) => { bubbleFX(() => US, 230, [120, 190, 255], tin, tout, off, 7);
  bubbleFX(t => [THEM[0] + 18 * Math.sin((t - off) * 1.3), THEM[1] - 10 * Math.sin((t - off) * 1.3)], 180, [255, 140, 210], tin, tout, off, 31); };

// ═════════ SCENE A — our bubble with a pink neighbor bobbing right next to it (0–2.78)
bigTitle('WHAT IF ANOTHER UNIVERSE', 'CRASHED INTO OURS?', -1);
loopScene(0, -1, 3.05);
tl.cue(0, 'hum', { dur: 2.4 }); tl.cue(wd('l1', 'crashed'), 'glow', { dur: 1 });

// ═════════ SCENE B — a boiling sea of bubbles, one of them is us (2.78–8.76)
wipe(2.93);
const tSea = wd('l2', 'sea');
bubbleFX(() => [1880, 1120], 150, [120, 190, 255], wd('l2', 'one') - .2, 9.0, 0, 7);
const SEA = [[2230, 930, 95, [255, 140, 210]], [2300, 1240, 120, [255, 200, 120]], [1650, 900, 70, [140, 255, 200]], [2080, 1340, 60, [200, 150, 255]], [1640, 1330, 85, [255, 170, 140]], [2400, 1050, 50, [150, 220, 255]], [2050, 830, 45, [255, 230, 150]]];
SEA.forEach(([x, y, r, c], i) => { const t0 = wd('l2', 'boiling') - .2 + i * .22; bubbleFX(t => [x, y - 10 * Math.sin(t * 1.4 + i)], r, c, t0, 9.0, 0, 40 + i, t => .4 + .6 * ss((t - t0) / .5)); });
tl.cue(wd('l2', 'boiling'), 'pebbles', { dur: 1.6 });
tl.draw(P2, T('ETERNAL INFLATION', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l2', 'Some') - .05, { by: wd('l2', 'think', 1, true) + .4 });
tl.draw(O, [W.line(1880, 1320, 1880, 1420, { w: 6, bow: 0, color: INK.orange }), W.line(1880, 1300, 1850, 1340, { w: 6, bow: 0, color: INK.orange }), W.line(1880, 1300, 1910, 1340, { w: 6, bow: 0, color: INK.orange })], wd('l2', 'bubble') - .1, { by: wd('l2', 'bubble', 1, true) + .2 });
tl.draw(B, T('US', 1880, 1200, { h: 40, align: 'center', w: 6 }), wd('l2', 'one') - .05, { by: wd('l2', 'bubble', 1, true) + .1 });
tl.draw(O2, T('A SEA OF BUBBLE UNIVERSES', 2000, 1500, { h: 50, align: 'center', w: 8, maxW: 880 }), tSea - .2, { by: wd('l2', 'universes', 1, true) + .2 });
tl.draw(B, T('AN IDEA, NOT PROVEN', 2000, 1585, { h: 36, align: 'center', w: 6, maxW: 880 }), wd('l2', 'universes') - .1, { by: 8.5 });

// ═════════ SCENE C — a neighbor's wall slams in at nearly light speed and eats part of us (8.76–18.37)
wipe(8.91);
const tRa = wd('l3', 'race'), tEat = wd('l3', 'eat');
const UC = [1800, 1110], UR = 250;
const nx = t => lerp(2720, 2230, ss((t - wd('l3', 'hit') + .4) / 1.3)) - 140 * ss((t - tEat + .2) / 1.4);
bubbleFX(() => UC, UR, [120, 190, 255], 8.85, 18.55, 0, 7);
bubbleFX(t => [nx(t), 1090], 260, [255, 120, 160], wd('l3', 'neighbor') - .2, 18.55, 0, 31);
PAINT.push((g, t) => { const a = fa(t, tEat - .1, 18.55, .8) ; if (a <= 0) return; g.save(); g.beginPath(); g.arc(UC[0], UC[1], UR, 0, TAU); g.clip();
  radial(g, nx(t), 1090, 300, [[0, rgba([255, 60, 60], .55 * a)], [.85, rgba([255, 60, 60], .45 * a)], [1, rgba([255, 60, 60], 0)]]); g.restore(); });
tl.cue(wd('l3', 'hit'), 'thunk', {});
tl.draw(P2, T('BUBBLE COLLISION', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l3', 'If') - .05, { by: wd('l3', 'us', 1, true) + .3 });
tl.draw(B, T('OUR UNIVERSE', UC[0] - 40, 1400, { h: 32, align: 'center', w: 5 }), wd('l3', 'its') - .1, { by: wd('l3', 'wall', 1, true) + .2 });
const SPD = [0, 1, 2].map(i => W.line(2380, 900 + i * 60, 2470, 900 + i * 60, { w: 5, bow: 0 }));
place(SPD, t => ({ x: nx(t) - 2230, y: 0 }));
until(SPD, tEat);
tl.draw(P, SPD, tRa - .05, { by: tRa + .5 });
tl.cue(tRa, 'whip', { dur: .6 });
tl.draw(O2, T('WALL AT NEARLY LIGHT SPEED', 2000, 1500, { h: 48, align: 'center', w: 8, maxW: 880 }), wd('l3', 'race') - .1, { by: wd('l3', 'light', 1, true) + .2 });
tl.draw(B, T('DEPENDS ON ITS ENERGY', 2000, 800, { h: 34, align: 'center', w: 5, maxW: 800 }), wd('l3', 'Depending') - .05, { by: wd('l3', 'energy', 1, true) + .2 });
tl.draw(RD, T('IT COULD EAT A HUGE CHUNK', 2000, 1585, { h: 42, align: 'center', w: 7, maxW: 880 }), tEat - .4, { by: wd('l3', 'universe', 1, true) + .2 });
tl.cue(tEat, 'boom', {});

// ═════════ SCENE D — the oldest light, with a round bruise (18.37–24.42)
wipe(18.52);
const tBr = wd('l4', 'bruise'), tRo = wd('l4', 'round');
cmbFX(18.45, 30.95, t => ss((t - tBr + .2) / .8) * (1 - ss((t - 24.3) / .5)));
tl.draw(P2, T('A BRUISE IN THE SKY?', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l4', 'But') - .05, { by: wd('l4', 'bruise', 1, true) + .3 });
tl.cue(tBr, 'chime', {});
const RING = [ellipse(BR[0], BR[1], 112, 112, { w: 7, color: INK.orange })]; until(RING, 24.5);
tl.draw(O, RING, tRo - .05, { by: wd('l4', 'patch', 1, true) + .2 });
tl.draw(O2, T('THE OLDEST LIGHT', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l4', 'oldest') - .3, { by: wd('l4', 'sky', 1, true) + .2 });
tl.draw(B, T('380,000 YEARS AFTER THE BIG BANG', 2000, 1530, { h: 36, align: 'center', w: 6, maxW: 880 }), wd('l4', 'light') - .1, { by: 24.2 });
tl.draw(P, T('COSMIC MICROWAVE BACKGROUND', 2000, 1360, { h: 28, align: 'center', w: 4, maxW: 800 }), wd('l4', 'A') - .05, { by: wd('l4', 'patch', 1, true) + .1 });

// ═════════ SCENE E — the baby picture gets scanned for circles; nothing confirmed (24.42–30.85)
wipe(24.57);
const tSc = wd('l5', 'scanned'), tNo = wd('l5', 'nothing');
PAINT.push((g, t) => { const s = (t - tSc) / 3.2; if (s < 0 || s > 1 || t > 30.9) return; const [x, y] = CM, sx = x - CRX + s * 2 * CRX; g.save(); g.beginPath(); g.ellipse(x, y, CRX, CRY, 0, 0, TAU); g.clip();
  const lg = g.createLinearGradient(sx - 70, 0, sx + 8, 0); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(255,255,255,.55)'); g.fillStyle = lg; g.fillRect(sx - 70, y - CRY, 78, 2 * CRY); g.restore(); });
tl.cue(tSc, 'tick', {});
const CIR = [[1760, 1010], [1930, 1170], [2290, 1120]].map(([x, y]) => ellipse(x, y, 55, 55, { w: 6, color: INK.white }));
CIR.forEach((c, i) => { until([c], tNo + .1 + i * .15); });
tl.draw(P, CIR, wd('l5', 'circles') - .3, { by: wd('l5', 'circles', 1, true) + .4 });
tl.draw(P2, T('SEARCHING THE BABY PICTURE', 2000, 710, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l5', 'So') - .05, { by: wd('l5', 'universe', 1, true) + .2 });
tl.draw(B, T('WMAP DATA  2011 AND 2013', 2000, 800, { h: 32, align: 'center', w: 5, maxW: 800 }), wd('l5', 'astronomers') - .05, { by: wd('l5', 'picture', 1, true) + .2 });
tl.draw(O2, T('LOOKING FOR CIRCLES', 2000, 1440, { h: 54, align: 'center', w: 9, maxW: 880 }), wd('l5', 'for') - .2, { by: wd('l5', 'circles', 1, true) + .3 });
tl.draw(RD, T('NOTHING CONFIRMED', 2000, 1530, { h: 52, align: 'center', w: 8, maxW: 880 }), tNo - .4, { by: wd('l5', 'confirm', 1, true) + .3 });
tl.cue(tNo, 'puff', {});

// ═════════ SCENE F — no crash yet, maybe no bubbles at all… imagine → back to the loop (30.85–35.89)
wipe(31.0);
const tBu = wd('l6', 'But');
tempText(O2, 'NO CRASH YET', 2000, 1060, 60, wd('l6', 'no') - .05, wd('l6', 'yet', 1, true) + .2, tBu - .05);
tempText(B, 'MAYBE NO OTHER BUBBLES', 2000, 1170, 44, wd('l6', 'maybe') - .1, wd('l6', 'bubbles', 1, true) + .1, tBu - .05);
tempText(P, 'AT ALL', 2000, 1250, 44, wd('l6', 'at') - .05, wd('l6', 'all', 1, true) + .2, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
loopScene(DUR, tBu, 1e9);
tl.cue(tBu, 'glow', { dur: 1 });
smallTitle('WHAT IF ANOTHER UNIVERSE', 'CRASHED INTO OURS?', wd('l6', 'imagine') - .1, DUR - .25);
