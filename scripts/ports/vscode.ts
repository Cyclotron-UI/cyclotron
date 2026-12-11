// The VS Code extension: workbench, syntax and semantic colors on the same
// roles as the Neovim colorscheme. Writes the two theme JSONs and a .vsix that
// bundles them.

import { generatedText } from '../lib/text.ts';
import { alpha, variants, type Generator, type Tokens, type Variant } from '../lib/tokens.ts';

const ansiNames = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];

const colors = (v: Variant) => ({
  // Base
  focusBorder: v.accent,
  foreground: v.fg,
  descriptionForeground: v.dim,
  disabledForeground: v.muted,
  errorForeground: v.error,
  'icon.foreground': v.dim,
  'widget.border': v.border,
  'widget.shadow': alpha('#000000', 0.25),
  'selection.background': v.highlight,
  'sash.hoverBorder': v.accent,
  'textLink.foreground': v.teal,
  'textLink.activeForeground': v.accent,
  'textPreformat.foreground': v.green,
  'textBlockQuote.background': v.surface,
  'textBlockQuote.border': v.border,
  'textCodeBlock.background': v.surface,
  'textSeparator.foreground': v.border,
  'progressBar.background': v.accent,

  // Editor
  'editor.background': v.bg,
  'editor.foreground': v.fg,
  'editorCursor.foreground': v.accent,
  'editorCursor.background': v.bg,
  'editor.lineHighlightBackground': v.surface,
  'editor.lineHighlightBorder': '#00000000',
  'editorLineNumber.foreground': v.muted,
  'editorLineNumber.activeForeground': v.accent,
  'editorGutter.background': v.bg,
  'editorGutter.addedBackground': v.added,
  'editorGutter.modifiedBackground': v.changed,
  'editorGutter.deletedBackground': v.removed,
  'editorGutter.foldingControlForeground': v.muted,
  'editor.selectionBackground': v.highlight,
  'editor.inactiveSelectionBackground': alpha(v.highlight, 0.6),
  'editor.selectionHighlightBackground': alpha(v.highlight, 0.6),
  'editor.wordHighlightBackground': alpha(v.highlight, 0.6),
  'editor.wordHighlightStrongBackground': v.highlight,
  'editor.findMatchBackground': alpha(v.currentMatch, 0.55),
  'editor.findMatchBorder': v.currentMatch,
  'editor.findMatchHighlightBackground': alpha(v.match, 0.35),
  'editor.findRangeHighlightBackground': alpha(v.highlight, 0.5),
  'editor.rangeHighlightBackground': alpha(v.highlight, 0.4),
  'editor.foldBackground': alpha(v.surface, 0.8),
  'editorWhitespace.foreground': v.border,
  'editorIndentGuide.background1': v.border,
  'editorIndentGuide.activeBackground1': v.muted,
  'editorRuler.foreground': v.border,
  'editorLink.activeForeground': v.teal,
  'editorBracketMatch.background': alpha(v.accent, 0.15),
  'editorBracketMatch.border': v.accent,
  'editorBracketHighlight.foreground1': v.dim,
  'editorBracketHighlight.foreground2': v.teal,
  'editorBracketHighlight.foreground3': v.purple,
  'editorBracketHighlight.foreground4': v.amber,
  'editorBracketHighlight.foreground5': v.blue,
  'editorBracketHighlight.foreground6': v.pink,
  'editorBracketHighlight.unexpectedBracket.foreground': v.error,
  'editorCodeLens.foreground': v.muted,
  'editorInlayHint.foreground': v.muted,
  'editorInlayHint.background': v.surface,
  'editorGhostText.foreground': v.muted,
  'editorOverviewRuler.border': v.border,
  'editorOverviewRuler.findMatchForeground': v.match,
  'editorOverviewRuler.errorForeground': v.error,
  'editorOverviewRuler.warningForeground': v.warning,
  'editorOverviewRuler.infoForeground': v.info,
  'editorOverviewRuler.addedForeground': v.added,
  'editorOverviewRuler.modifiedForeground': v.changed,
  'editorOverviewRuler.deletedForeground': v.removed,
  'editorError.foreground': v.error,
  'editorWarning.foreground': v.warning,
  'editorInfo.foreground': v.info,
  'editorHint.foreground': v.hint,
  'editorUnnecessaryCode.opacity': '#000000a0',
  'editorWidget.background': v.surface,
  'editorWidget.foreground': v.fg,
  'editorWidget.border': v.border,
  'editorSuggestWidget.background': v.surface,
  'editorSuggestWidget.border': v.border,
  'editorSuggestWidget.foreground': v.fg,
  'editorSuggestWidget.highlightForeground': v.teal,
  'editorSuggestWidget.focusHighlightForeground': v.accent,
  'editorSuggestWidget.selectedBackground': v.highlight,
  'editorHoverWidget.background': v.surface,
  'editorHoverWidget.border': v.border,
  'editorStickyScroll.background': v.bg,
  'editorStickyScrollHover.background': v.surface,
  'peekView.border': v.accent,
  'peekViewEditor.background': v.surface,
  'peekViewEditor.matchHighlightBackground': alpha(v.match, 0.35),
  'peekViewResult.background': v.surface,
  'peekViewResult.matchHighlightBackground': alpha(v.match, 0.35),
  'peekViewResult.selectionBackground': v.highlight,
  'peekViewTitle.background': v.surface,
  'peekViewTitleLabel.foreground': v.fg,
  'peekViewTitleDescription.foreground': v.dim,

  // Diff editor: tinted backgrounds so syntax colors survive, stronger
  // tints for the changed characters.
  'diffEditor.insertedLineBackground': v.diff.add,
  'diffEditor.removedLineBackground': v.diff.delete,
  'diffEditor.insertedTextBackground': v.diff.addText,
  'diffEditor.removedTextBackground': v.diff.deleteText,
  'diffEditor.border': v.border,
  'diffEditor.diagonalFill': v.border,
  'diffEditorGutter.insertedLineBackground': v.diff.add,
  'diffEditorGutter.removedLineBackground': v.diff.delete,
  'merge.currentHeaderBackground': v.diff.addText,
  'merge.currentContentBackground': v.diff.add,
  'merge.incomingHeaderBackground': v.diff.text,
  'merge.incomingContentBackground': v.diff.change,

  // Workbench: the status line and chrome on the surface tier
  'titleBar.activeBackground': v.surface,
  'titleBar.activeForeground': v.fg,
  'titleBar.inactiveBackground': v.surface,
  'titleBar.inactiveForeground': v.muted,
  'titleBar.border': v.border,
  'activityBar.background': v.surface,
  'activityBar.foreground': v.fg,
  'activityBar.inactiveForeground': v.muted,
  'activityBar.border': v.border,
  'activityBar.activeBorder': v.accent,
  'activityBarBadge.background': v.accent,
  'activityBarBadge.foreground': v.bg,
  'sideBar.background': v.surface,
  'sideBar.foreground': v.dim,
  'sideBar.border': v.border,
  'sideBarTitle.foreground': v.fg,
  'sideBarSectionHeader.background': v.surface,
  'sideBarSectionHeader.foreground': v.fg,
  'sideBarSectionHeader.border': v.border,
  'statusBar.background': v.surface,
  'statusBar.foreground': v.dim,
  'statusBar.border': v.border,
  'statusBar.noFolderBackground': v.surface,
  'statusBar.debuggingBackground': v.accent,
  'statusBar.debuggingForeground': v.bg,
  'statusBarItem.hoverBackground': v.highlight,
  'statusBarItem.remoteBackground': v.accent,
  'statusBarItem.remoteForeground': v.bg,
  'statusBarItem.errorForeground': v.error,
  'statusBarItem.warningForeground': v.warning,
  'editorGroup.border': v.border,
  'editorGroupHeader.tabsBackground': v.surface,
  'editorGroupHeader.tabsBorder': v.border,
  'editorGroupHeader.noTabsBackground': v.surface,
  'tab.activeBackground': v.bg,
  'tab.activeForeground': v.fg,
  'tab.activeBorderTop': v.accent,
  'tab.inactiveBackground': v.surface,
  'tab.inactiveForeground': v.muted,
  'tab.border': v.border,
  'tab.hoverBackground': v.bg,
  'tab.unfocusedActiveBorderTop': v.border,
  'tab.unfocusedActiveForeground': v.dim,
  'breadcrumb.foreground': v.muted,
  'breadcrumb.focusForeground': v.fg,
  'breadcrumb.activeSelectionForeground': v.accent,
  'breadcrumbPicker.background': v.surface,
  'panel.background': v.bg,
  'panel.border': v.border,
  'panelTitle.activeForeground': v.fg,
  'panelTitle.activeBorder': v.accent,
  'panelTitle.inactiveForeground': v.muted,
  'minimap.background': v.bg,
  'minimap.findMatchHighlight': v.match,
  'minimap.selectionHighlight': v.highlight,
  'minimap.errorHighlight': v.error,
  'minimap.warningHighlight': v.warning,
  'minimapGutter.addedBackground': v.added,
  'minimapGutter.modifiedBackground': v.changed,
  'minimapGutter.deletedBackground': v.removed,
  'scrollbar.shadow': alpha('#000000', 0.2),
  'scrollbarSlider.background': alpha(v.muted, 0.25),
  'scrollbarSlider.hoverBackground': alpha(v.muted, 0.4),
  'scrollbarSlider.activeBackground': alpha(v.muted, 0.55),

  // Lists, inputs, buttons
  'list.activeSelectionBackground': v.highlight,
  'list.activeSelectionForeground': v.fg,
  'list.inactiveSelectionBackground': alpha(v.highlight, 0.6),
  'list.inactiveSelectionForeground': v.fg,
  'list.hoverBackground': alpha(v.highlight, 0.45),
  'list.focusOutline': v.accent,
  'list.highlightForeground': v.teal,
  'list.focusHighlightForeground': v.accent,
  'list.errorForeground': v.error,
  'list.warningForeground': v.warning,
  'tree.indentGuidesStroke': v.border,
  'quickInput.background': v.surface,
  'quickInputList.focusBackground': v.highlight,
  'pickerGroup.foreground': v.accent,
  'pickerGroup.border': v.border,
  'input.background': v.bg,
  'input.foreground': v.fg,
  'input.border': v.border,
  'input.placeholderForeground': v.muted,
  'inputOption.activeBorder': v.accent,
  'inputOption.activeBackground': alpha(v.accent, 0.2),
  'inputValidation.errorBackground': v.diag.error,
  'inputValidation.errorBorder': v.error,
  'inputValidation.warningBackground': v.diag.warn,
  'inputValidation.warningBorder': v.warning,
  'inputValidation.infoBackground': v.diag.info,
  'inputValidation.infoBorder': v.info,
  'dropdown.background': v.bg,
  'dropdown.border': v.border,
  'dropdown.foreground': v.fg,
  'checkbox.background': v.bg,
  'checkbox.border': v.border,
  'button.background': v.accent,
  'button.foreground': v.bg,
  'button.hoverBackground': alpha(v.accent, 0.85),
  'button.secondaryBackground': v.highlight,
  'button.secondaryForeground': v.fg,
  'button.secondaryHoverBackground': alpha(v.highlight, 0.8),
  'badge.background': v.accent,
  'badge.foreground': v.bg,
  'menu.background': v.surface,
  'menu.foreground': v.fg,
  'menu.border': v.border,
  'menu.selectionBackground': v.highlight,
  'menu.selectionForeground': v.fg,
  'menu.separatorBackground': v.border,
  'notifications.background': v.surface,
  'notifications.border': v.border,
  'notificationCenterHeader.background': v.surface,
  'notificationsErrorIcon.foreground': v.error,
  'notificationsWarningIcon.foreground': v.warning,
  'notificationsInfoIcon.foreground': v.info,
  'keybindingLabel.background': v.surface,
  'keybindingLabel.border': v.border,
  'keybindingLabel.bottomBorder': v.border,
  'keybindingLabel.foreground': v.fg,

  // Git
  'gitDecoration.addedResourceForeground': v.added,
  'gitDecoration.untrackedResourceForeground': v.added,
  'gitDecoration.modifiedResourceForeground': v.changed,
  'gitDecoration.deletedResourceForeground': v.removed,
  'gitDecoration.renamedResourceForeground': v.teal,
  'gitDecoration.conflictingResourceForeground': v.orange,
  'gitDecoration.ignoredResourceForeground': v.muted,
  'gitDecoration.stageModifiedResourceForeground': v.changed,
  'gitDecoration.stageDeletedResourceForeground': v.removed,
  'gitDecoration.submoduleResourceForeground': v.purple,

  // Terminal, laid out like the Ghostty theme
  'terminal.background': v.bg,
  'terminal.foreground': v.fg,
  'terminal.border': v.border,
  'terminalCursor.foreground': v.accent,
  'terminalCursor.background': v.bg,
  'terminal.selectionBackground': v.highlight,
  ...Object.fromEntries(v.ansiHex.map((hex, i) => [`terminal.ansi${i < 8 ? '' : 'Bright'}${ansiNames[i % 8]}`, hex])),
});

