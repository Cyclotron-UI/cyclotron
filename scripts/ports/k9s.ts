// The k9s skins: every skin section per variant. The focused border, crumbs
// and the table cursor carry the orange accent's roles as in the editors;
// resource states use the diagnostic and version-control meanings.

import { generatedNote } from '../lib/text.ts';
import { variants, type Generator, type Variant } from '../lib/tokens.ts';

const skin = (v: Variant) => `# ${v.title}, for k9s.
${generatedNote('#')}

k9s:
  body:
    fgColor: "${v.fg}"
    bgColor: "${v.bg}"
    logoColor: "${v.accent}"
  prompt:
    fgColor: "${v.fg}"
    bgColor: "${v.surface}"
    suggestColor: "${v.muted}"
  info:
    fgColor: "${v.accent}"
    sectionColor: "${v.fg}"
    k9sRevColor: "${v.func}"
    cpuColor: "${v.teal}"
    memColor: "${v.purple}"
  help:
    fgColor: "${v.fg}"
    bgColor: "${v.bg}"
    keyColor: "${v.accent}"
    numKeyColor: "${v.constant}"
    sectionColor: "${v.func}"
  dialog:
    fgColor: "${v.fg}"
    bgColor: "${v.surface}"
    buttonFgColor: "${v.fg}"
    buttonBgColor: "${v.highlight}"
    buttonFocusFgColor: "${v.bg}"
    buttonFocusBgColor: "${v.accent}"
    labelFgColor: "${v.accent}"
    fieldFgColor: "${v.fg}"
  frame:
    border:
      fgColor: "${v.border}"
      focusColor: "${v.accent}"
    menu:
      fgColor: "${v.dim}"
      keyColor: "${v.accent}"
      numKeyColor: "${v.constant}"
    crumbs:
      fgColor: "${v.bg}"
      bgColor: "${v.muted}"
      activeColor: "${v.accent}"
    status:
      newColor: "${v.func}"
      modifyColor: "${v.changed}"
      addColor: "${v.added}"
      pendingColor: "${v.warning}"
      errorColor: "${v.error}"
      highlightColor: "${v.accent}"
      killColor: "${v.muted}"
      completedColor: "${v.muted}"
    title:
      fgColor: "${v.fg}"
      bgColor: "${v.bg}"
      highlightColor: "${v.accent}"
      counterColor: "${v.constant}"
      filterColor: "${v.func}"
  views:
    charts:
      bgColor: "${v.bg}"
      defaultDialColors:
        - "${v.teal}"
        - "${v.red}"
      defaultChartColors:
        - "${v.teal}"
        - "${v.red}"
    table:
      fgColor: "${v.fg}"
      bgColor: "${v.bg}"
      cursorFgColor: "${v.fg}"
      cursorBgColor: "${v.highlight}"
      markColor: "${v.match}"
      header:
        fgColor: "${v.dim}"
        bgColor: "${v.bg}"
        sorterColor: "${v.accent}"
        selectedSortColumnColor: "${v.accent}"
    xray:
      fgColor: "${v.fg}"
      bgColor: "${v.bg}"
      cursorColor: "${v.highlight}"
      cursorTextColor: "${v.fg}"
      graphicColor: "${v.func}"
      showIcons: false
    yaml:
      keyColor: "${v.func}"
      colonColor: "${v.punct}"
      valueColor: "${v.fg}"
    logs:
      fgColor: "${v.fg}"
      bgColor: "${v.bg}"
      indicator:
        fgColor: "${v.fg}"
        bgColor: "${v.surface}"
        toggleOnColor: "${v.added}"
        toggleOffColor: "${v.muted}"
`;

const generate: Generator = (t) => variants(t).map((v) => ({ path: `k9s/cyclotron-${v.id}.yaml`, content: skin(v) }));
export default generate;
