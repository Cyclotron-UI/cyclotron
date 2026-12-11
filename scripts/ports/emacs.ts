// Emacs themes (cyclotron-dark-theme.el, cyclotron-light-theme.el): the faces
// take the same roles as the Neovim colorscheme. Each face is one row: the
// face name and its attributes, rendered to Emacs's plist by `spec`.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

interface Face {
  inherit?: string;
  fg?: string;
  bg?: string;
  bold?: true;
  italic?: true;
  underline?: true;
  /** A wavy underline (undercurl) in this color. */
  wave?: string;
  /** A one-pixel box in this color. */
  box?: string;
  height?: number;
  /** Extend the background to the window edge. */
  extend?: true;
}

/** A face's attributes in Emacs's plist form, in a fixed attribute order. */
const spec = (f: Face) =>
  [
    f.inherit && `:inherit ${f.inherit}`,
    f.fg && `:foreground "${f.fg}"`,
    f.bg && `:background "${f.bg}"`,
    f.bold && ':weight bold',
    f.italic && ':slant italic',
    f.underline && ':underline t',
    f.wave && `:underline (:style wave :color "${f.wave}")`,
    f.box && `:box (:line-width 1 :color "${f.box}")`,
    f.height && `:height ${f.height}`,
    f.extend && ':extend t',
  ]
    .filter(Boolean)
    .join(' ');

