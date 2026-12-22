import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * "From a pile of papers to a filed form", in 3D: loose sheets fly into a neat
 * file with indexed tabs, the checklist on top ticks itself off and a seal drops
 * on. The pile loosens again as the page scrolls.
 */

const W = 300; // sheet width
const H = 400; // sheet height
const T = 5; // sheet thickness
const GAP = 7; // resting distance between sheets

const INK = '#0e1f47';
const ACCENT = '#2b4de0';
const SUN = '#ffb21e';

/** Sheets under the checklist, bottom first: tab label, tab colour and tab position down the edge. */
const TABS: { label: string; colour: string; text: string; y: number }[] = [
  { label: 'FSSAI', colour: '#7c94f5', text: INK, y: -130 },
  { label: 'TDS', colour: SUN, text: INK, y: -60 },
  { label: 'PF · ESI', colour: ACCENT, text: '#ffffff', y: 10 },
  { label: 'GST', colour: '#19a974', text: '#ffffff', y: 80 },
  { label: 'LICENCE', colour: '#e5604c', text: '#ffffff', y: 150 },
];

const ROWS = ['Labour licence', 'GST returns', 'PF and ESI', 'TDS', 'Trade licence'];

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { texture, redraw: () => (draw(ctx), (texture.needsUpdate = true)) };
}

const pill = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, colour: string) => {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
};

/** The top sheet: a checklist whose ticks fill in as `done()` rises from 0 to the number of rows. */
function drawChecklist(ctx: CanvasRenderingContext2D, done: number) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 600, 800);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, 600, 22);
  ctx.fillStyle = INK;
  ctx.font = "600 46px 'Bricolage Grotesque', system-ui, sans-serif";
  ctx.fillText('Compliance file', 52, 112);
  pill(ctx, 52, 138, 190, 10, '#dbe2f3');

  ROWS.forEach((row, i) => {
    const y = 218 + i * 100;
    const t = clamp01(done - i);
    ctx.fillStyle = t > 0.5 ? ACCENT : '#ffffff';
    ctx.strokeStyle = t > 0.5 ? ACCENT : '#b9c4e4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(52, y, 52, 52, 12);
    ctx.fill();
    ctx.stroke();
    if (t > 0.5) {
      const k = (t - 0.5) * 2;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 7;
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(65, y + 27);
      ctx.lineTo(65 + 10 * Math.min(1, k * 2), y + 27 + 10 * Math.min(1, k * 2));
      if (k > 0.5) ctx.lineTo(75 + 18 * (k - 0.5) * 2, y + 37 - 20 * (k - 0.5) * 2);
      ctx.stroke();
    }
    ctx.fillStyle = INK;
    ctx.font = "500 32px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(row, 134, y + 30);
    pill(ctx, 134, y + 46, 150 + ((i * 67) % 170), 9, '#e3e9fb');
  });
}

function drawSheet(ctx: CanvasRenderingContext2D, colour: string) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 300, 400);
  pill(ctx, 30, 34, 120, 14, colour);
  for (let i = 0; i < 10; i++) pill(ctx, 30, 82 + i * 28, 240 - ((i * 53) % 110), 8, '#dbe2f3');
}

