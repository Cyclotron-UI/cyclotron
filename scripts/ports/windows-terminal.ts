// The Windows Terminal color schemes: both variants in one JSON file whose
// "schemes" array goes into settings.json. JSON has no comments, so the file
// carries no generated notice.

import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const names = ['black', 'red', 'green', 'yellow', 'blue', 'purple', 'cyan', 'white'];
const Cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const scheme = (v: Variant) => ({
  name: v.title,
  background: v.bg,
  foreground: v.fg,
  cursorColor: v.accent,
  selectionBackground: v.highlight,
  ...Object.fromEntries(names.map((n, i) => [n, v.ansiHex[i]])),
  ...Object.fromEntries(names.map((n, i) => [`bright${Cap(n)}`, v.ansiHex[8 + i]])),
});

const generate: Generator = (t) => [
  {
    path: 'windows-terminal/cyclotron.json',
    content: JSON.stringify({ schemes: variants(t).map(scheme) }, null, 2) + '\n',
  },
];
export default generate;
