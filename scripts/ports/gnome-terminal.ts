// The GNOME Terminal profiles: one `dconf load` file per variant, each a
// profile under a fixed UUID with the sixteen ANSI slots from the tokens'
// ansi list, the orange cursor and the selection highlight. The install
// command loads it and adds the UUID to the profile list.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

/** Fixed profile UUIDs, so reinstalling updates the same profile. */
const uuids = {
  dark: 'c1c10770-d4a0-4c0a-8c1c-10770000d4a0',
  light: 'c1c10770-11e1-4c0a-8c1c-1077000011e1',
};

const profile = (v: Variant) => `${generatedNote('#')}
#
# Load with:  dconf load /org/gnome/terminal/legacy/profiles:/ < cyclotron-${v.id}.dconf

[:${uuids[v.id]}]
visible-name='${v.title}'
use-theme-colors=false
foreground-color='${v.fg}'
background-color='${v.bg}'
palette=[${v.ansiHex.map((h) => `'${h}'`).join(', ')}]
bold-color-same-as-fg=true
bold-is-bright=false
cursor-colors-set=true
cursor-background-color='${v.accent}'
cursor-foreground-color='${v.bg}'
highlight-colors-set=true
highlight-background-color='${v.highlight}'
highlight-foreground-color='${v.fg}'
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `gnome-terminal/cyclotron-${v.id}.dconf`, content: profile(v) }));
export default generate;
