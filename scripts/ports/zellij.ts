// The Zellij themes (cyclotron.kdl): both variants in one file. Each UI
// element is a style block of a base color, a background and four emphases.
// Blocks are written flush-left here and indented into place by `indent`.

import { comment, generatedNote, indent } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

/** One style block: base, background, then emphasis_0–3. */
const block = (name: string, [base, background, ...emphases]: string[], note = '') => {
  const fields = [
    `base "${base}"`,
    `background "${background}"`,
    ...emphases.map((e, i) => `emphasis_${i} "${e}"`),
  ].join('\n');
  return `${note && comment('//', note) + '\n'}${name} {
${indent(fields, 4)}
}`;
};

const theme = (v: Variant) => {
  // The common text emphases: accent, function teal, green, red.
  const text = [v.accent, v.func, v.green, v.red];
  const blocks = [
    block('text_unselected', [v.fg, v.bg, ...text], 'fg on bg'),
    block('text_selected', [v.fg, v.highlight, ...text], 'fg on the selection background'),
    block(
      'ribbon_selected',
      [v.bg, v.accent, v.bg, v.bg, v.bg, v.bg],
      `The active mode / tab chip: knockout text on the solid accent. Every
hue sits too close to the accent to read on it, so the emphases
knock out too.`,
    ),
    block(
      'ribbon_unselected',
      [v.fg, v.border, v.accent, v.border, v.teal, v.amber],
      `Inactive chips sit on the border tone. emphasis_1 doubles as the
hovered-chip background (with base as its text), so it stays a
background tone rather than the fg the other emphases use.`,
    ),
    block('table_title', [v.accent, v.bg, ...text]),
    block('table_cell_selected', [v.fg, v.highlight, ...text]),
    block('table_cell_unselected', [v.fg, v.bg, ...text]),
    block('list_selected', [v.fg, v.highlight, ...text]),
    block('list_unselected', [v.fg, v.bg, ...text]),
    block('frame_unselected', [v.border, v.bg, v.orange, v.teal, v.red, v.purple]),
    block('frame_selected', [v.accent, v.bg, v.blue, v.teal, v.red, v.purple]),
    block('frame_highlight', [v.blue, v.bg, v.red, v.blue, v.blue, v.blue]),
    block('exit_code_success', [v.green, v.bg, v.teal, v.bg, v.purple, v.red]),
    block('exit_code_error', [v.red, v.bg, v.amber, v.bg, v.orange, v.purple]),
  ];
  const players = [v.purple, v.teal, v.orange, v.red, v.green, v.amber, v.yellow, v.blue, v.dim, v.border];
  const multiplayer = players.map((p, i) => `player_${i + 1} "${p}"`).join('\n');
  return `// ${v.title}
cyclotron-${v.id} {
${indent(blocks.join('\n\n'), 4)}

    multiplayer_user_colors {
${indent(multiplayer, 8)}
    }
}`;
};

const generate: Generator = (t) => [
  {
    path: 'zellij/cyclotron.kdl',
    content: `// The Cyclotron Dark and Cyclotron Light themes.
${generatedNote('//')}
//
// Roles match the Neovim colorscheme. The focused border carries the accent
// (it is also the cursor color), and the transient states (search, rename)
// get the blue (ANSI 4 and 12).

themes {
${indent(variants(t).map(theme).join('\n\n'), 4)}
}
`,
  },
];
export default generate;
