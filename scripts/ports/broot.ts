// The broot skins: tree, git, status bar and preview colors for one variant,
// in broot's rgb() form.

import { generatedNote } from '../lib/text.ts';
import { rgb, slots, variants, type Generator, type Slot, type Variant } from '../lib/tokens.ts';

const theme = (v: Variant) => {
  // broot skins take rgb(r, g, b), so `c` holds every slot in that form.
  const c = Object.fromEntries(slots.map((s) => [s, `rgb(${rgb(v[s]).join(', ')})`])) as Record<Slot, string>;
  return `###############################################################
# A skin for a terminal with a ${v.id} background, based on the
# ${v.title} theme.
${generatedNote('#')}
#
# This skin uses RGB values so won't work for some terminals.
#
# Directories take the function teal, git and errors the red,
# and the orange accent marks matches and active moments. Usage
# ramps green -> yellow -> orange -> red.
#
# Doc at https://dystroy.org/broot/skins/
###############################################################

skin: {
    default: ${c.fg} ${c.bg} / ${c.dim} ${c.bg}
    tree: ${c.border} None / ${c.border} None
    parent: ${c.dim} None / ${c.dim} None Italic
    file: ${c.fg} None / ${c.dim} None Italic
    directory: ${c.func} None Bold / ${c.func} None
    exe: ${c.green} None
    link: ${c.purple} None
    pruning: ${c.muted} None Italic

    # permissions
    perm__: ${c.muted} None
    perm_r: ${c.teal} None
    perm_w: ${c.yellow} None
    perm_x: ${c.green} None
    owner: ${c.teal} None Bold
    group: ${c.teal} None

    count: ${c.teal} ${c.surface}
    dates: ${c.muted} None
    sparse: ${c.yellow} None

    content_extract: ${c.teal} None Italic
    content_match: ${c.accent} None Bold

    # git
    git_branch: ${c.purple} None
    git_insertions: ${c.added} None
    git_deletions: ${c.removed} None
    git_status_current: ${c.muted} None
    git_status_modified: ${c.yellow} None
    git_status_new: ${c.green} None Bold
    git_status_ignored: ${c.muted} None
    git_status_conflicted: ${c.red} None
    git_status_other: ${c.amber} None

    # highlighting
    selected_line: None ${c.highlight} / None ${c.surface}
    char_match: ${c.accent} None
    file_error: ${c.error} None

    flag_label: ${c.muted} None
    flag_value: ${c.orange} None Bold

    input: ${c.fg} ${c.surface} / ${c.dim} ${c.surface} Italic

    # status bar
    status_error: ${c.bg} ${c.error}
    status_job: ${c.bg} ${c.orange}
    status_normal: ${c.dim} ${c.surface} / None None
    status_italic: ${c.orange} ${c.surface} Italic / None None
    status_bold: ${c.orange} ${c.surface} Bold / None None
    status_code: ${c.fg} ${c.surface} / None None
    status_ellipsis: ${c.fg} ${c.surface} Bold / None None

    purpose_normal: None None
    purpose_italic: ${c.teal} None Italic
    purpose_bold: ${c.teal} None Bold
    purpose_ellipsis: None None

    # scrollbar
    scrollbar_track: ${c.border} None
    scrollbar_thumb: ${c.muted} None

    # documentation
    help_paragraph: None None
    help_bold: ${c.orange} None Bold
    help_italic: ${c.purple} None Italic
    help_code: ${c.green} ${c.surface}
    help_headers: ${c.teal} None Bold
    help_table_border: ${c.border} None

    preview_title: ${c.fg} ${c.surface} / ${c.dim} ${c.surface}
    preview: ${c.dim} None / ${c.dim} None
    preview_line_number: ${c.muted} ${c.surface} / ${c.muted} None
    preview_separator: ${c.border} None / ${c.border} None
    preview_match: ${c.bg} ${c.yellow} Bold

    hex_null: ${c.muted} None
    hex_ascii_graphic: ${c.dim} None
    hex_ascii_whitespace: ${c.muted} None
    hex_ascii_other: ${c.amber} None
    hex_non_ascii: ${c.red} None

    staging_area_title: ${c.fg} ${c.surface} / ${c.dim} ${c.surface}

    mode_command_mark: ${c.bg} ${c.orange} Bold

    # file system occupation
    good_to_bad_0: ${c.green}
    good_to_bad_1: ${c.green}
    good_to_bad_2: ${c.green}
    good_to_bad_3: ${c.green}
    good_to_bad_4: ${c.yellow}
    good_to_bad_5: ${c.yellow}
    good_to_bad_6: ${c.orange}
    good_to_bad_7: ${c.orange}
    good_to_bad_8: ${c.red}
    good_to_bad_9: ${c.red}
}
`;
};

const generate: Generator = (t) =>
  variants(t).map((v) => ({ path: `broot/cyclotron-${v.id}.hjson`, content: theme(v) }));
export default generate;
