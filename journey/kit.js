// A tiny modelling kit: add simple shapes, get back one merged mesh with vertex colours.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry, DoubleSide,
  Euler, ExtrudeGeometry, IcosahedronGeometry, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  PlaneGeometry, Quaternion, RoundedBoxGeometry, SRGBColorSpace, Shape, SphereGeometry, TorusGeometry, TubeGeometry,
  Vector2, Vector3, mergeGeometries,
} from './three.slim.js';

export const C = {
  ink: '#1b2440', night: '#2a3558', white: '#fffdf8', paper: '#f6efe0', stone: '#e6ddca', stone2: '#cfc4ad', road: '#46507a',
  grass: '#93cf77', grass2: '#74bb62', leaf: '#4ea35d', leaf2: '#2f8354', lime: '#c6dc5a',
  red: '#e5432d', coral: '#ff7d5e', orange: '#f98b2b', yellow: '#ffc533', gold: '#f3a81c',
  sky: '#8fd0f0', blue: '#3b7be8', deep: '#234fb0', teal: '#1d9a92', mint: '#a6e2cd', water: '#5cc4da',
  pink: '#f59ab5', plum: '#b2477a', wood: '#c48a52', bark: '#8a5a3a', brick: '#c9623f',
  glass: '#a9d8ec', glass2: '#6fa9cc', window: '#6f97b5', silver: '#cfd6e2', steel: '#8f9bb3', skin: '#f2c19b', hair: '#23202b',
};

export const matte = new MeshLambertMaterial({ vertexColors: true });
const tint = new Color();
const V = (x, y, z) => new Vector3(x, y, z);

export class Kit {
  constructor() { this.parts = []; this.stack = [new Matrix4()]; }
  get top() { return this.stack[this.stack.length - 1]; }

