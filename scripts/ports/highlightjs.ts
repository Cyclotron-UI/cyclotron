// The highlight.js port: the hljs classes, including the v11 scope
// sub-classes (title.function_, title.class_, variable.language_ …), in the
// Neovim roles. cyclotron.css follows the system appearance through
// light-dark(); the -light and -dark files pin one variant.

import { generatedNote } from '../lib/text.ts';
import { variant, type Generator, type Slot, type Tokens } from '../lib/tokens.ts';

type Mode = 'light' | 'dark' | 'auto';

const titles = { auto: '(light and dark)', light: 'Light', dark: 'Dark' };
const schemes = { auto: 'light dark', light: 'light', dark: 'dark' };

const autoNote = ` *
 * Follows the system appearance. To follow your page's color-scheme instead,
 * add:  .hljs { color-scheme: inherit; }
`;

const css = (t: Tokens, mode: Mode) => {
  const light = variant(t, 'light');
  const dark = variant(t, 'dark');
  const c = (slot: Slot) => (mode === 'auto' ? `light-dark(${light[slot]}, ${dark[slot]})` : variant(t, mode)[slot]);
  return `/* ${t.name} ${titles[mode]} for highlight.js.
${generatedNote(' *')}
 *
 * Keywords orange, functions teal, strings green, numbers and constants
 * amber, types yellow, modules blue, preprocessor pink, punctuation and
 * operators dim, comments muted. Needs highlight.js 11 for the scope
 * sub-classes (title.function_, title.class_ and so on).
${mode === 'auto' ? autoNote : ''} */

pre code.hljs {
  display: block;
  overflow-x: auto;
  padding: 1em;
}

code.hljs {
  padding: 3px 5px;
}

.hljs {
  color-scheme: ${schemes[mode]};
  color: ${c('fg')};
  background: ${c('bg')};
}

.hljs::selection,
.hljs ::selection {
  background: ${c('highlight')};
}

.hljs-comment { color: ${c('comment')}; font-style: italic; }
.hljs-doctag { color: ${c('storage')}; }

.hljs-keyword,
.hljs-selector-tag,
.hljs-variable.language_ { color: ${c('keyword')}; }

.hljs-operator,
.hljs-punctuation,
.hljs-tag { color: ${c('punct')}; }

.hljs-title,
.hljs-title.function_,
.hljs-title.function_.invoke__ { color: ${c('func')}; }

.hljs-type,
.hljs-title.class_,
.hljs-title.class_.inherited__,
.hljs-selector-id,
.hljs-selector-class,
.hljs-constructor,
.hljs-typing { color: ${c('type')}; }

.hljs-built_in,
.hljs-module { color: ${c('module')}; }

.hljs-string,
.hljs-regexp,
.hljs-code,
.hljs-meta .hljs-string { color: ${c('string')}; }

.hljs-number,
.hljs-literal,
.hljs-symbol,
.hljs-char.escape_,
.hljs-variable.constant_,
.hljs-template-variable,
.hljs-formula { color: ${c('constant')}; }

.hljs-meta,
.hljs-meta .hljs-keyword,
.hljs-template-tag,
.hljs-selector-attr,
.hljs-selector-pseudo { color: ${c('preproc')}; }

.hljs-meta.prompt_ { color: ${c('muted')}; }

.hljs-variable,
.hljs-params,
.hljs-property,
.hljs-subst { color: ${c('fg')}; }

.hljs-name { color: ${c('orange')}; }
.hljs-attr,
.hljs-attribute { color: ${c('teal')}; }

.hljs-section { color: ${c('orange')}; font-weight: bold; }
.hljs-bullet { color: ${c('orange')}; }
.hljs-quote { color: ${c('dim')}; font-style: italic; }
.hljs-link { color: ${c('teal')}; text-decoration: underline; }

.hljs-addition { color: ${c('added')}; }
.hljs-deletion { color: ${c('removed')}; }

.hljs-emphasis { font-style: italic; }
.hljs-strong { font-weight: bold; }
`;
};

const generate: Generator = (t) => [
  { path: 'highlightjs/cyclotron.css', content: css(t, 'auto') },
  { path: 'highlightjs/cyclotron-light.css', content: css(t, 'light') },
  { path: 'highlightjs/cyclotron-dark.css', content: css(t, 'dark') },
];
export default generate;
