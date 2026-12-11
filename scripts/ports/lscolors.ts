// The LS_COLORS port: a dircolors database per variant, and the same colors
// as a ready LS_COLORS export for systems without dircolors. The mapping
// follows the eza port: directories in teal, executables in green, symlinks
// in the module blue, images purple, video pink, audio teal, archives red,
// documents green, temporary files muted. Colors are 24-bit SGR codes
// (38;2;r;g;b), so the terminal needs truecolor.

import { generatedNote } from '../lib/text.ts';
import { rgb, variants, type Generator, type Variant } from '../lib/tokens.ts';

const fg = (hex: string) => `38;2;${rgb(hex).join(';')}`;
const bg = (hex: string) => `48;2;${rgb(hex).join(';')}`;
const bold = (code: string) => `01;${code}`;

/** dircolors keyword, LS_COLORS key, SGR codes. */
const kinds = (v: Variant): [string, string, string][] => [
  ['RESET', 'rs', '0'],
  ['DIR', 'di', bold(fg(v.teal))],
  ['LINK', 'ln', fg(v.module)],
  ['MULTIHARDLINK', 'mh', '00'],
  ['FIFO', 'pi', fg(v.yellow)],
  ['SOCK', 'so', bold(fg(v.pink))],
  ['DOOR', 'do', bold(fg(v.pink))],
  ['BLK', 'bd', bold(fg(v.amber))],
  ['CHR', 'cd', bold(fg(v.amber))],
  ['ORPHAN', 'or', fg(v.error)],
  ['MISSING', 'mi', fg(v.error)],
  ['SETUID', 'su', `${fg(v.bg)};${bg(v.red)}`],
  ['SETGID', 'sg', `${fg(v.bg)};${bg(v.amber)}`],
  ['CAPABILITY', 'ca', '00'],
  ['STICKY_OTHER_WRITABLE', 'tw', `${fg(v.bg)};${bg(v.green)}`],
  ['OTHER_WRITABLE', 'ow', `${fg(v.teal)};${bg(v.highlight)}`],
  ['STICKY', 'st', `${fg(v.bg)};${bg(v.blue)}`],
  ['EXEC', 'ex', bold(fg(v.green))],
];

const extensions = (v: Variant): [string, string, string[]][] => [
  [
    'Archives',
    fg(v.red),
    'tar tgz tbz tbz2 txz tzst gz bz2 xz zst lz lz4 lzma zip 7z rar jar war ear deb rpm apk dmg iso cpio Z'.split(' '),
  ],
  [
    'Images',
    fg(v.purple),
    'png jpg jpeg gif webp avif heic heif bmp tif tiff svg ico psd xcf raw cr2 nef dng'.split(' '),
  ],
  ['Video', fg(v.pink), 'mp4 m4v mkv mov avi webm wmv flv mpg mpeg ogv'.split(' ')],
  ['Audio', fg(v.teal), 'mp3 m4a aac ogg oga opus wav aif aiff wma mid midi'.split(' ')],
  ['Lossless audio', bold(fg(v.teal)), 'flac alac ape wv'.split(' ')],
  ['Documents', fg(v.green), 'pdf epub djvu doc docx odt rtf xls xlsx ods ppt pptx odp pages numbers'.split(' ')],
  ['Keys and certificates', fg(v.amber), 'gpg pgp asc sig pem crt cer key p12 pfx'.split(' ')],
  ['Temporary and backup files', fg(v.muted), 'tmp temp swp swo bak old orig log cache'.split(' ')],
];

const database = (v: Variant) => `# ${v.title}, a dircolors database.
${generatedNote('#')}
#
# eval "$(dircolors -b cyclotron-${v.id}.dircolors)"

# Apply to every terminal; the colors are 24-bit.
TERM *

${kinds(v)
  .map(([k, , code]) => `${k} ${code}`)
  .join('\n')}
${extensions(v)
  .map(([label, code, exts]) => `\n# ${label}\n${exts.map((e) => `.${e} ${code}`).join('\n')}`)
  .join('\n')}
`;

const exported = (v: Variant) => {
  const entries = [
    ...kinds(v).map(([, key, code]) => `${key}=${code}`),
    ...extensions(v).flatMap(([, code, exts]) => exts.map((e) => `*.${e}=${code}`)),
  ];
  return `# ${v.title}, as an LS_COLORS export. Source it from your shell profile.
${generatedNote('#')}

export LS_COLORS='${entries.join(':')}'
`;
};

const generate: Generator = (t) =>
  variants(t).flatMap((v) => [
    { path: `lscolors/cyclotron-${v.id}.dircolors`, content: database(v) },
    { path: `lscolors/cyclotron-${v.id}.sh`, content: exported(v) },
  ]);
export default generate;
