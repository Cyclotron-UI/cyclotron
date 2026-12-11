// The eza themes (theme.yml, eza 0.20 or later): directories in teal as in
// broot, executables in green, symlinks in the module blue; permissions,
// sizes and dates step down the neutral ramp, and git states use the
// version-control meanings. eza reads only a file named theme.yml, so each
// variant is published separately and installed under that name.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const fg = (hex: string, extra = '') => `{foreground: "${hex}"${extra}}`;
const bold = ', is_bold: true';

const theme = (v: Variant) => `# ${v.title}, for eza. Install as theme.yml.
${generatedNote('#')}

colourful: true

filekinds:
  normal: ${fg(v.fg)}
  directory: ${fg(v.teal, bold)}
  symlink: ${fg(v.blue)}
  pipe: ${fg(v.yellow)}
  block_device: ${fg(v.amber, bold)}
  char_device: ${fg(v.amber, bold)}
  socket: ${fg(v.pink, bold)}
  special: ${fg(v.purple)}
  executable: ${fg(v.green, bold)}
  mount_point: ${fg(v.teal, bold + ', is_underline: true')}

perms:
  user_read: ${fg(v.yellow)}
  user_write: ${fg(v.orange)}
  user_execute_file: ${fg(v.green, bold)}
  user_execute_other: ${fg(v.green)}
  group_read: ${fg(v.dim)}
  group_write: ${fg(v.dim)}
  group_execute: ${fg(v.dim)}
  other_read: ${fg(v.muted)}
  other_write: ${fg(v.muted)}
  other_execute: ${fg(v.muted)}
  special_user_file: ${fg(v.pink)}
  special_other: ${fg(v.pink)}
  attribute: ${fg(v.muted)}

size:
  major: ${fg(v.dim)}
  minor: ${fg(v.dim)}
  number_byte: ${fg(v.muted)}
  number_kilo: ${fg(v.dim)}
  number_mega: ${fg(v.fg)}
  number_giga: ${fg(v.amber)}
  number_huge: ${fg(v.orange, bold)}
  unit_byte: ${fg(v.muted)}
  unit_kilo: ${fg(v.muted)}
  unit_mega: ${fg(v.muted)}
  unit_giga: ${fg(v.amber)}
  unit_huge: ${fg(v.orange)}

users:
  user_you: ${fg(v.yellow)}
  user_root: ${fg(v.red, bold)}
  user_other: ${fg(v.dim)}
  group_yours: ${fg(v.yellow)}
  group_other: ${fg(v.dim)}
  group_root: ${fg(v.red)}

links:
  normal: ${fg(v.blue)}
  multi_link_file: ${fg(v.blue, bold)}

git:
  new: ${fg(v.added)}
  modified: ${fg(v.changed)}
  deleted: ${fg(v.removed)}
  renamed: ${fg(v.purple)}
  typechange: ${fg(v.yellow)}
  ignored: ${fg(v.muted)}
  conflicted: ${fg(v.error, bold)}

git_repo:
  branch_main: ${fg(v.dim)}
  branch_other: ${fg(v.accent)}
  git_clean: ${fg(v.added)}
  git_dirty: ${fg(v.changed)}

file_type:
  image: ${fg(v.purple)}
  video: ${fg(v.pink)}
  music: ${fg(v.teal)}
  lossless: ${fg(v.teal, bold)}
  crypto: ${fg(v.amber)}
  document: ${fg(v.green)}
  compressed: ${fg(v.red)}
  temp: ${fg(v.muted)}
  compiled: ${fg(v.dim)}
  build: ${fg(v.yellow, bold + ', is_underline: true')}
  source: ${fg(v.yellow)}

punctuation: ${fg(v.punct)}
date: ${fg(v.blue)}
inode: ${fg(v.muted)}
blocks: ${fg(v.muted)}
header: ${fg(v.fg, ', is_underline: true')}
octal: ${fg(v.purple)}
flags: ${fg(v.pink)}
control_char: ${fg(v.red)}
symlink_path: ${fg(v.blue)}
broken_symlink: ${fg(v.red)}
broken_path_overlay: {is_underline: true}
`;

const generate: Generator = (t) => variants(t).map((v) => ({ path: `eza/cyclotron-${v.id}.yml`, content: theme(v) }));
export default generate;
