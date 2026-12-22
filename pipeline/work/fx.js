// ═════════ FX: painted chalk-pastel layer (under the chalk) + additive glow layer (over the chalk)
const fa = (t, tin, tout, fi = .6, fo = .5) => ss((t - tin) / fi) * (1 - ss((t - tout) / fo));
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, a)})`;
const FXL = new OffscreenCanvas(SW, SH), fg = FXL.getContext('2d');
const GRAIN = (() => { const c = new OffscreenCanvas(384, 384), g = c.getContext('2d'), R = mulberry(31); for (let i = 0; i < 14000; i++) { g.fillStyle = `rgba(0,0,0,${.2 + R() * .7})`; const r = R() * 1.6 + .35; g.beginPath(); g.arc(R() * 384, R() * 384, r, 0, TAU); g.fill(); } for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(0,0,0,${.15 + R() * .3})`; g.lineWidth = .6 + R(); g.beginPath(); const x = R() * 384, y = R() * 384, a = R() * TAU, L = 8 + R() * 30; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } return c; })();
const PAINT = [], GLOW = [];
const FX = {
  under: [{ draw(ctx, t) {
    const m = ctx.getTransform(); fg.setTransform(1, 0, 0, 1, 0, 0); fg.clearRect(0, 0, SW, SH); fg.setTransform(m);
    for (const p of PAINT) { fg.save(); p(fg, t); fg.restore(); }
    fg.save(); fg.setTransform(1, 0, 0, 1, 0, 0); fg.globalCompositeOperation = 'destination-out'; const pt = fg.createPattern(GRAIN, 'repeat'); fg.fillStyle = pt; fg.globalAlpha = .32; fg.fillRect(0, 0, SW, SH); fg.restore();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(FXL, 0, 0); ctx.restore();
  } }],
  over: [{ draw(ctx, t, c) { ctx.save(); W.applyCam(ctx, c); ctx.globalCompositeOperation = 'lighter'; for (const p of GLOW) { ctx.save(); p(ctx, t); ctx.restore(); } ctx.restore(); } }],
};
const radial = (g, x, y, r, stops) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([o, c]) => gr.addColorStop(o, c)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const wobble = (g, x, y, rx, ry, sd, k = .22) => { g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, r = 1 + k * Math.sin(a * 3 + sd) + k * .5 * Math.sin(a * 5 + sd * 2.3); const px = x + Math.cos(a) * rx * r, py = y + Math.sin(a) * ry * r; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); };

// ── cosmic backdrop: pastel nebula clouds (drifting) + twinkling stars; amp(t) scales it per scene
const NEB = [[[130, 80, 200], 1640, 820, 330], [[70, 130, 215], 2330, 1000, 300], [[220, 95, 150], 2150, 560, 240], [[60, 165, 170], 1700, 1380, 260], [[240, 150, 70], 2400, 1500, 220], [[120, 90, 210], 2000, 1250, 420]];
const nebula = (amp = () => 1) => { PAINT.push((g, t) => { const A = amp(t); if (A <= 0) return; NEB.forEach(([c, x, y, r], i) => { const dx = Math.sin(t * .07 + i * 1.7) * 30, dy = Math.cos(t * .05 + i) * 20; radial(g, x + dx, y + dy, r, [[0, rgba(c, .30 * A)], [.45, rgba(c, .16 * A)], [1, rgba(c, 0)]]); }); });
  const R = mulberry(77), S = Array.from({ length: 150 }, () => ({ x: 1470 + R() * 1060, y: 470 + R() * 1250, s: .7 + R() ** 3 * 2.6, f: 1 + R() * 3, p: R() * TAU, c: R() < .2 ? [255, 210, 160] : R() < .4 ? [180, 210, 255] : [255, 255, 250] }));
  GLOW.push((g, t) => { const A = amp(t); if (A <= 0) return; for (const s of S) { const tw = .55 + .45 * Math.sin(t * s.f + s.p); radial(g, s.x, s.y, s.s * 3.2, [[0, rgba(s.c, .9 * tw * A)], [.35, rgba(s.c, .35 * tw * A)], [1, rgba(s.c, 0)]]); if (s.s > 2.6) { g.strokeStyle = rgba(s.c, .35 * tw * A); g.lineWidth = .9; g.beginPath(); g.moveTo(s.x - s.s * 7, s.y); g.lineTo(s.x + s.s * 7, s.y); g.moveTo(s.x, s.y - s.s * 7); g.lineTo(s.x, s.y + s.s * 7); g.stroke(); } } }); };

