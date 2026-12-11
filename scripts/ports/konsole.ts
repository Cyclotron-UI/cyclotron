// The Konsole color schemes: the sixteen ANSI slots from the tokens' ansi
// list, with the bright slots as Konsole's Intense colors and Faint colors
// mixed a third of the way toward the background.

import { mix } from '../lib/mix.ts';
import { generatedNote } from '../lib/text.ts';
import { rgb, variants, type Generator, type Variant } from '../lib/tokens.ts';

const dec = (hex: string) => rgb(hex).join(',');

const entry = (name: string, normal: string, intense: string, faint: string) => `[${name}]
Color=${dec(normal)}

[${name}Faint]
Color=${dec(faint)}

[${name}Intense]
Color=${dec(intense)}
`;

const scheme = (v: Variant) => {
  const faint = (hex: string) => mix(hex, v.bg, 0.35);
  const colors = Array.from({ length: 8 }, (_, i) =>
    entry(`Color${i}`, v.ansiHex[i], v.ansiHex[8 + i], faint(v.ansiHex[i])),
  );
  return `${generatedNote('#')}

${entry('Background', v.bg, v.bg, v.bg)}
${entry('Foreground', v.fg, v.fg, v.dim)}
${colors.join('\n')}
[General]
Blur=false
ColorRandomization=false
Description=${v.title}
Opacity=1
Wallpaper=
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `konsole/cyclotron-${v.id}.colorscheme`, content: scheme(v) }));
export default generate;
