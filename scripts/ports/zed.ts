// Zed theme family (cyclotron.json: Cyclotron Dark and Cyclotron Light): the UI
// and syntax colors take the same roles as the Neovim colorscheme.
//
// Keys follow https://zed.dev/schema/themes/v0.2.0.json.

import { alpha, variants, type Generator, type Variant } from '../lib/tokens.ts';

function style(v: Variant) {
  // A status color with its tinted background and a border in the hue.
  const status = (name: string, fg: string, bg: string) => ({
    [name]: fg,
    [`${name}.background`]: bg,
    [`${name}.border`]: alpha(fg, 0.4),
  });

  return {
    // Surfaces: canvas, the surface tier for chrome (as Neovim's status line
    // and floats), and the highlight tier for selection.
    background: v.surface,
    'background.appearance': 'opaque',
    'surface.background': v.surface,
    'elevated_surface.background': v.surface,
    'panel.background': v.surface,
    'drop_target.background': alpha(v.accent, 0.15),

    // Borders take the border tone; focus carries the orange accent.
    border: v.border,
    'border.variant': v.border,
    'border.focused': v.accent,
    'border.selected': v.accent,
    'border.transparent': '#00000000',
    'border.disabled': v.border,
    'pane_group.border': v.border,
    'pane.focused_border': v.accent,
    'panel.focused_border': v.accent,
    'panel.indent_guide': v.border,
    'panel.indent_guide_active': v.muted,
    'panel.indent_guide_hover': v.muted,

    // Interactive elements.
    'element.background': v.surface,
    'element.hover': v.highlight,
    'element.active': v.highlight,
    'element.selected': v.highlight,
    'element.disabled': v.surface,
    'ghost_element.background': '#00000000',
    'ghost_element.hover': alpha(v.highlight, 0.6),
    'ghost_element.active': v.highlight,
    'ghost_element.selected': v.highlight,
    'ghost_element.disabled': '#00000000',

    // Text and icons: fg, the dim tier, and muted for placeholders.
    text: v.fg,
    'text.muted': v.dim,
    'text.placeholder': v.muted,
    'text.disabled': v.muted,
    'text.accent': v.accent,
    icon: v.dim,
    'icon.muted': v.muted,
    'icon.placeholder': v.muted,
    'icon.disabled': v.muted,
    'icon.accent': v.accent,
    'link_text.hover': v.teal,

    // Chrome bars on the surface tier; the active tab sits on the canvas.
    'status_bar.background': v.surface,
    'title_bar.background': v.surface,
    'title_bar.inactive_background': v.surface,
    'toolbar.background': v.bg,
    'tab_bar.background': v.surface,
    'tab.inactive_background': v.surface,
    'tab.active_background': v.bg,

    'scrollbar.thumb.background': alpha(v.muted, 0.35),
    'scrollbar.thumb.hover_background': alpha(v.muted, 0.6),
    'scrollbar.thumb.border': '#00000000',
    'scrollbar.track.background': '#00000000',
    'scrollbar.track.border': v.border,

    // Editor: flat gutter on the canvas, orange current line number, the
    // type yellow behind search matches, invisibles in the border tone.
    'editor.background': v.bg,
    'editor.foreground': v.fg,
    'editor.gutter.background': v.bg,
    'editor.subheader.background': v.surface,
    'editor.active_line.background': v.surface,
    'editor.highlighted_line.background': v.surface,
    'editor.line_number': v.muted,
    'editor.active_line_number': v.accent,
    'editor.invisible': v.border,
    'editor.wrap_guide': v.border,
    'editor.active_wrap_guide': v.muted,
    'editor.indent_guide': v.border,
    'editor.indent_guide_active': v.muted,
    'editor.document_highlight.read_background': alpha(v.teal, 0.15),
    'editor.document_highlight.write_background': alpha(v.teal, 0.25),
    'editor.document_highlight.bracket_background': alpha(v.accent, 0.2),
    'search.match_background': alpha(v.match, 0.4),

    // Terminal: the sixteen ANSI slots as ghostty/themes/cyclotron_* lays
    // them out (0 border tone, 8 dim, 9 orange, 13 pink).
    'terminal.background': v.bg,
    'terminal.foreground': v.fg,
    'terminal.bright_foreground': v.fg,
    'terminal.dim_foreground': v.dim,
    'terminal.ansi.background': v.bg,
    'terminal.ansi.black': v.border,
    'terminal.ansi.red': v.red,
    'terminal.ansi.green': v.green,
    'terminal.ansi.yellow': v.yellow,
    'terminal.ansi.blue': v.blue,
    'terminal.ansi.magenta': v.purple,
    'terminal.ansi.cyan': v.teal,
    'terminal.ansi.white': v.fg,
    'terminal.ansi.bright_black': v.dim,
    'terminal.ansi.bright_red': v.orange,
    'terminal.ansi.bright_green': v.green,
    'terminal.ansi.bright_yellow': v.yellow,
    'terminal.ansi.bright_blue': v.blue,
    'terminal.ansi.bright_magenta': v.pink,
    'terminal.ansi.bright_cyan': v.teal,
    'terminal.ansi.bright_white': v.fg,
    'terminal.ansi.dim_black': v.border,
    'terminal.ansi.dim_red': v.red,
    'terminal.ansi.dim_green': v.green,
    'terminal.ansi.dim_yellow': v.yellow,
    'terminal.ansi.dim_blue': v.blue,
    'terminal.ansi.dim_magenta': v.purple,
    'terminal.ansi.dim_cyan': v.teal,
    'terminal.ansi.dim_white': v.dim,

    // Diagnostics: the per-severity tints from the Neovim scheme; warnings
    // in yellow, info blue, hints teal.
    ...status('error', v.error, v.diag.error),
    ...status('warning', v.warning, v.diag.warn),
    ...status('info', v.info, v.diag.info),
    ...status('hint', v.hint, v.diag.hint),
    ...status('success', v.green, v.diff.add),
    ...status('predictive', v.muted, v.surface),
    ...status('unreachable', v.muted, v.surface),

    // Version control, on the diff tints.
    ...status('created', v.added, v.diff.add),
    ...status('modified', v.changed, v.diff.change),
    ...status('deleted', v.removed, v.diff.delete),
    ...status('renamed', v.teal, v.diag.hint),
    ...status('conflict', v.orange, v.diag.warn),
    ...status('ignored', v.muted, v.surface),
    ...status('hidden', v.muted, v.surface),

    // Bracket and rainbow accents.
    accents: [v.orange, v.teal, v.blue, v.purple, v.green, v.amber, v.pink],

    // Collaborators; the local player's cursor is the orange accent.
    players: [
      { cursor: v.accent, background: v.accent, selection: alpha(v.highlight, 0.9) },
      { cursor: v.teal, background: v.teal, selection: alpha(v.teal, 0.25) },
      { cursor: v.purple, background: v.purple, selection: alpha(v.purple, 0.25) },
      { cursor: v.green, background: v.green, selection: alpha(v.green, 0.25) },
      { cursor: v.pink, background: v.pink, selection: alpha(v.pink, 0.25) },
      { cursor: v.blue, background: v.blue, selection: alpha(v.blue, 0.25) },
      { cursor: v.amber, background: v.amber, selection: alpha(v.amber, 0.25) },
    ],

    // Syntax
    syntax: {
      comment: { color: v.comment, font_style: 'italic' },
      'comment.doc': { color: v.comment, font_style: 'italic' },
      string: { color: v.string },
      'string.escape': { color: v.constant },
      'string.regex': { color: v.string },
      'string.special': { color: v.constant },
      'string.special.symbol': { color: v.constant },
      keyword: { color: v.keyword },
      function: { color: v.func },
      constructor: { color: v.type },
      type: { color: v.type },
      enum: { color: v.type },
      variant: { color: v.constant },
      constant: { color: v.constant },
      number: { color: v.constant },
      boolean: { color: v.constant },
      namespace: { color: v.module },
      module: { color: v.module },
      preproc: { color: v.preproc },
      attribute: { color: v.preproc },
      embedded: { color: v.fg },
      operator: { color: v.punct },
      punctuation: { color: v.punct },
      'punctuation.bracket': { color: v.punct },
      'punctuation.delimiter': { color: v.punct },
      'punctuation.list_marker': { color: v.orange },
      'punctuation.special': { color: v.preproc },
      variable: { color: v.fg },
      'variable.special': { color: v.purple },
      property: { color: v.fg },
      label: { color: v.blue },
      tag: { color: v.teal },
      title: { color: v.orange, font_weight: 700 },
      emphasis: { color: v.fg, font_style: 'italic' },
      'emphasis.strong': { color: v.fg, font_weight: 700 },
      'text.literal': { color: v.string },
      link_text: { color: v.teal },
      link_uri: { color: v.teal },
      hint: { color: v.muted, font_style: 'italic' },
      predictive: { color: v.muted, font_style: 'italic' },
      primary: { color: v.fg },
    },
  };
}

const generate: Generator = (t) => {
  const family = {
    $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
    name: t.name,
    author: t.name,
    themes: variants(t).map((v) => ({ name: v.title, appearance: v.id, style: style(v) })),
  };
  return [{ path: 'zed/cyclotron.json', content: JSON.stringify(family, null, 2) + '\n' }];
};
export default generate;
