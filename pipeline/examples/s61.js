nebula(() => .8);
const BC = [2000, 1110], RH = 90, RP = 135;
const photonsFX = (tin, tout, off = 0, amp = () => 1) => GLOW.push((g, t) => { const a = fa(t, tin, tout) * amp(t); if (a <= 0) return; g.strokeStyle = rgba([255, 230, 170], .22 * a); g.lineWidth = 2; g.beginPath(); g.ellipse(...BC, RP, RP * .96, 0, 0, TAU); g.stroke(); for (let k = 0; k < 7; k++) { const an = (t - off) * 1.6 + k / 7 * TAU; for (let j = 0; j < 6; j++) { const aj = an - j * .07; radial(g, BC[0] + Math.cos(aj) * RP, BC[1] + Math.sin(aj) * RP * .96, 9 - j, [[0, rgba([255, 245, 210], (.95 - j * .15) * a)], [1, rgba([255, 220, 150], 0)]]); } } });
const astroL = () => [W.circle(0, -34, 13, { w: 4, lap: .3, color: INK.white }), W.arc(4, -34, 8, -1.2, 1.2, { w: 3, color: INK.blue }), W.roundRect(-11, -20, 22, 30, 6, { w: 4, color: INK.white }), ...W.rect(-21, -18, 10, 22, { w: 3, color: INK.orange }), W.line(-6, 10, -8, 30, { w: 4, bow: 0, color: INK.white }), W.line(6, 10, 8, 30, { w: 4, bow: 0, color: INK.white })];
const AP = [BC[0] + RP + 48, BC[1] - 14], AK = 1.8;
const flameFX = (tin, tout) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const f = 1 + .25 * Math.sin(t * 23) + .15 * Math.sin(t * 37); radial(g, AP[0] - 16 * AK, AP[1] + 14 * AK, 30 * f, [[0, rgba([255, 230, 160], .9 * a)], [.5, rgba([255, 140, 50], .5 * a)], [1, rgba([255, 90, 30], 0)]]); });
const scene0 = (off, tin, tout) => { bhFX(...BC, RH, tin, tout, 0, null, { disk: 2.1, tilt: .14 }); photonsFX(tin, tout, off); flameFX(tin, tout); };

// ═════════ SCENE A — you hover by a black hole while light circles it (0–3.36)
bigTitle('WHAT IF YOU STOOD NEXT', 'TO A BLACK HOLE?', -1);
scene0(0, -1, 10.3);
const A1 = at(astroL(), ...AP, { sx: AK, sy: AK }); until(A1, 3.5); tl.draw(GHOST, A1, -.9, { by: -.88 });
tl.cue(0, 'hum', { dur: 3.2 });

// ═════════ SCENE B — light itself can orbit in circles (3.36–10.14)
wipe(3.51);
tl.draw(P2, T('LIGHT ORBITS IN CIRCLES', 2000, 710, { h: 54, align: 'center', w: 8, maxW: 920 }), wd('l2', 'light') - .1, { by: wd('l2', 'circles', 1, true) + .1 });
tl.draw(P, [W.circle(...BC, RH + 6, { w: 5, lap: .15 })], wd('l2', 'event') - .1, { by: wd('l2', 'horizon', 1, true) });
tl.draw(B, T('EVENT HORIZON', 2000, 1440, { h: 44, align: 'center', w: 7, maxW: 800 }), wd('l2', 'event') - .1, { by: wd('l2', 'horizon', 1, true) + .3 });
tl.draw(O2, T('GRAVITY BENDS LIGHT', 2000, 1540, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l2', 'gravity') - .1, { by: wd('l2', 'strong', 1, true) + .3 });
tl.cue(wd('l2', 'orbit'), 'whip', { dur: 1.2 });

// ═════════ SCENE C — the photon sphere, 50 percent farther out than the horizon (10.14–16.41)
wipe(10.29);
tl.draw(P2, T('THE PHOTON SPHERE', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 900 }), wd('l3', 'called') - .1, { by: wd('l3', 'sphere', 1, true) + .2 });
bhFX(...BC, RH, 10.2, 16.6, 0, null, { disk: 2.1, tilt: .14 }); photonsFX(10.2, 16.6);
tl.draw(P, [W.circle(...BC, RH + 6, { w: 5, lap: .15 })], wd('l3', 'This') - .05, { by: wd('l3', 'shell') + .2 });
tl.draw(O, W.dashed(Array.from({ length: 61 }, (_, i) => [BC[0] + Math.cos(i / 60 * TAU) * (RP + 8), BC[1] + Math.sin(i / 60 * TAU) * (RP + 8) * .96]), { w: 4, dash: 12, gap: 10, color: INK.orange }), wd('l3', 'photon') - .2, { by: wd('l3', 'sphere', 1, true) });
tl.draw(B, [...W.arrow(BC[0], BC[1] + 4, BC[0] - RH, BC[1] + 4, { w: 3, head: 10 }), ...T('1', BC[0] - 45, BC[1] - 24, { h: 26, align: 'center', w: 4 })], wd('l3', 'It') - .1, { by: wd('l3', 'sits', 1, true) + .2 });
tl.draw(O, [...W.arrow(BC[0], BC[1] + 4, BC[0] + RP + 6, BC[1] + 4, { w: 3, head: 10 }), ...T('1.5', BC[0] + 70, BC[1] - 24, { h: 26, align: 'center', w: 4 })], wd('l3', 'fifty') - .1, { by: wd('l3', 'percent', 1, true) + .2 });
tl.draw(O2, T('50 PERCENT FARTHER OUT', 2000, 1440, { h: 48, align: 'center', w: 8, maxW: 900 }), wd('l3', 'fifty') - .1, { by: wd('l3', 'horizon', 1, true) + .2 });
tl.cue(wd('l3', 'fifty'), 'ding', {});

// ═════════ SCENE D — light from the back of your head goes all the way around (16.41–24.37)
wipe(16.56);
tl.draw(P2, T('HOVER RIGHT THERE...', 2000, 710, { h: 56, align: 'center', w: 9, maxW: 900 }), wd('l4', 'hovered') - .2, { by: wd('l4', 'there', 1, true) + .2 });
scene0(-100, 16.5, 24.6);
tl.draw(P, at(astroL(), ...AP, { sx: AK, sy: AK }), wd('l4', 'If') - .05, { by: wd('l4', 'there') });
const tL0 = wd('l4', 'light'), tL1 = wd('l4', 'eyes', 1, true);
GLOW.push((g, t) => { const a = fa(t, tL0 - .1, 24.5); if (a <= 0) return; const u = ss((t - tL0) / (tL1 - tL0)); if (u <= 0) return; g.strokeStyle = rgba([150, 255, 200], .85 * a); g.lineWidth = 5; g.beginPath(); g.ellipse(...BC, RP, RP * .96, 0, .02, .02 + u * (TAU - .04)); g.stroke(); const ae = .02 + u * (TAU - .04); radial(g, BC[0] + Math.cos(ae) * RP, BC[1] + Math.sin(ae) * RP * .96, 16, [[0, rgba([200, 255, 220], .95 * a)], [1, rgba([120, 255, 170], 0)]]); });
tl.cue(tL0, 'whip', { dur: 2.5 });
tl.draw(O2, T('ALL THE WAY AROUND', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 900 }), wd('l4', 'travel') - .1, { by: wd('l4', 'around', 1, true) + .2 });
tl.draw(B, T('BACK TO YOUR EYES', 2000, 1540, { h: 46, align: 'center', w: 7, maxW: 880 }), wd('l4', 'come') - .1, { by: tL1 + .2 });
tl.cue(tL1, 'ding', {});

