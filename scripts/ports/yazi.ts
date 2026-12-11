// Yazi flavors: the status bar of the Neovim colorscheme, plus the bat
// tmTheme for previews.

import { tmTheme } from '../lib/tmtheme.ts';
import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const flavor = (
  v: Variant,
) => `# cyclotron-${v.id} -- the status bar of the Neovim cyclotron colorscheme with mini.statusline's
# powerline wedges. Colors are mini.base16's statusline groups (see
# the Neovim colorscheme), so the two bars match.
#
${generatedNote('#')}

# Mode segment like MiniStatuslineMode*, size segment like MiniStatuslineDevinfo.
[mode]
normal_main = { fg = "${v.bg}", bg = "${v.fg}", bold = true } # Normal: base00 on base05
normal_alt  = { fg = "${v.dim}", bg = "${v.highlight}" }              # base04 on base02
select_main = { fg = "${v.bg}", bg = "${v.green}", bold = true } # Visual: base00 on base0B
select_alt  = { fg = "${v.dim}", bg = "${v.highlight}" }
unset_main  = { fg = "${v.bg}", bg = "${v.red}", bold = true } # Command: base00 on base08
unset_alt   = { fg = "${v.dim}", bg = "${v.highlight}" }

# The bar's middle is MiniStatuslineFilename. Flat outer edges, solid inner wedges.
[status]
overall   = { fg = "${v.muted}", bg = "${v.surface}" } # base03 on base01
sep_left  = { open = "", close = "\\ue0b0" }
sep_right = { open = "\\ue0b2", close = "" }
`;

const generate: Generator = (t) =>
  variants(t).map((v) => {
    const dir = `cyclotron-${v.id}.yazi`;
    return {
      path: `yazi/${dir}.zip`,
      archive: [
        { path: `${dir}/tmtheme.xml`, content: tmTheme(v) },
        { path: `${dir}/flavor.toml`, content: flavor(v) },
      ],
    };
  });
export default generate;
