import { CanvasTexture, CatmullRomCurve3, Color, Group, Mesh, MeshLambertMaterial, SRGBColorSpace, SphereGeometry, TubeGeometry, Vector3 } from '../three.slim.js';
import { C, Kit, decal, make } from '../kit.js';
import { tiger3d } from '../me.js';
import { H, TAU, TOP, base, hop, place, prop, riders, sign, spot } from './parts.js';

// Rough outlines in degrees, enough to recognise Asia and the Pacific.
const LAND = [
  [[-10, 36], [0, 44], [-4, 48], [8, 54], [12, 57], [6, 60], [14, 68], [28, 71], [60, 69], [75, 73], [105, 77], [140, 73], [178, 68], [178, 63], [162, 58], [156, 51], [143, 59], [136, 54], [141, 47], [130, 42], [127, 35], [122, 39], [118, 38], [122, 31], [117, 23], [108, 21], [109, 12], [105, 9], [100, 13], [103, 1], [98, 8], [97, 17], [90, 22], [80, 15], [77, 8], [73, 17], [67, 25], [57, 26], [51, 30], [56, 18], [44, 12], [34, 29], [36, 37], [26, 38], [22, 37], [18, 41], [12, 45], [16, 38], [8, 44], [-1, 37]],
  [[-17, 15], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -5], [40, -16], [33, -27], [19, -34], [12, -17], [9, 4], [-8, 5]],
  [[114, -22], [122, -18], [130, -12], [136, -12], [141, -11], [146, -19], [153, -26], [150, -37], [139, -36], [131, -31], [116, -35]],
  [[95, 5], [104, -3], [105, -6], [101, -2]], [[105, -6], [114, -7], [115, -8], [107, -8]], [[109, 1], [113, 4], [117, 7], [119, 1], [115, -4], [110, -2]], [[119, 0], [124, 1], [121, -5]], [[131, -1], [141, -3], [150, -10], [138, -8]],
  [[120, 18], [122, 18], [124, 12], [126, 7], [122, 8]], [[130, 32], [136, 34], [141, 36], [142, 43], [139, 38], [132, 34]], [[173, -35], [178, -38], [172, -43], [167, -46]],
  [[-165, 65], [-140, 70], [-95, 72], [-60, 53], [-80, 27], [-97, 26], [-88, 15], [-105, 20], [-124, 40], [-135, 58]], [[-80, 9], [-50, 0], [-35, -7], [-48, -27], [-65, -52], [-74, -50], [-70, -18], [-81, -5]], [[-50, 60], [-20, 72], [-30, 82], [-60, 80]],
];
const CITIES = [[10.8, 106.7], [1.3, 103.8], [13.7, 100.5], [35.7, 139.7], [-33.9, 151.2], [14.6, 121], [19, 73], [-6.2, 106.8]];
const onGlobe = (lat, lon, r) => { const a = lat * Math.PI / 180, b = lon * Math.PI / 180; return new Vector3(Math.cos(a) * Math.cos(b) * r, Math.sin(a) * r, -Math.cos(a) * Math.sin(b) * r); };

function worldMap() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#58c6dc'; x.fillRect(0, 0, 1024, 512); x.lineJoin = 'round'; x.lineWidth = 9;
  LAND.forEach(p => { x.beginPath(); p.forEach(([lon, lat]) => x.lineTo((lon + 180) / 360 * 1024, (90 - lat) / 180 * 512)); x.closePath(); x.fillStyle = x.strokeStyle = '#a5d873'; x.stroke(); x.fill(); });
  x.fillStyle = '#fffdf8'; x.fillRect(0, 484, 1024, 28); x.fillRect(0, 0, 1024, 14);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}

