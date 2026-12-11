// The Obsidian snippet: one CSS file for <vault>/.obsidian/snippets that
// recolors both of Obsidian's own modes, so "Adapt to system" switches
// between Cyclotron Light and Dark. It sets the documented foundation
// variables (the base ramp, the named colors, the accent) and the ones
// Obsidian derives from them that a theme usually tunes: backgrounds, text,
// links, headings and code syntax with the Neovim roles.
//
// The selectors are body.theme-dark and body.theme-light, one step more
// specific than app.css, so the snippet wins without !important.

import { oklch, oklchHex } from '../../src/lib/oklch.ts';
import { generatedNote } from '../lib/text.ts';
import { rgb, variants, type Generator, type Variant } from '../lib/tokens.ts';

/** A step `t` of the way from `a` to `b` in OKLCH. */
const mix = (a: string, b: string, t: number) => {
  const [x, y] = [oklch(a), oklch(b)];
  const dh = ((y.h - x.h + 540) % 360) - 180;
  const hex = oklchHex({ l: x.l + (y.l - x.l) * t, c: x.c + (y.c - x.c) * t, h: (x.h + dh * t + 360) % 360 });
  if (!hex) throw new Error(`obsidian: mix of ${a} and ${b} is out of gamut`);
  return hex;
};

/**
 * The accent shifted `dl` points of OKLCH lightness, for hover shades, with
 * chroma eased off until it fits in sRGB.
 */
const shift = (hex: string, dl: number) => {
  const c = oklch(hex);
  for (let chroma = c.c; chroma > 0; chroma -= 0.002) {
    const out = oklchHex({ ...c, l: c.l + dl, c: chroma });
    if (out) return out;
  }
  throw new Error(`obsidian: ${hex} shifted by ${dl} is out of gamut`);
};

/** Obsidian's color names → palette roles. */
const named: [string, keyof Variant][] = [
  ['red', 'red'],
  ['orange', 'orange'],
  ['yellow', 'yellow'],
  ['green', 'green'],
  ['cyan', 'teal'],
  ['blue', 'blue'],
  ['purple', 'purple'],
  ['pink', 'pink'],
];

const block = (v: Variant) => {
  // Hover shades move away from the background: lighter in dark, darker in light.
  const away = v.id === 'dark' ? 1 : -1;
  const vars: [string, string][] = [
    // The base ramp, from the page background (00) to body text (100).
    ['color-base-00', v.bg],
    ['color-base-05', mix(v.bg, v.surface, 0.5)],
    ['color-base-10', v.surface],
    ['color-base-20', v.surface],
    ['color-base-25', mix(v.surface, v.border, 0.5)],
    ['color-base-30', v.border],
    ['color-base-35', v.highlight],
    ['color-base-40', mix(v.highlight, v.muted, 0.4)],
    ['color-base-50', v.muted],
    ['color-base-60', mix(v.muted, v.dim, 0.5)],
    ['color-base-70', v.dim],
    ['color-base-100', v.fg],
    ...named.flatMap(([n, r]): [string, string][] => [
      [`color-${n}`, v[r] as string],
      [`color-${n}-rgb`, rgb(v[r] as string).join(', ')],
    ]),

    // The accent: the cursor orange, with hover shades.
    ['color-accent', v.accent],
    ['color-accent-1', shift(v.accent, 4 * away)],
    ['color-accent-2', shift(v.accent, 8 * away)],
    ['interactive-accent', v.accent],
    ['interactive-accent-hover', shift(v.accent, 4 * away)],
    ['text-accent', v.accent],
    ['text-accent-hover', shift(v.accent, 4 * away)],
    ['text-on-accent', v.bg],
    ['text-on-accent-inverted', v.bg],
    ['caret-color', v.accent],

    // Surfaces and text
    ['background-primary', v.bg],
    ['background-primary-alt', v.surface],
    ['background-secondary', v.surface],
    ['background-secondary-alt', v.highlight],
    ['background-modifier-border', v.border],
    ['background-modifier-border-hover', v.highlight],
    ['background-modifier-border-focus', v.accent],
    ['text-normal', v.fg],
    ['text-muted', v.dim],
    ['text-faint', v.muted],
    ['text-error', v.error],
    ['text-warning', v.warning],
    ['text-success', v.added],
    ['text-selection', v.highlight],
    ['text-highlight-bg', v.diag.warn],

    // Headings and links
    ['h1-color', v.orange],
    ['h2-color', v.fg],
    ['h3-color', v.fg],
    ['h4-color', v.fg],
    ['h5-color', v.dim],
    ['h6-color', v.dim],
    ['link-color', v.teal],
    ['link-color-hover', v.func],
    ['link-external-color', v.blue],
    ['link-external-color-hover', v.blue],
    ['link-unresolved-color', v.muted],

    // Code blocks, with the Neovim syntax roles
    ['code-background', v.surface],
    ['code-normal', v.fg],
    ['code-comment', v.comment],
    ['code-keyword', v.keyword],
    ['code-function', v.func],
    ['code-string', v.string],
    ['code-value', v.constant],
    ['code-property', v.fg],
    ['code-tag', v.orange],
    ['code-operator', v.punct],
    ['code-punctuation', v.punct],
    ['code-important', v.pink],
  ];
  const pad = Math.max(...vars.map(([k]) => k.length));
  return `body.theme-${v.id} {
${vars.map(([k, val]) => `  --${k}: ${''.padEnd(pad - k.length)}${val};`).join('\n')}
}`;
};

const generate: Generator = (t) => {
  const [dark, light] = variants(t);
  const content = `/* Cyclotron for Obsidian: a CSS snippet for both of Obsidian's modes.
${generatedNote(' *')}
 *
 * Save it in <vault>/.obsidian/snippets, then turn it on under
 * Settings → Appearance → CSS snippets. With Base color scheme set to
 * "Adapt to system", Obsidian follows the macOS appearance.
 */

${block(light)}

${block(dark)}
`;
  return [{ path: 'obsidian/cyclotron.css', content }];
};
export default generate;
