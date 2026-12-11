// The Firefox port: a theme add-on (cyclotron.xpi) that colors the browser
// frame in both variants, and a user stylesheet for DevTools.

import { generatedNote } from '../lib/text.ts';
import { rgb, variant, type Generator, type Slot, type Variant } from '../lib/tokens.ts';

/** The theme colors for one variant; the manifest carries light as "theme" and dark as "dark_theme". */
const colors = (v: Variant) => ({
  frame: v.surface,
  frame_inactive: v.surface,
  tab_background_text: v.dim,
  tab_background_separator: v.border,
  tab_selected: v.bg,
  tab_text: v.fg,
  tab_line: v.accent,
  tab_loading: v.accent,

  toolbar: v.bg,
  toolbar_text: v.fg,
  toolbar_top_separator: v.border,
  toolbar_bottom_separator: v.border,
  toolbar_vertical_separator: v.border,
  bookmark_text: v.fg,
  icons: v.dim,
  icons_attention: v.accent,
  button_background_hover: `rgba(${rgb(v.highlight).join(', ')}, 0.6)`,
  button_background_active: v.highlight,
  focus_outline: v.accent,

  toolbar_field: v.surface,
  toolbar_field_text: v.fg,
  toolbar_field_border: v.border,
  toolbar_field_focus: v.bg,
  toolbar_field_text_focus: v.fg,
  toolbar_field_border_focus: v.accent,
  toolbar_field_highlight: v.highlight,
  toolbar_field_highlight_text: v.fg,

  popup: v.surface,
  popup_text: v.fg,
  popup_border: v.border,
  popup_highlight: v.highlight,
  popup_highlight_text: v.fg,

  sidebar: v.surface,
  sidebar_text: v.fg,
  sidebar_border: v.border,
  sidebar_highlight: v.highlight,
  sidebar_highlight_text: v.fg,

  ntp_background: v.bg,
  ntp_text: v.fg,
  ntp_card_background: v.surface,
});

const manifest = (l: Variant, d: Variant) => ({
  manifest_version: 2,
  name: 'Cyclotron',
  version: '1.0.0',
  description:
    'The Cyclotron palette: warm paper neutrals, an orange accent. Light and dark variants follow the system appearance.',
  browser_specific_settings: {
    gecko: { id: 'cyclotron@theme.local', strict_min_version: '128.0' },
  },
  theme: { colors: colors(l) },
  dark_theme: { colors: colors(d) },
});