  // Work inside a moved, turned or scaled frame.
  at(x, y, z, ry, fn, s = 1) {
    const m = new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(0, ry || 0, 0)), V(s, s, s));
    this.stack.push(this.top.clone().multiply(m)); fn(this); this.stack.pop(); return this;
  }

  // ao darkens the foot of a shape a little, so that things sit on the ground.
  put(geo, color, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1], ao = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const p = g.attributes.position, n = p.count, a = new Float32Array(n * 3);
    let lo = 1e9, hi = -1e9;
    if (ao) for (let i = 0; i < n; i++) { const v = p.getY(i); lo = Math.min(lo, v); hi = Math.max(hi, v); }
    tint.set(color);
    for (let i = 0; i < n; i++) {
      const k = ao ? 1 - ao * (1 - (p.getY(i) - lo) / (hi - lo || 1)) : 1;
      a[i * 3] = tint.r * k; a[i * 3 + 1] = tint.g * k; a[i * 3 + 2] = tint.b * k;
    }
    g.setAttribute('color', new BufferAttribute(a, 3));
    const m = new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), V(sx, sy, sz));
    g.applyMatrix4(m.premultiply(this.top));
    this.parts.push(g); return this;
  }

  // (x, z) is the centre, y the bottom.
  box(x, y, z, w, h, d, c, { r = 0, rx = 0, ry = 0, rz = 0, ao = h > .8 ? .16 : 0 } = {}) {
    const q = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
    return this.put(q > 0 ? new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) > .3 ? 2 : 1, q) : new BoxGeometry(w, h, d), c, [x, y + h / 2, z], [rx, ry, rz], undefined, ao);
  }
  cyl(x, y, z, r, h, c, { r2 = r, seg = 20, rx = 0, rz = 0, ry = 0, ao = h > .8 ? .16 : 0 } = {}) {
    return this.put(new CylinderGeometry(r2, r, h, seg), c, [x, y + h / 2, z], [rx, ry, rz], undefined, ao);
  }
  cone(x, y, z, r, h, c, o = {}) { return this.cyl(x, y, z, r, h, c, { r2: 0, ...o }); }
  ball(x, y, z, r, c, { sx = 1, sy = 1, sz = 1, seg = 18, ao = 0 } = {}) {
    return this.put(new SphereGeometry(r, seg, Math.ceil(seg * .7)), c, [x, y, z], undefined, [sx, sy, sz], ao);
  }
  // Faceted ball, for leaves and rocks.
  gem(x, y, z, r, c, { sy = 1, turn = 0, detail = 1 } = {}) {
    return this.put(new IcosahedronGeometry(r, detail), c, [x, y, z], [0, turn, 0], [1, sy, 1], .22);
  }
  ring(x, y, z, R, r, c, { rx = Math.PI / 2, ry = 0, rz = 0, arc = Math.PI * 2, seg = 40 } = {}) {
    return this.put(new TorusGeometry(R, r, 8, seg, arc), c, [x, y, z], [rx, ry, rz]);
  }
  tube(points, r, c, { seg = 40, closed = false } = {}) {
    return this.put(new TubeGeometry(new CatmullRomCurve3(points.map(p => V(...p)), closed), seg, r, 8, closed), c);
  }
  lathe(points, c, [x, y, z] = [0, 0, 0], { seg = 28, sx = 1, sz = 1, ao = .12 } = {}) {
    return this.put(new LatheGeometry(points.map(p => new Vector2(...p)), seg), c, [x, y, z], undefined, [sx, 1, sz], ao);
  }
  // Outline in the x–z plane, pushed up by h.
  plate(shape, y, h, c, { bevel = 0, ao = 0 } = {}) {
    const g = new ExtrudeGeometry(shape, { depth: h - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 14 });
    g.rotateX(-Math.PI / 2); g.translate(0, y + bevel, 0);
    return this.put(g, c, undefined, undefined, undefined, ao);
  }
  slab(x, y, z, w, d, h, r, c, o) { return this.plate(roundRect(x, -z, w, d, r), y, h, c, o); }
  // Outline in the x–y plane, pushed along z.
  cut(points, depth, c, [x, y, z] = [0, 0, 0], ry = 0) {
    const s = new Shape(points.map(p => new Vector2(...p)));
    const g = new ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2);
    return this.put(g, c, [x, y, z], [0, ry, 0], undefined, .1);
  }

  /* ---------- things that appear in more than one scene ---------- */

  // nx × ny windows on a wall that faces +z (side 'z') or +x (side 'x').
  windows(side, x, y, z, w, h, nx, ny, ww, wh, c = C.window) {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const u = (i + .5) / nx * w - w / 2, v = y + (j + .5) / ny * h - wh / 2;
      side === 'z' ? this.box(x + u, v, z, ww, wh, .07, c) : this.box(x, v, z + u, .07, wh, ww, c);
    }
    return this;
  }
  tree(x, z, s = 1, { c1 = C.leaf, c2 = C.grass2, y = 0, turn = 0 } = {}) {
    return this.at(x, y, z, turn, k => k.cyl(0, 0, 0, .12, .9, C.bark, { r2: .08, seg: 8 })
      .gem(0, 1.35, 0, .72, c1).gem(.34, 1.02, .22, .46, c2, { turn: 1 }).gem(-.36, 1.12, -.1, .42, c2, { turn: 2 }), s);
  }
  // Flame tree: the flat red crown over every school yard in summer.
  flame(x, z, s = 1, turn = 0) {
    return this.at(x, 0, z, turn, k => {
      k.cyl(0, 0, 0, .15, 1.5, C.bark, { r2: .09, seg: 8 });
      [[0, 2, 0, .8], [.72, 1.78, .2, .56], [-.7, 1.82, .1, .58], [.1, 1.76, -.7, .54], [-.05, 1.74, .72, .54]]
        .forEach(([a, b, c, r], i) => k.gem(a, b, c, r, i % 2 ? C.coral : C.red, { sy: .62, turn: i }));
      k.gem(.5, 1.62, -.5, .36, C.leaf, { sy: .6 }).gem(-.5, 1.6, .5, .34, C.leaf, { sy: .6 });
    }, s);
  }
  frond(len, wid, drop, c, m) {
    const p = [], N = 7, at = t => [len * t, .32 * Math.sin(t * 2.2) * len * .45 - drop * t * t, 0], w = t => wid * Math.sin(Math.PI * Math.min(1, t * .86 + .14));
    for (let i = 0; i < N; i++) {
      const a = at(i / N), b = at((i + 1) / N), wa = w(i / N), wb = w((i + 1) / N);
      for (const s of [1, -1]) {
        const a2 = [a[0], a[1] - wa * .55, wa * s], b2 = [b[0], b[1] - wb * .55, wb * s];
        const q = [a, b, b2, a, b2, a2];
        p.push(...q.flat(), ...[...q].reverse().flat());
      }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.computeVertexNormals();
    g.applyMatrix4(m);
    return this.put(g, c);
  }
  // Royal palm: pale trunk, green neck, arching crown.
  palm(x, z, h = 5, { y = 0, n = 9, len = 2.1, turn = 0, trunk = '#ddd5c5' } = {}) {
    return this.at(x, y, z, turn, k => {
      k.cyl(0, 0, 0, .2, h * .5, trunk, { r2: .23, seg: 12 }).cyl(0, h * .5, 0, .23, h * .34, trunk, { r2: .15, seg: 12, ao: 0 })
        .cyl(0, h * .84, 0, .15, h * .16, C.grass2, { r2: .1, seg: 10, ao: 0 });
      for (let i = 0; i < n; i++) {
        const m = new Matrix4().makeRotationY(i / n * Math.PI * 2 + (i % 2) * .16); m.setPosition(0, h, 0);
        k.frond(len * (i % 2 ? 1 : .88), .27, i % 2 ? 1.5 : .75, i % 2 ? C.leaf : C.leaf2, m);
      }
    });
  }
  person(x, z, ry = 0, { y = 0, top = C.white, legs = C.night, hair = C.hair, long = false, s = 1, arms = 0, skirt = false } = {}) {
    return this.at(x, y, z, ry, k => {
      if (skirt) k.cyl(0, .28, 0, .2, .24, legs, { r2: .13, seg: 12 }).cyl(-.07, 0, 0, .05, .3, C.skin, { seg: 8 }).cyl(.07, 0, 0, .05, .3, C.skin, { seg: 8 });
      else k.box(-.08, 0, 0, .13, .46, .15, legs, { r: .04 }).box(.08, 0, 0, .13, .46, .15, legs, { r: .04 });
      k.box(0, .44, 0, .34, .42, .22, top, { r: .09 });
      for (const q of [-1, 1]) k.box(q * .21, .48 + arms * .16, arms * .1, .09, .34, .12, top, { r: .04, rx: -arms * 1.3 });
      k.ball(0, 1.1, -.03, .212, hair, { sy: .92, seg: 12 }).ball(0, 1.03, .05, .19, C.skin, { seg: 12 });
      if (long) k.box(0, .8, -.13, .3, .34, .1, hair, { r: .05 });
    }, s);
  }

  mesh(material = matte, { cast = true, receive = true } = {}) {
    const m = new Mesh(mergeGeometries(this.parts), material);
    m.castShadow = cast; m.receiveShadow = receive; this.parts.length = 0;
    return m;
  }
}

