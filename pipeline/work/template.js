// "Are Aliens Watching Us?" — chalkboard Short, episode 39 (with Dusty), 1080×1920, 24 fps
import * as W from './engine/chalk.js';
import { clamp, lerp, mulberry, TAU } from '/core/lib.js';
const { INK, SW, SH } = W;
const ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const RGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, u) => { const A = RGB(a), B = RGB(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',')})`; };
const flat = a => (Array.isArray(a) ? a.flatMap(flat) : [a]);

await W.loadFont('tech', 'fonts/EMSTech.json');
const ff = new FontFace('AD', 'url(fonts/ArchitectsDaughter-Regular.ttf)'); await ff.load(); document.fonts.add(ff);
const WORDS = await (await fetch('voice/words.json')).json();

// ───────── voice placement (seconds in the film)
export const AT = { l1: 0.05, l2: 3.72, l3: 11.2, l4: 17.26, l5: 26.62, l6: 33.94 };
const DUR = 38.1;
const ENV = await (await fetch('voice/env.json')).json();
const THUMB = new URLSearchParams(location.search).has('thumb');   // ?thumb=1 → cover image: big title, no captions, no chalk sticks
// time of a word: wd('l3','spaghettification') or wd('l4','edge',2) (nth occurrence); end=true → word end
const wd = (id, w, n = 1, end = false) => {
  let k = 0; for (const x of WORDS[id].words) if (x.w.toLowerCase() === w.toLowerCase() && ++k === n) return AT[id] + (end ? x.t1 : x.t0);
  throw new Error('word not found ' + id + ' ' + w);
};

// ───────── pens (park off-frame, right edge)
const P = new W.Pen('white', INK.white, { park: [1260, 1250] });
const P2 = new W.Pen('white2', INK.white, { park: [1260, 700] });
const O = new W.Pen('orange', INK.orange, { park: [1260, 1500] });
const B = new W.Pen('blue', INK.blue, { park: [1260, 400] });
const O2 = new W.Pen('orange2', INK.orange, { park: [1260, 1800] });
const tl = new W.Timeline();

// ───────── helpers
// a chalk astronaut in local coords (torso centre at 0,0); returns {all, arm} — arm = the right (waving) arm
function astronaut(k = 1, o = {}) {
  const S = (x, y) => [x * k, y * k], w = (o.w ?? 7) * Math.max(.8, k * .9);
  const body = [
    W.circle(...S(0, -64), 34 * k, { w, a0: -1.2, lap: .25 }),                                   // helmet
    W.arc(...S(6, -64), 20 * k, -2.5, -.25, { w: w * .8 }),                                       // visor glint
    W.roundRect(...S(-28, -28), 56 * k, 64 * k, 15 * k, { w }),                                   // suit
    W.poly([S(-28, -18), S(-42, -18), S(-42, 24), S(-28, 24)], { w }),                            // backpack
    W.line(...S(-28, 14), ...S(28, 14), { w: w * .8 }),                                           // belt
    W.curve([S(-26, -14), S(-50, 4), S(-58, 28)], { w }),                                         // left arm
    W.line(...S(-14, 36), ...S(-20, 82), { w }), W.line(...S(14, 36), ...S(20, 82), { w }),         // legs
    W.line(...S(-30, 84), ...S(-14, 82), { w }), W.line(...S(14, 82), ...S(30, 84), { w }),         // boots
  ];
  const arm = [W.curve([S(26, -14), S(50, 2), S(58, 26)], { w })];
  return { body, arm, all: [...body, ...arm], k };
}
// give strokes a world transform: fn(t) → {x, y, r, sx, sy, ay, wig}
function place(strokes, fn, pre) {
  for (const s of flat(strokes)) {
    s.map = t => {
      const T = fn(t), c = Math.cos(T.r || 0), n = Math.sin(T.r || 0), sx = T.sx ?? 1, sy = T.sy ?? 1, ay = T.ay ?? 0, wig = T.wig || 0;
      const Q = pre ? pre(t) : null;
      return (x, y) => {
        if (Q) [x, y] = Q(x, y);
        let lx = x * sx + (wig ? Math.sin(y * .045 + t * 7) * wig : 0), ly = ay + (y - ay) * sy;
        return [T.x + lx * c - ly * n, T.y + lx * n + ly * c];
      };
    };
    const T0 = fn(0); s.wx = T0.x; s.wy = T0.y;
  }
}
// rotate the arm about the shoulder (local)
const shoulder = (k, ang) => (x, y) => { const sx = 26 * k, sy = -14 * k, c = Math.cos(ang), n = Math.sin(ang); return [sx + (x - sx) * c - (y - sy) * n, sy + (x - sx) * n + (y - sy) * c]; };

// dark void inside a black hole (not chalk: the slate looks deeper); fades in and out
const voids = [];
const vOid = (x, y, r, tin, tout = 1e9, soft = .18, pos = null) => voids.push({ x, y, r, tin, tout, soft, pos });
// hide a stroke group after time t (fades)
const fadeOut = (strokes, t0, t1) => { for (const s of flat(strokes)) s.alphaAt = t => 1 - ss((t - t0) / (t1 - t0)); };

// text that never runs past its column: shrink the cap height until it fits maxW
function T(str, x, y, o) {
  let s = W.text(str, x, y, o);
  if (o.maxW && s.width > o.maxW) { const h = o.h * o.maxW / s.width; s = W.text(str, x, y, { ...o, h, w: o.w ? o.w * h / o.h : undefined }); }
  return s;
}
// sponge path: back-and-forth rows over a box, overrunning the edges so nothing is missed
const sweep = (x, y, w, h, rows) => { const p = []; for (let i = 0; i <= rows; i++) { const yy = y + h * i / rows; if (i % 2) p.push([x + w + 120, yy], [x - 120, yy]); else p.push([x - 120, yy], [x + w + 120, yy]); } return p; };








import { makeDusty } from './dusty.js';
const sparkle = (x, y, r, o = {}) => [W.line(x - r, y, x + r, y, { w: o.w ?? 5, bow: 0 }), W.line(x, y - r, x, y + r, { w: o.w ?? 5, bow: 0 })];
const burst = (cx, cy, n, r0, r1, seed, o = {}) => { const RR = mulberry(seed); return Array.from({ length: n }, (_, i) => { const a = (o.a0 ?? 0) + (o.span ?? TAU) * (i + RR() * .5) / n; return W.line(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1 * (.8 + RR() * .3), cy + Math.sin(a) * r1 * (.8 + RR() * .3), { w: o.w ?? 7, bow: 0 }); }); };
const GHOST = new W.Pen('ghost', INK.orange);
const mouth = t => { for (const id of Object.keys(AT)) { const e = ENV[id], i = Math.floor((t - AT[id]) * 48); if (i >= 0 && i < e.length) return e[i]; } return 0; };
const note = (x, y, k = 1, o = {}) => [W.circle(x, y, 13 * k, { w: o.w ?? 6, lap: .4 }), W.line(x + 12 * k, y, x + 12 * k, y - 60 * k, { w: o.w ?? 6, bow: 0 }), W.curve([[x + 12 * k, y - 60 * k], [x + 30 * k, y - 48 * k], [x + 34 * k, y - 30 * k]], { w: o.w ?? 6 })];
// sponge sweeps, kept above Dusty's corner (he lives bottom-left)
const wipe = (t, dur = .7) => { tl.erase(sweep(1520, 600, 960, 860, 5), t, dur, { width: 300, strength: .97 }); tl.erase(sweep(2070, 1480, 440, 480, 2), t + dur * .55, dur * .6, { width: 260, strength: .97 }); };











// ═════════ Dusty
const C = { x: 1690, y: 1880, k: 1.75 };
const OPEN = { R: [.75, 1.75], L: [.75, 1.75] }, POINT = { R: [2.0, .1], L: [.3, .2], lean: .05 }, REST = { R: [.3, .2], L: [.3, .2] }, THUMBUP = { R: [.55, -2.3], L: [.25, .2], thumb: 1 };
const SHH = { R: [-.6, -2.6], L: [.3, .2] };
const BIG = { x: 1690, y: 1800, k: 2.3 };
const PO = { OPEN, POINT, REST, THUMBUP, SHH };
const KS = [[0,'POINT','wow',1],[2.3,'SHH','wink',1],[3.72,'POINT','smile'],[7.5,'OPEN','smile'],[11.2,'POINT','wow'],[14.3,'OPEN','wow'],[17.26,'POINT','smile'],[20,'OPEN','smile'],[23.5,'POINT','wow'],[26.62,'POINT','smile'],[30.3,'SHH','wink'],[33.94,'OPEN','smile'],[35.9,'POINT','wow',1]];
const keys = [];
KS.forEach(([t, p, face, big], i) => { const nt = i + 1 < KS.length ? KS[i + 1][0] - .4 : DUR; const k = { ...(big ? BIG : C), ...PO[p], face, ...(p === 'POINT' || face === 'wow' ? { lx: 3, ly: -3 } : {}) }; keys.push({ t, ...k }); if (nt > t + .05) keys.push({ t: nt, ...k }); });
const DUSTY = makeDusty(W, tl, P, { keys, mouth, INK, w: 6.5 });
tl.draw(GHOST, DUSTY, -1.0, { by: -.98 });

const RD = new W.Pen('red', INK.red, { park: [1260, 900] });
const ellipse = (cx, cy, rx, ry, o = {}) => new W.Stroke(Array.from({ length: 72 }, (_, i) => { const a = (o.a0 ?? 0) + i / 71 * TAU * (o.turns ?? 1.02), r = o.rot ?? 0, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
  return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]; }).flat(), { w: o.w ?? 8, color: o.color ?? INK.orange, jitter: .3 });
const blob = (cx, cy, rx, ry, sd, col = INK.blue) => new W.Stroke(Array.from({ length: 40 }, (_, i) => { const t = i / 39 * TAU * 1.03, r = 1 + .22 * Math.sin(t * 3 + sd) + .1 * Math.sin(t * 5 + sd * 2); return [cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r]; }).flat(), { w: 5, jitter: .3, color: col });
const earth = (x, y, r) => [W.circle(x, y, r, { w: 8, lap: .25 }), blob(x - r * .32, y - r * .3, r * .36, r * .26, 1), blob(x + r * .4, y + r * .38, r * .28, r * .22, 4)];
const CTA = (t0) => { tl.draw(B, [...T('FOLLOW FOR', 2270, 1650, { h: 30, align: 'center', maxW: 400 }), ...T('A NEW SPACE MYSTERY', 2270, 1700, { h: 30, align: 'center', maxW: 400 }), ...T('EVERY DAY →', 2270, 1750, { h: 30, align: 'center', maxW: 400 })], t0, { by: t0 + 1.2 }); };
// the big thumbnail-style title: huge for the first ~1.5 s, then it shrinks up into the header
const bigTitle = (l1, l2, tShrink) => { const PT = new W.Pen('titleW', INK.white), OT = new W.Pen('titleO', INK.orange);
  const A = T(l1, 0, 0, { h: 104, align: 'center', w: 15, maxW: 960 }), Bq = T(l2, 0, 0, { h: 128, align: 'center', w: 18, maxW: 960 });
  const mv = (y0, y1, k1) => t => { const u = THUMB ? 0 : ss((t - tShrink) / .7), k = lerp(1, k1, u); return { x: 2000, y: lerp(y0, y1, u), sx: k, sy: k }; };
  place(A, mv(860, 655, .5)); place(Bq, mv(1030, 735, .5));
  tl.draw(PT, A, -2.4, { by: -2.2 }); tl.draw(OT, Bq, -2.2, { by: -2.0 }); return [...A, ...Bq]; };

const until = (arr, tEnd) => arr.forEach(s => { const f = s.alphaAt; s.alphaAt = t => t < tEnd ? (f ? f(t) : 1) : 0; });
const EAR = [1740, 1330], ALI = [2300, 1300];
const alien = (x, y, col = INK.blue) => [ellipse(x, y, 72, 88, { w: 7, color: col }), ellipse(x - 30, y - 5, 22, 13, { w: 6, color: col }), ellipse(x + 30, y - 5, 22, 13, { w: 6, color: col }), W.circle(x - 34, y - 5, 5, { w: 6, lap: .4, color: col }), W.circle(x + 26, y - 5, 5, { w: 6, lap: .4, color: col }), W.line(x - 25, y - 85, x - 50, y - 140, { w: 5, bow: 0, color: col }), W.line(x + 25, y - 85, x + 50, y - 140, { w: 5, bow: 0, color: col }), W.circle(x - 52, y - 148, 9, { w: 5, lap: .3, color: col }), W.circle(x + 52, y - 148, 9, { w: 5, lap: .3, color: col }), W.curve([[x - 22, y + 40], [x, y + 50], [x + 22, y + 40]], { w: 5, color: col })];
const sight = () => W.dashed([[ALI[0] - 85, ALI[1] + 5], [EAR[0] + 115, EAR[1]]], { w: 4, dash: 18, gap: 14, color: INK.white });
const dino = (x, y) => [ellipse(x, y, 150, 68, { w: 7, color: INK.white }), W.curve([[x - 110, y - 30], [x - 170, y - 120], [x - 215, y - 210]], { w: 7, color: INK.white }), ellipse(x - 232, y - 222, 34, 19, { w: 6, color: INK.white }), W.curve([[x + 140, y + 10], [x + 230, y + 50], [x + 310, y + 60]], { w: 7, color: INK.white }), ...[-90, -40, 50, 100].map(d => W.line(x + d, y + 55, x + d - 5, y + 140, { w: 7, bow: 0, color: INK.white }))];

// ═════════ SCENE 1 — hook (0–3.7)
bigTitle('ARE ALIENS', 'WATCHING US?', 1.3);
const E1 = earth(...EAR, 100), A1 = alien(...ALI), S1 = [sight()]; until([...E1, ...A1, ...S1], 3.9);
tl.draw(GHOST, E1, -.9, { by: -.88 }); tl.draw(GHOST, A1, -.86, { by: -.84 }); tl.draw(GHOST, S1, -.82, { by: -.8 });
tl.cue(0, 'hum', { dur: 3.6 });
tl.draw(RD, T('NOT YOU...', 2150, 1590, { h: 56, align: 'center', w: 9, maxW: 560 }), wd('l1', 'They') - .05, { by: wd('l1', 'you', 1, true) + .1 });
tl.cue(wd('l1', 'wouldn\'t'), 'thunk', {});

// ═════════ SCENE 2 — light takes time: 100 light years = 100 years ago (3.7–11.2)
wipe(3.87);
tl.draw(P2, T('LIGHT TAKES TIME', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l2', 'Light') - .05, { by: wd('l2', 'travel', 1, true) + .1 });
const E2 = [1680, 1030], ST2 = [2330, 1030];
const EE = earth(0, 0, 100); place(EE, () => ({ x: E2[0], y: E2[1], sx: .6, sy: .6 }));
tl.draw(P, EE, wd('l2', 'Light') + .1, { by: wd('l2', 'time', 1, true) + .2 });
tl.draw(B, sparkle(...ST2, 34, { w: 6 }), wd('l2', 'From') - .1, { by: wd('l2', 'star', 1, true) + .1 });
const tLt = wd('l2', 'travel'), LW = []; for (let k = 0; k < 4; k++) { const a = W.arc(0, 0, 34, -.8, .8, { w: 6, color: INK.orange }); place([a], t => { const u = ((t - tLt) * .28 + k / 4) % 1; return { x: lerp(E2[0] + 80, ST2[0] - 60, Math.max(0, u)), y: E2[1] }; }); a.alphaAt = t => (t > tLt && t < 11.4 ? 1 : 0); LW.push(a); }
tl.draw(GHOST, LW, tLt - .05, { by: tLt });
tl.draw(B, T('100 LIGHT YEARS', 2000, 1140, { h: 40, align: 'center', w: 6, maxW: 700 }), wd('l2', 'hundred') - .1, { by: wd('l2', 'away', 1, true) });
tl.draw(O2, T('THEY SEE EARTH', 2000, 1390, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l2', 'they\'d') - .05, { by: wd('l2', 'Earth', 1, true) });
tl.draw(O2, T('FROM 100 YEARS AGO', 2000, 1490, { h: 54, align: 'center', w: 8, maxW: 880 }), wd('l2', 'as', 1) - .05, { by: wd('l2', 'ago', 1, true) + .1 });
tl.cue(wd('l2', 'ago'), 'ding', {});

// ═════════ SCENE 3 — 66 million light years: dinosaurs (11.2–17.3)
wipe(11.35);
tl.draw(O2, T('66 MILLION LIGHT YEARS', 2000, 705, { h: 54, align: 'center', w: 8, maxW: 920 }), wd('l3', 'sixty') - .1, { by: wd('l3', 'away', 1, true) + .1 });
tl.draw(P, dino(1990, 1250), wd('l3', 'they\'d') - .1, { by: wd('l3', 'dinosaurs', 1, true) + .1, minGap: .01, maxGap: .04 });
tl.cue(wd('l3', 'dinosaurs'), 'boing', { dur: .6 });
tl.draw(B, T('DINOSAURS!', 2000, 1520, { h: 60, align: 'center', w: 9, maxW: 700 }), wd('l3', 'dinosaurs') - .05, { by: wd('l3', 'just') + .1 });
const tAs = wd('l3', 'asteroid'), ASx = [W.circle(0, 0, 26, { w: 7, lap: .3, color: INK.orange }), W.line(20, -20, 110, -110, { w: 5, bow: 0, color: INK.orange }), W.line(30, -5, 120, -80, { w: 4, bow: 0, color: INK.orange })];
place(ASx, t => { const u = ss((t - tAs) / 1.6); return { x: lerp(2430, 2230, u), y: lerp(860, 1010, u) }; });
tl.draw(O, ASx, wd('l3', 'before') - .1, { by: tAs });
tl.cue(tAs, 'whip', { dur: 1.2 });

// ═════════ SCENE 4 — 1,715 stars with a perfect view (17.3–26.6)
wipe(17.41);
tl.draw(P2, T('A PERFECT VIEW', 2000, 710, { h: 62, align: 'center', w: 9, maxW: 880 }), wd('l4', 'perfect') - .1, { by: wd('l4', 'view', 1, true) + .1 });
const SU = [1760, 1130];
tl.draw(O, [W.circle(...SU, 48, { w: 8, lap: .2 }), ...burst(...SU, 10, 60, 86, 5, { w: 5 })], wd('l4', 'And') - .05, { by: wd('l4', 'stars', 1, true) });
tl.draw(P, [W.line(SU[0] + 90, SU[1] - 20, 2450, 960, { w: 3, bow: 0 }), W.line(SU[0] + 90, SU[1] + 20, 2450, 1300, { w: 3, bow: 0 })], wd('l4', 'have') - .1, { by: wd('l4', 'view', 1, true) });
const tPa = wd('l4', 'pass'), ED = [W.circle(0, 0, 11, { w: 6, lap: .4, color: INK.blue })];
place(ED, t => { const a = (t - tPa) * 1.8 - 1.6; return { x: SU[0] + Math.sin(a) * 18, y: SU[1] - Math.cos(a) * 95 }; });
tl.draw(B, ED, wd('l4', 'Earth') - .1, { by: wd('l4', 'Earth', 1, true) });
const R4 = mulberry(17), SD = []; for (let k = 0; k < 18; k++) { const x = 1980 + R4() * 450, sp = (x - 1850) / 600 * 160; SD.push(...sparkle(x, 1130 + (R4() - .5) * 2 * sp, 9, { w: 4 })); }
tl.draw(B, SD, wd('l4', 'Over') - .05, { by: wd('l4', 'them', 1, true), minGap: .004, maxGap: .02 });
tl.cue(wd('l4', 'seventeen'), 'shower', { dur: 1.5 });
tl.draw(O2, T('1,715 STARS', 2000, 1420, { h: 64, align: 'center', w: 10, maxW: 800 }), wd('l4', 'seventeen') - .1, { by: wd('l4', 'them', 1, true) + .2 });
tl.cue(tPa, 'tick', {});
tl.draw(B, T('IN THE LAST 5,000 YEARS', 2000, 1530, { h: 42, align: 'center', maxW: 880 }), wd('l4', 'last') - .3, { by: wd('l4', 'years', 1, true) });

// ═════════ SCENE 5 — our radio has reached 75 of them (26.6–33.9)
wipe(26.77);
tl.draw(P2, T('OUR RADIO BUBBLE', 2000, 710, { h: 60, align: 'center', w: 9, maxW: 880 }), wd('l5', 'radio') - .1, { by: wd('l5', 'signals', 1, true) + .1 });
const C5 = [2000, 1120], E5 = earth(0, 0, 100); place(E5, () => ({ x: C5[0], y: C5[1], sx: .45, sy: .45 }));
tl.draw(P, E5, wd('l5', 'Our') - .05, { by: wd('l5', 'radio', 1, true) });
const RW = []; for (let k = 0; k < 4; k++) { const c = W.circle(0, 0, 270, { w: 4, lap: .1, color: INK.blue }); const u = t => (((t - 26.8) / 2.4 + k / 4) % 1 + 1) % 1; place([c], t => { const q = .2 + .8 * u(t); return { x: C5[0], y: C5[1], sx: q, sy: q }; }); c.alphaAt = t => (t > wd('l5', 'signals') && t < 34.1 ? Math.min(1, (1 - u(t)) * 1.6) : 0); RW.push(c); }
tl.draw(GHOST, RW, wd('l5', 'signals') - .05, { by: wd('l5', 'signals') });
tl.cue(wd('l5', 'signals'), 'static', { dur: 1.5 });
const R5 = mulberry(9), SR = []; for (let k = 0; k < 10; k++) { const a = R5() * TAU, r = 120 + R5() * 140; SR.push(...sparkle(C5[0] + Math.cos(a) * r, C5[1] + Math.sin(a) * r * .9, 9, { w: 4 })); }
tl.draw(O, SR, wd('l5', 'reached') - .1, { by: wd('l5', 'them', 1, true), minGap: .005, maxGap: .03 });
tl.draw(O2, T('75 STARS REACHED', 2000, 1460, { h: 56, align: 'center', w: 9, maxW: 880 }), wd('l5', 'seventy') - .1, { by: wd('l5', 'them', 1, true) + .2 });
tl.draw(RD, T('THEY MAY KNOW WE ARE HERE', 2000, 1565, { h: 42, align: 'center', w: 7, maxW: 900 }), wd('l5', 'they') - .1, { by: wd('l5', 'here', 1, true) + .1 });
tl.cue(wd('l5', 'here'), 'ding', {});

// ═════════ SCENE 6 — loop: someone looking back at us (33.9–38.1)
wipe(34.09);
tl.draw(O, earth(...EAR, 100), wd('l6', 'Maybe') - .05, { by: wd('l6', 'out', 1, true) });
tl.draw(B, alien(...ALI), wd('l6', 'someone') - .05, { by: wd('l6', 'looking', 1, true) });
tl.draw(P, [sight()], wd('l6', 'looking') - .05, { by: wd('l6', 'us', 1, true) });
tl.cue(wd('l6', 'looking'), 'glow', { dur: 2 });
tl.draw(O2, T('?', 2010, 1200, { h: 90, align: 'center', w: 10 }), wd('l6', 'wonder') - .1, { by: wd('l6', 'wonder', 1, true) });

tl.end();

const cam = new W.Camera([[0, 2000, 1400, 1.0], [38.1, 2000, 1395, 1.03, 0, 'l']]);

const IG = false;
// ───────── board, voids, props
const R = mulberry(5), ghosts = [];
const ghostAt = (str, x, y, h) => ghosts.push(...W.text(str, x, y, { h, align: 'center', w: h * .1 }).map(s => (s.alpha = .05 + R() * .03, s)));
ghostAt('F = ma', 1560, 2280, 70); ghostAt('v = d/t', 2380, 3700, 64); ghostAt('E = mc²', 5320, 2280, 60); ghostAt('½mv²', 5400, 640, 64);
ghostAt('c = 300,000 km/s', 4800, 5200, 90); ghostAt('a² + b²', 4560, 3500, 64); ghostAt('pH 7', 7400, 2700, 56); ghostAt('1 AU', 8550, 2200, 64);
for (let i = 0; i < 7; i++) ghosts.push(W.circle(1500 + R() * 7000, 500 + R() * 4800, 60 + R() * 120, { w: 10 }));
for (const g of ghosts.slice(-7)) g.alpha = .028;
const board = new W.Board(tl, { ghosts });
if (typeof FX !== "undefined") { board.under.unshift(...FX.under); board.objs.push(...FX.over); }
board.under.push({
  draw(ctx, t) {
    for (const v of voids) {
      const a = ss((t - v.tin) / .8) * (1 - ss((t - v.tout) / .6));
      if (a <= 0) continue;
      const [vx, vy] = v.pos ? v.pos(t) : [v.x, v.y];
      const g = ctx.createRadialGradient(vx, vy, v.r * (1 - v.soft), vx, vy, v.r);
      g.addColorStop(0, `rgba(4,5,6,${.82 * a})`); g.addColorStop(1, 'rgba(4,5,6,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(vx, vy, v.r, 0, TAU); ctx.fill();
    }
  }
});
if (!THUMB) for (const p of [P, P2, O, O2, B]) board.objs.push({ draw: (ctx, t, c) => W.drawChalk(ctx, p, W.penPose(p, t, cam), c, t) });
for (const e of tl.erasers) board.objs.push({ draw: (ctx, t, c) => W.drawSponge(ctx, e, t, c) });

// ───────── captions (burned in): clause chunks from the word timings
const DIGITS = s => s.replace(/three hundred eighty four thousand/, '384,000').replace(/a hundred kilometers/, '100 kilometers').replace(/a hundred and sixty/, '160').replace(/five million/, '5 million').replace(/nineteen seventy seven/, '1977');
const CUES = [];
for (const id of Object.keys(AT)) {
  const MERGE = [['sixty six million', '66 million'], ['seventeen hundred', '1,700'], ['seventy five', '75'], ['five thousand', '5,000'], ['a hundred', 'a hundred']];
  const ws = [], src = WORDS[id].words, txt = (WORDS[id].text || '');
  for (let i = 0; i < src.length; i++) {
    let hit = null;
    for (const [ph, rep] of MERGE) { const n = ph.split(' ').length, seq = src.slice(i, i + n); if (seq.length === n && seq.map(x => x.p.toLowerCase().replace(/[^a-z']/g, '')).join(' ') === ph) { hit = { w: rep, p: rep + seq[n - 1].p.replace(/^[A-Za-z']+/, ''), t0: seq[0].t0, t1: seq[n - 1].t1 }; i += n - 1; break; } }
    ws.push(hit || src[i]);
  }
  // rebuild clauses with punctuation from lines.json order
  let cur = [], chars = 0;
  const flush = () => { if (!cur.length) return; CUES.push({ t0: AT[id] + cur[0].t0 - .08, t1: AT[id] + cur[cur.length - 1].t1 + .35, text: DIGITS(cur.map(x => x.p).join(' ')) }); cur = []; chars = 0; };
  for (const x of ws) {
    cur.push(x); chars += x.p.length + 1;
    if (/[.?!:]$/.test(x.p) || (/,$/.test(x.p) && chars > 18) || chars > 34) flush();
  }
  flush(); void txt;
}
for (let i = 0; i < CUES.length; i++) {          // hold ≥ max(1.8 s, speech + .6 s) unless the next cue starts
  const c = CUES[i], nx = CUES[i + 1];
  c.t1 = Math.max(c.t1, c.t0 + Math.max(1.8, (c.t1 - c.t0) + .25));
  if (nx && c.t1 > nx.t0 - .04) c.t1 = nx.t0 - .04;
}
const wrap = (s, max = 28) => {                   // one line if it fits, else two lines split near the middle
  if (s.length <= max) return [s];
  const w = s.split(' '); let best = null;
  for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), d = Math.max(a.length, b.length); if (!best || d < best[0]) best = [d, a, b]; }
  return [best[1], best[2]];
};
if (!THUMB) board.overlays.push({
  draw(ctx, t) {
    const c = CUES.find(c => t >= c.t0 && t < c.t1); if (!c) return;
    const a = Math.min(ss((t - c.t0) / .12), 1 - ss((t - c.t1 + .1) / .1));
    const lines = wrap(c.text), lh = 62, y0 = 1760 - (lines.length - 1) * lh / 2;
    ctx.font = '52px AD'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const wmax = Math.max(...lines.map(l => ctx.measureText(l).width));
    ctx.globalAlpha = a * .72; ctx.fillStyle = '#0c0e0f';
    ctx.beginPath(); ctx.roundRect(SW / 2 - wmax / 2 - 34, y0 - lh / 2 - 12, wmax + 68, lines.length * lh + 24, 26); ctx.fill();
    ctx.globalAlpha = a; ctx.fillStyle = INK.orange; ctx.fillRect(SW / 2 - wmax / 2 - 22, y0 - lh / 2 - 4, 30, 5);
    ctx.fillStyle = '#F3F0E6'; lines.forEach((l, i) => ctx.fillText(l, SW / 2, y0 + i * lh + 2));
  }
});

// ───────── page API
const cv = document.getElementById('c'); cv.width = SW; cv.height = SH;
const ctx = cv.getContext('2d');
const tmp = new OffscreenCanvas(SW, SH), tg = tmp.getContext('2d');
const camSpeed = t => { const a = cam.at(t - 1 / 48), b = cam.at(t + 1 / 48); return Math.hypot(b.x - a.x, b.y - a.y) * (a.z + b.z) / 2 + Math.abs(Math.log(b.z / a.z)) * 900; };
window.DUR = DUR;
window.EV = tl.ev;
window.CUES = CUES.map(c => ({ t0: +c.t0.toFixed(2), t1: +c.t1.toFixed(2), text: c.text }));
window.AT = AT;
window.render = t => {
  const sp = camSpeed(t);
  if (sp < 14) { board.render(ctx, t, cam); return; }
  const n = Math.min(7, Math.ceil(sp / 7));       // motion blur on fast camera moves: average sub-frames
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) {
    board.render(tg, t + (i / (n - 1) - .5) / 24 * .8, cam);
    ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(tmp, 0, 0);
  }
  ctx.globalAlpha = 1;
};
window.READY = true;
