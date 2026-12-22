nebula(() => .8);
const PC = [2080, 1130], PR = 150, SC = [1600, 860];
const oceanPlanetFX = (pos, R, tin, tout) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t); radial(g, x, y, R * 1.32, [[.72, rgba([170, 220, 255], .45 * a)], [1, rgba([150, 200, 255], 0)]]); g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, R, 0, TAU); g.clip(); const og = g.createRadialGradient(x - R * .45, y - R * .4, R * .1, x, y, R * 1.05); og.addColorStop(0, '#9fe0ff'); og.addColorStop(.55, '#2d7fc4'); og.addColorStop(1, '#0c2747'); g.fillStyle = og; g.fillRect(x - R, y - R, 2 * R, 2 * R);
  g.fillStyle = 'rgba(255,255,255,.22)'; for (let k = 0; k < 5; k++) { wobble(g, x + ((((k * .7 + t * .03) % 2.4) + 2.4) % 2.4 - 1.2) * R, y + (-.6 + k * .3) * R, R * .45, R * .06, k * 2, .3); g.fill(); }
  const sh = g.createLinearGradient(x - R * .9, y - R * .7, x + R, y + R * .8); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(.55, 'rgba(5,8,16,.15)'); sh.addColorStop(1, 'rgba(5,8,16,.75)'); g.fillStyle = sh; g.fillRect(x - R, y - R, 2 * R, 2 * R); g.restore(); });
const wispsFX = (tin, tout, off = 0, c = PC, R = PR) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; for (let k = 0; k < 5; k++) { const u = ((((t - off) * .28 + k / 5) % 1) + 1) % 1, x0 = c[0] - R * .6 + k * R * .3, y0 = c[1] - R * .95 - u * 170; g.strokeStyle = rgba([150, 255, 190], .55 * a * Math.sin(u * Math.PI)); g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 12; i++) { const yy = y0 - i * 6, xx = x0 + Math.sin(i * .7 + (t - off) * 2 + k) * 10; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } });
const scene0 = (off, tin, tout) => { sunFX(() => SC, 30, tin, tout, { c1: [255, 150, 110], c2: [210, 60, 45] }); oceanPlanetFX(() => PC, PR, tin, tout); wispsFX(tin, tout, off); };
const hexPts = (x, y, r) => Array.from({ length: 7 }, (_, i) => [x + Math.cos(i / 6 * TAU) * r, y + Math.sin(i / 6 * TAU) * r]);
const jwstFX = (c, tin, tout) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; g.fillStyle = rgba([130, 90, 160], .6 * a); g.beginPath(); g.moveTo(c[0] - 110, c[1] + 70); g.lineTo(c[0] + 110, c[1] + 70); g.lineTo(c[0] + 70, c[1] + 110); g.lineTo(c[0] - 70, c[1] + 110); g.closePath(); g.fill(); [[0, 0], [0, -38], [0, 38], [33, -19], [33, 19], [-33, -19], [-33, 19]].forEach(([dx, dy]) => { const hg = g.createLinearGradient(c[0] + dx - 20, c[1] + dy - 20, c[0] + dx + 20, c[1] + dy + 20); hg.addColorStop(0, rgba([255, 235, 150], a)); hg.addColorStop(1, rgba([190, 140, 30], a)); g.fillStyle = hg; g.beginPath(); hexPts(c[0] + dx, c[1] + dy, 19).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); }); });

// ═════════ SCENE A — a blue ocean world near a red star, giving off a "scent" (0–3.25)
bigTitle('WHAT IF WE JUST SMELLED', 'ALIEN LIFE?', -1);
scene0(0, -1, 10.97);
tl.cue(0, 'hum', { dur: 3 });

