// The Telegram Desktop themes: a .tdesktop-theme per variant, which is a zip
// of colors.tdesktop-theme and a chat background (tiled.png, one flat tile).
//
// Telegram Desktop fills any key a theme leaves out from its default *day*
// palette, so a dark theme has to set all of them. telegram-palette.json
// lists every key with Telegram's own day and night values; this generator
// remaps each onto Cyclotron, using the day values for the light theme and
// the night values for the dark one:
//
//   - Neutrals land on the bg → fg ramp at the same relative lightness they
//     had between Telegram's window background and window text.
//   - Colors keep their hue family (Telegram blue becomes the orange accent;
//     greens stay green, reds red) at the role's chroma, shifted by how much
//     lighter or darker they were than Telegram's link color.
//   - References to other keys stay references, so they follow the remap.
//
// A short list of overrides then pins the surfaces and text that carry the
// look: the window, bubbles, the accent and text drawn on it.

import { deflateSync, crc32 } from 'node:zlib';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { oklch, oklchHex } from '../../src/lib/oklch.ts';
import { mix } from '../lib/mix.ts';
import { generatedNote } from '../lib/text.ts';
import { rgb, variants, type Generator, type Role, type Variant } from '../lib/tokens.ts';

type Row = [key: string, day: string, night: string | null];
const { keys } = JSON.parse(readFileSync(join(import.meta.dirname, 'telegram-palette.json'), 'utf8')) as {
  keys: Row[];
};

const isHex = (v: string) => v.startsWith('#');
const day = new Map(keys.map(([k, d]) => [k, d]));
const night = new Map(keys.map(([k, d, n]) => [k, n ?? d]));

/** Follows references to a hex in one of Telegram's palettes. */
const resolve = (palette: Map<string, string>, key: string): string => {
  let v = palette.get(key)!;
  for (let i = 0; !isHex(v) && i < 20; i++) v = palette.get(v)!;
  return v;
};

/** Pulls `hex` into sRGB by easing chroma off at a fixed lightness and hue. */
const fit = (l: number, c: number, h: number) => {
  for (let chroma = c; chroma >= 0; chroma -= 0.002) {
    const out = oklchHex({ l, c: chroma, h });
    if (out) return out;
  }
  return oklchHex({ l, c: 0, h })!;
};

const neutralRamp: Role[] = ['bg', 'surface', 'border', 'highlight', 'muted', 'dim', 'fg'];

/** Hue families, by OKLCH hue of the source color. `accent` takes Telegram's brand blue. */
const family = (h: number, faithful: boolean): Role | 'accent' => {
  if (h < 40 || h >= 345) return 'red';
  if (h < 62) return 'orange';
  if (h < 90) return 'amber';
  if (h < 120) return 'yellow';
  if (h < 175) return 'green';
  if (h < 210) return 'teal';
  if (h < 275) return faithful ? 'blue' : 'accent';
  if (h < 320) return 'purple';
  return 'pink';
};

function remapper(v: Variant, source: Map<string, string>) {
  const L = (key: string) => oklch(resolve(source, key)).l;
  const srcBg = L('windowBg');
  const srcFg = L('windowFg');
  const srcLink = L('windowActiveTextFg');
  const lightness = (r: Role) => oklch(v[r]).l;
  const stops = neutralRamp.map((r) => (lightness(r) - lightness('bg')) / (lightness('fg') - lightness('bg')));
  const toward = v.id === 'dark' ? '#000000' : '#ffffff';
  const away = v.id === 'dark' ? '#ffffff' : '#000000';

  /** A point on the bg → fg ramp; past either end it runs on toward black or white. */
  const neutral = (t: number) => {
    if (t <= 0) return mix(v.bg, toward, Math.min(1, -t));
    if (t >= 1) return mix(v.fg, away, Math.min(1, t - 1));
    const i = stops.findIndex((s, n) => t <= stops[n + 1]!);
    const [a, b] = [stops[i]!, stops[i + 1]!];
    return mix(v[neutralRamp[i]!], v[neutralRamp[i + 1]!], b === a ? 0 : (t - a) / (b - a));
  };

  return (key: string, hex: string) => {
    const body = hex.slice(0, 7);
    const a = hex.slice(7);
    // Translucent black and white are shades and highlights over whatever is below.
    if (a && (body === '#000000' || body === '#ffffff')) return hex;
    const c = oklch(body);
    if (c.c < 0.05) return neutral((c.l - srcBg) / (srcFg - srcBg)) + a;
    let fam = family(c.h, /Peer\d|Userpic|msgFile\dBg/.test(key));
    // Telegram's day theme draws outgoing bubbles and their marks in green;
    // here those bubbles carry the accent, so their marks do too.
    if (v.id === 'light' && fam === 'green' && /Out/.test(key)) fam = 'accent';
    const role = oklch(fam === 'accent' ? v.accent : v[fam]);
    const l = Math.max(8, Math.min(97, role.l + (c.l - srcLink)));
    return fit(l, role.c * Math.max(0.35, Math.min(1, c.c / 0.13)), role.h) + a;
  };
}

