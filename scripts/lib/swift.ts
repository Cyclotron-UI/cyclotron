// Runs a Swift script that writes AppKit files (color lists, Terminal.app
// profiles) from the tokens. The script gets `<tokens.json> <out-dir>`; the
// named files it writes there come back as outputs under `prefix/`.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { OutFile, Tokens } from './tokens.ts';

export function runSwift(script: string, t: Tokens, prefix: string, files: string[]): OutFile[] {
  const dir = mkdtempSync(join(tmpdir(), `cyclotron-${prefix}-`));
  try {
    writeFileSync(join(dir, 'tokens.json'), JSON.stringify(t));
    try {
      execFileSync('swift', [script, join(dir, 'tokens.json'), dir], { stdio: ['ignore', 'ignore', 'inherit'] });
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT')
        throw new Error(
          `${prefix}: needs \`swift\` (macOS with the Xcode command line tools) to write these files with AppKit`,
        );
      throw e;
    }
    return files.map((f) => ({ path: `${prefix}/${f}`, content: new Uint8Array(readFileSync(join(dir, f))) }));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
