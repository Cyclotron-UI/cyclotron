// The git port: git's own colors (diff, status, branch, log decorations,
// grep, interactive add, push and transport messages) as a gitconfig to
// include. Version control uses the shared meanings: added green, changed
// blue, removed red. A [color] block can't switch with the background, so
// each variant is its own file. Hex colors need git 2.26 or later.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const q = (s: string) => `"${s}"`;

const sections = (v: Variant): [string, [string, string][]][] => [
  ['color', [['ui', 'auto']]],
  [
    'color "diff"',
    [
      ['context', q(v.dim)],
      ['meta', `${q(v.fg)} bold`],
      ['frag', q(v.module)],
      ['func', q(v.func)],
      ['old', q(v.removed)],
      ['new', q(v.added)],
      ['commit', q(v.constant)],
      ['whitespace', `normal ${q(v.diff.deleteText)}`],
      ['oldMoved', q(v.purple)],
      ['newMoved', q(v.teal)],
      ['oldMovedAlternative', `${q(v.purple)} italic`],
      ['newMovedAlternative', `${q(v.teal)} italic`],
      ['oldMovedDimmed', q(v.muted)],
      ['newMovedDimmed', q(v.muted)],
    ],
  ],
  [
    'color "status"',
    [
      ['header', q(v.muted)],
      ['branch', `${q(v.accent)} bold`],
      ['localBranch', q(v.accent)],
      ['remoteBranch', q(v.module)],
      ['added', q(v.added)],
      ['updated', q(v.added)],
      ['changed', q(v.changed)],
      ['untracked', q(v.muted)],
      ['unmerged', `${q(v.error)} bold`],
      ['nobranch', `${q(v.error)} bold`],
    ],
  ],
  [
    'color "branch"',
    [
      ['current', `${q(v.accent)} bold`],
      ['local', q(v.fg)],
      ['remote', q(v.module)],
      ['upstream', q(v.teal)],
      ['plain', q(v.dim)],
    ],
  ],
  [
    'color "decorate"',
    [
      ['HEAD', `${q(v.accent)} bold`],
      ['branch', q(v.green)],
      ['remoteBranch', q(v.module)],
      ['tag', q(v.type)],
      ['stash', q(v.purple)],
      ['grafted', q(v.pink)],
    ],
  ],
  [
    'color "grep"',
    [
      ['match', `${q(v.match)} bold`],
      ['matchContext', `${q(v.match)} bold`],
      ['matchSelected', `${q(v.match)} bold`],
      ['filename', q(v.purple)],
      ['lineNumber', q(v.muted)],
      ['column', q(v.muted)],
      ['function', q(v.func)],
      ['separator', q(v.punct)],
      ['context', q(v.dim)],
      ['selected', q(v.fg)],
    ],
  ],
  [
    'color "interactive"',
    [
      ['prompt', `${q(v.accent)} bold`],
      ['header', q(v.muted)],
      ['help', q(v.dim)],
      ['error', `${q(v.error)} bold`],
    ],
  ],
  [
    'color "blame"',
    [
      ['highlightRecent', q(v.dim)],
      ['repeatedLines', q(v.muted)],
    ],
  ],
  ['color "push"', [['error', `${q(v.error)} bold`]]],
  [
    'color "remote"',
    [
      ['hint', q(v.info)],
      ['warning', q(v.warning)],
      ['success', q(v.added)],
      ['error', `${q(v.error)} bold`],
    ],
  ],
  ['color "transport"', [['rejected', `${q(v.error)} bold`]]],
  ['color "advice"', [['hint', q(v.muted)]]],
];

const config = (v: Variant) => `# ${v.title}, git's own colors.
${generatedNote('#')}
#
# Include from ~/.gitconfig:
#   [include]
#       path = ~/.config/git/cyclotron-${v.id}.gitconfig
${sections(v)
  .map(([name, keys]) => `\n[${name}]\n${keys.map(([k, val]) => `\t${k} = ${val}`).join('\n')}`)
  .join('\n')}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `git/cyclotron-${v.id}.gitconfig`, content: config(v) }));
export default generate;
