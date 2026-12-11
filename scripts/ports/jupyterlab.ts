// The JupyterLab port: a custom.css (JupyterLab 4.1 or later, started with
// custom CSS turned on) that recolors both of JupyterLab's own themes, so
// picking JupyterLab Light or Dark, or "Synchronize with System Settings",
// switches between Cyclotron Light and Dark.
//
// JupyterLab marks the active theme with data-jp-theme-light on <body>; the
// variables set there override the theme's :root values for everything
// inside. It covers the layout, text, brand and state ramps, cells, inputs,
// search matches, the CodeMirror syntax variables (with the Neovim roles), and
// the ANSI colors of rendered output in the tokens' ansi slots.

import { mix } from '../lib/mix.ts';
import { generatedNote } from '../lib/text.ts';
import { alpha, variants, type Generator, type Role, type Tokens, type Variant } from '../lib/tokens.ts';

/** A four-step ramp from a color toward the background, as JupyterLab's 0–3 state colors. */
const ramp = (v: Variant, color: string) => [color, color, mix(color, v.bg, 0.4), mix(color, v.bg, 0.7)];

const ansiNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

/** tab10's hues, in its order, for the completer's type badges (as in the matplotlib port). */
const tab10: Role[] = ['blue', 'orange', 'green', 'red', 'purple', 'amber', 'pink', 'muted', 'yellow', 'teal'];

