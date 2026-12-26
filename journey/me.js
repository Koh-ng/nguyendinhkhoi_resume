// The traveller, in the clothes of each stop, and what carries them: a plane, a balloon, a tiger.
import { ConeGeometry, DoubleSide, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, SphereGeometry, Vector2 } from './three.slim.js';
import { C, Kit, make } from './kit.js';

const TAU = Math.PI * 2;

const OUTFITS = [
  { top: C.white, legs: '#7d8fae', shoes: C.white, bag: C.orange },              // school uniform and backpack
  { top: C.night, legs: C.night, shoes: C.ink, gown: true },                     // gown and mortarboard
  { top: '#bfe0f5', legs: C.night, shoes: C.bark, lanyard: C.red },              // first office shirt
  { top: C.deep, legs: C.ink, shoes: C.bark, blazer: true },                     // blazer
  { top: C.orange, legs: C.ink, shoes: C.white, stripes: true, lanyard: C.ink }, // tiger stripes
];

function limb(x, y, z, build) { const g = new Group(); g.position.set(x, y, z); g.add(make(build)); return g; }

export function person3d({ top, legs, shoes, bag, gown, lanyard, blazer, stripes }) {
  const g = new Group(), body = new Group(); g.add(body);
  const leg = s => limb(s * .13, .56, 0, k => k.box(0, -.5, 0, .2, .52, .23, legs, { r: .06 }).box(0, -.56, .05, .21, .13, .34, shoes, { r: .05 }));
  const arm = s => limb(s * .34, 1.16, 0, k => {
    k.box(s * .02, -.44, 0, .16, .5, .19, top, { r: .07 }).ball(s * .02, -.48, 0, .095, C.skin);
    if (gown) k.box(s * .03, -.42, 0, .26, .4, .27, top, { r: .08 });
    if (stripes) for (const y of [-.14, -.28]) k.box(s * .02, y, 0, .175, .05, .205, C.ink, { r: .02 });
  });
  const L = leg(-1), R = leg(1), A = arm(-1), B = arm(1);
  const torso = make(k => {
    k.box(0, .5, 0, .54, .74, .36, top, { r: .13 });
    if (gown) k.cyl(0, .2, 0, .46, 1, top, { r2: .27, seg: 20 }).box(0, .56, .2, .1, .62, .1, C.gold, { r: .03 });
    if (bag) k.box(0, .62, -.27, .44, .54, .24, bag, { r: .09 }).box(0, .64, -.41, .3, .26, .1, C.yellow, { r: .04 })
      .box(-.17, .66, .15, .07, .52, .09, bag, { r: .02 }).box(.17, .66, .15, .07, .52, .09, bag, { r: .02 });
    if (lanyard) k.box(-.07, .92, .17, .04, .3, .04, lanyard, { rz: .28 }).box(.07, .92, .17, .04, .3, .04, lanyard, { rz: -.28 }).box(0, .72, .18, .15, .2, .05, C.white, { r: .02 });
    if (blazer) k.box(0, .8, .15, .16, .42, .08, C.white, { r: .02 }).box(0, .78, .19, .05, .38, .04, C.red, { r: .01 });
    if (stripes) for (const y of [.66, .84, 1.02]) k.box(-.17, y, .02, .22, .06, .36, C.ink, { r: .02 }).box(.17, y, .02, .22, .06, .36, C.ink, { r: .02 });
  });
  const head = limb(0, 1.24, 0, k => {
    k.ball(0, .36, 0, .37, C.skin, { sy: .98, seg: 24 });
    k.ball(0, .45, -.05, .395, C.hair, { sy: .92, seg: 24 }).ball(0, .3, .1, .35, C.skin, { sy: .92, seg: 24 });
    k.box(-.1, .6, .26, .26, .13, .16, C.hair, { r: .05, rz: .22 }).box(.13, .6, .25, .24, .13, .16, C.hair, { r: .05, rz: -.2 });
    for (const s of [-1, 1]) k.ball(s * .14, .32, .42, .042, C.ink, { seg: 10 }).ball(s * .22, .22, .39, .05, '#f4a58a', { seg: 10, sy: .6 }).ball(s * .37, .32, 0, .07, C.skin, { seg: 10 });
    k.ring(0, .25, .428, .075, .015, '#a8493a', { rx: 0, rz: Math.PI + .35, arc: Math.PI - .7, seg: 10 }); // a small smile
    if (gown) k.cyl(0, .62, 0, .34, .16, C.ink, { seg: 20 }).box(0, .77, 0, .98, .06, .98, C.ink, { r: .02, ry: Math.PI / 4 })
      .tube([[0, .84, 0], [.3, .85, .2], [.5, .78, .3], [.52, .5, .32]], .02, C.gold, { seg: 14 }).ball(.52, .46, .32, .05, C.gold, { seg: 8 });
  });
  body.add(L, R, A, B, torso, head);
  // pose: 'stand' | 'walk' | 'ride' | 'wave' | 'cheer'
  g.userData.pose = (pose, t, k = 1) => {
    const s = Math.sin(t * 9) * .75 * k; body.position.y = 0; body.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0);
    L.rotation.x = R.rotation.x = A.rotation.x = B.rotation.x = 0; A.rotation.z = -.12; B.rotation.z = .12;
    if (pose === 'walk') { L.rotation.x = s; R.rotation.x = -s; A.rotation.x = -s; B.rotation.x = s; body.position.y = Math.abs(Math.cos(t * 9)) * .07 * k; }
    else if (pose === 'ride') { L.rotation.x = R.rotation.x = -1.25; A.rotation.x = B.rotation.x = -1; body.rotation.x = .06; }
    else if (pose === 'wave') { B.rotation.z = 2.3 + Math.sin(t * 9) * .35; }
    else if (pose === 'cheer') { A.rotation.z = -2.5 - Math.sin(t * 8) * .2; B.rotation.z = 2.5 + Math.sin(t * 8) * .2; body.position.y = Math.abs(Math.sin(t * 6)) * .22; }
    else { body.position.y = Math.sin(t * 2.2) * .015; B.rotation.z = .12 + (Math.sin(t * .8) > .75 ? 2.1 + Math.sin(t * 11) * .3 : 0); head.rotation.y = Math.sin(t * .6) * .18; }
  };
  return g;
}

