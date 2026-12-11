// The zsh port: styles for zsh-syntax-highlighting and the suggestion color
// for zsh-autosuggestions, one file per variant. The roles match the fish
// port: commands in the function teal, keywords in the keyword orange,
// strings in the string green, options dim, comments muted. Colors are
// written as fg=#rrggbb, which zsh 5.7 or later draws in truecolor.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const fg = (hex: string, extra = '') => `fg=${hex}${extra}`;

const styles = (v: Variant): [string, string][] => [
  ['default', 'none'],
  ['unknown-token', fg(v.error, ',bold')],
  ['reserved-word', fg(v.keyword)],
  ['alias', fg(v.func)],
  ['suffix-alias', fg(v.func, ',underline')],
  ['global-alias', fg(v.func)],
  ['builtin', fg(v.func)],
  ['function', fg(v.func)],
  ['command', fg(v.func)],
  ['precommand', fg(v.func, ',italic')],
  ['hashed-command', fg(v.func)],
  ['commandseparator', fg(v.punct)],
  ['autodirectory', fg(v.teal, ',underline')],
  ['path', 'underline'],
  ['path_pathseparator', ''],
  ['path_prefix', 'underline'],
  ['path_prefix_pathseparator', ''],
  ['globbing', fg(v.constant)],
  ['history-expansion', fg(v.preproc)],
  ['command-substitution', 'none'],
  ['command-substitution-delimiter', fg(v.preproc)],
  ['process-substitution', 'none'],
  ['process-substitution-delimiter', fg(v.preproc)],
  ['arithmetic-expansion', fg(v.constant)],
  ['single-hyphen-option', fg(v.dim)],
  ['double-hyphen-option', fg(v.dim)],
  ['back-quoted-argument', 'none'],
  ['back-quoted-argument-delimiter', fg(v.preproc)],
  ['single-quoted-argument', fg(v.string)],
  ['single-quoted-argument-unclosed', fg(v.error)],
  ['double-quoted-argument', fg(v.string)],
  ['double-quoted-argument-unclosed', fg(v.error)],
  ['dollar-quoted-argument', fg(v.string)],
  ['dollar-quoted-argument-unclosed', fg(v.error)],
  ['rc-quote', fg(v.constant)],
  ['dollar-double-quoted-argument', fg(v.constant)],
  ['back-double-quoted-argument', fg(v.constant)],
  ['back-dollar-quoted-argument', fg(v.constant)],
  ['assign', fg(v.fg)],
  ['redirection', fg(v.preproc)],
  ['comment', fg(v.comment, ',italic')],
  ['named-fd', fg(v.constant)],
  ['numeric-fd', fg(v.constant)],
  ['arg0', fg(v.func)],
  // The brackets highlighter, if enabled.
  ['bracket-error', fg(v.error, ',bold')],
  ['bracket-level-1', fg(v.dim)],
  ['bracket-level-2', fg(v.blue)],
  ['bracket-level-3', fg(v.purple)],
  ['bracket-level-4', fg(v.amber)],
  ['cursor-matchingbracket', `${fg(v.bg)},bg=${v.accent}`],
];

const theme = (v: Variant) => `# ${v.title}, for zsh-syntax-highlighting and zsh-autosuggestions.
${generatedNote('#')}
#
# Source this from .zshrc, before or after the plugins. Needs zsh 5.7 or
# later and a truecolor terminal.

typeset -gA ZSH_HIGHLIGHT_STYLES
${styles(v)
  .map(([k, s]) => `ZSH_HIGHLIGHT_STYLES[${k}]='${s}'`)
  .join('\n')}

ZSH_AUTOSUGGEST_HIGHLIGHT_STYLE='fg=${v.muted}'
`;

const generate: Generator = (t) => variants(t).map((v) => ({ path: `zsh/cyclotron-${v.id}.zsh`, content: theme(v) }));
export default generate;
