// The Pygments port: a wheel with CyclotronDarkStyle and CyclotronLightStyle,
// registered under the pygments.styles entry point so `pygmentize -O
// style=cyclotron-dark`, Sphinx's pygments_style and the rest find them by
// name, plus ready-made stylesheets for the .highlight markup Pygments' HTML
// formatter writes (and Rouge, MkDocs codehilite and Pelican copy).
//
// The token table below is the single source: the Python styles are written
// from it, and the CSS resolves it the way Pygments does (a token inherits its
// parent's style, then applies its own), so the stylesheets match what
// `pygmentize -S cyclotron-dark -f html` prints.

import { createHash } from 'node:crypto';
import { generatedNote, generatedText } from '../lib/text.ts';
import { variant, variants, type Generator, type Slot, type Tokens, type Variant } from '../lib/tokens.ts';

const version = '1.0.0';
const pkg = 'cyclotron_pygments';
const dist = `${pkg}-${version}`;

/** Pygments token → style, as Pygments style strings over palette slots. */
const table: [string, string][] = [
  ['Token', 'fg'],
  ['Text.Whitespace', 'muted'],
  ['Error', 'error'],
  ['Keyword', 'keyword'],
  ['Keyword.Constant', 'constant'],
  ['Keyword.Namespace', 'preproc'], // import, from, use
  ['Keyword.Type', 'type'],
  ['Name', 'fg'],
  ['Name.Attribute', 'teal'],
  ['Name.Builtin', 'module'],
  ['Name.Builtin.Pseudo', 'keyword'], // self, this
  ['Name.Class', 'type'],
  ['Name.Constant', 'constant'],
  ['Name.Decorator', 'preproc'],
  ['Name.Entity', 'constant'],
  ['Name.Exception', 'type'],
  ['Name.Function', 'func'],
  ['Name.Label', 'preproc'],
  ['Name.Namespace', 'module'],
  ['Name.Tag', 'orange'],
  ['Name.Variable.Magic', 'module'],
  ['Literal', 'constant'],
  ['Literal.String', 'string'],
  ['Literal.String.Affix', 'storage'], // the f, r, b in f"…"
  ['Literal.String.Escape', 'constant'],
  ['Literal.String.Interpol', 'constant'],
  ['Literal.String.Symbol', 'constant'],
  ['Literal.Number', 'constant'],
  ['Operator', 'punct'],
  ['Operator.Word', 'keyword'], // and, or, not, in
  ['Punctuation', 'punct'],
  ['Comment', 'italic comment'],
  ['Comment.Preproc', 'noitalic preproc'],
  ['Comment.PreprocFile', 'noitalic string'],
  ['Comment.Special', 'bold'],
  ['Generic.Deleted', 'removed'],
  ['Generic.Inserted', 'added'],
  ['Generic.Heading', 'bold orange'],
  ['Generic.Subheading', 'bold teal'],
  ['Generic.Emph', 'italic'],
  ['Generic.Strong', 'bold'],
  ['Generic.EmphStrong', 'bold italic'],
  ['Generic.Error', 'error'],
  ['Generic.Traceback', 'error'],
  ['Generic.Output', 'dim'],
  ['Generic.Prompt', 'bold muted'],
];

