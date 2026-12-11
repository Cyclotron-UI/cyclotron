// The rofi themes: a launcher on the page background with an orange frame,
// the prompt and matched characters in the accent, and the selected row on
// the selection highlight with its text in orange.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) => `/* ${v.title} for rofi.
${generatedNote(' *')}
 *
 * In ~/.config/rofi/config.rasi:  @theme "cyclotron-${v.id}"
 */

* {
    cyclotron-bg:        ${v.bg};
    cyclotron-surface:   ${v.surface};
    cyclotron-highlight: ${v.highlight};
    cyclotron-border:    ${v.border};
    cyclotron-muted:     ${v.muted};
    cyclotron-fg:        ${v.fg};
    cyclotron-accent:    ${v.accent};
    cyclotron-active:    ${v.teal};
    cyclotron-urgent:    ${v.error};

    background-color: transparent;
    text-color:       @cyclotron-fg;
}

window {
    width:            40%;
    background-color: @cyclotron-bg;
    border:           2px;
    border-color:     @cyclotron-accent;
    border-radius:    8px;
}

mainbox {
    padding: 12px;
    spacing: 8px;
}

inputbar {
    children:         [ prompt, entry, num-filtered-rows, textbox-num-sep, num-rows ];
    spacing:          8px;
    padding:          8px 12px;
    background-color: @cyclotron-surface;
    border-radius:    6px;
}

prompt {
    text-color: @cyclotron-accent;
}

entry {
    placeholder:       "Search";
    placeholder-color: @cyclotron-muted;
    cursor:            text;
}

num-filtered-rows, textbox-num-sep, num-rows {
    text-color: @cyclotron-muted;
}

message {
    padding:          8px 12px;
    background-color: @cyclotron-surface;
    border-radius:    6px;
}

listview {
    lines:        8;
    columns:      1;
    spacing:      2px;
    fixed-height: true;
    scrollbar:    true;
}

scrollbar {
    handle-width:     4px;
    handle-color:     @cyclotron-highlight;
    background-color: transparent;
}

element {
    padding:       6px 12px;
    spacing:       8px;
    border-radius: 6px;
}

element normal.normal, element alternate.normal {
    text-color: @cyclotron-fg;
}
element normal.active, element alternate.active {
    text-color: @cyclotron-active;
}
element normal.urgent, element alternate.urgent {
    text-color: @cyclotron-urgent;
}
element selected.normal {
    background-color: @cyclotron-highlight;
    text-color:       @cyclotron-accent;
}
element selected.active {
    background-color: @cyclotron-highlight;
    text-color:       @cyclotron-active;
}
element selected.urgent {
    background-color: @cyclotron-urgent;
    text-color:       @cyclotron-bg;
}

element-icon {
    size:       1.2em;
    text-color: inherit;
}

element-text {
    text-color:     inherit;
    vertical-align: 0.5;
    highlight:      bold ${v.accent};
}

mode-switcher {
    spacing: 4px;
}

button {
    padding:          6px;
    border-radius:    6px;
    background-color: @cyclotron-surface;
    text-color:       @cyclotron-muted;
}
button selected {
    background-color: @cyclotron-highlight;
    text-color:       @cyclotron-accent;
}
`;

const generate: Generator = (t) => variants(t).map((v) => ({ path: `rofi/cyclotron-${v.id}.rasi`, content: theme(v) }));
export default generate;
