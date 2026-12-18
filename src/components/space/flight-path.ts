export type Point = [number, number];

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const mirror = (a: Point, b: Point): Point => [2 * a[0] - b[0], 2 * a[1] - b[1]];

// Catmull-Rom position and slope on one axis
const spline = (a: number, b: number, c: number, d: number, u: number) => [
  0.5 *
    (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3),
  0.5 * (c - a + 2 * (2 * a - 5 * b + 4 * c - d) * u + 3 * (3 * b - a - 3 * c + d) * u ** 2),
];

// position at t on a curve through points[i] at times[i], and the travel heading in degrees
export const follow = (times: number[], points: Point[], t: number) => {
  let k = 0;
  while (k < times.length - 2 && times[k + 1] <= t) k++;
  const u = clamp01((t - times[k]) / (times[k + 1] - times[k]));
  const b = points[k];
  const c = points[k + 1];
  const a = k > 0 ? points[k - 1] : mirror(b, c);
  const d = k + 2 < points.length ? points[k + 2] : mirror(c, b);
  const [x, dx] = spline(a[0], b[0], c[0], d[0], u);
  const [y, dy] = spline(a[1], b[1], c[1], d[1], u);
  return { x, y, heading: (Math.atan2(dy, dx) * 180) / Math.PI };
};