// ═════════ SCENE E — you see the back of your own head; half the sky black, half bright (24.37–31.05)
wipe(24.52);
tl.draw(O2, T('THE BACK OF YOUR HEAD!', 2000, 710, { h: 54, align: 'center', w: 8, maxW: 920 }), wd('l5', 'You') - .05, { by: wd('l5', 'head', 1, true) + .2 });
const VX = 1610, VY = 880, VW = 780, VH = 520;
PAINT.push((g, t) => { const a = fa(t, 24.45, 31.2); if (a <= 0) return; g.globalAlpha = a; g.fillStyle = '#020203'; g.fillRect(VX, VY + VH / 2, VW, VH / 2); const bg = g.createLinearGradient(0, VY, 0, VY + VH / 2); bg.addColorStop(0, '#9fc3ff'); bg.addColorStop(1, '#fff2cc'); g.fillStyle = bg; g.fillRect(VX, VY, VW, VH / 2); });
tl.draw(P, W.rect(VX, VY, VW, VH, { w: 6 }), wd('l5', 'You') - .05, { by: wd('l5', 'see', 1, true) });
const HD = [2000, VY + VH / 2], head = [W.arc(HD[0], HD[1], 110, Math.PI, TAU, { w: 6, color: INK.orange }), ...Array.from({ length: 7 }, (_, i) => { const an = Math.PI * (1.1 + i * .12); return W.line(HD[0] + Math.cos(an) * 110, HD[1] + Math.sin(an) * 110, HD[0] + Math.cos(an) * 128, HD[1] + Math.sin(an) * 128, { w: 4, bow: 0, color: INK.orange }); }), ellipse(HD[0] - 116, HD[1] - 18, 12, 24, { w: 4, color: INK.orange }), ellipse(HD[0] + 116, HD[1] - 18, 12, 24, { w: 4, color: INK.orange })];
tl.draw(O, head, wd('l5', 'back') - .1, { by: wd('l5', 'head', 1, true) + .2 });
tl.cue(wd('l5', 'head'), 'boing', { dur: .5 });
tl.draw(RD, T('PITCH BLACK', 2000, VY + VH * .78, { h: 40, align: 'center', w: 6 }), wd('l5', 'Half') - .1, { by: wd('l5', 'black', 1, true) + .2 });
tl.draw(RD, T('UNUSUALLY BRIGHT', 2000, VY + 70, { h: 36, align: 'center', w: 6, maxW: 600 }), wd('l5', 'other') - .1, { by: wd('l5', 'bright', 1, true) + .2 });

// ═════════ SCENE F — you'd need powerful rockets… but picture it → back (31.05–34.8)
wipe(31.2);
const tBu = wd('l6', 'But');
tempText(B, 'NEEDS VERY POWERFUL ROCKETS', 2000, 1120, 46, wd('l6', 'Staying') + .05, wd('l6', 'rockets', 1, true) + .1, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
scene0(DUR, tBu, 1e9);
tl.draw(P, at(astroL(), ...AP, { sx: AK, sy: AK }), tBu + .05, { by: tBu + .3 });
smallTitle('WHAT IF YOU STOOD NEXT', 'TO A BLACK HOLE?', wd('l6', 'picture') - .2, DUR - .25);
