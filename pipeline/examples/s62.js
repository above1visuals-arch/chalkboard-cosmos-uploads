nebula(() => .75);
const DP = [1760, 1250], DR = -.62, PX = [2330, 900];
const dishL = () => [W.curve([[-95, -26], [-48, 8], [0, 20], [48, 8], [95, -26]], { w: 7, color: INK.white }), W.line(-95, -26, 0, -92, { w: 3, bow: 0, color: INK.white }), W.line(95, -26, 0, -92, { w: 3, bow: 0, color: INK.white }), W.circle(0, -96, 7, { w: 4, lap: .3, color: INK.orange })];
const standL = () => [W.line(DP[0], DP[1] + 10, DP[0] - 30, DP[1] + 150, { w: 6, bow: 0, color: INK.white }), W.line(DP[0], DP[1] + 10, DP[0] + 30, DP[1] + 150, { w: 6, bow: 0, color: INK.white }), W.line(1560, DP[1] + 150, 2440, DP[1] + 150, { w: 5, bow: 0, color: INK.white })];
const dish = (r = DR) => at(dishL(), ...DP, { r });
const wavesFX = (off, tin, tout, to = DP) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const dx = to[0] - PX[0], dy = to[1] - PX[1], D = Math.hypot(dx, dy), an = Math.atan2(dy, dx), ph = ((t - off) * 140) % 90; for (let r = ph; r < D - 30; r += 90) { if (r < 40) continue; g.strokeStyle = rgba([140, 255, 190], (.25 + .5 * (1 - r / D)) * a); g.lineWidth = 4; g.beginPath(); g.arc(...PX, r, an - .22, an + .22); g.stroke(); } });
const starP = (tin, tout) => sunFX(() => PX, 34, tin, tout, { c1: [255, 140, 110], c2: [210, 60, 45] });
const tTest = (s, x, y, h, pen, t0, t1) => tl.draw(pen, T(s, x, y, { h, align: 'center', w: Math.max(4, h / 7), maxW: 880 }), t0, { by: t1 });

// ═════════ SCENE A+B — a dish listening to the nearest star, waves coming in (0–11.62)
bigTitle('WHAT IF WE ALREADY CAUGHT', 'AN ALIEN SIGNAL?', -1);
starP(-1, 11.8); wavesFX(0, -1, 11.8);
const D1 = [...dish(), ...standL()]; until(D1, 11.77); tl.draw(GHOST, D1, -.9, { by: -.88 });
tl.cue(0, 'hum', { dur: 3.5 });
tTest('PARKES, AUSTRALIA', 1800, 1470, 36, B, wd('l2', 'telescope') - .1, wd('l2', 'Australia', 1, true) + .2);
tTest('PROXIMA CENTAURI', 2230, 990, 30, P, wd('l2', 'closest') - .2, wd('l2', 'star', 1, true) + .2);
tTest('SOMETHING STRANGE', 2000, 1560, 52, O2, wd('l2', 'picked') - .1, wd('l2', 'strange', 1, true) + .2);
tl.cue(wd('l2', 'strange'), 'ding', {});

