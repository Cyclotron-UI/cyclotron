// The Shiki themes: the VS Code themes, named cyclotron-dark and
// cyclotron-light so Shiki registers them under those ids. Shiki reads the
// TextMate tokenColors; it ignores the workbench colors.

import { variants, type Generator } from '../lib/tokens.ts';
import { theme } from './vscode.ts';

const generate: Generator = (t) =>
  variants(t).map((v) => {
    const json = JSON.parse(theme(v));
    delete json.$schema;
    return {
      path: `shiki/cyclotron-${v.id}.json`,
      content: JSON.stringify({ ...json, name: `cyclotron-${v.id}`, displayName: v.title }, null, 2) + '\n',
    };
  });
export default generate;
