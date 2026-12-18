export type Point = [number, number];

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// cubic Hermite position and slope on one axis; m0/m1 are the end slopes per unit u
const hermite = (p0: number, m0: number, p1: number, m1: number, u: number) => [
  (2 * u ** 3 - 3 * u ** 2 + 1) * p0 +
    (u ** 3 - 2 * u ** 2 + u) * m0 +
    (3 * u ** 2 - 2 * u ** 3) * p1 +
    (u ** 3 - u ** 2) * m1,
  (6 * u ** 2 - 6 * u) * p0 +
    (3 * u ** 2 - 4 * u + 1) * m0 +
    (6 * u - 6 * u ** 2) * p1 +
    (3 * u ** 2 - 2 * u) * m1,
];

// per unit time, so the speed carries across a waypoint even when the gaps around it differ
const velocity = (times: number[], points: Point[], i: number): Point => {
  const a = Math.max(i - 1, 0);
  const b = Math.min(i + 1, points.length - 1);
  const dt = times[b] - times[a];
  return [(points[b][0] - points[a][0]) / dt, (points[b][1] - points[a][1]) / dt];
};

// position at t on a curve through points[i] at times[i], and the travel heading in degrees
export const follow = (times: number[], points: Point[], t: number) => {
  let k = 0;
  while (k < times.length - 2 && times[k + 1] <= t) k++;
  const span = times[k + 1] - times[k];
  const u = clamp01((t - times[k]) / span);
  const v0 = velocity(times, points, k);
  const v1 = velocity(times, points, k + 1);
  const [x, dx] = hermite(points[k][0], v0[0] * span, points[k + 1][0], v1[0] * span, u);
  const [y, dy] = hermite(points[k][1], v0[1] * span, points[k + 1][1], v1[1] * span, u);
  return { x, y, heading: (Math.atan2(dy, dx) * 180) / Math.PI };
};
