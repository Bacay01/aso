// The Fit Room's 3D avatar, built on MakeHuman's CC0 base mesh (github.com/makehumancommunity).
// avatar.bin holds the base body, its "tights" helper cut into garments, and the macro shape
// targets (gender × age × body weight × African/Asian/European build). We blend those targets
// the way MakeHuman does, then dress the result.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { WEAR } from "./wardrobe";

const S = 0.1; // MakeHuman units are decimetres

async function loadData() {
  const [meta, buf] = await Promise.all([fetch("/fitroom/avatar.json").then((r) => r.json()), fetch("/fitroom/avatar.bin").then((r) => r.arrayBuffer())]);
  const f32 = (o, n) => new Float32Array(buf, o, n);
  const u16 = (o, n) => new Uint16Array(buf, o, n);
  const i16 = (o, n) => new Int16Array(buf, o, n);
  const N = meta.nVerts;
  const base = f32(meta.base, N * 3);
  const groups = Object.fromEntries(Object.entries(meta.groups).map(([k, [o, n]]) => [k, u16(o, n)]));
  const garments = Object.fromEntries(Object.entries(meta.garments).map(([k, [o, n]]) => [k, u16(o, n)]));
  const refs = Object.fromEntries(Object.entries(meta.refs).map(([k, [o, n]]) => [k, u16(o, n)]));
  const targets = meta.targets.map(([name, o1, o2, n]) => ({ name, idx: u16(o1, n), d: i16(o2, n * 3) }));
  return { N, base, groups, garments, refs, targets };
}

// MakeHuman macro weights. gender 0 = female … 1 = male; years → baby (1) / child (11) / young (25);
// weight 0 = slim … 1 = full; race = { african, asian, caucasian }.
function weights({ gender, years, weight, race }) {
  const g = { female: 1 - gender, male: gender };
  const a = years <= 1 ? { baby: 1 } : years < 11 ? { baby: 1 - (years - 1) / 10, child: (years - 1) / 10 } : years < 25 ? { child: 1 - (years - 11) / 14, young: (years - 11) / 14 } : { young: 1 };
  const w = weight < 0.5 ? { minweight: (0.5 - weight) * 2, averageweight: 1 - (0.5 - weight) * 2 } : { maxweight: (weight - 0.5) * 2, averageweight: 1 - (weight - 0.5) * 2 };
  const out = {};
  for (const [gk, gv] of Object.entries(g))
    for (const [ak, av] of Object.entries(a)) {
      for (const [wk, wv] of Object.entries(w)) out[`universal-${gk}-${ak}-averagemuscle-${wk}`] = gv * av * wv;
      for (const [rk, rv] of Object.entries(race)) out[`${rk}-${gk}-${ak}`] = (out[`${rk}-${gk}-${ak}`] || 0) + gv * av * rv;
    }
  return out;
}

// straight hems and collars: each cut is a level between the pelvis (0) and the base of the neck (1)
const CUT = {
  tee: { hem: -0.033, collar: 0.911 },
  longtop: { hem: -0.085, collar: 0.92 },
  jacket: { hem: -0.1, collar: 0.944 },
  trousers: { waist: 0.097, hem: -1.5 },
};

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o });