// The browser frame comes from the theme add-on (the manifest above); this
// user stylesheet recolors DevTools, which an add-on theme cannot reach.
const devtools = (l: Variant, d: Variant) => {
  // light-dark(light, dark) for a slot, or for any value picked from a variant.
  const ld = (pick: Slot | ((v: Variant) => string)) => {
    const f = typeof pick === 'string' ? (v: Variant) => v[pick] : pick;
    return `light-dark(${f(l)}, ${f(d)})`;
  };
  const translucent = (hex: string, a: number) => `rgb(${rgb(hex).join(' ')} / ${a})`;
  return `/* Cyclotron for Firefox DevTools.
${generatedNote(' *')}
 *
 * The browser's own frame takes Cyclotron from the theme add-on
 * (../cyclotron/manifest.json); an add-on theme cannot reach DevTools, so
 * this sheet recolors it. Each value is
 * light-dark(light, dark), so DevTools follows its own light/dark choice
 * (Settings > Themes; "Auto" follows the browser, which follows the system).
 *
 * userContent.css and userChrome.css both import this file: DevTools'
 * toolbox and panels load as content pages (about:devtools-toolbox), which
 * only userContent.css reaches; a toolbox in its own window or the Browser
 * Toolbox is chrome, which userChrome.css reaches. Firefox reads them only
 * with toolkit.legacyUserProfileCustomizations.stylesheets = true (see
 * ../user.js) and only at startup. The profile's chrome/ folder links here.
 *
 * Everything is !important: a user sheet's normal declarations lose to
 * DevTools' own. High contrast mode keeps DevTools' system colors.
 */

@-moz-document url-prefix("chrome://devtools/"), url-prefix("about:devtools") {
  :root:not([forced-colors-active]) {
    /* Surfaces: bg, surface, highlight, border */
    --theme-body-background: ${ld('bg')} !important;
    --theme-body-emphasized-background: ${ld('surface')} !important;
    --theme-body-alternate-emphasized-background: ${ld('surface')} !important;
    --theme-sidebar-background: ${ld('bg')} !important;
    --theme-tab-toolbar-background: ${ld('surface')} !important;
    --theme-toolbar-background: ${ld('surface')} !important;
    --theme-toolbar-alternate-background: ${ld('surface')} !important;
    --theme-toolbar-background-alt: ${ld('surface')} !important;
    --theme-toolbar-background-hover: ${ld('highlight')} !important;
    --theme-toolbar-hover: ${ld('highlight')} !important;
    --theme-toolbar-alternate-hover: ${ld('highlight')} !important;
    --theme-toolbar-hover-active: ${ld('highlight')} !important;
    --theme-toolbar-background-highlighted: ${ld('highlight')} !important;
    --theme-toolbar-color: ${ld('dim')} !important;
    --theme-toolbar-selected-color: ${ld('accent')} !important;
    --theme-toolbar-highlighted-color: ${ld('green')} !important;
    --theme-toolbar-separator: ${ld('border')} !important;
    --theme-splitter-color: ${ld('border')} !important;
    --theme-emphasized-splitter-color: ${ld('highlight')} !important;
    --theme-emphasized-splitter-color-hover: ${ld('muted')} !important;
    --theme-button-background: light-dark(${translucent(l.highlight, 0.4)}, ${translucent(d.highlight, 0.6)}) !important;
    --theme-button-active-background: ${ld('highlight')} !important;
    --theme-popup-background: ${ld('surface')} !important;
    --theme-popup-color: ${ld('fg')} !important;
    --theme-popup-border-color: ${ld('border')} !important;
    --theme-popup-dimmed: light-dark(${translucent(l.highlight, 0.6)}, ${translucent(d.highlight, 0.6)}) !important;
    --theme-select-background: ${ld('surface')} !important;
    --theme-select-color: ${ld('fg')} !important;
    --theme-select-hover-border-color: ${ld('muted')} !important;
    --theme-toolbarbutton-color: ${ld('dim')} !important;
    --theme-toolbarbutton-checked-color: ${ld('accent')} !important;

    /* Text: fg, dim, muted */
    --theme-body-color: ${ld('fg')} !important;
    --theme-text-color-strong: ${ld('fg')} !important;
    --theme-text-color-alt: ${ld('dim')} !important;
    --theme-text-color-inactive: ${ld('muted')} !important;
    --theme-comment: ${ld('comment')} !important;
    --theme-link-color: ${ld('blue')} !important;
    --theme-internal-link-color: ${ld('blue')} !important;
    --theme-text-color-error: ${ld('error')} !important;
    --theme-stack-trace-text: ${ld('red')} !important;

    /* Selection and focus: the orange accent marks focus, like the frame */
    --theme-selection-background: ${ld('accent')} !important;
    --theme-selection-color: ${ld('bg')} !important;
    --theme-selection-background-hover: ${ld('surface')} !important;
    --theme-selection-focus-background: ${ld('highlight')} !important;
    --theme-text-selection-background: ${ld('highlight')} !important;
    --theme-text-selection-unfocused-background: ${ld('border')} !important;
    --theme-focus-outline-color: ${ld('accent')} !important;

    /* Icons */
    --theme-icon-color: ${ld('dim')} !important;
    --theme-icon-dimmed-color: ${ld('muted')} !important;
    --theme-icon-checked-color: ${ld('accent')} !important;
    --theme-icon-error-color: ${ld('error')} !important;
    --theme-icon-warning-color: ${ld('warning')} !important;

    /* Accent hues, each to its Cyclotron namesake */
    --theme-highlight-red: ${ld('red')} !important;
    --theme-highlight-orange: ${ld('orange')} !important;
    --theme-highlight-lightorange: ${ld('amber')} !important;
    --theme-highlight-yellow: ${ld((v) => v.diag.warn)} !important;
    --theme-highlight-green: ${ld('green')} !important;
    --theme-highlight-blue: ${ld('blue')} !important;
    --theme-highlight-bluegrey: ${ld('teal')} !important;
    --theme-highlight-purple: ${ld('purple')} !important;
    --theme-highlight-pink: ${ld('pink')} !important;
    --theme-highlight-gray: ${ld('highlight')} !important;

    /* Console messages and flashes: the diagnostic tints */
    --theme-error-background: ${ld((v) => v.diag.error)} !important;
    --theme-error-border: ${ld((v) => v.diff.delete)} !important;
    --theme-error-color: ${ld('error')} !important;
    --theme-warning-background: ${ld((v) => v.diag.warn)} !important;
    --theme-warning-border: ${ld('border')} !important;
    --theme-warning-color: ${ld('warning')} !important;
    --theme-contrast-background: ${ld((v) => v.diag.warn)} !important;
    --theme-contrast-background-alpha: light-dark(${translucent(l.yellow, 0.25)}, ${translucent(d.yellow, 0.15)}) !important;
    --theme-contrast-color: ${ld('fg')} !important;
    --theme-contrast-border: ${ld('yellow')} !important;
  }

  /* Code, as Neovim draws it: keywords orange, strings green, numbers and
   * constants amber, functions and definitions teal, types yellow,
   * properties blue, punctuation dim. */
  :root:not([forced-colors-active]) {
    :is(.cm-editor, .cm-highlighted) .tok-keyword,
    .cm-s-mozilla .cm-keyword {
      color: ${ld('keyword')} !important;
    }
    :is(.cm-editor, .cm-highlighted) .tok-string,
    .cm-s-mozilla :is(.cm-string, .cm-string-2),
    .variable-or-property .token-string {
      color: ${ld('string')} !important;
    }
    :is(.cm-editor, .cm-highlighted) :is(.tok-number, .tok-atom, .tok-bool, .tok-literal),
    .cm-s-mozilla :is(.cm-number, .cm-atom),
    .variable-or-property :is(.token-number, .token-boolean) {
      color: ${ld('constant')} !important;
    }
    :is(.cm-editor, .cm-highlighted) :is(.tok-variableName.tok-definition, .tok-propertyName:has(+ .tok-operator)),
    .cm-s-mozilla .cm-def {
      color: ${ld('func')} !important;
    }
    :is(.cm-editor, .cm-highlighted) :is(.tok-variableName, .tok-variableName2),
    .cm-s-mozilla :is(.cm-variable, .cm-variable-2) {
      color: ${ld('fg')} !important;
    }
    :is(.cm-editor, .cm-highlighted) :is(.tok-typeName, .tok-className),
    .cm-s-mozilla .cm-variable-3 {
      color: ${ld('type')} !important;
    }
    :is(.cm-editor, .cm-highlighted) .tok-propertyName,
    .cm-s-mozilla .cm-property {
      color: ${ld('blue')} !important;
    }
    :is(.cm-editor, .cm-highlighted) :is(.tok-punctuation, .tok-operator) {
      color: ${ld('punct')} !important;
    }
    :is(.cm-editor, .cm-highlighted) :is(.tok-comment, .tok-meta),
    .cm-s-mozilla :is(.cm-comment, .cm-meta) {
      color: ${ld('comment')} !important;
    }
    :is(.cm-editor, .cm-highlighted) .tok-invalid {
      color: ${ld('error')} !important;
    }

    /* The current line number takes the accent, as in Neovim */
    .cm-editor .cm-activeLineGutter {
      color: ${ld('accent')} !important;
    }
  }
}
`;
};

const generate: Generator = (t) => {
  const l = variant(t, 'light');
  const d = variant(t, 'dark');
  return [
    {
      path: 'firefox/cyclotron.xpi',
      archive: [{ path: 'manifest.json', content: JSON.stringify(manifest(l, d), null, 2) + '\n' }],
    },
    { path: 'firefox/cyclotron-devtools.css', content: devtools(l, d) },
  ];
};
export default generate;
