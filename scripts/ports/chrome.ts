// The Chrome themes: one unpacked theme extension per variant, zipped; the
// site tells people to load the folder with "Load unpacked".

import { rgb, variants, type Generator, type Variant } from '../lib/tokens.ts';

/** A Chrome theme manifest; Chrome takes colors as [r, g, b] arrays. */
const manifest = (v: Variant) => ({
  manifest_version: 3,
  name: v.title,
  version: '1.0.0',
  description: `${v.title}: the Cyclotron palette. Warm paper neutrals, an orange accent.`,
  theme: {
    colors: {
      frame: rgb(v.surface),
      frame_inactive: rgb(v.surface),
      frame_incognito: rgb(v.highlight),
      frame_incognito_inactive: rgb(v.highlight),
      background_tab: rgb(v.surface),
      background_tab_inactive: rgb(v.surface),
      toolbar: rgb(v.bg),
      toolbar_text: rgb(v.fg),
      toolbar_button_icon: rgb(v.dim),
      tab_text: rgb(v.fg),
      tab_background_text: rgb(v.dim),
      tab_background_text_inactive: rgb(v.muted),
      bookmark_text: rgb(v.fg),
      omnibox_background: rgb(v.surface),
      omnibox_text: rgb(v.fg),
      ntp_background: rgb(v.bg),
      ntp_text: rgb(v.fg),
      ntp_link: rgb(v.accent),
      ntp_header: rgb(v.surface),
    },
    tints: {
      buttons: [-1, -1, -1],
    },
    properties: {
      ntp_background_alignment: 'bottom',
    },
  },
});

const generate: Generator = (t) =>
  variants(t).map((v) => ({
    path: `chrome/cyclotron-${v.id}.zip`,
    archive: [{ path: `cyclotron-${v.id}/manifest.json`, content: JSON.stringify(manifest(v), null, 2) + '\n' }],
  }));
export default generate;
