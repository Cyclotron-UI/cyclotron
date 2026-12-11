// The Cyclotron TextMate theme (.tmTheme), shared by the bat and Yazi ports.
// Scopes and roles follow the Sublime Text scheme.

import { generatedBy } from './text.ts';
import type { Slot, Variant } from './tokens.ts';

interface Style {
  foreground?: Slot;
  background?: Slot;
  fontStyle?: string;
}

/** Editor-wide settings, in file order. */
const globals: [string, Slot][] = [
  ['background', 'bg'],
  ['foreground', 'fg'],
  ['caret', 'accent'],
  ['lineHighlight', 'surface'],
  ['selection', 'highlight'],
  ['selectionForeground', 'fg'],
  ['invisibles', 'border'],
  ['gutter', 'bg'],
  ['gutterForeground', 'muted'],
  ['findHighlight', 'currentMatch'],
  ['findHighlightForeground', 'bg'],
  ['lineDiffAdded', 'added'],
  ['lineDiffModified', 'yellow'],
  ['lineDiffDeleted', 'removed'],
];

const rules: [string, string, Style][] = [
  ['Comment', 'comment, punctuation.definition.comment', { foreground: 'comment', fontStyle: 'italic' }],
  ['Delimiters', 'punctuation, meta.brace, meta.delimiter', { foreground: 'punct' }],
  ['Operators', 'keyword.operator', { foreground: 'punct' }],
  ['Variables', 'variable, variable.other', { foreground: 'fg' }],
  ['Parameters', 'variable.parameter', { foreground: 'dim' }],
  ['Builtin variables', 'variable.language', { foreground: 'pink' }],
  ['Members', 'variable.other.member, meta.object-literal.key, support.type.property-name', { foreground: 'fg' }],
  ['Constants', 'constant.numeric, constant.language, constant.other', { foreground: 'constant' }],
  ['Characters', 'constant.character', { foreground: 'green' }],
  ['Strings', 'string, string.quoted, punctuation.definition.string', { foreground: 'string' }],
  ['Regexps', 'string.regexp', { foreground: 'pink' }],
  ['Escapes', 'constant.character.escape, constant.other.placeholder', { foreground: 'constant' }],
  ['Links', 'string.other.link, markup.underline.link', { foreground: 'teal', fontStyle: 'underline' }],
  [
    'Types and classes',
    'entity.name.class, entity.name.type, entity.other.inherited-class, support.class, support.type',
    { foreground: 'type' },
  ],
  ['Builtin types', 'storage.type.primitive, support.type.builtin', { foreground: 'type', fontStyle: 'italic' }],
  [
    'Functions',
    'entity.name.function, meta.function-call, support.function, keyword.other.special-method',
    { foreground: 'func' },
  ],
  ['Keywords', 'keyword, storage, storage.type', { foreground: 'keyword' }],
  ['Storage modifiers', 'storage.modifier', { foreground: 'storage' }],
  ['Lua local', 'storage.modifier.lua', { foreground: 'orange' }],
  ['Exceptions', 'keyword.control.exception, keyword.control.trycatch', { foreground: 'red' }],
  [
    'Preprocessor',
    'meta.preprocessor, keyword.control.import, keyword.other.import, entity.name.function.preprocessor, entity.name.function.macro',
    { foreground: 'preproc' },
  ],
  [
    'Attributes',
    'meta.attribute, meta.annotation, storage.type.annotation, entity.name.function.decorator',
    { foreground: 'preproc' },
  ],
  ['Namespaces', 'entity.name.namespace, entity.name.module, support.module', { foreground: 'module' }],
  ['Tags', 'entity.name.tag', { foreground: 'orange' }],
  ['Tag delimiters', 'punctuation.definition.tag', { foreground: 'muted' }],
  ['Tag attributes', 'entity.other.attribute-name', { foreground: 'teal' }],
  ['Library constants', 'support.constant, constant.other.symbol', { foreground: 'constant' }],
  ['Special', 'keyword.other.unit, support.other', { foreground: 'amber' }],
  ['Invalid', 'invalid, invalid.illegal', { foreground: 'bg', background: 'red' }],
  ['Deprecated', 'invalid.deprecated', { foreground: 'muted', fontStyle: 'strikethrough' }],
  ['Diff header', 'meta.diff, meta.diff.header', { foreground: 'blue' }],
  ['Diff range', 'meta.diff.range', { foreground: 'purple' }],
  ['Diff inserted', 'markup.inserted', { foreground: 'added' }],
  ['Diff deleted', 'markup.deleted', { foreground: 'removed' }],
  ['Diff changed', 'markup.changed', { foreground: 'yellow' }],
  ['Markup heading', 'markup.heading, markup.heading entity.name', { foreground: 'orange', fontStyle: 'bold' }],
  ['Markup bold', 'markup.bold', { fontStyle: 'bold' }],
  ['Markup italic', 'markup.italic', { fontStyle: 'italic' }],
  ['Markup underline', 'markup.underline', { fontStyle: 'underline' }],
  [
    'Markup list',
    'markup.list punctuation.definition.list_item, punctuation.definition.list.begin',
    { foreground: 'orange' },
  ],
  ['Markup quote', 'markup.quote', { foreground: 'muted', fontStyle: 'italic' }],
  ['Markup raw', 'markup.raw', { foreground: 'green' }],
];

/** Fixed per variant so editors that key on the UUID keep recognizing the theme. */
const uuid: Record<Variant['id'], string> = {
  dark: 'C09A621C-5415-585F-A5A5-26165EDAC2B9',
  light: '6B4873E5-4E70-5BD0-AD59-DFD4BD430AE8',
};

const entry = (indent: string, key: string, value: string) =>
  `${indent}<key>${key}</key>\n${indent}<string>${value}</string>\n`;

const rule = (v: Variant, [name, scope, s]: [string, string, Style]) => {
  const i = '\t\t\t\t';
  const settings =
    (s.foreground ? entry(i, 'foreground', v[s.foreground]) : '') +
    (s.background ? entry(i, 'background', v[s.background]) : '') +
    (s.fontStyle ? entry(i, 'fontStyle', s.fontStyle) : '');
  return `\t\t<dict>
${entry('\t\t\t', 'name', name)}${entry('\t\t\t', 'scope', scope)}\t\t\t<key>settings</key>
\t\t\t<dict>
${settings}\t\t\t</dict>
\t\t</dict>
`;
};

export const tmTheme = (v: Variant) => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>name</key>
	<string>cyclotron-${v.id}</string>
	<key>semanticClass</key>
	<string>theme.${v.id}.cyclotron-${v.id}</string>
	<key>colorSpaceName</key>
	<string>sRGB</string>
	<key>author</key>
	<string>${generatedBy}</string>
	<key>comment</key>
	<string>${v.title}</string>
	<key>uuid</key>
	<string>${uuid[v.id]}</string>
	<key>settings</key>
	<array>
		<dict>
			<key>settings</key>
			<dict>
${globals.map(([k, r]) => entry('\t\t\t\t', k, v[r])).join('')}\t\t\t</dict>
		</dict>
${rules.map((r) => rule(v, r)).join('')}\t</array>
</dict>
</plist>
`;
