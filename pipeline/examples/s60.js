nebula(t => t > 22.8 && t < 32.9 ? .45 : .85);
const SC = [1990, 1130], ORX = 330, ORY = 100;
const ePos = off => t => { const a = (t - off) * .55 + 1.1; return [SC[0] + Math.cos(a) * ORX, SC[1] + Math.sin(a) * ORY]; };
const orbitScene = (off, tin, tout, sunK = () => 1) => { sunFX(() => SC, 66, tin, tout, { k: sunK }); earthFX(ePos(off), 26, tin, tout); };
const tCo = wd('l1', 'hole') - .1;

// ═════════ SCENE A — the Sun with Earth orbiting… then it collapses (0–2.83)
bigTitle('WHAT IF THE SUN TURNED', 'INTO A BLACK HOLE?', -1);
orbitScene(0, -1, 3.0, t => 1 - ss((t - tCo) / .5) * .999);
bhFX(...SC, 12, tCo + .35, 10.85, 0, null, { disk: 3 });
GLOW.push((g, t) => { const a = fa(t, tCo + .3, tCo + .9, .05, .5); if (a <= 0) return; radial(g, ...SC, 260, [[0, rgba([255, 255, 240], .9 * a)], [1, rgba([255, 200, 120], 0)]]); });
tl.cue(0, 'hum', { dur: 2.5 }); tl.cue(tCo + .3, 'boom', { dur: 1 });