/** Every standard token and the short class Pygments' HTML formatter gives it. */
const classes: [string, string][] = Object.entries({
  'Text.Whitespace': 'w',
  Escape: 'esc',
  Error: 'err',
  Other: 'x',
  Keyword: 'k',
  'Keyword.Constant': 'kc',
  'Keyword.Declaration': 'kd',
  'Keyword.Namespace': 'kn',
  'Keyword.Pseudo': 'kp',
  'Keyword.Reserved': 'kr',
  'Keyword.Type': 'kt',
  Name: 'n',
  'Name.Attribute': 'na',
  'Name.Builtin': 'nb',
  'Name.Builtin.Pseudo': 'bp',
  'Name.Class': 'nc',
  'Name.Constant': 'no',
  'Name.Decorator': 'nd',
  'Name.Entity': 'ni',
  'Name.Exception': 'ne',
  'Name.Function': 'nf',
  'Name.Function.Magic': 'fm',
  'Name.Property': 'py',
  'Name.Label': 'nl',
  'Name.Namespace': 'nn',
  'Name.Other': 'nx',
  'Name.Tag': 'nt',
  'Name.Variable': 'nv',
  'Name.Variable.Class': 'vc',
  'Name.Variable.Global': 'vg',
  'Name.Variable.Instance': 'vi',
  'Name.Variable.Magic': 'vm',
  Literal: 'l',
  'Literal.Date': 'ld',
  'Literal.String': 's',
  'Literal.String.Affix': 'sa',
  'Literal.String.Backtick': 'sb',
  'Literal.String.Char': 'sc',
  'Literal.String.Delimiter': 'dl',
  'Literal.String.Doc': 'sd',
  'Literal.String.Double': 's2',
  'Literal.String.Escape': 'se',
  'Literal.String.Heredoc': 'sh',
  'Literal.String.Interpol': 'si',
  'Literal.String.Other': 'sx',
  'Literal.String.Regex': 'sr',
  'Literal.String.Single': 's1',
  'Literal.String.Symbol': 'ss',
  'Literal.Number': 'm',
  'Literal.Number.Bin': 'mb',
  'Literal.Number.Float': 'mf',
  'Literal.Number.Hex': 'mh',
  'Literal.Number.Integer': 'mi',
  'Literal.Number.Integer.Long': 'il',
  'Literal.Number.Oct': 'mo',
  Operator: 'o',
  'Operator.Word': 'ow',
  Punctuation: 'p',
  'Punctuation.Marker': 'pm',
  Comment: 'c',
  'Comment.Hashbang': 'ch',
  'Comment.Multiline': 'cm',
  'Comment.Preproc': 'cp',
  'Comment.PreprocFile': 'cpf',
  'Comment.Single': 'c1',
  'Comment.Special': 'cs',
  Generic: 'g',
  'Generic.Deleted': 'gd',
  'Generic.Emph': 'ge',
  'Generic.Error': 'gr',
  'Generic.Heading': 'gh',
  'Generic.Inserted': 'gi',
  'Generic.Output': 'go',
  'Generic.Prompt': 'gp',
  'Generic.Strong': 'gs',
  'Generic.Subheading': 'gu',
  'Generic.EmphStrong': 'ges',
  'Generic.Traceback': 'gt',
});

const flags = ['bold', 'nobold', 'italic', 'noitalic'];

/** A table entry with its slot names replaced by the variant's hexes. */
const resolve = (v: Variant, style: string) =>
  style
    .split(' ')
    .map((w) => (flags.includes(w) ? w : v[w as Slot]))
    .join(' ');

// ---- Python -----------------------------------------------------------------

const styleClass = (v: Variant) => `class Cyclotron${v.Name}Style(Style):
    """${v.title}."""

    name = "cyclotron-${v.id}"
    background_color = "${v.bg}"
    highlight_color = "${v.highlight}"
    line_number_color = "${v.muted}"
    line_number_background_color = "${v.bg}"
    line_number_special_color = "${v.fg}"
    line_number_special_background_color = "${v.highlight}"

    styles = {
${table.map(([tok, style]) => `        Token${tok === 'Token' ? '' : `.${tok}`}: "${resolve(v, style)}",`).join('\n')}
    }
`;

const module = (t: Tokens) => `"""${t.name} styles for Pygments: keywords orange, functions teal, strings
green, numbers and constants amber, types yellow, modules blue,
preprocessor pink, punctuation and operators dim, comments muted.

${generatedText}
"""

from pygments.style import Style
from pygments.token import Token

__all__ = ["CyclotronDarkStyle", "CyclotronLightStyle"]


${variants(t).map(styleClass).join('\n\n')}`;

const metadata = (t: Tokens) => `Metadata-Version: 2.1
Name: cyclotron-pygments
Version: ${version}
Summary: ${t.name} Dark and Light styles for Pygments
License: MIT
Requires-Python: >=3.8
Requires-Dist: pygments>=2.11

${generatedText}
`;

const wheelInfo = `Wheel-Version: 1.0
Generator: cyclotron
Root-Is-Purelib: true
Tag: py3-none-any
`;

