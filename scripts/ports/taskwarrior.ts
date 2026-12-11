// Taskwarrior themes. Taskwarrior colors are 256-color, not truecolor, so each
// role becomes the nearest xterm-256 index to its hex by OKLab distance.
//
// Two roles must not share an index, or the theme loses a distinction (the
// alternate-row stripe vanishing into bg, overdue red reading as the orange
// header). Roles claim indices in `claimOrder`; one whose nearest index is
// taken moves to its next-nearest free index that still reads as its own
// color: at least `ownMargin` times as far from the color that took the index
// as from its own. (Today, dark red skips #ff8787, which sits nearly between
// red and orange, for #ff5f5f.) The header comment lists every nudge.

import { oklch } from '../../src/lib/oklch.ts';
import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Role, type Variant } from '../lib/tokens.ts';

// ---- xterm-256 ------------------------------------------------------------

type Lab = [number, number, number];

const lab = (hex: string): Lab => {
  const { l, c, h } = oklch(hex);
  const rad = (h * Math.PI) / 180;
  return [l / 100, c * Math.cos(rad), c * Math.sin(rad)];
};
const dist = (p: Lab, q: Lab) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const hex = (...v: number[]) => '#' + v.map((x) => x.toString(16).padStart(2, '0')).join('');

/** Indices 16–255 (the 6×6×6 cube and the gray ramp); 0–15 vary by terminal. */
const levels = [0, 95, 135, 175, 215, 255];
const xterm = Array.from({ length: 240 }, (_, k) => {
  const i = k + 16;
  const g = 8 + 10 * (i - 232);
  const rgb = i < 232 ? [levels[Math.floor(k / 36)], levels[Math.floor(k / 6) % 6], levels[k % 6]] : [g, g, g];
  return { index: i, lab: lab(hex(...rgb)) };
});

// ---- Index assignment -----------------------------------------------------

/** The roles the theme uses, in the order they claim indices: on a collision the later one moves. */
const claimOrder: Role[] = [
  'bg',
  'fg',
  'highlight',
  'border',
  'dim',
  'muted',
  'orange',
  'amber',
  'green',
  'teal',
  'purple',
  'surface',
  'red',
  'yellow',
];
const ownMargin = 1.5;

interface Nudge {
  role: Role;
  index: number;
  owner: Role;
}

const assign = (v: Variant) => {
  const index = {} as Record<Role, number>;
  const owner = new Map<number, Role>();
  const nudges: Nudge[] = [];
  for (const role of claimOrder) {
    const own = lab(v[role]);
    const ranked = [...xterm].sort((a, b) => dist(own, a.lab) - dist(own, b.lab));
    // The nearest free index that is ownMargin closer to this role than to
    // the role holding any index nearer still; failing that (two roles too
    // alike to tell apart anywhere), just the nearest free one.
    const free = (x: (typeof xterm)[number]) => !owner.has(x.index);
    const pick =
      ranked.find(
        (x, i) =>
          free(x) &&
          ranked.slice(0, i).every((y) => {
            const by = owner.get(y.index);
            return !by || dist(x.lab, lab(v[by])) >= ownMargin * dist(x.lab, own);
          }),
      ) ?? ranked.find(free)!;
    if (pick !== ranked[0]) nudges.push({ role, index: ranked[0].index, owner: owner.get(ranked[0].index)! });
    index[role] = pick.index;
    owner.set(pick.index, role);
  }
  return { index, nudges };
};

// ---- Theme ----------------------------------------------------------------

const label = (r: Role) => (r === 'highlight' ? 'hl' : r);
const neutrals: Role[] = ['bg', 'surface', 'highlight', 'border', 'muted', 'dim', 'fg'];
/** "the bg's", but "orange's": the color names read as names. */
const owned = (r: Role) => `${neutrals.includes(r) ? 'the ' : ''}${label(r)}'s`;
const tableRows: [Role, Role][] = [
  ['bg', 'orange'],
  ['surface', 'yellow'],
  ['highlight', 'amber'],
  ['border', 'red'],
  ['fg', 'green'],
  ['dim', 'teal'],
  ['muted', 'purple'],
];

const theme = (v: Variant) => {
  const { index, nudges } = assign(v);
  const c = (r: Role) => `color${index[r]}`;
  const on = (fg: Role, bg: Role) => `${c(fg)} on ${c(bg)}`;
  const table = tableRows
    .map(
      ([l, r]) =>
        `#   ${label(l).padEnd(9)}${v[l]} -> ${String(index[l]).padEnd(3)}   ${label(r).padEnd(8)}${v[r]} -> ${index[r]}`,
    )
    .join('\n');
  const nudged = nudges.length
    ? `# Nudged off the nearest index where two colors would share one:
# ${nudges.map((n) => `${label(n.role)} (${n.index} is ${owned(n.owner)})`).join(', ')}.
#
`
    : '';
  return `# ${v.title}, for Taskwarrior.
${generatedNote('#')}
#
# Taskwarrior colors are 256-color, not truecolor, so each value is the
# nearest xterm-256 index to the palette hex (by OKLab distance):
#
${table}
#
${nudged}# Alarm states (error, overdue) carry the red and the orange accent marks
# active/header moments. Due urgency ramps yellow (due) -> amber (today)
# -> red (overdue).
#
# Enable from taskrc.${v.id}:  include ~/.config/task/cyclotron-${v.id}.theme

rule.precedence.color=deleted,completed,active,keyword.,tag.,project.,overdue,scheduled,due.today,due,blocked,blocking,recurring,tagged,uda.

# General decoration
color.label=
color.label.sort=
color.alternate=on ${c('surface')}
color.header=${c('orange')}
color.footnote=${c('dim')}
color.warning=bold ${c('yellow')}
color.error=${on('bg', 'red')}
color.debug=${c('teal')}

# Task state
color.completed=
color.deleted=
color.active=${on('bg', 'orange')}
color.recurring=${c('teal')}
color.scheduled=on ${c('surface')}
color.until=
color.blocked=${on('fg', 'border')}
color.blocking=${on('bg', 'dim')}

# Project
color.project.none=

# Priority
color.uda.priority.H=${c('fg')}
color.uda.priority.M=${c('dim')}
color.uda.priority.L=${c('muted')}

# Tags
color.tag.next=${c('amber')}
color.tag.none=
color.tagged=

# Due
color.due.today=${c('amber')}
color.due=${c('yellow')}
color.overdue=bold ${c('red')}

# Report: burndown
color.burndown.done=on ${c('green')}
color.burndown.pending=on ${c('red')}
color.burndown.started=on ${c('yellow')}

# Report: history
color.history.add=${on('bg', 'teal')}
color.history.delete=${on('bg', 'red')}
color.history.done=${on('bg', 'green')}

# Report: summary
color.summary.background=${on('fg', 'bg')}
color.summary.bar=${on('bg', 'orange')}

# Command: calendar
color.calendar.due.today=${on('bg', 'amber')}
color.calendar.due=${on('bg', 'yellow')}
color.calendar.holiday=${on('bg', 'purple')}
color.calendar.scheduled=
color.calendar.overdue=${on('bg', 'red')}
color.calendar.today=${on('bg', 'teal')}
color.calendar.weekend=on ${c('surface')}
color.calendar.weeknumber=${c('teal')}

# Command: sync
color.sync.added=${c('green')}
color.sync.changed=${c('yellow')}
color.sync.rejected=${c('red')}

# Command: undo
color.undo.after=${c('green')}
color.undo.before=${c('red')}
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `task/cyclotron-${v.id}.theme`, content: theme(v) }));
export default generate;
