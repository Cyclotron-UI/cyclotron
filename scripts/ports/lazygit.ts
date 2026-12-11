// The lazygit theme: one config file for LG_CONFIG_FILE to merge over the
// user's own. gui.theme holds the dark variant and gui.lightTheme overrides
// it on light backgrounds (lazygit 0.66 or later; older versions read only
// gui.theme and stay dark). The focused border carries the orange accent,
// the selected line sits on the selection highlight.

import { generatedNote, indent } from '../lib/text.ts';
import { variant, type Generator, type Variant } from '../lib/tokens.ts';

const colors = (v: Variant) => `activeBorderColor:
  - "${v.accent}"
  - bold
inactiveBorderColor:
  - "${v.border}"
searchingActiveBorderColor:
  - "${v.currentMatch}"
  - bold
optionsTextColor:
  - "${v.func}"
selectedLineBgColor:
  - "${v.highlight}"
inactiveViewSelectedLineBgColor:
  - "${v.surface}"
cherryPickedCommitFgColor:
  - "${v.bg}"
cherryPickedCommitBgColor:
  - "${v.teal}"
markedBaseCommitFgColor:
  - "${v.bg}"
markedBaseCommitBgColor:
  - "${v.yellow}"
unstagedChangesColor:
  - "${v.removed}"
defaultFgColor:
  - "${v.fg}"
`;

const config = (
  dark: Variant,
  light: Variant,
) => `# Cyclotron for lazygit: dark in gui.theme, light overrides in gui.lightTheme.
${generatedNote('#')}
#
# Merge it over your own config:
#   LG_CONFIG_FILE="$(lazygit --print-config-dir)/config.yml,$(lazygit --print-config-dir)/cyclotron.yml"

gui:
  theme:
${indent(colors(dark), 4)}  lightTheme:
${indent(colors(light), 4)}`;

const generate: Generator = (t) => [
  { path: 'lazygit/cyclotron.yml', content: config(variant(t, 'dark'), variant(t, 'light')) },
];
export default generate;
