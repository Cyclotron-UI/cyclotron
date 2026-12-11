// The JetBrains port, for IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider and
// the rest of the family. Two outputs:
//
// - cyclotron-{dark,light}.icls: editor color schemes alone, imported under
//   Settings → Editor → Color Scheme. They set the language-agnostic DEFAULT_*
//   attributes, which every language inherits unless it overrides them, with
//   the Neovim roles; plus diagnostics, search, diff and VCS, the console and
//   terminal ANSI colors, and the gutter, caret and selection.
// - cyclotron.jar: a theme plugin, installed from disk, that pairs each scheme
//   with a UI theme so the whole IDE switches together, and that "Sync with
//   OS" can pick by appearance.

import { mix } from '../lib/mix.ts';
import { generatedText } from '../lib/text.ts';
import { alpha, variants, type Generator, type Tokens, type Variant } from '../lib/tokens.ts';

// ---- Editor color scheme ----------------------------------------------------

/** Scheme files want bare lowercase hex. */
const h = (hex: string) => hex.slice(1).toLowerCase();

const FONT = { plain: 0, bold: 1, italic: 2, boldItalic: 3 };
const EFFECT = { box: 0, underline: 1, wave: 2, strikeout: 3, boldUnderline: 4, dotted: 5 };

interface Attr {
  fg?: string;
  bg?: string;
  font?: number;
  effect?: string;
  effectType?: number;
  stripe?: string;
}

/** An attribute's own values, or (as a string) the attribute it inherits from. */
type AttrDef = Attr | string;

const attrXml = (name: string, a: AttrDef) => {
  if (typeof a === 'string') return `    <option name="${name}" baseAttributes="${a}" />`;
  const opts: [string, string | number | undefined][] = [
    ['FOREGROUND', a.fg && h(a.fg)],
    ['BACKGROUND', a.bg && h(a.bg)],
    ['FONT_TYPE', a.font],
    ['EFFECT_COLOR', a.effect && h(a.effect)],
    ['EFFECT_TYPE', a.effect ? (a.effectType ?? EFFECT.underline) : undefined],
    ['ERROR_STRIPE_COLOR', a.stripe && h(a.stripe)],
  ];
  const body = opts
    .filter(([, val]) => val !== undefined)
    .map(([k, val]) => `        <option name="${k}" value="${val}" />`)
    .join('\n');
  return `    <option name="${name}">
      <value>
${body}
      </value>
    </option>`;
};

/** Console output names, in ANSI slot order 0–15. */
const consoleNames = [
  'BLACK',
  'RED',
  'GREEN',
  'YELLOW',
  'BLUE',
  'MAGENTA',
  'CYAN',
  'GRAY',
  'DARKGRAY',
  'RED_BRIGHT',
  'GREEN_BRIGHT',
  'YELLOW_BRIGHT',
  'BLUE_BRIGHT',
  'MAGENTA_BRIGHT',
  'CYAN_BRIGHT',
  'WHITE',
];

/** The block terminal (2024.2 and later) names the same slots differently. */
const blockTerminal = (i: number) => {
  const base = ['BLACK', 'RED', 'GREEN', 'YELLOW', 'BLUE', 'MAGENTA', 'CYAN', 'WHITE'][i % 8];
  return `BLOCK_TERMINAL_${base}${i < 8 ? '' : '_BRIGHT'}`;
};