const tokenColors = (v: Variant) => {
  const rule = (name: string, scope: string[], foreground?: string, fontStyle?: string) => ({
    name,
    scope,
    settings: { ...(foreground !== undefined && { foreground }), ...(fontStyle !== undefined && { fontStyle }) },
  });
  return [
    rule('Comments', ['comment', 'punctuation.definition.comment', 'string.comment'], v.comment, 'italic'),
    rule(
      'Strings',
      ['string', 'string.template', 'punctuation.definition.string', 'markup.inline.raw', 'string.regexp'],
      v.string,
    ),
    rule('Escapes', ['constant.character.escape', 'constant.other.placeholder'], v.constant),
    rule(
      'Keywords',
      [
        'keyword',
        'keyword.control',
        'storage.type',
        'keyword.other',
        'variable.language.this',
        'variable.language.self',
      ],
      v.keyword,
    ),
    rule('Storage modifiers', ['storage.modifier', 'storage.type.modifier', 'keyword.other.unsafe'], v.storage),
    rule(
      'Operators',
      [
        'keyword.operator',
        'punctuation',
        'meta.brace',
        'punctuation.separator',
        'punctuation.terminator',
        'punctuation.accessor',
      ],
      v.punct,
    ),
    rule(
      'Functions',
      ['entity.name.function', 'support.function', 'meta.function-call entity.name.function', 'variable.function'],
      v.func,
    ),
    rule(
      'Types',
      [
        'entity.name.type',
        'entity.name.class',
        'entity.name.struct',
        'entity.name.enum',
        'entity.name.interface',
        'entity.name.trait',
        'support.type',
        'support.class',
        'entity.other.inherited-class',
        'storage.type.primitive',
        'storage.type.numeric',
        'storage.type.boolean',
      ],
      v.type,
    ),
    rule(
      'Constants and numbers',
      [
        'constant',
        'constant.numeric',
        'constant.language',
        'support.constant',
        'variable.other.constant',
        'variable.other.enummember',
      ],
      v.constant,
    ),
    rule(
      'Modules',
      [
        'entity.name.namespace',
        'entity.name.module',
        'support.module',
        'entity.name.package',
        'storage.modifier.import',
        'storage.modifier.package',
      ],
      v.module,
    ),
    rule(
      'Preprocessor and imports',
      [
        'meta.preprocessor',
        'keyword.control.import',
        'keyword.control.export',
        'keyword.control.from',
        'keyword.other.import',
        'keyword.other.use',
        'keyword.control.directive',
        'meta.attribute',
        'entity.name.function.macro',
        'entity.name.function.preprocessor',
        'support.function.macro',
      ],
      v.preproc,
    ),
    rule(
      'Variables',
      [
        'variable',
        'variable.other',
        'variable.parameter',
        'meta.definition.variable',
        'variable.other.property',
        'entity.name.variable',
      ],
      v.fg,
    ),
    rule('Tags', ['entity.name.tag'], v.orange),
    rule('Attributes', ['entity.other.attribute-name'], v.teal),
    rule('CSS properties', ['support.type.property-name'], v.blue),
    rule('Invalid', ['invalid', 'invalid.illegal'], v.error),
    rule('Deprecated', ['invalid.deprecated'], v.yellow, 'strikethrough'),
    rule(
      'Headings',
      ['markup.heading', 'entity.name.section', 'markup.heading punctuation.definition.heading'],
      v.orange,
      'bold',
    ),
    rule('Bold', ['markup.bold'], undefined, 'bold'),
    rule('Italic', ['markup.italic'], undefined, 'italic'),
    rule('Links', ['markup.underline.link', 'string.other.link'], v.teal),
    rule('Quotes', ['markup.quote'], v.dim, 'italic'),
    rule('Lists', ['punctuation.definition.list', 'markup.list punctuation'], v.orange),
    rule('Inserted', ['markup.inserted', 'punctuation.definition.inserted'], v.added),
    rule('Deleted', ['markup.deleted', 'punctuation.definition.deleted'], v.removed),
    rule('Changed', ['markup.changed', 'punctuation.definition.changed'], v.changed),
    rule('Diff headers', ['meta.diff.header', 'meta.diff.range'], v.teal),
  ];
};

