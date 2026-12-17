// The Slack themes: a theme string per variant, the four comma-separated
// hexes that Preferences → Appearance → Custom theme → Import theme accepts
// and Share produces. The file is the bare string, so it can go straight to
// the clipboard.
//
// Order: system navigation, selected items, presence indication, notifications.

import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) => [v.surface, v.accent, v.added, v.error].map((hex) => hex.toUpperCase()).join(',');

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `slack/cyclotron-${v.id}.txt`, content: theme(v) + '\n' }));
export default generate;
