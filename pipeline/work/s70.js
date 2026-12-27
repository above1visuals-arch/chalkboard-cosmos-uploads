nebula(t => t > 10.4 && t < 28.1 ? .4 : .8);
// solar storm: a stream of glowing particles from the Sun to Earth (periodic in t-off → loop-safe)
const streamFX = (S, E, rs, tin, tout, off = 0, n = 46) => { const RR = mulberry(70), PS = Array.from({ length: n }, () => ({ ph: RR(), sp: (RR() - .5) * 2, r: 6 + RR() * 10 }));
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const q = t - off;
    PS.forEach(({ ph, sp, r }) => { const u = ((q * .32 + ph) % 1 + 1) % 1, x = lerp(S[0] + rs, E[0] - 70, u), y = lerp(S[1], E[1], u) + sp * 120 * Math.sin(u * Math.PI);
      radial(g, x, y, r * 1.8, [[0, rgba([255, 210, 130], .85 * a * Math.sin(u * Math.PI))], [1, rgba([255, 140, 60], 0)]]); }); }); };
// aurora glow hugging a small planet (top + bottom ovals)
const polarFX = (E, R, tin, tout, off = 0) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const q = t - off, p = .7 + .3 * Math.sin(q * 2.4);
  [[-1, 1], [1, .7]].forEach(([s, k]) => { g.strokeStyle = rgba([120, 255, 170], .75 * a * p * k); g.lineWidth = 7; g.beginPath(); g.ellipse(E[0], E[1] + s * R * .78, R * .55, R * .16, 0, 0, TAU); g.stroke();
    radial(g, E[0], E[1] + s * R * .85, R * .9, [[0, rgba([90, 255, 160], .35 * a * p * k)], [1, rgba([90, 255, 160], 0)]]); }); });
// aurora curtains across the sky
const auroraFX = (x0, x1, y0, y1, tin, tout, off = 0) => PAINT.push((g, t) => { const a = fa(t, tin, tout, .8); if (a <= 0) return; const q = t - off, N = 70, wdt = (x1 - x0) / N;
  for (let i = 0; i < N; i++) { const x = x0 + i * wdt, u = i / N, top = y0 + 70 * Math.sin(u * 7 + q * 1.1) + 35 * Math.sin(u * 17 - q * 1.7), env = Math.sin(u * Math.PI) ** .6;
    const lg = g.createLinearGradient(0, top, 0, y1); lg.addColorStop(0, rgba([230, 110, 200], .45 * a * env)); lg.addColorStop(.25, rgba([110, 255, 170], .7 * a * env)); lg.addColorStop(1, rgba([60, 200, 140], 0)); g.fillStyle = lg; g.fillRect(x, top, wdt + 1.5, y1 - top); } });
const SS = [1700, 1110], SE = [2310, 1110];
const loopScene = (off, tin, tout) => { sunFX(() => SS, 105, tin, tout); streamFX(SS, SE, 110, tin, tout, off); earthFX(() => SE, 62, tin, tout, () => 1, { spin: 0 }); polarFX(SE, 62, tin, tout, off); };

// ═════════ SCENE A — the Sun blasting Earth, auroras at the poles (0–3.02)
bigTitle('WHAT IF THE BIGGEST', 'SOLAR STORM HIT TODAY?', -1);
loopScene(0, -1, 3.28);
tl.cue(0, 'hum', { dur: 2.6 }); tl.cue(wd('l1', 'storm'), 'glow', { dur: 1 });

// ═════════ SCENE B — 1859: the Sun hurled a cloud at Earth; auroras as far south as Cuba (3.02–10.35)
wipe(3.17);
const tNo = wd('l2', 'Northern'), tHu = wd('l2', 'hurled');
const S2 = [1680, 1100], E2 = [2330, 1100];
sunFX(() => S2, 90, 3.1, tNo + .2);
earthFX(() => E2, 55, 3.1, tNo + .2);
// one big cloud flying across
PAINT.push((g, t) => { const a = fa(t, tHu - .1, tNo + .2, .3); if (a <= 0) return; const u = ss((t - tHu) / 2.6), x = lerp(S2[0] + 110, E2[0] - 40, u), r = lerp(50, 150, u);
  radial(g, x, 1100, r, [[0, rgba([255, 200, 120], .7 * a)], [.6, rgba([255, 140, 60], .35 * a)], [1, rgba([255, 120, 40], 0)]]); });
