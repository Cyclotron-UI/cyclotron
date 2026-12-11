// The bat themes: the shared TextMate theme (lib/tmtheme.ts), one per variant.

import { tmTheme } from '../lib/tmtheme.ts';
import { variants, type Generator } from '../lib/tokens.ts';

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `bat/cyclotron-${v.id}.tmTheme`, content: tmTheme(v) }));
export default generate;
