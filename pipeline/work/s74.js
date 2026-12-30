nebula(t => t > 23.4 && t < 29.9 ? .45 : .8);
// twisted space: spiral grid arms around a centre; tw(t) = how strongly space is wound; rotates with (t-off) → loop-safe
const swirlFX = (C, R, tin, tout, off = 0, tw = () => 1, w = .55, col = [150, 200, 255], sq = .5) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const q = t - off, k = tw(t), [cx, cy] = C;
  g.save(); g.lineCap = 'round';
  for (let j = 1; j <= 5; j++) { g.strokeStyle = rgba(col, .13 * a); g.lineWidth = 2.5; g.beginPath(); g.ellipse(cx, cy, R * j / 5, R * j / 5 * sq, 0, 0, TAU); g.stroke(); }
  for (let i = 0; i < 12; i++) { const th = i / 12 * TAU + q * w; g.strokeStyle = rgba(col, .32 * a); g.lineWidth = 3.2; g.beginPath();
    for (let s = 0; s <= 34; s++) { const u = s / 34, r = lerp(R * .16, R, u), an = th + k * 2.6 * (1 - u) ** 1.6; const px = cx + Math.cos(an) * r, py = cy + Math.sin(an) * r * sq; s ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.stroke(); }
  g.restore(); });
// a tiny painted "you" (helmet + body) riding an elliptical orbit
const youFX = (C, rx, ry, tin, tout, off = 0, w = .55, ph = 0) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const an = ph + (t - off) * w, x = C[0] + Math.cos(an) * rx, y = C[1] + Math.sin(an) * ry;
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(Math.sin(an) * .35); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 4.5; g.lineCap = 'round';
  g.beginPath(); g.arc(0, -22, 11, 0, TAU); g.stroke(); g.fillStyle = 'rgba(150,210,255,.55)'; g.beginPath(); g.arc(2, -22, 6, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(0, -11); g.lineTo(0, 10); g.moveTo(0, 10); g.lineTo(-9, 26); g.moveTo(0, 10); g.lineTo(9, 26); g.moveTo(-12, -4); g.lineTo(12, -4); g.stroke(); g.restore(); });
// a tiny rocket that fires backward but is dragged around anyway
const rocketFX = (C, rx, ry, tin, tout, w = .8) => GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const an = t * w, x = C[0] + Math.cos(an) * rx, y = C[1] + Math.sin(an) * ry, dir = Math.atan2(-Math.cos(an) * ry, Math.sin(an) * rx);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(dir);
  const fl = 22 + 10 * Math.sin(t * 31); radial(g, -26 - fl * .4, 0, fl, [[0, 'rgba(255,220,140,.9)'], [1, 'rgba(255,120,40,0)']]);
  g.fillStyle = 'rgba(235,240,255,.95)'; g.beginPath(); g.moveTo(26, 0); g.lineTo(-18, -12); g.lineTo(-18, 12); g.closePath(); g.fill(); g.restore(); });
const BC = [2000, 1100];
const loopScene = (off, tin, tout) => { swirlFX(BC, 400, tin, tout, off, () => 1); bhFX(...BC, 34, tin, tout, 0, null, { disk: 3.4 }); youFX(BC, 300, 150, tin, tout, off, .55, -.6); };

// ═════════ SCENE A — a little you, swept around a spinning black hole in a whirlpool of space (0–2.84)
bigTitle('WHAT IF SPACE ITSELF', 'SPUN YOU AROUND?', -1);
loopScene(0, -1, 3.1);
tl.cue(0, 'hum', { dur: 2.4 }); tl.cue(wd('l1', 'whirlpool'), 'glow', { dur: 1 });

