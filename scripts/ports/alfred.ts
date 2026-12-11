// The Alfred themes: an .alfredappearance file per variant, the JSON Alfred
// exports from Appearance → Export. Colors are #RRGGBBAA. The selected result
// sits on the selection highlight with its title in the orange accent.
// JSON has no comments, so the generated notice goes in "credit".

import { generatedBy } from '../lib/text.ts';
import { alpha, variants, type Generator, type Variant } from '../lib/tokens.ts';

const solid = (hex: string) => alpha(hex, 1).toUpperCase();
const text = (size: number, color: string, colorSelected: string) => ({
  size,
  colorSelected: solid(colorSelected),
  font: 'System Light',
  color: solid(color),
});

const theme = (v: Variant) => ({
  alfredtheme: {
    result: {
      textSpacing: 6,
      subtext: text(12, v.muted, v.dim),
      shortcut: text(14, v.muted, v.dim),
      backgroundSelected: solid(v.highlight),
      text: text(20, v.fg, v.accent),
      iconPaddingHorizontal: 8,
      roundness: 8,
      paddingVertical: 6,
      iconSize: 38,
    },
    search: {
      backgroundSelected: solid(v.highlight),
      paddingHorizontal: 8,
      spacing: 10,
      text: text(30, v.fg, v.fg),
      background: alpha(v.bg, 0).toUpperCase(),
      roundness: 8,
      paddingVertical: 6,
    },
    window: {
      color: solid(v.bg),
      paddingHorizontal: 10,
      width: 620,
      borderPadding: 0,
      borderColor: solid(v.border),
      blur: 0,
      roundness: 12,
      paddingVertical: 10,
    },
    credit: generatedBy,
    separator: { color: solid(v.border), thickness: 1 },
    scrollbar: { color: solid(v.border), thickness: 2 },
    name: v.title,
  },
});

const generate: Generator = (t) =>
  variants(t).map((v) => ({
    path: `alfred/cyclotron-${v.id}.alfredappearance`,
    content: JSON.stringify(theme(v), null, 2) + '\n',
  }));
export default generate;