export function roundRect(x, y, w, h, r) {
  const s = new Shape(), a = x - w / 2, b = y - h / 2;
  s.moveTo(a + r, b); s.lineTo(a + w - r, b); s.absarc(a + w - r, b + r, r, -Math.PI / 2, 0); s.lineTo(a + w, b + h - r);
  s.absarc(a + w - r, b + h - r, r, 0, Math.PI / 2); s.lineTo(a + r, b + h); s.absarc(a + r, b + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(a, b + r); s.absarc(a + r, b + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

export const make = (fn, o) => { const k = new Kit(); fn(k); return k.mesh(undefined, o); };

export const FONT = 'Archivo, "Be Vietnam Pro", sans-serif';

// Draws on a canvas in world units, so that a sign is as sharp as its size asks for.
class Pen {
  constructor(x, u) { this.x = x; this.u = u; }
  rect(a, b, w, h, c, r = 0) { const { x, u } = this; x.fillStyle = c; x.beginPath(); x.roundRect(a * u, b * u, w * u, h * u, r * u); x.fill(); return this; }
  dot(a, b, r, c) { const { x, u } = this; x.fillStyle = c; x.beginPath(); x.arc(a * u, b * u, r * u, 0, 7); x.fill(); return this; }
  line(pts, c, w, { dash = [], close = false, cap = 'round' } = {}) {
    const { x, u } = this; x.strokeStyle = c; x.lineWidth = w * u; x.lineCap = cap; x.lineJoin = 'round'; x.setLineDash(dash.map(d => d * u));
    x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a * u, b * u) : x.moveTo(a * u, b * u)); if (close) x.closePath(); x.stroke(); return this;
  }
  arc(a, b, r, from, to, c, w) { const { x, u } = this; x.strokeStyle = c; x.lineWidth = w * u; x.setLineDash([]); x.beginPath(); x.arc(a * u, b * u, r * u, from, to); x.stroke(); return this; }
  text(str, a, b, size, c, { weight = 800, stretch = 'normal', align = 'center', max } = {}) {
    const { x, u } = this; x.font = `${weight} ${stretch} ${size * u}px ${FONT}`; x.fillStyle = c; x.textAlign = align; x.textBaseline = 'middle';
    max ? x.fillText(str, a * u, b * u, max * u) : x.fillText(str, a * u, b * u); return this;
  }
}

// A flat picture: signs, painted ground, screens. It faces +z until you turn it.
export function decal(w, h, draw, { px = 128, lit = true, opacity = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px);
  const x = c.getContext('2d'), pen = new Pen(x, px); draw(pen, w, h);
  const map = new CanvasTexture(c); map.colorSpace = SRGBColorSpace; map.anisotropy = 8;
  const o = { map, transparent: true, side: DoubleSide, opacity, depthWrite: false };
  const m = new Mesh(new PlaneGeometry(w, h), lit ? new MeshLambertMaterial(o) : new MeshBasicMaterial(o));
  m.receiveShadow = lit; m.userData.redraw = f => { x.clearRect(0, 0, c.width, c.height); f(pen, w, h); map.needsUpdate = true; };
  return m;
}
