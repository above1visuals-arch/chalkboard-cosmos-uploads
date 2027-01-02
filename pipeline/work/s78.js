nebula(t => .8);
// relativistic jets: tapered beams from C along angle ang(t) (radians); twin unless o.one
const jetFX = (C, ang, len, tin, tout, o = {}) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const A = typeof ang === 'function' ? ang(t) : ang, L = (typeof len === 'function' ? len(t) : len);
  if (L < 2) return;
  (o.one ? [1] : [1, -1]).forEach(sd => { const dx = Math.cos(A) * sd, dy = Math.sin(A) * sd, nx = -dy, ny = dx, w0 = o.w0 ?? 8, w1 = o.w1 ?? 38;
    const x0 = C[0] + dx * 20, y0 = C[1] + dy * 20, x1 = C[0] + dx * L, y1 = C[1] + dy * L;
    const lg = g.createLinearGradient(x0, y0, x1, y1); lg.addColorStop(0, rgba([235, 245, 255], .95 * a)); lg.addColorStop(.6, rgba([150, 200, 255], .55 * a)); lg.addColorStop(1, rgba([110, 160, 255], 0));
    g.fillStyle = lg; g.beginPath(); g.moveTo(x0 + nx * w0, y0 + ny * w0); g.lineTo(x1 + nx * w1, y1 + ny * w1); g.lineTo(x1 - nx * w1, y1 - ny * w1); g.lineTo(x0 - nx * w0, y0 - ny * w0); g.closePath(); g.fill();
    for (let i = 0; i < 5; i++) { const u = ((t * .7 + i / 5) % 1); radial(g, C[0] + dx * L * u, C[1] + dy * L * u, 10 + 22 * u, [[0, rgba([255, 255, 255], .8 * a * (1 - u))], [1, rgba([150, 200, 255], 0)]]); } }); });
// jet aimed straight at the viewer: face-on disk, blinding core, streaks rushing outward
const blazarFX = (C, r, tin, tout) => { bhFX(C[0], C[1], r, tin, tout, 0, null, { tilt: .8, disk: 3.4 });
  const ST = (() => { const R = mulberry(78); return Array.from({ length: 40 }, () => ({ an: R() * TAU, d: R(), v: .35 + R() * .3 })); })();
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const pu = 1 + .08 * Math.sin(t * 4);
    radial(g, C[0], C[1], r * 3.2 * pu, [[0, rgba([255, 255, 255], .95 * a)], [.35, rgba([190, 220, 255], .6 * a)], [1, rgba([120, 170, 255], 0)]]);
    g.lineWidth = 3; ST.forEach(({ an, d, v }) => { const u = (t * v + d) % 1, r0 = r * 1.6 + u * r * 7.6, r1 = r0 + r * (.55 + u * 1.6); g.strokeStyle = rgba([210, 235, 255], .7 * a * Math.sin(u * Math.PI));
      g.beginPath(); g.moveTo(C[0] + Math.cos(an) * r0, C[1] + Math.sin(an) * r0); g.lineTo(C[0] + Math.cos(an) * r1, C[1] + Math.sin(an) * r1); g.stroke(); }); }); };
const loopScene = (off, tin, tout) => blazarFX([2000, 1120], 55, tin, tout);

// ═════════ SCENE A — the loop image: a jet pointing right at you (0–2.8)
bigTitle('WHAT IF A BLACK HOLE', 'AIMED ITS JET AT US?', -1);
loopScene(0, -1, 3.0);
tl.cue(0, 'hum', { dur: 3 }); tl.cue(wd('l1', 'jet'), 'whip', { dur: .5 });

