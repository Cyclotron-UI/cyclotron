// The Raycast themes: a raycast://theme import link per variant, in the
// form ray.so/themes builds for its "Add to Raycast" button
// (app/(navigation)/themes/lib/url.ts in raycast/ray-so): the theme's fields
// as query parameters, then twelve colors in a fixed order. The file is the
// bare link, so `open "$(curl …)"` imports it.

import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const link = (v: Variant) => {
  const fields: [string, string][] = [
    ['author', 'Cyclotron'],
    ['version', '1'],
    ['name', v.title],
    ['appearance', v.id],
  ];
  // Order: background, backgroundSecondary, text, selection, loader,
  // red, orange, yellow, green, blue, purple, magenta.
  const colors = [
    v.bg,
    v.surface,
    v.fg,
    v.accent,
    v.accent,
    v.red,
    v.orange,
    v.yellow,
    v.green,
    v.blue,
    v.purple,
    v.pink,
  ].map((hex) => encodeURIComponent(hex.toUpperCase()));
  const params = fields.map(([k, val]) => `${k}=${encodeURIComponent(val)}`);
  return `raycast://theme?${[...params, `colors=${colors.join(',')}`].join('&')}`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `raycast/cyclotron-${v.id}.txt`, content: link(v) + '\n' }));
export default generate;