const colorOptions = (v: Variant): [string, string][] => [
  ['CARET_COLOR', v.accent],
  ['CARET_ROW_COLOR', v.surface],
  ['SELECTION_BACKGROUND', v.highlight],
  ['SELECTION_FOREGROUND', ''],
  ['LINE_NUMBERS_COLOR', v.muted],
  ['LINE_NUMBER_ON_CARET_ROW_COLOR', v.accent],
  ['GUTTER_BACKGROUND', v.bg],
  ['INDENT_GUIDE', v.border],
  ['SELECTED_INDENT_GUIDE', v.muted],
  ['VISUAL_INDENT_GUIDE', v.border],
  ['RIGHT_MARGIN_COLOR', v.border],
  ['WHITESPACES', v.border],
  ['SOFT_WRAP_SIGN_COLOR', v.muted],
  ['METHOD_SEPARATORS_COLOR', v.border],
  ['TEARLINE_COLOR', v.border],
  ['SELECTED_TEARLINE_COLOR', v.muted],
  ['FOLDED_TEXT_BORDER_COLOR', v.border],
  ['SEPARATOR_ABOVE_COLOR', v.border],
  ['SEPARATOR_BELOW_COLOR', v.border],

  // Popups and hints
  ['DOCUMENTATION_COLOR', v.surface],
  ['LOOKUP_COLOR', v.surface],
  ['INFORMATION_HINT', v.surface],
  ['QUESTION_HINT', v.surface],
  ['ERROR_HINT', v.diag.error],
  ['DOC_COMMENT_LINK', v.teal],

  // Consoles
  ['CONSOLE_BACKGROUND_KEY', v.bg],
  ['BLOCK_TERMINAL_DEFAULT_BACKGROUND', v.bg],
  ['BLOCK_TERMINAL_DEFAULT_FOREGROUND', v.fg],

  // Version control in the gutter and annotations
  ['ADDED_LINES_COLOR', v.added],
  ['MODIFIED_LINES_COLOR', v.changed],
  ['DELETED_LINES_COLOR', v.removed],
  ['WHITESPACES_MODIFIED_LINES_COLOR', v.muted],
  ['IGNORED_ADDED_LINES_BORDER_COLOR', v.added],
  ['IGNORED_MODIFIED_LINES_BORDER_COLOR', v.changed],
  ['IGNORED_DELETED_LINES_BORDER_COLOR', v.removed],
  ['ANNOTATIONS_COLOR', v.dim],
  ['ANNOTATIONS_LAST_COMMIT_COLOR', v.accent],
  ['VCS_ANNOTATIONS_COLOR_1', mix(v.bg, v.blue, 0.18)],
  ['VCS_ANNOTATIONS_COLOR_2', mix(v.bg, v.purple, 0.18)],
  ['VCS_ANNOTATIONS_COLOR_3', mix(v.bg, v.teal, 0.18)],
  ['VCS_ANNOTATIONS_COLOR_4', mix(v.bg, v.green, 0.18)],
  ['VCS_ANNOTATIONS_COLOR_5', mix(v.bg, v.amber, 0.18)],

  // File status, in the project view and editor tabs
  ['FILESTATUS_ADDED', v.added],
  ['FILESTATUS_COPIED', v.added],
  ['FILESTATUS_addedOutside', v.added],
  ['FILESTATUS_IDEA_SVN_REPLACED', v.added],
  ['FILESTATUS_MODIFIED', v.changed],
  ['FILESTATUS_modifiedOutside', v.changed],
  ['FILESTATUS_NOT_CHANGED_IMMEDIATE', v.changed],
  ['FILESTATUS_NOT_CHANGED_RECURSIVE', v.changed],
  ['FILESTATUS_DELETED', v.removed],
  ['FILESTATUS_IDEA_FILESTATUS_DELETED_FROM_FILE_SYSTEM', v.removed],
  ['FILESTATUS_RENAMED', v.purple],
  ['FILESTATUS_MERGED', v.purple],
  ['FILESTATUS_UNKNOWN', v.red],
  ['FILESTATUS_IDEA_FILESTATUS_IGNORED', v.muted],
  ['FILESTATUS_IGNORE.PROJECT_VIEW.IGNORED', v.muted],
  ['FILESTATUS_HIJACKED', v.warning],
  ['FILESTATUS_SWITCHED', v.teal],
  ['FILESTATUS_OBSOLETE', v.muted],
  ['FILESTATUS_SUPPRESSED', v.muted],
  ['FILESTATUS_IDEA_FILESTATUS_MERGED_WITH_CONFLICTS', v.error],
  ['FILESTATUS_IDEA_FILESTATUS_MERGED_WITH_BOTH_CONFLICTS', v.error],
  ['FILESTATUS_IDEA_FILESTATUS_MERGED_WITH_PROPERTY_CONFLICTS', v.error],
  ['FILESTATUS_changelistConflict', v.error],

  // Scroll bars (alpha allowed here)
  ['ScrollBar.thumbColor', alpha(v.highlight, 0.6)],
  ['ScrollBar.hoverThumbColor', v.highlight],
  ['ScrollBar.Mac.thumbColor', alpha(v.highlight, 0.6)],
  ['ScrollBar.Mac.hoverThumbColor', v.highlight],
  ['ScrollBar.Transparent.thumbColor', alpha(v.highlight, 0.6)],
  ['ScrollBar.Transparent.hoverThumbColor', v.highlight],
  ['ScrollBar.Mac.Transparent.thumbColor', alpha(v.highlight, 0.6)],
  ['ScrollBar.Mac.Transparent.hoverThumbColor', v.highlight],
];

