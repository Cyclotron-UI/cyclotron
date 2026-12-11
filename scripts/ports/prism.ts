// The Prism.js port: token colors with the Neovim roles. prism-cyclotron.css
// follows the system appearance through light-dark(); the -light and -dark
// files pin one variant.

import { generatedNote } from '../lib/text.ts';
import { variant, type Generator, type Slot, type Tokens } from '../lib/tokens.ts';

type Mode = 'light' | 'dark' | 'auto';

const titles = { auto: '(light and dark)', light: 'Light', dark: 'Dark' };
const schemes = { auto: 'light dark', light: 'light', dark: 'dark' };

// Only the adaptive file explains how to opt out of following the system.
const autoNote = ` *
 * Follows the system appearance. To follow your page's color-scheme instead,
 * add:  pre[class*="language-"], code[class*="language-"] { color-scheme: inherit; }
`;

const prism = (t: Tokens, mode: Mode) => {
  const light = variant(t, 'light');
  const dark = variant(t, 'dark');
  const c = (slot: Slot) => (mode === 'auto' ? `light-dark(${light[slot]}, ${dark[slot]})` : variant(t, mode)[slot]);
  return `/* ${t.name} ${titles[mode]} for Prism.js.
${generatedNote(' *')}
 *
 * Keywords orange, functions teal, strings green, numbers and constants
 * amber, types yellow, modules blue, preprocessor pink, punctuation and
 * operators dim, comments muted.
${mode === 'auto' ? autoNote : ''} */

code[class*="language-"],
pre[class*="language-"] {
  color-scheme: ${schemes[mode]};
  color: ${c('fg')};
  background: none;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 1em;
  text-align: left;
  white-space: pre;
  word-spacing: normal;
  word-break: normal;
  word-wrap: normal;
  line-height: 1.6;
  tab-size: 4;
  hyphens: none;
}

pre[class*="language-"] {
  padding: 1em;
  margin: 0.5em 0;
  overflow: auto;
  border-radius: 0.375em;
  background: ${c('bg')};
  border: 1px solid ${c('border')};
}

:not(pre) > code[class*="language-"] {
  padding: 0.1em 0.3em;
  border-radius: 0.3em;
  background: ${c('surface')};
  white-space: normal;
}

code[class*="language-"] ::selection,
code[class*="language-"]::selection,
pre[class*="language-"] ::selection,
pre[class*="language-"]::selection {
  background: ${c('highlight')};
}

.token.comment,
.token.prolog,
.token.doctype,
.token.cdata { color: ${c('comment')}; font-style: italic; }

.token.punctuation,
.token.operator { color: ${c('punct')}; }

.token.keyword,
.token.atrule,
.token.selector,
.token.important { color: ${c('keyword')}; }

.token.function,
.token.tag,
.token.url { color: ${c('func')}; }

.token.class-name,
.token.attr-name { color: ${c('type')}; }

.token.builtin,
.token.namespace { color: ${c('module')}; }

.token.string,
.token.char,
.token.attr-value,
.token.regex,
.token.inserted { color: ${c('string')}; }

.token.number,
.token.boolean,
.token.constant,
.token.symbol,
.token.entity { color: ${c('constant')}; }

.token.directive,
.token.macro,
.token.annotation,
.token.decorator { color: ${c('preproc')}; }

.token.property,
.token.variable,
.token.parameter { color: ${c('fg')}; }

.token.deleted { color: ${c('removed')}; }

.token.important,
.token.bold { font-weight: bold; }
.token.italic { font-style: italic; }
.token.url { text-decoration: underline; }
.token.entity { cursor: help; }
`;
};

const generate: Generator = (t) => [
  { path: 'prism/prism-cyclotron.css', content: prism(t, 'auto') },
  { path: 'prism/prism-cyclotron-light.css', content: prism(t, 'light') },
  { path: 'prism/prism-cyclotron-dark.css', content: prism(t, 'dark') },
];
export default generate;
