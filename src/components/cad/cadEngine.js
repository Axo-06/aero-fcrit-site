// cadEngine.js — framework-free Three.js viewer used by <CadViewer>.
// Loaded on demand (dynamic import), so three.js never touches the main bundle.
//
// createCadViewer(container, options) → { reset, setAutoRotate, setWireframe, resize, dispose }
//   options.url         .glb / .gltf / .stl path (omit with options.placeholder)
//   options.placeholder "multirotor" | "fixed-wing": procedural stand-in geometry
//   options.upAxis      "y" (glTF default) or "z" (typical for CAD/STL exports)
//   options.autoRotate  boolean
//   options.onProgress(0..1) / onLoad() / onError(err)
//   options.signal      AbortSignal; aborting before load finishes disposes everything

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const CYAN = 0x7fc8be;
const BRASS = 0xce9e52;

export async function createCadViewer(container, opts = {}) {
  const { url, placeholder, upAxis = "y", autoRotate = true, onProgress, onLoad, onError } = opts;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  scene.add(new THREE.HemisphereLight(0xdfeee9, 0x0c1a17, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(CYAN, 0.8);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 1000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotate = autoRotate;
  controls.autoRotateSpeed = 1.1;
  controls.screenSpacePanning = true;
  controls.listenToKeyEvents(container); // arrow keys pan when the viewer has focus

  const root = new THREE.Group();
  scene.add(root);

  let grid = null;
  let home = null; // { position, target }
  let frame = 0;
  let visible = true;
  let disposed = false;
  let ro = null;
  let io = null;
  const originals = new Map(); // mesh → original wireframe flag

  // ---- load --------------------------------------------------------------
  let model;
  try {
    if (placeholder) {
      model = placeholder === "fixed-wing" ? buildFixedWing() : buildMultirotor();
      onProgress?.(1);
    } else {
      model = await loadModel(url, onProgress);
      if (upAxis === "z") model.rotation.x = -Math.PI / 2;
    }
  } catch (err) {
    onError?.(err);
    dispose();
    return null;
  }
  if (disposed) return null;
  if (opts.signal?.aborted) {
    dispose();
    return null;
  }

  root.add(model);
  model.updateMatrixWorld(true);
  model.traverse((o) => {
    if (o.isMesh) originals.set(o, toArray(o.material).map((m) => m.wireframe));
  });

  // Centre on origin, sit on the ground plane, frame the camera
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  model.position.sub(new THREE.Vector3(center.x, box.min.y, center.z));
  const radius = Math.max(size.length() / 2, 1e-3);

  grid = new THREE.GridHelper(radius * 6, 24, CYAN, CYAN);
  toArray(grid.material).forEach((m) => {
    m.transparent = true;
    m.opacity = 0.14;
    m.depthWrite = false;
  });
  scene.add(grid);

  const dist = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 0.95;
  camera.near = radius / 100;
  camera.far = radius * 100;
  camera.updateProjectionMatrix();
  home = {
    position: new THREE.Vector3(dist * 0.75, dist * 0.45, dist * 0.8),
    target: new THREE.Vector3(0, size.y / 2, 0),
  };
  controls.minDistance = radius * 0.4;
  controls.maxDistance = radius * 8;
  reset();

  // ---- loop ----------------------------------------------------------------
  const tick = () => {
    if (disposed) return;
    controls.update();
    renderer.render(scene, camera);
  };
  const start = () => renderer.setAnimationLoop(tick);
  const stop = () => renderer.setAnimationLoop(null);

  ro = new ResizeObserver(() => resize());
  ro.observe(container);
  io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(container);
  resize();
  start();
  onLoad?.({ radius, size: size.toArray() });

  // ---- api -----------------------------------------------------------------
  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (!visible) renderer.render(scene, camera);
  }

  function reset() {
    camera.position.copy(home.position);
    controls.target.copy(home.target);
    controls.update();
  }

  function setAutoRotate(on) {
    controls.autoRotate = !!on;
  }

  function setWireframe(on) {
    model.traverse((o) => {
      if (!o.isMesh) return;
      const orig = originals.get(o) || [];
      toArray(o.material).forEach((m, i) => {
        m.wireframe = on ? true : !!orig[i];
        m.needsUpdate = true;
      });
    });
  }

  function dispose() {
    disposed = true;
    stop();
    ro?.disconnect?.();
    io?.disconnect?.();
    controls.dispose();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      toArray(o.material).forEach((m) => {
        if (!m) return;
        for (const k in m) if (m[k] && m[k].isTexture) m[k].dispose();
        m.dispose();
      });
    });
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  return { reset, setAutoRotate, setWireframe, resize, dispose };
}

// ---------------------------------------------------------------------------

const toArray = (m) => (Array.isArray(m) ? m : [m]);