const semanticTokenColors = (v: Variant) => {
  return {
    namespace: v.module,
    type: v.type,
    class: v.type,
    enum: v.type,
    interface: v.type,
    struct: v.type,
    typeParameter: v.type,
    builtinType: v.type,
    parameter: v.fg,
    variable: v.fg,
    property: v.fg,
    enumMember: v.constant,
    'variable.readonly': v.constant,
    'variable.constant': v.constant,
    function: v.func,
    method: v.func,
    macro: v.preproc,
    decorator: v.preproc,
    keyword: v.keyword,
    selfKeyword: v.keyword,
    modifier: v.storage,
    comment: { foreground: v.comment, italic: true },
    string: v.string,
    number: v.constant,
    regexp: v.string,
    operator: v.punct,
    lifetime: v.storage,
    '*.deprecated': { strikethrough: true },
  };
};

const uiTheme: Record<Variant['id'], string> = { dark: 'vs-dark', light: 'vs' };
export const themeFile = (v: Variant) => `cyclotron-${v.id}-color-theme.json`;

export const theme = (v: Variant) =>
  JSON.stringify(
    {
      $schema: 'vscode://schemas/color-theme',
      name: v.title,
      type: v.id,
      semanticHighlighting: true,
      colors: colors(v),
      tokenColors: tokenColors(v),
      semanticTokenColors: semanticTokenColors(v),
    },
    null,
    2,
  ) + '\n';

