nebula(t => t > 3 && t < 29.1 ? .35 : .8);
// painted Mars: rusty ball, dark drifting patches, white polar cap; glowing pin at the rock site (periodic in t-off → loop-safe)
const marsFX = (c, R, tin, tout, off = 0, pin = () => 0) => { const RR = mulberry(72), PT = Array.from({ length: 9 }, () => ({ x: RR() * 2.4 - 1.2, y: (RR() - .5) * 1.4, rx: .12 + RR() * .25, ry: .06 + RR() * .12, sd: Math.floor(RR() * 9) }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = c, sp = (t - off) * .06;
    radial(g, x, y, R * 1.45, [[.65, rgba([255, 140, 90], .28 * a)], [1, rgba([255, 120, 70], 0)]]);
    g.save(); g.beginPath(); g.arc(x, y, R, 0, TAU); g.clip(); g.globalAlpha = a;
    const mg = g.createRadialGradient(x - R * .4, y - R * .45, R * .05, x, y, R * 1.05); mg.addColorStop(0, '#f2b083'); mg.addColorStop(.55, '#c4643a'); mg.addColorStop(1, '#5a2414'); g.fillStyle = mg; g.fillRect(x - R, y - R, 2 * R, 2 * R);
    PT.forEach(({ x: px0, y: py, rx, ry, sd }) => { const px = ((px0 + sp + 1.2) % 2.4 + 2.4) % 2.4 - 1.2; g.fillStyle = 'rgba(90,35,20,.45)'; wobble(g, x + px * R, y + py * R, rx * R, ry * R, sd); g.fill(); });
    g.fillStyle = 'rgba(255,250,240,.85)'; wobble(g, x, y - R * .93, R * .38, R * .12, 3); g.fill();
    const sh = g.createLinearGradient(x - R * .9, y - R * .6, x + R, y + R * .7); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(.55, 'rgba(5,8,16,.14)'); sh.addColorStop(1, 'rgba(5,8,16,.78)'); g.fillStyle = sh; g.fillRect(x - R, y - R, 2 * R, 2 * R);
    g.restore(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const p = pin(t); if (p <= 0) return; const [x, y] = c, q = t - off, ph = ((q * .6) % 1 + 1) % 1, pu = .6 + .4 * Math.sin(q * 3), px = x - R * .2, py = y + R * .05;
    radial(g, px, py, R * .38 * pu, [[0, rgba([150, 255, 190], .9 * a * p)], [.35, rgba([90, 255, 160], .4 * a * p)], [1, rgba([90, 255, 160], 0)]]);
    g.strokeStyle = rgba([150, 255, 190], .7 * a * p * (1 - ph)); g.lineWidth = 5; g.beginPath(); g.arc(px, py, R * (.12 + .4 * ph), 0, TAU); g.stroke(); }); };
// painted arrowhead rock with leopard spots: spots(t) 0..1
const ROCKP = [[-1, .55], [-.75, -.15], [-.2, -.6], [.35, -.7], [1, -.1], [.75, .45], [.1, .7]];
const rockFX = (c, s, tin, tout, spots = () => 0) => { const RR = mulberry(7272), SP = Array.from({ length: 16 }, () => ({ x: (RR() - .5) * 1.3, y: (RR() - .5) * .7, r: .035 + RR() * .05 }));
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = c; g.save(); g.globalAlpha = a;
    g.beginPath(); ROCKP.forEach(([px, py], i) => i ? g.lineTo(x + px * s, y + py * s) : g.moveTo(x + px * s, y + py * s)); g.closePath();
    const rg = g.createLinearGradient(x - s, y - s * .7, x + s, y + s * .7); rg.addColorStop(0, '#d9774a'); rg.addColorStop(.6, '#a8462a'); rg.addColorStop(1, '#5c2414'); g.fillStyle = rg; g.fill(); g.clip();
    g.strokeStyle = 'rgba(255,230,200,.5)'; g.lineWidth = Math.max(3, s * .025); g.beginPath(); g.moveTo(x - s * .9, y + s * .1); g.lineTo(x + s * .9, y - s * .2); g.stroke();
    const k = spots(t); if (k > 0) SP.forEach(({ x: sx, y: sy, r }, i) => { const u = Math.max(0, Math.min(1, k * 16 - i)); if (u <= 0) return; const X = x + sx * s, Y = y + sy * s, rr = r * s * u;
      g.fillStyle = 'rgba(40,25,20,.9)'; g.beginPath(); g.arc(X, Y, rr * 1.35, 0, TAU); g.fill(); g.fillStyle = 'rgba(245,225,190,.95)'; g.beginPath(); g.arc(X, Y, rr, 0, TAU); g.fill(); });
    g.restore(); }); };
