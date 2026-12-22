// Dusty — the channel's chalk astronaut narrator. A small 2D rig drawn as chalk strokes.
// makeDusty(W, tl, pens, { keys, env, AT, k }) → strokes already scheduled; pose comes from keys (time-interpolated).
// Local coords: torso centre at 0,0, y down, unscaled height ≈ 190 (helmet top −100 … boots +84).
import { clamp, lerp, TAU } from '/core/lib.js';
const ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

// pose keys: { t, x, y, k, tilt, lean, R: [up, fore], L: [up, fore], face: 'smile'|'happy'|'wow'|'wink', look: [dx, dy], bob }
// arm angles: 0 = hanging down; positive = raised outward (away from the body); fore is relative to the upper arm, positive = bends outward/up
export function poseAt(keys, t) {
  let i = 0; while (i < keys.length - 1 && keys[i + 1].t <= t) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const u = b === a ? 0 : ss((t - a.t) / Math.max(.001, (b.t - a.t) * (b.ease ?? 1)));
  const L = (p, d) => lerp(a[p] ?? d, b[p] ?? a[p] ?? d, u);
  const LA = (p) => [lerp(a[p][0], b[p][0], u), lerp(a[p][1], b[p][1], u)];
  return { x: L('x', 0), y: L('y', 0), k: L('k', 1), tilt: L('tilt', 0), lean: L('lean', 0), R: LA('R'), L: LA('L'), look: [L('lx', 0), L('ly', 0)],
    face: u < .5 ? a.face : b.face, wave: L('wave', 0), thumb: L('thumb', 0) };
}

