// The Tailwind CSS v4 port: the palette as theme variables, so they become
// utilities (bg-background, text-orange, border-border...). build.ts copies
// this exact file to src/styles/cyclotron.tailwind.css for the site.

import { generatedNote } from '../lib/text.ts';
import { roles, variants, type Generator, type Role } from '../lib/tokens.ts';

const twName = (role: Role) => ({ bg: 'background', fg: 'foreground' })[role as string] ?? role;
const pad = Math.max(...roles.map((r) => twName(r).length));
const gap = (r: Role) => ''.padEnd(pad - twName(r).length);

const generate: Generator = (t) => {
  const [dark, light] = variants(t);
  const content = `/* Cyclotron for Tailwind CSS v4.
${generatedNote(' *')}
 *
 *   @import "tailwindcss";
 *   @import "./cyclotron.tailwind.css";
 *
 * Adaptive colors follow color-scheme through light-dark(): the system
 * appearance by default, or pin a subtree with scheme-light / scheme-dark.
 *   bg-background bg-surface bg-highlight border-border
 *   text-foreground text-dim text-muted
 *   text-orange text-red text-amber text-yellow text-green
 *   text-teal text-blue text-purple text-pink
 *
 * Fixed colors keep one variant regardless of scheme:
 *   bg-light-background, text-dark-orange, ...
 *
 * Accent names have no shade suffix, so Tailwind's own palette (red-500 and
 * so on) stays available alongside them.
 */

@theme {
${[light, dark]
  .map((v) => roles.map((r) => `  --color-${v.id}-${twName(r)}: ${gap(r)}${v.oklch[r]}; /* ${v[r]} */`).join('\n'))
  .join('\n\n')}

${roles.map((r) => `  --color-${twName(r)}: ${gap(r)}light-dark(var(--color-light-${twName(r)}), var(--color-dark-${twName(r)}));`).join('\n')}
}

@layer base {
  :root {
    color-scheme: light dark;
  }
}
`;
  return [{ path: 'tailwind/cyclotron.tailwind.css', content }];
};
export default generate;