async function loadModel(url, onProgress) {
  const ext = url.split("?")[0].split(".").pop().toLowerCase();
  const progress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);

  if (ext === "stl") {
    const { STLLoader } = await import("three/examples/jsm/loaders/STLLoader.js");
    const geo = await new STLLoader().loadAsync(url, progress);
    geo.computeVertexNormals();
    const mat = geo.hasColors
      ? new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.2, roughness: 0.55 })
      : new THREE.MeshStandardMaterial({ color: 0xc9d3cf, metalness: 0.25, roughness: 0.5 });
    return new THREE.Mesh(geo, mat);
  }
  if (ext === "glb" || ext === "gltf") {
    const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
      import("three/examples/jsm/loaders/GLTFLoader.js"),
      import("three/examples/jsm/libs/meshopt_decoder.module.js"),
    ]);
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(url, progress);
    return gltf.scene;
  }
  throw new Error(`Unsupported 3D format ".${ext}". Use .glb, .gltf or .stl.`);
}

// Procedural stand-ins, clearly labelled as placeholders in the UI ----------

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.45, ...extra });
}

function buildMultirotor() {
  const g = new THREE.Group();
  const carbon = mat(0x23302c, { roughness: 0.35 });
  const shell = mat(0x3d4a3a);
  const metal = mat(0xb8c2bf, { metalness: 0.8, roughness: 0.25 });
  const prop = mat(CYAN, { transparent: true, opacity: 0.35, metalness: 0, roughness: 0.6, side: THREE.DoubleSide });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.22), shell);
  body.position.y = 0.12;
  g.add(body);
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.03, 0.14), mat(BRASS, { metalness: 0.6 }));
  top.position.y = 0.16;
  g.add(top);

  const armLen = 0.24;
  [45, 135, 225, 315].forEach((deg) => {
    const a = THREE.MathUtils.degToRad(deg);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, armLen, 12), carbon);
    arm.rotation.z = Math.PI / 2;
    arm.rotation.y = -a;
    arm.position.set(Math.cos(a) * armLen * 0.5, 0.12, Math.sin(a) * armLen * 0.5);
    g.add(arm);
    const tip = new THREE.Vector3(Math.cos(a) * armLen, 0.12, Math.sin(a) * armLen);
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 20), metal);
    motor.position.copy(tip).setY(0.14);
    g.add(motor);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.11, 40), prop);
    disc.rotation.x = -Math.PI / 2;
    disc.position.copy(tip).setY(0.16);
    g.add(disc);
  });
  // landing skids
  [-1, 1].forEach((s) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 8), carbon);
    leg.position.set(s * 0.07, 0.05, 0);
    g.add(leg);
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 8), carbon);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(s * 0.07, 0.003, 0);
    g.add(skid);
  });
  return g;
}

function buildFixedWing() {
  const g = new THREE.Group();
  const skin = mat(0x2d3a52);
  const wingM = mat(0xc9d3cf, { roughness: 0.55 });
  const accent = mat(BRASS, { metalness: 0.6 });

  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.9, 8, 20), skin);
  fus.rotation.x = Math.PI / 2;
  fus.position.y = 0.2;
  g.add(fus);

  // Wing with a cambered-ish section: extruded airfoil profile
  const af = new THREE.Shape();
  af.moveTo(0, 0);
  af.bezierCurveTo(0.04, 0.035, 0.14, 0.03, 0.28, 0);
  af.bezierCurveTo(0.14, 0.006, 0.04, -0.008, 0, 0);
  const wingGeo = new THREE.ExtrudeGeometry(af, { depth: 1.8, bevelEnabled: false });
  wingGeo.translate(-0.14, 0, -0.9);
  const wing = new THREE.Mesh(wingGeo, wingM);
  wing.rotation.y = Math.PI / 2;
  wing.position.set(0, 0.27, 0.05);
  g.add(wing);

  const hTail = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.01, 0.14), wingM);
  hTail.position.set(0, 0.22, -0.5);
  g.add(hTail);
  const vTail = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.16, 0.14), accent);
  vTail.position.set(0, 0.3, -0.5);
  g.add(vTail);

  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.07, 20), accent);
  spinner.rotation.x = Math.PI / 2;
  spinner.position.set(0, 0.2, 0.555);
  g.add(spinner);
  const prop = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.025, 0.006), mat(0x1a1a1a));
  prop.position.set(0, 0.2, 0.53);
  g.add(prop);

  // gear
  [-1, 1].forEach((s) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.18, 8), mat(0x8a9592, { metalness: 0.8 }));
    strut.position.set(s * 0.08, 0.09, 0.15);
    strut.rotation.z = s * 0.35;
    g.add(strut);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.01, 8, 20), mat(0x111111));
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(s * 0.115, 0.03, 0.15);
    g.add(wheel);
  });
  return g;
}
