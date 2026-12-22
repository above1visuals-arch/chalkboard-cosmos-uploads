nebula(t => (t > 19.6 && t < 26.1 ? .35 : .8));
const EC = [2000, 1110], ER = 108, TILT = .27, ROT = -.33;
const RB = [[1.45, 1.75, [170, 165, 155], .45], [1.78, 2.15, [225, 220, 205], .85], [2.2, 2.45, [195, 190, 175], .65]];
const ringPart = (pos, R, tin, tout, back) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t); for (const [r0, r1, c, al] of RB) for (let i = 0; i < 4; i++) { const rr = R * lerp(r0, r1, (i + .5) / 4); g.strokeStyle = rgba(c.map(v => v * (i % 2 ? .88 : 1)), al * a * (back ? .75 : 1)); g.lineWidth = R * (r1 - r0) / 4 * 1.05; g.beginPath(); g.ellipse(x, y, rr, rr * TILT, ROT, back ? Math.PI : 0, back ? TAU : Math.PI); g.stroke(); } });
const ringedEarth = (pos, R, tin, tout) => { ringPart(pos, R, tin, tout, true); earthFX(pos, R, tin, tout, () => 1, { spin: 0 }); ringPart(pos, R, tin, tout, false);
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t); for (let k = 0; k < 14; k++) { const an = t * .35 + k / 14 * TAU, rr = R * (1.8 + .3 * Math.sin(k * 2.1)); const lx = Math.cos(an) * rr, ly = Math.sin(an) * rr * TILT; if (Math.sin(an) < 0 && Math.abs(lx) < R) continue; radial(g, x + lx * Math.cos(ROT) - ly * Math.sin(ROT), y + lx * Math.sin(ROT) + ly * Math.cos(ROT), 7, [[0, rgba([255, 255, 240], .8 * a)], [1, rgba([255, 255, 240], 0)]]); } }); };
// sky arcs over a landscape
const skyArc = (cx, cy, rx, ry, w, tin, tout, al = 1) => PAINT.push((g, t) => { const a = fa(t, tin, tout) * al; if (a <= 0) return; RB.forEach(([r0, r1, c, ba], i) => { const k = lerp(.8, 1.15, i / 2); g.strokeStyle = rgba(c, ba * a); g.lineWidth = w * (r1 - r0) * 2.2; g.beginPath(); g.ellipse(cx, cy, rx * k, ry * k, 0, Math.PI, TAU); g.stroke(); }); });

// ═════════ SCENE A — Earth with Saturn-like rings (0–2.26)
bigTitle('WHAT IF EARTH', 'HAD RINGS LIKE SATURN?', -1);
ringedEarth(() => EC, ER, -1, 2.41);
tl.cue(0, 'hum', { dur: 2.2 }); tl.cue(wd('l1', 'rings'), 'glow', { dur: 1 });

// ═════════ SCENE B — from the equator: a thin bright line across the sky (2.26–8.82)
wipe(2.41);
tl.draw(P2, T('FROM THE EQUATOR', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'From') - .05, { by: wd('l2', 'equator', 1, true) + .2 });
groundFX(2.35, 8.95);
tl.draw(P, hills(), wd('l2', 'From'), { by: wd('l2', 'equator', 1, true) });
const tLn = wd('l2', 'thin');
PAINT.push((g, t) => { const a = fa(t, tLn - .2, 8.95); if (a <= 0) return; const u = ss((t - tLn + .2) / 1.2); g.strokeStyle = rgba([245, 240, 225], .9 * a); g.lineWidth = 7; g.beginPath(); g.ellipse(2000, HZ + 20, 560, 560, 0, Math.PI, Math.PI + Math.PI * u); g.stroke(); });
GLOW.push((g, t) => { const a = fa(t, tLn, 8.95); if (a <= 0) return; g.strokeStyle = rgba([255, 255, 240], .25 * a); g.lineWidth = 18; g.beginPath(); g.ellipse(2000, HZ + 20, 560, 560, 0, Math.PI, TAU); g.stroke(); });
tl.cue(tLn, 'stretch', { dur: 1.2 });
tl.draw(O2, T('A THIN BRIGHT LINE', 2000, 1530, { h: 50, align: 'center', w: 8, maxW: 880 }), tLn - .1, { by: wd('l2', 'line', 1, true) + .3 });
tl.draw(B, [...T('EAST', 1560, 1400, { h: 30, align: 'center', w: 5 }), ...T('WEST', 2440, 1400, { h: 30, align: 'center', w: 5 })], wd('l2', 'east') - .2, { by: wd('l2', 'west', 1, true) + .2 });

