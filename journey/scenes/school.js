import { Group, Mesh, MeshLambertMaterial, PlaneGeometry } from '../three.slim.js';
import { C, Kit, decal, make } from '../kit.js';
import { ball } from '../me.js';
import { H, TOP, base, hop, prop, sign, spot } from './parts.js';

/* 1. Đinh Thiện Lý School: white blocks round a yard, royal palms, the flag. */
export function school() {
  const g = new Group(), k = new Kit();
  base(k, '#f1e7d0', '#dcc79d');
  k.at(0, TOP, 0, 0, () => {
    const wall = '#fffefa', recess = '#d9d0bd', wing = (x, z, w, d, h, side) => {
      k.box(x, 0, z, w - .7, 1.3, d - .7, recess).box(x, 1.25, z, w, h - 1.25, d, wall, { ao: .05 });
      for (let y = 1.25; y < h - .4; y += 1.3) k.box(x, y - .05, z, w + .26, .12, d + .26, C.stone);
      k.box(x, h, z, w + .3, .24, d + .3, wall).box(x, h + .2, z, w - .3, .08, d - .3, C.stone);
    };
    wing(-.3, -6, 14.6, 3, 5.15); wing(-6.1, -.9, 3, 7.4, 5.15); wing(5.7, -3.5, 2.6, 2.2, 3.85);
    k.windows('z', -.3, 1.42, -4.47, 14.6, 3.72, 20, 3, .27, .74).windows('x', -4.57, 1.42, -.9, 7.4, 3.72, 10, 3, .27, .74).windows('z', -6.1, 1.42, 2.83, 3, 3.72, 4, 3, .27, .74)
      .windows('z', 5.7, 1.42, -2.37, 2.6, 2.42, 3, 2, .27, .74).windows('x', 7.03, 1.42, -3.5, 2.2, 2.42, 3, 2, .27, .74);
    for (let x = -4; x < 4.4; x += 1.6) k.box(x, 0, -4.66, .26, 1.25, .26, wall);
    for (let z = -4; z < 2.8; z += 1.62) k.box(-4.74, 0, z, .26, 1.25, .26, wall);
    [[C.teal, -3.2], [C.orange, -.2], [C.leaf, 2.7]].forEach(([c, x]) => k.box(x, .06, -4.86, 1.3, 1.08, .06, c));
    [[C.orange, -2.6], [C.blue, .9]].forEach(([c, z]) => k.box(-4.94, .06, z, .06, 1.08, 1.3, c));
    // yard
    k.slab(-3.9, 0, 5.5, 7.2, 3.6, .07, .7, C.grass).slab(4.45, 0, 3.3, 6.5, 7.8, .05, .4, '#de7450');
    [-3.1, -1, 1.1, 3.2].forEach((x, i) => k.palm(x, -3.35, 6.5 + (i % 2) * .4, { turn: i, len: 2.2 }).cyl(x, 0, -3.35, .5, .16, C.grass2, { seg: 18 }));
    k.flame(-6.5, 5.3, 1.45, .4);
    k.cyl(-1.9, 0, -.4, 1, .22, wall, { seg: 32 }).cyl(-1.9, .1, -.4, .82, .2, C.lime, { seg: 32 }).cyl(-1.9, 0, -.4, .06, 5.9, C.silver, { seg: 10, ao: 0 }).ball(-1.9, 5.95, -.4, .13, C.gold);
    // name wall, hedge, fence with globe lamps
    k.box(-3.7, 0, 7.75, 7, 1.05, .34, wall, { r: .04 }).box(-3.7, 1.05, 7.75, 7.2, .12, .5, C.stone, { r: .04 });
    for (let x = -6.9; x < -.6; x += .7) k.gem(x, .3, 7.18, .42, x % 1.4 < .1 ? C.lime : C.grass2, { sy: .8, turn: x });
    for (const x of [-7.3, -.1]) k.box(x, 0, 7.75, .5, 1.5, .5, wall, { r: .04 }).ball(x, 1.75, 7.75, .26, C.white);
    for (let z = -.6; z < 7.6; z += 2.05) k.box(7.95, 0, z, .3, 1, .3, wall, { r: .03 }).ball(7.95, 1.2, z, .2, C.white);
    for (let z = .3; z < 7; z += .34) k.box(7.95, .16, z, .05, .62, .05, C.ink); k.box(7.95, .72, 2.9, .06, .06, 7.4, C.ink);
    // hoop
    k.cyl(4.45, 0, -.5, .1, 2.9, C.night, { seg: 12 }).box(4.45, 2.35, -.3, .12, .12, .6, C.night).box(4.45, 2.15, .04, 1.7, 1.15, .1, C.white, { r: .04 })
      .box(4.45, 2.36, .11, .62, .06, .04, C.red).box(4.45, 2.8, .11, .62, .06, .04, C.red).box(4.16, 2.36, .11, .06, .48, .04, C.red).box(4.74, 2.36, .11, .06, .48, .04, C.red)
      .ring(4.45, 2.3, .44, .33, .035, C.orange, { seg: 28 });
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; k.box(4.45 + Math.cos(a) * .28, 1.86, .44 + Math.sin(a) * .28, .02, .44, .02, C.white); }
    // classmates
    const u = { top: C.white, legs: '#7d8fae' };
    k.person(.2, -1.9, .3, { ...u, long: true, skirt: true }).person(.8, -1.7, -.6, { ...u, arms: 1 }).person(.6, -2.4, 0, u)
      .person(-3.3, 1.9, .9, { ...u, long: true, skirt: true }).person(-3.6, 2.6, 1.2, u).person(6.9, 5.4, -1.9, u).person(6.7, 4.5, -1.5, { ...u, arms: 2 });
  });
  g.add(k.mesh());

  sign(g, 6.4, .8, -3.7, TOP + .53, 7.93, 0, p => p.text('Trường Đinh Thiện Lý', 3.2, .28, .42, '#8a5a2b', { weight: 800 }).text('Lawrence S. Ting School', 3.2, .63, .25, '#8a5a2b', { weight: 600 }), { px: 150 });
  const lines = decal(6.5, 7.8, p => {
    const w = 'rgba(255,253,248,.92)';
    p.line([[.3, .3], [6.2, .3], [6.2, 7.5], [.3, 7.5]], w, .07, { close: true }).line([[2.2, .3], [2.2, 3.1], [4.3, 3.1], [4.3, .3]], w, .07).arc(3.25, 3.1, 1.05, 0, Math.PI, w, .07)
      .line([[.8, .3], [.8, 1.5]], w, .07).line([[5.7, .3], [5.7, 1.5]], w, .07).arc(3.25, 1.5, 2.45, 0, Math.PI, w, .07).arc(3.25, 7.5, .95, Math.PI, Math.PI * 2, w, .07);
  }); lines.rotation.x = -H; lines.position.set(4.45, TOP + .065, 3.3); g.add(lines);

  const flag = new Mesh(new PlaneGeometry(1.9, 1.25, 14, 1), new MeshLambertMaterial({ side: 2 }));
  flag.material.map = decal(1.9, 1.25, (p, w, h) => {
    p.rect(0, 0, w, h, '#da251d'); const s = [...Array(10)].map((_, i) => { const r = i % 2 ? .145 : .37, a = i * Math.PI / 5 - H; return [w / 2 + Math.cos(a) * r, h / 2 + .02 + Math.sin(a) * r]; });
    const { x, u } = p; x.fillStyle = '#ffde00'; x.beginPath(); s.forEach(([a, b]) => x.lineTo(a * u, b * u)); x.fill();
  }).material.map;
  flag.castShadow = true; flag.position.set(-1.9 + .98, TOP + 5.15, -.4); g.add(flag);

  const atom = prop(g, k, -4.6, 5.6, { color: C.night, trim: C.gold }, p => {
    p.userData.core = new Group(); p.userData.core.position.y = 1.15; p.add(p.userData.core);
    p.userData.core.add(make(q => { for (const [a, b, c] of [[0, 0, 0], [.18, .1, .1], [-.16, .12, -.08], [.02, -.16, .12], [0, .2, -.1]]) q.ball(a, b, c, .17, a > .1 || b < 0 ? C.red : C.gold, { seg: 14 }); }));
    p.userData.rings = [0, 1, 2].map(i => { const o = new Group(); o.rotation.set(H * .92, 0, i * Math.PI / 3, 'ZYX'); const s = new Group(); o.add(s); s.add(make(q => q.ring(0, 0, 0, .98, .035, C.gold, { rx: 0, seg: 56 }).ball(.98, 0, 0, .11, i === 1 ? C.red : C.blue, { seg: 14 }))); p.userData.core.add(o); return s; });
  });
  const cup = prop(g, k, -.6, 5.7, { color: C.white, trim: C.gold, r: .7, h: .7 }, () => make(q => q
    .cyl(0, 0, 0, .34, .14, C.bark, { seg: 24 }).lathe([[.2, .14], [.08, .3], [.08, .52], [.3, .7], [.44, 1.02], [.46, 1.34], [.41, 1.34], [.36, 1.02]], C.gold)
    .ring(-.47, 1.1, 0, .18, .04, C.gold, { rx: 0 }).ring(.47, 1.1, 0, .18, .04, C.gold, { rx: 0 }).gem(0, 1.62, 0, .2, C.yellow, { detail: 0 })));
  const books = prop(g, k, -2.2, 3.3, { color: C.white, trim: C.blue, r: .8, h: .36 }, () => make(q => {
    [[C.blue, 0, .1], [C.red, .24, -.18], [C.leaf, .48, .22]].forEach(([c, y, ry]) => q.at(0, y, 0, ry, z => z.box(0, 0, 0, 1.15, .24, .82, c, { r: .03 }).box(.05, .045, .03, 1.12, .15, .82, C.paper)));
    q.cut([...Array(10)].map((_, i) => { const r = i % 2 ? .17 : .4, a = i * Math.PI / 5 + H; return [Math.cos(a) * r, Math.sin(a) * r]; }), .14, C.yellow, [0, 1.16, 0], .7);
  }));
  g.add(k.mesh());

  const b = ball(.24); g.add(b);
  const spots = [spot(atom, 2.5), spot(cup, 2.05), spot(books, 1.9)];
  return {
    group: g, spots, stand: [2.7, 4.7], face: Math.PI * .86,
    tick(t, dt, live) {
      const p = flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .95; p.setZ(i, Math.sin(u * 3.2 - t * 5) * .11 * u); } p.needsUpdate = true;
      atom.userData.rings.forEach((r, i) => { r.rotation.z = t * (1.4 + i * .5); });
      spots.forEach((s, i) => hop(s, t, dt, live === i));
      // three bounces, then a shot
      const q = (t * .42) % 1, X = 3.2, Z = 4.35;
      if (q < .45) b.position.set(X, TOP + .24 + Math.abs(Math.cos(q / .45 * Math.PI * 3)) * .75, Z);
      else if (q < .72) { const s = (q - .45) / .27; b.position.set(X + (4.45 - X) * s, TOP + 1.3 + (2.36 - 1.3) * s + Math.sin(s * Math.PI) * 1.7, Z + (.44 - Z) * s); }
      else { const s = (q - .72) / .28; b.position.set(4.45 + (X - 4.45) * s, TOP + .24 + Math.max(0, 2.1 * (1 - s * 3.4)) + Math.abs(Math.sin(s * 9)) * .5 * (1 - s), .44 + (Z - .44) * s); }
      b.rotation.x = -t * 5;
    },
  };
}
