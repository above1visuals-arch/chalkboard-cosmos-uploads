nebula(() => .8);
const NC = [2000, 960], NSEP = 70, NOM = 3;
const nsPos = (k, off) => t => { const a = NOM * (t - off) + k * Math.PI; return [NC[0] + Math.cos(a) * NSEP, NC[1] + Math.sin(a) * NSEP * .5]; };
const nsFX = (pos, tin, tout, r = 16) => sunFX(pos, r, tin, tout, { c1: [190, 220, 255], c2: [90, 140, 255] });
const RC = [2000, 1320];
const goldRingFX = (tin, tout, c = RC, s = 1) => { PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = c; const lg = g.createLinearGradient(x - 130 * s, y - 50 * s, x + 130 * s, y + 50 * s); lg.addColorStop(0, rgba([255, 240, 170], a)); lg.addColorStop(.45, rgba([225, 170, 40], a)); lg.addColorStop(1, rgba([130, 90, 10], a)); g.strokeStyle = lg; g.lineWidth = 24 * s; g.beginPath(); g.ellipse(x, y, 120 * s, 44 * s, 0, 0, TAU); g.stroke(); g.strokeStyle = rgba([255, 250, 220], .55 * a); g.lineWidth = 5 * s; g.beginPath(); g.ellipse(x, y - 6 * s, 118 * s, 40 * s, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = c; for (let k = 0; k < 3; k++) { const an = t * 1.2 + k * 2.1, gx = x + Math.cos(an) * 120 * s, gy = y + Math.sin(an) * 44 * s, tw = .5 + .5 * Math.sin(t * 5 + k * 2); radial(g, gx, gy, 16 * s, [[0, rgba([255, 250, 210], .9 * a * tw)], [1, rgba([255, 220, 120], 0)]]); } }); };
const R0 = mulberry(44), GD = Array.from({ length: 30 }, () => ({ a: R0() * TAU, sp: .25 + R0() * .35, ph: R0(), s: 3 + R0() * 4 }));
const goldDustFX = (c, tin, tout, off = 0, reach = 360) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; for (const d of GD) { const u = (((t - off) * d.sp + d.ph) % 1 + 1) % 1, r = 30 + u * reach, an = d.a + u * 1.5; radial(g, c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r * .7, d.s * 2.2, [[0, rgba([255, 225, 120], .9 * a * (1 - u))], [1, rgba([255, 190, 60], 0)]]); } });
const scene0 = (off, tin, tout) => { nsFX(nsPos(0, off), tin, tout); nsFX(nsPos(1, off), tin, tout); goldDustFX(NC, tin, tout, off); goldRingFX(tin, tout); };

// ═════════ SCENE A — two dead stars circling, gold dust flying toward a gold ring (0–3.95)
bigTitle('WHAT IF YOUR GOLD CAME', 'FROM DEAD STARS?', -1);
scene0(0, -1, 4.1);
tl.cue(0, 'hum', { dur: 3.6 }); tl.cue(wd('l1', 'crash'), 'boom', { dur: .6 });

