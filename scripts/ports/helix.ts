// The Helix themes (TOML): syntax scopes with the Neovim roles, and the UI on
// the same tiers: surface for the status line and popups, highlight for the
// selection, the orange accent on the primary cursor and current line number.
// Every style names a color from the [palette] table at the end.

import { generatedNote } from '../lib/text.ts';
import { roles, variants, type Generator, type Meaning, type Role, type Variant } from '../lib/tokens.ts';

type Name = Role | Meaning | `diag_${'error' | 'warn' | 'info' | 'hint'}` | `diff_${'add' | 'change' | 'delete'}`;

interface Style {
  fg?: Name;
  bg?: Name;
  underline?: { color: Name; style: 'curl' | 'line' | 'dotted' | 'dashed' };
  modifiers?: string[];
}

const scopes: [string, Style | Name][] = [
  // Syntax
  ['attribute', 'preproc'],
  ['type', 'type'],
  ['type.builtin', { fg: 'type', modifiers: ['italic'] }],
  ['type.enum.variant', 'constant'],
  ['constructor', 'type'],
  ['constant', 'constant'],
  ['constant.builtin', 'constant'],
  ['constant.character', 'green'],
  ['constant.character.escape', 'constant'],
  ['constant.numeric', 'constant'],
  ['string', 'string'],
  ['string.regexp', 'pink'],
  ['string.special', 'constant'],
  ['string.special.symbol', 'constant'],
  ['string.special.url', { fg: 'teal', modifiers: ['underlined'] }],
  ['comment', { fg: 'comment', modifiers: ['italic'] }],
  ['variable', 'fg'],
  ['variable.builtin', 'pink'],
  ['variable.parameter', 'dim'],
  ['variable.other.member', 'fg'],
  ['label', 'preproc'],
  ['punctuation', 'punct'],
  ['punctuation.special', 'keyword'],
  ['keyword', 'keyword'],
  ['keyword.control.exception', 'red'],
  ['keyword.control.import', 'preproc'],
  ['keyword.directive', 'preproc'],
  ['keyword.storage.modifier', 'storage'],
  ['operator', 'punct'],
  ['function', 'func'],
  ['function.builtin', 'func'],
  ['function.macro', 'preproc'],
  ['tag', 'orange'],
  ['tag.attribute', 'teal'],
  ['namespace', 'module'],
  ['special', 'amber'],

  // Markup
  ['markup.heading', { fg: 'orange', modifiers: ['bold'] }],
  ['markup.heading.marker', 'muted'],
  ['markup.list', 'orange'],
  ['markup.bold', { modifiers: ['bold'] }],
  ['markup.italic', { modifiers: ['italic'] }],
  ['markup.strikethrough', { modifiers: ['crossed_out'] }],
  ['markup.link.url', { fg: 'teal', modifiers: ['underlined'] }],
  ['markup.link.text', 'teal'],
  ['markup.link.label', 'blue'],
  ['markup.quote', { fg: 'muted', modifiers: ['italic'] }],
  ['markup.raw', 'green'],

  // Version control
  ['diff.plus', 'added'],
  ['diff.minus', 'removed'],
  ['diff.delta', 'changed'],
  ['diff.delta.moved', 'purple'],

  // Editor
  ['ui.background', { fg: 'fg', bg: 'bg' }],
  ['ui.background.separator', 'border'],
  ['ui.text', 'fg'],
  ['ui.text.focus', { fg: 'fg', bg: 'highlight', modifiers: ['bold'] }],
  ['ui.text.inactive', 'muted'],
  ['ui.text.info', 'dim'],
  ['ui.text.directory', 'teal'],
  ['ui.cursor', { fg: 'bg', bg: 'dim' }],
  ['ui.cursor.primary', { fg: 'bg', bg: 'accent' }],
  ['ui.cursor.primary.insert', { fg: 'bg', bg: 'accent' }],
  ['ui.cursor.primary.select', { fg: 'bg', bg: 'purple' }],
  ['ui.cursor.select', { fg: 'bg', bg: 'purple' }],
  ['ui.cursor.match', { bg: 'highlight', modifiers: ['bold'] }],
  ['ui.cursorline.primary', { bg: 'surface' }],
  ['ui.selection', { bg: 'highlight' }],
  ['ui.selection.primary', { bg: 'highlight' }],
  ['ui.highlight', { bg: 'highlight' }],
  ['ui.gutter', { bg: 'bg' }],
  ['ui.linenr', 'muted'],
  ['ui.linenr.selected', { fg: 'accent', modifiers: ['bold'] }],
  ['ui.virtual.ruler', { bg: 'surface' }],
  ['ui.virtual.whitespace', 'border'],
  ['ui.virtual.indent-guide', 'border'],
  ['ui.virtual.inlay-hint', { fg: 'muted', bg: 'surface' }],
  ['ui.virtual.wrap', 'border'],
  ['ui.virtual.jump-label', { fg: 'accent', modifiers: ['bold'] }],

  // Status line: the mode chip in the Yazi and Neovim mode colors.
  ['ui.statusline', { fg: 'fg', bg: 'surface' }],
  ['ui.statusline.inactive', { fg: 'muted', bg: 'surface' }],
  ['ui.statusline.normal', { fg: 'bg', bg: 'fg', modifiers: ['bold'] }],
  ['ui.statusline.insert', { fg: 'bg', bg: 'accent', modifiers: ['bold'] }],
  ['ui.statusline.select', { fg: 'bg', bg: 'green', modifiers: ['bold'] }],
  ['ui.statusline.separator', 'border'],
  ['ui.bufferline', { fg: 'muted', bg: 'surface' }],
  ['ui.bufferline.active', { fg: 'fg', bg: 'bg', modifiers: ['bold'] }],
  ['ui.bufferline.background', { bg: 'surface' }],

  // Popups and menus on the surface tier.
  ['ui.popup', { fg: 'fg', bg: 'surface' }],
  ['ui.window', 'border'],
  ['ui.help', { fg: 'fg', bg: 'surface' }],
  ['ui.menu', { fg: 'fg', bg: 'surface' }],
  ['ui.menu.selected', { fg: 'fg', bg: 'highlight', modifiers: ['bold'] }],
  ['ui.menu.scroll', { fg: 'muted', bg: 'surface' }],
  ['ui.picker.header', { fg: 'dim', modifiers: ['bold'] }],

  // Diagnostics
  ['error', 'error'],
  ['warning', 'warning'],
  ['info', 'info'],
  ['hint', 'hint'],
  ['diagnostic.error', { underline: { color: 'error', style: 'curl' }, bg: 'diag_error' }],
  ['diagnostic.warning', { underline: { color: 'warning', style: 'curl' }, bg: 'diag_warn' }],
  ['diagnostic.info', { underline: { color: 'info', style: 'curl' } }],
  ['diagnostic.hint', { underline: { color: 'hint', style: 'curl' } }],
  ['diagnostic.unnecessary', { modifiers: ['dim'] }],
  ['diagnostic.deprecated', { modifiers: ['crossed_out'] }],
];

