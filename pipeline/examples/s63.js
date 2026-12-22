nebula(() => .75);
const VC = [2000, 1110], VR = 185;
const venusFX = (pos, R, tin, tout) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t); radial(g, x, y, R * 1.35, [[.72, rgba([255, 225, 160], .35 * a)], [1, rgba([255, 210, 140], 0)]]); g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, R, 0, TAU); g.clip(); const vg = g.createRadialGradient(x - R * .35, y - R * .4, R * .1, x, y, R * 1.05); vg.addColorStop(0, '#fff3d0'); vg.addColorStop(.6, '#e6c27e'); vg.addColorStop(1, '#8a6534'); g.fillStyle = vg; g.fillRect(x - R, y - R, 2 * R, 2 * R);
  for (let k = 0; k < 9; k++) { const yy = y - R + (k + .5) * 2 * R / 9; g.strokeStyle = rgba(k % 2 ? [255, 245, 215] : [190, 150, 90], .35); g.lineWidth = R * .09; g.beginPath(); for (let i = 0; i <= 40; i++) { const xx = x - R + i / 40 * 2 * R; const yv = yy + Math.sin(i * .35 + k * 1.3 + t * .4) * R * .04 + Math.sin(i * .9 - t * .3 + k) * R * .02; i ? g.lineTo(xx, yv) : g.moveTo(xx, yv); } g.stroke(); }
  const sh = g.createLinearGradient(x - R * .8, y - R * .8, x + R, y + R); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(.6, 'rgba(10,8,5,.15)'); sh.addColorStop(1, 'rgba(10,8,5,.62)'); g.fillStyle = sh; g.fillRect(x - R, y - R, 2 * R, 2 * R); g.restore(); });
const R0 = mulberry(21), MIC = Array.from({ length: 26 }, () => ({ a: R0() * TAU, r: 1.06 + R0() * .14, w: (R0() - .5) * .25, p: R0() * TAU, s: 4 + R0() * 4 }));
const microbesFX = (pos, R, tin, tout, off = 0) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t); for (const m of MIC) { const an = m.a + (t - off) * m.w, rr = R * (m.r + .02 * Math.sin((t - off) * 1.3 + m.p)); radial(g, x + Math.cos(an) * rr, y + Math.sin(an) * rr, m.s * 2.4, [[0, rgba([170, 255, 160], .9 * a)], [.4, rgba([120, 255, 140], .4 * a)], [1, rgba([90, 255, 120], 0)]]); } });
// atmosphere cross-section: hot surface + cloud deck
const GY = 1330, CY = 1010;
const sectionFX = (tin, tout, clouds = 1) => { PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const hg = g.createLinearGradient(0, 860, 0, GY + 80); hg.addColorStop(0, 'rgba(255,200,120,0)'); hg.addColorStop(.6, rgba([230, 120, 50], .35 * a)); hg.addColorStop(1, rgba([255, 90, 30], .75 * a)); g.fillStyle = hg; g.fillRect(1460, 860, 1080, GY - 860); g.fillStyle = rgba([110, 45, 25], a); g.beginPath(); g.moveTo(1460, GY + 160); for (let i = 0; i <= 30; i++) g.lineTo(1460 + i * 36, GY + 10 * Math.sin(i * .8) + 6 * Math.sin(i * 2.1)); g.lineTo(2540, GY + 160); g.closePath(); g.fill(); radial(g, 2000, GY + 20, 500, [[0, rgba([255, 120, 40], .35 * a)], [1, rgba([255, 80, 20], 0)]]); });
  PAINT.push((g, t) => { const a = fa(t, tin, tout) * clouds; if (a <= 0) return; for (let k = 0; k < 9; k++) { const x = 1480 + ((k * 140 + t * 18) % 1180); radial(g, x, CY + Math.sin(k * 1.7) * 14, 120, [[0, rgba([255, 240, 205], .55 * a)], [1, rgba([240, 220, 170], 0)]]); } }); };
const scene0 = (off, tin, tout) => { venusFX(() => VC, VR, tin, tout); microbesFX(() => VC, VR, tin, tout, off); };

