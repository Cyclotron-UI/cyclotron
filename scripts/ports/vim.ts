// The Vim colorscheme (cyclotron.vim): one file for both variants, picked by
// 'background'. Each variant sets a few script variables (`vars`); the
// highlight groups in vim-body.vim use only those, so the body is fixed text.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { generatedNote } from '../lib/text.ts';
import { variant, type Generator, type Variant } from '../lib/tokens.ts';

const body = readFileSync(join(import.meta.dirname, 'vim-body.vim'), 'utf8');

const vars = (v: Variant) => `  " ${v.title}
  let s:bg           = "${v.bg}"
  let s:bg_surf      = "${v.surface}"
  let s:bg_elem      = "${v.highlight}"
  let s:border       = "${v.border}"
  let s:fg           = "${v.fg}"
  let s:muted        = "${v.dim}"
  let s:faint        = "${v.muted}"
  let s:accent       = "${v.accent}"
  let s:accent_solid = "${v.accent}"
  let s:on_accent    = "${v.bg}"
  let s:selection    = "${v.highlight}"
  let s:search       = "${v.match}"

  let s:keyword      = "${v.keyword}"
  let s:type         = "${v.type}"
  let s:func         = "${v.func}"
  let s:string       = "${v.string}"
  let s:number       = "${v.constant}"
  let s:special      = "${v.module}"
  let s:comment      = "${v.comment}"
  let s:error        = "${v.error}"
  let s:ok           = "${v.added}"
  let s:info         = "${v.info}"
  let s:purple       = "${v.purple}"
  let s:pink         = "${v.pink}"
`;

const header = `" cyclotron -- the Cyclotron Light and Cyclotron Dark themes.
${generatedNote('"')}
"
" Roles match the Neovim scheme: warm paper neutrals, the orange accent on
" keywords and the cursor, teal functions, amber numbers, and pink
" preprocessor with purple storage classes.
" 'background' picks the variant, so set it before :colorscheme.

hi clear

if exists("syntax_on")
  syntax reset
endif

if has("termguicolors")
  set termguicolors
endif

let g:colors_name = "cyclotron"
`;

const generate: Generator = (t) => [
  {
    path: 'vim/cyclotron.vim',
    content: `${header}
if &background ==# "light"
${vars(variant(t, 'light'))}else
${vars(variant(t, 'dark'))}endif

${body}`,
  },
];
export default generate;
