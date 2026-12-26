// Pieces that the five scenes share: the island, plinths, belts, crowds, signs.
import { Color, Group, InstancedMesh, Matrix4, MeshLambertMaterial, RoundedBoxGeometry, Vector3 } from '../three.slim.js';
import { C, decal, make } from '../kit.js';

export const TOP = 1.2; // height of an island
export const H = Math.PI / 2, TAU = Math.PI * 2;
export const base = (k, top, side, w = 17, d = 17) => k.slab(0, 0, 0, w, d, TOP - .18, 2.6, side, { bevel: .08, ao: .2 }).slab(0, TOP - .18, 0, w, d, .18, 2.6, top, { bevel: .05 });

// A thing on a plinth. It hops and turns when pressed.
export function prop(g, k, x, z, { r = .85, h = .5, color = C.white, trim = C.stone2, y = 0 }, build) {
  k.cyl(x, TOP + y, z, r, h, color, { seg: 32 }).cyl(x, TOP + y, z, r + .14, .14, trim, { seg: 32 });
  const p = new Group(); p.position.set(x, TOP + y + h, z); const m = build(p); if (m) p.add(m); g.add(p);
  return p;
}

// A spot is something you can press: obj moves, at is where its button sits.
export const spot = (obj, lift, extra = {}) => ({ obj, at: new Vector3(obj.position.x, obj.position.y + lift, obj.position.z), pop: 0, turn: 0, face: obj.rotation.y, spin: 1, ...extra });
export const place = (x, y, z, extra = {}) => ({ at: new Vector3(x, TOP + y, z), pop: 0, ...extra });
export function hop(s, t, dt, live) {
  s.pop += ((live ? 1 : 0) - s.pop) * Math.min(1, dt * 8);
  if (s.lift) s.at.y = s.low + s.pop * s.lift; // the button makes room for Khoi's head
  if (!s.obj) return;
  if (live) s.turn += dt * 1.1 * s.spin; else { const home = Math.round(s.turn / TAU) * TAU; s.turn += (home - s.turn) * Math.min(1, dt * 6); }
  s.obj.scale.setScalar(1 + s.pop * (.2 + Math.sin(t * 5) * .03)); s.obj.rotation.y = s.face + s.turn;
}

export const sign = (g, w, h, x, y, z, ry, draw, o) => { const d = decal(w, h, draw, o); d.position.set(x, y, z); d.rotation.y = ry; g.add(d); return d; };

export const star = (n, R, r, turn = Math.PI / 2) => [...Array(n * 2)].map((_, i) => { const q = i % 2 ? r : R, a = i * Math.PI / n + turn; return [Math.cos(a) * q, Math.sin(a) * q]; });

// Things that ride a belt. where(i, t) returns [x, y, z, size, colour index, turn].
export function riders(n, colors, where, geometry = new RoundedBoxGeometry(.5, .5, .5, 1, .06), material = new MeshLambertMaterial()) {
  const m = new InstancedMesh(geometry, material, n), a = new Matrix4(), b = new Matrix4(), c = colors.map(x => new Color(x));
  m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  m.userData.tick = t => {
    for (let i = 0; i < n; i++) { const [x, y, z, s, q, ry = 0] = where(i, t); a.makeRotationY(ry); b.makeScale(s, s, s); a.multiply(b).setPosition(x, y, z); m.setMatrixAt(i, a); m.setColorAt(i, c[q]); }
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true;
  };
  return m;
}
export const belt = (k, x, z, len, y = .55) => {
  k.box(x, y - .12, z, len, .16, .92, C.night, { r: .07 }).box(x, y - .06, z - .5, len, .16, .1, C.silver, { r: .03 }).box(x, y - .06, z + .5, len, .16, .1, C.silver, { r: .03 });
  for (let i = 0; i <= Math.round(len / 1.7); i++) { const q = x - len / 2 + .3 + i * (len - .6) / Math.round(len / 1.7); k.box(q, 0, z - .42, .12, y - .1, .12, C.steel).box(q, 0, z + .42, .12, y - .1, .12, C.steel); }
};
export const block = (k, x, z, w, d, h, wall, glass, nx, nz, ny, roof = C.stone) => k.box(x, 0, z, w, h, d, wall, { r: .06, ao: .12 }).box(x, h, z, w - .3, .14, d - .3, roof)
  .windows('z', x, .5, z + d / 2 + .01, w - .2, h - .7, nx, ny, (w - .2) / nx * .62, (h - .7) / ny * .56, glass).windows('x', x + w / 2 + .01, .5, z, d - .2, h - .7, nz, ny, (d - .2) / nz * .62, (h - .7) / ny * .56, glass);

export const crowd = (g, spots, seed = 1) => [0, 1, 2].map(n => {
  const tops = [C.white, C.sky, C.yellow, C.coral, C.teal, C.mint, C.pink];
  const m = make(k => spots.forEach(([x, z, ry], i) => { if (i % 3 === n) k.person(x, z, ry, { top: tops[(i * 3 + seed) % 7], legs: i % 2 ? C.night : C.steel, long: i % 4 === 1, s: .92, arms: (i * 7) % 3 }); }));
  m.position.y = TOP; g.add(m); return m;
});
export const cheer = (ms, t, on) => ms.forEach((m, i) => { m.position.y = TOP + (on * Math.abs(Math.sin(t * 5 + i * 1.1)) * .28); });

// A speech bubble that looks at the reader. side: where its tail hangs, -1 left or 1 right.
export function bubble(g, w, h, color, draw, side = -1) {
  const d = decal(w, h + .35, p => {
    const { x, u } = p, a = side < 0 ? w * .24 : w * .76; p.rect(.04, .04, w - .08, h - .08, color, Math.min(.34, h * .36));
    x.beginPath(); x.moveTo((a - .18) * u, (h - .1) * u); x.lineTo((a + side * .12) * u, (h + .3) * u); x.lineTo((a + .2) * u, (h - .1) * u); x.fill(); draw(p, w, h);
  }, { lit: false, px: 140 });
  d.rotation.y = Math.PI / 4; d.renderOrder = 3; g.add(d); return d;
}
