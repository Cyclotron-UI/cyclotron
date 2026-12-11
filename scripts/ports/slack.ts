// The Slack themes: a legacy theme string per variant, ten comma-separated
// hexes that Preferences → Appearance → Custom theme → Import theme accepts.
// The file is the bare string, so it can go straight to the clipboard.
//
// Order: column background, menu hover, active item, active item text,
// hover item, text, presence, mention badge, top nav background, top nav text.

import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) =>
  [v.surface, v.highlight, v.accent, v.bg, v.highlight, v.fg, v.added, v.error, v.bg, v.fg]
    .map((hex) => hex.toUpperCase())
    .join(',');

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `slack/cyclotron-${v.id}.txt`, content: theme(v) + '\n' }));
export default generate;
