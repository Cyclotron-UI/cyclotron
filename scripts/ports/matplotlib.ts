// The matplotlib port: a style sheet per variant for the figure, axes, ticks,
// grid, legend and text, with a ten-color cycle that follows tab10's order
// (blue, orange, green, red, purple, brown, pink, gray, olive, cyan) so plots
// keep the colors people expect for C0–C9. Colormaps are left alone.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Role, type Variant } from '../lib/tokens.ts';

/** matplotlibrc treats # as a comment, so colors go in without it. */
const h = (hex: string) => hex.slice(1);

/** tab10's hues, in its order, as palette roles. */
const cycle: Role[] = ['blue', 'orange', 'green', 'red', 'purple', 'amber', 'pink', 'muted', 'yellow', 'teal'];

const style = (v: Variant) => `# ${v.title}, for matplotlib.
${generatedNote('#')}

axes.prop_cycle: cycler('color', [${cycle.map((r) => `'${h(v[r])}'`).join(', ')}])

figure.facecolor: ${h(v.bg)}
figure.edgecolor: ${h(v.bg)}
savefig.facecolor: auto
savefig.edgecolor: auto

text.color: ${h(v.fg)}

axes.facecolor: ${h(v.bg)}
axes.edgecolor: ${h(v.muted)}
axes.labelcolor: ${h(v.dim)}
axes.titlecolor: ${h(v.fg)}

xtick.color: ${h(v.muted)}
ytick.color: ${h(v.muted)}
xtick.labelcolor: ${h(v.dim)}
ytick.labelcolor: ${h(v.dim)}

grid.color: ${h(v.border)}

legend.facecolor: ${h(v.surface)}
legend.edgecolor: ${h(v.border)}
legend.labelcolor: ${h(v.fg)}

patch.facecolor: ${h(v.blue)}
patch.edgecolor: ${h(v.bg)}
hatch.color: ${h(v.muted)}

boxplot.boxprops.color: ${h(v.dim)}
boxplot.whiskerprops.color: ${h(v.dim)}
boxplot.capprops.color: ${h(v.dim)}
boxplot.medianprops.color: ${h(v.accent)}
boxplot.flierprops.markeredgecolor: ${h(v.muted)}
`;

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `matplotlib/cyclotron-${v.id}.mplstyle`, content: style(v) }));
export default generate;
