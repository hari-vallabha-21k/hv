import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LOGO_PIECES, LOGO_SIZE, type LogoPiece } from './logoShapes';

/** Colour stops as [row in the source artwork, colour], so the 3D faces match the flat logo. */
const RING_STOPS: [number, string][] = [[90, '#ee7f1a'], [300, '#e5087e'], [515, '#31308a']];
const LETTER_STOPS: [number, string][] = [[238, '#ee7f1a'], [315, '#e5087e'], [410, '#31308a']];
const YELLOW: [number, string][] = [[0, '#ffcc00'], [616, '#ffcc00']];

/** How each layer sits in space. `z` is in artwork pixels; `from` is where it flies in from. */
const LAYERS: Record<LogoPiece['kind'], { z: number; depth: number; stops: [number, string][]; from: [number, number]; delay: number }> = {
  ringInner: { z: -46, depth: 26, stops: YELLOW, from: [-260, 1.5], delay: 0.16 },
  ring: { z: -6, depth: 34, stops: RING_STOPS, from: [240, -1.9], delay: 0 },
  shadow: { z: 30, depth: 18, stops: YELLOW, from: [360, 0], delay: 0.34 },
  letters: { z: 56, depth: 30, stops: LETTER_STOPS, from: [520, 0], delay: 0.4 },
};

function gradient(stops: [number, string][]) {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = LOGO_SIZE.h;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, LOGO_SIZE.h);
  stops.forEach(([y, colour]) => g.addColorStop(y / LOGO_SIZE.h, colour));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, LOGO_SIZE.h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const points = (ring: number[][]) => ring.map(([x, y]) => new THREE.Vector2(x, y));

function geometry(p: LogoPiece, depth: number) {
  const shape = new THREE.Shape(points(p.outer));
  p.holes.forEach((h) => shape.holes.push(new THREE.Path(points(h))));
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelThickness: 5,
    bevelSize: 1.6,
    bevelOffset: -1.6,
    bevelSegments: 3,
    curveSegments: 1,
  });
  g.translate(0, 0, -depth / 2);
  // Map every face, sides included, to the gradient by its height in the artwork.
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, 0.5, (pos.getY(i) + LOGO_SIZE.h / 2) / LOGO_SIZE.h);
  return g;
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/**
 * Renders the HV mark as a solid object: it assembles on load, sways gently,
 * leans towards the pointer and pulls apart into its layers as the page scrolls.
 * Returns a cleanup function. Throws if WebGL isn't available.
 */
export function createLogoScene(canvas: HTMLCanvasElement, still: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 6000);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.38;
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(-400, 500, 700);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.3));

  const logo = new THREE.Group();
  scene.add(logo);

  const textures = new Map<[number, string][], THREE.Texture>();
  const materials: THREE.Material[] = [];
  const meshes = LOGO_PIECES.map((piece) => {
    const layer = LAYERS[piece.kind];
    let map = textures.get(layer.stops);
    if (!map) textures.set(layer.stops, (map = gradient(layer.stops)));
    const material = new THREE.MeshPhysicalMaterial({
      map,
      metalness: 0.2,
      roughness: 0.34,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
    });
    materials.push(material);
    const mesh = new THREE.Mesh(geometry(piece, layer.depth), material);
    logo.add(mesh);
    return { mesh, layer };
  });
  // The artwork sits slightly off-centre inside the image.
  logo.position.x = 2;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull the camera back far enough to fit the artwork with a margin for the sway.
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max(560 / 2 / half, 870 / 2 / (half * camera.aspect));
    camera.updateProjectionMatrix();
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };

  let scroll = 0;
  const draw = (seconds: number) => {
    // 0 while the logo is in the upper-middle of the screen or below; 1 once it has scrolled away.
    const box = canvas.getBoundingClientRect();
    const h = window.innerHeight;
    const target = still ? 0 : clamp01((h * 0.4 - (box.top + box.height / 2)) / (h * 0.55));
    scroll += (target - scroll) * 0.08;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    for (const { mesh, layer } of meshes) {
      const t = still ? 1 : easeOut(clamp01((seconds - layer.delay) / 1.5));
      const [fromZ, spin] = layer.from;
      mesh.position.z = layer.z * (1 + scroll * 1.8) + (1 - t) * fromZ;
      mesh.rotation.z = (1 - t) * spin;
      const material = mesh.material as THREE.MeshPhysicalMaterial;
      material.transparent = t < 1;
      material.opacity = clamp01(t * 1.6);
    }

    logo.rotation.y = still ? -0.3 : Math.sin(seconds * 0.55) * 0.26 + pointer.x * 0.28 + scroll * 0.7;
    logo.rotation.x = still ? 0.06 : Math.sin(seconds * 0.4) * 0.05 + pointer.y * 0.16 - scroll * 0.22;
    logo.position.y = still ? 0 : Math.sin(seconds * 0.9) * 6;
    renderer.render(scene, camera);
  };

  // Only animate while the canvas is on screen and the tab is visible.
  let raf = 0;
  let start = 0;
  let onScreen = true;
  const loop = (now: number) => {
    start ||= now;
    draw((now - start) / 1000);
    raf = requestAnimationFrame(loop);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(() => {
    resize();
    if (still) draw(0);
  });
  ro.observe(canvas);
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    run();
  });
  io.observe(canvas);
  document.addEventListener('visibilitychange', run);
  if (!still) window.addEventListener('pointermove', onPointer, { passive: true });

  resize();
  draw(0);
  run();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', run);
    window.removeEventListener('pointermove', onPointer);
    meshes.forEach(({ mesh }) => mesh.geometry.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}