// ═════════ SCENE C — farther north: a giant glowing arch, day and night (8.82–13.73)
wipe(8.97);
tl.draw(P2, T('FARTHER NORTH', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l3', 'Farther') - .05, { by: wd('l3', 'north', 1, true) + .2 });
skyArc(2000, HZ + 60, 430, 380, 62, wd('l3', 'spread') - .2, 13.9);
groundFX(8.9, 13.9, () => .3);
tl.draw(P, hills(), wd('l3', 'Farther'), { by: wd('l3', 'north', 1, true) });
tl.draw(O2, T('A GIANT GLOWING ARCH', 2000, 1530, { h: 48, align: 'center', w: 8, maxW: 900 }), wd('l3', 'giant') - .1, { by: wd('l3', 'arch', 1, true) + .2 });
tl.draw(B, T('DAY AND NIGHT', 2000, 1170, { h: 44, align: 'center', w: 7 }), wd('l3', 'visible') - .1, { by: wd('l3', 'night', 1, true) + .2 });
tl.cue(wd('l3', 'arch'), 'chime', {});

// ═════════ SCENE D — huge shadows: colder, darker winters (13.73–19.65)
wipe(13.88);
tl.draw(P2, T('HUGE SHADOWS', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l4', 'cast') - .1, { by: wd('l4', 'shadows', 1, true) + .2 });
const E4 = [2080, 1110], tSh = wd('l4', 'shadows');
sunFX(() => [1570, 930], 34, 13.8, 19.8);
ringedEarth(() => E4, ER, 13.8, 19.8);
PAINT.push((g, t) => { const a = fa(t, tSh - .2, 19.8); if (a <= 0) return; g.save(); g.beginPath(); g.arc(...E4, ER, 0, TAU); g.clip(); g.translate(...E4); g.rotate(ROT); g.fillStyle = rgba([5, 8, 16], .65 * a); g.fillRect(-ER, ER * .25, 2 * ER, ER * .32); g.fillStyle = rgba([5, 8, 16], .4 * a); g.fillRect(-ER, ER * .6, 2 * ER, ER * .18); g.restore(); });
tl.draw(RD, W.arrow(E4[0] + 150, E4[1] + 160, E4[0] + 40, E4[1] + 50, { w: 4, head: 14 }), tSh - .1, { by: tSh + .5 });
tl.cue(tSh, 'thunk', {});
tl.draw(O2, T('COLDER, DARKER WINTERS', 2000, 1500, { h: 48, align: 'center', w: 8, maxW: 900 }), wd('l4', 'Winters') - .1, { by: wd('l4', 'darker', 1, true) + .2 });

// ═════════ SCENE E — nights so bright that most stars are harder to see (19.65–26.0)
wipe(19.8);
tl.draw(P2, T('BRIGHT NIGHTS', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l5', 'night') - .1, { by: wd('l5', 'sunlight', 1, true) + .2 });
lightFX(2000, HZ - 200, 560, [255, 250, 230], .35, wd('l5', 'their') - .1, 26.15);
skyArc(2000, HZ + 60, 430, 380, 62, 19.75, 26.15);
groundFX(19.75, 26.15, t => .3 + .4 * ss((t - wd('l5', 'bright')) / 1));
tl.draw(P, hills(), wd('l5', 'And') - .05, { by: wd('l5', 'night', 1, true) });
tl.cue(wd('l5', 'bright'), 'glow', { dur: 1.5 });
tl.draw(O2, T('STARS HARDER TO SEE', 2000, 1530, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l5', 'most') - .2, { by: wd('l5', 'see', 1, true) + .2 });

// ═════════ SCENE F — Earth may once have had a ring… picture it → back (26.0–30.44)
wipe(26.15);
const tSo = wd('l6', 'So');
tempText(O2, 'EARTH MAY HAVE HAD A RING', 2000, 1080, 48, wd('l6', 'Scientists') + .05, wd('l6', 'ring', 1, true) + .2, tSo - .05);
tempText(B, '466 MILLION YEARS AGO', 2000, 1180, 36, wd('l6', 'long') - .1, wd('l6', 'ago', 1, true) + .3, tSo - .05);
tl.cue(tSo - .05, 'puff', {});
ringedEarth(() => EC, ER, tSo, 1e9);
smallTitle('WHAT IF EARTH', 'HAD RINGS LIKE SATURN?', wd('l6', 'picture') - .2, DUR - .25);
