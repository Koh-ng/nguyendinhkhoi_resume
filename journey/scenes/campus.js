import { Group, Shape } from '../three.slim.js';
import { C, Kit, decal, make } from '../kit.js';
import { H, TAU, TOP, base, hop, place, prop, sign, spot, star } from './parts.js';

/* 2. Singapore: the bay, the towers with the boat on top, supertrees, the campus with a party on its roof. */
export function campus() {
  const g = new Group(), k = new Kit();
  base(k, '#f4ecd9', '#d3c6a4');
  k.at(0, TOP, 0, 0, () => {
    // bay
    k.slab(.6, 0, -1.35, 12.6, 4.9, .16, 1, C.white).slab(.6, .02, -1.35, 12, 4.3, .17, .8, C.water);
    // towers
    for (const x of [-4.7, -.9, 2.9]) {
      k.cut([[-.75, 0], [-.75, 6.5], [.45, 6.5], [.62, 3.5], [1.65, 0], [1.05, 0], [.3, 2.5], [.05, 2.5], [-.05, 0]], 2.25, '#c4e4f1', [x, 0, -6.1], -H);
      for (let y = .35; y < 6.4; y += .4) { const z = y > 3.5 ? .62 - (y - 3.5) / 3 * .17 : 1.65 - y / 3.5 * 1.03; k.box(x, y, -6.1 + z + .02, 2.29, .1, .16, C.white); }
      for (let y = .35; y < 6.4; y += .4) k.box(x + 1.13, y, -6.35, .05, .2, .72, C.glass2);
      k.box(x, 0, -5.9, 2.5, .3, 3.2, C.white, { r: .05 });
    }
    const boat = (q, w) => { const s = new Shape(); s.moveTo(-6.6 + q, 6.1); s.quadraticCurveTo(-6 + q, 6.1 + w, -4.4, 6.1 + w); s.lineTo(2.6, 6.1 + w); s.quadraticCurveTo(5.4 - q, 6.1 + w * .9, 6.6 - q, 6.1); s.quadraticCurveTo(5.4 - q, 6.1 - w * .9, 2.6, 6.1 - w); s.lineTo(-4.4, 6.1 - w); s.quadraticCurveTo(-6 + q, 6.1 - w, -6.6 + q, 6.1); return s; };
    k.plate(boat(.5, .62), 6.45, .24, C.stone2).plate(boat(0, .95), 6.66, .34, C.white, { bevel: .06 }).plate(boat(.35, .72), 6.98, .05, '#e9d7ae').box(-.4, 7, -5.62, 5.2, .07, .42, C.water, { r: .03 });
    for (let x = -5.3; x < 4.6; x += .82) k.gem(x, 7.22, -6.42, .3, x % 1.64 > .4 ? C.leaf : C.grass2, { turn: x }); k.palm(-2.6, -6.2, 1.1, { y: 7, len: .62, n: 7 }).palm(1.4, -6.2, 1.2, { y: 7, len: .62, n: 7 });
    // supertrees
    [[-7, -3.6, 4.7, 1.5], [-6.5, -.6, 3.7, 1.25], [-7.2, 1.7, 3, 1]].forEach(([x, z, h, R], i) => {
      k.lathe([[.42, 0], [.27, h * .3], [.24, h * .66], [.42, h * .82], [R * .72, h * .94], [R, h], [R * .92, h + .04], [.3, h * .84], [.02, h * .8]], C.plum, [x, 0, z], { ao: .3 });
      for (let a = 0; a < 14; a++) { const q = a / 14 * 6.283; k.tube([[x + Math.cos(q) * .26, h * .6, z + Math.sin(q) * .26], [x + Math.cos(q) * R * .62, h * .9, z + Math.sin(q) * R * .62], [x + Math.cos(q) * (R + .2), h + .1, z + Math.sin(q) * (R + .2)]], .035, C.pink, { seg: 6 }); }
      k.ring(x, h + .04, z, R + .06, .05, C.pink, { seg: 28 }).ring(x, h * .9, z, R * .62, .035, C.pink, { seg: 24 });
      for (let q = 0; q < 7; q++) k.gem(x + Math.cos(q * 2.4) * .3, .3 + q * h * .08, z + Math.sin(q * 2.4) * .3, .24, q % 2 ? C.leaf : C.lime, { turn: q });
      k.cyl(x, 0, z, .8, .14, C.grass2, { seg: 20 });
    });
    // campus building
    k.at(-5, 0, 5.6, 0, () => {
      k.box(0, 0, 0, 5.2, .9, 3.9, C.stone2).box(0, .9, 0, 5.6, 2.5, 4.3, C.white, { r: .08, ao: .05 }).box(0, 3.4, 0, 5.2, .1, 3.9, C.grass)
        .windows('z', 0, 1.15, 2.16, 5.3, 1.5, 9, 2, .44, .5, C.glass2).windows('x', 2.81, 1.15, 0, 4, 1.5, 7, 2, .42, .5, C.glass2)
        .box(0, .82, 0, 5.8, .14, 4.5, C.red, { r: .04 });
      for (const x of [-2.4, -1.2, 0, 1.2, 2.4]) k.box(x, 0, 2.02, .16, .9, .16, C.white); for (const z of [-1.8, -.6, .6, 1.8]) k.box(2.66, 0, z, .16, .9, .16, C.white);
      // the roof on International Student Night: a dance floor under strings of lanterns
      k.gem(2.2, 3.6, 1.5, .34, C.leaf).gem(1.7, 3.56, 1.62, .24, C.lime, { turn: 1 }).cyl(-.1, 3.5, 0, 1.82, .07, C.orange, { seg: 40 }).cyl(-.1, 3.5, 0, 1.6, .09, '#ffb36b', { seg: 40 });
      const poles = [[-2.45, 1.8], [-2.45, -1.8], [2.45, -1.8]], glow = [C.red, C.yellow, C.teal, C.coral];
      poles.forEach(([x, z]) => k.cyl(x, 3.5, z, .055, 2.75, C.night, { seg: 10, ao: 0 }).ball(x, 6.28, z, .1, C.gold, { seg: 10 }));
      k.box(0, 5.3, -1.8, 4.85, .82, .07, C.plum, { r: .03 });
      [[0, 1, 4], [1, 2, 5]].forEach(([a, b, n]) => {
        const at = u => [poles[a][0] + (poles[b][0] - poles[a][0]) * u, 6.2 - Math.sin(u * Math.PI) * (a ? .02 : .5), poles[a][1] + (poles[b][1] - poles[a][1]) * u];
        k.tube([0, .25, .5, .75, 1].map(at), .02, C.ink, { seg: 16 });
        if (!a) for (let i = 1; i < n; i++) { const [x, y, z] = at(i / n); k.ball(x, y - .3, z, .2, glow[i % 4], { sy: 1.15, seg: 14 }).cyl(x, y - .1, z, .08, .06, C.gold, { seg: 10 }).cyl(x, y - .58, z, .07, .06, C.gold, { seg: 10 }); }
        else for (let i = 0; i < 9; i++) { const [x, y, z] = at((i + .5) / 9); k.cut([[-.19, 0], [.19, 0], [0, -.34]], .02, glow[i % 4], [x, y + .28, z]); }
      });
    });
    // jetty and a second, moored sampan
    k.box(4.9, .1, .35, 1.1, .16, 1.9, C.wood, { r: .03 }); for (const [x, z] of [[4.45, -.4], [5.35, -.4]]) k.cyl(x, 0, z, .07, .7, C.bark, { seg: 8 });
    k.at(5.9, .22, -.5, .1, () => k.cut([[-.7, .3], [-.5, 0], [.5, 0], [.75, .38]], .46, C.wood, [0, 0, 0], H).box(0, .24, .1, .42, .05, .9, C.bark));
    k.palm(7.5, -4, 3.6, { len: 1.5 }).palm(7.6, .6, 3.1, { len: 1.35, turn: 1 }).palm(-1.2, 7.4, 3, { len: 1.3, turn: 2 });
    for (const [x, z] of [[7.6, 4.6], [7.6, 6.7], [1.4, 7.6], [4.2, 7.6]]) k.box(x, 0, z, x > 7 ? .7 : 1.7, .3, x > 7 ? 1.7 : .7, C.brick, { r: .06 }).gem(x, .5, z, .4, C.grass2, { turn: x }).gem(x + (x > 7 ? 0 : .45), .46, z + (x > 7 ? .45 : 0), .3, C.pink, { turn: z });
    k.person(-1.4, 3.4, .5, { top: C.coral, long: true, legs: C.ink }).person(-.9, 3, -.4, { top: C.teal, legs: C.stone2 }).person(.4, 6.6, 1.2, { top: C.yellow, legs: C.deep });
  });
  g.add(k.mesh());
  sign(g, 5.2, .56, -5, TOP + 3.07, 7.78, 0, p => p.text('SIM Global Education', 2.6, .3, .44, C.deep), { px: 150 });
  sign(g, 4, .56, -2.17, TOP + 3.07, 5.6, H, p => p.text('University of London', 2, .3, .38, C.red), { px: 150 });
  const waves = decal(11.6, 4, p => { for (let i = 0; i < 16; i++) { const x = .6 + (i * 2.63) % 10.2, y = .4 + (i * 1.27) % 3.3; p.arc(x, y, .16, Math.PI, 0, 'rgba(255,255,255,.75)', .05).arc(x + .32, y, .16, Math.PI, 0, 'rgba(255,255,255,.75)', .05); } }, { px: 90 });
  waves.rotation.x = -H; waves.position.set(.6, TOP + .205, -1.35); g.add(waves);

  const cap = prop(g, k, 1.9, 4.2, { color: C.deep, trim: C.gold, r: 1.15, h: .55 }, () => make(q => {
    q.cyl(0, 0, 0, .62, .52, C.ink, { r2: .56, seg: 28 }).box(0, .5, 0, 2.05, .12, 2.05, C.ink, { r: .03, ry: .3 }).cyl(0, .6, 0, .1, .1, C.gold, { seg: 12 })
      .tube([[0, .68, 0], [.55, .7, .5], [.92, .6, .82], [.96, .05, .86]], .035, C.gold, { seg: 20 }).cone(.96, -.36, .86, .15, .42, C.gold, { seg: 12 }).ball(.96, .05, .86, .09, C.gold, { seg: 10 });
  }));
  const medal = prop(g, k, 6.1, 2.7, { color: C.white, trim: C.steel, r: .72, h: .6 }, () => make(q => q
    .cut([[-.36, 1.62], [-.08, .9], [.2, .9], [.02, 1.62]], .06, C.blue, [0, 0, -.03]).cut([[.36, 1.62], [.08, .9], [-.2, .9], [-.02, 1.62]], .06, C.deep, [0, 0, .03])
    .cyl(0, .48, 0, .52, .12, C.silver, { seg: 32, rx: H }).ring(0, .54, 0, .52, .06, '#f7f9fd', { rx: 0 }).cut(star(5, .32, .14), .2, C.white, [0, .54, 0])));
  const bows = prop(g, k, -.9, 5.5, { color: C.white, trim: C.red, r: .95, h: .4 }, () => make(q => [[-.42, C.red, .05], [.42, C.blue, -.1]].forEach(([x, c, z]) => q
    .cut([[-.2, .6], [-.3, 0], [-.16, .12], [-.04, .02], [0, .6]], .06, c, [x, 0, z]).cut([[.2, .6], [.3, 0], [.16, .12], [.04, .02], [0, .6]], .06, c, [x, 0, z])
    .cut(star(12, .46, .37), .12, c, [x, .95, z]).cyl(x, .89, z + .02, .27, .14, C.gold, { seg: 24, rx: H }).cut(star(5, .17, .08), .2, C.white, [x, .95, z]))));
  g.add(k.mesh());

  // five dancers in conical hats go round in a circle
  sign(g, 4.7, .74, -5, TOP + 5.71, 3.85, 0, p => p.text('International Student Night', 2.35, .39, .38, C.white, { weight: 800, max: 4.4 }), { px: 170 });
  const dancers = [C.coral, C.yellow, C.teal, C.pink, C.sky].map((c, i) => { const m = make(q => q.person(0, 0, 0, { top: c, legs: i % 2 ? c : C.white, long: true, skirt: i % 2 > 0, arms: 2 }).cone(0, 1.17, 0, .38, .28, '#f0d9a2', { seg: 22 })); g.add(m); return m; });

  const junk = new Group(); g.add(junk);
  junk.add(make(q => q.cut([[-.95, .5], [-.7, 0], [.7, 0], [1.05, .62]], .62, C.red).box(0, .42, 0, 1.6, .06, .6, C.wood).box(-.2, .46, 0, .7, .36, .46, C.white, { r: .04 }).box(-.2, .82, 0, .86, .08, .56, C.leaf, { r: .03 })));
  const roof = [-5.1, TOP + 3.58, 5.6], spots = [spot(cap, 1.6), spot(medal, 2.1), spot(bows, 2), place(roof[0], 5.75, roof[2], { act: [...roof, Math.PI / 4, 'cheer'], low: TOP + 5.75, lift: 1.5, focus: [roof[0], 4.3, roof[2]] })];
  let turn = 0;
  return {
    group: g, spots, stand: [5, 5.4], face: .7,
    tick(t, dt, live) {
      spots.forEach((s, i) => hop(s, t, dt, live === i));
      const a = t * .16; junk.position.set(.2 + Math.cos(a) * 3.9, TOP + .16 + Math.sin(t * 2) * .02, -1.5 + Math.sin(a) * .95); junk.rotation.y = -a - H + Math.PI; junk.rotation.z = Math.sin(t * 1.7) * .04;
      waves.position.x = .6 + Math.sin(t * .7) * .12;
      const fun = spots[3].pop; turn += dt * (.5 + fun * .7);
      dancers.forEach((m, i) => { const q = turn + i / 5 * TAU; m.position.set(roof[0] + Math.cos(q) * 1.28, roof[1] + Math.abs(Math.sin(t * 4.6 + i * 1.25)) * (.07 + fun * .2), roof[2] + Math.sin(q) * 1.28); m.rotation.y = H - q + Math.sin(t * 2.3) * .5; m.rotation.z = Math.sin(t * 4.6 + i) * .08; });
    },
  };
}
