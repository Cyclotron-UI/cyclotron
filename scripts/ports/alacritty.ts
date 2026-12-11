// The Alacritty themes (TOML, Alacritty 0.13 or later): the sixteen ANSI
// slots from the tokens' ansi list, plus cursor, selection, search and hint
// colors with the Neovim search roles.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

/** One table of the ANSI slots: normal (0–7) or bright (8–15). */
const ansiTable = (v: Variant, roles: string[], from: number) =>
  names.map((n, i) => `${n} = "${v.ansiHex[from + i]}" # ${roles[from + i]}`).join('\n');

const theme = (v: Variant, ansi: string[]) => `# ${v.title}, for Alacritty.
${generatedNote('#')}

[colors.primary]
background = "${v.bg}"
foreground = "${v.fg}"
dim_foreground = "${v.dim}"

[colors.cursor]
text = "${v.bg}"
cursor = "${v.accent}"

[colors.vi_mode_cursor]
text = "${v.bg}"
cursor = "${v.func}"

[colors.selection]
text = "CellForeground"
background = "${v.highlight}"

[colors.search.matches]
foreground = "${v.bg}"
background = "${v.match}"

[colors.search.focused_match]
foreground = "${v.bg}"
background = "${v.currentMatch}"

[colors.footer_bar]
foreground = "${v.fg}"
background = "${v.surface}"

[colors.hints.start]
foreground = "${v.bg}"
background = "${v.accent}"

[colors.hints.end]
foreground = "${v.bg}"
background = "${v.amber}"

[colors.line_indicator]
foreground = "None"
background = "None"

[colors.normal]
${ansiTable(v, ansi, 0)}

[colors.bright]
${ansiTable(v, ansi, 8)}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `alacritty/cyclotron-${v.id}.toml`, content: theme(v, t.ansi) }));
export default generate;
