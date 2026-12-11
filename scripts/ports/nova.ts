// The Nova extension: one .novaextension bundle with both variants as theme
// stylesheets in its Themes folder. Nova themes are CSS-like files: meta.*
// selectors style the window, buttons, text fields, gutter and cursor line;
// the syntax classes (keyword, identifier.function, string…) carry the Neovim
// roles; terminal.* sets the sixteen ANSI colors. Nova names each theme after
// its file, so the files are "Cyclotron Dark.css" and "Cyclotron Light.css".
// Published zipped, with the bundle folder at the top of the archive.

import { generatedNote, generatedText } from '../lib/text.ts';
import { variants, type Generator, type Slot, type Tokens, type Variant } from '../lib/tokens.ts';

const bundle = 'Cyclotron.novaextension';
const ansiNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

type Style = Slot | [Slot, string];

/** Syntax selector → color, optionally with extra declarations. */
const syntax: [string, Style][] = [
  ['comment', ['comment', 'font-style: italic;']],
  ['processing', 'preproc'],
  ['declaration', 'preproc'],
  ['bracket', 'punct'],
  ['operator', 'punct'],
  ['invalid', 'error'],
  ['link', 'teal'],

  ['keyword', 'keyword'],
  ['keyword.construct', 'keyword'],
  ['keyword.condition', 'keyword'],
  ['keyword.modifier', 'storage'],
  ['keyword.operator', 'keyword'],
  ['keyword.self', 'module'],

  ['value', 'constant'],
  ['value.boolean', 'constant'],
  ['value.null', 'constant'],
  ['value.number', 'constant'],
  ['value.entity', 'constant'],
  ['value.symbol', 'constant'],
  ['value.symbols', 'constant'],

  ['string', 'string'],
  ['string.key', 'fg'],
  ['string-template', 'string'],
  ['string-template.value', 'fg'],
  ['regex', 'string'],
  ['regex.escaped', 'constant'],
  ['cdata', 'comment'],

  ['identifier', 'fg'],
  ['identifier.type', 'type'],
  ['identifier.type.class', 'type'],
  ['identifier.type.protocol', 'type'],
  ['identifier.type.enum', 'type'],
  ['identifier.type.union', 'type'],
  ['identifier.type.struct', 'type'],
  ['identifier.global', 'module'],
  ['identifier.variable', 'fg'],
  ['identifier.constant', 'constant'],
  ['identifier.property', 'fg'],
  ['identifier.decorator', 'preproc'],
  ['identifier.function', 'func'],
  ['identifier.method', 'func'],
  ['identifier.key', 'fg'],
  ['identifier.argument', 'fg'],
  ['identifier.core', 'module'],
  ['identifier.type.core', 'type'],
  ['identifier.function.core', 'func'],

  ['definition', 'func'],
  ['definition.type', 'type'],
  ['definition.class', 'type'],
  ['definition.package', 'module'],
  ['definition.protocol', 'type'],
  ['definition.enum', 'type'],
  ['definition.union', 'type'],
  ['definition.struct', 'type'],
  ['definition.property', 'fg'],
  ['definition.function', 'func'],
  ['definition.method', 'func'],

  ['tag', 'func'],
  ['tag.framework', 'preproc'],
  ['tag.attribute', 'type'],
  ['tag.attribute.name', 'type'],
  ['tag.attribute.value', 'string'],

  ['style', 'fg'],
  ['style.at', 'keyword'],
  ['style.selector', 'func'],
  ['style.selector.element', 'func'],
  ['style.selector.identifier.id', 'type'],
  ['style.selector.identifier.class', 'type'],
  ['style.selector.pseudoclass', 'storage'],
  ['style.selector.pseudoelement', 'storage'],
  ['style.attribute', 'module'],
  ['style.attribute.name', 'module'],
  ['style.value', 'fg'],
  ['style.value.number', 'constant'],
  ['style.value.color', 'constant'],
  ['style.value.color.named', 'constant'],
  ['style.value.color.hex', 'constant'],
  ['style.value.keyword', 'constant'],

  ['markup', 'fg'],
  ['markup.heading', ['keyword', 'font-weight: bold;']],
  ['markup.line', 'muted'],
  ['markup.bold', ['fg', 'font-weight: bold;']],
  ['markup.italic', ['fg', 'font-style: italic;']],
  ['markup.strikethrough', ['muted', 'text-decoration: line-through;']],
  ['markup.list', 'keyword'],
  ['markup.list.item', 'fg'],
  ['markup.code', 'string'],
  ['markup.link', ['teal', 'text-decoration: underline;']],
];

const rule = (selector: string, decls: [string, string][]) =>
  `${selector} {\n${decls.map(([k, val]) => `  ${k}: ${val};`).join('\n')}\n}`;

