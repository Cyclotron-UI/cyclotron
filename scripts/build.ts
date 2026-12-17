// Generates every Cyclotron port from the design tokens.
//
//   pnpm ports                  # tokens/cyclotron.json → public/downloads/
//   pnpm ports ghostty vscode   # only these generators (skips the bundle)
//
// Each module in scripts/ports/ default-exports a Generator: a function from
// the tokens to the files (or zip archives) it publishes. This script writes
// them under public/downloads/, then src/data/palette.json (hexes) and
// palette-oklch.json (the OKLCH source values) for the site, the README's
// palette preview in public/images/, colors/cyclotron.vim at the repo root (so
// the repository installs as a Vim/Neovim plugin), and cyclotron-all.zip with
// everything. The outputs are committed, so the site builds without running
// this. Needs the `zip` command.

import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ports } from '../src/data/ports.ts';
import { paletteSvg } from './lib/palette-svg.ts';
import { loadTokens, root, roles, variantNames, type Generator, type OutFile, type Output } from './lib/tokens.ts';

const downloads = join(root, 'public', 'downloads');
const portsDir = join(import.meta.dirname, 'ports');
const only = process.argv.slice(2);

const tokens = loadTokens();

const write = (path: string, content: string | Uint8Array) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
};

const zip = (cwd: string, archive: string, ...entries: string[]) =>
  execFileSync('zip', ['-qrX', archive, ...entries, '-x', '*.DS_Store'], { cwd });

/** Writes a zip from in-memory entries, in the order given. */
const writeArchive = (path: string, files: OutFile[]) => {
  const staging = mkdtempSync(join(tmpdir(), 'cyclotron-'));
  for (const f of files) write(join(staging, f.path), f.content);
  mkdirSync(dirname(path), { recursive: true });
  rmSync(path, { force: true });
  zip(staging, path, ...files.map((f) => f.path));
  rmSync(staging, { recursive: true, force: true });
};

const modules = readdirSync(portsDir)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => f.slice(0, -3))
  .filter((id) => only.length === 0 || only.includes(id))
  .sort();
for (const id of only) if (!modules.includes(id)) throw new Error(`no generator scripts/ports/${id}.ts`);

const written = new Set<string>();
for (const id of modules) {
  const generate = (await import(pathToFileURL(join(portsDir, `${id}.ts`)).href)).default as Generator;
  const outputs: Output[] = await generate(tokens);
  for (const o of outputs) {
    written.add(o.path);
    const to = join(downloads, o.path);
    if ('archive' in o) writeArchive(to, o.archive);
    else write(to, o.content);
    console.log(`${id.padEnd(10)} ${o.path.padEnd(48)} ${(statSync(to).size / 1024).toFixed(1).padStart(6)} KB`);
  }
}

// The site is styled with the Tailwind port itself.
if (modules.includes('tailwind'))
  cpSync(join(downloads, 'tailwind/cyclotron.tailwind.css'), join(root, 'src/styles/cyclotron.tailwind.css'));

// Plugin managers (and vimcolorschemes.com) load colorschemes from colors/ at
// the repository root. Only the standalone Vim scheme goes there: it works in
// Vim and Neovim alike, while the Lua scheme needs mini.nvim installed.
if (modules.includes('vim')) {
  mkdirSync(join(root, 'colors'), { recursive: true });
  cpSync(join(downloads, 'vim/cyclotron.vim'), join(root, 'colors/cyclotron.vim'));
  console.log(`${'plugin'.padEnd(10)} colors/cyclotron.vim`);
}

// The site reads the sixteen roles per variant from here: the derived hexes,
// and the OKLCH source values exactly as the tokens write them.
for (const [file, colors] of [
  ['palette.json', tokens.variants],
  ['palette-oklch.json', tokens.oklch],
] as const) {
  const palette = Object.fromEntries(
    variantNames.map((v) => [v, Object.fromEntries(roles.map((r) => [r, colors[v][r]]))]),
  );
  write(join(root, 'src/data', file), JSON.stringify(palette, null, 2) + '\n');
  console.log(`${'site'.padEnd(10)} src/data/${file}`);
}

// The palette preview the README shows.
write(join(root, 'public/images/cyclotron-palettes.svg'), paletteSvg(tokens));
console.log(`${'readme'.padEnd(10)} public/images/cyclotron-palettes.svg`);

if (only.length === 0) {
  // Every download the site lists must come from a generator.
  const listed = new Set(ports.flatMap((p) => p.files.map((f) => f.out)));
  const missing = [...listed].filter((p) => !written.has(p));
  if (missing.length) throw new Error(`src/data/ports.ts lists files no generator wrote: ${missing.join(', ')}`);
  for (const p of written)
    if (!listed.has(p)) console.warn(`warning: ${p} is generated but not listed in src/data/ports.ts`);

  // Everything in one archive, under a top-level cyclotron/ folder.
  const bundle = join(downloads, 'cyclotron-all.zip');
  rmSync(bundle, { force: true });
  const staging = mkdtempSync(join(tmpdir(), 'cyclotron-'));
  cpSync(downloads, join(staging, 'cyclotron'), { recursive: true });
  zip(staging, bundle, 'cyclotron');
  rmSync(staging, { recursive: true, force: true });
  console.log(`${'bundle'.padEnd(10)} cyclotron-all.zip`);
}
