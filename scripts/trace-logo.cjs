/**
 * Traces public/assets/hv-logo.png into polygon outlines for the 3D logo.
 * Run again if the logo file changes:  node scripts/trace-logo.cjs
 */
const fs = require('fs');
const zlib = require('zlib');

const png = fs.readFileSync('public/assets/hv-logo.png');
const W = png.readUInt32BE(16), H = png.readUInt32BE(20);
if (png[24] !== 8 || png[25] !== 6 || png[28] !== 0) throw new Error('expects 8-bit RGBA, not interlaced');

const idat = [];
for (let o = 8; o < png.length; ) {
  const len = png.readUInt32BE(o);
  if (png.toString('ascii', o + 4, o + 8) === 'IDAT') idat.push(png.subarray(o + 8, o + 8 + len));
  o += 12 + len;
}
const raw = zlib.inflateSync(Buffer.concat(idat));
const stride = W * 4;
const px = Buffer.alloc(H * stride);
const paeth = (a, b, c) => {
  const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
};
for (let y = 0; y < H; y++) {
  const f = raw[y * (stride + 1)];
  for (let x = 0; x < stride; x++) {
    const v = raw[y * (stride + 1) + 1 + x];
    const a = x >= 4 ? px[y * stride + x - 4] : 0;
    const b = y ? px[(y - 1) * stride + x] : 0;
    const c = y && x >= 4 ? px[(y - 1) * stride + x - 4] : 0;
    const add = f === 0 ? 0 : f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : paeth(a, b, c);
    px[y * stride + x] = (v + add) & 255;
  }
}

const classify = (i) => {
  const [r, g, b, a] = px.subarray(i * 4, i * 4 + 4);
  if (a < 128 || (r > 235 && g > 235 && b > 235)) return 0;
  return r > 215 && g > 165 && b < 115 ? 2 : 1; // 2 = yellow, 1 = the orange-to-indigo gradient
};
const cls = Uint8Array.from({ length: W * H }, (_, i) => classify(i));

function components(k) {
  const seen = new Uint8Array(W * H), out = [];
  for (let s = 0; s < W * H; s++) {
    if (seen[s] || cls[s] !== k) continue;
    const list = [s];
    seen[s] = 1;
    for (let n = 0; n < list.length; n++) {
      const i = list[n], x = i % W;
      for (const j of [x && i - 1, x < W - 1 && i + 1, i - W, i + W]) {
        if (j === false || j === 0 || j < 0 || j >= W * H || seen[j] || cls[j] !== k) continue;
        seen[j] = 1;
        list.push(j);
      }
    }
    if (list.length > 250) out.push(list);
  }
  return out;
}

/** Walks the pixel edges around one component; returns closed loops. */
function loops(list) {
  const set = new Set(list);
  const has = (x, y) => x >= 0 && x < W && y >= 0 && y < H && set.has(y * W + x);
  const next = new Map();
  const push = (a, b) => (next.get(a) ?? next.set(a, []).get(a)).push(b);
  for (const i of list) {
    const x = i % W, y = (i / W) | 0;
    if (!has(x, y - 1)) push(`${x},${y}`, `${x + 1},${y}`);
    if (!has(x + 1, y)) push(`${x + 1},${y}`, `${x + 1},${y + 1}`);
    if (!has(x, y + 1)) push(`${x + 1},${y + 1}`, `${x},${y + 1}`);
    if (!has(x - 1, y)) push(`${x},${y + 1}`, `${x},${y}`);
  }
  const out = [];
  for (const [start, targets] of next) {
    while (targets.length) {
      const loop = [start];
      let cur = targets.pop();
      while (cur !== start) {
        loop.push(cur);
        cur = next.get(cur).pop();
      }
      out.push(loop.map((p) => p.split(',').map(Number)));
    }
  }
  return out;
}

const smooth = (p) =>
  p.map((_, i) => {
    let x = 0, y = 0;
    for (let d = -3; d <= 3; d++) {
      const q = p[(i + d + p.length) % p.length];
      x += q[0];
      y += q[1];
    }
    return [x / 7, y / 7];
  });

function simplify(p, eps) {
  const dp = (a) => {
    if (a.length < 3) return a;
    const [ax, ay] = a[0], [bx, by] = a[a.length - 1];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    let max = 0, at = 0;
    for (let i = 1; i < a.length - 1; i++) {
      const d = Math.abs((bx - ax) * (ay - a[i][1]) - (ax - a[i][0]) * (by - ay)) / len;
      if (d > max) (max = d), (at = i);
    }
    return max > eps ? [...dp(a.slice(0, at + 1)).slice(0, -1), ...dp(a.slice(at))] : [a[0], a[a.length - 1]];
  };
  const half = p.length >> 1;
  return [...dp(p.slice(0, half + 1)).slice(0, -1), ...dp([...p.slice(half), p[0]]).slice(0, -1)];
}

const area = (p) => Math.abs(p.reduce((s, [x, y], i) => s + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0) / 2);
const CX = W / 2, CY = H / 2;
const flip = (p) => p.map(([x, y]) => [+(x - CX).toFixed(1), +(CY - y).toFixed(1)]);

const pieces = [];
for (const k of [1, 2]) {
  for (const comp of components(k)) {
    const all = loops(comp).map((l) => simplify(smooth(l), 0.7)).filter((l) => l.length > 3 && area(l) > 60);
    all.sort((a, b) => area(b) - area(a));
    const [outer, ...holes] = all;
    const xs = outer.map((p) => p[0]), ys = outer.map((p) => p[1]);
    const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(Math.round);
    // The crescents reach the far left of the artwork; the lettering does not.
    const crescent = box[0] < 320;
    const kind = k === 1 ? (crescent ? 'ring' : 'letters') : crescent ? 'ringInner' : 'shadow';
    pieces.push({ kind, outer: flip(outer), holes: holes.map(flip) });
    console.log(kind, 'px', comp.length, 'box', box.join(' '), 'points', outer.length, 'holes', holes.length);
  }
}

fs.writeFileSync(
  'src/components/three/logoShapes.ts',
  `// Generated by scripts/trace-logo.cjs from public/assets/hv-logo.png. Do not edit by hand.
export interface LogoPiece {
  kind: 'ring' | 'ringInner' | 'letters' | 'shadow';
  outer: number[][];
  holes: number[][][];
}

export const LOGO_SIZE = { w: ${W}, h: ${H} };
export const LOGO_PIECES: LogoPiece[] = ${JSON.stringify(pieces)};
`,
);
