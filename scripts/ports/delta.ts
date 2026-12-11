// The delta features: one gitconfig with a [delta "cyclotron-<variant>"]
// section per variant. Syntax highlighting comes from the bat themes, so the
// bat port must be installed (and its cache built) first; the diff tints are
// the editors' diff tints, the decorations the orange accent.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const feature = (v: Variant) => `[delta "cyclotron-${v.id}"]
	${v.id} = true
	syntax-theme = cyclotron-${v.id}
	minus-style = syntax "${v.diff.delete}"
	minus-non-emph-style = syntax "${v.diff.delete}"
	minus-emph-style = syntax "${v.diff.deleteText}"
	minus-empty-line-marker-style = normal "${v.diff.delete}"
	plus-style = syntax "${v.diff.add}"
	plus-non-emph-style = syntax "${v.diff.add}"
	plus-emph-style = syntax "${v.diff.addText}"
	plus-empty-line-marker-style = normal "${v.diff.add}"
	line-numbers-minus-style = "${v.removed}"
	line-numbers-plus-style = "${v.added}"
	line-numbers-zero-style = "${v.muted}"
	line-numbers-left-style = "${v.border}"
	line-numbers-right-style = "${v.border}"
	file-style = "${v.fg}" bold
	file-decoration-style = "${v.accent}" ul
	hunk-header-style = file line-number syntax
	hunk-header-decoration-style = "${v.border}" box
	hunk-header-file-style = "${v.module}"
	hunk-header-line-number-style = "${v.constant}"
	commit-style = raw
	commit-decoration-style = "${v.accent}" box
	blame-palette = "${v.bg} ${v.surface}"
	merge-conflict-ours-diff-header-style = "${v.yellow}" bold
	merge-conflict-theirs-diff-header-style = "${v.yellow}" bold
	merge-conflict-ours-diff-header-decoration-style = "${v.border}" box
	merge-conflict-theirs-diff-header-decoration-style = "${v.border}" box
	map-styles = bold purple => syntax "${v.diff.change}", bold blue => syntax "${v.diff.text}", bold cyan => syntax "${v.diff.change}", bold yellow => syntax "${v.diff.text}"
	whitespace-error-style = "${v.bg}" "${v.error}"
	zero-style = syntax
`;

const config = (vs: Variant[]) => `# Cyclotron for delta: one feature per variant.
${generatedNote('#')}
#
# Needs the Cyclotron bat themes (syntax-theme names them). Include this file
# from ~/.gitconfig and turn a feature on:
#
#   [include]
#       path = ~/.config/delta/cyclotron.gitconfig
#   [delta]
#       features = cyclotron-dark
#
# map-styles gives moved lines (git diff --color-moved) the blue change tint.

${vs.map(feature).join('\n')}`;

const generate: Generator = (t) => [{ path: 'delta/cyclotron.gitconfig', content: config(variants(t)) }];
export default generate;
