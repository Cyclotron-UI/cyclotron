// The Cyclotron design tokens (tokens/cyclotron.json) and the helpers port
// generators share. Erasable TypeScript only, so Node runs it directly.

import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { oklchHex, parseOklch } from '../../src/lib/oklch.ts';

export const root = resolve(import.meta.dirname, '../..');
export const tokensPath = join(root, 'tokens/cyclotron.json');

/** The sixteen palette roles, in display order. */
export const roles = [
  'bg',
  'surface',
  'highlight',
  'border',
  'muted',
  'dim',
  'fg',
  'red',
  'orange',
  'amber',
  'yellow',
  'green',
  'teal',
  'blue',
  'purple',
  'pink',
] as const;
export type Role = (typeof roles)[number];

export interface Diag {
  error: string;
  warn: string;
  info: string;
  hint: string;
}
export interface Diff {
  add: string;
  change: string;
  delete: string;
  text: string;
  addText: string;
  deleteText: string;
}

/**
 * What each palette role means, shared by every port. Templates read
 * `v.keyword` rather than `v.orange`, so they say why a color is there, and
 * reassigning a meaning here moves it in every editor, terminal and tool.
 */
export const meanings = {
  // The one accent: the cursor, focus rings, the current line number.
  accent: 'orange',

  // Syntax
  keyword: 'orange',
  storage: 'purple', // storage classes and modifiers: static, pub, mut
  func: 'teal',
  type: 'yellow',
  string: 'green',
  constant: 'amber', // numbers, booleans, constants, escapes
  module: 'blue', // namespaces, modules, builtins
  preproc: 'pink', // preprocessor, macros, attributes, decorators
  punct: 'dim', // operators and delimiters
  comment: 'muted',

  // Search: matches in the type yellow, the current one in teal so the
  // orange cursor stays visible on it.
  match: 'yellow',
  currentMatch: 'teal',

  // Diagnostics
  error: 'red',
  warning: 'yellow',
  info: 'blue',
  hint: 'teal',

  // Version control: changes in blue, not the orange accent, which sits too
  // close to the red.
  added: 'green',
  changed: 'blue',
  removed: 'red',
} as const satisfies Record<string, Role>;
export type Meaning = keyof typeof meanings;

/** Anything a template can name: a palette role or a meaning. */
export type Slot = Role | Meaning;
export const slots = [...roles, ...(Object.keys(meanings) as Meaning[])];

/** One variant: the sixteen roles plus the diagnostic and diff tints. */
export type Colors = Record<Role, string> & { diag: Diag; diff: Diff };

export type VariantName = 'dark' | 'light';
export const variantNames: VariantName[] = ['dark', 'light'];

export interface Tokens {
  name: string;
  /** Palette role behind each of the sixteen ANSI slots (0–7 normal, 8–15 bright). */
  ansi: Role[];
  /** Every color as the #rrggbb hex derived from its OKLCH source. */
  variants: Record<VariantName, Colors>;
  /** Every color as written in the tokens file: "oklch(L% C H)". */
  oklch: Record<VariantName, Colors>;
}

/** A variant with the derived values generators reach for. */
export interface Variant extends Colors, Record<Meaning, string> {
  /** The same colors as written in the tokens file: "oklch(L% C H)". */
  oklch: Colors;
  /** "dark" or "light". */
  id: VariantName;
  /** "Dark" or "Light". */
  Name: string;
  /** "Cyclotron Dark". */
  title: string;
  /** The sixteen ANSI colors as hexes. */
  ansiHex: string[];
}

/** OKLCH source → hex. The tokens must be in "oklch(L% C H)" form and inside the sRGB gamut. */
function toHex(where: string, v: unknown): string {
  const color = typeof v === 'string' ? parseOklch(v) : null;
  if (!color) throw new Error(`tokens: ${where} must be written as "oklch(L% C H)", got ${JSON.stringify(v)}`);
  const hex = oklchHex(color);
  if (!hex) throw new Error(`tokens: ${where} ${v} is outside the sRGB gamut; lower its chroma`);
  return hex;
}

/** Reads the tokens file, whose colors are OKLCH, and derives the hex for each. */
export function loadTokens(path = tokensPath): Tokens {
  const file = JSON.parse(readFileSync(path, 'utf8')) as {
    name: string;
    ansi: Role[];
    variants: Record<VariantName, Colors>;
  };
  const hexes = {} as Record<VariantName, Colors>;
  for (const name of variantNames) {
    const c = file.variants?.[name];
    if (!c) throw new Error(`tokens: missing variants.${name}`);
    const group = <K extends string>(at: string, keys: readonly K[], from: Record<K, string> | undefined) =>
      Object.fromEntries(keys.map((k) => [k, toHex(`${name}.${at}${k}`, from?.[k])])) as Record<K, string>;
    hexes[name] = {
      ...group('', roles, c),
      diag: group('diag.', ['error', 'warn', 'info', 'hint'], c.diag),
      diff: group('diff.', ['add', 'change', 'delete', 'text', 'addText', 'deleteText'], c.diff),
    };
  }
  if (file.ansi?.length !== 16 || file.ansi.some((r) => !roles.includes(r)))
    throw new Error('tokens: ansi must list 16 palette roles');
  return { name: file.name, ansi: file.ansi, variants: hexes, oklch: file.variants };
}

export function variant(t: Tokens, id: VariantName): Variant {
  const c = t.variants[id];
  const Name = id === 'dark' ? 'Dark' : 'Light';
  const meant = Object.fromEntries(Object.entries(meanings).map(([m, r]) => [m, c[r]])) as Record<Meaning, string>;
  return {
    ...c,
    ...meant,
    oklch: t.oklch[id],
    id,
    Name,
    title: `${t.name} ${Name}`,
    ansiHex: t.ansi.map((r) => c[r]),
  };
}

export const variants = (t: Tokens) => variantNames.map((id) => variant(t, id));

// ---- Color helpers ----------------------------------------------------------

export const rgb = (hex: string): [number, number, number] =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];

/** Appends a two-digit alpha to a hex: alpha('#112233', 0.5) → '#11223380'. */
export const alpha = (hex: string, a: number) =>
  hex +
  Math.round(a * 255)
    .toString(16)
    .padStart(2, '0');

// ---- Generator API ----------------------------------------------------------

/** A file written under public/downloads/. */
export interface OutFile {
  path: string;
  content: string | Uint8Array;
}

/** A zip archive written under public/downloads/, built from `files` (paths inside the archive). */
export interface OutArchive {
  path: string;
  archive: OutFile[];
}

export type Output = OutFile | OutArchive;

/** Each module in scripts/ports/ default-exports one of these. */
export type Generator = (t: Tokens) => Output[] | Promise<Output[]>;