const description = 'A warm atomic-age theme in light and dark: paper neutrals, an orange accent, teal functions.';
const keywords = ['theme', 'color-theme', 'light', 'dark', 'oklch', 'warm'];

const packageJson = (vs: Variant[]) =>
  JSON.stringify(
    {
      name: 'cyclotron-theme',
      displayName: 'Cyclotron',
      description,
      version: '1.0.0',
      publisher: 'cyclotron',
      license: 'MIT',
      engines: { vscode: '^1.80.0' },
      categories: ['Themes'],
      keywords,
      contributes: {
        themes: vs.map((v) => ({ label: v.title, uiTheme: uiTheme[v.id], path: `./themes/${themeFile(v)}` })),
      },
    },
    null,
    2,
  ) + '\n';

const readme = (t: Tokens) => `# ${t.name} for VS Code

${t.name} Dark and ${t.name} Light: warm paper neutrals, an orange accent and
teal functions, with the roles and hexes of the Neovim colorscheme.

${generatedText}

To follow the system appearance, add to settings.json:

\`\`\`json
"workbench.preferredDarkColorTheme": "${t.name} Dark",
"workbench.preferredLightColorTheme": "${t.name} Light",
"window.autoDetectColorScheme": true
\`\`\`
`;

const contentTypes = `<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension=".json" ContentType="application/json"/><Default Extension=".md" ContentType="text/markdown"/><Default Extension=".vsixmanifest" ContentType="text/xml"/></Types>
`;