export function makeDusty(W, tl, P, o) {
  const { keys, mouth, INK } = o, col = o.color ?? INK.white, w = o.w ?? 6;
  const all = [];
  // one transform per frame: local point → world, through an optional limb frame
  const body = t => { const p = poseAt(keys, t), bob = Math.sin(t * 2.1) * 3; return { p, f: (x, y) => { const [rx, ry] = rot(x, y, p.lean); return [p.x + rx * p.k, p.y + (ry + bob) * p.k]; } }; };
  const head = (p, x, y) => { const [hx, hy] = rot(x, y + 62, p.tilt); return [hx, hy - 62]; };   // head pivots at the neck
  const S = (stroke, frame) => { stroke.map = t => { const B = body(t); return (x, y) => { const q = frame ? frame(B.p, x, y, t) : [x, y]; return B.f(q[0], q[1]); }; }; all.push(stroke); return stroke; };

  // ── body
  S(W.roundRect(-28, -26, 56, 62, 14, { w, color: col }));
  S(W.poly([[-28, -16], [-42, -16], [-42, 26], [-28, 26]], { w, color: col }));
  S(W.line(-28, 14, 28, 14, { w: w * .8, color: col, bow: 0 }));
  S(W.circle(10, -6, 6, { w: w * .8, color: INK.orange, lap: .4 }));
  S(W.line(-13, 36, -17, 80, { w, color: col })); S(W.line(13, 36, 17, 80, { w, color: col }));
  S(W.line(-30, 84, -14, 82, { w, color: col })); S(W.line(14, 82, 30, 84, { w, color: col }));
  // ── head (helmet, antenna, face)
  const H = (st) => S(st, (p, x, y) => head(p, x, y));
  H(W.circle(0, -64, 38, { w, color: col, a0: -1.3, lap: .25 }));
  H(W.line(14, -98, 22, -118, { w: w * .7, color: col, bow: 0 })); H(W.circle(23, -122, 5, { w: w * .9, color: INK.orange, lap: .5 }));
  H(W.arc(0, -64, 30, -2.7, -1.9, { w: w * .6, color: col, alpha: .7 }));                 // helmet glint
  // eyes: open ellipses (blink + look), happy arcs, wow rings
  const blink = t => { const c = (t + .7) % 2.9; return c < .13 ? .12 : 1; };
  const eyeOpen = [-11, 11].map(ex => { const e = W.circle(0, 0, 1, { w: w * .9, color: col, lap: .5, jitter: 0 });
    e.map = t => { const B = body(t), p = B.p; return (x, y) => { const sy = (p.face === 'wow' ? 9.5 : 7.5) * blink(t), sx = p.face === 'wow' ? 8 : 5.5; const q = head(p, ex + p.look[0] + x * sx, -68 + p.look[1] + y * sy); return B.f(q[0], q[1]); }; };
    e.alphaAt = t => { const p = poseAt(keys, t); return (p.face === 'happy' || (p.face === 'wink' && ex > 0)) ? 0 : 1; }; all.push(e); return e; });
  const eyeHappy = [-11, 11].map(ex => { const e = H(W.arc(ex, -64, 6, -2.8, -.35, { w: w * .9, color: col }));
    e.alphaAt = t => { const p = poseAt(keys, t); return (p.face === 'happy' || (p.face === 'wink' && ex > 0)) ? 1 : 0; }; return e; });
  // mouth: ONE closed shape that morphs — a smile line when quiet, opening downward while talking (voice envelope)
  //   the stroke runs along the top edge (v = 0) left→right, then back along the bottom edge (v = 1); both edges meet when closed
  const open = t => clamp(mouth(t) * 1.15);
  const MP = [];
  for (let i = 0; i <= 16; i++) MP.push(-100 + 200 * i / 16, 0);      // drawn in a 200-unit box so the stroke resamples finely
  for (let i = 16; i >= 0; i--) MP.push(-100 + 200 * i / 16, 100);
  const lip = new W.Stroke(MP, { w: w * .85, color: col, jitter: 0, smooth: 0 });
  lip.map = t => { const B = body(t), p = B.p, wow = p.face === 'wow', a = wow ? .75 : open(t), hw = wow ? 6.5 : 9 - 1.5 * a;
    return (X, V) => { const x = X / 100, v = V / 100, c = 1 - x * x, ys = -54 + (wow ? -2 : 3.5 * c);                  // smile curve (a flat-ish O when surprised)
      const yTop = ys - a * (wow ? 6 : 1.5) * c, yBot = ys + a * (wow ? 8 : 10) * c;
      const q = head(p, x * hw, yTop + (yBot - yTop) * v); return B.f(q[0], q[1]); }; };
  all.push(lip);
  // brows: only when surprised
  for (const ex of [-12, 12]) { const br = H(W.line(ex - 7, -84 + (ex > 0 ? 1 : 0), ex + 7, -86, { w: w * .8, color: col, bow: 0 })); br.alphaAt = t => poseAt(keys, t).face === 'wow' ? 1 : 0; }
  // ── arms: upper (shoulder→elbow) and forearm (elbow→hand), each its own frame
  const arm = (side) => {
    const sh = [27 * side, -16], UL = 28, FL = 26, sg = -side;   // positive angle = outward
    const up = W.line(0, 0, 0, UL, { w, color: col, bow: 0 }), fore = W.line(0, 0, 0, FL, { w, color: col, bow: 0 }), hand = W.circle(0, FL + 6, 6.5, { w: w * .9, color: col, lap: .4 });
    const thumb = W.line(0, FL + 2, 0, FL - 12, { w: w * .8, color: col, bow: 0 });
    const ang = (p, t) => { const A = side > 0 ? p.R : p.L, wv = side > 0 ? p.wave * .55 * Math.sin(t * 13) : 0; return [sg * A[0], sg * (A[1] + wv)]; };
    up.map = t => { const B = body(t), p = B.p, [a1] = ang(p, t); return (x, y) => { const [rx, ry] = rot(x, y, a1); return B.f(sh[0] + rx, sh[1] + ry); }; };
    const foreF = (p, t, x, y) => { const [a1, a2] = ang(p, t), [ex, ey] = rot(0, UL, a1), [rx, ry] = rot(x, y, a1 + a2); return [sh[0] + ex + rx, sh[1] + ey + ry]; };
    for (const s of [fore, hand]) s.map = t => { const B = body(t), p = B.p; return (x, y) => { const q = foreF(p, t, x, y); return B.f(q[0], q[1]); }; };
    thumb.map = t => { const B = body(t), p = B.p; return (x, y) => { const q = foreF(p, t, x + side * 8, y); return B.f(q[0], q[1]); }; };
    thumb.alphaAt = t => side > 0 ? poseAt(keys, t).thumb : 0;
    all.push(up, fore, hand, thumb);
  };
  arm(1); arm(-1);
  for (const s of all) { s.wx = keys[0].x; s.wy = keys[0].y; }
  return all;
}