const attributes = (v: Variant): [string, AttrDef][] => {
  const comment: Attr = { fg: v.comment, font: FONT.italic };
  const punct: Attr = { fg: v.punct };
  // Search hits in the match yellow, as a solid tint: attribute backgrounds take no alpha.
  const match = mix(v.bg, v.match, 0.35);
  const wave = (c: string): Attr => ({ effect: c, effectType: EFFECT.wave, stripe: c });
  return [
    ['TEXT', { fg: v.fg, bg: v.bg }],

    // Language defaults; every language inherits these.
    ['DEFAULT_KEYWORD', { fg: v.keyword }],
    ['DEFAULT_IDENTIFIER', { fg: v.fg }],
    ['DEFAULT_NUMBER', { fg: v.constant }],
    ['DEFAULT_CONSTANT', { fg: v.constant }],
    ['DEFAULT_PREDEFINED_SYMBOL', { fg: v.module }],
    ['DEFAULT_STRING', { fg: v.string }],
    ['DEFAULT_VALID_STRING_ESCAPE', { fg: v.constant }],
    ['DEFAULT_INVALID_STRING_ESCAPE', { fg: v.error, ...wave(v.error) }],
    ['DEFAULT_LINE_COMMENT', comment],
    ['DEFAULT_BLOCK_COMMENT', comment],
    ['DEFAULT_DOC_COMMENT', comment],
    ['DEFAULT_DOC_COMMENT_TAG', { fg: v.dim, font: FONT.boldItalic }],
    ['DEFAULT_DOC_COMMENT_TAG_VALUE', { fg: v.dim, font: FONT.italic }],
    ['DEFAULT_DOC_MARKUP', { fg: v.dim }],
    ['DEFAULT_OPERATION_SIGN', punct],
    ['DEFAULT_BRACES', punct],
    ['DEFAULT_BRACKETS', punct],
    ['DEFAULT_PARENTHS', punct],
    ['DEFAULT_COMMA', punct],
    ['DEFAULT_DOT', punct],
    ['DEFAULT_SEMICOLON', punct],
    ['DEFAULT_FUNCTION_DECLARATION', { fg: v.func }],
    ['DEFAULT_FUNCTION_CALL', { fg: v.func }],
    ['DEFAULT_INSTANCE_METHOD', { fg: v.func }],
    ['DEFAULT_STATIC_METHOD', { fg: v.func, font: FONT.italic }],
    ['DEFAULT_CLASS_NAME', { fg: v.type }],
    ['DEFAULT_CLASS_REFERENCE', { fg: v.type }],
    ['DEFAULT_INTERFACE_NAME', { fg: v.type, font: FONT.italic }],
    ['DEFAULT_LOCAL_VARIABLE', { fg: v.fg }],
    ['DEFAULT_REASSIGNED_LOCAL_VARIABLE', { fg: v.fg, effect: v.muted, effectType: EFFECT.underline }],
    ['DEFAULT_PARAMETER', { fg: v.fg, font: FONT.italic }],
    ['DEFAULT_REASSIGNED_PARAMETER', { fg: v.fg, font: FONT.italic, effect: v.muted, effectType: EFFECT.underline }],
    ['DEFAULT_INSTANCE_FIELD', { fg: v.fg }],
    ['DEFAULT_STATIC_FIELD', { fg: v.constant, font: FONT.italic }],
    ['DEFAULT_GLOBAL_VARIABLE', { fg: v.fg }],
    ['DEFAULT_METADATA', { fg: v.preproc }],
    ['DEFAULT_LABEL', { fg: v.preproc }],
    ['DEFAULT_TAG', { fg: v.func }],
    ['DEFAULT_ATTRIBUTE', { fg: v.type }],
    ['DEFAULT_ENTITY', { fg: v.constant }],
    ['DEFAULT_TEMPLATE_LANGUAGE_COLOR', { fg: v.fg }],
    ['DEFAULT_HIGHLIGHTED_REFERENCE', { fg: v.accent }],
    ['CUSTOM_KEYWORD1_ATTRIBUTES', { fg: v.keyword }],
    ['CUSTOM_KEYWORD2_ATTRIBUTES', { fg: v.storage }],
    ['CUSTOM_KEYWORD3_ATTRIBUTES', { fg: v.module }],
    ['CUSTOM_KEYWORD4_ATTRIBUTES', { fg: v.preproc }],
    ['CUSTOM_STRING_ATTRIBUTES', 'DEFAULT_STRING'],
    ['CUSTOM_LINE_COMMENT_ATTRIBUTES', 'DEFAULT_LINE_COMMENT'],
    ['CUSTOM_MULTI_LINE_COMMENT_ATTRIBUTES', 'DEFAULT_BLOCK_COMMENT'],
    ['CUSTOM_NUMBER_ATTRIBUTES', 'DEFAULT_NUMBER'],
    ['CUSTOM_VALID_STRING_ESCAPE_ATTRIBUTES', 'DEFAULT_VALID_STRING_ESCAPE'],
    ['CUSTOM_INVALID_STRING_ESCAPE_ATTRIBUTES', 'DEFAULT_INVALID_STRING_ESCAPE'],

    // Markdown
    ...[1, 2, 3, 4, 5, 6].map((n): [string, AttrDef] => [
      `MARKDOWN_HEADER_LEVEL_${n}`,
      { fg: v.accent, font: FONT.bold },
    ]),
    ['MARKDOWN_BOLD', { font: FONT.bold }],
    ['MARKDOWN_ITALIC', { font: FONT.italic }],
    ['MARKDOWN_CODE_SPAN', { fg: v.string }],
    ['MARKDOWN_LINK_TEXT', { fg: v.teal }],
    ['MARKDOWN_LINK_DESTINATION', { fg: v.muted, effect: v.muted, effectType: EFFECT.underline }],
    ['MARKDOWN_AUTO_LINK', { fg: v.teal, effect: v.teal, effectType: EFFECT.underline }],
    ['MARKDOWN_BLOCK_QUOTE_MARKER', { fg: v.muted }],
    ['MARKDOWN_LIST_MARKER', { fg: v.accent }],

    // Diagnostics
    ['ERRORS_ATTRIBUTES', wave(v.error)],
    ['WARNING_ATTRIBUTES', wave(v.warning)],
    ['WEAK_WARNING_ATTRIBUTES', wave(v.info)],
    ['INFO_ATTRIBUTES', { effect: v.info, effectType: EFFECT.dotted, stripe: v.info }],
    ['TYPO', { effect: v.hint, effectType: EFFECT.wave }],
    ['GRAMMAR_ERROR', { effect: v.hint, effectType: EFFECT.wave }],
    ['RUNTIME_ERROR', wave(v.error)],
    ['BAD_CHARACTER', wave(v.error)],
    ['GENERIC_SERVER_ERROR_OR_WARNING', wave(v.warning)],
    ['WRONG_REFERENCES_ATTRIBUTES', { fg: v.error }],
    ['NOT_USED_ELEMENT_ATTRIBUTES', { fg: v.muted }],
    ['DEPRECATED_ATTRIBUTES', { effect: v.muted, effectType: EFFECT.strikeout }],
    ['MARKED_FOR_REMOVAL_ATTRIBUTES', { effect: v.error, effectType: EFFECT.strikeout }],
    ['DUPLICATE_FROM_SERVER', { bg: v.surface }],

    // Search and occurrences
    ['SEARCH_RESULT_ATTRIBUTES', { bg: match, stripe: v.match }],
    ['WRITE_SEARCH_RESULT_ATTRIBUTES', { bg: match, stripe: v.match }],
    ['TEXT_SEARCH_RESULT_ATTRIBUTES', { bg: match, stripe: v.match }],
    ['IDENTIFIER_UNDER_CARET_ATTRIBUTES', { bg: mix(v.surface, v.highlight, 0.6), stripe: v.muted }],
    ['WRITE_IDENTIFIER_UNDER_CARET_ATTRIBUTES', { bg: v.highlight, stripe: v.dim }],
    ['MATCHED_BRACE_ATTRIBUTES', { bg: v.highlight, font: FONT.bold }],
    ['UNMATCHED_BRACE_ATTRIBUTES', { bg: v.diag.error }],

    // Diff and merge
    ['DIFF_INSERTED', { bg: v.diff.add, stripe: v.added }],
    ['DIFF_MODIFIED', { bg: v.diff.change, stripe: v.changed }],
    ['DIFF_DELETED', { bg: v.diff.delete, stripe: v.removed }],
    ['DIFF_CONFLICT', { bg: v.diag.warn, stripe: v.warning }],
    ['DELETED_TEXT_ATTRIBUTES', { fg: v.muted, effect: v.removed, effectType: EFFECT.strikeout }],

    // Debugger
    ['BREAKPOINT_ATTRIBUTES', { bg: v.diag.error, stripe: v.error }],
    ['EXECUTIONPOINT_ATTRIBUTES', { bg: v.diff.change, stripe: v.changed }],
    ['DEBUGGER_INLINED_VALUES', { fg: v.muted, font: FONT.italic }],
    ['DEBUGGER_INLINED_VALUES_MODIFIED', { fg: v.accent, font: FONT.italic }],
    ['DEBUGGER_INLINED_VALUES_EXECUTION_LINE', { fg: v.dim, font: FONT.italic }],

    // Links, folding, hints, templates
    ['HYPERLINK_ATTRIBUTES', { fg: v.teal, effect: v.teal, effectType: EFFECT.underline }],
    ['FOLLOWED_HYPERLINK_ATTRIBUTES', { fg: v.purple, effect: v.purple, effectType: EFFECT.underline }],
    ['INACTIVE_HYPERLINK_ATTRIBUTES', { effect: v.muted, effectType: EFFECT.underline }],
    ['CTRL_CLICKABLE', { fg: v.teal, effect: v.teal, effectType: EFFECT.underline }],
    ['FOLDED_TEXT_ATTRIBUTES', { fg: v.dim, bg: v.surface }],
    ['TODO_DEFAULT_ATTRIBUTES', { fg: v.amber, font: FONT.boldItalic, stripe: v.amber }],
    ['INLAY_DEFAULT', { fg: v.muted, bg: v.surface }],
    ['INLAY_TEXT_WITHOUT_BACKGROUND', { fg: v.muted }],
    ['INLINE_PARAMETER_HINT', { fg: v.muted, bg: v.surface }],
    ['INLINE_PARAMETER_HINT_HIGHLIGHTED', { fg: v.dim, bg: v.highlight }],
    ['INLINE_PARAMETER_HINT_CURRENT', { fg: v.fg, bg: v.highlight }],
    ['LIVE_TEMPLATE_ATTRIBUTES', { effect: v.accent, effectType: EFFECT.box }],
    ['TEMPLATE_VARIABLE_ATTRIBUTES', { fg: v.storage }],
    ['INJECTED_LANGUAGE_FRAGMENT', { bg: v.surface }],
    ['BREADCRUMBS_DEFAULT', { fg: v.dim }],
    ['BREADCRUMBS_HOVERED', { fg: v.fg, bg: v.surface }],
    ['BREADCRUMBS_CURRENT', { fg: v.accent }],
    ['BREADCRUMBS_INACTIVE', { fg: v.muted }],

    // Run and debug consoles
    ['CONSOLE_NORMAL_OUTPUT', { fg: v.fg }],
    ['CONSOLE_ERROR_OUTPUT', { fg: v.error }],
    ['CONSOLE_SYSTEM_OUTPUT', { fg: v.dim }],
    ['CONSOLE_USER_INPUT', { fg: v.string, font: FONT.italic }],
    ['CONSOLE_RANGE_TO_EXECUTE', { effect: v.accent, effectType: EFFECT.box }],
    ['LOG_ERROR_OUTPUT', { fg: v.error }],
    ['LOG_WARNING_OUTPUT', { fg: v.warning }],
    ['LOG_INFO_OUTPUT', { fg: v.fg }],
    ['LOG_DEBUG_OUTPUT', { fg: v.dim }],
    ['LOG_VERBOSE_OUTPUT', { fg: v.muted }],
    ['LOG_EXPIRED_ENTRY', { fg: v.muted }],
    ...v.ansiHex.map((c, i): [string, AttrDef] => [`CONSOLE_${consoleNames[i]}_OUTPUT`, { fg: c }]),
    ...v.ansiHex.map((c, i): [string, AttrDef] => [blockTerminal(i), { fg: c, bg: c }]),
  ];
};

