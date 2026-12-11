// The Terminal.app profiles (.terminal, a plist of NSKeyedArchiver-encoded
// colors and font). AppKit writes them, so this runs terminal.swift with the
// tokens; it needs macOS and `swift`. The font is whatever is installed.

import { join } from 'node:path';
import { runSwift } from '../lib/swift.ts';
import type { Generator } from '../lib/tokens.ts';

const generate: Generator = (t) =>
  runSwift(join(import.meta.dirname, 'terminal.swift'), t, 'terminal', [
    'cyclotron-dark.terminal',
    'cyclotron-light.terminal',
  ]);
export default generate;
