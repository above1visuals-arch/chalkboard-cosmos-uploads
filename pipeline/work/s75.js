
nebula(t => t > 2.9 && t < 32.3 ? .45 : .8);
// expanding radio rings around a centre, periodic in (t-off) → loop-safe; fade(r) = brightness by radius
const ringsFX = (C, tin, tout, off = 0, maxR = 380, col = [140, 255, 190], fade = r => 1 - r / maxR, sp = 80, gap = 64, sq = 1) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const ph = ((t - off) * sp) % gap;
  g.save(); for (let r = ph; r < maxR; r += gap) { if (r < 20) continue; const al = Math.max(0, fade(r, t)); if (al <= 0) continue; g.strokeStyle = rgba(col, .55 * al * a); g.lineWidth = 4; g.beginPath(); g.ellipse(C[0], C[1], r, r * sq, 0, 0, TAU); g.stroke(); } g.restore(); });
// a small alien planet (painted, green-violet)
const alienFX = (pos, R, tin, tout) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos;
  radial(g, x, y, R * 1.5, [[.6, rgba([150, 255, 170], .25 * a)], [1, rgba([150, 255, 170], 0)]]);
  g.save(); g.globalAlpha = a; const og = g.createRadialGradient(x - R * .4, y - R * .4, R * .1, x, y, R); og.addColorStop(0, '#c7f5a8'); og.addColorStop(.6, '#5a9b6a'); og.addColorStop(1, '#233b3a'); g.fillStyle = og; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); g.restore(); });
// chalk dish (bowl + feed), standing on a little stand; r = tilt
const dishL = (k = 1) => [W.curve([[-80 * k, -22 * k], [-40 * k, 7 * k], [0, 17 * k], [40 * k, 7 * k], [80 * k, -22 * k]], { w: 7, color: INK.white }), W.line(-80 * k, -22 * k, 0, -78 * k, { w: 3, bow: 0, color: INK.white }), W.line(80 * k, -22 * k, 0, -78 * k, { w: 3, bow: 0, color: INK.white }), W.circle(0, -82 * k, 6, { w: 4, lap: .3, color: INK.orange })];
const AP = [2330, 960], EP = [1800, 1190];
const alienDish = () => [...at(dishL(.7), AP[0] - 30, AP[1] + 30, { r: -2.2 })];
const loopScene = (off, tin, tout) => { earthFX(() => EP, 78, tin, tout, () => 1, { spin: 0 }); ringsFX(EP, tin, tout, off, 560, [140, 255, 190], r => r < 100 ? 1 : 1 - (r - 100) / 460); alienFX(AP, 50, tin, tout); };

// ═════════ SCENE A — Earth humming out radio rings, an alien dish on a green world listening (0–2.89)
bigTitle('WHAT IF ALIENS ARE', 'LISTENING TO OUR TV?', -1);
loopScene(0, -1, 3.05);
if (!THUMB) { const D0 = alienDish(); until(D0, 3.04); tl.draw(GHOST, D0, -.9, { by: -.88 }); }
tl.cue(0, 'hum', { dur: 2.4 }); tl.cue(wd('l1', 'listening'), 'glow', { dur: 1 });

// ═════════ SCENE B — 120 years of radio: a bubble of old shows flying out at light speed (2.89–10.56)
wipe(3.04);
const B2 = [2000, 1120], tBu = wd('l2', 'bubble');
earthFX(() => B2, 50, 2.95, 10.7, () => 1, { spin: .05 });
ringsFX(B2, wd('l2', 'leaked') - .2, 10.7, 0, 420, [140, 255, 190], r => .35 + .65 * (1 - r / 420), 110, 48);
PAINT.push((g, t) => { const a = fa(t, tBu - .2, 10.7); if (a <= 0) return; const R = 420 * ss((t - tBu + .2) / 1.2); radial(g, ...B2, Math.max(1, R), [[0, rgba([120, 255, 180], .03 * a)], [.85, rgba([120, 255, 180], .1 * a)], [1, rgba([120, 255, 180], 0)]]); });
const tv = (x, y) => [W.rect(x - 34, y - 24, 68, 48, { w: 5 }), W.line(x - 12, y - 24, x - 26, y - 50, { w: 4, bow: 0 }), W.line(x + 12, y - 24, x + 26, y - 50, { w: 4, bow: 0 })];
tl.draw(B, [...tv(1720, 960), ...tv(2280, 1270)], wd('l2', 'old') - .15, { by: wd('l2', 'shows', 1, true) + .15 });
tl.cue(wd('l2', 'leaked'), 'stretch', { dur: 1.4 }); tl.cue(tBu, 'boing', {});
tl.draw(P2, T('120 YEARS OF RADIO', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'We') - .05, { by: wd('l2', 'years', 1, true) + .2 });
tl.draw(P, T('FIRST VOICE BROADCAST: 1906', 2000, 795, { h: 30, align: 'center', w: 5, maxW: 800 }), wd('l2', 'twenty') - .1, { by: wd('l2', 'huge') + .3 });
tl.draw(O2, T('A BUBBLE OF OLD SHOWS', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), tBu - .4, { by: wd('l2', 'shows', 1, true) + .3 });
tl.draw(B, T('FLYING OUT AT LIGHT SPEED', 2000, 1530, { h: 40, align: 'center', w: 6, maxW: 880 }), wd('l2', 'flying') - .1, { by: wd('l2', 'speed', 1, true) + .1 });

