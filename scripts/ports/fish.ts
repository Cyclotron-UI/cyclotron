// The fish theme: one file with [light] and [dark] sections (fish 4.3 or
// later), which fish switches between as the terminal's background changes.
// Commands in the function teal, keywords in the keyword orange, strings in
// the string green, as in the editors.

import { generatedNote } from '../lib/text.ts';
import { variant, type Generator, type Variant } from '../lib/tokens.ts';

/** fish wants hexes without the leading #. */
const h = (hex: string) => hex.slice(1);

const section = (v: Variant) => {
  const vars: [string, string][] = [
    ['fish_color_normal', h(v.fg)],
    ['fish_color_command', h(v.func)],
    ['fish_color_keyword', h(v.keyword)],
    ['fish_color_quote', h(v.string)],
    ['fish_color_redirection', h(v.preproc)],
    ['fish_color_end', h(v.punct)],
    ['fish_color_error', h(v.error)],
    ['fish_color_param', h(v.fg)],
    ['fish_color_option', h(v.dim)],
    ['fish_color_valid_path', '--underline'],
    ['fish_color_comment', `${h(v.comment)} --italics`],
    ['fish_color_operator', h(v.constant)],
    ['fish_color_escape', h(v.constant)],
    ['fish_color_autosuggestion', h(v.muted)],
    ['fish_color_selection', `--background=${h(v.highlight)}`],
    ['fish_color_search_match', `--background=${h(v.highlight)} --bold`],
    ['fish_color_history_current', `${h(v.accent)} --bold`],
    ['fish_color_cwd', h(v.teal)],
    ['fish_color_cwd_root', h(v.red)],
    ['fish_color_user', h(v.green)],
    ['fish_color_host', h(v.blue)],
    ['fish_color_host_remote', h(v.yellow)],
    ['fish_color_status', h(v.red)],
    ['fish_color_cancel', '--reverse'],
    ['fish_pager_color_progress', `${h(v.bg)} --background=${h(v.accent)}`],
    ['fish_pager_color_prefix', `${h(v.accent)} --bold`],
    ['fish_pager_color_completion', h(v.fg)],
    ['fish_pager_color_description', h(v.muted)],
    ['fish_pager_color_selected_background', `--background=${h(v.highlight)}`],
    ['fish_pager_color_selected_prefix', `${h(v.accent)} --bold`],
    ['fish_pager_color_selected_completion', h(v.fg)],
    ['fish_pager_color_selected_description', h(v.dim)],
  ];
  return `[${v.id}]
# preferred_background: ${h(v.bg)}
${vars.map(([k, val]) => `${k} ${val}`).join('\n')}
`;
};

const theme = (dark: Variant, light: Variant) => `# name: 'Cyclotron'
${generatedNote('#')}

${section(light)}
${section(dark)}`;

const generate: Generator = (t) => [
  { path: 'fish/cyclotron.theme', content: theme(variant(t, 'dark'), variant(t, 'light')) },
];
export default generate;
