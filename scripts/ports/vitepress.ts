// The VitePress theme: the default theme's --vp-c-* colors in the Cyclotron
// palette, light on :root and dark on .dark. Brand is the orange accent;
// tip, warning, danger, important and note take the diagnostic roles.

import { mix } from '../lib/mix.ts';
import { generatedNote } from '../lib/text.ts';
import { alpha, variants, type Generator, type Variant } from '../lib/tokens.ts';

const vars = (v: Variant): [string, string][] => {
  // A status family: the text color, its hover step, the solid fill, and a
  // translucent background.
  const family = (name: string, hex: string): [string, string][] => [
    [`--vp-c-${name}-1`, hex],
    [`--vp-c-${name}-2`, mix(hex, v.fg, 0.25)],
    [`--vp-c-${name}-3`, hex],
    [`--vp-c-${name}-soft`, alpha(hex, 0.14)],
  ];
  return [
    ['--vp-c-bg', v.bg],
    ['--vp-c-bg-alt', v.surface],
    ['--vp-c-bg-elv', v.bg],
    ['--vp-c-bg-soft', v.surface],
    ['--vp-c-border', v.highlight],
    ['--vp-c-divider', v.border],
    ['--vp-c-gutter', v.border],
    ['--vp-c-text-1', v.fg],
    ['--vp-c-text-2', v.dim],
    ['--vp-c-text-3', v.muted],
    ['--vp-c-default-1', v.highlight],
    ['--vp-c-default-2', v.border],
    ['--vp-c-default-3', v.surface],
    ['--vp-c-default-soft', alpha(v.muted, 0.14)],
    ...family('brand', v.accent),
    ...family('tip', v.teal),
    ...family('note', v.info),
    ...family('important', v.purple),
    ...family('warning', v.warning),
    ...family('danger', v.error),
    ['--vp-button-brand-text', v.bg],
    ['--vp-button-brand-hover-text', v.bg],
    ['--vp-button-brand-active-text', v.bg],
    ['--vp-code-block-bg', v.surface],
    ['--vp-code-bg', v.surface],
    ['--vp-code-color', v.fg],
  ];
};

const block = (selector: string, v: Variant) =>
  `${selector} {\n${vars(v)
    .map(([k, val]) => `  ${k}: ${val};`)
    .join('\n')}\n}`;

const generate: Generator = (t) => {
  const [dark, light] = variants(t);
  return [
    {
      path: 'vitepress/cyclotron.css',
      content: `/* Cyclotron for the VitePress default theme.
${generatedNote(' *')}
 *
 * Import it from .vitepress/theme/index.ts after the default theme.
 */

${block(':root', light)}

${block('.dark', dark)}
`,
    },
  ];
};
export default generate;
