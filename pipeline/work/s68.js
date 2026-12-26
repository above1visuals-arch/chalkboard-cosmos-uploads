nebula(t => t > 8.96 && t < 21 ? .4 : .8);
// painted Europa: cream ice ball with rusty crack lines (drifting), optional plume(t) 0..1 and ocean(t) inner blue glow
const europaFX = (c, R, tin, tout, off = 0, plume = () => 0, ocean = () => .25) => { const RR = mulberry(68), CR = Array.from({ length: 7 }, () => ({ y: (RR() - .5) * 1.7, a: (RR() - .5) * .9, b: RR() * 3, w: 1.5 + RR() * 2.5 }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = c, sp = (t - off) * .05;
    radial(g, x, y, R * 1.5, [[.6, rgba([140, 200, 255], .3 * a)], [1, rgba([120, 180, 255], 0)]]);
    g.save(); g.beginPath(); g.arc(x, y, R, 0, TAU); g.clip(); g.globalAlpha = a;
    const eg = g.createRadialGradient(x - R * .4, y - R * .45, R * .05, x, y, R * 1.05); eg.addColorStop(0, '#fbf6ea'); eg.addColorStop(.55, '#d9cdb4'); eg.addColorStop(1, '#6d6a72'); g.fillStyle = eg; g.fillRect(x - R, y - R, 2 * R, 2 * R);
    const ok = ocean(t); radial(g, x, y + R * .1, R * .9, [[0, rgba([90, 170, 255], .35 * ok)], [1, rgba([90, 170, 255], 0)]]);
    CR.forEach(({ y: cy, a: ca, b, w }) => { g.strokeStyle = 'rgba(160,95,60,.5)'; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30 * 2.4 - 1.2, px = ((u + sp + b + 1.2) % 2.4) - 1.2; const X = x + px * R * 1.1, Y = y + (cy + ca * px + .05 * Math.sin(px * 6 + b)) * R; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); });
    const sh = g.createLinearGradient(x - R * .9, y - R * .6, x + R, y + R * .7); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(.55, 'rgba(5,8,16,.12)'); sh.addColorStop(1, 'rgba(5,8,16,.75)'); g.fillStyle = sh; g.fillRect(x - R, y - R, 2 * R, 2 * R);
    g.restore(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const p = plume(t); if (p <= 0) return; const [x, y] = c, bx = x + R * .55, by = y - R * .83;
    for (let k = 0; k < 46; k++) { const u = (((t - off) * .45 + k / 46) % 1 + 1) % 1, sd = Math.sin(k * 12.9898) * .5, X = bx + (sd * 160 + 70) * u, Y = by - 330 * u + 200 * u * u, r = 8 + 22 * u;
      radial(g, X, Y, r, [[0, rgba([230, 245, 255], .95 * a * p * (1 - u))], [1, rgba([180, 220, 255], 0)]]); } }); };
const EC = [2000, 1130];
const loopScene = (off, tin, tout) => europaFX(EC, 230, tin, tout, off, () => .8, () => .3);

// ═════════ SCENE A — Europa, spraying (0–3.16)
bigTitle('WHAT IF AN ALIEN OCEAN', 'IS HIDING NEXT DOOR?', -1);
loopScene(0, -1, 3.42);
tl.cue(0, 'hum', { dur: 2.6 }); tl.cue(wd('l1', 'ocean'), 'glow', { dur: 1 });

