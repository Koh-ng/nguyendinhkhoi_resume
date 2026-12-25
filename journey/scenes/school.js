import { Group, LatheGeometry, Mesh, MeshLambertMaterial, PlaneGeometry, SphereGeometry, Vector2 } from '../three.slim.js';
import { C, Kit, decal, make } from '../kit.js';
import { ball, cone } from '../me.js';
import { H, TAU, TOP, base, bubble, hop, place, prop, riders, sign, spot } from './parts.js';

// The water rocket, in seconds after it goes live: pump, burn, climb, and back under a parachute.
const PUMP = .55, BURN = .55, PUSH = 12.5, G = 5.4, SINK = 2.2, WAIT = 1.4;
const RISE = PUSH * BURN, TURN = BURN + RISE / G, HIGH = PUSH * BURN * BURN / 2 + RISE * RISE / 2 / G, DOWN = TURN + HIGH / SINK;
const height = q => q < 0 ? 0 : q < BURN ? PUSH * q * q / 2 : q < TURN ? PUSH * BURN * BURN / 2 + RISE * (q - BURN) - G * (q - BURN) ** 2 / 2 : Math.max(0, HIGH - SINK * (q - TURN) + .22 * Math.min(1, (q - TURN) * 3));

/* 1. Đinh Thiện Lý School: white blocks round a yard, royal palms, the flag, a water rocket. */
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
      .person(-3.6, .9, .7, { ...u, long: true, skirt: true }).person(-3.9, 1.7, .9, { ...u, arms: 1 });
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
  const books = prop(g, k, 6.3, -1.35, { color: C.white, trim: C.blue, r: .8, h: .36 }, () => make(q => {
    [[C.blue, 0, .1], [C.red, .24, -.18], [C.leaf, .48, .22]].forEach(([c, y, ry]) => q.at(0, y, 0, ry, z => z.box(0, 0, 0, 1.15, .24, .82, c, { r: .03 }).box(.05, .045, .03, 1.12, .15, .82, C.paper)));
    q.cut([...Array(10)].map((_, i) => { const r = i % 2 ? .17 : .4, a = i * Math.PI / 5 + H; return [Math.cos(a) * r, Math.sin(a) * r]; }), .14, C.yellow, [0, 1.16, 0], .7);
  }));

  // water rocket: a bottle on its pad, a hand pump, a jet, a parachute
  const [rx, rz] = [-1.9, 2.7], pad = TOP + .44, px = rx + .82, pz = rz - .82;
  k.cyl(rx, TOP, rz, .82, .26, C.white, { seg: 32 }).cyl(rx, TOP, rz, .96, .12, C.sky, { seg: 32 }).cyl(rx, TOP + .26, rz, .24, .2, C.night, { r2: .15, seg: 18 });
  for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .5; k.tube([[rx + Math.cos(a) * .52, TOP + .24, rz + Math.sin(a) * .52], [rx + Math.cos(a) * .42, TOP + .62, rz + Math.sin(a) * .42], [rx + Math.cos(a) * .3, TOP + .84, rz + Math.sin(a) * .3]], .035, C.night, { seg: 8 }); }
  k.box(px, TOP, pz, .5, .08, .26, C.night, { r: .03, ry: H / 2 }).cyl(px, TOP + .06, pz, .1, .78, C.red, { seg: 14 }).tube([[px, TOP + .14, pz], [px - .3, TOP + .1, pz + .06], [rx + .45, TOP + .34, rz - .3], [rx, TOP + .34, rz]], .03, C.ink, { seg: 18 });
  g.add(k.mesh());
  const handle = make(q => q.cyl(0, 0, 0, .035, .56, C.silver, { seg: 8 }).box(0, .54, 0, .5, .08, .09, C.ink, { r: .03, ry: H / 2 })); g.add(handle);
  const rocket = new Group(), bottle = new Group(); rocket.add(bottle); g.add(rocket);
  bottle.add(make(q => {
    q.cyl(0, 0, 0, .1, .2, C.white, { seg: 14 }).lathe([[.1, .16], [.15, .24], [.28, .44], [.31, .58], [.31, .84]], C.blue).lathe([[.305, .84], [.305, 1.32], [.28, 1.42]], '#bfe6f6').cyl(0, .98, 0, .318, .18, C.white, { seg: 28 })
      .lathe([[.32, 1.4], [.3, 1.6], [.2, 1.86], [.08, 2.04], [0, 2.1]], C.red);
    for (let i = 0; i < 4; i++) q.at(0, 0, 0, i * H + H / 2, w => w.cut([[.27, .3], [.29, .92], [.64, .42], [.64, .06]], .06, C.yellow));
  }));
  const chute = new Group(); chute.position.y = 2; bottle.add(chute);
  chute.add(make(q => {
    for (let i = 0; i < 8; i++) q.put(new LatheGeometry([[1.02, 0], [.98, .22], [.8, .5], [.46, .72], [0, .8]].map(v => new Vector2(...v)), 2, i / 8 * TAU, TAU / 8), i % 2 ? C.white : C.orange, [0, 1.15, 0]);
    for (let i = 0; i < 4; i++) { const a = i * H + .4; q.tube([[0, 0, 0], [Math.sin(a) * .5, .58, Math.cos(a) * .5], [Math.sin(a) * 1, 1.17, Math.cos(a) * 1]], .014, C.ink, { seg: 3 }); }
  }));
  const jet = cone(.36, 2.4, '#4fbfe0', .8); jet.position.y = -1.15; bottle.add(jet);
  const wet = new MeshLambertMaterial({ emissive: '#2c7f9c', emissiveIntensity: .35 }), N = 64; let fly = -1, idle = 4;
  const drops = riders(N, [C.sky, '#d8f3fb', C.water], i => { // each drop leaves the nozzle at its own moment and falls
    const from = i / N * BURN * 1.15, q = fly - PUMP - from, a = i * 2.4, out = .5 + (i * 7 % 10) * .11, y = pad + height(from) - 1.6 * q - 7 * q * q;
    return [rx + Math.cos(a) * out * q * 1.7, Math.max(TOP + .1, y), rz + Math.sin(a) * out * q * 1.7, q > 0 && y > TOP - 1.4 ? 1 - (i % 3) * .2 : .001, i % 3];
  }, new SphereGeometry(.13, 8, 6), wet); drops.castShadow = false; g.add(drops);

  // the summer camp: a few young guests who are learning to say hello
  const kids = [[[5.3, 4.2, C.yellow, false], [5.6, 6.3, C.coral, true]], [[6.1, 5.2, C.teal, true], [6.8, 4.1, C.sky, false]]].map(row => {
    const m = make(q => row.forEach(([x, z, top, long], i) => q.person(x, z, Math.atan2(2.7 - x, 4.7 - z), { top, long, legs: i ? C.night : C.steel, arms: i ? 0 : 1, s: .95 }))); m.position.y = TOP; g.add(m); return m;
  });
  const hello = (c, t, side) => bubble(g, 2.5, .95, c, (p, w, h) => p.text('Xin chào!', w / 2, h / 2 + .01, .5, t), side), says = [hello(C.ink, C.white, -1), hello(C.white, C.red, 1)];
  says[0].position.set(2.6, TOP + 3.3, 4.6); says[1].position.set(5.9, TOP + 2.75, 5);

  const b = ball(.24); g.add(b);
  const spots = [spot(atom, 2.5), spot(cup, 2.05), spot(books, 1.9), place(rx, 3.1, rz, { focus: [rx, 3.1, rz], act: [2.7, TOP, 4.7, -1.98, 'cheer'] })];
  const scene = {
    group: g, spots, stand: [2.7, 4.7], face: Math.PI * .86, talk: null, auto: true, // talk: how loud Khoi and the kids are, [0 to 1, 0 to 1]; auto: the rocket also goes up by itself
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
      // the rocket: right away when it is pressed, and now and then by itself
      if (dt >= 1) fly = live === 3 ? PUMP + 1.15 : -1; // no motion wanted: a still of the climb
      else if (fly < 0 && (live === 3 || (scene.auto && (idle -= dt) < 0))) { fly = 0; idle = 11; } else if (fly >= 0 && (fly += dt) > PUMP + DOWN + WAIT) fly = -1;
      const q2 = fly - PUMP, up = height(q2), open = Math.max(0, Math.min(1, (q2 - TURN) * 3.4)) * (1 - Math.max(0, Math.min(1, (q2 - DOWN - .1) * 3))), sway = Math.sin((q2 - TURN) * 2.6) * open * Math.min(1, up * .5), shake = fly >= 0 && q2 < 0 ? Math.sin(fly * 70) * .025 : 0;
      rocket.position.set(rx + shake + sway * .35, pad + up, rz + shake - sway * .35); bottle.rotation.set(sway * .12, 0, sway * .12); chute.scale.setScalar(Math.max(.001, open)); chute.visible = open > .01;
      jet.visible = q2 > 0 && q2 < BURN; jet.scale.set(1, .5 + .5 * Math.sin(Math.min(1, q2 / BURN) * Math.PI), 1); drops.visible = q2 > 0 && q2 < 2.4; if (drops.visible) drops.userData.tick(t);
      handle.position.set(px, TOP + .84 - (fly >= 0 && q2 < 0 ? .2 + .2 * Math.cos(fly / PUMP * TAU * 2) : .4), pz);
      // hello
      const h = (t * .13) % 1, loud = scene.talk || [0, h < .3 ? Math.min(1, h * 30, (.3 - h) * 30) : 0];
      says.forEach((d, i) => { d.scale.setScalar(Math.max(.001, loud[i])); d.visible = loud[i] > .01; });
      kids.forEach((m, i) => { m.position.y = TOP + Math.abs(Math.sin(t * 6 + i * 1.3)) * .2 * loud[1]; });
    },
  };
  return scene;
}
