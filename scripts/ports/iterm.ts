// The iTerm2 color presets (.itermcolors, an XML plist of sRGB components):
// the sixteen ANSI slots from the tokens' ansi list, plus the cursor,
// selection, link, badge and tab colors.

import { generatedText } from '../lib/text.ts';
import { rgb, variants, type Generator, type Variant } from '../lib/tokens.ts';

const component = (n: number) => (n / 255).toFixed(6);

/** One color entry: the key, then a dict of sRGB components. */
const color = (key: string, hex: string, alpha = 1) => {
  const [r, g, b] = rgb(hex);
  return `\t<key>${key}</key>
\t<dict>
\t\t<key>Alpha Component</key>
\t\t<real>${alpha}</real>
\t\t<key>Blue Component</key>
\t\t<real>${component(b)}</real>
\t\t<key>Color Space</key>
\t\t<string>sRGB</string>
\t\t<key>Green Component</key>
\t\t<real>${component(g)}</real>
\t\t<key>Red Component</key>
\t\t<real>${component(r)}</real>
\t</dict>`;
};

const preset = (v: Variant) => {
  const entries: [string, string, number?][] = [
    ...v.ansiHex.map((hex, i): [string, string] => [`Ansi ${i} Color`, hex]),
    ['Background Color', v.bg],
    ['Foreground Color', v.fg],
    ['Bold Color', v.fg],
    ['Cursor Color', v.accent],
    ['Cursor Text Color', v.bg],
    ['Cursor Guide Color', v.highlight, 0.5],
    ['Selection Color', v.highlight],
    ['Selected Text Color', v.fg],
    ['Link Color', v.accent],
    ['Underline Color', v.accent],
    ['Badge Color', v.accent, 0.5],
    ['Tab Color', v.surface],
  ];
  // plist keys sort alphabetically, as iTerm2 writes them.
  entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<!-- ${v.title}, for iTerm2.
${generatedText} -->
<plist version="1.0">
<dict>
${entries.map(([key, hex, a]) => color(key, hex, a)).join('\n')}
</dict>
</plist>
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `iterm/cyclotron-${v.id}.itermcolors`, content: preset(v) }));
export default generate;
