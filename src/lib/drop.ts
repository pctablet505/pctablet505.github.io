// An idealized accelerometer trace, in g, of a phone dropped from 1 m: about 1 g at rest, near 0 g for
// t = sqrt(2h/g) of free fall, then a short spike. It is generated from that physics, not recorded.
export const HEIGHT = 1.0;
export const fallTime = Math.sqrt((2 * HEIGHT) / 9.81);
export const fallFrom = 0.35;
export const fallTo = fallFrom + fallTime;

const wiggle = (t: number, amp: number) => amp * (Math.sin(t * 61.3) * 0.6 + Math.sin(t * 23.7 + 1.3) * 0.4);

export function fallAt(t: number): number {
  if (t < fallFrom) return 1 + wiggle(t, 0.05);
  if (t < fallTo) return 0.04 + Math.abs(wiggle(t, 0.02));
  const s = t - fallTo;
  const ring = 5.4 * Math.exp(-s / 0.018) + 2.2 * Math.exp(-((s - 0.09) ** 2) / 0.0006) + 0.9 * Math.exp(-((s - 0.2) ** 2) / 0.0008);
  return 1 + ring * Math.abs(Math.cos(s * 90)) + wiggle(t, 0.04 * Math.exp(-s / 0.4));
}