export function createFileScene(canvas: HTMLCanvasElement, still: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 10, 8000);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xc3cdea, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.3);
  sun.position.set(-260, 380, 620);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0008;
  Object.assign(sun.shadow.camera, { left: -420, right: 420, top: 420, bottom: -420, near: 100, far: 1500 });
  scene.add(sun);

  const file = new THREE.Group();
  scene.add(file);

  const disposables: { dispose: () => void }[] = [];
  const keep = <X extends { dispose: () => void }>(x: X) => (disposables.push(x), x);
  const matte = (color: string, map?: THREE.Texture) =>
    keep(new THREE.MeshStandardMaterial({ color: map ? '#ffffff' : color, map: map ?? null, roughness: 0.82 }));
  const solid = (geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[]) => {
    const mesh = new THREE.Mesh(keep(geometry), material);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  };

  /** A sheet of paper with a printed face. */
  const sheet = (face: THREE.Texture) => {
    const group = new THREE.Group();
    group.add(solid(new THREE.BoxGeometry(W, H, T), matte('#eef1fa')));
    const front = solid(new THREE.PlaneGeometry(W - 1, H - 1), matte('#ffffff', face));
    front.position.z = T / 2 + 0.2;
    front.castShadow = false;
    group.add(front);
    return group;
  };

  // The cobalt backing board the file sits on.
  const board = solid(new RoundedBoxGeometry(W + 44, H + 48, 16, 4, 8), matte(ACCENT));
  board.position.z = -14;
  file.add(board);

  const layers: { object: THREE.Object3D; z: number; lift: number; from: number[]; rest: number[]; spread: number[]; delay: number }[] = [];
  const addLayer = (object: THREE.Object3D, i: number, from: number[], rest: number[], spread: number[]) => {
    file.add(object);
    layers.push({ object, z: i * GAP, lift: i, from, rest, spread, delay: i * 0.13 });
  };

  TABS.forEach((tab, i) => {
    const face = keep(canvasTexture(300, 400, (ctx) => drawSheet(ctx, tab.colour)).texture);
    const group = sheet(face);
    const label = keep(
      canvasTexture(256, 96, (ctx) => {
        ctx.fillStyle = tab.colour;
        ctx.fillRect(0, 0, 256, 96);
        ctx.fillStyle = tab.text;
        ctx.font = "700 38px 'Plus Jakarta Sans', system-ui, sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tab.label, 140, 50);
      }).texture,
    );
    const flag = solid(new THREE.BoxGeometry(96, 46, T - 1), matte(tab.colour));
    flag.position.set(W / 2 + 34, tab.y, 0);
    const print = solid(new THREE.PlaneGeometry(92, 34.5), matte(tab.colour, label));
    print.position.set(W / 2 + 34, tab.y, T / 2);
    group.add(flag, print);
    const side = i % 2 ? 1 : -1;
    // from: x, y, z, turn · rest: x, y, turn · spread: x, y, turn
    addLayer(group, i, [side * (230 + i * 30), 150 - i * 80, 240 + i * 50, side * 0.9], [side * 3, (i % 3) - 1, side * 0.012], [
      side * 34,
      (i - 2) * 12,
      side * 0.11,
    ]);
  });

  let ticks = 0;
  const checklist = canvasTexture(600, 800, (ctx) => drawChecklist(ctx, ticks));
  keep(checklist.texture);
  addLayer(sheet(checklist.texture), TABS.length, [-120, 330, 460, -0.5], [0, 0, 0], [-20, 30, -0.03]);

  // The seal: a marigold disc with a tick, dropped on the bottom corner.
  const seal = new THREE.Group();
  const gold = keep(new THREE.MeshStandardMaterial({ color: SUN, roughness: 0.38, metalness: 0.25 }));
  const disc = solid(new THREE.CylinderGeometry(52, 56, 16, 48), gold);
  disc.rotation.x = Math.PI / 2;
  const rim = solid(new THREE.TorusGeometry(42, 3.5, 12, 48), gold);
  rim.position.z = 9;
  const mark = solid(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(
        [[-20, 1], [-6, -14], [23, 17]].map(([x, y]) => new THREE.Vector3(x, y, 11)),
        false,
        'catmullrom',
        0,
      ),
      32,
      5.5,
      10,
    ),
    matte(INK),
  );
  seal.add(disc, rim, mark);
  file.add(seal);
  const sealZ = TABS.length * GAP + 12;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the resting file and its tabs, with room for the pieces to drift apart.
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max(540 / 2 / half, 540 / 2 / (half * camera.aspect));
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
    // 0 while the file is in the upper-middle of the screen or below; 1 once it has scrolled away.
    const box = canvas.getBoundingClientRect();
    const h = window.innerHeight;
    const target = still ? 0 : clamp01((h * 0.4 - (box.top + box.height / 2)) / (h * 0.55));
    scroll += (target - scroll) * 0.08;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    for (const { object, z, lift, from, rest, spread, delay } of layers) {
      const t = still ? 1 : easeOut(clamp01((seconds - 0.2 - delay) / 1.2));
      const loose = 1 - t;
      object.position.set(
        rest[0] + from[0] * loose + spread[0] * scroll,
        rest[1] + from[1] * loose + spread[1] * scroll,
        z + from[2] * loose + lift * 22 * scroll,
      );
      object.rotation.set(loose * 0.5, loose * -0.35, rest[2] + from[3] * loose + spread[2] * scroll);
    }

    const next = still ? ROWS.length : clamp01((seconds - 2.1) / 2.4) * ROWS.length;
    if (Math.abs(next - ticks) > 0.02 || (next === ROWS.length && ticks !== next)) {
      ticks = next;
      checklist.redraw();
    }

    // Drops onto the finished checklist with one small bounce.
    const s = still ? 1 : clamp01((seconds - 4.5) / 0.55);
    const bounce = s < 0.75 ? Math.pow(s / 0.75, 2) : 1 - Math.sin(((s - 0.75) / 0.25) * Math.PI) * 0.06;
    seal.visible = s > 0;
    seal.position.set(92 + scroll * 60, -148 - scroll * 30, sealZ + (1 - bounce) * 320 + scroll * 190);
    seal.rotation.z = (1 - bounce) * 0.8 - 0.14;

    file.rotation.x = -0.34 + (still ? 0 : pointer.y * 0.1 - scroll * 0.2);
    file.rotation.y = -0.3 + (still ? 0 : Math.sin(seconds * 0.5) * 0.05 + pointer.x * 0.18);
    file.rotation.z = 0.05 + scroll * 0.06;
    file.position.set(-18, still ? 0 : Math.sin(seconds * 0.9) * 5, 0);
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
  const paint = () => still && draw(0);

  const ro = new ResizeObserver(() => {
    resize();
    paint();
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
    disposables.forEach((d) => d.dispose());
    sun.shadow.dispose();
    renderer.dispose();
  };
}