// ── black hole: halo, accretion disk (back/front halves, Doppler-bright left side, rotating streaks), lensed arc, shadow, photon ring
const diskHalf = (g, x, y, r, rx, ry, t, a, back) => {
  const a0 = back ? Math.PI : 0, a1 = back ? TAU : Math.PI;
  for (let k = 0; k < 9; k++) {
    const u = k / 8, sx = lerp(r * 1.5, rx, u), sy = sx * ry / rx;
    const col = u < .3 ? [255, 240, 205] : u < .65 ? [255, 175, 85] : [235, 105, 50];
    const lg = g.createLinearGradient(x - sx, y, x + sx, y); lg.addColorStop(0, rgba(col, (1 - u * .75) * .95 * a)); lg.addColorStop(1, rgba(col, (1 - u * .75) * .35 * a));
    g.strokeStyle = lg; g.lineWidth = lerp(r * .55, r * .3, u) * (back ? .85 : 1);
    g.setLineDash(k < 4 ? [] : [sx * .9, sx * .12]); g.lineDashOffset = -t * (90 / (.4 + u));
    g.beginPath(); g.ellipse(x, y, sx, sy, 0, a0, a1); g.stroke();
  }
  g.setLineDash([]);
};
// pos: () => [x,y] or fixed; r = shadow radius (world units)
const bhFX = (x, y, r, tin, tout = 1e9, _soft, pos = null, o = {}) => {
  const P_ = t => pos ? pos(t) : [x, y], tilt = o.tilt ?? .22, RX = r * (o.disk ?? 4.8);
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [px, py] = P_(t);
    radial(g, px, py, r * 9, [[0, rgba([255, 160, 70], .5 * a)], [.4, rgba([230, 110, 50], .16 * a)], [1, rgba([200, 80, 40], 0)]]);
    diskHalf(g, px, py, r, RX, RX * tilt, t, a, true);
    g.strokeStyle = rgba([255, 200, 130], .75 * a); g.lineWidth = r * .5; g.beginPath(); g.ellipse(px, py - r * .15, r * 1.75, r * 1.55, 0, Math.PI * 1.04, Math.PI * 1.96); g.stroke();
    g.strokeStyle = rgba([255, 170, 90], .4 * a); g.lineWidth = r * .3; g.beginPath(); g.ellipse(px, py + r * .1, r * 1.5, r * 1.3, 0, Math.PI * .1, Math.PI * .9); g.stroke();
    g.fillStyle = rgba([2, 2, 4], a); g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill();
    g.strokeStyle = rgba([255, 235, 190], .95 * a); g.lineWidth = Math.max(1.5, r * .12); g.beginPath(); g.arc(px, py, r * 1.08, 0, TAU); g.stroke();
    diskHalf(g, px, py, r, RX, RX * tilt, t, a, false);
  });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [px, py] = P_(t); radial(g, px - r * 1.2, py, r * 3, [[0, rgba([255, 200, 120], .28 * a)], [1, rgba([255, 120, 40], 0)]]); g.strokeStyle = rgba([255, 230, 180], .35 * a); g.lineWidth = r * .25; g.beginPath(); g.arc(px, py, r * 1.12, 0, TAU); g.stroke(); });
};

