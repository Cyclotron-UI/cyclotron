// The tmux themes: status line, borders and messages for one variant, for
// tmux.conf to source when it should pin Cyclotron rather than follow the
// terminal's own palette.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) => `# ${v.title}
${generatedNote('#')}
#
# Pins this palette instead of following the terminal theme. Source it after
# tmux.conf:
#   source-file ~/.config/tmux/themes/cyclotron_${v.id}.tmux

# Status line colors (see tmux.conf)
set -g @accent "${v.accent}"
set -g @dim    "${v.dim}"
set -g @warn   "${v.warning}"
set -g @mode   "${v.purple}"
set -g @track  "${v.green}"
set -g @date   "${v.yellow}"
set -g @host   "${v.purple}"

# Bar background (the base01 surface)
set -g status-style "bg=${v.surface},fg=${v.fg}"

set -g pane-border-style "fg=${v.border}"
set -g pane-active-border-style "fg=${v.accent}"

set -g message-style "bg=${v.highlight},fg=${v.fg},bold"
set -g message-command-style "bg=${v.highlight},fg=${v.fg}"

set -g mode-style "fg=${v.accent},reverse"

set -g clock-mode-color "${v.accent}"
`;

const generate: Generator = (t) => variants(t).map((v) => ({ path: `tmux/cyclotron_${v.id}.tmux`, content: theme(v) }));
export default generate;