export async function createFitRoom(container, { onReady } = {}) {
  const data = await loadData();
  // each room gets its own canvas, so a second room (React dev mode mounts twice) never
  // shares a WebGL context with one being thrown away
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block";
  canvas.setAttribute("aria-label", "3D avatar. Drag to turn it around.");
  container.appendChild(canvas);
  // try the nicest settings first, then simpler ones (some Macs/browsers refuse the first)
  let renderer;
  let lastError;
  for (const opts of [
    { antialias: true, powerPreference: "high-performance" },
    { antialias: true },
    { antialias: false, powerPreference: "low-power" },
  ]) {
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, ...opts });
      break;
    } catch (e) {
      lastError = e;
    }
  }
  if (!renderer) {
    canvas.remove();
    throw lastError;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
  camera.position.set(0, 1.0, 4.4);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 1.6;
  controls.maxDistance = 6;
  controls.minPolarAngle = Math.PI * 0.18;
  controls.maxPolarAngle = Math.PI * 0.56;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.9;
  controls.addEventListener("start", () => (controls.autoRotate = false));

  // studio lights
  scene.add(new THREE.HemisphereLight("#dfe8ff", "#1b2c55", 1.1));
  const key = new THREE.DirectionalLight("#fff4e8", 2.4);
  key.position.set(2.2, 3.6, 2.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -1.2; key.shadow.camera.right = 1.2; key.shadow.camera.top = 2.2; key.shadow.camera.bottom = -0.2;
  key.shadow.radius = 4;
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  scene.add(key);
  const rim = new THREE.DirectionalLight("#9fb8ff", 1.6);
  rim.position.set(-2.5, 2.4, -2.8);
  scene.add(rim);
  const fillLight = new THREE.DirectionalLight("#ffffff", 0.5);
  fillLight.position.set(-2, 1, 2.5);
  scene.add(fillLight);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.1, 64), new THREE.ShadowMaterial({ opacity: 0.35 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.64, 96), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.18 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.002;
  scene.add(ring);

  const root = new THREE.Group();
  scene.add(root);

  // shared morphed positions (MakeHuman units)
  const pos = new Float32Array(data.base.length);

  const makeGeo = (index) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos.length), 3));
    g.setIndex(new THREE.BufferAttribute(index, 1));
    return g;
  };

  const skinMat = new THREE.MeshPhysicalMaterial({ color: "#6b4029", roughness: 0.55, sheen: 0.4, sheenRoughness: 0.6, sheenColor: new THREE.Color("#ffb38a"), clearcoat: 0.08, clearcoatRoughness: 0.6 });
  const body = new THREE.Mesh(makeGeo(data.groups.body), skinMat);
  body.castShadow = true;
  const hair = new THREE.Mesh(makeGeo(data.groups.hair), mat("#141110", { roughness: 1 }));
  const eyes = [data.groups["helper-l-eye"], data.groups["helper-r-eye"]].map((ix) => new THREE.Mesh(makeGeo(ix), new THREE.MeshPhysicalMaterial({ color: "#1e130d", roughness: 0.15, clearcoat: 1 })));
  root.add(body, hair, ...eyes);

  // garments made from the tights helper; vertex colours paint the bands
  const garmentMeshes = {};
  const garment = (shape) => {
    if (!garmentMeshes[shape]) {
      const g = makeGeo(data.garments[shape]);
      g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(pos.length), 3));
      const m = new THREE.Mesh(g, mat("#ffffff", { vertexColors: true, side: THREE.DoubleSide, clipShadows: true }));
      m.material.clippingPlanes = [];
      m.castShadow = true;
      m.visible = false;
      garmentMeshes[shape] = m;
      root.add(m);
    }
    return garmentMeshes[shape];
  };
  // simple base layer so the avatar is never undressed
  const BASIC = { top: { shape: "tee", color: "#d9dde6", basic: true }, bottom: { shape: "trousers", color: "#2a3b66", basic: true } };

  // watch & caps: built from simple solids, placed on reference points after each morph
  const watch = new THREE.Group();
  const cap = new THREE.Group();
  root.add(watch, cap);

  let state = { gender: 0.5, years: 28, weight: 0.5, height: 1, skin: "#6b4029", race: { african: 1 }, wear: {} };

  const centroid = (ix) => {
    const c = new THREE.Vector3();
    for (const i of ix) c.x += pos[i * 3], c.y += pos[i * 3 + 1], c.z += pos[i * 3 + 2];
    return c.multiplyScalar(1 / ix.length);
  };
  const spread = (ix, c) => {
    let r = 0;
    for (const i of ix) r += Math.hypot(pos[i * 3] - c.x, pos[i * 3 + 2] - c.z);
    return r / ix.length;
  };

  function morph() {
    pos.set(data.base);
    const w = weights(state);
    for (const t of data.targets) {
      const k = w[t.name];
      if (!k) continue;
      const f = k / 3000;
      const { idx, d } = t;
      for (let j = 0; j < idx.length; j++) {
        const o = idx[j] * 3;
        pos[o] += d[j * 3] * f;
        pos[o + 1] += d[j * 3 + 1] * f;
        pos[o + 2] += d[j * 3 + 2] * f;
      }
    }
    // stand on the floor
    let minY = Infinity;
    for (let i = 1; i < pos.length; i += 3) if (pos[i] < minY) minY = pos[i];
    for (let i = 1; i < pos.length; i += 3) pos[i] -= minY;
  }

  function fill(mesh, offset = 0) {
    const g = mesh.geometry;
    const p = g.attributes.position.array;
    p.set(pos);
    g.attributes.position.needsUpdate = true;
    if (offset) {
      g.computeVertexNormals();
      const n = g.attributes.normal.array;
      const ix = g.index.array;
      const seen = new Uint8Array(pos.length / 3);
      for (const i of ix) {
        if (seen[i]) continue;
        seen[i] = 1;
        p[i * 3] += n[i * 3] * offset;
        p[i * 3 + 1] += n[i * 3 + 1] * offset;
        p[i * 3 + 2] += n[i * 3 + 2] * offset;
      }
    }
    g.computeVertexNormals();
    g.computeBoundingSphere();
  }

  function paint(mesh, spec) {
    const c = mesh.geometry.attributes.color.array;
    const a = new THREE.Color(spec.color);
    const b = spec.band?.color ? new THREE.Color(spec.band.color) : a;
    const below = spec.band?.below ?? -Infinity;
    const p = spec.placket ? new THREE.Color(spec.placket) : null;
    for (let i = 0; i < c.length / 3; i++) {
      const bx = data.base[i * 3], by = data.base[i * 3 + 1], bz = data.base[i * 3 + 2];
      let col = by < below ? b : a;
      if (p && Math.abs(bx) < 0.07 && bz > 0.3 && by < 5.7) col = p; // zip down the front
      c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b;
    }
    mesh.geometry.attributes.color.needsUpdate = true;
    mesh.material.roughness = spec.rough ?? 0.85;
  }

  function flare(mesh, amount) {
    // widen trouser legs towards the hem, around each leg's own centre line
    const g = mesh.geometry;
    const p = g.attributes.position.array;
    const ix = g.index.array;
    const seen = new Uint8Array(pos.length / 3);
    for (const i of ix) {
      if (seen[i]) continue;
      seen[i] = 1;
      const by = data.base[i * 3 + 1];
      if (by > -1.5) continue;
      const k = Math.min(1, (-1.5 - by) / 6) * amount * 0.35;
      const side = Math.sign(data.base[i * 3]) || 1;
      const cx = side * (by > -3.7 ? 1.45 : 1.6 + (-3.7 - by) * 0.16);
      p[i * 3] += (p[i * 3] - cx) * k;
      p[i * 3 + 2] += (p[i * 3 + 2] - 0.05) * k;
    }
    g.attributes.position.needsUpdate = true;
    g.computeVertexNormals();
  }

  function buildWatch(spec) {
    watch.clear();
    if (!spec) return;
    const c = centroid(data.refs.lwrist);
    const e = centroid(data.refs.lelbow);
    const r = spread(data.refs.lwrist, c) * 1.05 + 0.04;
    const dir = c.clone().sub(e).normalize();
    const strapMat = spec.metal ? new THREE.MeshStandardMaterial({ color: spec.strap, metalness: 1, roughness: 0.28 }) : mat(spec.strap, { roughness: 0.6 });
    const strap = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 12, 40), strapMat);
    const face = new THREE.Group();
    const caseMat = new THREE.MeshStandardMaterial({ color: spec.bezel || (spec.metal ? spec.strap : "#2b2b2b"), metalness: 1, roughness: 0.25 });
    const dial = spec.square ? new THREE.BoxGeometry(0.42, 0.12, 0.38) : new THREE.CylinderGeometry(0.22, 0.22, 0.12, 40);
    face.add(new THREE.Mesh(dial, caseMat));
    const glass = spec.square ? new THREE.BoxGeometry(0.36, 0.02, 0.32) : new THREE.CylinderGeometry(0.18, 0.18, 0.02, 40);
    const g = new THREE.Mesh(glass, new THREE.MeshPhysicalMaterial({ color: spec.face, roughness: 0.1, clearcoat: 1 }));
    g.position.y = 0.065;
    face.add(g);
    face.position.y = r + 0.02;
    const holder = new THREE.Group();
    holder.add(strap, face);
    strap.rotation.x = Math.PI / 2;
    // orient: torus axis along the forearm, face on the back of the wrist (up/out)
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    holder.quaternion.copy(q);
    holder.rotateZ(Math.PI * 0.62);
    holder.position.copy(c).addScaledVector(dir, -0.25);
    holder.scale.setScalar(S);
    holder.position.multiplyScalar(S);
    holder.traverse((o) => (o.castShadow = true));
    watch.add(holder);
  }

  function buildCap(spec) {
    cap.clear();
    hair.visible = true;
    if (!spec) return;
    // the top of the skull: bounding box of the crown vertices (forehead and up)
    const lo = new THREE.Vector3(Infinity, Infinity, Infinity), hi = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
    for (const i of data.refs.crown) {
      const v = new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      lo.min(v);
      hi.max(v);
    }
    const rx = (hi.x - lo.x) / 2 + 0.07, rz = (hi.z - lo.z) / 2 + 0.07;
    const h = hi.y - lo.y + 0.1;
    const cx = (hi.x + lo.x) / 2, cz = (hi.z + lo.z) / 2;
    const m = mat(spec.color, { roughness: 0.95, side: THREE.DoubleSide });
    const g = new THREE.Group();
    const lift = spec.shape === "beanie" ? 1.18 : spec.shape === "fila" ? 1.05 : 1;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), m);
    dome.scale.set(rx, h * lift, rz);
    g.add(dome);
    if (spec.shape === "cap") {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.05, 48, 1, false, -Math.PI * 0.3, Math.PI * 0.6), m);
      brim.scale.set(rx * 0.95, 1, rz * 1.55);
      brim.position.set(0, 0.12, rz * 0.05);
      brim.rotation.x = 0.1;
      g.add(brim);
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), m);
      btn.position.y = h;
      g.add(btn);
    } else if (spec.shape === "bucket") {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.5, 0.4, 48, 1, true), m);
      brim.scale.set(rx * 1.02, 1, rz * 1.02);
      brim.position.y = -0.16;
      g.add(brim);
    } else if (spec.shape === "beanie") {
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.06, 0.6, 48, 1, true), m);
      cuff.scale.set(rx, 1, rz);
      cuff.position.y = 0.22;
      g.add(cuff);
      const pom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), mat(spec.color, { roughness: 1 }));
      pom.position.y = h * lift + 0.25;
      g.add(pom);
    } else if (spec.shape === "fila") {
      dome.rotation.z = -0.12;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(1.03, 1.04, 0.5, 48, 1, true), mat(spec.band.color, { roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide }));
      band.scale.set(rx, 1, rz);
      band.position.y = 0.2;
      g.add(band);
      const flap = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), m);
      flap.scale.set(rx * 0.7, h * 0.55, rz * 0.85);
      flap.position.set(rx * 0.45, h * 0.75, 0);
      flap.rotation.z = -0.85;
      g.add(flap);
    }
    g.position.set(cx, lo.y - 0.05, cz);
    g.scale.setScalar(S);
    g.position.multiplyScalar(S);
    g.traverse((o) => (o.castShadow = true));
    cap.add(g);
    hair.visible = spec.shape === "cap";
  }

  function cut(mesh, shape) {
    const c = CUT[shape];
    if (!c) {
      if (mesh.material.clippingPlanes.length) mesh.material.needsUpdate = true;
      mesh.material.clippingPlanes = [];
      return;
    }
    const neck = centroid(data.refs.neck).y;
    const pelvis = centroid(data.refs.pelvis).y;
    const at = (k) => (pelvis + (neck - pelvis) * k) * S * state.height;
    const planes = [];
    if (c.hem != null) planes.push(new THREE.Plane(new THREE.Vector3(0, 1, 0), -at(c.hem)));
    if (c.collar != null) planes.push(new THREE.Plane(new THREE.Vector3(0, -1, 0), at(c.collar)));
    if (c.waist != null) planes.push(new THREE.Plane(new THREE.Vector3(0, -1, 0), at(c.waist)));
    if (planes.length !== mesh.material.clippingPlanes.length) mesh.material.needsUpdate = true;
    mesh.material.clippingPlanes = planes;
  }

  function dress() {
    for (const m of Object.values(garmentMeshes)) m.visible = false;
    const top = state.wear.top ? WEAR[state.wear.top] : BASIC.top;
    const bottom = state.wear.bottom ? WEAR[state.wear.bottom] : BASIC.bottom;
    const shoes = state.wear.shoes && WEAR[state.wear.shoes];
    // bottom first (inner), then top over it, shoes outside the trouser hem
    const layers = [
      [bottom, 0.06],
      [top, 0.1 * (top.bulk || 1)],
    ];
    if (shoes) layers.push([shoes, 0.16]);
    for (const [spec, off] of layers) {
      const m = garment(spec.shape);
      fill(m, off);
      if (spec.flare) flare(m, spec.flare);
      paint(m, spec);
      cut(m, spec.shape);
      m.visible = true;
      m.renderOrder = 1;
    }
    buildWatch(state.wear.watch && WEAR[state.wear.watch]);
    buildCap(state.wear.cap && WEAR[state.wear.cap]);
  }

  function rebuild() {
    morph();
    for (const m of [body, ...eyes]) fill(m);
    fill(hair, 0.03);
    dress();
    skinMat.color.set(state.skin);
    root.scale.setScalar(S * state.height);
    // garments/caps were positioned in metres already: undo the root scale for them
    watch.scale.setScalar(1 / S);
    cap.scale.setScalar(1 / S);
    // frame the camera on the body
    let maxY = 0;
    for (let i = 1; i < pos.length; i += 3) maxY = Math.max(maxY, pos[i]);
    const h = maxY * S * state.height;
    controls.target.set(0, h * 0.52, 0);
    const dist = Math.max(1.8, h * 2.35);
    if (!rebuild.framed || Math.abs((rebuild.h || h) - h) > 0.15) {
      const dir = camera.position.clone().sub(controls.target).normalize();
      camera.position.copy(controls.target).addScaledVector(dir, dist);
      rebuild.framed = true;
    }
    rebuild.h = h;
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    controls.update();
    renderer.render(scene, camera);
  };
  rebuild();
  loop();
  onReady?.();

  return {
    set(next) {
      state = { ...state, ...next, wear: { ...state.wear, ...(next.wear || {}) } };
      rebuild();
    },
    spin(on) {
      controls.autoRotate = on;
    },
    snapshot() {
      renderer.render(scene, camera);
      return canvas.toDataURL("image/jpeg", 0.9);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      renderer.forceContextLoss(); // free the GPU slot straight away (dev reloads otherwise pile them up)
      canvas.remove();
    },
  };
}
