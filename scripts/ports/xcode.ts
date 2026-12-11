// The Xcode themes (.xccolortheme, a property list): source syntax colors with
// the Neovim roles, the editor background, current line, selection and
// cursor on the usual tiers, plus the console and rendered-markup colors.
// Xcode lists a theme under its file name, so install them as
// "Cyclotron Dark.xccolortheme" and "Cyclotron Light.xccolortheme".

import { rgb, variants, type Generator, type Slot, type Variant } from '../lib/tokens.ts';

const font = {
  plain: 'SFMono-Regular - 13.0',
  bold: 'SFMono-Bold - 13.0',
  italic: 'SFMono-RegularItalic - 13.0',
  text: '.AppleSystemUIFont - 13.0',
  textBold: '.AppleSystemUIFontBold - 13.0',
  textItalic: '.AppleSystemUIFontItalic - 13.0',
  heading: '.AppleSystemUIFont - 24.0',
  subheading: '.AppleSystemUIFont - 18.0',
  otherHeading: '.AppleSystemUIFont - 14.0',
};

/** xcode.syntax.<key> → color, font. */
const syntax: [string, Slot, keyof typeof font][] = [
  ['plain', 'fg', 'plain'],
  ['comment', 'comment', 'italic'],
  ['comment.doc', 'comment', 'italic'],
  ['comment.doc.keyword', 'dim', 'italic'],
  ['mark', 'dim', 'bold'],
  ['string', 'string', 'plain'],
  ['character', 'green', 'plain'],
  ['number', 'constant', 'plain'],
  ['keyword', 'keyword', 'plain'],
  ['preprocessor', 'preproc', 'plain'],
  ['attribute', 'preproc', 'plain'],
  ['url', 'teal', 'plain'],
  ['declaration.type', 'type', 'plain'],
  ['declaration.other', 'func', 'plain'],
  ['identifier.class', 'type', 'plain'],
  ['identifier.class.system', 'type', 'plain'],
  ['identifier.type', 'type', 'plain'],
  ['identifier.type.system', 'type', 'plain'],
  ['identifier.function', 'func', 'plain'],
  ['identifier.function.system', 'func', 'plain'],
  ['identifier.constant', 'constant', 'plain'],
  ['identifier.constant.system', 'constant', 'plain'],
  ['identifier.macro', 'preproc', 'plain'],
  ['identifier.macro.system', 'preproc', 'plain'],
  ['identifier.variable', 'fg', 'plain'],
  ['identifier.variable.system', 'module', 'plain'],
  ['markup.code', 'green', 'plain'],
  ['markup.aside.kind', 'dim', 'textBold'],
];

/** "r g b a" with each channel from 0 to 1, as Xcode writes colors. */
const color = (hex: string, a = 1) => [...rgb(hex).map((c) => (c / 255).toFixed(6)), a.toString()].join(' ');

const str = (s: string) => `<string>${s}</string>`;

const dict = (entries: [string, string][], indent: string) =>
  `<dict>\n${entries.map(([k, v]) => `${indent}\t<key>${k}</key>\n${indent}\t${v}`).join('\n')}\n${indent}</dict>`;

const theme = (v: Variant) => {
  const c = (slot: Slot, a = 1) => str(color(v[slot], a));
  const f = (k: keyof typeof font) => str(font[k]);
  const top: [string, string][] = [
    // Console: input in the accent, output in fg, the debugger prompt dim.
    ['DVTConsoleDebuggerInputTextColor', c('fg')],
    ['DVTConsoleDebuggerInputTextFont', f('bold')],
    ['DVTConsoleDebuggerOutputTextColor', c('dim')],
    ['DVTConsoleDebuggerOutputTextFont', f('plain')],
    ['DVTConsoleDebuggerPromptTextColor', c('func')],
    ['DVTConsoleDebuggerPromptTextFont', f('bold')],
    ['DVTConsoleExectuableInputTextColor', c('fg')],
    ['DVTConsoleExectuableInputTextFont', f('plain')],
    ['DVTConsoleExectuableOutputTextColor', c('fg')],
    ['DVTConsoleExectuableOutputTextFont', f('plain')],
    ['DVTConsoleTextBackgroundColor', c('bg')],
    ['DVTConsoleTextInsertionPointColor', c('accent')],
    ['DVTConsoleTextSelectionColor', c('highlight')],
    ['DVTDebuggerInstructionPointerColor', c('teal')],
    ['DVTFontAndColorVersion', '<integer>1</integer>'],
    ['DVTLineSpacing', '<real>1.1</real>'],

    // Rendered documentation comments and playground markup.
    ['DVTMarkupTextBackgroundColor', c('surface')],
    ['DVTMarkupTextBorderColor', c('border')],
    ['DVTMarkupTextCodeFont', f('plain')],
    ['DVTMarkupTextEmphasisColor', c('fg')],
    ['DVTMarkupTextEmphasisFont', f('textItalic')],
    ['DVTMarkupTextInlineCodeColor', c('green')],
    ['DVTMarkupTextLinkColor', c('teal')],
    ['DVTMarkupTextLinkFont', f('text')],
    ['DVTMarkupTextNormalColor', c('fg')],
    ['DVTMarkupTextNormalFont', f('text')],
    ['DVTMarkupTextOtherHeadingColor', c('orange')],
    ['DVTMarkupTextOtherHeadingFont', f('otherHeading')],
    ['DVTMarkupTextPrimaryHeadingColor', c('orange')],
    ['DVTMarkupTextPrimaryHeadingFont', f('heading')],
    ['DVTMarkupTextSecondaryHeadingColor', c('orange')],
    ['DVTMarkupTextSecondaryHeadingFont', f('subheading')],
    ['DVTMarkupTextStrongColor', c('fg')],
    ['DVTMarkupTextStrongFont', f('textBold')],

    // Scroll bar markers.
    ['DVTScrollbarMarkerAnalyzerColor', c('blue')],
    ['DVTScrollbarMarkerBreakpointColor', c('teal')],
    ['DVTScrollbarMarkerDiffColor', c('changed')],
    ['DVTScrollbarMarkerDiffConflictColor', c('red')],
    ['DVTScrollbarMarkerErrorColor', c('error')],
    ['DVTScrollbarMarkerRuntimeIssueColor', c('purple')],
    ['DVTScrollbarMarkerWarningColor', c('warning')],

    // Editor
    ['DVTSourceTextBackground', c('bg')],
    ['DVTSourceTextBlockDimBackgroundColor', c('surface')],
    ['DVTSourceTextCurrentLineHighlightColor', c('surface')],
    ['DVTSourceTextInsertionPointColor', c('accent')],
    ['DVTSourceTextInvisiblesColor', c('border')],
    ['DVTSourceTextSelectionColor', c('highlight')],
    [
      'DVTSourceTextSyntaxColors',
      dict(
        syntax.map(([k, s]) => [`xcode.syntax.${k}`, c(s)]),
        '\t',
      ),
    ],
    [
      'DVTSourceTextSyntaxFonts',
      dict(
        syntax.map(([k, , fk]) => [`xcode.syntax.${k}`, f(fk)]),
        '\t',
      ),
    ],
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
${dict(top, '')}
</plist>
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `xcode/cyclotron-${v.id}.xccolortheme`, content: theme(v) }));
export default generate;
