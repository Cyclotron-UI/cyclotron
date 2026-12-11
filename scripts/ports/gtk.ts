// The GTK port: color overrides, not a widget theme. Each variant has a GTK 4
// file for libadwaita apps and a GTK 3 file for the adw-gtk3 theme, both
// loaded from the user's gtk.css. libadwaita 1.6 and later read CSS
// variables (:root { --window-bg-color: … }); earlier releases and GTK 3
// read @define-color names, so the GTK 4 file sets both.
//
// Windows are the surface, content views the page background, the accent is
// the orange, and the destructive, success, warning and error colors follow
// the diagnostic meanings. The overrides apply whatever the system style, so
// install the variant that matches it.

import { mix } from '../lib/mix.ts';
import { generatedNote } from '../lib/text.ts';
import { alpha, variants, type Generator, type Variant } from '../lib/tokens.ts';

/** The named colors, as libadwaita's CSS variable names without the leading --. */
const named = (v: Variant): [string, string][] => {
  const dark = v.id === 'dark';
  // Cards and popovers lift off the window: toward the highlight in dark,
  // onto the paper background in light.
  const card = dark ? mix(v.surface, v.highlight, 0.35) : v.bg;
  const popover = dark ? mix(v.surface, v.highlight, 0.5) : v.bg;
  const shade = alpha('#000000', dark ? 0.36 : 0.07);
  return [
    ['accent-color', v.accent],
    ['accent-bg-color', v.accent],
    ['accent-fg-color', v.bg],
    ['destructive-color', v.error],
    ['destructive-bg-color', v.error],
    ['destructive-fg-color', v.bg],
    ['success-color', v.added],
    ['success-bg-color', v.added],
    ['success-fg-color', v.bg],
    ['warning-color', v.warning],
    ['warning-bg-color', v.warning],
    ['warning-fg-color', v.bg],
    ['error-color', v.error],
    ['error-bg-color', v.error],
    ['error-fg-color', v.bg],
    ['window-bg-color', v.surface],
    ['window-fg-color', v.fg],
    ['view-bg-color', v.bg],
    ['view-fg-color', v.fg],
    ['headerbar-bg-color', v.surface],
    ['headerbar-fg-color', v.fg],
    ['headerbar-border-color', v.border],
    ['headerbar-backdrop-color', v.bg],
    ['headerbar-shade-color', shade],
    ['headerbar-darker-shade-color', alpha('#000000', dark ? 0.9 : 0.12)],
    ['sidebar-bg-color', v.surface],
    ['sidebar-fg-color', v.fg],
    ['sidebar-backdrop-color', v.bg],
    ['sidebar-border-color', v.border],
    ['sidebar-shade-color', shade],
    ['secondary-sidebar-bg-color', v.surface],
    ['secondary-sidebar-fg-color', v.fg],
    ['secondary-sidebar-backdrop-color', v.bg],
    ['secondary-sidebar-border-color', v.border],
    ['secondary-sidebar-shade-color', shade],
    ['card-bg-color', card],
    ['card-fg-color', v.fg],
    ['card-shade-color', shade],
    ['thumbnail-bg-color', card],
    ['thumbnail-fg-color', v.fg],
    ['dialog-bg-color', popover],
    ['dialog-fg-color', v.fg],
    ['popover-bg-color', popover],
    ['popover-fg-color', v.fg],
    ['popover-shade-color', shade],
    ['shade-color', shade],
    ['scrollbar-outline-color', dark ? alpha('#000000', 0.5) : v.bg],
  ];
};

/** libadwaita 1.6+ system accent choices, mapped onto the palette hues. */
const accents = (v: Variant): [string, string][] => [
  ['accent-blue', v.blue],
  ['accent-teal', v.teal],
  ['accent-green', v.green],
  ['accent-yellow', v.yellow],
  ['accent-orange', v.orange],
  ['accent-red', v.red],
  ['accent-pink', v.pink],
  ['accent-purple', v.purple],
  ['accent-slate', v.muted],
];

const defines = (v: Variant) =>
  named(v)
    .map(([k, c]) => `@define-color ${k.replaceAll('-', '_')} ${c};`)
    .join('\n');

const header = (v: Variant, gtk: string) => `/* ${v.title} for ${gtk}.
${generatedNote(' *')}
 *
 * Color overrides only: they apply whatever the system style is, so use the
 * variant that matches it. Load from gtk.css with:  @import url("cyclotron.css");
 */`;

const gtk4 = (v: Variant) => `${header(v, 'GTK 4 and libadwaita')}

/* libadwaita 1.5 and earlier */
${defines(v)}

/* libadwaita 1.6 and later */
:root {
${[...named(v), ...accents(v)].map(([k, c]) => `  --${k}: ${c};`).join('\n')}
}
`;

const gtk3 = (v: Variant) => `${header(v, 'GTK 3 (adw-gtk3)')}

${defines(v)}

/* The Adwaita GTK 3 names, for themes that read them */
@define-color theme_bg_color ${v.surface};
@define-color theme_fg_color ${v.fg};
@define-color theme_base_color ${v.bg};
@define-color theme_text_color ${v.fg};
@define-color theme_selected_bg_color ${v.accent};
@define-color theme_selected_fg_color ${v.bg};
@define-color insensitive_fg_color ${v.muted};
@define-color borders ${v.border};
`;

const generate: Generator = (t) =>
  variants(t).flatMap((v) => [
    { path: `gtk/cyclotron-${v.id}-gtk4.css`, content: gtk4(v) },
    { path: `gtk/cyclotron-${v.id}-gtk3.css`, content: gtk3(v) },
  ]);
export default generate;