export function traveller() {
  const g = new Group(), all = OUTFITS.map(person3d); g.add(...all);
  let now = -1;
  g.userData = {
    wear(i) { if (i === now) return; now = i; all.forEach((p, j) => { p.visible = i === j; }); },
    pose: (...a) => all[Math.max(0, now)].userData.pose(...a),
  };
  g.userData.wear(0);
  return g;
}

export function plane() {
  const g = new Group();
  g.add(make(k => {
    k.put(new ConeGeometry(.5, 1.1, 20), C.white, [0, 0, 2.35], [Math.PI / 2, 0, 0], [1, 1, 1]);
    k.cyl(0, -1.7, 0, .5, 3.6, C.white, { seg: 22, rx: Math.PI / 2, ao: 0 });
    k.ball(0, 0, 1.8, .5, C.white, { sz: 1.7, seg: 22 }).put(new ConeGeometry(.5, 1.6, 20), C.white, [0, .08, -2.5], [-Math.PI / 2, 0, 0]);
    k.box(0, .1, 2.2, .62, .2, .5, C.night, { r: .08 });
    for (const s of [-1, 1]) {
      k.at(s * .3, -.12, .1, 0, q => q.cut([[0, .75], [s * 2.7, -.75], [s * 2.7, -1.15], [0, -.55]], .1, C.white, [0, 0, 0]), 1);
      for (let i = 0; i < 6; i++) k.ball(s * .47, .12, 1.2 - i * .42, .075, C.glass2, { seg: 8 });
      k.cyl(s * 1.15, -.52, .35, .19, .66, C.red, { rx: Math.PI / 2, seg: 14 });
    }
    k.box(0, .3, -2.72, .1, 1.05, .7, C.red, { r: .04, rx: -.38 }).box(0, .22, -2.9, 1.9, .08, .5, C.red, { r: .03 });
  }));
  return g;
}