const name = (n: Name) => `"${n}"`;

const value = (s: Style | Name) => {
  if (typeof s === 'string') return name(s);
  const parts = [
    s.fg && `fg = ${name(s.fg)}`,
    s.bg && `bg = ${name(s.bg)}`,
    s.underline && `underline = { color = ${name(s.underline.color)}, style = "${s.underline.style}" }`,
    s.modifiers && `modifiers = [${s.modifiers.map((m) => `"${m}"`).join(', ')}]`,
  ].filter(Boolean);
  return `{ ${parts.join(', ')} }`;
};

const width = Math.max(...scopes.map(([k]) => k.length + 2));

const palette = (v: Variant) => {
  // Only the meanings the scopes use, so the table stays readable.
  const used = new Set<string>();
  for (const [, s] of scopes) {
    if (typeof s === 'string') used.add(s);
    else for (const n of [s.fg, s.bg, s.underline?.color]) if (n) used.add(n);
  }
  const entries: [string, string][] = [
    ...roles.map((r) => [r, v[r]] as [string, string]),
    ['diag_error', v.diag.error],
    ['diag_warn', v.diag.warn],
    ['diag_info', v.diag.info],
    ['diag_hint', v.diag.hint],
    ['diff_add', v.diff.add],
    ['diff_change', v.diff.change],
    ['diff_delete', v.diff.delete],
  ];
  const meanings = [...used].filter((n) => !entries.some(([k]) => k === n)).sort();
  entries.push(...meanings.map((m) => [m, v[m as Meaning]] as [string, string]));
  const pad = Math.max(...entries.map(([k]) => k.length));
  return entries.map(([k, hex]) => `${k.padEnd(pad)} = "${hex}"`).join('\n');
};

const theme = (v: Variant) => `# ${v.title}, for Helix.
${generatedNote('#')}

${scopes.map(([k, s]) => `${`"${k}"`.padEnd(width)} = ${value(s)}`).join('\n')}

[palette]
${palette(v)}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `helix/cyclotron_${v.id}.toml`, content: theme(v) }));
export default generate;
