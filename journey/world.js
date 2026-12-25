// The world: five islands, the route painted on the floor, the traveller, and the camera that follows.
// Position on the route is one number, p: 0 is the whole route, 1 to 5 are the stops, 6 is the whole route again,
// seen from further away while the CV slides over it.
import { Color, Group, Vector3 } from './three.slim.js';
import { C, decal, make } from './kit.js';
import { SADDLE, balloon, plane, tiger3d, traveller } from './me.js';
import { makeStage } from './stage.js';
import * as scenes from './scenes.js';
import { PLAIN, STOPS } from './story.js';

const { TOP } = scenes, N = STOPS.length, AZ = Math.PI / 4, EL = .6155, TAU = Math.PI * 2;
const RIGHT = new Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2), AWAY = new Vector3(-Math.SQRT1_2, 0, -Math.SQRT1_2), UP = new Vector3(0, 1, 0);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOutBack = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

// Wide screens run the route left to right. Tall screens run it up the page.
const PLACES = {
  wide: [0, 1, 2, 3, 4].map(i => RIGHT.clone().multiplyScalar(i * 19.5).addScaledVector(AWAY, [-14, 1, -12, 10, 29][i])),
  tall: [0, 1, 2, 3, 4].map(i => AWAY.clone().multiplyScalar(i * 20.5).addScaledVector(RIGHT, i % 2 ? 12.4 : -12.4)),
};