/* 5. Tiger Tribe: the hub, a globe that takes the same parcel everywhere, scales that weigh A against B, glass pipes, the board. */
export function tiger() {
  const g = new Group(), k = new Kit(), paint = '#ff9f38';
  base(k, '#f8f6df', '#b4cd86');
  k.at(0, TOP, 0, 0, () => {
    // hub with ears and stripes
    k.at(-4.9, 0, -5, 0, () => {
      k.box(0, 0, 0, 6.6, 5.6, 5, paint, { r: .22, ao: .08 }).box(0, 5.6, 0, 5.9, .12, 4.3, C.white, { r: .04 });
      const claw = (x, y, h, w) => [[x - w, y], [x + w, y], [x + w * .2, y - h * .55], [x - w * .1, y - h], [x - w * .55, y - h * .5]];
      for (const [x, h] of [[-2.7, 1.5], [-1.75, 2.1], [1.75, 2.1], [2.7, 1.5]]) k.cut(claw(x, 5.5, h, .24), .08, C.ink, [0, 0, 2.5]);
      for (const [x, h] of [[-1.9, 1.5], [-.95, 2], [0, 1.6], [.95, 2], [1.9, 1.5]]) k.cut(claw(x, 5.5, h, .24), .08, C.ink, [3.3, 0, 0], H);
      k.box(0, 2.35, 2.55, 6.1, 1.5, .16, C.white, { r: .06 }).box(3.35, 1.2, 0, .1, 1.3, 4.2, C.glass2, { r: .03 }).box(-1.6, .75, 2.52, 2.4, 1.15, .1, C.glass2, { r: .03 }).box(1.5, 0, 2.52, 1.6, 1.95, .1, C.night, { r: .03 }).box(1.5, .1, 2.58, .06, 1.8, .06, C.silver)
        .box(1.5, 2.02, 2.95, 2.1, .12, .9, C.ink, { r: .04 }).box(1.5, 0, 3, 2, .12, 1, C.stone);
      for (const x of [-2.1, 2.1]) k.cyl(x, 5.5, 1.5, .95, .5, paint, { rx: H, seg: 28 }).cyl(x, 5.62, 1.72, .55, .16, C.pink, { rx: H, seg: 24 });
      for (const [x, z] of [[-1.2, -1], [.4, -1.2], [1.9, -.8]]) k.box(x, 5.7, z, 1.1, .1, 1.5, C.deep, { rx: .3 });
    });
    // globe stand
    k.cyl(4.6, 0, -4.7, 1.7, .4, C.white, { seg: 36 }).cyl(4.6, 0, -4.7, 1.9, .16, C.leaf, { seg: 36 }).cyl(4.6, .4, -4.7, .26, .9, C.gold, { seg: 18 }).ring(4.6, 3.75, -4.7, 2.75, .09, C.gold, { rx: 0, ry: Math.PI / 4, rz: -H - .1, arc: Math.PI + .2, seg: 48 });
    // rack of tables that the pipe fills
    k.box(-2.9, 0, 5.9, 3.5, .2, 1.3, C.night, { r: .05 }).box(-2.9, .2, 5.9, 3.3, 2.3, 1.1, C.white, { r: .06 }).box(-2.9, 2.5, 5.9, 3.5, .14, 1.3, C.night, { r: .04 });
    k.cyl(-6.6, 0, 6, .5, .9, C.steel, { seg: 20 }).cyl(-6.6, .9, 6, .62, .14, C.gold, { seg: 20 });
    // board
    k.at(5.9, 0, 1.2, .5, () => k.box(0, .7, 0, 4.4, 2.9, .16, C.night, { r: .07 }).box(-1.9, 0, 0, .14, .8, .7, C.steel).box(1.9, 0, 0, .14, .8, .7, C.steel));
    k.palm(7.3, -7.3, 3.8, { len: 1.6 }).palm(.6, -7.4, 4.4, { len: 1.7, turn: 1 }).tree(-.4, 7.5, .6, { turn: 2 });
    k.box(7.3, 0, 6.6, .8, .3, 1.7, C.brick, { r: .06 }).gem(7.3, .5, 6.2, .42, C.grass2).gem(7.3, .48, 6.95, .34, C.lime, { turn: 1 });
    for (const [x, z] of [[-7.4, .6], [-7.4, 2.2]]) k.gem(x, .3, z, .5, C.grass2, { sy: .8, turn: z });
    k.person(7.5, 3.3, -2.8, { top: C.white, long: true, legs: C.ink, arms: 2 }).person(7.9, 4.3, -2.4, { top: C.sky, legs: C.night });
  });
  // scales: a pan each for A and B
  const scales = prop(g, k, -3.8, 1, { color: C.ink, trim: C.gold, r: .8, h: .3 }, () => make(q => q.cyl(0, 0, 0, .4, .12, C.gold, { r2: .3 }).cyl(0, .1, 0, .08, 1.9, C.gold, { seg: 14 }).ball(0, 2.08, 0, .15, C.red)));
  scales.rotation.y = Math.PI / 4;
  const beam = make(q => q.box(0, -.06, 0, 1.9, .12, .16, C.ink, { r: .05 }).ball(-.88, 0, 0, .11, C.gold).ball(.88, 0, 0, .11, C.gold)); beam.position.y = 1.82;
  const pans = [['A', C.coral], ['B', C.blue]].map(([s, c]) => {
    const m = make(q => { for (const d of [-1, 1]) q.cyl(d * .2, -.84, 0, .02, .86, C.steel, { rz: d * .49, seg: 6 }); q.cyl(0, -.9, 0, .34, .1, C.gold, { r2: .46, seg: 28 }).box(0, -.8, 0, .5, .5, .5, c, { r: .06 }); });
    const face = decal(.5, .5, p => p.text(s, .25, .27, .42, C.white, { weight: 900 }), { px: 180 }); face.position.set(0, -.55, .26); m.add(face); return m;
  });
  scales.add(beam, ...pans);
  g.add(k.mesh());
  sign(g, 6, 1.4, -4.9, TOP + 3.1, -2.36, 0, p => p.text('Tiger Tribe', 3, .52, .86, C.ink, { weight: 900 }).text('APAC D&A Hub', 3, 1.12, .36, '#b04a06', { weight: 700 }), { px: 150 });

  // globe, pins and parcels
  const globe = new Group(); globe.position.set(4.6, TOP + 3.75, -4.7); globe.quaternion.setFromAxisAngle(new Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2), -.42); g.add(globe); // lean the pole back, so that the tropics face us
  const turn = new Group(); globe.add(turn);
  const ballMesh = new Mesh(new SphereGeometry(2.45, 48, 32), new MeshLambertMaterial({ map: worldMap() })); ballMesh.castShadow = true; turn.add(ballMesh);
  const up = new Vector3(0, 1, 0);
  CITIES.forEach(([a, b], i) => { const p = make(q => q.cyl(0, 0, 0, .035, .42, C.ink, { seg: 6 }).ball(0, .48, 0, .13, i % 2 ? C.red : C.yellow, { seg: 12 })), v = onGlobe(a, b, 2.42); p.position.copy(v); p.quaternion.setFromUnitVectors(up, v.clone().normalize()); turn.add(p); });
  const parcel = make(q => q.box(0, -.2, 0, .4, .4, .4, C.wood, { r: .04 }).box(0, -.21, 0, .09, .42, .42, C.red).box(0, -.21, 0, .42, .42, .09, C.red));
  const fleet = [0, 1, 2, 3, 4].map(i => { const o = new Group(); o.rotation.set((i - 2) * .5, 0, (i % 2 ? .45 : -.35)); const p = parcel.clone(); p.position.x = 3.05; const s = new Group(); s.add(p); o.add(s); o.position.copy(globe.position); g.add(o); return s; });

  // pipe with data running through it
  const path = new CatmullRomCurve3([[-7.4, 1.1, -2.4], [-7.3, 1.1, -.6], [-6.7, 2.3, 1.4], [-6.6, 3, 3.6], [-6.6, 1.2, 6], [-5.4, 1.3, 6.3], [-4.6, 1.4, 6]].map(([x, y, z]) => new Vector3(x, TOP + y, z)));
  const glass = new Mesh(new TubeGeometry(path, 90, .36, 14), new MeshLambertMaterial({ color: '#bfe9ff', transparent: true, opacity: .38, depthWrite: false })); g.add(glass);
  g.add(make(q => { for (const u of [.02, .2, .4, .6, .8, .98]) { const p = path.getPointAt(u), d = path.getTangentAt(u); q.put(new SphereGeometry(.001, 4, 3), C.gold); q.ring(p.x, p.y, p.z, .38, .07, C.gold, { rx: 0, ry: Math.atan2(d.x, d.z), seg: 24 }); } }));
  const tmp = new Vector3(), beads = riders(16, [C.coral, C.yellow, C.teal, C.blue], (i, t) => { const u = (t * .07 + i / 16) % 1; path.getPointAt(u, tmp); return [tmp.x, tmp.y, tmp.z, Math.min(1, u * 20, (1 - u) * 20) * .92, i % 4, t + i]; }, new SphereGeometry(.2, 12, 9)); g.add(beads);
  const tables = decal(3.1, 2.1, (p, w, h) => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = .06 + i * 1.52, y = .06 + j * 1.02; p.rect(x, y, 1.44, .95, '#eef2f8', .06).rect(x, y, 1.44, .22, [C.coral, C.teal, C.blue, C.gold][i + j * 2], .06); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) p.rect(x + .08 + c * .45, y + .31 + r * .21, .38, .12, c ? '#c9d3e4' : '#9fb0cc', .03); }
  }); tables.position.set(-2.9, TOP + 1.36, 6.47); g.add(tables);
  const screen = new Group(); screen.position.set(-2.9, TOP + 2.64, 5.9); g.add(screen);
  screen.add(make(q => q.box(0, 0, 0, .7, .1, .5, C.steel, { r: .03 }).box(0, .08, 0, .14, .3, .1, C.steel).box(0, .32, 0, 2, 1.2, .14, C.ink, { r: .05 }).box(0, .4, .06, 1.84, 1.04, .05, C.white)));
  const bars = [C.sky, C.blue, C.teal, C.coral, C.gold].map((c, i) => { const m = make(q => q.box(0, 0, 0, .22, 1, .05, c)); m.position.set(-.66 + i * .33, .48, .1); screen.add(m); return m; });

  // board: three columns, cards that move along
  const wall = new Group(); wall.position.set(5.9, TOP, 1.2); wall.rotation.y = .5; g.add(wall);
  const face = decal(4.2, 2.7, p => ['To do', 'Doing', 'Done'].forEach((s, i) => p.rect(.06 + i * 1.38, .06, 1.32, 2.58, '#eef2f8', .08).text(s, .72 + i * 1.38, .3, .27, C.ink)), { px: 150 }); face.position.set(0, 2.15, .09); wall.add(face);
  const cards = [C.coral, C.yellow, C.sky, C.mint, C.pink, C.orange].map(c => { const m = make(q => q.box(0, -.22, 0, 1.08, .44, .08, c, { r: .03 }).box(-.14, .02, .035, .6, .07, .03, C.white).box(-.26, -.12, .035, .36, .07, .03, C.white)); wall.add(m); return m; });

  const cat = tiger3d(); cat.position.set(.7, TOP, 1.5); cat.rotation.y = .72; g.add(cat);

  const spots = [place(4.6, 7, -4.7, { focus: [4.6, 3.6, -4.7] }), spot(scales, 3, { spin: 0 }), place(-2.9, 4.7, 5.9, { focus: [-4.2, 2, 4.4] }), place(5.9, 4.2, 1.2, { focus: [5.9, 2, 1.2] })];
  return {
    group: g, spots, stand: [4.1, 5.6], face: .5, cat,
    tick(t, dt, live) {
      spots.forEach((s, i) => hop(s, t, dt, live === i));
      turn.rotation.y = -2.75 + Math.sin(t * .22) * .45; fleet.forEach((s, i) => { s.rotation.y = t * (.55 + i * .07) + i * 1.9; });
      globe.scale.setScalar(1 + spots[0].pop * .08);
      beads.userData.tick(t); bars.forEach((b, i) => { b.scale.y = .35 + .4 * (.5 + .5 * Math.sin(t * 1.4 + i * 1.3)); }); screen.scale.setScalar(1 + spots[2].pop * .2);
      const lean = Math.sin(t * .9) * .16 * (1 - spots[1].pop) + .2 * spots[1].pop; beam.rotation.z = -lean; pans.forEach((m, i) => { const d = i * 2 - 1; m.position.set(d * .88 * Math.cos(lean), 1.82 - d * .88 * Math.sin(lean), 0); });
      cards.forEach((m, i) => { const q = (t * .055 + i / 6) % 1 * 3, c = Math.floor(q), f = Math.max(0, (q - c - .8) / .2), e = f * f * (3 - 2 * f), row = i % 3; m.position.set(-1.38 + (c + (c < 2 ? e : 0)) * 1.38, 2.72 - row * .62, .14 + Math.sin(f * Math.PI) * .3); m.scale.setScalar(c === 2 && f ? Math.max(.001, 1 - e) : c === 0 && q < .15 ? Math.max(.001, q / .15) : 1); });
      cat.userData.pose('stand', t);
    },
  };
}