// ═════════ SCENE A — Venus, with something tiny glowing in its clouds (0–3.55)
bigTitle('WHAT IF THERE IS LIFE', 'IN THE CLOUDS OF VENUS?', -1);
scene0(0, -1, 3.7);
tl.cue(0, 'hum', { dur: 3.3 });
tl.draw(B, T('VENUS', VC[0], VC[1] + VR + 50, { h: 36, align: 'center', w: 5 }), wd('l1', 'Venus') - .1, { by: wd('l1', 'Venus', 1, true) + .2 });

// ═════════ SCENE B — a surface hot enough to melt lead, under crushing pressure (3.55–10.42)
wipe(3.7);
tl.draw(P2, T('THE SURFACE', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l2', 'surface') - .1, { by: wd('l2', 'Venus', 1, true) + .1 });
sectionFX(3.6, 10.6, 0);
tl.draw(RD, T('HOT ENOUGH TO MELT LEAD', 2000, 1200, { h: 46, align: 'center', w: 7, maxW: 900 }), wd('l2', 'hot') - .1, { by: wd('l2', 'lead', 1, true) + .2 });
tl.cue(wd('l2', 'hot'), 'whip', { dur: 1 });
tl.draw(O2, T('ABOUT 90× EARTH PRESSURE', 2000, 1500, { h: 46, align: 'center', w: 7, maxW: 900 }), wd('l2', 'crushing') - .1, { by: wd('l2', 'pressure', 1, true) + .2 });
tl.draw(B, T('NOTHING WE KNOW SURVIVES', 2000, 1580, { h: 38, align: 'center', w: 6, maxW: 900 }), wd('l2', 'Nothing') - .1, { by: wd('l2', 'there', 1, true) + .2 });

// ═════════ SCENE C — 30 miles up: Earth-like temperature and pressure (10.42–16.88)
wipe(10.57);
tl.draw(P2, T('30 MILES UP', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l3', 'thirty') - .1, { by: wd('l3', 'up', 1, true) + .2 });
sectionFX(10.5, 17.05, 1);
tl.draw(P, [W.line(1540, CY, 1660, CY, { w: 4, bow: 0 }), ...W.arrow(1600, GY - 10, 1600, CY + 30, { w: 4, head: 14 })], wd('l3', 'But') - .05, { by: wd('l3', 'up', 1, true) });
tl.draw(B, T('CLOUD LAYER', 2160, CY - 80, { h: 38, align: 'center', w: 6 }), wd('l3', 'cloud') - .1, { by: wd('l3', 'layer', 1, true) + .2 });
const TH = [2330, 1180], therm = [W.roundRect(TH[0] - 12, TH[1] - 110, 24, 120, 12, { w: 5 }), W.circle(TH[0], TH[1] + 26, 22, { w: 5, lap: .2 })];
tl.draw(P, therm, wd('l3', 'temperature') - .2, { by: wd('l3', 'temperature', 1, true) });
lightFX(TH[0], TH[1] + 26, 24, [255, 120, 80], .9, wd('l3', 'temperature'), 17.05);
tl.draw(O2, T('EARTH-LIKE', 2000, 1500, { h: 64, align: 'center', w: 10 }), wd('l3', 'surprisingly') - .1, { by: wd('l3', 'like', 1, true) + .7 });
tl.cue(wd('l3', 'surprisingly'), 'ding', {});

// ═════════ SCENE D — phosphine, mostly made by microbes on rocky planets like ours (16.88–25.31)
wipe(17.03);
tl.draw(P2, T('A STRANGE GAS', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l4', 'strange') - .2, { by: wd('l4', 'gas', 1, true) + .2 });
const PC = [1900, 1080], HP = [[1780, 1180], [1900, 1220], [2020, 1180]];
const mol = [W.circle(...PC, 46, { w: 6, lap: .2, color: INK.orange }), ...T('P', PC[0], PC[1] + 14, { h: 44, align: 'center', w: 7 }), ...HP.flatMap(([x, y]) => [W.line(PC[0] + (x - PC[0]) * .4, PC[1] + (y - PC[1]) * .4, x + (PC[0] - x) * .25, y + (PC[1] - y) * .25, { w: 5, bow: 0 }), W.circle(x, y, 26, { w: 5, lap: .2, color: INK.white }), ...T('H', x, y + 10, { h: 28, align: 'center', w: 5 })])];
tl.draw(O, mol, wd('l4', 'reported') - .1, { by: wd('l4', 'phosphine', 1, true) + .2 });
tl.draw(O2, T('PHOSPHINE', 2000, 1400, { h: 62, align: 'center', w: 9 }), wd('l4', 'called') - .1, { by: wd('l4', 'phosphine', 1, true) + .3 });
tl.cue(wd('l4', 'phosphine'), 'chime', {});
const tMi = wd('l4', 'mostly');
microbesFX(() => [2250, 1050], 60, tMi - .2, 25.5);
const bugs = [[2210, 980], [2300, 1030], [2230, 1110]].flatMap(([x, y], i) => [ellipse(x, y, 26, 12, { w: 4, color: INK.blue, rot: i * .5 - .4 }), W.line(x + 26 * Math.cos(i * .5 - .4), y + 26 * Math.sin(i * .5 - .4), x + 42 * Math.cos(i * .5 - .4), y + 42 * Math.sin(i * .5 - .4) - 6, { w: 3, bow: 0, color: INK.blue })]);
tl.draw(P, bugs, tMi - .2, { by: wd('l4', 'microbes', 1, true) });
tl.draw(B, T('ON EARTH: MADE BY MICROBES', 2000, 1510, { h: 40, align: 'center', w: 6, maxW: 900 }), wd('l4', 'On') - .1, { by: wd('l4', 'microbes', 1, true) + .2 });

// ═════════ SCENE E — sulfuric acid clouds; other teams couldn't confirm; still debated (25.31–32.81)
wipe(25.46);
tl.draw(RD, T('SULFURIC ACID CLOUDS', 2000, 710, { h: 56, align: 'center', w: 8, maxW: 920 }), wd('l5', 'clouds') - .1, { by: wd('l5', 'acid', 1, true) + .2 });
const drop = (x, y, s) => [W.curve([[x, y - 40 * s], [x - 26 * s, y], [x - 20 * s, y + 22 * s], [x, y + 30 * s], [x + 20 * s, y + 22 * s], [x + 26 * s, y], [x, y - 40 * s]], { w: 5, color: INK.orange })];
tl.draw(O, [[1700, 1010, 1.7], [1890, 1150, 1.3], [2090, 990, 1.9], [2290, 1130, 1.5]].flatMap(([x, y, s]) => drop(x, y, s)), wd('l5', 'But') - .05, { by: wd('l5', 'acid', 1, true) });
tl.cue(wd('l5', 'acid'), 'thunk', {});
tl.draw(O2, T('NOT CONFIRMED', 2000, 1380, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'confirm') - .2, { by: wd('l5', 'gas', 1, true) + .2 });
tl.draw(B, T('STILL DEBATED', 2000, 1490, { h: 50, align: 'center', w: 8, maxW: 860 }), wd('l5', 'debate') - .1, { by: wd('l5', 'going', 1, true) + .2 });
tl.draw(RD, T('?', 2380, 1300, { h: 90, align: 'center', w: 11 }), wd('l5', 'still') - .1, { by: wd('l5', 'going', 1, true) + .2 });

// ═════════ SCENE F — new missions will look… imagine if it's there → back (32.81–36.67)
wipe(32.96);
const tSo = wd('l6', 'So');
tempText(B, 'NEW MISSIONS WILL LOOK', 2000, 1110, 52, wd('l6', 'New') + .05, wd('l6', 'look', 1, true) + .1, tSo - .05);
tl.cue(tSo - .05, 'puff', {});
scene0(DUR, tSo, 1e9);
tl.cue(tSo, 'glow', { dur: 1 });
smallTitle('WHAT IF THERE IS LIFE', 'IN THE CLOUDS OF VENUS?', wd('l6', 'imagine') - .2, DUR - .25);
