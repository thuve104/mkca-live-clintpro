import * as THREE from "three";

type Pt = [number, number];

/** Silhouette of the horse's head and neck, facing +x. */
const OUTLINE: Pt[] = [
  [0.27, 0.34], [0.3, 0.5], [0.29, 0.66], [0.22, 0.82], [0.13, 0.95], [0.12, 1.04],
  [0.2, 1.06], [0.31, 1.02], [0.42, 0.94], [0.5, 0.9], [0.57, 0.92], [0.61, 0.99], [0.61, 1.07],
  [0.54, 1.18], [0.44, 1.32], [0.33, 1.47], [0.22, 1.57], [0.1, 1.61],
  [-0.06, 1.57], [-0.2, 1.46], [-0.31, 1.3], [-0.38, 1.1], [-0.4, 0.88], [-0.38, 0.66], [-0.33, 0.48], [-0.29, 0.34],
];

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const blob = (d2: number, r: number) => Math.exp(-d2 / (r * r));
function segment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.min(1, Math.max(0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return { d: Math.hypot(px - ax - dx * t, py - ay - dy * t), t };
}

/**
 * Sculpts the knight as a solid field (positive inside) and skins it with surface nets.
 * `h` is the detail size: about 0.024 for the live board, 0.011 for still renders.
 */
export function knightHead(h: number): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(OUTLINE.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal");
  const loop = curve.getPoints(160);
  const [x0, y0, z0] = [-0.5, 0.26, -0.36];
  const nx = Math.ceil(1.22 / h);
  const ny = Math.ceil(1.6 / h);
  const nz = Math.ceil(0.72 / h);
  const field = new Float32Array(nx * ny * nz);
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);

  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const x = x0 + i * h;
      const y = y0 + j * h;
      let d = Infinity;
      let along = 0;
      let inside = false;
      for (let a = 0; a < loop.length - 1; a++) {
        const p = loop[a];
        const q = loop[a + 1];
        const s = segment(x, y, p.x, p.y, q.x, q.y);
        if (s.d < d) {
          d = s.d;
          along = (a + s.t) / (loop.length - 1);
        }
        if (p.y > y !== q.y > y && x < ((q.x - p.x) * (y - p.y)) / (q.y - p.y) + p.x) inside = !inside;
      }
      const depth = inside ? d : -d;
      // Half-thickness: broad shoulders, narrower head, fine muzzle, full cheek.
      const head = smooth(0.95, 1.3, y);
      const muzzle = smooth(0.28, 0.58, x) * smooth(0.8, 0.95, y);
      const thick = 0.29 - 0.075 * head - 0.075 * muzzle + 0.035 * blob((x - 0.2) ** 2 + (y - 1.2) ** 2, 0.13);
      const q = Math.max(0, 1 - depth / 0.25);

      let carve = 0;
      // Mane: overlapping locks down the back of the neck.
      const back = along > 0.6 && along < 0.99 ? 1 - smooth(0.1, 0.2, d) : 0;
      if (back > 0) {
        const lock = (along * 34 + d * 5) % 1;
        carve -= back * 0.17 * (1 - smooth(0, 0.32, lock) + smooth(0.86, 1, lock));
        carve += back * 0.07;
      }
      carve -= 0.15 * blob((d - 0.2) ** 2, 0.022) * (along > 0.62 && along < 0.97 ? 1 : 0);
      // Jaw line, mouth, nostril.
      carve -= 0.12 * blob(segment(x, y, 0.12, 1.08, 0.33, 1.06).d ** 2, 0.03);
      carve -= 0.3 * blob(segment(x, y, 0.44, 1.0, 0.6, 0.985).d ** 2, 0.013);
      carve -= 0.35 * blob((x - 0.545) ** 2 + (y - 1.075) ** 2, 0.022);
      // Brow, socket and eye.
      carve += 0.12 * blob(segment(x, y, 0.2, 1.42, 0.33, 1.36).d ** 2, 0.03);
      const eye = (x - 0.27) ** 2 + (y - 1.335) ** 2;
      carve -= 0.2 * blob(eye, 0.05);
      carve += 0.3 * blob(eye, 0.026);

      for (let k = 0; k < nz; k++) {
        const z = z0 + k * h;
        let f = 1 - Math.sqrt(q * q + (z / thick) ** 2) + carve * smooth(0.3, 0.7, Math.abs(z) / thick);
        // Two ears, set apart.
        const ear = segment(x, y, 0.09, 1.52, 0.13, 1.71);
        const ez = Math.abs(z) - (0.08 + 0.015 * ear.t);
        f = Math.max(f, 1 - Math.hypot(ear.d, ez) / (0.085 - 0.055 * ear.t));
        field[at(i, j, k)] = f;
      }
    }

  // Surface nets: one vertex per cell the surface crosses, one quad per crossed edge.
  const vertex = new Int32Array(field.length).fill(-1);
  const pos: number[] = [];
  const nor: number[] = [];
  const index: number[] = [];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const c: number[] = [];
        for (let b = 0; b < 8; b++) c.push(field[at(i + (b & 1), j + ((b >> 1) & 1), k + (b >> 2))]);
        let n = 0;
        let [sx, sy, sz] = [0, 0, 0];
        for (let b = 0; b < 8; b++)
          for (const bit of [1, 2, 4]) {
            if (b & bit) continue;
            const e = b | bit;
            if (c[b] > 0 === c[e] > 0) continue;
            const t = c[b] / (c[b] - c[e]);
            sx += (b & 1) + (bit === 1 ? t : 0);
            sy += ((b >> 1) & 1) + (bit === 2 ? t : 0);
            sz += (b >> 2) + (bit === 4 ? t : 0);
            n++;
          }
        if (!n) continue;
        vertex[at(i, j, k)] = pos.length / 3;
        pos.push(x0 + (i + sx / n) * h, y0 + (j + sy / n) * h, z0 + (k + sz / n) * h);
        const g = new THREE.Vector3(
          c[0] + c[2] + c[4] + c[6] - c[1] - c[3] - c[5] - c[7],
          c[0] + c[1] + c[4] + c[5] - c[2] - c[3] - c[6] - c[7],
          c[0] + c[1] + c[2] + c[3] - c[4] - c[5] - c[6] - c[7],
        ).normalize();
        nor.push(g.x, g.y, g.z);
      }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (Math.min(a, b, c, d) < 0) return;
    if (flip) index.push(a, c, b, a, d, c);
    else index.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const s = field[at(i, j, k)] > 0;
        if (s !== field[at(i + 1, j, k)] > 0)
          quad(vertex[at(i, j - 1, k - 1)], vertex[at(i, j, k - 1)], vertex[at(i, j, k)], vertex[at(i, j - 1, k)], !s);
        if (s !== field[at(i, j + 1, k)] > 0)
          quad(vertex[at(i - 1, j, k - 1)], vertex[at(i - 1, j, k)], vertex[at(i, j, k)], vertex[at(i, j, k - 1)], !s);
        if (s !== field[at(i, j, k + 1)] > 0)
          quad(vertex[at(i - 1, j - 1, k)], vertex[at(i, j - 1, k)], vertex[at(i, j, k)], vertex[at(i - 1, j, k)], !s);
      }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  geo.setIndex(index);
  return geo;
}