const entryPoints = `[pygments.styles]
cyclotron-dark = ${pkg}:CyclotronDarkStyle
cyclotron-light = ${pkg}:CyclotronLightStyle
`;

/** A wheel's RECORD: each file with its urlsafe-base64 sha256 and size. */
const record = (files: { path: string; content: string }[], self: string) =>
  [
    ...files.map(({ path, content }) => {
      const bytes = Buffer.from(content);
      const hash = createHash('sha256').update(bytes).digest('base64url');
      return `${path},sha256=${hash},${bytes.length}`;
    }),
    `${self},,`,
    '',
  ].join('\n');

const wheel = (t: Tokens) => {
  const info = `${dist}.dist-info`;
  const files = [
    { path: `${pkg}/__init__.py`, content: module(t) },
    { path: `${info}/METADATA`, content: metadata(t) },
    { path: `${info}/WHEEL`, content: wheelInfo },
    { path: `${info}/entry_points.txt`, content: entryPoints },
  ];
  return [...files, { path: `${info}/RECORD`, content: record(files, `${info}/RECORD`) }];
};

// ---- CSS --------------------------------------------------------------------

interface Css {
  color?: Slot;
  bold?: boolean;
  italic?: boolean;
}

const own = new Map(table);

/** A token's style after inheritance: each ancestor's words, then its own. */
const effective = (token: string): Css => {
  const parts = token.split('.');
  const chain = ['Token', ...parts.map((_, i) => parts.slice(0, i + 1).join('.'))];
  const css: Css = {};
  for (const word of chain.flatMap((tok) => own.get(tok)?.split(' ') ?? [])) {
    if (word === 'bold' || word === 'nobold') css.bold = word === 'bold';
    else if (word === 'italic' || word === 'noitalic') css.italic = word === 'italic';
    else css.color = word as Slot;
  }
  return css;
};

type Mode = 'light' | 'dark' | 'auto';
const titles = { auto: '(light and dark)', light: 'Light', dark: 'Dark' };
const schemes = { auto: 'light dark', light: 'light', dark: 'dark' };

const autoNote = ` *
 * Follows the system appearance. To follow your page's color-scheme instead,
 * add:  .highlight, .highlighttable { color-scheme: inherit; }
`;

const stylesheet = (t: Tokens, mode: Mode) => {
  const light = variant(t, 'light');
  const dark = variant(t, 'dark');
  const c = (slot: Slot) => (mode === 'auto' ? `light-dark(${light[slot]}, ${dark[slot]})` : variant(t, mode)[slot]);
  const rule = (cls: string, css: Css) => {
    const decls = [
      css.color && `color: ${c(css.color)}`,
      css.bold && 'font-weight: bold',
      css.italic && 'font-style: italic',
    ].filter(Boolean);
    return decls.length ? `.highlight .${cls} { ${decls.join('; ')} }` : '';
  };
  return `/* ${t.name} ${titles[mode]} for Pygments' HTML output.
${generatedNote(' *')}
 *
 * Styles the .highlight markup from Pygments' HtmlFormatter, Rouge, MkDocs
 * codehilite and Pelican.
${mode === 'auto' ? autoNote : ''} */

.highlight,
.highlighttable { color-scheme: ${schemes[mode]}; }

.highlight { background: ${c('bg')}; color: ${c('fg')}; }
.highlight .hll { background-color: ${c('highlight')}; }

td.linenos .normal,
span.linenos { color: ${c('muted')}; background-color: transparent; padding-left: 5px; padding-right: 5px; }
td.linenos .special,
span.linenos.special { color: ${c('fg')}; background-color: ${c('highlight')}; padding-left: 5px; padding-right: 5px; }

${classes
  .map(([tok, cls]) => rule(cls, effective(tok)))
  .filter(Boolean)
  .join('\n')}
`;
};

const generate: Generator = (t) => [
  { path: `pygments/${dist}-py3-none-any.whl`, archive: wheel(t) },
  { path: 'pygments/pygments-cyclotron.css', content: stylesheet(t, 'auto') },
  { path: 'pygments/pygments-cyclotron-light.css', content: stylesheet(t, 'light') },
  { path: 'pygments/pygments-cyclotron-dark.css', content: stylesheet(t, 'dark') },
];
export default generate;