export function scooter(paint = C.teal) {
  const g = new Group(), wheel = z => { const w = new Group(); w.position.set(0, .3, z); w.add(make(k => k.ring(0, 0, 0, .22, .09, C.ink, { rx: 0, ry: Math.PI / 2, seg: 20 }).cyl(0, -.06, 0, .12, .12, C.silver, { rz: Math.PI / 2, seg: 12 }))); g.add(w); return w; };
  const w = [wheel(.78), wheel(-.68)];
  g.add(make(k => {
    k.box(0, .3, 0, .42, .12, 1.1, paint, { r: .05 }).box(0, .38, -.55, .52, .42, .86, paint, { r: .18 }).box(0, .8, -.5, .4, .12, .78, C.bark, { r: .05 })
      .box(0, .34, .62, .46, .82, .14, paint, { r: .06, rx: -.22 }).box(0, .5, .86, .24, .16, .5, paint, { r: .07 })
      .cyl(0, 1.05, .52, .035, .35, C.silver, { seg: 8, rx: -.22 }).box(0, 1.34, .5, .74, .07, .07, C.ink, { r: .03 }).ball(0, 1.16, .66, .13, C.yellow, { seg: 14 })
      .box(0, .84, -1, .46, .36, .36, C.coral, { r: .07 });
  }));
  g.userData.roll = d => w.forEach(x => { x.rotation.x += d / .3; });
  return g;
}

// The ride up: a striped hot-air balloon. The traveller stands in the basket at y = 0.
export function balloon() {
  const g = new Group(), skin = [C.coral, C.white, C.yellow, C.white];
  g.add(make(k => {
    k.box(0, -.12, 0, 1.3, .14, 1.3, C.bark, { r: .05 });
    for (const [x, z, w, d] of [[0, .6, 1.3, .1], [0, -.6, 1.3, .1], [.6, 0, .1, 1.3], [-.6, 0, .1, 1.3]]) k.box(x, 0, z, w, .62, d, C.wood, { r: .04 }).box(x, .58, z, w + .06, .12, d + .06, C.bark, { r: .04 });
    for (const x of [-.58, .58]) for (const z of [-.58, .58]) k.tube([[x, .6, z], [x * 1.05, 2, z * 1.05], [x * 1.15, 3.3, z * 1.15]], .025, C.night, { seg: 4 });
    const shape = [[.7, 3.2], [1.2, 3.75], [1.85, 4.6], [2.15, 5.6], [2, 6.6], [1.35, 7.4], [.5, 7.75], [0, 7.8]];
    for (let i = 0; i < 12; i++) k.put(new LatheGeometry(shape.map(p => new Vector2(...p)), 3, i / 12 * TAU, TAU / 12), skin[i % 4]);
    k.cyl(0, 3.1, 0, .72, .14, C.red, { seg: 24 }).cone(0, 2.55, 0, .16, .5, C.yellow, { seg: 10 });
  }));
  return g;
}

