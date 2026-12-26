// Renderer, studio light and camera. The light turns with the camera, so a scene looks right from every side.
import { Color, DirectionalLight, HemisphereLight, Mesh, OrthographicCamera, PCFShadowMap, PlaneGeometry, Scene, ShadowMaterial, Vector3, WebGLRenderer } from './three.slim.js';

export function makeStage(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), cam = new OrthographicCamera(-1, 1, 1, -1, 1, 400);
  scene.add(new HemisphereLight('#ffffff', '#d9cfe6', 2.05));
  const sun = new DirectionalLight('#fff4e0', 2.15); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.intensity = .62; sun.shadow.radius = 3; sun.shadow.bias = -.0006; sun.shadow.normalBias = .045;
  scene.add(sun, sun.target);
  const floor = new Mesh(new PlaneGeometry(900, 900), new ShadowMaterial({ color: new Color('#2b2a5a'), opacity: .24 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = .015; floor.receiveShadow = true; scene.add(floor);

  const look = new Vector3(), right = new Vector3(), up = new Vector3();
  return {
    renderer, scene, cam, sun,
    size(w, h) { renderer.setPixelRatio(this.keepRatio || Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); this.w = w; this.h = h; },
    // target: point to look at; span: world units across the shorter framing; az: angle round it; (sx, sy): where on screen the target sits, 0 to 1
    aim(target, unitsHigh, az, el, sx = .5, sy = .5) {
      const a = this.w / this.h, hh = unitsHigh / 2, hw = hh * a;
      cam.left = -hw; cam.right = hw; cam.top = hh; cam.bottom = -hh; cam.updateProjectionMatrix();
      right.set(Math.cos(az), 0, -Math.sin(az)); up.set(-Math.sin(az) * Math.sin(el), Math.cos(el), -Math.cos(az) * Math.sin(el));
      look.copy(target).addScaledVector(right, (.5 - sx) * 2 * hw).addScaledVector(up, (sy - .5) * 2 * hh);
      cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(150).add(look);
      cam.lookAt(look); cam.updateMatrixWorld();
      const l = az - .62, s = Math.min(75, Math.max(hw, hh) * 1.25); // sun over the left shoulder
      sun.target.position.copy(look); sun.position.set(Math.sin(l) * .8, 1.15, Math.cos(l) * .8).multiplyScalar(90).add(look);
      const c = sun.shadow.camera; if (Math.abs(c.right - s) > .5) { c.left = -s; c.right = s; c.top = s; c.bottom = -s; c.near = 1; c.far = 320; c.updateProjectionMatrix(); }
    },
    draw() { renderer.render(scene, cam); },
  };
}