// ═════════ SCENE C — one narrow tone: nature is broad, technology is narrow (11.62–18.34)
wipe(11.77);
tl.draw(P2, T('ONE NARROW TONE', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l3', 'narrow') - .1, { by: wd('l3', 'tone', 1, true) + .2 });
const R3 = mulberry(9), NZ = Array.from({ length: 70 }, (_, i) => { const x = lerp(1600, 2400, i / 69); return [x, 1260 - R3() * 30 - (Math.abs(x - 2000) < 8 ? 0 : 0)]; });
tl.draw(P, [W.line(1590, 1300, 2410, 1300, { w: 4, bow: 0 }), W.line(1590, 1300, 1590, 960, { w: 4, bow: 0 })], wd('l3', 'A') - .05, { by: wd('l3', 'single') + .2 });
tl.draw(B, [W.poly(NZ.flat(), { w: 3, color: INK.blue })], wd('l3', 'single'), { by: wd('l3', 'narrow') + .2 });
tl.draw(O, [W.poly([1985, 1265, 2000, 990, 2015, 1265], { w: 6, color: INK.orange })], wd('l3', 'narrow') - .05, { by: wd('l3', 'tone', 1, true) });
tl.draw(O, T('982 MHz', 2090, 990, { h: 30, align: 'left', w: 5 }), wd('l3', 'tone') - .1, { by: wd('l3', 'tone', 1, true) + .3 });
GLOW.push((g, t) => { const a = fa(t, wd('l3', 'tone'), 18.5); if (a <= 0) return; radial(g, 2000, 1000, 50, [[0, rgba([255, 200, 120], .6 * a * (.7 + .3 * Math.sin(t * 6)))], [1, rgba([255, 160, 80], 0)]]); });
tl.cue(wd('l3', 'tone'), 'chime', {});
tTest('NATURE: BROAD NOISE', 2000, 1440, 46, B, wd('l3', 'Nature') - .1, wd('l3', 'that', 1, true) + .1);
tTest('TECHNOLOGY: NARROW', 2000, 1540, 50, O2, wd('l3', 'Technology') - .15, wd('l3', 'does', 1, true) + .3);

// ═════════ SCENE D — the frequency drifted like a moving planet; it passed filter after filter (18.34–26.01)
wipe(18.49);
tl.draw(P2, T('IT EVEN DRIFTED', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l4', 'frequency') - .1, { by: wd('l4', 'drifted', 1, true) + .2 });
tl.draw(P, W.rect(1720, 900, 560, 380, { w: 5 }), wd('l4', 'Even') - .05, { by: wd('l4', 'its') + .1 });
tl.draw(P, [...T('TIME', 1680, 1090, { h: 26, align: 'center', w: 4 }), ...T('FREQUENCY', 2000, 1320, { h: 26, align: 'center', w: 4 })], wd('l4', 'its'), { by: wd('l4', 'frequency', 1, true) });
tl.draw(O, [W.line(1900, 920, 2080, 1260, { w: 7, bow: .02, color: INK.orange })], wd('l4', 'slowly') - .05, { by: wd('l4', 'drifted', 1, true) + .2 });
tTest('LIKE A MOVING PLANET', 2000, 1440, 50, O2, wd('l4', 'like') - .1, wd('l4', 'planet', 1, true) + .2);
const tFi = wd('l4', 'passed');
tl.draw(B, [0, 1, 2, 3].flatMap(i => { const x = 1730 + i * 180; return [W.line(x, 1540, x + 16, 1562, { w: 6, bow: 0 }), W.line(x + 16, 1562, x + 46, 1515, { w: 6, bow: 0 })]; }), tFi - .1, { by: wd('l4', 'filter', 2, true) + .1, minGap: .05, maxGap: .12 });
[0, 1, 2, 3].forEach(i => tl.cue(tFi + .25 + i * .22, 'tick', {}));

// ═════════ SCENE E — similar signals from other directions: interference from Earth (26.01–34.54)
wipe(26.16);
tl.draw(RD, T('THE TWIST', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l5', 'Then') - .05, { by: wd('l5', 'scientists', 1, true) + .3 });
tl.draw(P, [...dish(-1.3), ...standL().slice(0, 2)], wd('l5', 'found') - .2, { by: wd('l5', 'directions') });
GLOW.push((g, t) => { const a = fa(t, wd('l5', 'similar'), 34.7); if (a <= 0) return; [[1560, 1000], [1680, 900]].forEach(([x, y], i) => radial(g, x, y, 36, [[0, rgba([140, 255, 190], (.5 + .3 * Math.sin(t * 5 + i)) * a)], [1, rgba([120, 255, 170], 0)]])); });
tTest('FROM OTHER DIRECTIONS TOO', 2000, 1480, 44, B, wd('l5', 'from') - .2, wd('l5', 'directions', 1, true) + .2);
const BX = [2250, 1140], box = [...W.rect(BX[0] - 70, BX[1] - 40, 140, 80, { w: 5 }), W.line(BX[0] + 40, BX[1] - 40, BX[0] + 60, BX[1] - 110, { w: 4, bow: 0 }), ...[0, 1, 2].map(i => W.arc(BX[0] + 60, BX[1] - 110, 20 + i * 16, -1.2, .2, { w: 3, color: INK.red })), W.circle(BX[0] - 35, BX[1], 10, { w: 3, lap: .3, color: INK.orange }), W.line(BX[0] + 5, BX[1] - 10, BX[0] + 45, BX[1] - 10, { w: 3, bow: 0 }), W.line(BX[0] + 5, BX[1] + 10, BX[0] + 45, BX[1] + 10, { w: 3, bow: 0 })];
tl.draw(P, box, wd('l5', 'interference') - .2, { by: wd('l5', 'equipment', 1, true) });
tl.cue(wd('l5', 'interference'), 'thunk', {});
tTest('MADE ON EARTH', 2000, 1570, 52, RD, wd('l5', 'interference') - .1, wd('l5', 'equipment', 1, true) + .2);

// ═════════ SCENE F — not aliens, this time… but imagine → back (34.54–38.13)
wipe(34.69);
const tBu = wd('l6', 'But');
tempText(O2, 'NOT ALIENS. THIS TIME.', 2000, 1110, 56, wd('l6', 'So') + .05, wd('l6', 'time', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
starP(tBu, 1e9); wavesFX(DUR, tBu, 1e9);
tl.draw(P, [...dish(), ...standL()], tBu + .05, { by: tBu + .4 });
smallTitle('WHAT IF WE ALREADY CAUGHT', 'AN ALIEN SIGNAL?', wd('l6', 'imagine') - .2, DUR - .25);