// The ride to the last stop. Faces +z; the back is at y = SADDLE.
export const SADDLE = 1.5;
export function tiger3d() {
  const g = new Group(), body = new Group(); g.add(body);
  const T = '#ff9a2e', T2 = '#f07f16', W = '#fff6e6';
  const part = (x, y, z, fn) => { const p = new Group(); p.position.set(x, y, z); p.add(make(fn)); body.add(p); return p; };
  part(0, 0, 0, k => {
    k.box(0, .62, 0, 1.06, .94, 2.1, T, { r: .3 }).box(0, .56, .05, .78, .2, 1.7, W, { r: .09 });
    for (const [z, h] of [[-.72, .5], [-.3, .62], [.12, .5], [.54, .62]]) k.box(0, 1.58 - h, z, 1.09, h, .15, C.ink, { r: .05 });
    k.box(0, 1.5, -.08, .8, .1, .7, C.red, { r: .04 });
  });
  const leg = (x, z) => part(x, .72, z, k => k.box(0, -.72, 0, .34, .84, .4, T, { r: .12 }).box(0, -.72, .06, .38, .2, .5, W, { r: .09 }).box(0, -.3, 0, .36, .1, .42, C.ink, { r: .03 }));
  const legs = [leg(-.32, .72), leg(.32, .72), leg(-.32, -.72), leg(.32, -.72)];
  const tail = part(0, 1.3, -1, k => {
    k.tube([[0, 0, 0], [0, .05, -.45], [0, .4, -.8], [0, .95, -.82], [0, 1.25, -.6]], .11, T, { seg: 24 }).ball(0, 1.27, -.56, .15, C.ink, { seg: 12 });
    k.ring(0, .3, -.72, .1, .05, C.ink, { rx: 1.1, seg: 14 }).ring(0, .8, -.85, .1, .05, C.ink, { rx: 1.6, seg: 14 });
  });
  const head = part(0, 1.5, 1.12, k => {
    k.box(0, -.42, 0, 1.24, 1.08, .98, T, { r: .36 });
    for (const s of [-1, 1]) {
      k.ball(s * .45, .68, -.08, .22, T, { seg: 14 }).ball(s * .45, .68, .06, .13, C.pink, { seg: 12 })
        .ball(s * .27, .16, .47, .11, C.white, { seg: 12 }).ball(s * .26, .16, .54, .065, C.ink, { seg: 10 })
        .ball(s * .17, -.16, .5, .2, W, { seg: 14, sy: .8 }).box(s * .6, .04, .05, .1, .09, .4, C.ink, { r: .03 }).box(s * .58, -.16, .05, .1, .09, .32, C.ink, { r: .03 });
    }
    k.ball(0, -.04, .67, .085, C.ink, { seg: 10, sy: .7 }).box(0, .5, .3, .1, .1, .36, C.ink, { r: .03 }).box(-.2, .48, .27, .09, .1, .3, C.ink, { r: .03, ry: .3 }).box(.2, .48, .27, .09, .1, .3, C.ink, { r: .03, ry: -.3 });
    k.box(0, -.36, .42, .3, .1, .1, T2, { r: .04 });
  });
  // pose: 'stand' | 'leap'; u runs 0 to 1 through a leap
  g.userData.pose = (pose, t, u = 0) => {
    tail.rotation.y = Math.sin(t * 2.4) * .5; tail.rotation.x = Math.sin(t * 1.7) * .1;
    if (pose === 'leap') {
      const s = Math.sin(u * Math.PI); g.userData.pitch = body.rotation.x = -Math.cos(u * Math.PI) * .42; body.position.y = 0; head.rotation.set(.1, 0, 0);
      legs[0].rotation.x = -1.15 * s - .1; legs[1].rotation.x = -1 * s - .1; legs[2].rotation.x = 1.05 * s; legs[3].rotation.x = .9 * s;
    } else { g.userData.pitch = body.rotation.x = 0; body.position.y = Math.sin(t * 2) * .012; legs.forEach(l => { l.rotation.x = 0; }); head.rotation.set(Math.sin(t * .9) * .06, Math.sin(t * .55) * .28, Math.sin(t * .8) * .07); }
  };
  g.userData.pose('stand', 0);
  return g;
}
export function ball(r = .22) {
  const g = new Group();
  g.add(make(k => { k.ball(0, 0, 0, r, C.orange, { seg: 22 }); for (const o of [{ rx: 0 }, { rx: Math.PI / 2 }, { rx: 0, ry: Math.PI / 2 }]) k.ring(0, 0, 0, r * 1.005, r * .045, C.ink, { seg: 28, ...o }); }));
  return g;
}
export const cone = (r, h, color, opacity) => new Mesh(new ConeGeometry(r, h, 24, 1, true), new MeshBasicMaterial({ color, transparent: true, opacity, side: DoubleSide, depthWrite: false }));
export const orb = (r, color) => new Mesh(new SphereGeometry(r, 20, 14), new MeshLambertMaterial({ color }));
export { Kit };
