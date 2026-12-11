// The palette preview in the README (public/images/cyclotron-palettes.svg):
// a panel per variant, Light above Dark, each with its seven neutrals in one
// row and its nine accents in the next, labeled with role name and hex.
//
// GitHub shows README images through <img>, which blocks scripts, external
// resources and web fonts, so this stays plain shapes and text in system fonts.

import { roles, variant, type Tokens, type VariantName } from './tokens.ts';

const width = 1600;
const panelHeight = 470;
const margin = 56;
const gap = 12;

const sans = 'Helvetica Neue, Helvetica, Arial, sans-serif';
const mono = 'Menlo, Monaco, monospace';

const neutrals = roles.slice(0, 7);
const accents = roles.slice(7);

export function paletteSvg(t: Tokens, order: VariantName[] = ['light', 'dark']): string {
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${panelHeight * order.length}" viewBox="0 0 ${width} ${panelHeight * order.length}">`,
  ];
  order.forEach((id, i) => {
    const v = variant(t, id);
    const top = i * panelHeight;
    out.push(
      `<rect x="0" y="${top}" width="${width}" height="${panelHeight}" fill="${v.bg}"/>`,
      `<text x="${margin}" y="${top + 72}" font-family="${sans}" font-size="34" font-weight="500" fill="${v.fg}">${v.title}</text>`,
    );
    const row = (names: readonly (typeof roles)[number][], y: number, h: number) => {
      const w = (width - 2 * margin - gap * (names.length - 1)) / names.length;
      names.forEach((role, n) => {
        const x = (margin + n * (w + gap)).toFixed(1);
        out.push(
          `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="4" fill="${v[role]}" stroke="${v.border}" stroke-width="1.5"/>`,
          `<text x="${x}" y="${y + h + 24}" font-family="${sans}" font-size="17" font-weight="500" fill="${v.fg}">${role}</text>`,
          `<text x="${x}" y="${y + h + 45}" font-family="${mono}" font-size="14" fill="${v.muted}">${v[role]}</text>`,
        );
      });
    };
    row(neutrals, top + 104, 96);
    row(accents, top + 282, 110);
  });
  out.push('</svg>');
  return out.join('\n') + '\n';
}