// ═════════ SCENE B — black holes spin and wind space up like a spoon in honey (2.84–9.07)
wipe(2.99);
const tDr = wd('l2', 'drag'), tSp = wd('l2', 'spoon');
const B2 = [2000, 1080];
swirlFX(B2, 380, wd('l2', 'turn') - .2, 9.25, 0, t => 1.6 * ss((t - tDr + .2) / 2.2), .7);
bhFX(...B2, 38, 2.95, 9.25, 0, null, { disk: 3.6 });
tl.cue(tDr, 'stretch', { dur: 1.4 });
tl.draw(P2, T('BLACK HOLES SPIN', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l2', 'Black') - .05, { by: wd('l2', 'spin', 1, true) + .4 });
tl.draw(O2, T('THEY DRAG SPACE AROUND', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), tDr - .3, { by: wd('l2', 'them', 1, true) + .2 });
tl.draw(B, T('LIKE A SPOON TWISTING HONEY', 2000, 1530, { h: 40, align: 'center', w: 6, maxW: 880 }), tSp - .7, { by: wd('l2', 'honey', 1, true) - .1 });
tl.draw(P, T('FRAME DRAGGING', 2000, 800, { h: 34, align: 'center', w: 5, maxW: 800 }), wd('l2', 'like') - .1, { by: wd('l2', 'twisting', 1, true) + .2 });

// ═════════ SCENE C — the ergosphere: a rocket fires against the flow and still circles (9.07–16.33)
wipe(9.22);
const tEr = wd('l3', 'ergosphere'), tNo = wd('l3', 'nothing'), tRo = wd('l3', 'rocket');
const C3 = [2000, 1090];
swirlFX(C3, 400, 9.15, 16.5, 0, () => 1.4, .7);
bhFX(...C3, 44, 9.15, 16.5, 0, null, { disk: 3.2 });
PAINT.push((g, t) => { const a = fa(t, tEr - .1, 16.5) ; if (a <= 0) return; radial(g, C3[0], C3[1], 250, [[.55, rgba([255, 150, 60], 0)], [.9, rgba([255, 150, 60], .18 * a)], [1, rgba([255, 150, 60], 0)]]); });
tl.draw(O, [ellipse(C3[0], C3[1], 240, 130, { w: 6, color: INK.orange })], tEr - .2, { by: wd('l3', 'ergosphere', 1, true) + .3 });
rocketFX(C3, 200, 105, tRo - .2, 16.5, 1.1);
tl.cue(tEr, 'chime', {}); tl.cue(tRo, 'whip', { dur: .8 });
tl.draw(P2, T('THE ERGOSPHERE', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l3', 'Get') - .05, { by: tEr + .4 });
tl.draw(O2, T('NOTHING CAN STAND STILL', 2000, 1440, { h: 52, align: 'center', w: 8, maxW: 880 }), tNo - .2, { by: wd('l3', 'still', 1, true) + .2 });
tl.draw(B, T('EVEN A ROCKET IS DRAGGED AROUND', 2000, 1530, { h: 38, align: 'center', w: 6, maxW: 880 }), tRo - .2, { by: wd('l3', 'circling', 1, true) + .2 });

// ═════════ SCENE D — a black hole 14 Suns heavy, spinning about 950 times a second (16.33–23.55)
wipe(16.48);
const tFo = wd('l4', 'fourteen'), tNi = wd('l4', 'nine');
for (let i = 0; i < 14; i++) { const x0 = 1670 + (i % 7) * 110, y0 = 880 + Math.floor(i / 7) * 80; sunFX(() => [x0, y0], 26, tFo + i * .06, tNi - .4); }
const C4 = [2000, 1110];
swirlFX(C4, 330, tNi - .5, 23.7, 0, () => 2.2, 4.5, [255, 200, 150]);
bhFX(...C4, 46, tNi - .5, 23.7, 0, null, { disk: 3.4 });
tl.cue(tFo, 'pebbles', { dur: 1.2 }); tl.cue(tNi, 'whip', { dur: .9 });
tl.draw(P2, T('GRS 1915', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l4', 'One') - .05, { by: wd('l4', 'hole', 1, true) + .4 });
tl.draw(P, T('35,000 LIGHT YEARS AWAY', 2000, 790, { h: 32, align: 'center', w: 5, maxW: 800 }), wd('l4', 'hole', 1, true), { by: tFo + .3 });
tl.draw(B, T('14 × THE MASS OF THE SUN', 2000, 1070, { h: 40, align: 'center', w: 6, maxW: 880 }).map(s => (until([s], tNi - .45), s)), tFo - .05, { by: wd('l4', 'Sun', 1, true) + .3 });
tl.draw(O2, T('ABOUT 950 SPINS A SECOND', 2000, 1440, { h: 50, align: 'center', w: 8, maxW: 880 }), tNi - .3, { by: wd('l4', 'second', 1, true) + .2 });
tl.draw(B, T('MEASURED FROM ITS X RAYS', 2000, 1530, { h: 36, align: 'center', w: 6, maxW: 880 }), wd('l4', 'every') - .1, { by: 23.2 });

// ═════════ SCENE E — Earth drags space too; a satellite measured it (23.55–29.74)
wipe(23.7);
const tEa = wd('l5', 'Earth'), tSa = wd('l5', 'satellite'), tTi = wd('l5', 'tiniest');
const C5 = [2000, 1100];
swirlFX(C5, 330, tEa - .2, 29.9, 0, () => .35, .35, [150, 200, 255]);
earthFX(() => C5, 105, tEa - .25, 29.9, () => 1, { spin: .12 });
GLOW.push((g, t) => { const a = fa(t, tSa - .2, 29.9); if (a <= 0) return; const an = (t - tSa) * 1.2 - 1.2, x = C5[0] + Math.sin(an) * 60, y = C5[1] - Math.cos(an) * 200;
  g.save(); g.globalAlpha = a; g.translate(x, y); g.fillStyle = 'rgba(230,235,245,.95)'; g.fillRect(-9, -9, 18, 18); g.fillStyle = 'rgba(120,170,255,.9)'; g.fillRect(-36, -5, 22, 10); g.fillRect(14, -5, 22, 10); g.restore(); });
tl.draw(P, [ellipse(C5[0], C5[1], 60, 200, { w: 4, color: INK.white })], tSa - .3, { by: tSa + .5 });
tl.cue(tEa, 'ding', {}); tl.cue(tSa, 'tick', {}); tl.cue(tTi, 'tap', {});
tl.draw(P2, T('EARTH TWISTS SPACE TOO', 2000, 710, { h: 56, align: 'center', w: 8, maxW: 880 }), tEa - .1, { by: wd('l5', 'too', 1, true) + .4 });
tl.draw(O2, T('GRAVITY PROBE B', 2000, 1440, { h: 56, align: 'center', w: 9, maxW: 880 }), tSa - .1, { by: wd('l5', 'measured', 1, true) + .3 });
tl.draw(B, T('A HAIR SEEN FROM A QUARTER MILE', 2000, 1530, { h: 34, align: 'center', w: 5, maxW: 880 }), wd('l5', 'space') - .1, { by: wd('l5', 'bit', 1, true) - .1 });
tl.draw(O, T('2011', 2000, 800, { h: 36, align: 'center', w: 6 }), wd('l5', 'planet') - .1, { by: wd('l5', 'space', 1, true) });

// ═════════ SCENE F — you're stirred right now, too gently to feel… imagine → back to the loop (29.74–34.91)
wipe(29.89);
const tSo = wd('l6', 'So');
tempText(O2, 'YOU ARE STIRRED TOO', 2000, 1060, 58, wd('l6', 'Right') - .05, wd('l6', 'well', 1, true) + .2, tSo - .05);
tempText(B, 'FAR TOO GENTLY TO FEEL', 2000, 1170, 44, wd('l6', 'Just') - .1, wd('l6', 'feel', 1, true) + .1, tSo - .05);
tl.cue(tSo - .05, 'puff', {});
loopScene(DUR, tSo, 1e9);
tl.cue(tSo, 'glow', { dur: 1 });
smallTitle('WHAT IF SPACE ITSELF', 'SPUN YOU AROUND?', wd('l6', 'imagine') - .1, DUR - .25);
