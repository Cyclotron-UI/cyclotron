// The CSS port: every color as an OKLCH custom property, exactly as the tokens
// write it, each line noting the hex it resolves to in sRGB.

import { generatedNote } from '../lib/text.ts';
import { roles, variants, type Generator } from '../lib/tokens.ts';

const pad = Math.max(...roles.map((r) => r.length));

const generate: Generator = (t) => {
  const [dark, light] = variants(t);
  const content = `/* Cyclotron: the palette as OKLCH custom properties.
${generatedNote(' *')}
 *
 * Each line notes the hex its OKLCH value resolves to.
 *
 * --cyclotron-light-* and --cyclotron-dark-* are the fixed variants.
 * --cyclotron-* picks one with light-dark(), following color-scheme:
 * the system appearance by default, or set color-scheme: light or dark
 * on any element to pin it.
 */

:root {
${[light, dark]
  .map((v) =>
    roles.map((r) => `  --cyclotron-${v.id}-${r}: ${''.padEnd(pad - r.length)}${v.oklch[r]}; /* ${v[r]} */`).join('\n'),
  )
  .join('\n\n')}
}

:root {
  color-scheme: light dark;
${roles.map((r) => `  --cyclotron-${r}: ${''.padEnd(pad - r.length)}light-dark(var(--cyclotron-light-${r}), var(--cyclotron-dark-${r}));`).join('\n')}
}
`;
  return [{ path: 'css/cyclotron.css', content }];
};
export default generate;