tl.cue(tHu, 'whip', { dur: .6 });
tl.draw(P2, T('THE STORM OF 1859', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'Long') - .05, { by: wd('l2', 'Sun', 1, true) + .3 });
tl.draw(B, T('A CLOUD OF CHARGED GAS', 2000, 1300, { h: 36, align: 'center', w: 6, maxW: 800 }).map(s => (until([s], tNo + .1), s)), wd('l2', 'giant') - .1, { by: wd('l2', 'Earth', 1, true) + .2 });
auroraFX(1560, 2440, 880, 1380, tNo - .1, 10.5);
tl.cue(tNo, 'chime', {});
tl.draw(O2, T('NORTHERN LIGHTS', 2000, 1440, { h: 54, align: 'center', w: 8, maxW: 880 }), tNo - .05, { by: wd('l2', 'glowed', 1, true) + .2 });
tl.draw(B, T('SEEN AS FAR SOUTH AS CUBA', 2000, 1530, { h: 42, align: 'center', w: 7, maxW: 880 }), wd('l2', 'far') - .2, { by: wd('l2', 'Cuba', 1, true) + .3 });

// ═════════ SCENE C — birds sang at night, people read newspapers by the sky (10.35–16.11)
wipe(10.5);
const tBi = wd('l3', 'Birds'), tPe = wd('l3', 'People');
auroraFX(1560, 2440, 860, 1250, 10.45, 16.3, 3);
tl.draw(P2, T('NIGHT LIT UP LIKE DAWN', 2000, 710, { h: 56, align: 'center', w: 9, maxW: 880 }), tBi - .05, { by: wd('l3', 'night', 1, true) + .3 });
const bird = (x, y, k = 1) => [W.curve([[x - 46 * k, y], [x - 22 * k, y - 26 * k], [x, y]], { w: 6 }), W.curve([[x, y], [x + 22 * k, y - 26 * k], [x + 46 * k, y]], { w: 6 })];
const mnote = (x, y) => [W.circle(x, y, 12, { w: 5, lap: .3 }), W.line(x + 12, y, x + 12, y - 55, { w: 5, bow: 0 }), W.line(x + 12, y - 55, x + 34, y - 42, { w: 5, bow: 0 })];
const BIRDS = [...bird(1720, 1080), ...bird(1830, 1010, .8)];
place(BIRDS, t => ({ x: 0, y: 8 * Math.sin(t * 3) }));
tl.draw(P, BIRDS, tBi + .05, { by: wd('l3', 'singing', 1, true) });
tl.draw(B, [...mnote(1930, 1060), ...mnote(2010, 1000)], wd('l3', 'singing') - .05, { by: wd('l3', 'middle', 1, true) });
tl.cue(wd('l3', 'singing'), 'ding', {});
const NP = [2160, 1000, 230, 160];
tl.draw(P, [W.roundRect(...NP, 6, { w: 6 }), W.line(NP[0] + 25, NP[1] + 35, NP[0] + 205, NP[1] + 35, { w: 8, bow: 0 }), ...[70, 100, 130].map(d => W.line(NP[0] + 25, NP[1] + d, NP[0] + 205, NP[1] + d, { w: 4, bow: 0 }))], tPe, { by: wd('l3', 'newspapers', 1, true) + .1 });
lightFX(NP[0] + 115, NP[1] + 80, 220, [140, 255, 190], .25, tPe, 16.3);
tl.draw(O2, T('BIRDS SANG AT 1 AM', 2000, 1440, { h: 54, align: 'center', w: 8, maxW: 880 }), tBi + .1, { by: wd('l3', 'night', 1, true) + .3 });
tl.draw(B, T('PEOPLE READ BY AURORA LIGHT', 2000, 1530, { h: 40, align: 'center', w: 7, maxW: 880 }), tPe + .1, { by: wd('l3', 'sky', 1, true) + .3 });

// ═════════ SCENE D — telegraph wires sparked, shocked operators, set paper on fire (16.11–21.25)
wipe(16.26);
const tSp = wd('l4', 'sparks'), tFi = wd('l4', 'fire');
const pole = x => [W.line(x, 1380, x, 900, { w: 8, bow: 0 }), W.line(x - 70, 930, x + 70, 930, { w: 7, bow: 0 }), W.line(x - 50, 980, x + 50, 980, { w: 6, bow: 0 })];
const WIRES = [W.curve([[1640, 930], [2000, 990], [2360, 930]], { w: 4 }), W.curve([[1590, 930], [1640, 930]], { w: 4 }), W.curve([[2360, 930], [2420, 930]], { w: 4 }), W.curve([[1660, 980], [2000, 1030], [2340, 980]], { w: 4 })];
tl.draw(P, [...pole(1640), ...pole(2360), ...WIRES], wd('l4', 'Telegraph') - .05, { by: tSp - .05 });
GLOW.push((g, t) => { const a = fa(t, tSp - .1, 21.4, .2); if (a <= 0) return; for (let k = 0; k < 9; k++) { const ph = ((t * 1.7 + k * .37) % 1), x = 1700 + ((k * 211) % 600), y = 960 + 40 * Math.sin(k), fl = Math.max(0, Math.sin(ph * Math.PI * 2)) ** 3;
  radial(g, x, y, 60, [[0, rgba([255, 250, 210], .95 * a * fl)], [.3, rgba([255, 210, 90], .5 * a * fl)], [1, rgba([255, 150, 40], 0)]]);
  g.strokeStyle = rgba([255, 240, 170], .9 * a * fl); g.lineWidth = 4; for (let j = 0; j < 5; j++) { const th = j * 1.3 + k; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(th) * 55, y + Math.sin(th) * 55); g.stroke(); } } });