// ═════════ SCENE B — 124 light years away, bigger than Earth, in the habitable zone (3.25–10.82)
wipe(3.4);
tl.draw(P2, T('PLANET K2-18b', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l2', 'planet') - .1, { by: wd('l2', 'away', 1, true) });
tl.draw(B, T('124 LIGHT YEARS AWAY', 2000, 1400, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l2', 'hundred') - .2, { by: wd('l2', 'away', 1, true) + .2 });
tl.draw(O2, T('BIGGER THAN EARTH', 2000, 1490, { h: 48, align: 'center', w: 8, maxW: 880 }), wd('l2', 'bigger') - .1, { by: wd('l2', 'Earth', 1, true) + .2 });
tl.draw(B, W.dashed(Array.from({ length: 30 }, (_, i) => { const an = -.2 + i / 29 * 1.4; return [SC[0] + Math.cos(an) * 560, SC[1] + Math.sin(an) * 560]; }), { w: 5, dash: 14, gap: 10, color: INK.blue }), wd('l2', 'zone') - .3, { by: wd('l2', 'liquid', 1, true) });
tl.draw(P, T('HABITABLE ZONE', 2330, 980, { h: 30, align: 'center', w: 5 }), wd('l2', 'water') - .1, { by: wd('l2', 'liquid', 1, true) + .2 });
tl.cue(wd('l2', 'liquid'), 'ding', {});

// ═════════ SCENE C — maybe a giant warm ocean under a hydrogen sky (10.82–16.49)
wipe(10.97);
tl.draw(P2, T('AN OCEAN WORLD?', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l3', 'covered') - .2, { by: wd('l3', 'ocean', 1, true) + .2 });
PAINT.push((g, t) => { const a = fa(t, 10.9, 16.65); if (a <= 0) return; const sk = g.createLinearGradient(0, 860, 0, 1180); sk.addColorStop(0, rgba([255, 230, 210], 0)); sk.addColorStop(1, rgba([255, 220, 200], .45 * a)); g.fillStyle = sk; g.fillRect(1460, 860, 1080, 320); const oc = g.createLinearGradient(0, 1180, 0, 1460); oc.addColorStop(0, rgba([60, 150, 220], .95 * a)); oc.addColorStop(1, rgba([10, 40, 90], .95 * a)); g.fillStyle = oc; g.beginPath(); g.moveTo(1460, 1460); for (let i = 0; i <= 30; i++) g.lineTo(1460 + i * 36, 1180 + 10 * Math.sin(i * .9 + t * 2)); g.lineTo(2540, 1460); g.closePath(); g.fill(); });
tl.draw(P, W.curve(Array.from({ length: 31 }, (_, i) => [1460 + i * 36, 1178 + 6 * Math.sin(i * .9)]), { w: 5, color: INK.white }), wd('l3', 'Some') - .05, { by: wd('l3', 'think') + .2 });
tl.draw(O2, T('GIANT WARM OCEAN', 2000, 1330, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l3', 'giant') - .1, { by: wd('l3', 'ocean', 1, true) + .3 });
tl.draw(B, T('HYDROGEN SKY', 2000, 1000, { h: 50, align: 'center', w: 8 }), wd('l3', 'hydrogen') - .1, { by: wd('l3', 'sky', 1, true) + .3 });
tl.cue(wd('l3', 'ocean'), 'shower', { dur: 1.3 });

// ═════════ SCENE D — Webb looked through its air; one team reported a gas made by ocean life on Earth (16.49–24.07)
wipe(16.64);
tl.draw(P2, T('WEBB SNIFFS THE AIR', 2000, 710, { h: 56, align: 'center', w: 8, maxW: 900 }), wd('l4', 'Webb') - .1, { by: wd('l4', 'air', 1, true) + .2 });
const P4 = [2240, 1000], J4 = [1680, 1080];
oceanPlanetFX(() => P4, 95, 16.55, 24.25); jwstFX(J4, 16.55, 24.25);
tl.draw(P, hexPts(J4[0], J4[1], 66).length ? [W.poly(hexPts(J4[0], J4[1], 64).flat(), { w: 4, color: INK.white })] : [], wd('l4', 'When') - .05, { by: wd('l4', 'telescope', 1, true) });
GLOW.push((g, t) => { const a = fa(t, wd('l4', 'looked') - .1, 24.25); if (a <= 0) return; g.strokeStyle = rgba([255, 240, 200], .45 * a); g.lineWidth = 6; g.beginPath(); g.moveTo(P4[0] + 140, P4[1] - 60); g.lineTo(P4[0], P4[1] - 98); g.lineTo(J4[0] + 60, J4[1] - 20); g.stroke(); });
tl.draw(O, [W.line(1640, 1300, 2360, 1300, { w: 3, bow: 0 }), W.curve(Array.from({ length: 41 }, (_, i) => { const x = lerp(1640, 2360, i / 40); return [x, 1270 + 40 * Math.exp(-(((x - 2060) / 26) ** 2))]; }), { w: 5, color: INK.orange })], wd('l4', 'reported') - .2, { by: wd('l4', 'gas', 1, true) + .2 });
tl.draw(O, T('DMS?', 2060, 1360, { h: 32, align: 'center', w: 5 }), wd('l4', 'gas') - .1, { by: wd('l4', 'gas', 1, true) + .3 });
tl.cue(wd('l4', 'gas'), 'chime', {});
tl.draw(B, T('ON EARTH: MADE BY OCEAN LIFE', 2000, 1490, { h: 40, align: 'center', w: 6, maxW: 900 }), wd('l4', 'Earth') - .2, { by: wd('l4', 'life', 1, true) + .2 });

// ═════════ SCENE E — other teams found no clear evidence; maybe just noise (24.07–30.66)
wipe(24.22);
tl.draw(RD, T('NOT SO FAST', 2000, 710, { h: 64, align: 'center', w: 10 }), wd('l5', 'But') - .05, { by: wd('l5', 'data', 1, true) + .2 });
const R5 = mulberry(5), NZ = Array.from({ length: 60 }, (_, i) => [lerp(1640, 2360, i / 59), 1180 + (R5() - .5) * 46 + 14 * Math.exp(-((((i / 59) * 720 - 420) / 30) ** 2))]);
tl.draw(P, [W.line(1640, 1240, 2360, 1240, { w: 3, bow: 0 }), W.poly(NZ.flat(), { w: 4, color: INK.white })], wd('l5', 'other') - .1, { by: wd('l5', 'data', 1, true) });
tl.draw(RD, T('NO CLEAR EVIDENCE', 2000, 1400, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l5', 'found') - .1, { by: wd('l5', 'evidence', 1, true) + .2 });
tl.draw(B, T('MAYBE JUST NOISE', 2000, 1500, { h: 48, align: 'center', w: 7, maxW: 880 }), wd('l5', 'signal') - .1, { by: wd('l5', 'noise', 1, true) + .2 });
tl.cue(wd('l5', 'evidence'), 'thunk', {});

// ═════════ SCENE F — no aliens confirmed yet… but imagine if it's real → back (30.66–34.63)
wipe(30.81);
const tBu = wd('l6', 'But');
tempText(O2, 'NO ALIENS CONFIRMED. YET.', 2000, 1110, 50, wd('l6', 'So') + .05, wd('l6', 'yet', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
scene0(DUR, tBu, 1e9);
smallTitle('WHAT IF WE JUST SMELLED', 'ALIEN LIFE?', wd('l6', 'imagine') - .2, DUR - .25);
