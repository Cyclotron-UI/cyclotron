// The btop++ themes: the full theme[...] key set per variant. Boxes take the
// category hues, meters run from the background tint up to the accent, and
// the gauges that mean "more is worse" (CPU, temperature, used memory) climb
// from green through yellow to red.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) => {
  const keys: [string, string][] = [
    ['main_bg', v.bg],
    ['main_fg', v.fg],
    ['title', v.fg],
    ['hi_fg', v.accent],
    ['selected_bg', v.highlight],
    ['selected_fg', v.fg],
    ['inactive_fg', v.muted],
    ['graph_text', v.dim],
    ['meter_bg', v.highlight],
    ['proc_misc', v.func],
    ['cpu_box', v.orange],
    ['mem_box', v.green],
    ['net_box', v.purple],
    ['proc_box', v.blue],
    ['div_line', v.border],
    ['temp_start', v.green],
    ['temp_mid', v.yellow],
    ['temp_end', v.red],
    ['cpu_start', v.green],
    ['cpu_mid', v.yellow],
    ['cpu_end', v.red],
    ['free_start', v.diff.add],
    ['free_mid', v.green],
    ['free_end', v.teal],
    ['cached_start', v.diff.change],
    ['cached_mid', v.blue],
    ['cached_end', v.teal],
    ['available_start', v.diag.warn],
    ['available_mid', v.amber],
    ['available_end', v.yellow],
    ['used_start', v.diff.delete],
    ['used_mid', v.orange],
    ['used_end', v.red],
    ['download_start', v.diff.change],
    ['download_mid', v.blue],
    ['download_end', v.teal],
    ['upload_start', v.diag.error],
    ['upload_mid', v.purple],
    ['upload_end', v.pink],
    ['process_start', v.green],
    ['process_mid', v.yellow],
    ['process_end', v.red],
    ['proc_pause_bg', v.diag.warn],
    ['proc_follow_bg', v.diff.change],
    ['proc_banner_bg', v.surface],
    ['proc_banner_fg', v.fg],
    ['followed_bg', v.diff.change],
    ['followed_fg', v.fg],
  ];
  return `# ${v.title}, for btop++.
${generatedNote('#')}

${keys.map(([k, hex]) => `theme[${k}]="${hex}"`).join('\n')}
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `btop/cyclotron-${v.id}.theme`, content: theme(v) }));
export default generate;