const scheme = (v: Variant) => `<!--
${generatedText}
-->
<scheme name="${v.title}" version="142" parent_scheme="${v.id === 'dark' ? 'Darcula' : 'Default'}">
  <metaInfo>
    <property name="ide">idea</property>
  </metaInfo>
  <colors>
${colorOptions(v)
  .map(([k, c]) => `    <option name="${k}" value="${c && c.slice(1).toLowerCase()}" />`)
  .join('\n')}
  </colors>
  <attributes>
${attributes(v)
  .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  .map(([k, a]) => attrXml(k, a))
  .join('\n')}
  </attributes>
</scheme>
`;

// ---- UI theme ---------------------------------------------------------------

const uiTheme = (v: Variant) => {
  const away = (c: string, t: number) => mix(c, v.id === 'dark' ? '#ffffff' : '#000000', t);
  return {
    name: v.title,
    dark: v.id === 'dark',
    author: 'Cyclotron',
    editorScheme: `/themes/cyclotron-${v.id}.xml`,
    colors: {
      accent: v.accent,
      fg: v.fg,
      dim: v.dim,
      muted: v.muted,
      bg: v.bg,
      surface: v.surface,
      highlight: v.highlight,
      border: v.border,
      hover: mix(v.surface, v.highlight, 0.5),
      inactiveSelection: mix(v.surface, v.highlight, 0.6),
      added: v.added,
      changed: v.changed,
      removed: v.removed,
      error: v.error,
      warning: v.warning,
      info: v.info,
    },
    ui: {
      '*': {
        background: 'surface',
        foreground: 'fg',
        infoForeground: 'muted',
        disabledForeground: 'muted',
        textForeground: 'fg',
        caretForeground: 'accent',
        selectionForeground: 'fg',
        selectionInactiveForeground: 'fg',
        selectionBackground: 'highlight',
        selectionInactiveBackground: 'inactiveSelection',
        hoverBackground: 'hover',
        inactiveBackground: 'surface',
        disabledBackground: 'surface',
        borderColor: 'border',
        separatorColor: 'border',
        focusColor: 'accent',
        focusedBorderColor: 'accent',
        modifiedItemForeground: 'accent',
        errorForeground: 'error',
      },
      Borders: { color: 'border', ContrastBorderColor: 'border' },
      ActionButton: {
        hoverBackground: 'hover',
        hoverBorderColor: 'hover',
        pressedBackground: 'highlight',
        pressedBorderColor: 'highlight',
      },
      Button: {
        startBackground: 'surface',
        endBackground: 'surface',
        startBorderColor: 'border',
        endBorderColor: 'border',
        focusedBorderColor: 'accent',
        default: {
          foreground: 'bg',
          startBackground: 'accent',
          endBackground: 'accent',
          startBorderColor: 'accent',
          endBorderColor: 'accent',
          focusColor: 'accent',
          focusedBorderColor: 'fg',
        },
      },
      Component: {
        borderColor: 'border',
        focusColor: 'accent',
        focusedBorderColor: 'accent',
        disabledBorderColor: 'border',
        errorFocusColor: 'error',
        inactiveErrorFocusColor: mix(v.surface, v.error, 0.5),
        warningFocusColor: 'warning',
        inactiveWarningFocusColor: mix(v.surface, v.warning, 0.5),
        iconColor: 'dim',
        hoverIconColor: 'fg',
      },
      Counter: { background: 'accent', foreground: 'bg' },
      CompletionPopup: { matchForeground: 'accent', selectionBackground: 'highlight' },
      Editor: { background: 'bg', foreground: 'fg', shortcutForeground: 'accent' },
      EditorTabs: {
        background: 'surface',
        underlinedTabBackground: 'bg',
        underlineColor: 'accent',
        underlineHeight: 2,
        hoverBackground: 'hover',
        inactiveUnderlineColor: 'muted',
      },
      FileColor: {
        Blue: mix(v.surface, v.blue, 0.15),
        Green: mix(v.surface, v.green, 0.15),
        Orange: mix(v.surface, v.orange, 0.15),
        Yellow: mix(v.surface, v.yellow, 0.15),
        Rose: mix(v.surface, v.pink, 0.15),
        Violet: mix(v.surface, v.purple, 0.15),
        Gray: v.highlight,
      },
      Link: {
        activeForeground: v.teal,
        hoverForeground: v.teal,
        pressedForeground: 'accent',
        visitedForeground: v.purple,
      },
      List: { background: 'surface', selectionBackground: 'highlight', hoverBackground: 'hover' },
      Tree: {
        background: 'surface',
        selectionBackground: 'highlight',
        selectionInactiveBackground: 'inactiveSelection',
        hoverBackground: 'hover',
        modifiedItemForeground: 'accent',
      },
      Table: { background: 'surface', gridColor: 'border', hoverBackground: 'hover' },
      TableHeader: { background: 'surface', bottomSeparatorColor: 'border' },
      TextField: { background: 'bg' },
      PasswordField: { background: 'bg' },
      TextArea: { background: 'bg' },
      ComboBox: {
        background: 'bg',
        nonEditableBackground: 'surface',
        modifiedItemForeground: 'accent',
        ArrowButton: { iconColor: 'dim', background: 'surface', nonEditableBackground: 'surface' },
      },
      Notification: {
        background: 'surface',
        borderColor: 'border',
        errorBackground: v.diag.error,
        errorBorderColor: 'error',
        ToolWindow: {
          errorBackground: v.diag.error,
          errorBorderColor: 'error',
          warningBackground: v.diag.warn,
          warningBorderColor: 'warning',
          informativeBackground: v.diag.info,
          informativeBorderColor: 'info',
        },
      },
      Popup: {
        background: 'surface',
        borderColor: 'border',
        Header: { activeBackground: 'surface', inactiveBackground: 'surface' },
      },
      ProgressBar: {
        progressColor: 'accent',
        trackColor: 'highlight',
        indeterminateStartColor: 'accent',
        indeterminateEndColor: away(v.accent, 0.2),
        passedColor: 'added',
        passedEndColor: 'added',
        failedColor: 'error',
        failedEndColor: 'error',
      },
      ScrollBar: {
        thumbColor: alpha(v.highlight, 0.6),
        hoverThumbColor: 'highlight',
        Transparent: { thumbColor: alpha(v.highlight, 0.6), hoverThumbColor: 'highlight' },
        Mac: {
          thumbColor: alpha(v.highlight, 0.6),
          hoverThumbColor: 'highlight',
          Transparent: { thumbColor: alpha(v.highlight, 0.6), hoverThumbColor: 'highlight' },
        },
      },
      SearchEverywhere: {
        Header: { background: 'surface' },
        SearchField: { background: 'bg' },
        Tab: { selectedBackground: 'highlight', selectedForeground: 'fg' },
      },
      SearchMatch: { startBackground: mix(v.bg, v.match, 0.35), endBackground: mix(v.bg, v.match, 0.35) },
      SidePanel: { background: 'surface' },
      StatusBar: {
        background: 'surface',
        borderColor: 'border',
        Widget: { hoverBackground: 'hover', pressedBackground: 'highlight' },
        Breadcrumbs: { foreground: 'dim', hoverBackground: 'hover', selectionBackground: 'highlight' },
      },
      TabbedPane: {
        underlineColor: 'accent',
        focusColor: 'hover',
        hoverColor: 'hover',
        contentAreaColor: 'border',
      },
      ToggleButton: {
        onBackground: 'accent',
        onForeground: 'bg',
        offBackground: 'highlight',
        offForeground: 'dim',
        buttonColor: 'fg',
      },
      ToolTip: { background: 'surface', foreground: 'fg', borderColor: 'border' },
      ToolWindow: {
        background: 'surface',
        Header: { background: 'surface', inactiveBackground: 'surface', borderColor: 'border' },
        HeaderTab: {
          underlineColor: 'accent',
          underlinedTabBackground: 'highlight',
          hoverBackground: 'hover',
          selectedInactiveBackground: 'inactiveSelection',
        },
        Button: { selectedBackground: 'highlight', hoverBackground: 'hover', selectedForeground: 'fg' },
        Stripe: { background: 'surface', borderColor: 'border' },
      },
      MainToolbar: {
        background: 'surface',
        borderColor: 'border',
        Icon: { hoverBackground: 'hover', pressedBackground: 'highlight' },
        Dropdown: { hoverBackground: 'hover', pressedBackground: 'highlight' },
      },
      MainWindow: { background: 'surface', Tab: { selectedBackground: 'highlight', hoverBackground: 'hover' } },
      ValidationTooltip: {
        errorBackground: v.diag.error,
        errorBorderColor: 'error',
        warningBackground: v.diag.warn,
        warningBorderColor: 'warning',
      },
      VersionControl: {
        GitLog: {
          headIconColor: 'accent',
          localBranchIconColor: 'added',
          remoteBranchIconColor: v.purple,
          tagIconColor: v.amber,
          otherIconColor: v.teal,
        },
        Log: { Commit: { currentBranchBackground: 'bg', hoveredBackground: 'hover' } },
        RefLabel: { foreground: 'fg' },
      },
      WelcomeScreen: {
        background: 'bg',
        SidePanel: { background: 'surface' },
        Projects: { background: 'bg', selectionBackground: 'highlight', actions: { background: 'surface' } },
        Details: { background: 'bg' },
        separatorColor: 'border',
      },
    },
    icons: {
      ColorPalette: {
        'Actions.Red': v.red,
        'Actions.Yellow': v.yellow,
        'Actions.Green': v.green,
        'Actions.Blue': v.blue,
        'Actions.Grey': v.dim,
        'Actions.GreyInline': v.muted,
        'Objects.Grey': v.dim,
        'Objects.Blue': v.blue,
        'Objects.Green': v.green,
        'Objects.Yellow': v.yellow,
        'Objects.YellowDark': v.amber,
        'Objects.Purple': v.purple,
        'Objects.Pink': v.pink,
        'Objects.Red': v.red,
        'Objects.RedStatus': v.red,
        'Objects.GreenAndroid': v.green,
        'Objects.BlackText': v.bg,
        'Checkbox.Background.Default': v.bg,
        'Checkbox.Border.Default': v.muted,
        'Checkbox.Background.Selected': v.accent,
        'Checkbox.Border.Selected': v.accent,
        'Checkbox.Foreground.Selected': v.bg,
        'Checkbox.Focus.Wide': v.accent,
        'Checkbox.Focus.Thin.Default': v.accent,
        'Checkbox.Focus.Thin.Selected': v.fg,
        'Checkbox.Background.Disabled': v.surface,
        'Checkbox.Border.Disabled': v.border,
        'Checkbox.Foreground.Disabled': v.muted,
        'Checkbox.Background.Default.Dark': v.bg,
        'Checkbox.Border.Default.Dark': v.muted,
        'Checkbox.Background.Selected.Dark': v.accent,
        'Checkbox.Border.Selected.Dark': v.accent,
        'Checkbox.Foreground.Selected.Dark': v.bg,
        'Checkbox.Focus.Wide.Dark': v.accent,
        'Checkbox.Focus.Thin.Default.Dark': v.accent,
        'Checkbox.Focus.Thin.Selected.Dark': v.fg,
        'Checkbox.Background.Disabled.Dark': v.surface,
        'Checkbox.Border.Disabled.Dark': v.border,
        'Checkbox.Foreground.Disabled.Dark': v.muted,
      },
    },
  };
};

