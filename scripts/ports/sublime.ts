// Sublime Text color schemes, written with Sublime's own var() references to
// the palette in `variables`. Scopes follow the bat tmTheme; search and diff
// colors follow the Neovim scheme (matches yellow, changes blue).

import { generatedBy } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const ref = (name: string) => `var(${name})`;
const rule = (name: string, scope: string, settings: Record<string, string>) => ({ name, scope, ...settings });

// The variables block keeps the Neovim (base16) palette order.
const variables = (v: Variant) => ({
  bg: v.bg,
  surface: v.surface,
  highlight: v.highlight,
  muted: v.muted,
  dim: v.dim,
  fg: v.fg,
  red: v.red,
  amber: v.amber,
  yellow: v.yellow,
  green: v.green,
  blue: v.blue,
  teal: v.teal,
  orange: v.orange,
  border: v.border,
  purple: v.purple,
  pink: v.pink,
  diag_error: v.diag.error,
  diag_warn: v.diag.warn,
  diag_info: v.diag.info,
  diag_hint: v.diag.hint,
  diff_add: v.diff.add,
  diff_change: v.diff.change,
  diff_delete: v.diff.delete,
});

const scheme = (v: Variant) => ({
  name: v.title,
  author: generatedBy,
  variables: variables(v),
  globals: {
    background: ref('bg'),
    foreground: ref('fg'),
    caret: ref('orange'),
    block_caret: ref('orange'),
    invisibles: ref('border'),
    line_highlight: ref('surface'),
    selection: ref('highlight'),
    selection_border: ref('highlight'),
    selection_foreground: ref('fg'),
    inactive_selection: ref('surface'),
    misspelling: ref('red'),
    shadow: ref('border'),
    accent: ref('orange'),
    gutter: ref('bg'),
    gutter_foreground: ref('muted'),
    gutter_foreground_highlight: ref('orange'),
    line_diff_width: '2',
    line_diff_added: ref('green'),
    line_diff_modified: ref('blue'),
    line_diff_deleted: ref('red'),
    find_highlight: ref('yellow'),
    find_highlight_foreground: ref('bg'),
    highlight: ref('teal'),
    rulers: ref('border'),
    guide: ref('border'),
    active_guide: ref('muted'),
    stack_guide: ref('border'),
    brackets_options: 'underline',
    brackets_foreground: ref('orange'),
    bracket_contents_options: 'underline',
    bracket_contents_foreground: ref('orange'),
    tags_options: 'underline',
    tags_foreground: ref('orange'),
    popup_css: `html, body { background-color: ${v.surface}; color: ${v.fg}; } a { color: ${v.teal}; } code { color: ${v.green}; }`,
  },
  rules: [
    rule('Comment', 'comment, punctuation.definition.comment', { foreground: ref('muted'), font_style: 'italic' }),
    rule('Delimiters', 'punctuation, meta.brace, meta.delimiter', { foreground: ref('dim') }),
    rule('Operators', 'keyword.operator', { foreground: ref('dim') }),
    rule('Variables', 'variable, variable.other', { foreground: ref('fg') }),
    rule('Parameters', 'variable.parameter', { foreground: ref('dim') }),
    rule('Builtin variables', 'variable.language', { foreground: ref('pink') }),
    rule('Members', 'variable.other.member, meta.object-literal.key, support.type.property-name', {
      foreground: ref('fg'),
    }),
    rule('Constants', 'constant.numeric, constant.language, constant.other', { foreground: ref('amber') }),
    rule('Characters', 'constant.character', { foreground: ref('green') }),
    rule('Strings', 'string, string.quoted, punctuation.definition.string', { foreground: ref('green') }),
    rule('Regexps', 'string.regexp', { foreground: ref('pink') }),
    rule('Escapes', 'constant.character.escape, constant.other.placeholder', { foreground: ref('amber') }),
    rule('Links', 'string.other.link, markup.underline.link', { foreground: ref('teal'), font_style: 'underline' }),
    rule(
      'Types and classes',
      'entity.name.class, entity.name.type, entity.other.inherited-class, support.class, support.type',
      { foreground: ref('yellow') },
    ),
    rule('Builtin types', 'storage.type.primitive, support.type.builtin', {
      foreground: ref('yellow'),
      font_style: 'italic',
    }),
    rule(
      'Functions',
      'entity.name.function, meta.function-call, variable.function, support.function, keyword.other.special-method',
      { foreground: ref('teal') },
    ),
    rule('Keywords', 'keyword, storage, storage.type', { foreground: ref('orange') }),
    rule('Storage modifiers', 'storage.modifier', { foreground: ref('purple') }),
    rule('Lua local', 'storage.modifier.lua', { foreground: ref('orange') }),
    rule('Exceptions', 'keyword.control.exception, keyword.control.trycatch', { foreground: ref('red') }),
    rule(
      'Preprocessor',
      'meta.preprocessor, keyword.control.import, keyword.other.import, entity.name.function.preprocessor, entity.name.function.macro, support.function.macro',
      { foreground: ref('pink') },
    ),
    rule('Attributes', 'meta.attribute, meta.annotation, storage.type.annotation, entity.name.function.decorator', {
      foreground: ref('pink'),
    }),
    rule('Namespaces', 'entity.name.namespace, entity.name.module, support.module', { foreground: ref('blue') }),
    rule('Tags', 'entity.name.tag', { foreground: ref('orange') }),
    rule('Tag delimiters', 'punctuation.definition.tag', { foreground: ref('muted') }),
    rule('Tag attributes', 'entity.other.attribute-name', { foreground: ref('teal') }),
    rule('Library constants', 'support.constant, constant.other.symbol', { foreground: ref('amber') }),
    rule('Special', 'keyword.other.unit, support.other', { foreground: ref('amber') }),
    rule('Invalid', 'invalid, invalid.illegal', { foreground: ref('bg'), background: ref('red') }),
    rule('Deprecated', 'invalid.deprecated', { foreground: ref('muted'), font_style: 'strikethrough' }),

    rule('Diff header', 'meta.diff, meta.diff.header', { foreground: ref('blue') }),
    rule('Diff file names', 'meta.diff.header.from-file', { foreground: ref('red') }),
    rule('Diff file names (new)', 'meta.diff.header.to-file', { foreground: ref('green') }),
    rule('Diff range', 'meta.diff.range', { foreground: ref('purple') }),
    rule('Diff inserted', 'markup.inserted', { foreground: ref('green') }),
    rule('Diff deleted', 'markup.deleted', { foreground: ref('red') }),
    rule('Diff changed', 'markup.changed', { foreground: ref('blue') }),
    rule('Diff inserted lines', 'markup.inserted.diff', { foreground: ref('green'), background: ref('diff_add') }),
    rule('Diff deleted lines', 'markup.deleted.diff', { foreground: ref('red'), background: ref('diff_delete') }),

    rule('Markup heading', 'markup.heading, markup.heading entity.name', {
      foreground: ref('orange'),
      font_style: 'bold',
    }),
    rule('Markup bold', 'markup.bold', { font_style: 'bold' }),
    rule('Markup italic', 'markup.italic', { font_style: 'italic' }),
    rule('Markup underline', 'markup.underline', { font_style: 'underline' }),
    rule('Markup list', 'markup.list punctuation.definition.list_item, punctuation.definition.list.begin', {
      foreground: ref('orange'),
    }),
    rule('Markup quote', 'markup.quote', { foreground: ref('muted'), font_style: 'italic' }),
    rule('Markup raw', 'markup.raw', { foreground: ref('green') }),

    // Region scopes: what packages (LSP diagnostics, linters, GitGutter)
    // draw with. Foreground is the outline/squiggle, background the tint.
    rule('Region red', 'region.redish', { foreground: ref('red'), background: ref('diag_error') }),
    rule('Region orange', 'region.orangish', { foreground: ref('orange'), background: ref('diag_error') }),
    rule('Region yellow', 'region.yellowish', { foreground: ref('yellow'), background: ref('diag_warn') }),
    rule('Region green', 'region.greenish', { foreground: ref('green'), background: ref('diff_add') }),
    rule('Region cyan', 'region.cyanish', { foreground: ref('teal'), background: ref('diag_hint') }),
    rule('Region blue', 'region.bluish', { foreground: ref('blue'), background: ref('diag_info') }),
    rule('Region purple', 'region.purplish', { foreground: ref('purple'), background: ref('surface') }),
    rule('Region pink', 'region.pinkish', { foreground: ref('pink'), background: ref('surface') }),
    rule('Diagnostics error', 'markup.error', { foreground: ref('red') }),
    rule('Diagnostics warning', 'markup.warning', { foreground: ref('yellow') }),
    rule('Diagnostics info', 'markup.info', { foreground: ref('blue') }),
    rule('Diagnostics hint', 'markup.info.hint', { foreground: ref('teal') }),
    rule('Diagnostics unnecessary', 'markup.unnecessary', { foreground: ref('muted') }),
  ],
});

const generate: Generator = (t) =>
  variants(t).map((v) => ({
    path: `sublime/cyclotron-${v.id}.sublime-color-scheme`,
    content: JSON.stringify(scheme(v), null, 2) + '\n',
  }));
export default generate;
