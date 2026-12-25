import { Color, Group, InstancedMesh, Matrix4, MeshLambertMaterial, RoundedBoxGeometry, TorusGeometry } from '../three.slim.js';
import { C, Kit, decal, make } from '../kit.js';
import { orb, scooter } from '../me.js';
import { H, TOP, base, belt, block, cheer, crowd, hop, place, riders, sign } from './parts.js';

const hoopGeo = new TorusGeometry(1, .035, 6, 40);

/* 3. Prudential, trainee years: raw cubes, a quality gate, silos, sorted shelves, one big screen, five roles on a signpost. */
export function analytics() {
  const g = new Group(), k = new Kit();
  base(k, '#f3f5fa', '#aebfe0');
  k.at(0, TOP, 0, 0, () => {
    k.slab(0, 0, 0, 16.2, 2.1, .05, .6, '#dfe5f2');
    // skyline: Landmark 81, Bitexco and neighbours
    [[0, 0, 9.6, .85], [-.85, 0, 7.9, .8], [.85, 0, 8.4, .8], [0, .85, 7.2, .8], [0, -.85, 8.8, .8], [-.85, .85, 5.6, .78], [.85, .85, 6.4, .78], [-.85, -.85, 6.8, .78], [.85, -.85, 7.2, .78]].forEach(([x, z, h, w], i) => {
      k.at(-2.3 + x, 0, -6.2 + z, 0, () => { k.box(0, 0, 0, w, h, w, i % 2 ? '#8cc4e4' : '#a5d6ef', { r: .04, ao: .3 }); for (let y = .5; y < h; y += .5) k.box(0, y, 0, w + .03, .06, w + .03, C.white); });
    });
    k.cyl(-2.3, 9.6, -6.2, .09, 1.5, C.silver, { r2: .02, seg: 8 }).box(-2.3, 0, -6.2, 3.1, .5, 3.1, C.white, { r: .06 });
    k.lathe([[1.25, 0], [1.42, 1.2], [1.4, 2.6], [1.18, 4.4], [.78, 6], [.3, 7.2], [.02, 7.7]], C.blue, [3, 0, -6.4], { sz: .72, ao: .3 });
    for (let y = .5; y < 7; y += .55) { const r = y < 2 ? 1.3 + y * .06 : 1.42 - Math.pow((y - 1.6) / 6.1, 1.9) * 1.42; if (r > .1) k.put(hoopGeo, C.sky, [3, y, -6.4], [H, 0, 0], [r, r * .72, .6]); }
    k.cyl(4, 5.1, -5.95, .85, .14, C.white, { seg: 28 }).cyl(4, 4.9, -5.95, .5, .2, C.silver, { r2: .8, seg: 20 });
    block(k, .7, -6.9, 1.7, 1.8, 3.6, '#ffe2b8', C.window, 3, 3, 5); block(k, 6.4, -6.2, 2.3, 2.4, 4.8, '#ffd0c2', C.window, 4, 4, 6); block(k, -6.4, -6.4, 2.4, 2.2, 4.1, C.white, C.glass2, 4, 4, 5);
    // office
    k.at(-6.4, 0, -1.3, 0, () => {
      k.box(0, 0, 0, 2.9, 5, 5.4, C.white, { r: .08, ao: .1 }); for (let y = .9; y < 4.4; y += .92) k.box(1.46, y, 0, .06, .56, 5, C.glass2).box(0, y, 2.71, 2.5, .56, .06, C.glass2);
      for (let z = -2.1; z < 2.6; z += .84) k.box(1.5, .8, z, .1, 3.5, .1, C.white); k.box(0, 5, 0, 3.1, .26, 5.6, C.red, { r: .05 }).box(1.7, 0, .3, .7, .12, 1.6, C.stone).box(1.5, .1, .3, .1, 1.1, 1.1, C.ink);
    });
    // the line: heap, belt, gate, silos, shelves
    belt(k, -2.6, 6.1, 8);
    k.box(-7.3, 0, 6.1, 1.5, .5, 1.9, C.steel, { r: .06 }); [[-7.6, .5, 5.7], [-7, .5, 6.4], [-7.5, .5, 6.6], [-6.9, .5, 5.6], [-7.3, .98, 6.1], [-7.05, .95, 5.9]].forEach(([x, y, z], i) => k.box(x, y, z, .5, .5, .5, i % 2 ? '#b8b1a2' : '#cbc4b5', { r: .06, ry: i }));
    k.box(-3.2, 0, 5.45, .34, 2, .3, C.yellow, { r: .05 }).box(-3.2, 0, 6.75, .34, 2, .3, C.yellow, { r: .05 }).box(-3.2, 1.8, 6.1, .6, .5, 1.75, C.yellow, { r: .08 });
    [[-6.7, 3.2, 3.2], [-4.6, 3.5, 2.5]].forEach(([x, z, h]) => { k.cyl(x, 0, z, .92, h, C.blue, { seg: 32, ao: .22 }).cyl(x, h, z, .92, .22, C.sky, { r2: .7, seg: 32 }).cyl(x, h + .22, z, .3, .14, C.white, { seg: 16 }); for (let y = .55; y < h; y += .75) k.ring(x, y, z, .93, .045, C.sky, { seg: 36 }); });
    k.box(2.6, 0, 6.1, 2.6, .16, 1.5, C.wood).box(1.36, 0, 6.1, .1, 2.5, 1.5, C.wood).box(3.84, 0, 6.1, .1, 2.5, 1.5, C.wood).box(2.6, .84, 6.1, 2.6, .1, 1.5, C.wood).box(2.6, 1.64, 6.1, 2.6, .1, 1.5, C.wood).box(2.6, 2.42, 6.1, 2.7, .1, 1.5, C.wood);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) k.box(1.78 + i * .55, .16 + r * .78 + (r ? .02 : 0), 6.45, .44, .44, .5, [C.blue, C.teal, C.coral][r], { r: .05 });
    // screen
    k.box(4.7, .3, -2.3, 6, 3.8, .22, C.ink, { r: .08 }).box(3, 0, -2.4, .2, .5, .7, C.steel).box(6.4, 0, -2.4, .2, .5, .7, C.steel);
    k.box(7.4, 0, 6.8, .8, .3, 1.7, C.brick, { r: .06 }).gem(7.4, .5, 6.4, .42, C.grass2).gem(7.4, .48, 7.15, .34, C.lime, { turn: 1 }).box(5.4, 0, 7.5, 1.7, .3, .7, C.brick, { r: .06 }).gem(5, .5, 7.5, .4, C.grass2).gem(5.75, .46, 7.5, .32, C.pink, { turn: 1 });
  });
  g.add(k.mesh());
  [[-3.9, -3.3], [-3.9, -2.5]].forEach(([x, z], i) => { const s = scooter(i ? C.coral : C.teal); s.position.set(x, TOP, z); s.rotation.y = H * .92; g.add(s); });
  sign(g, 4.6, .66, -4.86, TOP + 4.62, -1.3, H, p => p.text('Prudential Vietnam', 2.3, .35, .5, C.red), { px: 150 });

  // screen content: old speed against new
  const face = decal(5.7, 3.5, (p, w, h) => { p.rect(0, 0, w, h, '#fdfefe', .06).text('BI refresh', .3, .42, .36, C.ink, { align: 'left' }).text('3x faster', w - .3, .42, .36, C.red, { align: 'right' }); for (let y = 1.1; y < 3.3; y += .5) p.line([[.3, y], [w - .3, y]], '#e2e8f4', .02); }, { lit: false, px: 110 });
  face.position.set(4.7, TOP + 2.2, -2.18); g.add(face);
  const cols = [C.sky, C.sky, C.blue, C.sky, C.blue, C.blue, C.red], bars = cols.map((c, i) => { const m = make(q => q.box(0, 0, 0, .5, 1, .1, c)); m.position.set(2.45 + i * .75, TOP + .72, -2.1); m.castShadow = false; g.add(m); return m; });

  // a hundred metrics, ten by ten
  const wall = new Group(); wall.position.set(-1.1, TOP, 1.1); wall.rotation.y = .32; g.add(wall);
  wall.add(make(q => q.box(0, .2, -.1, 3.2, 3.2, .16, C.ink, { r: .06 }).box(-1.2, 0, -.1, .16, .3, .6, C.steel).box(1.2, 0, -.1, .16, .3, .6, C.steel)));
  const pal = [C.blue, C.sky, C.teal, C.mint, C.yellow, C.coral], tiles = new InstancedMesh(new RoundedBoxGeometry(.255, .255, .1, 1, .03), new MeshLambertMaterial(), 100); tiles.castShadow = false; wall.add(tiles);
  for (let i = 0; i < 100; i++) tiles.setColorAt(i, new Color(pal[(i * 7 + (i / 10 | 0) * 3) % 6]));
  const M = new Matrix4(), S = new Matrix4();

  const watchers = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) watchers.push([2.9 + i * .72 + (r % 2) * .3, .7 + r * .72, Math.PI + (i - 2.5) * -.06]);
  const people = crowd(g, watchers);
  const load = riders(9, ['#c2bbab', C.blue, C.teal, C.coral], (i, t) => { const u = ((t * .07 + i / 9) % 1), x = -6.4 + u * 7.7, ok = x > -3.2; return [x, TOP + .57 + .25, 6.1, Math.min(1, u * 12, (1 - u) * 14), ok ? 1 + i % 3 : 0, ok ? 0 : i * 1.7]; });
  g.add(load);
  const lamp = orb(.16, C.leaf); lamp.position.set(-3.2, TOP + 2.45, 6.1); g.add(lamp);

  // five roles, one signpost
  const post = [2, .9]; g.add(make(q => q.cyl(post[0], TOP, post[1], .5, .16, C.stone2, { seg: 24 }).cyl(post[0], TOP, post[1], .07, 3.65, C.night, { seg: 12, ao: 0 }).ball(post[0], TOP + 3.7, post[1], .13, C.gold, { seg: 12 })));
  const arrows = [['Warehouse', C.blue, C.white], ['BI', C.teal, C.white], ['Science', C.red, C.white], ['Business', C.yellow, C.ink], ['Analysis', C.night, C.white]].map(([text, c, ink], i) => {
    const o = new Group(), s = i % 2 ? -1 : 1; o.position.set(post[0], TOP + 3.28 - i * .47, post[1]); o.userData.home = Math.PI / 4 + s * .16 - .06; g.add(o);
    o.add(make(q => q.cut([[-.62 * s, -.2], [1.02 * s, -.2], [1.28 * s, 0], [1.02 * s, .2], [-.62 * s, .2]], .09, c, [0, 0, .09])));
    const d = decal(1.6, .4, p => p.text(text, .8, .215, .29, ink, { weight: 750 }), { px: 190 }); d.position.set(.24 * s, 0, .15); o.add(d); return o;
  });

  const spots = [place(4.7, 4.5, -2.2), place(-1.1, 3.8, 1.1), place(4.9, 1.9, 1.7), place(post[0], 4.3, post[1], { focus: [post[0] + .3, 2.1, post[1] + .3], near: .56 })];
  return {
    group: g, spots, stand: [5.6, 5.1], face: .8,
    tick(t, dt, live) {
      spots.forEach((s, i) => hop(s, t, dt, live === i));
      const speed = 1 + spots[0].pop * 2;
      bars.forEach((b, i) => { b.scale.y = .35 + (.32 + i * .24) * (.86 + .14 * Math.sin(t * 1.6 * speed + i)) + spots[0].pop * .2; });
      for (let i = 0; i < 100; i++) { const c = i % 10, r = i / 10 | 0, w = Math.max(0, Math.sin(t * 2.4 - (c + r) * .42)) * spots[1].pop; S.makeRotationY(w * Math.PI); M.makeTranslation(-1.305 + c * .29, .5 + r * .29, .02 + w * .3).multiply(S); tiles.setMatrixAt(i, M); }
      tiles.instanceMatrix.needsUpdate = true;
      cheer(people, t, spots[2].pop); load.userData.tick(t);
      arrows.forEach((o, i) => { o.rotation.y = o.userData.home + Math.sin(t * 3 - i * .7) * (.03 + .16 * spots[3].pop); o.scale.setScalar(1 + spots[3].pop * (.12 + .1 * Math.max(0, Math.sin(t * 4 - i * 1.1)))); });
    },
  };
}
