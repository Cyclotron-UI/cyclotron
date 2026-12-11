// The dunst drop-ins: notification colors for dunstrc.d (dunst 1.8 or
// later). Each urgency gets the surface with its own frame: low in the
// border gray, normal in the orange accent, critical in the error red. The
// progress bar takes the frame's color.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const urgency = (name: string, fg: string, frame: string, v: Variant) => `[urgency_${name}]
    background = "${v.surface}"
    foreground = "${fg}"
    frame_color = "${frame}"
    highlight = "${frame === v.border ? v.muted : frame}"
`;

const dropin = (v: Variant) => `# ${v.title} for dunst.
${generatedNote('#')}
#
# Save as ~/.config/dunst/dunstrc.d/90-cyclotron.conf

[global]
    separator_color = frame

${urgency('low', v.dim, v.border, v)}
${urgency('normal', v.fg, v.accent, v)}
${urgency('critical', v.fg, v.error, v)}`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `dunst/cyclotron-${v.id}.conf`, content: dropin(v) }));
export default generate;