// ═════════ SCENE B — twin jets at over 99 percent of light speed (2.8–8.93)
wipe(2.95);
const C2 = [2000, 1130], tTw = wd('l2', 'twin');
bhFX(...C2, 50, 2.9, 9.1, 0, null, { disk: 3.2 });
jetFX(C2, -Math.PI / 2, t => 250 * ss((t - tTw + .2) / .8), tTw - .2, 9.1);
tl.draw(P2, T('TWIN JETS', 2000, 710, { h: 64, align: 'center', w: 10, maxW: 880 }), tTw - .2, { by: wd('l2', 'matter', 1, true) + .2 });
tl.cue(tTw, 'whip', { dur: .6 });
tl.draw(O2, T('OVER 99 PERCENT', 2000, 1440, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l2', 'over') - .1, { by: wd('l2', 'percent', 1, true) + .2 });
tl.draw(B, T('OF LIGHT SPEED', 2000, 1530, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l2', 'light') - .1, { by: wd('l2', 'speed', 1, true) + .3 });

// ═════════ SCENE C — jet pointed at Earth = a blazar (8.93–12.64)
wipe(9.08);
const C3 = [1900, 1280], E3 = [2330, 900], tPo = wd('l3', 'points'), tBl = wd('l3', 'blazar');
const aE = Math.atan2(E3[1] - C3[1], E3[0] - C3[0]);
bhFX(...C3, 42, 9.0, 12.8, 0, null, { disk: 3.2 });
jetFX(C3, t => lerp(-Math.PI / 2, aE, ss((t - tPo) / .9)), 380, 9.0, 12.8, { w1: 36 });
earthFX(() => E3, 48, 9.0, 12.8);
tl.draw(B, T('EARTH', E3[0], E3[1] + 90, { h: 28, align: 'center', w: 5 }), wd('l3', 'Earth') - .2, { by: wd('l3', 'Earth', 1, true) + .3 });
tl.draw(P2, T('POINTED AT EARTH', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), tPo - .1, { by: wd('l3', 'Earth', 1, true) + .2 });
tl.draw(O2, T('A BLAZAR', 2130, 1440, { h: 70, align: 'center', w: 10, maxW: 880 }), tBl - .15, { by: wd('l3', 'blazar', 1, true) + .3 });
tl.cue(tPo + .3, 'stretch', { dur: .8 }); tl.cue(tBl, 'glow', { dur: 1 });

// ═════════ SCENE D — one ghostly particle caught in the ice at the South Pole (12.64–19.8)
wipe(12.79);
const tGh = wd('l4', 'ghostly'), tIc = wd('l4', 'ice');
fillFX([[1560, 1040], [2440, 1040], [2440, 1300], [1560, 1300]], ['rgba(200,225,245,.35)', 'rgba(120,160,200,.18)'], 12.75, 19.95, [0, 1040, 0, 1300]);
tl.draw(P, [W.line(1560, 1040, 2440, 1040, { w: 6, bow: 0, color: INK.white }), ...[1760, 1920, 2080, 2240].flatMap(x => [W.line(x, 1040, x, 1280, { w: 3, bow: 0, color: INK.white }), ...[1090, 1150, 1210, 1270].map(y => W.circle(x, y, 7, { w: 3, color: INK.white }))])], 12.85, { by: 13.9 });
const HIT = [2000, 1180];
GLOW.push((g, t) => { const a = fa(t, tGh - .1, 19.95); if (a <= 0) return; const u = ss((t - tGh) / (tIc - tGh)), x = lerp(1640, HIT[0], u), y = lerp(820, HIT[1], u);
  g.strokeStyle = rgba([210, 240, 255], .8 * a); g.lineWidth = 4; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(1640, 820); g.lineTo(x, y); g.stroke(); g.setLineDash([]);
  radial(g, x, y, 26, [[0, rgba([255, 255, 255], a)], [1, rgba([150, 210, 255], 0)]]);
  const f = Math.max(0, 1 - Math.abs(t - tIc) / 1.2); if (f > 0) radial(g, HIT[0], HIT[1], 140 * f + 20, [[0, rgba([190, 235, 255], .8 * f * a)], [1, rgba([120, 190, 255], 0)]]); });
tl.draw(P2, T('ONE ALREADY REACHED US', 2000, 710, { h: 54, align: 'center', w: 9, maxW: 880 }), wd('l4', 'one') - .2, { by: wd('l4', 'us', 1, true) + .2 });
tl.draw(B, T('NEUTRINO', 1700, 880, { h: 28, align: 'center', w: 5 }), tGh, { by: tGh + .8 });
tl.draw(O2, T('CAUGHT IN THE ICE', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l4', 'caught') - .2, { by: tIc + .4 });
tl.draw(B, T('SOUTH POLE, SEPT 2017', 2000, 1530, { h: 42, align: 'center', w: 6, maxW: 880 }), wd('l4', 'South') - .3, { by: wd('l4', 'Pole', 1, true) + .4 });
tl.cue(tIc, 'ding', {});

// ═════════ SCENE E — nearly 4 billion years; first source traced (19.8–26.28)
wipe(19.95);
const Bz = [1640, 1000], E5 = [2350, 1180], tFo = wd('l5', 'four'), tFi = wd('l5', 'first');
blazarFX(Bz, 26, 19.9, 26.45);
earthFX(() => E5, 50, 19.9, 26.45);
GLOW.push((g, t) => { const a = fa(t, 20.0, 26.45); if (a <= 0) return; const u = ss((t - 20.1) / 2.6), x = lerp(Bz[0] + 60, E5[0] - 60, u), y = lerp(Bz[1] + 20, E5[1] - 10, u); radial(g, x, y, 22, [[0, rgba([255, 255, 255], a)], [1, rgba([150, 210, 255], 0)]]); });
tl.draw(P, [W.dashed([[Bz[0] + 60, Bz[1] + 20], [E5[0] - 60, E5[1] - 10]], { w: 4, dash: 14, gap: 10, color: INK.white })], 20.1, { by: 22.7 });
tl.draw(P2, T('NEARLY 4 BILLION YEARS', 2000, 710, { h: 54, align: 'center', w: 9, maxW: 880 }), wd('l5', 'nearly') - .2, { by: wd('l5', 'years', 1, true) + .3 });
tl.draw(B, T('BLAZAR TXS 0506', 2080, 900, { h: 26, align: 'center', w: 4 }), wd('l5', 'traced') - .3, { by: wd('l5', 'source', 1, true) + .3 });
tl.draw(O2, T('FIRST SOURCE TRACED', 2000, 1440, { h: 54, align: 'center', w: 9, maxW: 880 }), tFi - .1, { by: wd('l5', 'source', 1, true) + .2 });
tl.cue(tFo, 'thunk', {}); tl.cue(tFi, 'chime', {});

// ═════════ SCENE F — too far to harm us; not a death ray … picture it → back (26.28–32.07)
wipe(26.43);
const tNo = wd('l6', 'But');
tempText(O2, 'FAR TOO DISTANT', 2000, 1000, 64, wd('l6', 'far') - .2, wd('l6', 'us', 1, true) + .1, tNo - .05);
tempText(B, 'NOT A DEATH RAY', 2000, 1110, 48, wd('l6', 'not') - .2, wd('l6', 'time', 1, true) + .1, tNo - .05);
tl.cue(wd('l6', 'Luckily'), 'tick', {}); tl.cue(tNo - .05, 'puff', {});
loopScene(DUR, tNo, 1e9);
tl.cue(tNo, 'glow', { dur: 1 });
smallTitle('WHAT IF A BLACK HOLE', 'AIMED ITS JET AT US?', wd('l6', 'picture') - .2, DUR - .25);