function theme(v: Variant) {
  const name = `cyclotron-${v.id}`;
  const faces: [string, Face][] = [
    // Basics
    ['default', { fg: v.fg, bg: v.bg }],
    ['cursor', { bg: v.accent }],
    ['region', { bg: v.highlight, extend: true }],
    ['secondary-selection', { bg: v.surface, extend: true }],
    ['highlight', { bg: v.highlight }],
    ['hl-line', { bg: v.surface, extend: true }],
    ['fringe', { fg: v.muted, bg: v.bg }],
    ['shadow', { fg: v.muted }],
    ['vertical-border', { fg: v.border }],
    ['window-divider', { fg: v.border }],
    ['window-divider-first-pixel', { fg: v.border }],
    ['window-divider-last-pixel', { fg: v.border }],
    ['fill-column-indicator', { fg: v.border }],
    ['line-number', { fg: v.muted, bg: v.bg }],
    ['line-number-current-line', { fg: v.accent, bg: v.bg, bold: true }],
    ['minibuffer-prompt', { fg: v.accent, bold: true }],
    ['link', { fg: v.teal, underline: true }],
    ['link-visited', { fg: v.purple, underline: true }],
    ['button', { fg: v.teal, underline: true }],
    ['error', { fg: v.error, bold: true }],
    ['warning', { fg: v.warning, bold: true }],
    ['success', { fg: v.green, bold: true }],
    ['escape-glyph', { fg: v.amber }],
    ['homoglyph', { fg: v.amber }],
    ['nobreak-space', { fg: v.border, underline: true }],
    ['trailing-whitespace', { bg: v.diag.error }],
    ['tooltip', { fg: v.fg, bg: v.surface }],
    ['header-line', { fg: v.dim, bg: v.surface }],
    ['tab-bar', { fg: v.dim, bg: v.surface }],
    ['tab-bar-tab', { fg: v.fg, bg: v.bg, bold: true }],
    ['tab-bar-tab-inactive', { fg: v.muted, bg: v.surface }],
    ['tab-line', { fg: v.dim, bg: v.surface }],

    // Mode line: the status line's surface tier, like Neovim's StatusLine
    ['mode-line', { fg: v.dim, bg: v.surface, box: v.border }],
    ['mode-line-active', { inherit: 'mode-line' }],
    ['mode-line-inactive', { fg: v.muted, bg: v.bg, box: v.border }],
    ['mode-line-buffer-id', { fg: v.fg, bold: true }],
    ['mode-line-emphasis', { fg: v.accent, bold: true }],
    ['mode-line-highlight', { box: v.accent }],

    // Search
    ['isearch', { fg: v.bg, bg: v.currentMatch, bold: true }],
    ['isearch-fail', { fg: v.red, bg: v.diag.error }],
    ['lazy-highlight', { fg: v.bg, bg: v.match }],
    ['match', { fg: v.bg, bg: v.match }],
    ['query-replace', { inherit: 'isearch' }],
    ['show-paren-match', { fg: v.accent, bold: true, underline: true }],
    ['show-paren-mismatch', { fg: v.bg, bg: v.red }],

    // Syntax
    ['font-lock-comment-face', { fg: v.comment, italic: true }],
    ['font-lock-comment-delimiter-face', { inherit: 'font-lock-comment-face' }],
    ['font-lock-doc-face', { fg: v.comment, italic: true }],
    ['font-lock-doc-markup-face', { fg: v.dim }],
    ['font-lock-string-face', { fg: v.string }],
    ['font-lock-regexp-face', { fg: v.string }],
    ['font-lock-escape-face', { fg: v.constant }],
    ['font-lock-keyword-face', { fg: v.keyword }],
    ['font-lock-builtin-face', { fg: v.module }],
    ['font-lock-function-name-face', { fg: v.func }],
    ['font-lock-function-call-face', { fg: v.func }],
    ['font-lock-variable-name-face', { fg: v.fg }],
    ['font-lock-variable-use-face', { fg: v.fg }],
    ['font-lock-property-name-face', { fg: v.fg }],
    ['font-lock-property-use-face', { fg: v.fg }],
    ['font-lock-type-face', { fg: v.type }],
    ['font-lock-constant-face', { fg: v.constant }],
    ['font-lock-number-face', { fg: v.constant }],
    ['font-lock-preprocessor-face', { fg: v.preproc }],
    ['font-lock-negation-char-face', { fg: v.red }],
    ['font-lock-warning-face', { fg: v.warning, bold: true }],
    ['font-lock-operator-face', { fg: v.punct }],
    ['font-lock-punctuation-face', { fg: v.punct }],
    ['font-lock-bracket-face', { fg: v.punct }],
    ['font-lock-delimiter-face', { fg: v.punct }],
    ['font-lock-misc-punctuation-face', { fg: v.punct }],

    // Whitespace: the border tone, below comments
    ['whitespace-space', { fg: v.border }],
    ['whitespace-tab', { fg: v.border }],
    ['whitespace-newline', { fg: v.border }],
    ['whitespace-trailing', { bg: v.diag.error }],
    ['whitespace-line', { fg: v.red }],
    ['whitespace-indentation', { fg: v.border }],
    ['whitespace-empty', { fg: v.border }],

    // Completion
    ['completions-common-part', { fg: v.teal }],
    ['completions-first-difference', { fg: v.accent, bold: true }],
    ['completions-annotations', { fg: v.muted }],
    ['vertico-current', { bg: v.highlight, extend: true }],
    ['orderless-match-face-0', { fg: v.orange, bold: true }],
    ['orderless-match-face-1', { fg: v.teal, bold: true }],
    ['orderless-match-face-2', { fg: v.green, bold: true }],
    ['orderless-match-face-3', { fg: v.purple, bold: true }],
    ['corfu-default', { fg: v.fg, bg: v.surface }],
    ['corfu-current', { bg: v.highlight }],
    ['corfu-border', { bg: v.border }],
    ['company-tooltip', { fg: v.fg, bg: v.surface }],
    ['company-tooltip-selection', { bg: v.highlight }],
    ['company-tooltip-common', { fg: v.teal }],

    // Diagnostics: undercurls, with warnings in yellow
    ['flymake-error', { wave: v.error }],
    ['flymake-warning', { wave: v.warning }],
    ['flymake-note', { wave: v.hint }],
    ['flycheck-error', { wave: v.error }],
    ['flycheck-warning', { wave: v.warning }],
    ['flycheck-info', { wave: v.hint }],
    ['eglot-diagnostic-tag-unnecessary-face', { fg: v.muted }],
    ['compilation-error', { fg: v.error }],
    ['compilation-warning', { fg: v.warning }],
    ['compilation-info', { fg: v.hint }],
    ['compilation-line-number', { fg: v.muted }],

    // Diffs: tinted backgrounds so syntax colors survive, stronger tints for
    // the changed characters, and blue (not orange) for changes
    ['diff-added', { bg: v.diff.add, extend: true }],
    ['diff-removed', { bg: v.diff.delete, extend: true }],
    ['diff-changed', { bg: v.diff.change, extend: true }],
    ['diff-refine-added', { bg: v.diff.addText }],
    ['diff-refine-removed', { bg: v.diff.deleteText }],
    ['diff-refine-changed', { bg: v.diff.text }],
    ['diff-indicator-added', { fg: v.added }],
    ['diff-indicator-removed', { fg: v.removed }],
    ['diff-indicator-changed', { fg: v.changed }],
    ['diff-header', { fg: v.dim, bg: v.surface }],
    ['diff-file-header', { fg: v.fg, bg: v.surface, bold: true }],
    ['diff-hunk-header', { fg: v.teal, bg: v.surface }],
    ['diff-function', { fg: v.teal }],
    ['diff-hl-insert', { fg: v.added, bg: v.added }],
    ['diff-hl-delete', { fg: v.removed, bg: v.removed }],
    ['diff-hl-change', { fg: v.changed, bg: v.changed }],
    ['magit-section-highlight', { bg: v.surface, extend: true }],
    ['magit-section-heading', { fg: v.orange, bold: true }],
    ['magit-branch-local', { fg: v.teal }],
    ['magit-branch-remote', { fg: v.green }],
    ['magit-hash', { fg: v.muted }],
    ['magit-diff-added', { fg: v.fg, bg: v.diff.add, extend: true }],
    ['magit-diff-added-highlight', { fg: v.fg, bg: v.diff.add, extend: true }],
    ['magit-diff-removed', { fg: v.fg, bg: v.diff.delete, extend: true }],
    ['magit-diff-removed-highlight', { fg: v.fg, bg: v.diff.delete, extend: true }],
    ['magit-diff-context-highlight', { bg: v.surface, extend: true }],
    ['magit-diff-hunk-heading', { fg: v.dim, bg: v.surface, extend: true }],
    ['magit-diff-hunk-heading-highlight', { fg: v.fg, bg: v.highlight, extend: true }],

    // Org: headings step through the accents, like markdown titles in orange
    ['org-level-1', { fg: v.orange, bold: true }],
    ['org-level-2', { fg: v.teal, bold: true }],
    ['org-level-3', { fg: v.blue, bold: true }],
    ['org-level-4', { fg: v.purple, bold: true }],
    ['org-level-5', { fg: v.green }],
    ['org-level-6', { fg: v.amber }],
    ['org-level-7', { fg: v.pink }],
    ['org-level-8', { fg: v.dim }],
    ['org-document-title', { fg: v.orange, bold: true, height: 1.3 }],
    ['org-todo', { fg: v.red, bold: true }],
    ['org-done', { fg: v.green, bold: true }],
    ['org-headline-done', { fg: v.muted }],
    ['org-date', { fg: v.blue, underline: true }],
    ['org-code', { fg: v.green }],
    ['org-verbatim', { fg: v.amber }],
    ['org-block', { bg: v.surface, extend: true }],
    ['org-block-begin-line', { fg: v.muted, bg: v.surface, extend: true }],
    ['org-block-end-line', { inherit: 'org-block-begin-line' }],
    ['org-meta-line', { fg: v.muted }],
    ['org-tag', { fg: v.purple }],
    ['markdown-header-face', { fg: v.orange, bold: true }],
    ['markdown-code-face', { bg: v.surface, extend: true }],
    ['markdown-inline-code-face', { fg: v.green }],

    // Terminal colors, laid out like the Ghostty theme
    ['ansi-color-black', { fg: v.border, bg: v.border }],
    ['ansi-color-red', { fg: v.red, bg: v.red }],
    ['ansi-color-green', { fg: v.green, bg: v.green }],
    ['ansi-color-yellow', { fg: v.yellow, bg: v.yellow }],
    ['ansi-color-blue', { fg: v.blue, bg: v.blue }],
    ['ansi-color-magenta', { fg: v.purple, bg: v.purple }],
    ['ansi-color-cyan', { fg: v.teal, bg: v.teal }],
    ['ansi-color-white', { fg: v.fg, bg: v.fg }],
    ['ansi-color-bright-black', { fg: v.dim, bg: v.dim }],
    ['ansi-color-bright-red', { fg: v.orange, bg: v.orange }],
    ['ansi-color-bright-green', { fg: v.green, bg: v.green }],
    ['ansi-color-bright-yellow', { fg: v.yellow, bg: v.yellow }],
    ['ansi-color-bright-blue', { fg: v.blue, bg: v.blue }],
    ['ansi-color-bright-magenta', { fg: v.pink, bg: v.pink }],
    ['ansi-color-bright-cyan', { fg: v.teal, bg: v.teal }],
    ['ansi-color-bright-white', { fg: v.fg, bg: v.fg }],
  ];

  const width = Math.max(...faces.map(([f]) => f.length));
  const body = faces.map(([face, f]) => ` '(${face.padEnd(width)} ((t (${spec(f)}))))`).join('\n');

  return `;;; ${name}-theme.el --- ${v.title}, a warm atomic-age theme -*- lexical-binding: t -*-

;;; Commentary:

;; ${v.title}: warm paper neutrals, an orange accent, teal functions.
${generatedNote(';;')}

;;; Code:

(deftheme ${name} "${v.title}: warm paper neutrals, an orange accent, teal functions."
  :background-mode '${v.id}
  :kind 'color-scheme)

(custom-theme-set-faces
 '${name}
${body})

;;;###autoload
(when load-file-name
  (add-to-list 'custom-theme-load-path
               (file-name-as-directory (file-name-directory load-file-name))))

(provide-theme '${name})

;;; ${name}-theme.el ends here
`;
}

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `emacs/cyclotron-${v.id}-theme.el`, content: theme(v) }));
export default generate;
