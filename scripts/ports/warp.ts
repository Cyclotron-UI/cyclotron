// The Warp themes (YAML, for ~/.warp/themes): the sixteen ANSI slots from the
// tokens' ansi list, with the orange accent for Warp's own highlights.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

const block = (v: Variant, roles: string[], from: number) =>
  names.map((n, i) => `    ${n}: "${v.ansiHex[from + i]}" # ${roles[from + i]}`).join('\n');

const theme = (v: Variant, ansi: string[]) => `# ${v.title}, for Warp.
${generatedNote('#')}

name: ${v.title}
accent: "${v.accent}"
cursor: "${v.accent}"
background: "${v.bg}"
foreground: "${v.fg}"
details: ${v.id === 'dark' ? 'darker' : 'lighter'}
terminal_colors:
  normal:
${block(v, ansi, 0)}
  bright:
${block(v, ansi, 8)}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `warp/cyclotron_${v.id}.yaml`, content: theme(v, t.ansi) }));
export default generate;