tl.cue(tSp, 'crush', {}); tl.cue(wd('l4', 'shocked'), 'thunk', {});
// paper on fire under the wire
const PP = [1910, 1170];
tl.draw(B, [W.roundRect(PP[0], PP[1], 180, 120, 4, { w: 5 }), ...[35, 65, 95].map(d => W.line(PP[0] + 20, PP[1] + d, PP[0] + 160, PP[1] + d, { w: 3, bow: 0 }))], wd('l4', 'set') - .3, { by: wd('l4', 'paper', 1, true) });
GLOW.push((g, t) => { const a = fa(t, tFi - .2, 21.4, .4); if (a <= 0) return; for (let k = 0; k < 7; k++) { const x = PP[0] + 20 + k * 24, h = 70 + 30 * Math.sin(t * 9 + k * 2);
  radial(g, x, PP[1] - h * .3, h * .55, [[0, rgba([255, 230, 120], .9 * a)], [.5, rgba([255, 120, 40], .5 * a)], [1, rgba([255, 80, 20], 0)]]); } });
tl.cue(tFi, 'puff', {});
tl.draw(P2, T('TELEGRAPHS SPARKED', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l4', 'Telegraph') + .1, { by: wd('l4', 'sparks', 1, true) + .3 });
tl.draw(O2, T('OPERATORS SHOCKED', 2000, 1440, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l4', 'shocked') - .05, { by: wd('l4', 'operators', 1, true) + .3 });
tl.draw(RD, T('PAPER CAUGHT FIRE', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), tFi - .5, { by: 21.0 });

// ═════════ SCENE E — today: power out for tens of millions, weeks to years (21.25–28.03)
wipe(21.4);
const tCu = wd('l5', 'cut'), tWe = wd('l5', 'weeks');
const BLD = [[1590, 160, 330], [1770, 120, 450], [1910, 150, 260], [2080, 130, 520], [2230, 190, 380]];
const city = BLD.map(([x, w, h]) => W.poly([[x, 1380], [x, 1380 - h], [x + w, 1380 - h], [x + w, 1380]], { w: 5 }));
tl.draw(P, [...city, W.line(1570, 1380, 2440, 1380, { w: 5, bow: 0 })], wd('l5', 'Today') - .05, { by: wd('l5', 'like', 1, true) });
const WIN = (() => { const R = mulberry(7), A = []; BLD.forEach(([x, w, h]) => { for (let yy = 1380 - h + 30; yy < 1350; yy += 45) for (let xx = x + 20; xx < x + w - 25; xx += 38) if (R() < .75) A.push([xx, yy, R()]); }); return A; })();
PAINT.push((g, t) => { const a = fa(t, wd('l5', 'storm'), 28.2, .5); if (a <= 0) return; WIN.forEach(([x, y, r]) => { const off = t > tCu + r * .6 ? 0 : (t > tCu + r * .6 - .15 ? .4 : 1);
  g.fillStyle = rgba([255, 220, 120], .85 * a * off); g.fillRect(x, y, 18, 24); }); });
tl.cue(tCu, 'tick', {});
tl.draw(P2, T('IF IT HIT TODAY', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'Today') + .05, { by: wd('l5', 'could', 1, true) + .2 });
tl.draw(O2, T('20 TO 40 MILLION IN THE DARK', 2000, 1440, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l5', 'tens') - .2, { by: wd('l5', 'people', 1, true) + .4 });
tl.draw(B, T('WEEKS, MAYBE 2 YEARS', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), tWe - .1, { by: wd('l5', 'years', 1, true) + .3 });
tl.draw(P, T('US ESTIMATE', 2000, 820, { h: 28, align: 'center', w: 4 }), wd('l5', 'millions') + .2, { by: tWe });
tl.cue(tWe, 'boom', {});

// ═════════ SCENE F — one missed us by a single week… so, picture it → back (28.03–31.97)
wipe(28.18);
const tSo = wd('l6', 'So');
tempText(O2, 'MISSED US BY 1 WEEK', 2000, 1060, 54, wd('l6', 'missed') - .2, wd('l6', 'week', 1, true) + .1, tSo - .05);
tempText(B, 'JULY 2012', 2000, 1170, 46, wd('l6', 'like') - .05, wd('l6', 'single', 1, true), tSo - .05);
tl.cue(tSo - .05, 'puff', {});
loopScene(DUR, tSo, 1e9);
tl.cue(tSo, 'glow', { dur: 1 });
smallTitle('WHAT IF THE BIGGEST', 'SOLAR STORM HIT TODAY?', wd('l6', 'So') + .05, DUR - .25);