// ═════════ SCENE C — before the nearest star the rings dissolve into noise; phone towers far too faint (10.56–17.82)
wipe(10.71);
const C3 = [1680, 1130], S3 = [2330, 1110], tFa = wd('l3', 'fades'), tPh = wd('l3', 'phone');
earthFX(() => C3, 46, 10.65, 18, () => 1, { spin: .05 });
ringsFX(C3, 10.65, 18, 0, 650, [140, 255, 190], (r, t) => (1 - .55 * ss((t - tFa) / 1.5)) * (1 - r / 420), 90, 60);
sunFX(() => S3, 30, wd('l3', 'nearest') - .3, 18, { c1: [255, 210, 150], c2: [240, 120, 70] });
const RN = mulberry(75), NZ = Array.from({ length: 260 }, () => [1880 + RN() * 380, 890 + RN() * 460, RN() * TAU]);
GLOW.push((g, t) => { const a = fa(t, tFa - .2, 18); if (a <= 0) return; NZ.forEach(([x, y, p]) => { const f = .3 + .7 * Math.abs(Math.sin(t * 9 + p * 5)); g.fillStyle = rgba([210, 220, 230], .35 * f * a); g.fillRect(x, y, 4, 4); }); });
tl.cue(tFa, 'shower', {}); tl.cue(tPh, 'tick', {});
tl.draw(P, T('NEAREST STAR', 2330, 1200, { h: 28, align: 'center', w: 4, maxW: 300 }), wd('l3', 'nearest') - .1, { by: wd('l3', 'star', 1, true) + .2 });
tl.draw(P2, T('IT FADES INTO NOISE', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), tFa - .2, { by: wd('l3', 'noise', 1, true) + .3 });
tl.draw(O2, T('PHONE TOWERS: TOO FAINT', 2000, 1440, { h: 50, align: 'center', w: 8, maxW: 880 }), tPh - .3, { by: wd('l3', 'faint', 1, true) + .2 });
tl.draw(B, T('EVEN 10 LIGHT YEARS AWAY', 2000, 1530, { h: 38, align: 'center', w: 6, maxW: 880 }), wd('l3', 'far') - .1, { by: 17.6 });

// ═════════ SCENE D — planetary radar: a giant dish fires pulses at an asteroid (17.82–24.16)
wipe(17.97);
const DP = [1790, 1240], AS = [2300, 890], tPl = wd('l4', 'planetary'), tPu = wd('l4', 'pulses');
const dishAng = Math.atan2(AS[1] - DP[1], AS[0] - DP[0]) + Math.PI / 2;
tl.draw(P, [...at(dishL(1.3), DP[0], DP[1], { r: dishAng }), W.line(DP[0], DP[1] + 15, DP[0] - 40, DP[1] + 120, { w: 6, bow: 0 }), W.line(DP[0], DP[1] + 15, DP[0] + 40, DP[1] + 120, { w: 6, bow: 0 }), W.line(1620, DP[1] + 120, 1980, DP[1] + 120, { w: 5, bow: 0 })], wd('l4', 'Giant') - .2, { by: wd('l4', 'dishes', 1, true) + .1 });
PAINT.push((g, t) => { const a = fa(t, wd('l4', 'asteroids') - .5, 24.3); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(...AS); g.rotate(t * .4); g.fillStyle = '#8a7a6a'; wobble(g, 0, 0, 46, 32, 3, .2); g.fill(); g.fillStyle = 'rgba(40,30,25,.5)'; g.beginPath(); g.arc(-10, -6, 9, 0, TAU); g.arc(16, 8, 6, 0, TAU); g.fill(); g.restore(); });
const F = [DP[0] + Math.cos(dishAng - Math.PI / 2) * 100, DP[1] + Math.sin(dishAng - Math.PI / 2) * 100];
GLOW.push((g, t) => { const a = fa(t, tPu - .1, 24.3); if (a <= 0) return; const dx = AS[0] - F[0], dy = AS[1] - F[1], D = Math.hypot(dx, dy);
  for (let k = 0; k < 3; k++) { const u = (((t - tPu) * 1.3 + k / 3) % 1 + 1) % 1, x = F[0] + dx * u, y = F[1] + dy * u; g.strokeStyle = rgba([255, 200, 120], .9 * a * (1 - u * .5)); g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dx / D * 60, y - dy / D * 60); g.stroke(); }
  g.strokeStyle = rgba([255, 200, 120], .18 * a); g.lineWidth = 3; g.beginPath(); g.moveTo(...F); g.lineTo(...AS); g.stroke(); });
