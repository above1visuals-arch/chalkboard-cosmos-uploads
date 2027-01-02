nebula(t => .8);
// Orion: painted stars + faint lines; Betelgeuse (top-left) can blow up: boom(t) 0..1
const OR = { bet: [-150, -230], bel: [150, -200], hd: [0, -330], b1: [-60, 10], b2: [0, -5], b3: [60, -20], sai: [-130, 230], rig: [170, 200] };
const OL = [['hd', 'bet'], ['hd', 'bel'], ['bet', 'b1'], ['bel', 'b3'], ['b1', 'b2'], ['b2', 'b3'], ['b1', 'sai'], ['b3', 'rig']];
const orionFX = (C, s, tin, tout, boom = () => 0, o = {}) => { const p = k => [C[0] + OR[k][0] * s, C[1] + OR[k][1] * s];
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const b = boom(t);
    g.strokeStyle = rgba([200, 215, 240], .28 * a); g.lineWidth = 3; g.setLineDash([10, 9]);
    OL.forEach(([u, v]) => { const [x0, y0] = p(u), [x1, y1] = p(v); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }); g.setLineDash([]);
    Object.keys(OR).forEach(k => { if (k === 'bet') return; const [x, y] = p(k), r = (k === 'rig' ? 16 : 11) * Math.max(.6, s);
      radial(g, x, y, r * 2.4, [[0, rgba([250, 252, 255], a)], [.35, rgba([190, 210, 255], .7 * a)], [1, rgba([150, 180, 255], 0)]]); });
    const [x, y] = p('bet'), r0 = 17 * Math.max(.6, s), R = r0 * (1 + (o.big ?? 3) * b), fl = 1 + .06 * Math.sin(t * 5) * b;
    if (b > .02) radial(g, x, y, R * 3.2 * fl, [[0, rgba([200, 225, 255], .55 * a * b)], [1, rgba([120, 160, 255], 0)]]);
    radial(g, x, y, R * 2.2 * fl, [[0, rgba([255, 255, 255], a)], [.3, rgba(b > .5 ? [215, 230, 255] : [255, 170, 110], .9 * a)], [1, rgba(b > .5 ? [140, 180, 255] : [230, 80, 40], 0)]]);
    if (b > .02) { g.strokeStyle = rgba([230, 240, 255], .5 * a * b); g.lineWidth = 4; for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + .3, r1 = R * 1.3, r2 = R * (2.6 + .3 * Math.sin(t * 3 + i)); g.beginPath(); g.moveTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); g.lineTo(x + Math.cos(an) * r2, y + Math.sin(an) * r2); g.stroke(); } }
  }); };
const loopScene = (off, tin, tout) => orionFX([2010, 1150], 1.15, tin, tout, () => 1);

// ═════════ SCENE A — the loop image: Orion with Betelgeuse blazing (0–3.0)
bigTitle('WHAT IF A GIANT STAR', 'EXPLODED TONIGHT?', -1);
loopScene(0, -1, 3.2);
tl.cue(0, 'hum', { dur: 3 }); tl.cue(wd('l1', 'exploded'), 'boom', {});

// ═════════ SCENE B — neutrinos stream through you first (3.0–9.52)
wipe(3.15);
const E2 = [2080, 1130], tFl = wd('l2', 'flood'), tHo = wd('l2', 'hours');
earthFX(() => E2, 150, 3.1, 9.7);
const NU = (() => { const R = mulberry(77); return Array.from({ length: 34 }, () => ({ y: 880 + R() * 500, v: 900 + R() * 500, d: R() * 2 })); })();
GLOW.push((g, t) => { const a = fa(t, tFl - .2, 9.7); if (a <= 0) return;
  NU.forEach(({ y, v, d }) => { const u = ((t - tFl + d) * v) % 1300; const x = 1500 + u; const lg = g.createLinearGradient(x - 160, 0, x, 0); lg.addColorStop(0, rgba([190, 230, 255], 0)); lg.addColorStop(1, rgba([210, 240, 255], .75 * a)); g.strokeStyle = lg; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 160, y); g.lineTo(x, y); g.stroke(); }); });
tl.draw(P2, T('YOU FEEL NOTHING', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'First') - .05, { by: wd('l2', 'nothing', 1, true) + .2 });
tl.cue(tFl, 'shower', { dur: 1.5 });
tl.draw(O2, T('GHOST PARTICLES', 2000, 1440, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'ghostly') - .2, { by: wd('l2', 'particles', 1, true) + .2 });
tl.draw(B, T('NEUTRINOS', 1700, 900, { h: 30, align: 'center', w: 5 }), wd('l2', 'particles') - .1, { by: wd('l2', 'zip', 1, true) + .3 });
tl.draw(B, T('HOURS BEFORE THE LIGHT', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), tHo - .1, { by: wd('l2', 'light', 1, true) + .2 });

