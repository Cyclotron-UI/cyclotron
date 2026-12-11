// The kitty themes: the sixteen ANSI slots from the tokens' ansi list, plus
// cursor, selection, URL, window border, tab bar and mark colors.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
const slotName = (i: number) => (i < 8 ? '' : 'bright ') + names[i % 8];

const theme = (v: Variant, ansi: string[]) => `# ${v.title}, for kitty.
${generatedNote('#')}

foreground ${v.fg}
background ${v.bg}

selection_foreground ${v.fg}
selection_background ${v.highlight}

cursor ${v.accent}
cursor_text_color ${v.bg}

url_color ${v.teal}

active_border_color ${v.accent}
inactive_border_color ${v.border}
bell_border_color ${v.warning}

tab_bar_background ${v.surface}
active_tab_foreground ${v.bg}
active_tab_background ${v.accent}
inactive_tab_foreground ${v.dim}
inactive_tab_background ${v.surface}

# Marks: search-style highlights
mark1_foreground ${v.bg}
mark1_background ${v.match}
mark2_foreground ${v.bg}
mark2_background ${v.currentMatch}
mark3_foreground ${v.bg}
mark3_background ${v.purple}
${v.ansiHex.map((hex, i) => `\n# ${slotName(i)} (${ansi[i]})\ncolor${i} ${hex}`).join('')}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `kitty/cyclotron-${v.id}.conf`, content: theme(v, t.ansi) }));
export default generate;