// ── shaded planets. k(t) = scale, rot(t) = surface drift
const earthFX = (pos, R, tin, tout, k = () => 1, o = {}) => {
  const CONT = [[-.35, -.3, .42, .3, 1, [118, 168, 98]], [.38, .35, .32, .26, 4, [128, 175, 100]], [.05, .62, .25, .12, 2, [196, 178, 120]], [-.55, .4, .2, .16, 7, [120, 165, 96]]];
  PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t), r = R * k(t); if (r < .5) return; const sp = (o.spin ?? .05) * t;
    radial(g, x, y, r * 1.35, [[.7, rgba([110, 170, 255], .35 * a)], [1, rgba([90, 150, 255], 0)]]);
    g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); g.globalAlpha = a;
    const og = g.createRadialGradient(x - r * .4, y - r * .45, r * .05, x, y, r * 1.05); og.addColorStop(0, '#7cc0ef'); og.addColorStop(.55, '#2f72b4'); og.addColorStop(1, '#10294a'); g.fillStyle = og; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    CONT.forEach(([cx, cy, rx, ry, sd, c]) => { const px = ((cx + sp + 1.6) % 3.2) - 1.6; g.fillStyle = rgba(c, .95); wobble(g, x + px * r, y + cy * r, rx * r, ry * r, sd); g.fill(); });
    g.fillStyle = 'rgba(255,255,255,.4)'; [[-.1, -.62, .5, .07, 3], [.3, .05, .4, .06, 5], [-.4, .7, .35, .06, 8]].forEach(([cx, cy, rx, ry, sd]) => { wobble(g, x + (((cx + sp * 1.4 + 1.6) % 3.2) - 1.6) * r, y + cy * r, rx * r, ry * r, sd, .3); g.fill(); });
    const sh = g.createLinearGradient(x - r * .9, y - r * .6, x + r, y + r * .7); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(.55, 'rgba(5,8,16,.15)'); sh.addColorStop(1, 'rgba(5,8,16,.78)'); g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.restore(); });
  GLOW.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t), r = R * k(t); if (r < .5) return; g.strokeStyle = rgba([120, 180, 255], .35 * a); g.lineWidth = Math.max(1, r * .06); g.beginPath(); g.arc(x, y, r * 1.02, Math.PI * .7, Math.PI * 1.75); g.stroke(); });
};
const moonFX = (pos, R, tin, tout) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; const [x, y] = pos(t);
  g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, R, 0, TAU); g.clip();
  const mg = g.createRadialGradient(x - R * .4, y - R * .4, R * .1, x, y, R * 1.05); mg.addColorStop(0, '#ecebe4'); mg.addColorStop(.6, '#a9a8a3'); mg.addColorStop(1, '#4b4c52'); g.fillStyle = mg; g.fillRect(x - R, y - R, 2 * R, 2 * R);
  [[-.3, -.2, .22], [.25, .3, .16], [.35, -.35, .12], [-.2, .45, .1]].forEach(([cx, cy, cr]) => { g.fillStyle = 'rgba(70,70,78,.45)'; g.beginPath(); g.arc(x + cx * R, y + cy * R, cr * R, 0, TAU); g.fill(); });
  g.restore(); });
// generic soft light (e.g. warm black-hole glow falling on a table)
const lightFX = (x, y, r, col, al, tin, tout) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; radial(g, x, y, r, [[0, rgba(col, al * a)], [1, rgba(col, 0)]]); });
// flat painted polygon (chalk-pastel fill)
const fillFX = (pts, cols, tin, tout, grad = null) => PAINT.push((g, t) => { const a = fa(t, tin, tout); if (a <= 0) return; g.globalAlpha = a; if (grad) { const lg = g.createLinearGradient(...grad); cols.forEach((c, i) => lg.addColorStop(i / (cols.length - 1), c)); g.fillStyle = lg; } else g.fillStyle = cols[0]; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); });
