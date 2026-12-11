// The Xresources port: foreground, background, cursor and the sixteen ANSI
// slots from the tokens' ansi list, for xterm, URxvt, st and anything else
// that reads X resources. One file per variant.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
const slotName = (i: number) => (i < 8 ? '' : 'bright ') + names[i % 8];

const theme = (v: Variant, ansi: string[]) => `! ${v.title}, for X resources.
${generatedNote('!')}
!
! Merge with: xrdb -merge ~/.config/X11/cyclotron-${v.id}.Xresources

*.foreground: ${v.fg}
*.background: ${v.bg}
*.cursorColor: ${v.accent}
*.pointerColorForeground: ${v.fg}
*.pointerColorBackground: ${v.bg}
*.highlightColor: ${v.highlight}
*.highlightTextColor: ${v.fg}
${v.ansiHex.map((hex, i) => `\n! ${slotName(i)} (${ansi[i]})\n*.color${i}: ${hex}`).join('')}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `xresources/cyclotron-${v.id}.Xresources`, content: theme(v, t.ansi) }));
export default generate;