export function makeWorld(canvas) {
  const stage = makeStage(canvas), { scene } = stage;
  const islands = STOPS.map(() => new Group()), born = STOPS.map(() => 0), built = [];
  islands.forEach(g => scene.add(g));

  const me = traveller(), rides = [plane(), plane(), balloon(), tiger3d()]; // rides[i] goes from stop i + 1 to i + 2
  scene.add(me, ...rides); rides.forEach(r => { r.visible = false; });
  let places = PLACES.wide, tall = false, route = new Group(), view = null, yaw = 0, heading = 0;
  let near = .42; // how much a press on a thing brings it closer
  const spotEye = new Vector3(), eye = { at: new Vector3(), units: 60, sx: .5, sy: .5 }, tmp = new Vector3(), tmp2 = new Vector3(), tmp3 = new Vector3();

  // ---------- floor: dashes between islands ----------
  function paintRoute() {
    scene.remove(route); route = new Group(); scene.add(route);
    route.add(make(k => {
      for (let i = 0; i < N - 1; i++) {
        const a = places[i], b = places[i + 1], d = tmp.subVectors(b, a), len = d.length(), n = Math.max(2, Math.floor((len - 20.5) / 1.5));
        for (let j = 0; j < n; j++) { const u = (len / 2 + (j - (n - 1) / 2) * 1.5) / len; k.box(a.x + d.x * u, .02, a.z + d.z * u, .85, .05, .26, C.red, { ry: Math.atan2(-d.z, d.x) }); }
      }
    }, { cast: false }));
  }

  // ---------- where the camera wants to be ----------
  const extent = { side: 11.4, up: 10.2, down: 6.6 }, tops = [10.4, 10.6, 12.2, 12.8, 10.6]; // an island on screen, in world units; tops: how high each one reaches
  // Fit every island into box: [left, top, right, bottom] as parts of the screen. words holds the [right, bottom] of each piece of
  // text at the top left: the route then sits in the lower right corner of the box, and shrinks until no island is behind a word.
  function frameAll([left, top, right, bottom], words) {
    const spots = places.map(p => [p.dot(RIGHT), p.dot(AWAY) * Math.sin(EL)]), xs = spots.map(q => q[0]), ys = spots.map(q => q[1]);
    const x0 = Math.min(...xs) - extent.side, x1 = Math.max(...xs) + extent.side, y0 = Math.min(...ys) - extent.down, y1 = Math.max(...ys) + extent.up, x = (x0 + x1) / 2, y = (y0 + y1) / 2;
    const aspect = stage.w / stage.h, at = new Vector3().addScaledVector(RIGHT, x).addScaledVector(AWAY, y / Math.sin(EL));
    for (;; top += .015) {
      const units = Math.max((y1 - y0) / (bottom - top), (x1 - x0) / (right - left) / aspect), sx = words ? right - (x1 - x) / units / aspect : (left + right) / 2, sy = words ? bottom - (y - y0) / units : (top + bottom) / 2;
      const hidden = words?.some(([r, b]) => spots.some(([a, c], i) => sx + (a - extent.side - x) / units / aspect < r && sy - (c + tops[i] - y) / units < b));
      if (!hidden || top > bottom - .3) return { at, units, sx, sy };
    }
  }
  function frameOne(i, box) {
    const aspect = stage.w / stage.h, units = Math.max((tops[i] + extent.down) * 1.04 / (box[3] - box[1]), extent.side * 2.02 / (box[2] - box[0]) / aspect);
    return { at: places[i].clone().add(tmp.set(0, (tops[i] - extent.down) / 2 / Math.cos(EL), 0)), units, sx: (box[0] + box[2]) / 2, sy: (box[1] + box[3]) / 2 };
  }

  function layout(w, h, boxes) {
    stage.size(w, h);
    const t = w / h < 1; if (t !== tall || !route.children.length) { tall = t; places = PLACES[t ? 'tall' : 'wide']; islands.forEach((g, i) => g.position.copy(places[i])); paintRoute(); }
    view = [frameAll(boxes.all, boxes.words), ...STOPS.map((_, i) => frameOne(i, boxes.one[0].length ? boxes.one[i] : boxes.one)), frameAll(boxes.end || boxes.all)]; // boxes.one: one box for every stop, or a box each
  }

  function build(i) {
    const s = scenes[STOPS[i].scene](); built[i] = s; islands[i].add(s.group); islands[i].scale.setScalar(.001);
    const year = decal(12, 3.6, p => p.text(STOPS[i].painted, 6, 1.95, 3.7, C.ink, { weight: 900 }), { lit: false, opacity: .13, px: 110 }); // painted on the floor beside the island
    year.rotation.set(-Math.PI / 2, 0, Math.PI / 2); year.position.set(10.7, .03, -.4); islands[i].add(year);
  }

  // ---------- where Khoi stands ----------
  // A thing on the island can have a place for him: act = [x, y, z, which way he looks, pose]. When it is pressed he hops over, and back again afterwards.
  let joined = 0, joint = null;
  function join(i, act, dt) {
    if (act && (!joined || joint.act === act)) { joint = { i, act }; joined = Math.min(1, joined + dt * 1.6); } else joined = Math.max(0, joined - dt * 1.9);
  }
  function stand(i, out) {
    out.set(built[i].stand[0], TOP, built[i].stand[1]);
    if (joined > 0 && joint.i === i) { const k = smooth(0, 1, joined), far = out.distanceTo(tmp3.set(...joint.act)); out.lerp(tmp3, k).y += Math.sin(k * Math.PI) * Math.min(2, far * .35); }
    return out.add(places[i]);
  }

  // ---------- a trip from stop i to i + 1, f from 0 to 1 ----------
  function trip(i, f, t, dt, back) {
    const a = stand(i, new Vector3()), b = stand(i + 1, new Vector3()), ride = rides[i], u = smooth(.12, .88, f), cat = i === 3, air = i === 2;
    const peak = cat ? 6 : air ? 8 : 9.5, at = tmp.lerpVectors(a, b, u);
    const lift = q => cat ? Math.abs(Math.sin(q * TAU)) * peak : 4 * q * (1 - q) * peak;
    at.y = TOP + lift(u);
    const next = tmp2.lerpVectors(a, b, Math.min(1, u + .01)); next.y = TOP + lift(Math.min(1, u + .01)); const prev = new Vector3().lerpVectors(a, b, Math.max(0, u - .01)); prev.y = TOP + lift(Math.max(0, u - .01));
    const go = next.sub(prev), flat = Math.hypot(go.x, go.z) || 1;
    const aim = Math.atan2(b.x - a.x, b.z - a.z) + (back ? Math.PI : 0);
    const size = Math.min(smooth(.02, .11, f), 1 - smooth(.9, .98, f));
    ride.visible = size > .01; ride.position.copy(at); ride.scale.setScalar(Math.max(.001, size) * (i < 2 ? 1.25 : 1.1)); ride.rotation.set(0, 0, 0);
    if (i < 2) { ride.position.y += 1; ride.rotation.order = 'YXZ'; ride.rotation.y = aim; ride.rotation.x = clamp(-Math.atan2(go.y, flat) * (back ? -1 : 1), -.5, .5) * .8; ride.rotation.z = Math.sin(u * Math.PI) * -.16; }
    else if (air) { ride.position.y += .14; ride.rotation.z = Math.sin(t * 1.4) * .03; }
    else { ride.rotation.y = aim; const hopU = (u * 2) % 1; ride.userData.pose(u > .01 && u < .99 ? 'leap' : 'stand', t, hopU); }

    // The traveller: out of sight in the plane, in the basket, or on the tiger's back.
    const swap = 1 - .92 * Math.exp(-(((f - .5) / .025) ** 2)), inside = i < 2 ? Math.max(1 - smooth(.04, .1, f), smooth(.92, .98, f)) : 1;
    me.userData.wear(f < .5 ? i : i + 1); me.visible = inside > .01; me.scale.setScalar(1.15 * swap * inside + .0001);
    if (i < 2) { me.position.copy(f < .5 ? a : b); me.userData.pose('stand', .3); }
    else if (air) { me.position.copy(ride.position).y += (.1) * size; if (f < .12) me.position.copy(a); if (f > .88) me.position.copy(b); me.userData.pose(f > .12 && f < .88 ? 'wave' : 'stand', t); }
    else {
      const on = Math.min(smooth(.06, .13, f), 1 - smooth(.88, .95, f)), tilt = ride.userData.pitch || 0;
      me.position.copy(ride.position); me.position.y += on * (SADDLE * 1.1 - .62); me.rotation.set(0, 0, 0); me.userData.pose(on > .5 ? 'ride' : 'stand', t); me.rotation.x = tilt * on * .8;
    }
    heading = turnTo(heading, i < 2 ? built[f < .5 ? i : i + 1].face : air ? AZ : aim, dt * 10); me.rotation.y = heading; if (cat) me.rotation.order = 'YXZ';
    return at;
  }
  const turnTo = (now, want, k) => { const d = ((want - now + Math.PI) % TAU + TAU) % TAU - Math.PI; return now + d * clamp(k); };

  // ---------- one frame ----------
  const floor = [PLAIN, ...STOPS.map(s => s.floor), PLAIN].map(c => new Color(c)), mixColor = new Color();
  function frame({ p, back, t, dt, live, zoom, spin, cheer }) {
    if (!view || !built[0]) return;
    const i = clamp(Math.floor(p), 0, 5), f = clamp(p - i), a = view[i], b = view[i + 1], e = smooth(0, 1, f), here = clamp(Math.round(p), 1, N) - 1;
    rides.forEach(r => { r.visible = false; }); join(here, live >= 0 && built[here]?.spots[live]?.act, dt);
    let at = null;
    if (i >= 1 && i < N && f > .001 && built[i]) at = trip(i - 1, f, t, dt, back);
    else { const s = built[here] || built[0]; stand(built[here] ? here : 0, me.position); me.visible = true; me.userData.wear(built[here] ? here : 0); me.scale.setScalar(1.15); const act = joined > .85 && joint.i === here ? joint.act : [0, 0, 0, s.face, 'stand']; heading = turnTo(heading, act[3], dt * 7); me.rotation.set(0, heading, 0); me.userData.pose(cheer ? 'cheer' : act[4], t); }

    // camera: ease between two views, pull back in the middle of a trip, lean towards the ride
    eye.at.lerpVectors(a.at, b.at, e); eye.units = mix(a.units, b.units, e); eye.sx = mix(a.sx, b.sx, e); eye.sy = mix(a.sy, b.sy, e);
    if (at) { const m = Math.sin(f * Math.PI); eye.units *= 1 + m * (tall ? .3 : .42); eye.at.lerp(at, m * .35); eye.sx = mix(eye.sx, .5, m * .8); eye.sy = mix(eye.sy, .5, m * .8); }
    if (zoom > .001 && built[here]) {
      if (live >= 0) { const s = built[here].spots[live], q = s.focus; near = mix(near, s.near || .42, clamp(zoom < .05 ? 1 : dt * 5)); q ? tmp.set(q[0], q[1] + TOP, q[2]) : tmp.copy(s.at).setY(s.at.y - 1.6); tmp.add(places[here]); spotEye.lengthSq() && zoom > .05 ? spotEye.lerp(tmp, clamp(dt * 7)) : spotEye.copy(tmp); }
      eye.at.lerp(spotEye, zoom); eye.units *= 1 - zoom * near;
    } else spotEye.set(0, 0, 0);
    yaw = spin;
    stage.aim(eye.at, eye.units, AZ + yaw, EL, eye.sx, eye.sy);

    // Only the island you are on stays up. The next one rises as you set off, the last one sinks behind you.
    islands.forEach((g, k) => {
      if (!built[k]) return;
      const far = Math.abs(k + 1 - p), all = p < 1 ? 1 - smooth(.45, .95, p) : p > N ? smooth(.05, .5, p - N) : 0;
      born[k] = Math.min(1, born[k] + dt * 1.7);
      const size = easeOutBack(born[k]) * Math.max(all, 1 - smooth(.7, 1, far));
      g.visible = size > .004; g.scale.setScalar(Math.max(.001, size));
      if (g.visible) built[k].tick(t, dt, k === here && !at ? live : -1);
    });
    mixColor.copy(floor[i]).lerp(floor[i + 1], e);
    stage.draw();
    return mixColor;
  }

  // Screen position of a point on an island, in CSS pixels.
  function project(i, v, out) { out.copy(v).add(places[i]).project(stage.cam); return [(out.x + 1) / 2 * stage.w, (1 - out.y) / 2 * stage.h]; }
  return { stage, build, layout, frame, project, built, me, get route() { return route; } };
}