// ═════════ SCENE B — neutron stars: what's left after a giant star explodes; a teaspoon weighs a billion tons (3.95–11.33)
wipe(4.1);
tl.draw(P2, T('NEUTRON STARS', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l2', 'Neutron') - .05, { by: wd('l2', 'stars', 1, true) + .2 });
const BS = [2000, 1050], tEx = wd('l2', 'explode');
sunFX(() => BS, 130, 4.0, tEx + .3, { k: t => 1 - .9 * ss((t - tEx) / .35) });
nsFX(() => BS, tEx + .1, 11.5, 14);
GLOW.push((g, t) => { const a = fa(t, tEx, tEx + 1, .05, .8); if (a <= 0) return; radial(g, ...BS, 380, [[0, rgba([255, 240, 220], .95 * a)], [1, rgba([255, 160, 80], 0)]]); });
tl.draw(GHOST, burst(...BS, 18, 80, 230, 9, { w: 5 }).map(s => (s.color = INK.orange, until([s], tEx + 1.2), s)), tEx, { by: tEx + .02 });
tl.cue(tEx, 'boom', { dur: 1 });
const SP = [2000, 1300], spoon = [ellipse(SP[0] - 40, SP[1], 50, 26, { w: 6, color: INK.white }), W.line(SP[0] + 8, SP[1] - 4, SP[0] + 190, SP[1] - 40, { w: 7, bow: 0, color: INK.white })];
tl.draw(P, spoon, wd('l2', 'A') - .1, { by: wd('l2', 'teaspoon', 1, true) + .1 });
lightFX(SP[0] - 40, SP[1] - 4, 26, [190, 220, 255], .9, wd('l2', 'teaspoon'), 11.5);
tl.draw(O2, T('1 BILLION TONS', 2000, 1470, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'weighs') - .1, { by: wd('l2', 'tons', 1, true) + .2 });
tl.cue(wd('l2', 'tons'), 'thunk', {});

// ═════════ SCENE C — two of them circle faster and faster until they smash together (11.33–16.89)
wipe(11.48);
tl.draw(P2, T('FASTER AND FASTER', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l3', 'faster') - .1, { by: wd('l3', 'faster', 2, true) + .2 });
const MC = [2000, 1080], t0 = 11.4, tSm = wd('l3', 'smash'), DD = tSm - t0;
const spP = k => t => { const u = clamp((t - t0) / DD), sep = 230 * Math.pow(1 - u, .55), a = 1.5 * (t - t0) + 2 * DD * u ** 3 * 2.6 + k * Math.PI; return [MC[0] + Math.cos(a) * sep, MC[1] + Math.sin(a) * sep * .5]; };
nsFX(spP(0), t0, tSm + .05, 18); nsFX(spP(1), t0, tSm + .05, 18);
GLOW.push((g, t) => { const a = fa(t, tSm - .05, 17.1, .05, .6); if (a <= 0) return; radial(g, ...MC, 420, [[0, rgba([255, 250, 235], .95 * a)], [.4, rgba([255, 190, 110], .55 * a)], [1, rgba([255, 120, 50], 0)]]); });
tl.draw(GHOST, burst(...MC, 20, 90, 260, 4, { w: 5 }).map(s => (s.color = INK.orange, until([s], tSm + 1.3), s)), tSm, { by: tSm + .02 });
tl.cue(wd('l3', 'circle'), 'stretch', { dur: 2.5 }); tl.cue(tSm, 'boom', { dur: 1.2 });
tl.draw(RD, T('SMASH!', 2000, 1470, { h: 80, align: 'center', w: 12 }), tSm - .05, { by: tSm + .5 });

// ═════════ SCENE D — seen 130 million light years away; ~1,000× brighter than a nova (16.89–26.36)
wipe(17.04);
tl.draw(P2, T('A KILONOVA', 2000, 710, { h: 66, align: 'center', w: 10 }), wd('l4', 'Telescopes') - .05, { by: wd('l4', 'happening', 1, true) + .2 });
PAINT.push((g, t) => { const a = fa(t, 16.95, 26.5); if (a <= 0) return; const p = 1 + .05 * Math.sin(t * 2); [[0, 0, 260, [255, 120, 60], .45], [-40, 20, 200, [255, 70, 90], .35], [50, -30, 170, [255, 200, 120], .5]].forEach(([dx, dy, r, c, al]) => radial(g, MC[0] + dx, MC[1] + dy, r * p, [[0, rgba(c, al * a)], [1, rgba(c, 0)]])); });
lightFX(...MC, 80, [255, 250, 230], .9, 16.95, 26.5);
tl.draw(B, T('130 MILLION LIGHT YEARS AWAY', 2000, 1430, { h: 42, align: 'center', w: 6, maxW: 900 }), wd('l4', 'hundred') - .2, { by: wd('l4', 'away', 1, true) + .3 });
tl.draw(O2, T('1,000× BRIGHTER THAN A NOVA', 2000, 1530, { h: 46, align: 'center', w: 7, maxW: 900 }), wd('l4', 'blast') - .1, { by: wd('l4', 'nova', 1, true) + .3 });
tl.cue(wd('l4', 'blast'), 'glow', { dur: 2 });

// ═════════ SCENE E — gold and platinum forged in the debris; a black hole left behind (26.36–35.78)
wipe(26.51);
tl.draw(O2, T('GOLD BEING MADE', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l5', 'heavy') - .2, { by: wd('l5', 'made', 1, true) + .2 });
PAINT.push((g, t) => { const a = fa(t, 26.45, 35.95); if (a <= 0) return; [[0, 0, 300, [255, 130, 60], .35], [-60, 30, 220, [230, 80, 100], .25]].forEach(([dx, dy, r, c, al]) => radial(g, MC[0] + dx, MC[1] + dy, r, [[0, rgba(c, al * a)], [1, rgba(c, 0)]])); });
goldDustFX(MC, wd('l5', 'glowing') - .1, 35.95, 0, 420);
const box = (x, y, sym, n, col) => [...W.rect(x - 60, y - 60, 120, 120, { w: 6 }), ...T(sym, x, y + 20, { h: 52, align: 'center', w: 8 }), ...T(n, x - 34, y - 32, { h: 20, align: 'center', w: 3 })].map(s => (s.color = col, s));
tl.draw(O, box(1760, 1440, 'Au', '79', INK.orange), wd('l5', 'gold') - .2, { by: wd('l5', 'gold', 1, true) + .3 });
tl.draw(P, box(2240, 1440, 'Pt', '78', INK.white), wd('l5', 'platinum') - .1, { by: wd('l5', 'platinum', 1, true) + .3 });
tl.cue(wd('l5', 'gold'), 'chime', {});
const tBh = wd('l5', 'black');
bhFX(...MC, 26, tBh - .3, 35.95, 0, null, { disk: 3.4 });
tl.draw(B, T('A BLACK HOLE LEFT BEHIND', 2000, 1260, { h: 38, align: 'center', w: 6, maxW: 800 }), tBh - .2, { by: wd('l5', 'behind', 1, true) + .2 });
tl.cue(tBh, 'hum', { dur: 2 });

// ═════════ SCENE F — the gold on your finger may be older than the Sun… picture that → back (35.78–39.95)
wipe(35.93);
const tPi = wd('l6', 'Picture');
goldRingFX(35.85, tPi - .05, [2000, 1100], 1.6);
tempText(O2, 'OLDER THAN THE SUN', 2000, 1440, 58, wd('l6', 'older') - .3, wd('l6', 'Sun', 1, true) + .2, tPi - .05);
tl.cue(tPi - .05, 'puff', {});
scene0(DUR, tPi, 1e9);
smallTitle('WHAT IF YOUR GOLD CAME', 'FROM DEAD STARS?', tPi + .05, DUR - .2);