// ═════════ SCENE B — a moon of Jupiter, a bit smaller than our Moon; ocean under the ice (3.16–8.96)
wipe(3.31);
const M2 = [1700, 1110], U2 = [2290, 1115];
moonFX(() => M2, 150, 3.25, 9.15);
europaFX(U2, 135, wd('l2', 'Europa') - .1, 9.15, 0, () => 0, t => .25 + .6 * fa(t, wd('l2', 'ocean'), 20, .5));
tl.draw(P2, T('A MOON OF JUPITER', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l2', 'moon') - .05, { by: wd('l2', 'Europa', 1, true) + .2 });
tl.draw(P, T('OUR MOON', M2[0], 1320, { h: 32, align: 'center', w: 5 }), wd('l2', 'our') - .2, { by: wd('l2', 'Moon', 2, true) + .1 });
tl.draw(B, T('EUROPA', U2[0], 1320, { h: 32, align: 'center', w: 5 }), wd('l2', 'Europa') - .05, { by: wd('l2', 'is', 1, true) + .2 });
tl.draw(O2, T('90 PERCENT OF OUR MOON', 2000, 1440, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l2', 'smaller') - .1, { by: wd('l2', 'Moon', 2, true) + .4 });
tl.draw(B, T('AN OCEAN UNDER THE ICE', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l2', 'under') - .1, { by: wd('l2', 'ocean', 1, true) + .3 });
tl.cue(wd('l2', 'ocean'), 'chime', {});

// ═════════ SCENE C — cross-section: 10–15 miles of ice, twice Earth's water below (8.96–15.54)
wipe(9.11);
const IY0 = 860, IY1 = 960, OY1 = 1330, tTw = wd('l3', 'twice');
PAINT.push((g, t) => { const a = fa(t, 9.1, 15.7); if (a <= 0) return; g.globalAlpha = a;
  const ig = g.createLinearGradient(0, IY0, 0, IY1); ig.addColorStop(0, '#f4f1ea'); ig.addColorStop(1, '#bcd3e4'); g.fillStyle = ig; g.fillRect(1560, IY0, 880, IY1 - IY0);
  const u = ss((t - wd('l3', 'Below') + .1) / 1.2); if (u > 0) { const og = g.createLinearGradient(0, IY1, 0, OY1); og.addColorStop(0, rgba([60, 140, 220], .9 * u)); og.addColorStop(1, rgba([15, 40, 110], .95 * u)); g.fillStyle = og; g.fillRect(1560, IY1, 880, (OY1 - IY1) * u); } });
GLOW.push((g, t) => { const a = fa(t, wd('l3', 'Below'), 15.7); if (a <= 0) return; for (let k = 0; k < 14; k++) { const u = ((t * .2 + k / 14) % 1), X = 1600 + ((k * 137) % 800), Y = OY1 - 20 - u * (OY1 - IY1 - 40); radial(g, X, Y, 9, [[0, rgba([200, 235, 255], .6 * a * Math.sin(u * Math.PI))], [1, rgba([200, 235, 255], 0)]]); } });
tl.draw(P2, T('UNDER THE ICE', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l3', 'The') - .05, { by: wd('l3', 'ice', 1, true) + .3 });
tl.draw(P, [W.line(1560, IY0, 2440, IY0, { w: 5, bow: 0 }), W.line(1560, IY1, 2440, IY1, { w: 5, bow: 0 })], wd('l3', 'ice') - .1, { by: wd('l3', 'could', 1, true) + .2 });
tl.draw(P2, T('ICE  10 TO 15 MILES THICK', 2000, 1015, { h: 34, align: 'center', w: 5, maxW: 700 }), wd('l3', 'ten') - .1, { by: wd('l3', 'thick', 1, true) + .2 });
tl.draw(P, T('OCEAN  40 TO 100 MILES DEEP', 2000, 1220, { h: 32, align: 'center', w: 5, maxW: 760 }), tTw - .4, { by: wd('l3', 'water', 1, true) + .2 });
tl.draw(O2, T('2 × ALL EARTH OCEANS', 2000, 1440, { h: 54, align: 'center', w: 9, maxW: 880 }), tTw - .05, { by: wd('l3', 'oceans', 1, true) + .3 });
tl.draw(B, T('SALTY WATER, NO SUNLIGHT', 2000, 1530, { h: 42, align: 'center', w: 7, maxW: 880 }), wd('l3', "Earth's") - .1, { by: 15.3 });
tl.cue(wd('l3', 'Below'), 'pebbles', { dur: 1.2 }); tl.cue(tTw, 'thunk', {});

// ═════════ SCENE D — plumes through cracks (15.54–20.87)
wipe(15.69);
const D4 = [2000, 1240], tPl = wd('l4', 'spray');
europaFX(D4, 260, 15.65, 21.05, 0, t => fa(t, tPl - .2, 30, .6), () => .3);
tl.draw(P2, T('WATER PLUMES?', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l4', 'cracks') - .1, { by: wd('l4', 'ice', 1, true) + .3 });
tl.draw(O, [W.curve([[D4[0] + 60, D4[1] - 280], [D4[0] + 150, D4[1] - 210], [D4[0] + 210, D4[1] - 120]], { w: 7, color: INK.orange })], wd('l4', 'cracks') - .05, { by: wd('l4', 'ice', 1, true) });
tl.draw(B, [W.line(D4[0] + 160, D4[1] - 290, D4[0] + 230, D4[1] - 520, { w: 5, bow: .1 }), W.line(D4[0] + 160, D4[1] - 290, D4[0] + 330, D4[1] - 470, { w: 5, bow: .1 })], tPl, { by: wd('l4', 'plumes', 1, true) + .2 });
tl.cue(tPl, 'shower', { dur: 1.4 });
tl.draw(O2, T('SPRAYING INTO SPACE', 2000, 1560, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l4', 'giant') - .1, { by: wd('l4', 'space', 1, true) + .2 });

// ═════════ SCENE E — spacecraft on its way: not life detection, habitability (20.87–27.09)
wipe(21.02);
const S5 = [1760, 1110], U5 = [2300, 1110];
europaFX(U5, 120, 20.95, 27.3, 0, () => 0, () => .5);
const craft = [W.roundRect(S5[0] - 30, S5[1] - 30, 60, 60, 8, { w: 6 }), W.line(S5[0] - 30, S5[1], S5[0] - 170, S5[1], { w: 5, bow: 0 }), W.line(S5[0] + 30, S5[1], S5[0] + 170, S5[1], { w: 5, bow: 0 }),
  W.poly([[S5[0] - 170, S5[1] - 30], [S5[0] - 60, S5[1] - 30], [S5[0] - 60, S5[1] + 30], [S5[0] - 170, S5[1] + 30], [S5[0] - 170, S5[1] - 30]], { w: 5 }),
  W.poly([[S5[0] + 60, S5[1] - 30], [S5[0] + 170, S5[1] - 30], [S5[0] + 170, S5[1] + 30], [S5[0] + 60, S5[1] + 30], [S5[0] + 60, S5[1] - 30]], { w: 5 }), W.circle(S5[0], S5[1] - 60, 22, { w: 5, lap: .3 })];
place(craft, t => ({ x: 70 * ss((t - 21.2) / 5.5), y: -6 * Math.sin(t * 2) }));
tl.draw(P, craft, wd('l5', 'spacecraft') - .05, { by: wd('l5', 'way', 1, true) });
tl.draw(P2, T('ON ITS WAY NOW', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'way') - .3, { by: wd('l5', 'now', 1, true) + .3 });
tl.draw(B, T('ARRIVES 2030', 1830, 960, { h: 32, align: 'center', w: 5 }), wd('l5', 'right') - .05, { by: wd('l5', 'now', 1, true) + .4 });
tl.draw(RD, T('NOT A LIFE HUNTER', 2000, 1440, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l5', 'won\'t') - .1, { by: wd('l5', 'life', 1, true) + .3 });
tl.draw(O2, T('CAN LIFE LIVE THERE?', 2000, 1530, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l5', 'check') - .1, { by: wd('l5', 'there', 1, true) + .2 });
tl.cue(wd('l5', 'spacecraft'), 'whip', { dur: .5 }); tl.cue(wd('l5', 'check'), 'ding', {});

// ═════════ SCENE F — nobody knows yet… but picture it → back to the loop (27.09–30.91)
wipe(27.24);
const tBu = wd('l6', 'But');
tempText(O2, 'NOBODY KNOWS YET', 2000, 1130, 56, wd('l6', 'nobody') - .1, wd('l6', 'there', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
loopScene(DUR, tBu, 1e9);
tl.cue(tBu, 'glow', { dur: 1 });
smallTitle('WHAT IF AN ALIEN OCEAN', 'IS HIDING NEXT DOOR?', wd('l6', 'picture') - .25, DUR - .25);