const theme = (v: Variant) => {
  const ui: [string, [string, string][]][] = [
    [
      'meta.window',
      [
        ['background-color', v.surface],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.titlebar',
      [
        ['color', v.fg],
        ['background-color', v.surface],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.titlebar.inactive',
      [
        ['color', v.muted],
        ['background-color', v.bg],
        ['border-color', v.border],
      ],
    ],

    [
      'meta.button',
      [
        ['color', v.fg],
        ['background-color', v.surface],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.button.disabled',
      [
        ['color', v.muted],
        ['background-color', v.surface],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.button.highlighted',
      [
        ['color', v.fg],
        ['background-color', v.highlight],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.button.selected',
      [
        ['color', v.accent],
        ['background-color', v.highlight],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.button.highlighted.selected',
      [
        ['color', v.accent],
        ['background-color', v.highlight],
      ],
    ],
    [
      'meta.textfield',
      [
        ['background-color', v.bg],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.textfield.active',
      [
        ['background-color', v.bg],
        ['border-color', v.accent],
      ],
    ],

    [
      'meta.document',
      [
        ['background-color', v.bg],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.document.button',
      [
        ['color', v.dim],
        ['background-color', v.bg],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.document.button.disabled',
      [
        ['color', v.muted],
        ['background-color', v.bg],
      ],
    ],
    [
      'meta.document.button.highlighted',
      [
        ['color', v.fg],
        ['background-color', v.surface],
      ],
    ],
    [
      'meta.document.button.selected',
      [
        ['color', v.accent],
        ['background-color', v.surface],
      ],
    ],
    [
      'meta.document.textfield',
      [
        ['background-color', v.surface],
        ['border-color', v.border],
      ],
    ],
    [
      'meta.document.textfield.active',
      [
        ['background-color', v.surface],
        ['border-color', v.accent],
      ],
    ],

    ['meta.text', [['color', v.fg]]],
    ['meta.text.selected', [['background-color', v.highlight]]],
    ['meta.text.invisible', [['color', v.highlight]]],
    ['meta.cursor', [['background-color', v.surface]]],
    ['meta.indentguide', [['border-color', v.border]]],
    [
      'meta.gutter',
      [
        ['color', v.muted],
        ['background-color', v.bg],
      ],
    ],
    [
      'meta.gutter.selected',
      [
        ['color', v.accent],
        ['background-color', v.surface],
      ],
    ],
  ];

  const code = syntax.map(([selector, style]) => {
    const [slot, extra] = Array.isArray(style) ? style : [style, ''];
    return `${selector} {\n  color: ${v[slot]};${extra ? `\n  ${extra}` : ''}\n}`;
  });

  const terminal = v.ansiHex.map(
    (hex, i) => `terminal.${i < 8 ? '' : 'bright-'}${ansiNames[i % 8]} {\n  color: ${hex};\n}`,
  );

  return `/* ${v.title}, for Nova.
${generatedNote(' *')}
 */

meta {
  -theme-interface-style: ${v.id};
  -theme-vibrancy: none;
  -theme-accent-color: false;
}

/* Window and document chrome */

${ui.map(([s, d]) => rule(s, d)).join('\n\n')}

/* Syntax: keywords orange, functions teal, strings green, constants amber,
   types yellow, modules blue, preprocessor pink, punctuation dim, comments muted. */

${code.join('\n\n')}

/* Terminal */

${terminal.join('\n\n')}
`;
};

const manifest = (t: Tokens) =>
  JSON.stringify(
    {
      identifier: 'cyclotron.theme',
      name: t.name,
      organization: t.name,
      description: 'Warm paper neutrals, an orange accent, teal functions. Light and dark themes.',
      version: '1.0.0',
      categories: ['themes'],
      license: 'MIT',
    },
    null,
    2,
  ) + '\n';

const readme = (t: Tokens) => `# ${t.name} for Nova

${t.name} Dark and ${t.name} Light: warm paper neutrals, an orange accent and
teal functions, with the syntax roles of the Neovim colorscheme and the same
sixteen terminal colors as the other ports.

${generatedText}

Pick the themes under Nova → Settings → Themes. To follow the system
appearance, choose ${t.name} Light as the light theme and ${t.name} Dark as the
dark theme there.
`;

const generate: Generator = (t) => [
  {
    path: 'nova/cyclotron.novaextension.zip',
    archive: [
      { path: `${bundle}/extension.json`, content: manifest(t) },
      { path: `${bundle}/README.md`, content: readme(t) },
      ...variants(t).map((v) => ({ path: `${bundle}/Themes/${v.title}.css`, content: theme(v) })),
    ],
  },
];
export default generate;
