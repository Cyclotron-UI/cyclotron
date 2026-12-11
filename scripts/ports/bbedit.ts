// The BBEdit color schemes (.bbColorScheme, a property list): the language
// module colors with the Neovim roles, the editor background, current line,
// selection and invisibles on the usual tiers, and the Compare tints from the
// editor diff colors. BBEdit 13 or later keeps one scheme for light mode and
// one for dark mode and switches with the system appearance. It lists a
// scheme under its file name, so install them as "Cyclotron Dark" and
// "Cyclotron Light".

import { generatedText } from '../lib/text.ts';
import { variants, type Generator, type Slot, type Variant } from '../lib/tokens.ts';

/** com.barebones.bblm.<key> → color. */
const syntax: [string, Slot][] = [
  ['code', 'fg'],
  ['comment', 'comment'],
  ['keyword', 'keyword'],
  ['keyword-argument-name', 'dim'],
  ['predefined-symbol', 'module'],
  ['indexed-symbol', 'func'],
  ['variable', 'fg'],
  ['number', 'constant'],
  ['string', 'string'],
  ['heredoc-string', 'string'],
  ['preprocessor', 'preproc'],
  ['file-include', 'preproc'],
  ['syntax-error', 'error'],

  // Markup
  ['sgml-tag', 'func'],
  ['xml-empty', 'func'],
  ['sgml-decl', 'preproc'],
  ['sgml-entity', 'constant'],
  ['sgml-cdata', 'comment'],
  ['xml-pi', 'preproc'],
  ['html.attribute-name', 'type'],
  ['html.attribute-value', 'string'],
  ['html.anchor', 'teal'],
  ['html.image', 'teal'],

  // CSS
  ['css.property', 'module'],
  ['css.vendor-property', 'module'],
  ['css.custom-property', 'storage'],
  ['css.color-spec', 'constant'],

  // Markdown
  ['markdown.Keyword', 'keyword'],
  ['markdown.ListItemMarker', 'keyword'],
  ['markdown.Emph', 'type'],
  ['markdown.HorizontalRule', 'muted'],
  ['markdown.QuoteMarker', 'muted'],
  ['markdown.QuotedContent', 'dim'],
  ['markdown.InlineCode', 'string'],
  ['markdown.Pre', 'string'],
  ['markdown.InlineLinkText', 'teal'],
  ['markdown.ImageAltText', 'teal'],
  ['markdown.ImageId', 'dim'],
  ['markdown.LinkDefId', 'dim'],
  ['markdown.LinkDefTitle', 'string'],
  ['markdown.LinkDefUrl', 'teal'],

  // Grep patterns
  ['grep.metachar', 'keyword'],
  ['grep.repeat', 'keyword'],
  ['grep.repeat-data', 'constant'],
  ['grep.escape-sequence', 'constant'],
  ['grep.metasequence', 'preproc'],
  ['grep.charclass', 'type'],
  ['grep.posix-name', 'type'],

  // Language specifics
  ['JavaScript.regexp', 'string'],
  ['ruby.regexp', 'string'],
  ['ruby.symbol', 'constant'],
  ['Pyth.decorator', 'preproc'],
  ['Pyth.triple-string', 'string'],
  ['perl.generic-string', 'string'],
  ['perl.pre-generic-string', 'dim'],
  ['perl.outer-pod', 'comment'],
  ['TeX.math-string', 'constant'],
  ['TeX.param-content', 'type'],
  ['TeX.verbatim', 'string'],
  ['verilog-hdl.comment-1', 'comment'],
  ['verilog-hdl.comment-2', 'comment'],
  ['verilog-hdl.comment-3', 'comment'],
  ['verilog-hdl.input-type', 'type'],
  ['verilog-hdl.output-type', 'type'],
  ['verilog-hdl.register-type', 'storage'],
  ['verilog-hdl.wire-type', 'storage'],
  ['vhdl.comment-1', 'comment'],
  ['vhdl.comment-2', 'comment'],
  ['vhdl.comment-3', 'comment'],
];

const scheme = (v: Variant) => {
  const colors: [string, string][] = [
    ['BackgroundColor', v.bg],
    ['InsertionPointLineHighlightColor', v.surface],
    ['PrimaryHighlightColor', v.highlight],
    ['SecondaryHighlightColor', v.border],
    ['InvisibleSpacesColor', v.highlight],
    ['InvisibleOthersColor', v.muted],
    ['SpellingColor', v.error],
    ['DifferenceHighlightColor', v.diff.change],
    ['SublineDifferenceHighlightColor', v.diff.text],
    ...syntax.map(([key, slot]): [string, string] => [`com.barebones.bblm.${key}`, v[slot]]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<!--
${v.title}, for BBEdit.
${generatedText}
-->
<plist version="1.0">
<dict>
\t<key>BBEditDocumentType</key>
\t<string>ColorScheme</string>
\t<key>ColorSchemeFormatVersion</key>
\t<integer>3</integer>
\t<key>HighlightInsertionPoint</key>
\t<true/>
\t<key>UseCustomHighlightColor</key>
\t<true/>
${colors.map(([k, hex]) => `\t<key>${k}</key>\n\t<string>${hex}</string>`).join('\n')}
</dict>
</plist>
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `bbedit/cyclotron-${v.id}.bbColorScheme`, content: scheme(v) }));
export default generate;
