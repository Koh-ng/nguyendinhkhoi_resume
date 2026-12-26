import { CapsuleGeometry, Group } from '../three.slim.js';
import { C, Kit, decal, make, matte, roundRect } from '../kit.js';
import { cone } from '../me.js';
import { H, TAU, TOP, base, bubble, cheer, crowd, hop, place, prop, riders, sign, spot } from './parts.js';

const LAMP = [-5.3, 7.05, -5.2]; // where the lighthouse lamp sits
const SHOW = [5.15, 0, 5.45];      // the stage of the workshop

// A point on a stadium-shaped track, u from 0 to 1.
function track(u, w, d) {
  const r = d / 2, s = w - d, L = 2 * s + TAU * r; let q = (u % 1) * L;
  if (q < s) return [-s / 2 + q, r, H]; q -= s;
  if (q < Math.PI * r) { const a = q / r; return [s / 2 + Math.sin(a) * r, Math.cos(a) * r, H + a]; } q -= Math.PI * r;
  if (q < s) return [s / 2 - q, -r, -H]; q -= s;
  const a = q / r; return [-s / 2 - Math.sin(a) * r, -Math.cos(a) * r, -H + a];
}

/* 4. Prudential, the manager year: a lighthouse that spots risk, a monthly loop, a robot librarian, the workshop. */
export function science() {
  const g = new Group(), k = new Kit();
  base(k, '#fff3e8', '#e2a690');
  k.at(0, TOP, 0, 0, () => {
    // harbour
    k.slab(-3.6, 0, -3.3, 8.8, 8.2, .16, 1.7, C.white).slab(-3.6, .02, -3.3, 8.2, 7.6, .17, 1.5, C.water);
    for (const [x, z, r] of [[-5.4, -5.1, 1.7], [-4.2, -5.9, .9], [-6.4, -4.2, .9], [-4.4, -4.2, .8], [-6.5, -6, .9]]) k.gem(x, .25, z, r, C.steel, { sy: .55, turn: r * 5 });
    // lighthouse
    const [lx, ly, lz] = LAMP, R = y => 1.12 - y * .075;
    for (let i = 0; i < 6; i++) k.cyl(lx, .7 + i * .95, lz, R(i * .95), .95, i % 2 ? C.red : C.white, { r2: R((i + 1) * .95), seg: 32, ao: 0 });
    k.cyl(lx, 6.4, lz, 1.05, .16, C.night, { seg: 28 }).ring(lx, 6.86, lz, 1, .035, C.night, { seg: 32 });
    for (let a = 0; a < 12; a++) k.cyl(lx + Math.cos(a / 12 * TAU), 6.5, lz + Math.sin(a / 12 * TAU), .03, .38, C.night, { seg: 6 });
    k.cyl(lx, 6.55, lz, .52, .95, '#ffe58a', { seg: 20, ao: 0 }).cyl(lx, 7.5, lz, .86, .12, C.red, { seg: 28 }).cone(lx, 7.6, lz, .82, .8, C.red, { seg: 28 }).ball(lx, 8.45, lz, .13, C.gold);
    for (let a = 0; a < 6; a++) k.box(lx + Math.cos(a / 6 * TAU) * .53, 6.55, lz + Math.sin(a / 6 * TAU) * .53, .07, .95, .07, C.night);
    k.box(lx, .7, lz + 1.08, .5, .9, .1, C.night, { r: .04 }).box(lx, 2.9, lz + .92, .26, .4, .1, C.night).box(lx + .96, 3.8, lz, .1, .4, .26, C.night).box(lx, 4.8, lz + .8, .26, .4, .1, C.night);
    // the same red-roofed office, one floor higher
    k.at(4.9, 0, -6.3, 0, () => {
      k.box(0, 0, 0, 5.8, 5.9, 2.9, C.white, { r: .08, ao: .1 }).box(0, 5.9, 0, 6, .26, 3.1, C.red, { r: .05 });
      for (let y = .9; y < 5.2; y += .92) k.box(0, y, 1.46, 5.4, .56, .06, C.glass2).box(2.91, y, 0, .06, .56, 2.5, C.glass2);
      for (let x = -2.4; x < 2.8; x += .8) k.box(x, .8, 1.5, .1, 4.4, .1, C.white);
    });
    k.tree(.75, -7.3, 1.15).tree(1.35, -6.1, .85, { turn: 1 });
    // library: product, underwriting, claims
    const spines = [C.red, C.blue, C.yellow, C.teal, C.coral, C.deep, C.mint, C.plum];
    [2.6, 4.75, 6.9].forEach((x, i) => {
      k.box(x, 0, -2.75, 2, .14, .8, C.wood).box(x, 0, -3.1, 2, 2.7, .1, C.bark).box(x - .97, 0, -2.75, .1, 2.7, .8, C.wood).box(x + .97, 0, -2.75, .1, 2.7, .8, C.wood).box(x, 2.6, -2.75, 2.1, .62, .86, C.night, { r: .05 });
      for (let r = 0; r < 3; r++) { k.box(x, .8 + r * .82, -2.75, 1.9, .08, .76, C.wood); for (let b = 0; b < 7; b++) k.box(x - .78 + b * .25, .14 + r * .82, -2.7, .19, .46 + ((b * 5 + r * 3 + i) % 4) * .05, .5, spines[(b * 3 + r * 2 + i * 5) % 8]); }
    });
    // the monthly loop
    const loop = (w, d, r, y, h, c, hole) => { const s = roundRect(-3.7, -4.9, w, d, r); if (hole) s.holes.push(roundRect(-3.7, -4.9, w - hole * 2, d - hole * 2, r - hole)); k.plate(s, y, h, c); };
    loop(8, 4.4, 2.2, 0, .34, C.silver, 1.1); loop(7.8, 4.2, 2.1, .34, .06, C.night, .9);
    // workshop: a stage with a screen, turned to the front corner
    k.at(...SHOW, H / 2, () => {
      k.box(0, 0, 0, 3.9, .34, 1.9, C.brick, { r: .06 }).box(0, .3, 0, 3.8, .07, 1.8, '#ffb36b', { r: .03 }).box(0, 0, 1.12, 1.2, .17, .4, C.stone2, { r: .04 });
      k.box(0, 1.22, -.72, 3.6, 1.95, .12, C.ink, { r: .07 }).box(-1.35, .34, -.76, .1, 1, .1, C.steel).box(1.35, .34, -.76, .1, 1, .1, C.steel);
      k.box(-1.4, .34, .15, .5, .82, .36, C.wood, { r: .05 }).box(-1.4, 1.13, .15, .62, .07, .46, C.bark, { r: .03, rx: .2 });
    });
    k.person(7, .6, -1.9, { top: C.sky, long: true, legs: C.ink }).person(6.4, 1.5, -2.3, { top: C.yellow, arms: 1 });
  });
  g.add(k.mesh());
  sign(g, 5, .66, 4.9, TOP + 5.5, -4.8, 0, p => p.text('Prudential Vietnam', 2.5, .35, .52, C.red), { px: 150 });
  ['Product', 'Underwriting', 'Claims'].forEach((s, i) => sign(g, 2, .5, 2.6 + i * 2.15, TOP + 2.92, -2.3, 0, p => p.text(s, 1, .27, .32, C.white, { weight: 700, max: 1.8 }), { px: 170 }));

  // the beam, and boats that raise a flag once it has found them
  const beam = new Group(); beam.position.set(LAMP[0], TOP + LAMP[1], LAMP[2]); g.add(beam);
  for (const s of [1, -1]) { const c = cone(1.15, 9, '#ffd23c', .34); c.rotation.z = s * H; c.position.x = s * 4.5; beam.add(c); }
  const hull = make(q => q.cut([[-.55, .26], [-.38, 0], [.4, 0], [.62, .32]], .4, C.white).box(0, .2, 0, .8, .05, .32, C.wood).cyl(-.02, .2, 0, .03, 1.15, C.bark, { seg: 6 }).cut([[.04, .34], [.62, .4], [.04, 1.25]], .04, C.white));
  const risky = [1, 4], boats = [[-1.2, -5.6], [-.9, -3.4], [-2.6, -4.1], [-5.6, -1.2], [-3.4, -1.7], [-1.3, -1.2], [-6.9, -2.6]].map(([x, z], i) => {
    const b = new Group(), h = hull.clone(); b.position.set(x, TOP + .15, z); b.rotation.y = i * 1.3; b.add(h);
    if (risky.includes(i)) { b.userData.flag = make(q => q.cut([[.04, .34], [.62, .4], [.04, 1.25]], .07, C.red).ball(0, 1.62, 0, .17, C.red, { seg: 14 })); b.add(b.userData.flag); }
    b.userData.a = Math.atan2(-(z - LAMP[2]), x - LAMP[0]); g.add(b); return b;
  });

  const cal = new Group(); cal.position.set(-3.7, TOP, 4.9); cal.rotation.y = .62; g.add(cal);
  cal.add(make(q => { q.box(0, 0, 0, 1.9, .12, .7, C.stone2, { r: .04 }).box(0, .1, 0, 1.8, 1.9, .2, C.white, { r: .06 }).box(0, 1.5, .01, 1.82, .52, .22, C.red, { r: .06 }); for (const x of [-.5, .5]) q.cyl(x, 1.86, .02, .06, .32, C.silver, { seg: 10 }); }));
  const page = decal(1.7, 1.8, p => {
    p.text('Monthly', .85, .24, .34, C.white);
    for (let i = 0; i < 20; i++) { const x = .22 + (i % 5) * .315, y = .66 + (i / 5 | 0) * .29; p.rect(x - .1, y - .1, .2, .2, i ? '#dfe5f0' : C.red, .05); }
  }, { px: 150 }); page.position.set(0, 1.03, .13); cal.add(page);
  const pawn = make(q => q.cyl(0, 0, 0, .2, .5, C.white, { r2: .11, seg: 14 }).ball(0, .66, 0, .2, C.white, { seg: 14 }));
  const loopers = riders(11, [C.blue, C.teal, C.yellow, C.sky, C.red], (i, t) => { const [x, z, a] = track(t * .035 + i / 11, 6.9, 3.3); return [-3.7 + x, TOP + .4, 4.9 + z, 1, i % 4 === 3 ? 4 : i % 4, a]; }, pawn.geometry, matte);
  g.add(loopers);

  const bot = prop(g, k, 4.7, 1.2, { color: C.deep, trim: C.sky, r: 1.1, h: .3 }, () => make(q => {
    q.box(0, 0, 0, 1, .3, .8, C.night, { r: .12 }).box(0, .28, 0, 1.24, 1.1, .92, C.white, { r: .28 }).box(0, .6, .45, .7, .46, .08, C.sky, { r: .03 }).cyl(0, 1.36, 0, .17, .2, C.steel, { seg: 14 })
      .box(0, 1.5, 0, 1.62, 1.14, 1.1, C.white, { r: .34 }).box(0, 1.68, .5, 1.24, .74, .14, C.ink, { r: .06 }).cyl(0, 2.6, 0, .04, .36, C.steel, { seg: 8 }).ball(0, 3.02, 0, .13, C.coral, { seg: 14 });
    for (const s of [-1, 1]) q.ball(s * .27, 2.1, .56, .1, C.sky, { seg: 12, sy: 1.25 }).box(s * .86, 1.86, 0, .18, .44, .44, C.coral, { r: .08 }).box(s * .74, .62, .22, .22, .24, .74, C.white, { r: .1 });
    q.box(0, 1.8, .57, .3, .05, .03, C.sky).box(-.24, .82, .72, .5, .07, .6, C.red, { r: .02, rz: .18 }).box(.24, .82, .72, .5, .07, .6, C.red, { r: .02, rz: -.18 }).box(-.23, .87, .72, .44, .06, .52, C.paper, { rz: .18 }).box(.23, .87, .72, .44, .06, .52, C.paper, { rz: -.18 });
  }));
  bot.rotation.y = .75;
  g.add(k.mesh());

  // question and answer
  const ask = bubble(g, 1.5, .95, C.night, p => p.text('?', .75, .5, .72, C.white), -1), answer = bubble(g, 1.5, .95, C.coral, p => p.line([[.35, .36], [1.15, .36]], C.white, .1).line([[.35, .58], [.9, .58]], C.white, .1), 1);

  // workshop: what is on the screen, and the people in front of it
  const [sx, , sz] = SHOW, on = (u, v) => [sx + (u + v) * Math.SQRT1_2, sz + (v - u) * Math.SQRT1_2]; // u along the stage, v towards the reader
  const talks = [['Data Analytics', '& Insights Workshop', ['2024', '2025', '2026']], ['AI Fundamentals', 'and A/B Testing', ['200+ colleagues']], ['Regional AI', 'community forums', ['AI Ambassador']]];
  const paint = n => p => {
    const [a, b, chips] = talks[n]; let x = .2; p.rect(0, 0, 3.42, 1.77, [C.deep, C.plum, '#14736d'][n], .06).text(a, .2, .37, .35, C.white, { align: 'left', max: 2.9 }).text(b, .2, .77, .35, C.white, { align: 'left', max: 2.9 });
    chips.forEach((c, i) => { const w = chips.length > 1 ? .72 : 2.35; p.rect(x, 1.16, w, .4, [C.yellow, C.mint, C.coral][i], .1).text(c, x + w / 2, 1.37, .26, C.ink); x += w + .08; });
  };
  const slide = decal(3.42, 1.77, paint(0), { lit: false, px: 170 }); slide.position.set(on(0, -.64)[0], TOP + 2.195, on(0, -.64)[1]); slide.rotation.y = H / 2; g.add(slide);
  const people = crowd(g, [[-1.35, 1.75], [-.45, 1.8], [.45, 1.8], [1.35, 1.75], [-.95, 2.55], [0, 2.6], [.95, 2.55]].map(([u, v], i) => [...on(u, v), -Math.PI * .75 + (i - 3) * .05]), 3);
  const late = [[-2.45, .7], [2.5, .8], [-2.9, 1.45], [2.2, 1.5], [-2.1, 1.9], [2.85, 1.35], [-3.2, .55], [1.85, 2.2], [-1.75, 2.75], [3.3, .6], [.5, 3.25], [-.55, 3.25]].map(([u, v], i) => { // they come when the workshop is pressed
    const m = make(q => q.person(0, 0, 0, { top: [C.sky, C.yellow, C.teal, C.coral, C.white, C.mint][i % 6], legs: i % 2 ? C.night : C.steel, long: i % 3 === 1, s: .92, arms: i % 3 })), [x, z] = on(u, v); m.position.set(x, TOP, z); m.rotation.y = Math.atan2(sx - .5 - x, sz - .5 - z); m.visible = false; g.add(m); return m;
  });

  const spots = [place(LAMP[0], 9.2, LAMP[2], { focus: [-4.2, 3.6, -4] }), place(-3.7, 2.7, 4.9), spot(bot, 3.9), place(sx, 4.1, sz, { focus: [sx + .3, 1.5, sz + .3], near: .54, act: [on(1.42, .3)[0], TOP + .37, on(1.42, .3)[1], .3, 'wave'] })];
  let shown = 0, since = 0;
  bot.userData.spin = 0; spots[2].spin = 0;
  const scene = {
    group: g, spots, stand: [2.1, 5.6], face: .5, slide: null, // slide: which one is up; left alone, they change by themselves while the workshop is pressed
    tick(t, dt, live) {
      spots.forEach((s, i) => hop(s, t, dt, live === i));
      const a = t * .8; beam.rotation.y = a; beam.children.forEach(c => { c.material.opacity = .34 + spots[0].pop * .2; });
      boats.forEach((b, i) => {
        b.position.y = TOP + .15 + Math.sin(t * 1.6 + i) * .03; b.rotation.z = Math.sin(t * 1.3 + i * 2) * .05;
        if (b.userData.flag) { const d = (((a - b.userData.a) % Math.PI) + Math.PI) % Math.PI; b.userData.flag.scale.setScalar(Math.max(.001, d < 2.4 ? Math.min(1, d * 6) : 1 - (d - 2.4) / .74)); }
      });
      const on4 = spots[3].pop; since = live === 3 ? since + dt : 0;
      const n = scene.slide ?? Math.floor(since / 2.6) % 3; if (n !== shown) { shown = n; slide.userData.redraw(paint(n)); }
      cheer(people, t, on4 * Math.max(0, Math.sin(t * 1.3))); late.forEach((m, i) => { const k = Math.max(0, Math.min(1, on4 * 3.4 - i * .2)); m.visible = k > .01; m.scale.setScalar(Math.max(.001, k)); m.position.y = TOP + Math.sin(k * Math.PI) * .5 + Math.abs(Math.sin(t * 5 + i)) * .16 * Math.max(0, Math.sin(t * 1.3)) * k; });
      loopers.userData.tick(t * (1 + spots[1].pop * .02)); cal.scale.setScalar(1 + spots[1].pop * .22);
      [ask, answer].forEach((d, i) => { const q = (t * .28 + (i ? .62 : 0)) % 1, s = q < .62 ? Math.min(1, q * 12, (.62 - q) * 14) : 0; d.scale.setScalar(Math.max(.001, s * (1 + spots[2].pop * .25))); d.position.set(4.7 + (i ? .9 : -1.1), TOP + 4.1 + (i ? .55 : 0) + spots[2].pop * .5, 1.2 + (i ? -1.1 : .9)); });
    },
  };
  return scene;
}