const manifest = `<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
  <Metadata>
    <Identity Language="en-US" Id="cyclotron-theme" Version="1.0.0" Publisher="cyclotron" />
    <DisplayName>Cyclotron</DisplayName>
    <Description xml:space="preserve">${description}</Description>
    <Tags>${keywords.join(',')}</Tags>
    <Categories>Themes</Categories>
    <GalleryFlags>Public</GalleryFlags>
    <Properties>
      <Property Id="Microsoft.VisualStudio.Code.Engine" Value="^1.80.0" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="ui,workspace" />
    </Properties>
  </Metadata>
  <Installation>
    <InstallationTarget Id="Microsoft.VisualStudio.Code" />
  </Installation>
  <Dependencies />
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true" />
    <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true" />
  </Assets>
</PackageManifest>
`;

const generate: Generator = (t) => {
  const vs = variants(t);
  const themes = vs.map((v) => ({ file: themeFile(v), content: theme(v) }));
  return [
    ...themes.map((th) => ({ path: `vscode/${th.file}`, content: th.content })),
    {
      path: 'vscode/cyclotron.vsix',
      archive: [
        { path: '[Content_Types].xml', content: contentTypes },
        { path: 'extension.vsixmanifest', content: manifest },
        { path: 'extension/README.md', content: readme(t) },
        { path: 'extension/package.json', content: packageJson(vs) },
        ...themes.map((th) => ({ path: `extension/themes/${th.file}`, content: th.content })),
      ],
    },
  ];
};
export default generate;
