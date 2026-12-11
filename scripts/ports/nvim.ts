// The Neovim colorscheme (cyclotron.lua): a mini.base16 palette per variant,
// picked by 'background'. Everything after the palettes (nvim-body.lua)
// refers to them by base16 slot, so it is fixed text.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { generatedNote, indent } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const body = readFileSync(join(import.meta.dirname, 'nvim-body.lua'), 'utf8');

// The fg slot's comment differs per variant.
const fgNote: Record<Variant['id'], string> = {
  dark: "fg (set 7 points below the ramp's 92%)",
  light: 'fg',
};

// One variant's table. The base16 slots hold palette roles, not meanings:
// the header's slot notes explain the assignment.
const palette = (v: Variant) => `${v.id} = {
   base16 = {
      base00 = '${v.bg}', -- bg
      base01 = '${v.surface}', -- surface (status line, floats)
      base02 = '${v.highlight}', -- highlight (selection)
      base03 = '${v.muted}', -- muted (comments, gutter)
      base04 = '${v.dim}', -- dim (operators, delimiters)
      base05 = '${v.fg}', -- ${fgNote[v.id]}
      base06 = '${v.fg}', -- no further tier
      base07 = '${v.fg}',
      base08 = '${v.red}', -- red (errors, diff delete)
      base09 = '${v.amber}', -- amber (numbers, constants)
      base0A = '${v.yellow}', -- yellow (types, search bg)
      base0B = '${v.green}', -- green (strings)
      base0C = '${v.blue}', -- blue (modules, info)
      base0D = '${v.teal}', -- teal (functions)
      base0E = '${v.orange}', -- orange (keywords, accent)
      base0F = '${v.dim}', -- dim (delimiters)
   },
   border = '${v.border}',
   purple = '${v.purple}',
   pink   = '${v.pink}',
   diag   = { error = '${v.diag.error}', warn = '${v.diag.warn}', info = '${v.diag.info}', hint = '${v.diag.hint}' },
   diff   = {
      add = '${v.diff.add}', change = '${v.diff.change}', delete = '${v.diff.delete}',
      text = '${v.diff.text}', add_text = '${v.diff.addText}', delete_text = '${v.diff.deleteText}',
   },
},
`;

const header = `-- Cyclotron -- a mini.base16 colorscheme in the atomic-age palette: warm paper
-- neutrals, an orange accent, teal functions. 'background' picks the variant.
${generatedNote('--')}
--
-- The light palette was inspired by atomic.nvim's light style
-- (https://github.com/kurund/atomic.nvim). The dark palette is derived from
-- the light one rather than from upstream: each neutral keeps its relative
-- position between bg and fg on a dark lightness ramp (bg 21%, fg 92%), and
-- each accent keeps its hue and chroma with lightness raised 20 points. The
-- diag and diff tints are the background nudged toward the accent's hue.
--
-- Slot notes: base0C carries the blue and base0D the teal so mini's
-- DiagnosticInfo/Hint land on those colors unchanged; base0E is the orange
-- accent (keywords/statements), so the pink preprocessor and purple
-- storage-class roles ride in as overrides. base0F duplicates base04 because
-- delimiters and operators are drawn in the dim tier.
`;

const generate: Generator = (t) => [
  {
    path: 'nvim/cyclotron.lua',
    content: `${header}
local palettes = {
${indent(variants(t).map(palette).join(''), 3)}}

${body}`,
  },
];
export default generate;