const MC = [2000, 1130];
const loopScene = (off, tin, tout) => marsFX(MC, 250, tin, tout, off, () => 1);

// ═════════ SCENE A — Mars with a glowing spot where the rock waits (0–3.04)
bigTitle('WHAT IF WE ALREADY', 'FOUND LIFE ON MARS?', -1);
loopScene(0, -1, 3.3);
tl.cue(0, 'hum', { dur: 2.6 }); tl.cue(wd('l1', 'alien'), 'glow', { dur: 1 });

// ═════════ SCENE B — a rover, a red rock in a dried river valley, coffee-table size (3.04–9.07)
wipe(3.19);
groundFX(3.1, 9.25, () => .15);
fillFX([[1440, 1700], ...hillPts, [2580, 1700]], ['rgba(170,80,45,.55)', 'rgba(90,40,25,.35)'], 3.1, 9.25, [0, HZ - 40, 0, 1700]);
tl.draw(P, hills(), 3.2, { by: wd('l2', 'rover') });
const RV = [1720, 1330];
const rover = [W.roundRect(RV[0] - 90, RV[1] - 70, 180, 60, 8, { w: 6 }), W.circle(RV[0] - 65, RV[1] + 10, 24, { w: 6, lap: .3 }), W.circle(RV[0], RV[1] + 10, 24, { w: 6, lap: .3 }), W.circle(RV[0] + 65, RV[1] + 10, 24, { w: 6, lap: .3 }),
  W.line(RV[0] + 40, RV[1] - 70, RV[0] + 40, RV[1] - 150, { w: 6, bow: 0 }), W.roundRect(RV[0] + 15, RV[1] - 185, 60, 35, 6, { w: 5 })];
