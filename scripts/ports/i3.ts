// The i3 (and sway) colors: $cyclotron_* variables and the client colors,
// for the main config to `include`. The focused window's title and border
// carry the orange accent, urgent windows the error red. An included file
// can't add to the user's own bar block, so the bar colors are a snippet
// for that block, written with the same variables.

import { generatedNote } from '../lib/text.ts';
import { roles, variants, type Generator, type Variant } from '../lib/tokens.ts';

const conf = (v: Variant) => `# ${v.title} for i3 and sway.
${generatedNote('#')}
#
# In ~/.config/i3/config (or ~/.config/sway/config), before any bar block:
#   include ~/.config/i3/cyclotron-${v.id}.conf

${roles.map((r) => `set $cyclotron_${r} ${v[r]}`).join('\n')}
set $cyclotron_accent ${v.accent}
set $cyclotron_urgent ${v.error}
set $cyclotron_mode ${v.warning}

# class                 border              background          text              indicator           child_border
client.focused          $cyclotron_accent    $cyclotron_accent    $cyclotron_bg     $cyclotron_teal      $cyclotron_accent
client.focused_inactive $cyclotron_highlight $cyclotron_highlight $cyclotron_fg     $cyclotron_highlight $cyclotron_highlight
client.unfocused        $cyclotron_surface   $cyclotron_surface   $cyclotron_muted  $cyclotron_surface   $cyclotron_border
client.urgent           $cyclotron_urgent    $cyclotron_urgent    $cyclotron_bg     $cyclotron_urgent    $cyclotron_urgent
client.placeholder      $cyclotron_bg        $cyclotron_bg        $cyclotron_fg     $cyclotron_bg        $cyclotron_bg
client.background       $cyclotron_bg

# For your bar block:
#
# bar {
#     colors {
#         background $cyclotron_surface
#         statusline $cyclotron_fg
#         separator  $cyclotron_border
#         #                  border               background           text
#         focused_workspace  $cyclotron_accent    $cyclotron_accent    $cyclotron_bg
#         active_workspace   $cyclotron_highlight $cyclotron_highlight $cyclotron_fg
#         inactive_workspace $cyclotron_surface   $cyclotron_surface   $cyclotron_dim
#         urgent_workspace   $cyclotron_urgent    $cyclotron_urgent    $cyclotron_bg
#         binding_mode       $cyclotron_mode      $cyclotron_mode      $cyclotron_bg
#     }
# }
`;

const generate: Generator = (t) => variants(t).map((v) => ({ path: `i3/cyclotron-${v.id}.conf`, content: conf(v) }));
export default generate;
