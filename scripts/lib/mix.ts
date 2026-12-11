// Mixing two palette colors in OKLab, for ports that need a step between two
// roles (a gray between muted and highlight, a faint accent tint).

import { oklch, oklchHex } from '../../src/lib/oklch.ts';

const lab = (hex: string) => {
  const { l, c, h } = oklch(hex);
  const r = (h * Math.PI) / 180;
  return [l, c * Math.cos(r), c * Math.sin(r)];
};

/**
 * The color `t` of the way from `a` to `b` (0 → a, 1 → b), mixed in OKLab so
 * lightness steps evenly. Chroma is eased down if the mix leaves sRGB.
 */
export function mix(a: string, b: string, t: number): string {
  const [l1, a1, b1] = lab(a);
  const [l2, a2, b2] = lab(b);
  const l = l1 + (l2 - l1) * t;
  const A = a1 + (a2 - a1) * t;
  const B = b1 + (b2 - b1) * t;
  const h = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  for (let c = Math.hypot(A, B); c >= 0; c -= 0.002) {
    const hex = oklchHex({ l, c, h });
    if (hex) return hex;
  }
  throw new Error(`mix(${a}, ${b}, ${t}) has no sRGB color`);
}