// ═════════ SCENE C — a new light in Orion, as bright as a half Moon (9.52–13.99)
wipe(9.67);
const tLi = wd('l3', 'light'), tHa = wd('l3', 'half');
orionFX([1860, 1140], .85, 9.6, 14.2, t => ss((t - tLi + .2) / .9));
const MO = [2320, 1020];
moonFX(() => MO, 70, tHa - .3, 14.2);
PAINT.push((g, t) => { const a = fa(t, tHa - .3, 14.2); if (a <= 0) return; g.save(); g.beginPath(); g.arc(MO[0], MO[1], 72, 0, TAU); g.clip(); g.fillStyle = rgba([14, 17, 19], .88 * a); g.fillRect(MO[0] - 80, MO[1] - 80, 80, 160); g.restore(); });
tl.draw(P2, T('A NEW LIGHT IN ORION', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l3', 'brand') - .2, { by: wd('l3', 'Orion', 1, true) + .2 });
tl.draw(B, T('BETELGEUSE', 1733, 800, { h: 30, align: 'center', w: 5 }), tLi + .1, { by: wd('l3', 'Orion', 1, true) + .3 });
tl.cue(tLi, 'boom', {});
tl.draw(O2, T('AS BRIGHT AS', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l3', 'about') - .1, { by: tHa - .1 });
tl.draw(B, T('A HALF MOON', 2000, 1530, { h: 46, align: 'center', w: 7, maxW: 880 }), tHa - .1, { by: wd('l3', 'Moon', 1, true) + .3 });
tl.cue(tHa, 'chime', {});

// ═════════ SCENE D — visible in daylight for months, maybe a year (13.99–18.56)
wipe(14.14);
const tDa = wd('l4', 'daylight');
lightFX(2000, 1100, 720, [120, 170, 230], .32, 14.1, 18.75);
groundFX(14.1, 18.75, () => .6);
sunFX(() => [2300, 960], 70, 14.1, 18.75);
sunFX(() => [1760, 1040], 16, tDa - .3, 18.75, { c1: [215, 230, 255], c2: [150, 185, 255] });
tl.draw(P, hills(), 14.2, { by: 14.9 });
tl.draw(P2, T('SEEN IN DAYLIGHT', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), tDa - .3, { by: wd('l4', 'daylight', 1, true) + .2 });
tl.draw(B, T('SUPERNOVA', 1760, 1110, { h: 28, align: 'center', w: 5 }), tDa, { by: tDa + .7 });
tl.draw(O2, T('FOR MONTHS', 2000, 1230, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l4', 'months') - .1, { by: wd('l4', 'months', 1, true) + .2 });
tl.draw(B, T('MAYBE A YEAR', 2000, 1320, { h: 40, align: 'center', w: 6, maxW: 880 }), wd('l4', 'maybe') - .1, { by: wd('l4', 'year', 1, true) + .2 });
tl.cue(tDa, 'glow', { dur: 1 });

// ═════════ SCENE E — no danger: far too far away (18.56–24.13)
wipe(18.71);
const tNo5 = wd('l5', 'No'), tWa = wd('l5', 'way');
earthFX(() => [1680, 1130], 70, 18.65, 24.3);
sunFX(() => [2350, 1080], 30, 18.65, 24.3, { c1: [215, 230, 255], c2: [150, 185, 255] });
tl.draw(P2, T('ARE WE IN DANGER?', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), AT.l5 - .05, { by: wd('l5', 'danger', 1, true) + .2 });
tl.draw(RD, T('NO', 2000, 900, { h: 90, align: 'center', w: 12 }), tNo5 - .05, { by: tNo5 + .5 });
tl.draw(P, [W.dashed([[1770, 1130], [2290, 1100]], { w: 4, dash: 14, gap: 10, color: INK.white }), ...T('HUNDREDS OF LIGHT YEARS', 2020, 1190, { h: 28, align: 'center', w: 5 })], tWa - .1, { by: wd('l5', 'away', 1, true) + .3 });
tl.draw(O2, T('WAY TOO FAR TO HURT US', 2000, 1440, { h: 50, align: 'center', w: 8, maxW: 880 }), tWa + .2, { by: wd('l5', 'us', 1, true) + .2 });
tl.draw(B, T('JUST A SPECTACULAR SHOW', 2000, 1530, { h: 40, align: 'center', w: 6, maxW: 880 }), wd('l5', 'Just') - .1, { by: wd('l5', 'show', 1, true) + .1 });
tl.cue(tNo5, 'thunk', {}); tl.cue(wd('l5', 'spectacular'), 'ding', {});

// ═════════ SCENE F — tonight, or in 100,000 years … picture it → back (24.13–30.88)
wipe(24.28);
const tNo = wd('l6', 'But');
tempText(O2, 'TONIGHT', 2000, 990, 64, wd('l6', 'tonight') - .2, wd('l6', 'tonight', 1, true) + .1, tNo - .05);
tempText(B, 'OR IN 100,000 YEARS', 2000, 1090, 46, wd('l6', 'or') - .1, wd('l6', 'years', 1, true) + .1, tNo - .05);
tempText(P, 'ORION LOSES A SHOULDER', 2000, 1220, 42, wd('l6', 'Either') - .1, wd('l6', 'shoulder', 1, true) + .1, tNo - .05);
tl.cue(wd('l6', 'could'), 'tick', {}); tl.cue(tNo - .05, 'puff', {});
loopScene(DUR, tNo, 1e9);
tl.cue(tNo, 'glow', { dur: 1 });
smallTitle('WHAT IF A GIANT STAR', 'EXPLODED TONIGHT?', wd('l6', 'picture') - .2, DUR - .25);
