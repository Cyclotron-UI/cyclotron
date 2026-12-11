// The Hyprland colors: the sixteen roles as $cyclotron_* variables for the
// rest of hyprland.conf to use, then window borders (the focused one in the
// orange accent), group borders and group bars, and the background behind
// the wallpaper.

import { generatedNote } from '../lib/text.ts';
import { roles, variants, type Generator, type Variant } from '../lib/tokens.ts';

/** Hyprland colors: rgb(rrggbb). */
const c = (hex: string) => `rgb(${hex.slice(1)})`;

const conf = (v: Variant) => `# ${v.title} for Hyprland.
${generatedNote('#')}
#
# In ~/.config/hypr/hyprland.conf:
#   source = ~/.config/hypr/cyclotron-${v.id}.conf

${roles.map((r) => `$cyclotron_${r} = ${c(v[r])}`).join('\n')}
$cyclotron_accent = ${c(v.accent)}

general {
    col.active_border = $cyclotron_accent
    col.inactive_border = $cyclotron_border
    col.nogroup_border = $cyclotron_border
    col.nogroup_border_active = $cyclotron_accent
}

group {
    col.border_active = $cyclotron_accent
    col.border_inactive = $cyclotron_border
    col.border_locked_active = ${c(v.purple)}
    col.border_locked_inactive = $cyclotron_border

    groupbar {
        text_color = $cyclotron_fg
        col.active = $cyclotron_highlight
        col.inactive = $cyclotron_surface
        col.locked_active = $cyclotron_highlight
        col.locked_inactive = $cyclotron_surface
    }
}

misc {
    background_color = $cyclotron_bg
}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `hyprland/cyclotron-${v.id}.conf`, content: conf(v) }));
export default generate;
