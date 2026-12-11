// Generates the site's favicons from src/assets/favicon.svg with the
// RealFaviconGenerator (https://realfavicongenerator.net) libraries. It runs
// locally: nothing is uploaded.
//
//   pnpm favicon
//
// Writes favicon.svg, favicon-96x96.png, favicon.ico, apple-touch-icon.png,
// the two web app manifest icons and site.webmanifest to public/, and prints
// the <link> tags they need; those live in src/layouts/Base.astro. The
// outputs are committed, so the site builds without running this.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  generateFaviconFiles,
  generateFaviconHtml,
  IconTransformationType,
  initFaviconIconSettings,
  type FaviconSettings,
  type MasterIcon,
} from '@realfavicongenerator/generate-favicon';
import { getNodeImageAdapter, loadAndConvertToSvg } from '@realfavicongenerator/image-adapter-node';
import palette from '../src/data/palette.json' with { type: 'json' };

const root = join(import.meta.dirname, '..');
const master = join(root, 'src', 'assets', 'favicon.svg');
const out = join(root, 'public');

const name = 'Cyclotron';
const { bg } = palette.light;

// The master is transparent and switches colors with prefers-color-scheme, so
// the browser tab icons use it as is. iOS and Android paint their own
// backdrop behind a transparent icon, so those get the light background, with
// the mark scaled down to stay inside the maskable safe zone.
const onBackground = (imageScale: number) => ({
  type: IconTransformationType.Background,
  backgroundColor: bg,
  backgroundRadius: 0,
  imageScale,
  brightness: 1,
});

const icon = initFaviconIconSettings();
icon.desktop.regularIconTransformation.type = IconTransformationType.None;
icon.desktop.regularIconTransformation.imageScale = 1;
icon.desktop.darkIconType = 'none';
icon.touch = { ...icon.touch, appTitle: name, transformation: onBackground(0.7) };
icon.webAppManifest = {
  ...icon.webAppManifest,
  name,
  shortName: name,
  backgroundColor: bg,
  themeColor: bg,
  transformation: onBackground(0.6),
};

const settings: FaviconSettings = { icon, path: '/' };
const masterIcon: MasterIcon = { icon: await loadAndConvertToSvg(master) };

const files = await generateFaviconFiles(masterIcon, settings, await getNodeImageAdapter());
for (const [file, content] of Object.entries(files)) {
  const data = content instanceof Blob ? new Uint8Array(await content.arrayBuffer()) : content;
  // Text files get a trailing newline so the formatter leaves them alone.
  writeFileSync(join(out, file), typeof data === 'string' ? `${data.trimEnd()}\n` : data);
  console.log(`public/${file}`);
}

console.log(`\n${generateFaviconHtml(settings).markups.join('\n')}`);
