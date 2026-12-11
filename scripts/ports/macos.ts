// The macOS color picker lists (.clr, a binary NSColorList). AppKit writes
// them, so this runs macos.swift with the tokens; it needs macOS and `swift`.

import { join } from 'node:path';
import { runSwift } from '../lib/swift.ts';
import type { Generator } from '../lib/tokens.ts';

const generate: Generator = (t) =>
  runSwift(join(import.meta.dirname, 'macos.swift'), t, 'macos', ['cyclotron-light.clr', 'cyclotron-dark.clr']);
export default generate;
