// The WezTerm color schemes (TOML): the sixteen ANSI slots from the tokens'
// ansi list, plus cursor, selection, split and tab bar colors.

import { generatedBy, generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const list = (hexes: string[]) => `[${hexes.map((h) => `"${h}"`).join(', ')}]`;

const theme = (v: Variant, ansi: string[]) => `# ${v.title}, for WezTerm.
${generatedNote('#')}

[colors]
foreground = "${v.fg}"
background = "${v.bg}"

cursor_bg = "${v.accent}"
cursor_fg = "${v.bg}"
cursor_border = "${v.accent}"
compose_cursor = "${v.amber}"

selection_fg = "${v.fg}"
selection_bg = "${v.highlight}"

scrollbar_thumb = "${v.highlight}"
split = "${v.border}"
visual_bell = "${v.surface}"

# ${ansi.slice(0, 8).join(', ')}
ansi = ${list(v.ansiHex.slice(0, 8))}
# ${ansi.slice(8).join(', ')}
brights = ${list(v.ansiHex.slice(8))}

[colors.tab_bar]
background = "${v.surface}"
inactive_tab_edge = "${v.border}"

[colors.tab_bar.active_tab]
bg_color = "${v.bg}"
fg_color = "${v.fg}"

[colors.tab_bar.inactive_tab]
bg_color = "${v.surface}"
fg_color = "${v.muted}"

[colors.tab_bar.inactive_tab_hover]
bg_color = "${v.highlight}"
fg_color = "${v.fg}"

[colors.tab_bar.new_tab]
bg_color = "${v.surface}"
fg_color = "${v.muted}"

[colors.tab_bar.new_tab_hover]
bg_color = "${v.highlight}"
fg_color = "${v.fg}"

[metadata]
name = "${v.title}"
author = "${generatedBy}"
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `wezterm/cyclotron-${v.id}.toml`, content: theme(v, t.ansi) }));
export default generate;