[0, 1, 2, 3].forEach(i => tl.cue(tPu + i * .26, 'tap', {})); tl.cue(tPl, 'chime', {});
tl.draw(P2, T('OUR LOUDEST SHOUT', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l4', 'Our') - .05, { by: wd('l4', 'shout', 1, true) + .3 });
tl.draw(O2, T('PLANETARY RADAR', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tPl - .1, { by: wd('l4', 'radar', 1, true) + .3 });
tl.draw(B, T('LIKE ARECIBO, PUERTO RICO', 2000, 1530, { h: 38, align: 'center', w: 6, maxW: 880 }), wd('l4', 'fire') - .1, { by: wd('l4', 'asteroids', 1, true) + .2 });

// ═════════ SCENE E — the pulses race across the galaxy; aliens with our tech catch them 12,000 light years away (24.16–32.22)
wipe(24.31);
const E1 = [1660, 1300], E2 = [2340, 900], tAl = wd('l5', 'Aliens'), tTw = wd('l5', 'twelve');
earthFX(() => E1, 34, 24.25, 32.4, () => 1, { spin: .05 });
alienFX(E2, 40, tAl - .2, 32.4);
tl.draw(P, at(dishL(.6), E2[0] - 20, E2[1] + 30, { r: -2.15 }), tAl - .05, { by: wd('l5', 'ours', 1, true) });
GLOW.push((g, t) => { const a = fa(t, wd('l5', 'catch') - .2, 32.4); if (a <= 0) return; const dx = E2[0] - E1[0], dy = E2[1] - E1[1], D = Math.hypot(dx, dy);
  for (let k = 0; k < 4; k++) { const u = (((t - tAl) * .55 + k / 4) % 1 + 1) % 1, x = E1[0] + dx * u, y = E1[1] + dy * u; g.strokeStyle = rgba([255, 200, 120], .85 * a * (1 - .6 * u)); g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - dx / D * 46, y - dy / D * 46); g.stroke(); }
  radial(g, ...E2, 70, [[0, rgba([255, 220, 150], .35 * a * (.6 + .4 * Math.sin(t * 6)))], [1, rgba([255, 200, 120], 0)]]); });
tl.cue(tAl, 'whip', { dur: .8 }); tl.cue(tTw, 'ding', {}); tl.cue(wd('l5', 'quadrillion'), 'pebbles', { dur: 1.1 });
tl.draw(O2, T('WITH TELESCOPES LIKE OURS', 2000, 1440, { h: 46, align: 'center', w: 7, maxW: 880 }), tAl - .1, { by: wd('l5', 'ours', 1, true) + .3 });
tl.draw(P2, T('12,000 LIGHT YEARS', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), tTw - .1, { by: wd('l5', 'away', 1, true) + .2 });
tl.draw(P, T('PENN STATE STUDY, 2025', 2000, 795, { h: 30, align: 'center', w: 5, maxW: 800 }), wd('l5', 'away', 1, true), { by: wd('l5', 'seventy') + .2 });
tl.draw(B, T('ABOUT 70 QUADRILLION MILES', 2000, 1530, { h: 38, align: 'center', w: 6, maxW: 880 }), wd('l5', 'About') - .1, { by: wd('l5', 'miles', 1, true) + .2 });

// ═════════ SCENE F — probably no TV… but radar, maybe. So, imagine → back to the loop (32.22–37.61)
wipe(32.37);
const tSo = wd('l6', 'So', 2);
tempText(O2, 'PROBABLY NO TV SHOWS', 2000, 1060, 56, wd('l6', 'they') - .05, wd('l6', 'shows', 1, true) + .1, tSo - .05);
tempText(B, 'BUT OUR RADAR? MAYBE.', 2000, 1170, 48, wd('l6', 'But') - .1, wd('l6', 'Maybe', 1, true) + .1, tSo - .05);
tl.cue(tSo - .05, 'puff', {});
loopScene(DUR, tSo, 1e9);
tl.draw(P, alienDish(), tSo + .05, { by: tSo + .4 });
tl.cue(tSo, 'glow', { dur: 1 });
smallTitle('WHAT IF ALIENS ARE', 'LISTENING TO OUR TV?', wd('l6', 'imagine') - .15, DUR - .25);
