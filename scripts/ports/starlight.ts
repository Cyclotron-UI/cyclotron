// The Starlight theme: Starlight's accent and gray custom properties in the
// Cyclotron palette. Starlight's dark scale runs from white (headings) down
// to black (the page); its light scale inverts it, so white is the darkest
// text and black the paper. Steps between two palette roles are mixed in
// OKLab (lib/mix.ts).

import { mix } from '../lib/mix.ts';
import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const scale = (v: Variant, other: Variant): [string, string][] => [
  ['accent-low', mix(v.bg, v.accent, 0.25)],
  ['accent', v.accent],
  ['accent-high', mix(v.accent, v.fg, 0.55)],
  // Headings sit a step past fg, toward the other variant's paper or ink.
  ['white', mix(v.fg, other.bg, 0.5)],
  ['gray-1', v.fg],
  ['gray-2', v.dim],
  ['gray-3', v.muted],
  ['gray-4', mix(v.muted, v.highlight, 0.5)],
  ['gray-5', v.highlight],
  ['gray-6', v.surface],
  ...(v.id === 'light' ? ([['gray-7', mix(v.surface, v.bg, 0.5)]] as [string, string][]) : []),
  ['black', v.bg],
];

const block = (selector: string, v: Variant, other: Variant) =>
  `${selector} {\n${scale(v, other)
    .map(([k, hex]) => `  --sl-color-${k}: ${hex};`)
    .join('\n')}\n}`;

const generate: Generator = (t) => {
  const [dark, light] = variants(t);
  return [
    {
      path: 'starlight/cyclotron.css',
      content: `/* Cyclotron for Starlight: the accent and gray scales.
${generatedNote(' *')}
 *
 * Add to customCss in astro.config.mjs. Starlight switches between the two
 * blocks with its theme picker and the system appearance.
 */

/* Dark */
${block(':root', dark, light)}

/* Light */
${block(":root[data-theme='light']", light, dark)}
`,
    },
  ];
};
export default generate;
