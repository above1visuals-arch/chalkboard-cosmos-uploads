const until = (arr, tEnd) => arr.forEach(s => { const f = s.alphaAt; s.alphaAt = t => t < tEnd ? (f ? f(t) : 1) : 0; });
const smallTitle = (l1, l2, t0, t1) => { tl.draw(P2, T(l1, 2000, 655, { h: 52, align: 'center', w: 8, maxW: 480 }), t0, { by: (t0 + t1) / 2 }); tl.draw(O2, T(l2, 2000, 735, { h: 64, align: 'center', w: 9, maxW: 480 }), (t0 + t1) / 2, { by: t1 }); };
const stickL = () => [W.circle(0, -70, 16, { w: 5, lap: .3, color: INK.white }), W.line(0, -54, 0, 0, { w: 5, bow: 0, color: INK.white }), W.line(0, 0, -18, 40, { w: 5, bow: 0, color: INK.white }), W.line(0, 0, 18, 40, { w: 5, bow: 0, color: INK.white }), W.line(-24, -36, 24, -36, { w: 5, bow: 0, color: INK.white })];
const at = (S, x, y, extra = {}) => { place(S, () => ({ x, y, ...extra })); return S; };
// star with optional scale k(t)
const sunFX = (pos, r, tin, tout, o = {}) => { const k = o.k ?? (() => 1), c1 = o.c1 ?? [255, 220, 120], c2 = o.c2 ?? [255, 150, 50];
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t), R = r * k(t); if (R < .3) return; radial(g, x, y, R * 4, [[0, rgba(c2, .45 * a)], [1, rgba(c2, 0)]]); const sg = g.createRadialGradient(x - R * .3, y - R * .3, R * .1, x, y, R); sg.addColorStop(0, rgba([255, 252, 235], a)); sg.addColorStop(.5, rgba(c1, a)); sg.addColorStop(1, rgba(c2, a)); g.fillStyle = sg; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t), R = r * k(t); if (R < .3) return; radial(g, x, y, R * 2.2 * (1 + .04 * Math.sin(t * 3)), [[.3, rgba(c1, .35 * a)], [1, rgba(c2, 0)]]); }); };
const HZ = 1440;
const hillPts = Array.from({ length: 28 }, (_, i) => { const x = 1440 + i * 42; return [x, HZ + 26 * Math.sin(i * .55) + 14 * Math.sin(i * 1.3 + 1)]; });
const groundFX = (tin, tout, lit = () => 0) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; g.globalAlpha = a; const L = lit(t), gg = g.createLinearGradient(0, HZ - 40, 0, 1700); gg.addColorStop(0, `rgb(${24 + 30 * L},${30 + 36 * L},${36 + 44 * L})`); gg.addColorStop(.75, 'rgba(18,22,23,.95)'); gg.addColorStop(1, 'rgba(18,22,23,0)'); g.fillStyle = gg; g.beginPath(); g.moveTo(1440, 1700); hillPts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(2580, 1700); g.closePath(); g.fill(); });
const hills = () => [W.curve(hillPts, { w: 6, color: INK.white })];
// loop text that vanishes before the loop returns
const tempText = (pen, s, x, y, h, t0, t1, tOff) => { const S = T(s, x, y, { h, align: 'center', w: Math.max(5, h / 7), maxW: 900 }); until(S, tOff); tl.draw(pen, S, t0, { by: t1 }); };
