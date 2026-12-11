// The Ghostty themes: the sixteen ANSI slots from the tokens' ansi list,
// each labelled with its palette role, plus cursor and selection colors.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const names = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];
const slotName = (i: number) => (i < 8 ? '' : 'Bright ') + names[i % 8];

const intro: Record<Variant['id'], string> = {
  dark: `# Derived from Cyclotron Light in OKLCH: neutrals re-laid on a dark lightness
# ramp, accents lifted 20 points of lightness with hue and chroma kept.`,
  light: '# An OKLCH approximation of the Atomic light palette.',
};

const theme = (v: Variant, ansi: string[]) => `# ${v.title}
${generatedNote('#')}
#
${intro[v.id]}
# Ghostty theme format; Rex imports it with client.theme.import.

background = ${v.bg}
foreground = ${v.fg}

cursor-color = ${v.accent}
cursor-text = ${v.bg}

selection-background = ${v.highlight}
selection-foreground = ${v.fg}
${v.ansiHex.map((hex, i) => `\n# ${slotName(i)} (${ansi[i]})\npalette = ${i}=${hex}\n`).join('')}`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `ghostty/cyclotron_${v.id}`, content: theme(v, t.ansi) }));
export default generate;
