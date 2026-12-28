import * as THREE from "three";
import type { Kind } from "./game";
import { knightHead } from "./knight";

type Pt = [number, number];

/** Staunton profiles, from the felt up. A repeated point makes a crisp edge. */
const FOOT: Pt[] = [[0, 0], [0.4, 0], [0.42, 0.03], [0.42, 0.09], [0.4, 0.13], [0.35, 0.16], [0.35, 0.18], [0.37, 0.21], [0.35, 0.25], [0.29, 0.29]];
const PROFILES: Record<Kind, Pt[]> = {
  pawn: [...FOOT, [0.19, 0.38], [0.13, 0.52], [0.11, 0.68], [0.13, 0.71], [0.21, 0.74], [0.21, 0.77], [0.13, 0.8], [0.13, 0.82], [0.19, 0.88], [0.21, 0.97], [0.18, 1.07], [0.1, 1.14], [0, 1.16]],
  rook: [...FOOT, [0.23, 0.4], [0.19, 0.6], [0.18, 0.84], [0.2, 0.88], [0.27, 0.91], [0.27, 0.95], [0.24, 0.98], [0.29, 1.02], [0.3, 1.22], [0.29, 1.23], [0.22, 1.23], [0.21, 1.22], [0.2, 1.13], [0, 1.12]],
  bishop: [...FOOT, [0.19, 0.42], [0.13, 0.62], [0.11, 0.9], [0.14, 0.94], [0.23, 0.97], [0.23, 1], [0.14, 1.03], [0.15, 1.06], [0.13, 1.09], [0.18, 1.18], [0.2, 1.28], [0.16, 1.42], [0.08, 1.53], [0.04, 1.56], [0.06, 1.6], [0.05, 1.65], [0, 1.67]],
  queen: [...FOOT, [0.21, 0.44], [0.15, 0.7], [0.13, 1.08], [0.16, 1.12], [0.26, 1.15], [0.26, 1.18], [0.17, 1.21], [0.19, 1.24], [0.15, 1.28], [0.17, 1.42], [0.24, 1.62], [0.27, 1.68], [0.24, 1.69], [0.2, 1.65], [0.14, 1.72], [0.05, 1.76], [0.05, 1.78], [0.07, 1.82], [0.04, 1.87], [0, 1.88]],
  king: [...FOOT, [0.22, 0.46], [0.16, 0.74], [0.14, 1.16], [0.17, 1.2], [0.28, 1.23], [0.28, 1.26], [0.18, 1.29], [0.2, 1.33], [0.15, 1.37], [0.18, 1.52], [0.25, 1.75], [0.26, 1.79], [0.22, 1.82], [0.1, 1.88], [0.06, 1.9], [0, 1.9]],
  knight: [...FOOT, [0.26, 0.31], [0.26, 0.33], [0.32, 0.36], [0.32, 0.4], [0.27, 0.43], [0, 0.44]],
};

/** Builds each piece once; every piece on the board shares these geometries. */
export function pieceParts(segments: number, knightDetail: number): Record<Kind, THREE.BufferGeometry[]> {
  const lathe = (kind: Kind) => {
    const curve = new THREE.CatmullRomCurve3(PROFILES[kind].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal");
    const points = curve.getPoints(PROFILES[kind].length * (segments > 48 ? 8 : 4)).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
    return new THREE.LatheGeometry(points, segments);
  };
  const ring = (n: number, make: () => THREE.BufferGeometry) =>
    Array.from({ length: n }, (_, i) => make().rotateY((i * Math.PI * 2) / n));

  // The king's cross, with flared arms.
  const cross = new THREE.Shape();
  const arm: Pt[] = [[0.025, 0.03], [0.055, 0.13], [-0.055, 0.13], [-0.025, 0.03]];
  for (let q = 0; q < 4; q++)
    arm.forEach(([x, y], i) => {
      const a = (q * Math.PI) / 2;
      const X = x * Math.cos(a) - y * Math.sin(a);
      const Y = x * Math.sin(a) + y * Math.cos(a);
      if (!q && !i) cross.moveTo(X, Y);
      else cross.lineTo(X, Y);
    });
  const crossGeo = new THREE.ExtrudeGeometry(cross, { depth: 0.04, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 3 }).translate(0, 2.02, -0.02);

  return {
    pawn: [lathe("pawn")],
    rook: [lathe("rook"), ...ring(6, () => new THREE.CylinderGeometry(0.295, 0.295, 0.1, 10, 1, false, 0, 0.72).translate(0, 1.27, 0))],
    bishop: [lathe("bishop")],
    queen: [lathe("queen"), ...ring(9, () => new THREE.SphereGeometry(0.042, 12, 8).translate(0.245, 1.7, 0))],
    king: [lathe("king"), crossGeo],
    knight: [lathe("knight"), knightHead(knightDetail)],
  };
}
