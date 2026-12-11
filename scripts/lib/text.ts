// Text helpers for port templates: comment blocks, indentation, and the
// "generated" notice every output carries.

/** Prefixes each line with `marker` and a space; blank lines get the bare marker. */
export const comment = (marker: string, text: string) =>
  text
    .split('\n')
    .map((line) => (line ? `${marker} ${line}` : marker))
    .join('\n');

/** Indents each non-blank line by `spaces`, so templates can be written flush-left. */
export const indent = (text: string, spaces: number) => text.replace(/^(?=.)/gm, ' '.repeat(spaces));

/** For metadata fields (author, description) that name where a theme came from. */
export const generatedBy = 'Generated from tokens/cyclotron.json';

/** The notice at the top of every generated file. */
export const generatedText = `${generatedBy} in the Cyclotron repository; edit the
tokens and regenerate rather than editing this file.`;

/** `generatedText` as a comment block. */
export const generatedNote = (marker: string) => comment(marker, generatedText);