/** Keys pinned to the palette, over the remap. */
const overrides = (v: Variant): Record<string, string> => {
  const inBubble = mix(v.surface, v.border, 0.5);
  const outBubble = mix(v.surface, v.accent, v.id === 'dark' ? 0.16 : 0.13);
  return {
    windowBg: v.bg,
    windowFg: v.fg,
    windowBgOver: v.surface,
    windowBgRipple: v.highlight,
    windowFgOver: v.fg,
    windowSubTextFg: v.muted,
    windowSubTextFgOver: v.dim,
    windowBoldFg: v.fg,
    windowBoldFgOver: v.fg,
    windowBgActive: v.accent,
    windowFgActive: v.bg,
    windowActiveTextFg: v.accent,
    windowShadowFgFallback: v.surface,
    activeButtonBg: v.accent,
    activeButtonFg: v.bg,
    activeButtonFgOver: v.bg,
    activeLineFg: v.accent,
    activeLineFgError: v.error,
    lightButtonBg: v.bg,
    lightButtonFg: v.accent,
    menuBg: v.surface,
    menuBgOver: v.highlight,
    menuIconFg: v.muted,
    menuIconFgOver: v.dim,
    menuSeparatorFg: v.border,
    placeholderFg: v.muted,
    titleBg: v.surface,
    titleBgActive: v.surface,
    titleFg: v.muted,
    titleFgActive: v.dim,
    boxBg: v.bg,
    dialogsBg: v.bg,
    dialogsNameFg: v.fg,
    dialogsTextFg: v.muted,
    dialogsDateFg: v.muted,
    dialogsUnreadBg: v.accent,
    dialogsUnreadFg: v.bg,
    dialogsUnreadBgMuted: v.muted,
    dialogsBgActive: v.highlight,
    dialogsNameFgActive: v.fg,
    dialogsTextFgActive: v.dim,
    dialogsDateFgActive: v.dim,
    dialogsTextFgServiceActive: v.accent,
    dialogsDraftFg: v.error,
    sideBarBg: v.surface,
    sideBarBgActive: v.highlight,
    sideBarTextFg: v.muted,
    sideBarTextFgActive: v.accent,
    sideBarIconFg: v.muted,
    sideBarIconFgActive: v.accent,
    sideBarBadgeBg: v.accent,
    sideBarBadgeFg: v.bg,
    historyTextInFg: v.fg,
    historyTextOutFg: v.fg,
    historyLinkInFg: v.teal,
    historyLinkOutFg: v.teal,
    historyComposeAreaBg: v.bg,
    historyComposeAreaFgService: v.muted,
    historyUnreadBarBg: v.surface,
    historyUnreadBarFg: v.accent,
    historyUnreadBarBorder: v.border,
    msgInBg: inBubble,
    msgOutBg: outBubble,
    msgInBgSelected: mix(inBubble, v.accent, 0.22),
    msgOutBgSelected: mix(outBubble, v.accent, 0.22),
    msgInDateFg: mix(v.muted, v.dim, 0.3),
    msgOutDateFg: mix(v.muted, v.dim, 0.3),
    msgFileInBg: v.accent,
    msgFileOutBg: v.accent,
    msgInServiceFg: v.accent,
    msgOutServiceFg: v.accent,
    msgInShadow: v.border,
    msgOutShadow: v.border,
    msgServiceBg: v.id === 'dark' ? `${v.surface}d0` : `${v.dim}80`,
    msgServiceFg: v.id === 'dark' ? v.dim : v.bg,
    scrollBarBg: `${v.muted}7a`,
    scrollBarBgOver: `${v.muted}bc`,
    scrollBg: `${v.muted}1a`,
    scrollBgOver: `${v.muted}2c`,
    mediaviewFileBg: v.surface,
    mediaviewMenuBg: v.surface,
    mediaviewMenuBgOver: v.highlight,
    mediaviewMenuFg: v.fg,
    mediaviewSaveMsgBg: v.surface,
    mediaviewSaveMsgFg: v.fg,
    mediaviewTextLinkFg: v.teal,
    mediaviewCaptionFg: v.fg,
  };
};

/** Text drawn on the accent: Telegram's night palette writes it as opaque white. */
const onAccent = /ButtonFg|UnreadFg|IconFg$|CheckFg|CounterFg|BadgeFg/;

const colors = (v: Variant) => {
  const source = v.id === 'dark' ? night : day;
  const remap = remapper(v, source);
  const pinned = overrides(v);
  for (const k of Object.keys(pinned)) if (!day.has(k)) throw new Error(`telegram: unknown key ${k}`);
  const lines = keys.map(([k]) => {
    const raw = source.get(k)!;
    let out: string;
    if (k in pinned) out = pinned[k]!;
    else if (!isHex(raw)) out = raw;
    else if (v.id === 'dark' && raw === '#ffffff' && onAccent.test(k)) out = 'windowFgActive';
    else out = remap(k, raw);
    return `${k}: ${out};`;
  });
  return `// ${v.title}, for Telegram Desktop.
${generatedNote('//')}

${lines.join('\n')}
`;
};

// ---- A one-color PNG for the chat background --------------------------------

const chunk = (type: string, data: Buffer) => {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])) >>> 0, 0);
  return Buffer.concat([head, data, crc]);
};

/** An 8×8 PNG of one color: Telegram tiles it over the chat area. */
const tile = (hex: string, size = 8) => {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 2, 0, 0, 0], 8); // 8-bit RGB, no interlace
  const row = Buffer.from([0, ...Array.from({ length: size }, () => rgb(hex)).flat()]);
  return new Uint8Array(
    Buffer.concat([
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      chunk('IHDR', header),
      chunk('IDAT', deflateSync(Buffer.concat(Array.from({ length: size }, () => row)))),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  );
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({
    path: `telegram/cyclotron-${v.id}.tdesktop-theme`,
    archive: [
      { path: 'colors.tdesktop-theme', content: colors(v) },
      { path: 'tiled.png', content: tile(v.bg) },
    ],
  }));
export default generate;