// ═════════ SCENE B — Earth is not sucked in: same mass, same orbit (2.83–10.67)
wipe(2.98);
earthFX(ePos(0), 26, 2.9, 10.85);
tl.draw(P2, T('NOT SUCKED IN!', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l2', 'Earth') - .1, { by: wd('l2', 'in', 1, true) + .1 });
tl.draw(P, W.dashed(Array.from({ length: 61 }, (_, i) => [SC[0] + Math.cos(i / 60 * TAU) * ORX, SC[1] + Math.sin(i / 60 * TAU) * ORY]), { w: 3, dash: 12, gap: 10, color: INK.white }), wd('l2', 'The') - .1, { by: wd('l2', 'mass', 1, true) });
tl.draw(O2, T('SAME MASS', 2000, 1440, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l2', 'same') - .1, { by: wd('l2', 'mass', 1, true) + .2 });
tl.draw(B, T('SAME ORBIT', 2000, 1540, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l2', 'orbit') - .1, { by: wd('l2', 'same', 2, true) + .2 });
tl.cue(wd('l2', 'same', 2), 'ding', {});

// ═════════ SCENE C — less than four miles across (10.67–16.28)
wipe(10.82);
tl.draw(P2, T('BUT TINY', 2000, 710, { h: 66, align: 'center', w: 10 }), wd('l3', 'tiny') - .2, { by: wd('l3', 'tiny', 1, true) + .2 });
sunFX(() => SC, 330, 10.75, wd('l3', 'squeezed'), { k: () => 1 });
const tSq = wd('l3', 'squeezed');
tl.draw(O, [W.circle(...SC, 335, { w: 6, lap: .05 })].map(s => (until([s], tSq + .6), s)), wd('l3', 'All') - .1, { by: wd('l3', 'mass', 1, true) });
tl.draw(B, T('THE SUN', SC[0], SC[1] + 20, { h: 40, align: 'center', w: 6 }).map(s => (until([s], tSq + .6), s)), wd('l3', 'All'), { by: wd('l3', 'that', 1, true) + .2 });
bhFX(...SC, 6, tSq + .2, 16.45, 0, null, { disk: 3 });
tl.cue(tSq, 'crush', { dur: .8 });
tl.draw(RD, [...W.arrow(SC[0] + 150, SC[1] - 110, SC[0] + 22, SC[1] - 12, { w: 4, head: 14 }), ...T('HERE', SC[0] + 180, SC[1] - 140, { h: 36, align: 'center', w: 6 })], wd('l3', 'ball') - .2, { by: wd('l3', 'ball', 1, true) + .3 });
tl.draw(O2, T('UNDER 4 MILES WIDE', 2000, 1500, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l3', 'less') - .1, { by: wd('l3', 'across', 1, true) + .2 });

// ═════════ SCENE D — for ~8 minutes nothing changes: the last sunlight is on its way (16.28–22.87)
wipe(16.43);
tl.draw(P2, T('8 MINUTES OF LIGHT', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 900 }), wd('l4', 'eight') - .1, { by: wd('l4', 'minutes', 1, true) + .2 });
const BL = [1600, 1110], EL = [2320, 1110], tLs = wd('l4', 'last');
bhFX(...BL, 14, 16.35, 23.0, 0, null, { disk: 3 });
earthFX(() => EL, 60, 16.35, 23.0);
GLOW.push((g, t) => { const a = fa(t, 16.4, 23.0); if (a <= 0) return; const x0 = lerp(BL[0] + 40, EL[0] - 20, ss((t - 16.6) / (wd('l4', 'us', 1, true) - 16.6))); for (let k = 0; k < 5; k++) { const x = x0 - k * 24; if (x < BL[0] + 30) break; g.strokeStyle = rgba([255, 225, 150], (.6 - k * .11) * a); g.lineWidth = 6 - k; g.beginPath(); g.arc(x - 300, 1110, 300, -.28, .28); g.stroke(); } });
tl.cue(wd('l4', 'eight'), 'tick', {}); tl.cue(wd('l4', 'minutes'), 'tick', {}); tl.cue(wd('l4', 'nothing'), 'tick', {});
tl.draw(O2, T('LAST SUNLIGHT', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tLs - .1, { by: wd('l4', 'sunlight', 1, true) + .2 });
tl.draw(B, T('STILL ON ITS WAY', 2000, 1540, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l4', 'still') - .1, { by: wd('l4', 'us', 1, true) + .2 });

// ═════════ SCENE E — then darkness: oceans freeze, a frozen world (22.87–29.85)
wipe(23.02);
tl.draw(P2, T('THEN DARKNESS', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l5', 'Then') - .05, { by: wd('l5', 'darkness', 1, true) + .2 });
const E5 = [2000, 1120], tFr = wd('l5', 'freeze');
earthFX(() => E5, 150, 22.95, 30.0, () => 1, { spin: .02 });
PAINT.push((g, t) => { const a = fa(t, 22.95, 30.0); if (a <= 0) return; g.save(); g.beginPath(); g.arc(...E5, 150, 0, TAU); g.clip(); g.fillStyle = rgba([5, 8, 18], .45 * a); g.fillRect(E5[0] - 150, E5[1] - 150, 300, 300); const u = ss((t - tFr + .3) / 2.2); const ig = g.createLinearGradient(0, E5[1] - 150, 0, E5[1] + 150); ig.addColorStop(0, rgba([235, 245, 255], .95 * a * u)); ig.addColorStop(.5, rgba([200, 225, 245], .55 * a * u)); ig.addColorStop(1, rgba([235, 245, 255], .95 * a * u)); g.fillStyle = ig; g.fillRect(E5[0] - 150, E5[1] - 150, 300, 300); g.restore(); });
tl.draw(P, [W.circle(...E5, 153, { w: 6, lap: .2 })], wd('l5', 'Then'), { by: wd('l5', 'darkness', 1, true) });
tl.draw(B, [1700, 2300].flatMap(x => [...sparkle(x, 960, 22, { w: 4 }), W.line(x - 16, 944, x + 16, 976, { w: 3, bow: 0 }), W.line(x + 16, 944, x - 16, 976, { w: 3, bow: 0 })]).map(s => (s.color = INK.blue, s)), tFr - .2, { by: tFr + .5 });
tl.cue(tFr, 'crush', { dur: 1 });
tl.draw(O2, T('A FROZEN WORLD', 2000, 1460, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'Earth') - .1, { by: wd('l5', 'world', 1, true) + .2 });

// ═════════ SCENE F — the Sun is too small… but picture it → back (29.85–33.94)
wipe(30.0);
const tBu = wd('l6', 'But');
tempText(B, 'TOO SMALL TO EVER DO IT', 2000, 1120, 50, wd('l6', 'Sun') - .1, wd('l6', 'hole', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
orbitScene(DUR, tBu, 1e9);
tl.cue(tBu, 'glow', { dur: 1 });
smallTitle('WHAT IF THE SUN TURNED', 'INTO A BLACK HOLE?', wd('l6', 'picture') - .2, DUR - .25);