// ---- Plugin -----------------------------------------------------------------

// Fixed IDs, so reinstalling the plugin replaces the themes rather than adding copies.
const providerIds = {
  dark: '6f1c7a52-3d0e-4b8f-9a61-2c5e8d47b0a3',
  light: '0b9e4d21-7a5c-4f36-8e12-d3a7f6c90b58',
};

const pluginXml = (t: Tokens) => `<!--
${generatedText}
-->
<idea-plugin>
  <id>cyclotron.theme</id>
  <name>${t.name} Theme</name>
  <version>1.0.0</version>
  <vendor>${t.name}</vendor>
  <description><![CDATA[
    Warm paper neutrals, an orange accent and teal functions, in a dark and a
    light variant. Each UI theme carries its own editor color scheme, so the
    IDE and the editor switch together.
  ]]></description>
  <idea-version since-build="223" />
  <depends>com.intellij.modules.platform</depends>
  <extensions defaultExtensionNs="com.intellij">
    <themeProvider id="${providerIds.dark}" path="/themes/cyclotron-dark.theme.json" />
    <themeProvider id="${providerIds.light}" path="/themes/cyclotron-light.theme.json" />
  </extensions>
</idea-plugin>
`;

const generate: Generator = (t) => {
  const vs = variants(t);
  return [
    ...vs.map((v) => ({ path: `jetbrains/cyclotron-${v.id}.icls`, content: scheme(v) })),
    {
      path: 'jetbrains/cyclotron.jar',
      archive: [
        { path: 'META-INF/MANIFEST.MF', content: 'Manifest-Version: 1.0\r\n\r\n' },
        { path: 'META-INF/plugin.xml', content: pluginXml(t) },
        ...vs.flatMap((v) => [
          {
            path: `themes/cyclotron-${v.id}.theme.json`,
            content: JSON.stringify(uiTheme(v), null, 2) + '\n',
          },
          { path: `themes/cyclotron-${v.id}.xml`, content: scheme(v) },
        ]),
      ],
    },
  ];
};
export default generate;
