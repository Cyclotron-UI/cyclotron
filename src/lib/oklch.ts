// OKLCH ↔ sRGB hex (Björn Ottosson's OKLab, https://bottosson.github.io/posts/oklab/).

export interface Oklch {
  /** Perceptual lightness, 0–100. */
  l: number;
  /** Chroma (colorfulness), 0 to about 0.37 within sRGB. */
  c: number;
  /** Hue angle in degrees. */
  h: number;
}

const linear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

export function oklch(hex: string): Oklch {
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16)));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: L * 100, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}

const oklchRe = /^oklch\((\d+(?:\.\d+)?)% (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)\)$/;

/** Parses the CSS notation the tokens use, "oklch(54.7% 0.154 39)"; null if it is anything else. */
export function parseOklch(css: string): Oklch | null {
  const m = oklchRe.exec(css);
  if (!m) return null;
  const [l, c, h] = m.slice(1).map(Number);
  return l <= 100 && h < 360 ? { l, c, h } : null;
}

/** OKLCH → sRGB hex, or null when the color is outside the sRGB gamut (a channel would not round into 0–255). */
export function oklchHex({ l: L100, c, h }: Oklch): string | null {
  const L = L100 / 100;
  const A = c * Math.cos((h * Math.PI) / 180);
  const B = c * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const channels = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => {
    const a = Math.abs(v);
    return Math.sign(v) * (a <= 0.0031308 ? a * 12.92 : 1.055 * a ** (1 / 2.4) - 0.055) * 255;
  });
  if (channels.some((v) => v < -0.5 || v >= 255.5)) return null;
  return '#' + channels.map((v) => Math.max(0, Math.round(v)).toString(16).padStart(2, '0')).join('');
}

/** WCAG relative luminance of an sRGB hex. */
export function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two sRGB hexes. */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** HSL (h in degrees, s and l 0–100) → sRGB hex. */
export function hslHex(h: number, s: number, l: number): string {
  const S = s / 100;
  const L = l / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const v = L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(v * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/** sRGB hex → HSL hue in degrees. */
export function hslHue(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
