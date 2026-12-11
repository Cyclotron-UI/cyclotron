// The fzf themes: --color options per variant, in a file for
// FZF_DEFAULT_OPTS_FILE (fzf 0.47 or later). Matches carry the orange
// accent, the current line sits on the selection highlight. The file holds
// only options, since fzf reads it as shell words and has no comment syntax.

import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) => {
  const colors: [string, string][] = [
    ['fg', v.fg],
    ['bg', v.bg],
    ['hl', v.accent],
    ['fg+', v.fg],
    ['bg+', v.highlight],
    ['hl+', v.accent],
    ['gutter', v.bg],
    ['selected-bg', v.surface],
    ['query', v.fg],
    ['prompt', v.func],
    ['pointer', v.accent],
    ['marker', v.added],
    ['spinner', v.func],
    ['info', v.muted],
    ['header', v.dim],
    ['label', v.dim],
    ['border', v.border],
    ['separator', v.border],
    ['scrollbar', v.border],
  ];
  return colors.map(([k, hex]) => `--color=${k}:${hex}`).join('\n') + '\n';
};

const generate: Generator = (t) => variants(t).map((v) => ({ path: `fzf/cyclotron-${v.id}.fzfrc`, content: theme(v) }));
export default generate;