const vars = (v: Variant): [string, string][] => {
  const brand = [v.accent, v.accent, mix(v.accent, v.bg, 0.4), mix(v.accent, v.bg, 0.7), mix(v.accent, v.bg, 0.85)];
  const states: [string, string][] = (
    [
      ['accent', v.teal],
      ['warn', v.warning],
      ['error', v.error],
      ['success', v.added],
      ['info', v.info],
    ] as const
  ).flatMap(([name, color]) => ramp(v, color).map((c, i): [string, string] => [`${name}-color${i}`, c]));
  return [
    // Surfaces, from the notebook background up to the strongest fill.
    ['layout-color0', v.bg],
    ['layout-color1', v.bg],
    ['layout-color2', v.surface],
    ['layout-color3', v.highlight],
    ['layout-color4', v.muted],
    ['inverse-layout-color0', v.fg],
    ['inverse-layout-color1', v.fg],
    ['inverse-layout-color2', v.dim],
    ['inverse-layout-color3', v.muted],
    ['inverse-layout-color4', v.muted],
    ['border-color0', v.highlight],
    ['border-color1', v.border],
    ['border-color2', v.border],
    ['border-color3', v.surface],
    ['inverse-border-color', v.muted],

    // Text
    ['ui-font-color0', v.fg],
    ['ui-font-color1', v.fg],
    ['ui-font-color2', v.dim],
    ['ui-font-color3', v.muted],
    ['ui-inverse-font-color0', v.bg],
    ['ui-inverse-font-color1', v.bg],
    ['ui-inverse-font-color2', v.surface],
    ['ui-inverse-font-color3', v.border],
    ['content-font-color0', v.fg],
    ['content-font-color1', v.fg],
    ['content-font-color2', v.dim],
    ['content-font-color3', v.muted],
    ['content-link-color', v.teal],
    ['content-link-visited-color', v.purple],
    ['content-link-hover-color', v.accent],

    // The brand ramp is JupyterLab's primary: the active cell, selection, focus.
    ...brand.map((c, i): [string, string] => [`brand-color${i}`, c]),
    ...states,

    // Cells and notebook
    ['cell-editor-background', v.surface],
    ['cell-editor-border-color', v.border],
    ['cell-editor-box-shadow', `inset 0 0 2px ${v.accent}`],
    ['cell-editor-active-background', v.surface],
    ['cell-editor-active-border-color', v.accent],
    ['cell-prompt-not-active-font-color', v.muted],
    ['cell-inprompt-font-color', v.blue],
    ['cell-outprompt-font-color', v.orange],
    ['notebook-select-background', v.surface],
    ['notebook-multiselected-color', alpha(v.accent, 0.18)],
    ['rendermime-error-background', v.diag.error],
    ['rendermime-table-row-background', v.surface],
    ['rendermime-table-row-hover-background', v.highlight],

    // Toolbars and inputs
    ['toolbar-background', v.bg],
    ['toolbar-border-color', v.border],
    ['toolbar-active-background', v.surface],
    ['input-background', v.surface],
    ['input-hover-background', v.highlight],
    ['input-active-background', v.bg],
    ['input-border-color', v.border],
    ['input-active-border-color', v.accent],
    ['input-box-shadow', `inset 0 0 2px ${v.accent}`],
    ['input-active-box-shadow-color', alpha(v.accent, 0.3)],
    ['focus-outline-color', v.accent],
    ['switch-color', v.muted],
    ['switch-true-position-color', v.accent],
    ['scrollbar-background-color', v.surface],

    // Dialog buttons
    ['accept-color-normal', v.accent],
    ['accept-color-hover', mix(v.accent, v.fg, 0.15)],
    ['accept-color-active', mix(v.accent, v.fg, 0.3)],
    ['accept-color-foreground', v.bg],
    ['accept-outline-color', v.accent],
    ['warn-color-normal', v.error],
    ['warn-color-hover', mix(v.error, v.fg, 0.15)],
    ['warn-color-active', mix(v.error, v.fg, 0.3)],
    ['warn-color-foreground', v.bg],
    ['warn-outline-color', v.error],
    ['reject-color-normal', v.highlight],
    ['reject-color-hover', mix(v.highlight, v.muted, 0.3)],
    ['reject-color-active', mix(v.highlight, v.muted, 0.6)],
    ['reject-color-foreground', v.fg],
    ['reject-outline-color', v.muted],

    // Editor and search
    ['editor-selected-background', v.highlight],
    ['editor-selected-focused-background', v.highlight],
    ['editor-cursor-color', v.accent],
    ['search-selected-match-background-color', v.currentMatch],
    ['search-selected-match-color', v.bg],
    ['search-unselected-match-background-color', v.match],
    ['search-unselected-match-color', v.bg],

    // Syntax, as CodeMirror's highlight style reads it
    ['mirror-editor-keyword-color', v.keyword],
    ['mirror-editor-atom-color', v.constant],
    ['mirror-editor-number-color', v.constant],
    ['mirror-editor-def-color', v.func],
    ['mirror-editor-variable-color', v.fg],
    ['mirror-editor-variable-2-color', v.keyword], // self, special variables
    ['mirror-editor-variable-3-color', v.type],
    ['mirror-editor-punctuation-color', v.punct],
    ['mirror-editor-property-color', v.fg],
    ['mirror-editor-operator-color', v.punct],
    ['mirror-editor-comment-color', v.comment],
    ['mirror-editor-string-color', v.string],
    ['mirror-editor-string-2-color', v.string],
    ['mirror-editor-meta-color', v.preproc],
    ['mirror-editor-qualifier-color', v.type],
    ['mirror-editor-builtin-color', v.type], // builtins and type names
    ['mirror-editor-bracket-color', v.punct],
    ['mirror-editor-tag-color', v.orange],
    ['mirror-editor-attribute-color', v.teal],
    ['mirror-editor-header-color', v.orange],
    ['mirror-editor-quote-color', v.dim],
    ['mirror-editor-link-color', v.teal],
    ['mirror-editor-error-color', v.error],
    ['mirror-editor-hr-color', v.border],

    ['icon-contrast-color0', v.purple],
    ['icon-contrast-color1', v.green],
    ['icon-contrast-color2', v.pink],
    ['icon-contrast-color3', v.blue],
    ...tab10.map((r, i): [string, string] => [`completer-type-background${i + 1}`, v[r]]),
  ];
};

const block = (v: Variant) => {
  const sel = `body[data-jp-theme-light='${v.id === 'light'}']`;
  const ansi = v.ansiHex
    .map((hex, i) => {
      const name = `ansi-${ansiNames[i % 8]}${i < 8 ? '' : '-intense'}`;
      return `${sel} .jp-RenderedText pre .${name}-fg { color: ${hex}; }
${sel} .jp-RenderedText pre .${name}-bg { background-color: ${hex}; }`;
    })
    .join('\n');
  return `/* ${v.title}: over JupyterLab ${v.Name} */
${sel} {
${vars(v)
  .map(([k, val]) => `  --jp-${k}: ${val};`)
  .join('\n')}
}

${ansi}
`;
};

const css = (t: Tokens) => `/* ${t.name} for JupyterLab: recolors JupyterLab Light and Dark.
${generatedNote(' *')}
 *
 * Save as custom/custom.css in the Jupyter config directory (jupyter
 * --config-dir) and start JupyterLab with custom CSS on (--custom-css, or
 * c.LabApp.custom_css = True). Needs JupyterLab 4.1 or later.
 */

${variants(t).map(block).join('\n')}`;

const generate: Generator = (t) => [{ path: 'jupyterlab/custom.css', content: css(t) }];
export default generate;