place(rover, t => ({ x: 40 * ss((t - 3.3) / 2.5), y: 0 }));
tl.draw(P, rover, wd('l2', 'rover') - .1, { by: wd('l2', 'found', 1, true) + .2 });
rockFX([2230, 1320], 120, wd('l2', 'red') - .1, 9.25);
tl.cue(wd('l2', 'rock'), 'thunk', {});
tl.draw(P2, T('JEZERO CRATER, MARS', 2000, 710, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l2', 'A') - .05, { by: wd('l2', 'rock', 1, true) + .3 });
tl.draw(B, T('PERSEVERANCE  JULY 2024', 2000, 800, { h: 30, align: 'center', w: 5, maxW: 700 }), wd('l2', 'found') - .05, { by: wd('l2', 'valley', 1, true) });
tl.draw(O, [W.line(2230, 1180, 2230, 1050, { w: 6, bow: 0, color: INK.orange }), W.line(2230, 1180, 2200, 1140, { w: 6, bow: 0, color: INK.orange }), W.line(2230, 1180, 2260, 1140, { w: 6, bow: 0, color: INK.orange })], wd('l2', 'rock') - .05, { by: wd('l2', 'in', 1, true) + .3 });
tl.draw(O2, T('AN ANCIENT RIVER VALLEY', 2000, 1520, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l2', 'dried') - .1, { by: wd('l2', 'valley', 1, true) + .3 });
tl.draw(B, T('ROCK  3.2 BY 2 FEET', 2000, 1600, { h: 40, align: 'center', w: 7, maxW: 880 }), wd('l2', 'size') - .2, { by: wd('l2', 'table', 1, true) + .2 });
tl.cue(wd('l2', 'coffee'), 'ding', {});

// ═════════ SCENE C — leopard spots with dark rims (9.07–13.79)
wipe(9.22);
const R3 = [2000, 1070];
rockFX(R3, 340, 9.15, 13.95, t => ss((t - wd('l3', 'tiny') + .1) / 1.6));
tl.cue(wd('l3', 'spots'), 'pebbles', { dur: 1.2 });
tl.draw(P2, T('CHEYAVA FALLS', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l3', "It's") - .05, { by: wd('l3', 'spots', 1, true) + .2 });
tl.draw(O2, T('LEOPARD SPOTS', 2000, 1440, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l3', 'like') - .1, { by: wd('l3', 'leopard', 1, true) + .3 });
tl.draw(B, T('EACH WITH A DARK RIM', 2000, 1530, { h: 44, align: 'center', w: 7, maxW: 880 }), wd('l3', 'Each') - .1, { by: wd('l3', 'rim', 1, true) + .2 });

// ═════════ SCENE D — two iron minerals; microbes on Earth make them; potential sign of life (13.79–22.12)
wipe(13.94);
const SC = [2000, 1080], tMi = wd('l4', 'microbes'), tSi = wd('l4', 'sign');
PAINT.push((g, t) => { const a = fa(t, 13.9, 22.3); if (a <= 0) return; g.globalAlpha = a;
  g.fillStyle = 'rgba(40,25,20,.95)'; g.beginPath(); g.arc(SC[0], SC[1], 215, 0, TAU); g.fill();
  const sg = g.createRadialGradient(SC[0] - 50, SC[1] - 60, 20, SC[0], SC[1], 175); sg.addColorStop(0, '#fbf1dc'); sg.addColorStop(1, '#d6c3a0'); g.fillStyle = sg; g.beginPath(); g.arc(SC[0], SC[1], 175, 0, TAU); g.fill(); g.globalAlpha = 1; });
tl.draw(P2, T('TWO IRON MINERALS', 2000, 710, { h: 58, align: 'center', w: 9, maxW: 880 }), wd('l4', 'Inside') - .05, { by: wd('l4', 'minerals', 1, true) + .3 });
tl.draw(B, T('VIVIANITE', 1700, 830, { h: 32, align: 'center', w: 5 }), wd('l4', 'two') - .1, { by: wd('l4', 'minerals', 1, true) + .2 });
tl.draw(O, T('GREIGITE', 2300, 830, { h: 32, align: 'center', w: 5 }), wd('l4', 'iron') - .1, { by: wd('l4', 'minerals', 1, true) + .4 });
const microbe = (x, y, r) => [W.curve([[x - 40, y], [x - 30, y - 18], [x + 30, y - 18], [x + 40, y], [x + 30, y + 18], [x - 30, y + 18], [x - 40, y]], { w: 5 }), W.curve([[x + 40, y], [x + 60, y - 10 * r], [x + 80, y + 6 * r]], { w: 4 })];
const MIC = [...microbe(1920, 1040, 1), ...microbe(2070, 1120, -1), ...microbe(1980, 1170, 1)];
place(MIC, t => ({ x: 6 * Math.sin(t * 2.3), y: 5 * Math.cos(t * 1.7) }));
tl.draw(O, MIC, tMi - .1, { by: wd('l4', 'them', 1, true) });
tl.cue(tMi, 'boing', {});
tl.draw(O2, T('ON EARTH, MICROBES MAKE THEM', 2000, 1440, { h: 46, align: 'center', w: 8, maxW: 880 }), wd('l4', 'On') - .1, { by: wd('l4', 'them', 1, true) + .3 });
tl.draw(RD, T('POTENTIAL SIGN OF LIFE', 2000, 1530, { h: 46, align: 'center', w: 7, maxW: 880 }), tSi - .5, { by: wd('l4', 'life', 1, true) + .3 });
tl.draw(P, T('NASA, NATURE PAPER 2025', 2000, 1360, { h: 28, align: 'center', w: 4, maxW: 700 }), wd('l4', 'Scientists') - .05, { by: wd('l4', 'potential', 1, true) });
lightFX(SC[0], SC[1], 300, [120, 255, 170], .3, tSi - .1, 22.3);
tl.cue(tSi, 'chime', {});

// ═════════ SCENE E — drilled + sealed in a tube; the trip home was cancelled; it waits on Mars (22.12–29.04)
wipe(22.27);
const TB = [1760, 1100], E5 = [2290, 1060], tCa = wd('l5', 'cancelled');
tl.draw(P, [W.roundRect(TB[0] - 40, TB[1] - 170, 80, 340, 30, { w: 6 }), W.line(TB[0] - 40, TB[1] - 120, TB[0] + 40, TB[1] - 120, { w: 5, bow: 0 })], wd('l5', 'drilled') - .2, { by: wd('l5', 'tube', 1, true) });
fillFX([[TB[0] - 28, TB[1] - 100], [TB[0] + 28, TB[1] - 100], [TB[0] + 28, TB[1] + 150], [TB[0] - 28, TB[1] + 150]], ['#d9774a', '#7a3018'], wd('l5', 'drilled'), 29.2, [0, TB[1] - 100, 0, TB[1] + 150]);
lightFX(TB[0], TB[1], 220, [150, 255, 190], .22, wd('l5', 'sealed'), 29.2);
tl.cue(wd('l5', 'sealed'), 'tap', {});
tl.draw(B, T('SAPPHIRE CANYON', TB[0], 1330, { h: 30, align: 'center', w: 5 }), wd('l5', 'tube') - .1, { by: wd('l5', 'But') });
earthFX(() => E5, 90, wd('l5', 'bring') - .2, 29.2);
const ARW = [W.curve([[1830, 1000], [2040, 900], [2180, 1010]], { w: 5 }), W.line(2180, 1010, 2140, 1000, { w: 5, bow: 0 }), W.line(2180, 1010, 2170, 970, { w: 5, bow: 0 })];
tl.draw(P, ARW, wd('l5', 'bring') - .1, { by: wd('l5', 'home', 1, true) + .1 });
tl.draw(O, [W.line(1950, 880, 2070, 1000, { w: 9, bow: 0, color: INK.orange }), W.line(2070, 880, 1950, 1000, { w: 9, bow: 0, color: INK.orange })], tCa - .05, { by: wd('l5', 'cancelled', 1, true) });
tl.cue(tCa, 'crush', {});
tl.draw(P2, T('HOME DELIVERY?', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'But') - .1, { by: wd('l5', 'home', 1, true) + .3 });
tl.draw(RD, T('RETURN MISSION CANCELLED', 2000, 1440, { h: 48, align: 'center', w: 8, maxW: 880 }), tCa - .3, { by: wd('l5', 'cancelled', 1, true) + .5 });
tl.draw(O2, T('IT WAITS ON MARS', 2000, 1530, { h: 50, align: 'center', w: 8, maxW: 880 }), wd('l5', 'So') - .1, { by: wd('l5', 'Mars', 1, true) + .2 });

// ═════════ SCENE F — chemistry without life could do it too… so imagine → back to the loop (29.04–35.84)
wipe(29.19);
const tBu = wd('l6', 'But');
tempText(O2, 'NOT PROVEN YET', 2000, 1060, 58, wd('l6', 'Some') - .05, wd('l6', 'life', 1, true) + .2, tBu - .05);
tempText(B, 'LIFELESS CHEMISTRY', 2000, 1170, 44, wd('l6', 'could') - .1, wd('l6', 'spots', 1, true) + .1, tBu - .05);
tempText(P, 'COULD MAKE IT TOO', 2000, 1250, 44, wd('l6', 'spots') - .05, wd('l6', 'too', 1, true) + .3, tBu - .05);
tl.cue(tBu - .05, 'puff', {});
loopScene(DUR, tBu, 1e9);
tl.cue(tBu, 'glow', { dur: 1 });
smallTitle('WHAT IF WE ALREADY', 'FOUND LIFE ON MARS?', wd('l6', 'imagine') - .1, DUR - .25);
