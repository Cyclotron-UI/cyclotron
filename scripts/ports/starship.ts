// The Starship palettes: [palettes.cyclotron_dark] and
// [palettes.cyclotron_light]. Each names the sixteen roles and overrides the
// ANSI color names with the tokens' ansi slots, so existing styles such as
// "bold green" pick up the palette. Selecting one takes a top-level
// `palette = "cyclotron_dark"` in starship.toml.

import { generatedNote } from '../lib/text.ts';
import { roles, variants, type Generator, type Variant } from '../lib/tokens.ts';

const ansiNames = ['black', 'red', 'green', 'yellow', 'blue', 'purple', 'cyan', 'white'];
const slotName = (i: number) => (i < 8 ? '' : 'bright-') + ansiNames[i % 8];

/**
 * The ANSI names as palette entries. A name that is also a role (red, green,
 * yellow, blue, purple) is already defined above, and TOML forbids the
 * duplicate key, so it is left out when the slot holds that same role.
 */
const ansiOverrides = (v: Variant, ansi: string[]) =>
  v.ansiHex
    .map((hex, i) => {
      const name = slotName(i);
      if ((roles as readonly string[]).includes(name)) {
        if (ansi[i] !== name)
          throw new Error(`starship: ANSI ${name} is ${ansi[i]}, which clashes with the ${name} role`);
        return null;
      }
      return `${name} = "${hex}" # ${ansi[i]}`;
    })
    .filter((line) => line !== null)
    .join('\n');

const palette = (v: Variant, ansi: string[]) => `[palettes.cyclotron_${v.id}]
# Palette roles
${roles.map((r) => `${r} = "${v[r]}"`).join('\n')}
# ANSI names, from the tokens' ansi slots
${ansiOverrides(v, ansi)}
`;

const config = (vs: Variant[], ansi: string[]) => `# Cyclotron palettes for Starship.
${generatedNote('#')}
#
# Append these tables to ~/.config/starship.toml, then select one with a
# top-level line placed above every table:
#
#   palette = "cyclotron_dark"

${vs.map((v) => palette(v, ansi)).join('\n')}`;

const generate: Generator = (t) => [{ path: 'starship/cyclotron.toml', content: config(variants(t), t.ansi) }];
export default generate;
