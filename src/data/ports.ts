// The Cyclotron ports as the site shows them. One entry per tool: the files
// its generator (scripts/ports/<id>.ts) publishes under public/downloads/, and
// how to install them.
//
// In `install`, {{base}} stands for the absolute URL of /downloads; the page
// fills it in from the site's origin.

export interface PortFile {
  /** Button label, e.g. "Dark". */
  label: string;
  /** Path relative to public/downloads/. */
  out: string;
}

export interface Snippet {
  /** Caption above the block, e.g. "~/.config/ghostty/config". */
  caption: string;
  code: string;
}

export type CategoryId = 'terminals' | 'editors' | 'cli' | 'browsers' | 'apps' | 'desktop' | 'web';

/** Display order, labels, and the palette role that marks each category. */
export const categories: { id: CategoryId; label: string; color: string }[] = [
  { id: 'terminals', label: 'Terminals', color: 'orange' },
  { id: 'editors', label: 'Editors', color: 'teal' },
  { id: 'cli', label: 'CLI tools', color: 'green' },
  { id: 'browsers', label: 'Browsers', color: 'blue' },
  { id: 'apps', label: 'Apps', color: 'amber' },
  { id: 'desktop', label: 'Linux desktop', color: 'pink' },
  { id: 'web', label: 'Web & design', color: 'purple' },
];

export interface Port {
  id: string;
  category: CategoryId;
  name: string;
  /** Card art, a file in src/assets/art/ports/. */
  icon?: string;
  homepage: string;
  summary: string;
  files: PortFile[];
  /** Shell commands that fetch the files into place. */
  install: string;
  /** Config to point the tool at the theme. */
  configure?: Snippet;
  /** Short paragraphs; `backticks` mark code, and {{base}} works as in `install`. */
  notes?: string[];
}

export const ports: Port[] = [
  {
    id: 'ghostty',
    category: 'terminals',
    name: 'Ghostty',
    icon: 'Ghostty.png',
    homepage: 'https://ghostty.org',
    summary: 'Terminal colors for both variants; Ghostty switches with the system appearance.',
    files: [
      { label: 'Dark', out: 'ghostty/cyclotron_dark' },
      { label: 'Light', out: 'ghostty/cyclotron_light' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/ghostty/themes/cyclotron_$v {{base}}/ghostty/cyclotron_$v
done`,
    configure: {
      caption: '~/.config/ghostty/config',
      code: 'theme = dark:cyclotron_dark,light:cyclotron_light',
    },
  },
  {
    id: 'terminal',
    category: 'terminals',
    name: 'Terminal.app',
    icon: 'Terminal.png',
    homepage: 'https://support.apple.com/guide/terminal/welcome/mac',
    summary: 'Profiles for macOS Terminal with the same sixteen ANSI colors as the Ghostty theme.',
    files: [
      { label: 'Dark', out: 'terminal/cyclotron-dark.terminal' },
      { label: 'Light', out: 'terminal/cyclotron-light.terminal' },
    ],
    install: `for v in dark light; do
  curl -fsSL -o /tmp/cyclotron-$v.terminal {{base}}/terminal/cyclotron-$v.terminal
  open /tmp/cyclotron-$v.terminal
done`,
    notes: [
      'Opening a `.terminal` file imports it as a profile. Make it the default under Terminal → Settings → Profiles.',
      'The profiles ask for Berkeley Mono 15 and fall back to the system monospace font.',
    ],
  },
  {
    id: 'iterm',
    category: 'terminals',
    name: 'iTerm2',
    icon: 'iTerm2.png',
    homepage: 'https://iterm2.com',
    summary: 'Color presets with the sixteen ANSI colors, plus cursor, selection, link and badge colors.',
    files: [
      { label: 'Dark', out: 'iterm/cyclotron-dark.itermcolors' },
      { label: 'Light', out: 'iterm/cyclotron-light.itermcolors' },
    ],
    install: `for v in dark light; do
  curl -fsSL -o "/tmp/Cyclotron $v.itermcolors" {{base}}/iterm/cyclotron-$v.itermcolors
  open "/tmp/Cyclotron $v.itermcolors"
done`,
    notes: [
      'Opening an `.itermcolors` file imports it as a color preset. Pick it under Settings → Profiles → Colors → Color Presets.',
      'To follow the system appearance, turn on "Use separate colors for light and dark mode" in the same pane, then choose Cyclotron Dark and Cyclotron Light for each mode.',
    ],
  },
  {
    id: 'rex',
    category: 'terminals',
    name: 'Rex',
    icon: 'Rex.png',
    homepage: 'https://www.superlogical.com/rex',
    summary:
      'The Ghostty themes, unchanged: Rex imports them as custom themes and switches with the system appearance.',
    files: [
      { label: 'Dark', out: 'ghostty/cyclotron_dark' },
      { label: 'Light', out: 'ghostty/cyclotron_light' },
    ],
    install: `for v in dark light; do
  curl -fsSL -o /tmp/cyclotron_$v {{base}}/ghostty/cyclotron_$v
  rex do client.theme.import path=/tmp/cyclotron_$v
done
rex do client.setting.themes.dark.palette value="Cyclotron Dark"
rex do client.setting.themes.light.palette value="Cyclotron Light"`,
    notes: [
      'The commands ask the running Rex app to import each file, so they need the app open on the same machine.',
      'Or import by hand: Settings → Theme → Import, then choose Cyclotron Dark and Cyclotron Light as the dark and light themes.',
    ],
  },
  {
    id: 'alacritty',
    category: 'terminals',
    name: 'Alacritty',
    icon: 'Alacritty.png',
    homepage: 'https://alacritty.org',
    summary: 'Terminal colors for both variants, with search matches and hints in the Neovim search roles.',
    files: [
      { label: 'Dark', out: 'alacritty/cyclotron-dark.toml' },
      { label: 'Light', out: 'alacritty/cyclotron-light.toml' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/alacritty/themes/cyclotron-$v.toml {{base}}/alacritty/cyclotron-$v.toml
done`,
    configure: {
      caption: '~/.config/alacritty/alacritty.toml',
      code: `[general]
import = ["~/.config/alacritty/themes/cyclotron-dark.toml"]`,
    },
    notes: [
      "Needs Alacritty 0.14 or later; on 0.13, put `import` at the top level instead of under `[general]`. Alacritty can't follow the system appearance, so pick one variant.",
    ],
  },
  {
    id: 'kitty',
    category: 'terminals',
    name: 'kitty',
    icon: 'Kitty.png',
    homepage: 'https://sw.kovidgoyal.net/kitty/',
    summary:
      'Terminal colors for both variants, plus tab bar, window border and mark colors. kitty switches with the system appearance.',
    files: [
      { label: 'Dark', out: 'kitty/cyclotron-dark.conf' },
      { label: 'Light', out: 'kitty/cyclotron-light.conf' },
    ],
    install: `curl -fsSL --create-dirs -o ~/.config/kitty/dark-theme.auto.conf {{base}}/kitty/cyclotron-dark.conf
curl -fsSL --create-dirs -o ~/.config/kitty/light-theme.auto.conf {{base}}/kitty/cyclotron-light.conf`,
    notes: [
      'kitty 0.38 or later loads `dark-theme.auto.conf` and `light-theme.auto.conf` by itself and switches as the system appearance changes. No change to `kitty.conf` is needed.',
      'On older versions, save one file as `~/.config/kitty/cyclotron.conf` and add `include cyclotron.conf` to `kitty.conf`.',
    ],
  },
  {
    id: 'wezterm',
    category: 'terminals',
    name: 'WezTerm',
    icon: 'WezTerm.png',
    homepage: 'https://wezterm.org',
    summary:
      'Color schemes for both variants, with tab bar colors to match. The config can follow the system appearance.',
    files: [
      { label: 'Dark', out: 'wezterm/cyclotron-dark.toml' },
      { label: 'Light', out: 'wezterm/cyclotron-light.toml' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/wezterm/colors/cyclotron-$v.toml {{base}}/wezterm/cyclotron-$v.toml
done`,
    configure: {
      caption: '~/.config/wezterm/wezterm.lua',
      code: `local wezterm = require 'wezterm'
local config = wezterm.config_builder()

local function scheme_for(appearance)
  return appearance:find 'Dark' and 'Cyclotron Dark' or 'Cyclotron Light'
end
config.color_scheme = scheme_for(wezterm.gui and wezterm.gui.get_appearance() or 'Dark')

return config`,
    },
    notes: [
      'WezTerm reads color schemes from the `colors` folder next to `wezterm.lua` and reloads the config when the system appearance changes, so `scheme_for` picks the matching variant.',
    ],
  },
  {
    id: 'warp',
    category: 'terminals',
    name: 'Warp',
    icon: 'Warp.png',
    homepage: 'https://www.warp.dev',
    summary: 'Custom themes with the sixteen ANSI colors and the orange accent for Warp’s own highlights.',
    files: [
      { label: 'Dark', out: 'warp/cyclotron_dark.yaml' },
      { label: 'Light', out: 'warp/cyclotron_light.yaml' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.warp/themes/cyclotron_$v.yaml {{base}}/warp/cyclotron_$v.yaml
done`,
    notes: [
      'Pick the themes under Settings → Appearance → Themes. To follow the system appearance, turn on "Sync with OS" there and choose Cyclotron Light and Cyclotron Dark for each mode.',
      'The commands use the macOS themes folder. On Linux, use `${XDG_DATA_HOME:-~/.local/share}/warp-terminal/themes` instead.',
    ],
  },
  {
    id: 'windows-terminal',
    category: 'terminals',
    name: 'Windows Terminal',
    icon: 'Windows Terminal.png',
    homepage: 'https://github.com/microsoft/terminal',
    summary: 'Both color schemes in one JSON snippet with the sixteen ANSI colors, cursor and selection.',
    files: [{ label: 'cyclotron.json', out: 'windows-terminal/cyclotron.json' }],
    install: `curl.exe -fsSLO {{base}}/windows-terminal/cyclotron.json`,
    configure: {
      caption: 'settings.json (in a profile, or profiles.defaults)',
      code: `"colorScheme": {
  "dark": "Cyclotron Dark",
  "light": "Cyclotron Light"
}`,
    },
    notes: [
      'Open `settings.json` (Settings → Open JSON file) and add the two objects from the file’s `"schemes"` array to the `"schemes"` array there.',
      'The dark/light form of `colorScheme` follows the Windows theme. Older versions that reject it take a single name instead: `"colorScheme": "Cyclotron Dark"`.',
    ],
  },
  {
    id: 'gnome-terminal',
    category: 'terminals',
    name: 'GNOME Terminal',
    icon: 'GNOME.png',
    homepage: 'https://help.gnome.org/users/gnome-terminal/stable/',
    summary: 'Profiles for both variants with the sixteen ANSI colors, the orange cursor and the selection highlight.',
    files: [
      { label: 'Dark', out: 'gnome-terminal/cyclotron-dark.dconf' },
      { label: 'Light', out: 'gnome-terminal/cyclotron-light.dconf' },
    ],
    install: `p=/org/gnome/terminal/legacy/profiles:
for v in dark light; do
  curl -fsSL {{base}}/gnome-terminal/cyclotron-$v.dconf | dconf load $p/
done
list=$(dconf read $p/list)
case "$list" in ''|'[]') list="['b1dcc9dd-5262-4d8d-a863-c897e6d979b9']" ;; esac
for id in c1c10770-d4a0-4c0a-8c1c-10770000d4a0 c1c10770-11e1-4c0a-8c1c-1077000011e1; do
  case "$list" in *"$id"*) ;; *) list="\${list%]}, '$id']" ;; esac
done
dconf write $p/list "$list"`,
    notes: [
      'The commands load both profiles and add them to the profile list, keeping the profiles you have. Pick Cyclotron Dark or Cyclotron Light under Preferences, or set one as the default there.',
      "Running them again updates the same profiles. GNOME Terminal profiles can't follow the system style, so switch by hand.",
    ],
  },
  {
    id: 'konsole',
    category: 'terminals',
    name: 'Konsole',
    icon: 'Konsole.png',
    homepage: 'https://konsole.kde.org',
    summary: 'Color schemes with the sixteen ANSI colors as normal and intense, plus faint variants for dimmed text.',
    files: [
      { label: 'Dark', out: 'konsole/cyclotron-dark.colorscheme' },
      { label: 'Light', out: 'konsole/cyclotron-light.colorscheme' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.local/share/konsole/cyclotron-$v.colorscheme {{base}}/konsole/cyclotron-$v.colorscheme
done`,
    notes: [
      'Pick Cyclotron Dark or Cyclotron Light under Settings → Edit Current Profile → Appearance. A color scheme has no cursor color; to get the orange cursor, set a custom cursor color in the same pane.',
    ],
  },
  {
    id: 'neovim',
    category: 'editors',
    name: 'Neovim',
    icon: 'Neovim.png',
    homepage: 'https://neovim.io',
    summary:
      "A mini.base16 colorscheme with tuned diff, diagnostic and status line groups. 'background' picks the variant.",
    files: [{ label: 'cyclotron.lua', out: 'nvim/cyclotron.lua' }],
    install: `curl -fsSL --create-dirs -o ~/.config/nvim/colors/cyclotron.lua {{base}}/nvim/cyclotron.lua`,
    configure: {
      caption: 'init.lua',
      code: `vim.o.background = 'dark' -- or 'light'
vim.cmd.colorscheme('cyclotron')`,
    },
    notes: ['Needs `mini.nvim` (or the standalone `mini.base16`) installed.'],
  },
  {
    id: 'vim',
    category: 'editors',
    name: 'Vim',
    icon: 'Vim.png',
    homepage: 'https://www.vim.org',
    summary: "A standalone colorscheme with the Neovim roles, no plugins needed. 'background' picks the variant.",
    files: [{ label: 'cyclotron.vim', out: 'vim/cyclotron.vim' }],
    install: `curl -fsSL --create-dirs -o ~/.vim/colors/cyclotron.vim {{base}}/vim/cyclotron.vim`,
    configure: {
      caption: '~/.vimrc',
      code: `set background=dark " or light
colorscheme cyclotron`,
    },
    notes: ['Needs a truecolor terminal; the scheme turns on `termguicolors` itself.'],
  },
  {
    id: 'vscode',
    category: 'editors',
    name: 'VS Code',
    icon: 'VS Code.png',
    homepage: 'https://code.visualstudio.com',
    summary:
      'An extension with both variants: the full workbench, TextMate and semantic tokens, diff tints and the terminal colors.',
    files: [
      { label: 'Extension (.vsix)', out: 'vscode/cyclotron.vsix' },
      { label: 'Dark JSON', out: 'vscode/cyclotron-dark-color-theme.json' },
      { label: 'Light JSON', out: 'vscode/cyclotron-light-color-theme.json' },
    ],
    install: `curl -fsSL -o /tmp/cyclotron.vsix {{base}}/vscode/cyclotron.vsix && code --install-extension /tmp/cyclotron.vsix`,
    configure: {
      caption: 'settings.json',
      code: `"workbench.preferredDarkColorTheme": "Cyclotron Dark",
"workbench.preferredLightColorTheme": "Cyclotron Light",
"window.autoDetectColorScheme": true`,
    },
    notes: [
      'With `window.autoDetectColorScheme` on, VS Code switches between the Preferred Dark and Preferred Light Color Themes as the system appearance changes.',
      'Or pick one under Preferences → Theme → Color Theme. The `.vsix` also installs in VSCodium, Cursor and other VS Code forks (Extensions → … → Install from VSIX).',
    ],
  },
  {
    id: 'cursor',
    category: 'editors',
    name: 'Cursor',
    icon: 'Cursor.png',
    homepage: 'https://cursor.com',
    summary: 'The VS Code extension, unchanged: Cursor installs the same .vsix with both variants.',
    files: [{ label: 'Extension (.vsix)', out: 'vscode/cyclotron.vsix' }],
    install: `curl -fsSL -o /tmp/cyclotron.vsix {{base}}/vscode/cyclotron.vsix && cursor --install-extension /tmp/cyclotron.vsix`,
    configure: {
      caption: 'settings.json',
      code: `"workbench.preferredDarkColorTheme": "Cyclotron Dark",
"workbench.preferredLightColorTheme": "Cyclotron Light",
"window.autoDetectColorScheme": true`,
    },
    notes: [
      'If the `cursor` command is not on your `PATH`, use Extensions → … → Install from VSIX and pick the downloaded file.',
    ],
  },
  {
    id: 'windsurf',
    category: 'editors',
    name: 'Windsurf',
    icon: 'Windsurf.png',
    homepage: 'https://windsurf.com',
    summary: 'The VS Code extension, unchanged: Windsurf installs the same .vsix with both variants.',
    files: [{ label: 'Extension (.vsix)', out: 'vscode/cyclotron.vsix' }],
    install: `curl -fsSL -o /tmp/cyclotron.vsix {{base}}/vscode/cyclotron.vsix && windsurf --install-extension /tmp/cyclotron.vsix`,
    configure: {
      caption: 'settings.json',
      code: `"workbench.preferredDarkColorTheme": "Cyclotron Dark",
"workbench.preferredLightColorTheme": "Cyclotron Light",
"window.autoDetectColorScheme": true`,
    },
    notes: [
      'If the `windsurf` command is not on your `PATH`, use Extensions → … → Install from VSIX and pick the downloaded file.',
    ],
  },
  {
    id: 'vscodium',
    category: 'editors',
    name: 'VSCodium',
    icon: 'VSCodium.png',
    homepage: 'https://vscodium.com',
    summary: 'The VS Code extension, unchanged: VSCodium installs the same .vsix with both variants.',
    files: [{ label: 'Extension (.vsix)', out: 'vscode/cyclotron.vsix' }],
    install: `curl -fsSL -o /tmp/cyclotron.vsix {{base}}/vscode/cyclotron.vsix && codium --install-extension /tmp/cyclotron.vsix`,
    configure: {
      caption: 'settings.json',
      code: `"workbench.preferredDarkColorTheme": "Cyclotron Dark",
"workbench.preferredLightColorTheme": "Cyclotron Light",
"window.autoDetectColorScheme": true`,
    },
    notes: [
      'If the `codium` command is not on your `PATH`, use Extensions → … → Install from VSIX and pick the downloaded file.',
    ],
  },
  {
    id: 'emacs',
    category: 'editors',
    name: 'Emacs',
    icon: 'Emacs.png',
    homepage: 'https://www.gnu.org/software/emacs/',
    summary:
      'Two custom themes with the Neovim roles: font-lock, tree-sitter, diffs, diagnostics, Magit, Org and completion UIs.',
    files: [
      { label: 'Dark', out: 'emacs/cyclotron-dark-theme.el' },
      { label: 'Light', out: 'emacs/cyclotron-light-theme.el' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.emacs.d/themes/cyclotron-$v-theme.el {{base}}/emacs/cyclotron-$v-theme.el
done`,
    configure: {
      caption: 'init.el',
      code: `(add-to-list 'custom-theme-load-path
             (expand-file-name "themes" user-emacs-directory))
(load-theme 'cyclotron-dark t) ; or cyclotron-light

;; emacs-plus on macOS: follow the system appearance
(add-hook 'ns-system-appearance-change-functions
          (lambda (appearance)
            (mapc #'disable-theme custom-enabled-themes)
            (load-theme (if (eq appearance 'light)
                            'cyclotron-light
                          'cyclotron-dark)
                        t)))`,
    },
    notes: [
      'Needs Emacs 29 or later.',
      'If your config lives in `~/.config/emacs`, put the themes in `~/.config/emacs/themes` instead.',
    ],
  },
  {
    id: 'zed',
    category: 'editors',
    name: 'Zed',
    icon: 'Zed.png',
    homepage: 'https://zed.dev',
    summary:
      'One theme family with both variants: editor, panels, terminal, diagnostics and version control, with the Neovim syntax roles.',
    files: [{ label: 'cyclotron.json', out: 'zed/cyclotron.json' }],
    install: `curl -fsSL --create-dirs -o ~/.config/zed/themes/cyclotron.json {{base}}/zed/cyclotron.json`,
    configure: {
      caption: '~/.config/zed/settings.json',
      code: `"theme": {
  "mode": "system",
  "light": "Cyclotron Light",
  "dark": "Cyclotron Dark"
}`,
    },
    notes: [
      'Zed picks up new files in `~/.config/zed/themes` without a restart. `"mode": "system"` follows the macOS appearance.',
    ],
  },
  {
    id: 'sublime',
    category: 'editors',
    name: 'Sublime Text',
    icon: 'Sublime Text.png',
    homepage: 'https://www.sublimetext.com',
    summary:
      'Color schemes with the Neovim roles and the bat scopes, plus diagnostic region colors for LSP and linters. Sublime switches with the system appearance.',
    files: [
      { label: 'Dark', out: 'sublime/cyclotron-dark.sublime-color-scheme' },
      { label: 'Light', out: 'sublime/cyclotron-light.sublime-color-scheme' },
    ],
    install: `dir="$HOME/Library/Application Support/Sublime Text/Packages/User"
mkdir -p "$dir"
curl -fsSL -o "$dir/Cyclotron Dark.sublime-color-scheme" {{base}}/sublime/cyclotron-dark.sublime-color-scheme
curl -fsSL -o "$dir/Cyclotron Light.sublime-color-scheme" {{base}}/sublime/cyclotron-light.sublime-color-scheme`,
    configure: {
      caption: 'Preferences.sublime-settings',
      code: `"color_scheme": "auto",
"dark_color_scheme": "Cyclotron Dark.sublime-color-scheme",
"light_color_scheme": "Cyclotron Light.sublime-color-scheme",`,
    },
    notes: [
      'The commands use the macOS Packages path. On Linux, use `~/.config/sublime-text/Packages/User` instead.',
      'Needs Sublime Text 4 for the auto light and dark switching.',
    ],
  },
  {
    id: 'helix',
    category: 'editors',
    name: 'Helix',
    icon: 'Helix.png',
    homepage: 'https://helix-editor.com',
    summary:
      'Themes with the Neovim syntax roles, curly diagnostic underlines, and the mode chip in the status line. The orange accent marks the primary cursor.',
    files: [
      { label: 'Dark', out: 'helix/cyclotron_dark.toml' },
      { label: 'Light', out: 'helix/cyclotron_light.toml' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/helix/themes/cyclotron_$v.toml {{base}}/helix/cyclotron_$v.toml
done`,
    configure: {
      caption: '~/.config/helix/config.toml',
      code: 'theme = "cyclotron_dark" # or cyclotron_light',
    },
    notes: ['Try one without restarting with `:theme cyclotron_light`.'],
  },
  {
    id: 'xcode',
    category: 'editors',
    name: 'Xcode',
    icon: 'Xcode.png',
    homepage: 'https://developer.apple.com/xcode/',
    summary:
      'Font and color themes with the Neovim syntax roles, plus console and documentation markup colors. Code is set in SF Mono 13.',
    files: [
      { label: 'Dark', out: 'xcode/cyclotron-dark.xccolortheme' },
      { label: 'Light', out: 'xcode/cyclotron-light.xccolortheme' },
    ],
    install: `dir=~/Library/Developer/Xcode/UserData/FontAndColorThemes
mkdir -p "$dir"
curl -fsSL -o "$dir/Cyclotron Dark.xccolortheme" {{base}}/xcode/cyclotron-dark.xccolortheme
curl -fsSL -o "$dir/Cyclotron Light.xccolortheme" {{base}}/xcode/cyclotron-light.xccolortheme`,
    notes: [
      'Restart Xcode, then pick Cyclotron Dark or Cyclotron Light under Settings → Themes. Xcode names each theme after its file, so keep those names.',
      "Xcode themes can't follow the system appearance, so switch by hand.",
    ],
  },
  {
    id: 'jetbrains',
    category: 'editors',
    name: 'JetBrains IDEs',
    icon: 'JetBrains.png',
    homepage: 'https://www.jetbrains.com/ides/',
    summary:
      'A theme plugin for IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider and the rest: UI themes paired with editor schemes in the Neovim roles, plus diagnostics, diffs and the console colors.',
    files: [
      { label: 'Plugin (.jar)', out: 'jetbrains/cyclotron.jar' },
      { label: 'Dark scheme', out: 'jetbrains/cyclotron-dark.icls' },
      { label: 'Light scheme', out: 'jetbrains/cyclotron-light.icls' },
    ],
    install: `curl -fsSL -o ~/Downloads/cyclotron.jar {{base}}/jetbrains/cyclotron.jar`,
    notes: [
      'In the IDE, open Settings → Plugins, click ⚙ → Install Plugin from Disk, and pick `cyclotron.jar`. Then choose Cyclotron Dark or Cyclotron Light under Appearance & Behavior → Appearance → Theme; each brings its matching editor color scheme.',
      'To follow the system appearance, turn on "Sync with OS" next to the theme menu, then use its ⚙ to set Cyclotron Light and Cyclotron Dark as the preferred themes.',
      'To recolor only the editor, import a scheme instead: Settings → Editor → Color Scheme → ⚙ → Import Scheme, and pick the `.icls` file. Needs a 2022.3 or later IDE.',
    ],
  },
  {
    id: 'nova',
    category: 'editors',
    name: 'Nova',
    icon: 'Nova.png',
    homepage: 'https://nova.app',
    summary:
      'An extension with both variants: window chrome, the editor with the Neovim syntax roles, and the sixteen terminal colors.',
    files: [{ label: 'Extension (.zip)', out: 'nova/cyclotron.novaextension.zip' }],
    install: `curl -fsSL -o /tmp/cyclotron-nova.zip {{base}}/nova/cyclotron.novaextension.zip
unzip -oq /tmp/cyclotron-nova.zip -d /tmp
open /tmp/Cyclotron.novaextension`,
    notes: [
      'Opening the `.novaextension` bundle asks Nova to install it. Then pick Cyclotron Dark or Cyclotron Light under Settings → Themes.',
      'To follow the system appearance, choose Cyclotron Light as the light theme and Cyclotron Dark as the dark theme in the same pane.',
    ],
  },
  {
    id: 'bbedit',
    category: 'editors',
    name: 'BBEdit',
    icon: 'BBEdit.png',
    homepage: 'https://www.barebones.com/products/bbedit/',
    summary:
      'Color schemes with the Neovim roles for every language module, plus current line, invisibles and Compare tints. BBEdit switches with the system appearance.',
    files: [
      { label: 'Dark', out: 'bbedit/cyclotron-dark.bbColorScheme' },
      { label: 'Light', out: 'bbedit/cyclotron-light.bbColorScheme' },
    ],
    install: `dir="$HOME/Library/Application Support/BBEdit/Color Schemes"
mkdir -p "$dir"
curl -fsSL -o "$dir/Cyclotron Dark.bbColorScheme" {{base}}/bbedit/cyclotron-dark.bbColorScheme
curl -fsSL -o "$dir/Cyclotron Light.bbColorScheme" {{base}}/bbedit/cyclotron-light.bbColorScheme`,
    notes: [
      'BBEdit keeps one color scheme for light mode and one for dark mode. With the system in light mode, choose Cyclotron Light under Settings → Text Colors; switch to dark mode and choose Cyclotron Dark. BBEdit then swaps them as the appearance changes.',
      'BBEdit names each scheme after its file, so keep the "Cyclotron Dark" and "Cyclotron Light" names. Needs BBEdit 13 or later.',
    ],
  },
  {
    id: 'tmux',
    category: 'terminals',
    name: 'tmux',
    icon: 'tmux.png',
    homepage: 'https://github.com/tmux/tmux',
    summary: 'Status bar, pane borders, messages and copy mode in the Cyclotron palette.',
    files: [
      { label: 'Dark', out: 'tmux/cyclotron_dark.tmux' },
      { label: 'Light', out: 'tmux/cyclotron_light.tmux' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/tmux/themes/cyclotron_$v.tmux {{base}}/tmux/cyclotron_$v.tmux
done`,
    configure: {
      caption: '~/.config/tmux/tmux.conf (at the end)',
      code: 'source-file ~/.config/tmux/themes/cyclotron_dark.tmux',
    },
    notes: [
      'The theme also sets `@accent`, `@dim` and similar user options for status line formats that read them. Without such a format they do nothing.',
    ],
  },
  {
    id: 'zellij',
    category: 'terminals',
    name: 'Zellij',
    icon: 'Zellij.png',
    homepage: 'https://zellij.dev',
    summary: 'Both variants in one file; the focused frame and mode chips carry the orange accent.',
    files: [{ label: 'cyclotron.kdl', out: 'zellij/cyclotron.kdl' }],
    install: `curl -fsSL --create-dirs -o ~/.config/zellij/themes/cyclotron.kdl {{base}}/zellij/cyclotron.kdl`,
    configure: {
      caption: '~/.config/zellij/config.kdl',
      code: `theme_dark "cyclotron-dark"
theme_light "cyclotron-light"`,
    },
    notes: ['Zellij versions without `theme_dark` and `theme_light` take a single `theme "cyclotron-dark"`.'],
  },
  {
    id: 'bat',
    category: 'cli',
    name: 'bat',
    icon: 'Bat.png',
    homepage: 'https://github.com/sharkdp/bat',
    summary: 'TextMate themes for syntax highlighting in bat. The delta port uses them too.',
    files: [
      { label: 'Dark', out: 'bat/cyclotron-dark.tmTheme' },
      { label: 'Light', out: 'bat/cyclotron-light.tmTheme' },
    ],
    install: `dir="$(bat --config-dir)/themes"
for v in dark light; do
  curl -fsSL --create-dirs -o "$dir/cyclotron-$v.tmTheme" {{base}}/bat/cyclotron-$v.tmTheme
done
bat cache --build`,
    configure: {
      caption: '$(bat --config-dir)/config',
      code: `--theme-dark="cyclotron-dark"
--theme-light="cyclotron-light"
--theme="auto:system"`,
    },
  },
  {
    id: 'yazi',
    category: 'cli',
    name: 'Yazi',
    icon: 'Yazi.png',
    homepage: 'https://yazi-rs.github.io',
    summary: 'Flavors for the file manager. Each bundles a tmTheme so previews match too.',
    files: [
      { label: 'Dark', out: 'yazi/cyclotron-dark.yazi.zip' },
      { label: 'Light', out: 'yazi/cyclotron-light.yazi.zip' },
    ],
    install: `mkdir -p ~/.config/yazi/flavors
for v in dark light; do
  curl -fsSL -o /tmp/cyclotron-$v.yazi.zip {{base}}/yazi/cyclotron-$v.yazi.zip
  unzip -oq /tmp/cyclotron-$v.yazi.zip -d ~/.config/yazi/flavors
done`,
    configure: {
      caption: '~/.config/yazi/theme.toml',
      code: `[flavor]
dark  = "cyclotron-dark"
light = "cyclotron-light"`,
    },
  },
  {
    id: 'broot',
    category: 'cli',
    name: 'broot',
    icon: 'Broot.png',
    homepage: 'https://dystroy.org/broot/',
    summary: 'Skins that follow the terminal background: directories in teal, matches in orange.',
    files: [
      { label: 'Dark', out: 'broot/cyclotron-dark.hjson' },
      { label: 'Light', out: 'broot/cyclotron-light.hjson' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/broot/skins/cyclotron-$v.hjson {{base}}/broot/cyclotron-$v.hjson
done`,
    configure: {
      caption: '~/.config/broot/conf.hjson (in imports)',
      code: `imports: [
  { luma: [dark, unknown], file: skins/cyclotron-dark.hjson }
  { luma: light, file: skins/cyclotron-light.hjson }
]`,
    },
    notes: ['If broot reads its config from somewhere else on your system, put `skins/` next to that `conf.hjson`.'],
  },
  {
    id: 'fzf',
    category: 'cli',
    name: 'fzf',
    icon: 'fzf.png',
    homepage: 'https://junegunn.github.io/fzf/',
    summary: 'Color options for the fuzzy finder: matches in orange, the current line on the selection highlight.',
    files: [
      { label: 'Dark', out: 'fzf/cyclotron-dark.fzfrc' },
      { label: 'Light', out: 'fzf/cyclotron-light.fzfrc' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/fzf/cyclotron-$v.fzfrc {{base}}/fzf/cyclotron-$v.fzfrc
done`,
    configure: {
      caption: '~/.zshrc or ~/.bashrc',
      code: 'export FZF_DEFAULT_OPTS_FILE=~/.config/fzf/cyclotron-dark.fzfrc',
    },
    notes: [
      'Needs fzf 0.47 or later for `FZF_DEFAULT_OPTS_FILE`. If you already use a file, append the theme to it; options in `FZF_DEFAULT_OPTS` still apply on top.',
    ],
  },
  {
    id: 'taskwarrior',
    category: 'cli',
    name: 'Taskwarrior',
    icon: 'Taskwarrior.png',
    homepage: 'https://taskwarrior.org',
    summary: 'Report and urgency colors, mapped to the nearest xterm-256 index.',
    files: [
      { label: 'Dark', out: 'task/cyclotron-dark.theme' },
      { label: 'Light', out: 'task/cyclotron-light.theme' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/task/cyclotron-$v.theme {{base}}/task/cyclotron-$v.theme
done`,
    configure: {
      caption: '~/.taskrc',
      code: 'include ~/.config/task/cyclotron-dark.theme',
    },
  },
  {
    id: 'delta',
    category: 'cli',
    name: 'delta',
    icon: 'Delta.png',
    homepage: 'https://dandavison.github.io/delta/',
    summary:
      'Git diff features with the editor diff tints, the bat themes for syntax, and decorations in the orange accent.',
    files: [{ label: 'cyclotron.gitconfig', out: 'delta/cyclotron.gitconfig' }],
    install: `curl -fsSL --create-dirs -o ~/.config/delta/cyclotron.gitconfig {{base}}/delta/cyclotron.gitconfig`,
    configure: {
      caption: '~/.gitconfig',
      code: `[include]
    path = ~/.config/delta/cyclotron.gitconfig
[delta]
    features = cyclotron-dark # or cyclotron-light`,
    },
    notes: [
      'Needs the bat themes installed and `bat cache --build` run first: the features name `cyclotron-dark` and `cyclotron-light` as their syntax theme.',
      'A feature pins one variant. Switch by changing `features`, or per run with `delta --features cyclotron-light`.',
    ],
  },
  {
    id: 'git',
    category: 'cli',
    name: 'git',
    icon: 'Git.png',
    homepage: 'https://git-scm.com/docs/git-config#Documentation/git-config.txt-colordiff',
    summary:
      "git's own colors for diff, status, branch, log decorations, grep and interactive add, in the version-control roles with HEAD in orange.",
    files: [
      { label: 'Dark', out: 'git/cyclotron-dark.gitconfig' },
      { label: 'Light', out: 'git/cyclotron-light.gitconfig' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/git/cyclotron-$v.gitconfig {{base}}/git/cyclotron-$v.gitconfig
done`,
    configure: {
      caption: '~/.gitconfig',
      code: `[include]
    path = ~/.config/git/cyclotron-dark.gitconfig # or cyclotron-light`,
    },
    notes: [
      'Needs git 2.26 or later for hex colors. Each file pins one variant; switch by changing the `include`.',
      'Covers `git status`, `git branch`, `git log --decorate` and plain `git diff`. If you page diffs through delta, its port styles those instead; the two work side by side.',
    ],
  },
  {
    id: 'lazygit',
    category: 'cli',
    name: 'lazygit',
    icon: 'Lazygit.png',
    homepage: 'https://github.com/jesseduffield/lazygit',
    summary:
      'Both variants in one file, merged over your config: the focused panel border in orange, the selected line on the selection highlight.',
    files: [{ label: 'cyclotron.yml', out: 'lazygit/cyclotron.yml' }],
    install: `curl -fsSL -o "$(lazygit --print-config-dir)/cyclotron.yml" {{base}}/lazygit/cyclotron.yml`,
    configure: {
      caption: '~/.zshrc or ~/.bashrc',
      code: `export LG_CONFIG_FILE="$(lazygit --print-config-dir)/config.yml,$(lazygit --print-config-dir)/cyclotron.yml"`,
    },
    notes: [
      'lazygit 0.66 or later picks the variant from the terminal background. Older versions use the dark colors only.',
      'If you have no `config.yml` yet, create an empty one or leave it out of `LG_CONFIG_FILE`.',
    ],
  },
  {
    id: 'btop',
    category: 'cli',
    name: 'btop++',
    icon: 'Btop.png',
    homepage: 'https://github.com/aristocratos/btop',
    summary:
      'System monitor themes: boxes in the accent hues, CPU and temperature gauges climbing from green through yellow to red.',
    files: [
      { label: 'Dark', out: 'btop/cyclotron-dark.theme' },
      { label: 'Light', out: 'btop/cyclotron-light.theme' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/btop/themes/cyclotron-$v.theme {{base}}/btop/cyclotron-$v.theme
done`,
    configure: {
      caption: '~/.config/btop/btop.conf',
      code: 'color_theme = "cyclotron-dark"',
    },
    notes: [
      "Or pick it in btop under Options (Esc → Options → Color theme). btop can't follow the system appearance, so pick one variant.",
    ],
  },
  {
    id: 'k9s',
    category: 'cli',
    name: 'k9s',
    icon: 'K9S.png',
    homepage: 'https://k9scli.io',
    summary:
      'Kubernetes TUI skins: the focused frame and key hints in orange, resource states in the diagnostic and version-control colors.',
    files: [
      { label: 'Dark', out: 'k9s/cyclotron-dark.yaml' },
      { label: 'Light', out: 'k9s/cyclotron-light.yaml' },
    ],
    install: `dir="\${K9S_CONFIG_DIR:-\${XDG_CONFIG_HOME:-$HOME/Library/Application Support}/k9s}/skins"
mkdir -p "$dir"
for v in dark light; do
  curl -fsSL -o "$dir/cyclotron-$v.yaml" {{base}}/k9s/cyclotron-$v.yaml
done`,
    configure: {
      caption: 'config.yaml in the k9s config directory',
      code: `k9s:
  ui:
    skin: cyclotron-dark # or cyclotron-light`,
    },
    notes: [
      'The commands use the macOS location. On Linux, the skins go in `~/.config/k9s/skins`. `k9s info` prints the directories it reads.',
      'Or set `K9S_SKIN=cyclotron-dark` in the environment, or give a cluster context its own skin.',
    ],
  },
  {
    id: 'eza',
    category: 'cli',
    name: 'eza',
    icon: 'Eza.png',
    homepage: 'https://eza.rocks',
    summary:
      'Themes for the ls replacement: directories in teal, executables in green, git status in the version-control colors.',
    files: [
      { label: 'Dark', out: 'eza/cyclotron-dark.yml' },
      { label: 'Light', out: 'eza/cyclotron-light.yml' },
    ],
    install: `curl -fsSL --create-dirs -o ~/.config/eza/theme.yml {{base}}/eza/cyclotron-dark.yml # or cyclotron-light.yml`,
    configure: {
      caption: '~/.zshrc or ~/.bashrc',
      code: 'export EZA_CONFIG_DIR=~/.config/eza',
    },
    notes: [
      'eza reads only a file named `theme.yml`, so install one variant under that name. Needs eza 0.20 or later.',
      'Without `EZA_CONFIG_DIR`, eza on macOS looks in `~/Library/Application Support/eza`. `EZA_COLORS` and `LS_COLORS`, if set, override the theme.',
    ],
  },
  {
    id: 'fish',
    category: 'cli',
    name: 'fish',
    icon: 'Fish.png',
    homepage: 'https://fishshell.com',
    summary:
      'Syntax highlighting and pager colors with the editor roles. One theme holds both variants and follows the terminal background.',
    files: [{ label: 'cyclotron.theme', out: 'fish/cyclotron.theme' }],
    install: `curl -fsSL --create-dirs -o ~/.config/fish/themes/cyclotron.theme {{base}}/fish/cyclotron.theme`,
    configure: {
      caption: '~/.config/fish/config.fish',
      code: 'fish_config theme choose cyclotron',
    },
    notes: [
      'Needs fish 4.3 or later to switch between the light and dark sections. To pin one, add `--color-theme=dark` or `--color-theme=light`.',
    ],
  },
  {
    id: 'starship',
    category: 'cli',
    name: 'Starship',
    icon: 'Starship.png',
    homepage: 'https://starship.rs',
    summary:
      'Palettes for the prompt: the sixteen roles by name, and the ANSI color names remapped so existing styles pick up Cyclotron.',
    files: [{ label: 'cyclotron.toml', out: 'starship/cyclotron.toml' }],
    install: `curl -fsSL {{base}}/starship/cyclotron.toml >> ~/.config/starship.toml`,
    configure: {
      caption: '~/.config/starship.toml (first line, above every table)',
      code: 'palette = "cyclotron_dark" # or cyclotron_light',
    },
    notes: [
      'The install appends the `[palettes.*]` tables; `palette` must sit at the top of the file, before any table, or TOML puts it inside the last one.',
      'Styles can name roles directly, e.g. `style = "bold orange"`. Starship cannot follow the system appearance, so pick one palette.',
    ],
  },
  {
    id: 'zsh',
    category: 'cli',
    name: 'zsh',
    icon: 'Zsh.png',
    homepage: 'https://github.com/zsh-users/zsh-syntax-highlighting',
    summary:
      'Command-line highlighting for zsh-syntax-highlighting with the fish roles, plus the zsh-autosuggestions suggestion color.',
    files: [
      { label: 'Dark', out: 'zsh/cyclotron-dark.zsh' },
      { label: 'Light', out: 'zsh/cyclotron-light.zsh' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/zsh/cyclotron-$v.zsh {{base}}/zsh/cyclotron-$v.zsh
done`,
    configure: {
      caption: '~/.zshrc',
      code: 'source ~/.config/zsh/cyclotron-dark.zsh # or cyclotron-light.zsh',
    },
    notes: [
      'Needs zsh 5.7 or later and a truecolor terminal. The file can go before or after the plugins are loaded.',
      'zsh can’t tell the terminal background, so pick one variant, or source the light file when your terminal is light.',
    ],
  },
  {
    id: 'lscolors',
    category: 'cli',
    name: 'LS_COLORS',
    icon: 'LS Colors.png',
    homepage: 'https://www.gnu.org/software/coreutils/manual/html_node/dircolors-invocation.html',
    summary:
      'File colors for GNU ls, fd, tree and zsh completion, matching eza: directories in teal, executables in green, archives red, images purple.',
    files: [
      { label: 'Dark dircolors', out: 'lscolors/cyclotron-dark.dircolors' },
      { label: 'Light dircolors', out: 'lscolors/cyclotron-light.dircolors' },
      { label: 'Dark export', out: 'lscolors/cyclotron-dark.sh' },
      { label: 'Light export', out: 'lscolors/cyclotron-light.sh' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/lscolors/cyclotron-$v.sh {{base}}/lscolors/cyclotron-$v.sh
done`,
    configure: {
      caption: '~/.zshrc or ~/.bashrc',
      code: `source ~/.config/lscolors/cyclotron-dark.sh # or cyclotron-light.sh

# zsh completion menus can reuse it:
zstyle ':completion:*' list-colors \${(s.:.)LS_COLORS}`,
    },
    notes: [
      'The `.sh` files set `LS_COLORS` directly. With GNU coreutils, the `.dircolors` databases are easier to edit: `eval "$(dircolors -b cyclotron-dark.dircolors)"`.',
      "macOS's own `ls` ignores `LS_COLORS`. GNU `ls` (`brew install coreutils`, then `gls --color`), fd, tree and zsh completion read it; eza has its own port.",
      'The colors are 24-bit, so the terminal needs truecolor.',
    ],
  },
  {
    id: 'firefox',
    category: 'browsers',
    name: 'Firefox',
    icon: 'Firefox.png',
    homepage: 'https://www.firefox.com',
    summary: 'A browser theme that follows the system appearance, plus a user stylesheet that recolors DevTools.',
    files: [
      { label: 'Theme (.xpi)', out: 'firefox/cyclotron.xpi' },
      { label: 'DevTools CSS', out: 'firefox/cyclotron-devtools.css' },
    ],
    install: `# Run from your profile folder (about:support → Profile Folder → Open)
mkdir -p chrome
curl -fsSL -o chrome/cyclotron-devtools.css {{base}}/firefox/cyclotron-devtools.css
for f in userChrome.css userContent.css; do
  { echo '@import url("cyclotron-devtools.css");'; cat chrome/$f 2>/dev/null; } > chrome/$f.new
  mv chrome/$f.new chrome/$f
done
echo 'user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);' >> user.js`,
    notes: [
      'The theme is not signed by Mozilla. Release Firefox loads it only temporarily, via `about:debugging` → This Firefox → Load Temporary Add-on. Developer Edition, Nightly and ESR install it permanently once `xpinstall.signatures.required` is `false` in `about:config`.',
      "DevTools picks up the stylesheet after a restart and follows DevTools' own light or dark setting. The commands put the `@import` at the top of `userChrome.css` and `userContent.css`, the only place an `@import` takes effect.",
    ],
  },
  {
    id: 'chrome',
    category: 'browsers',
    name: 'Chrome',
    icon: 'Chrome.png',
    homepage: 'https://www.google.com/chrome/',
    summary:
      'Browser themes for the frame, tabs, toolbar and new tab page. Also works in Edge, Brave, Arc and other Chromium browsers.',
    files: [
      { label: 'Dark', out: 'chrome/cyclotron-dark.zip' },
      { label: 'Light', out: 'chrome/cyclotron-light.zip' },
    ],
    install: `mkdir -p ~/.local/share/cyclotron-chrome
for v in dark light; do
  curl -fsSL -o /tmp/cyclotron-chrome-$v.zip {{base}}/chrome/cyclotron-$v.zip
  unzip -oq /tmp/cyclotron-chrome-$v.zip -d ~/.local/share/cyclotron-chrome
done
open ~/.local/share/cyclotron-chrome`,
    notes: [
      'Then open `chrome://extensions`, turn on Developer mode, choose Load unpacked, and pick the `cyclotron-dark` or `cyclotron-light` folder. Keep the folder where it is: Chrome reads the theme from it.',
      "Chrome themes can't follow the system appearance, so pick one variant. Loading the other replaces it.",
      'Themes loaded this way are not from the Chrome Web Store, so Chrome may ask you to confirm them.',
    ],
  },
  {
    id: 'obsidian',
    category: 'apps',
    name: 'Obsidian',
    icon: 'Obsidian.png',
    homepage: 'https://obsidian.md',
    summary:
      "A CSS snippet for both of Obsidian's modes: warm paper or dark neutrals, the orange accent, and code blocks with the Neovim syntax roles.",
    files: [{ label: 'cyclotron.css', out: 'obsidian/cyclotron.css' }],
    install: `# Run from your vault folder
curl -fsSL --create-dirs -o .obsidian/snippets/cyclotron.css {{base}}/obsidian/cyclotron.css`,
    notes: [
      'Turn it on under Settings → Appearance → CSS snippets (use the reload button if it is not listed yet).',
      'Set Base color scheme to "Adapt to system" to follow the macOS appearance. The snippet works over the default theme; a community theme may override some colors.',
    ],
  },
  {
    id: 'raycast',
    category: 'apps',
    name: 'Raycast',
    icon: 'Raycast.png',
    homepage: 'https://www.raycast.com',
    summary: 'Import links for both variants, in the format ray.so/themes uses for its Add to Raycast button.',
    files: [
      { label: 'Dark', out: 'raycast/cyclotron-dark.txt' },
      { label: 'Light', out: 'raycast/cyclotron-light.txt' },
    ],
    install: `open "$(curl -fsSL {{base}}/raycast/cyclotron-dark.txt)" # or cyclotron-light.txt`,
    notes: [
      'Each file holds a `raycast://theme` link; opening it asks Raycast to add the theme. Import both, then pick one in Raycast’s theme settings.',
    ],
  },
  {
    id: 'alfred',
    category: 'apps',
    name: 'Alfred',
    icon: 'Alfred.png',
    homepage: 'https://www.alfredapp.com',
    summary: 'Appearance themes for the launcher: the selected result on the selection highlight, its title in orange.',
    files: [
      { label: 'Dark', out: 'alfred/cyclotron-dark.alfredappearance' },
      { label: 'Light', out: 'alfred/cyclotron-light.alfredappearance' },
    ],
    install: `for v in Dark Light; do
  curl -fsSL -o "/tmp/Cyclotron $v.alfredappearance" {{base}}/alfred/cyclotron-$(echo $v | tr A-Z a-z).alfredappearance
  open "/tmp/Cyclotron $v.alfredappearance"
done`,
    notes: [
      'Opening an `.alfredappearance` file imports it into Alfred → Appearance. Custom themes need the Powerpack.',
    ],
  },
  {
    id: 'telegram',
    category: 'apps',
    name: 'Telegram Desktop',
    icon: 'Telegram.png',
    homepage: 'https://desktop.telegram.org',
    summary:
      'Themes that set every color key: outgoing bubbles tinted with the orange accent, links in teal, and a flat chat background in the page color.',
    files: [
      { label: 'Dark', out: 'telegram/cyclotron-dark.tdesktop-theme' },
      { label: 'Light', out: 'telegram/cyclotron-light.tdesktop-theme' },
    ],
    install: `for v in dark light; do
  curl -fsSL -o ~/Downloads/cyclotron-$v.tdesktop-theme {{base}}/telegram/cyclotron-$v.tdesktop-theme
done`,
    notes: [
      'In Telegram Desktop, open Settings → Chat Settings → ⋮ → Create new theme → Import existing theme and pick one of the files, then Keep Changes. Sending the file to yourself in Saved Messages and clicking it works too.',
      'For Telegram Desktop (the Qt app from desktop.telegram.org) only. The Mac App Store app "Telegram for macOS" uses its own theme format.',
      "Telegram Desktop can't switch themes with the system appearance, so pick one variant.",
    ],
  },
  {
    id: 'jupyterlab',
    category: 'apps',
    name: 'JupyterLab',
    icon: 'Jupyter.png',
    homepage: 'https://jupyter.org',
    summary:
      'A custom.css that recolors JupyterLab Light and Dark: the orange accent on the active cell, editor syntax with the Neovim roles, and output ANSI colors to match.',
    files: [{ label: 'custom.css', out: 'jupyterlab/custom.css' }],
    install: `curl -fsSL --create-dirs -o "$(jupyter --config-dir)/custom/custom.css" {{base}}/jupyterlab/custom.css`,
    configure: {
      caption: '~/.jupyter/jupyter_lab_config.py',
      code: 'c.LabApp.custom_css = True',
    },
    notes: [
      'Needs JupyterLab 4.1 or later. JupyterLab loads `custom.css` only with custom CSS turned on: set it in the config as above, or start it with `jupyter lab --custom-css`.',
      'Pick JupyterLab Light or JupyterLab Dark under Settings → Theme, or turn on Synchronize with System Settings there to follow the system appearance. The install replaces an existing `custom.css`; merge by hand if you have one.',
    ],
  },
  {
    id: 'gtk',
    category: 'desktop',
    name: 'GTK',
    icon: 'GTK.png',
    homepage: 'https://gnome.pages.gitlab.gnome.org/libadwaita/doc/main/css-variables.html',
    summary:
      'Color overrides for libadwaita and GTK 4 apps, and GTK 3 under adw-gtk3: windows on the surface, content on the page background, the orange accent.',
    files: [
      { label: 'Dark (GTK 4)', out: 'gtk/cyclotron-dark-gtk4.css' },
      { label: 'Dark (GTK 3)', out: 'gtk/cyclotron-dark-gtk3.css' },
      { label: 'Light (GTK 4)', out: 'gtk/cyclotron-light-gtk4.css' },
      { label: 'Light (GTK 3)', out: 'gtk/cyclotron-light-gtk3.css' },
    ],
    install: `v=dark # or light, to match the system style
for g in 4 3; do
  dir=~/.config/gtk-$g.0
  curl -fsSL --create-dirs -o $dir/cyclotron.css {{base}}/gtk/cyclotron-$v-gtk$g.css
  if ! grep -qs 'cyclotron.css' $dir/gtk.css; then
    { echo '@import url("cyclotron.css");'; cat $dir/gtk.css 2>/dev/null; } > $dir/gtk.css.new
    mv $dir/gtk.css.new $dir/gtk.css
  fi
done`,
    notes: [
      'These are color overrides, not a widget theme, and they apply whatever the system style is. Install the variant that matches your dark or light setting, and swap the file when you change it.',
      'The GTK 4 file sets both the CSS variables of libadwaita 1.6 and later and the `@define-color` names earlier releases read. GTK 3 apps pick up the colors with the adw-gtk3 theme; stock Adwaita for GTK 3 ignores most of them.',
      'Restart apps to see the change. Flatpak apps need read access first: `flatpak override --user --filesystem=xdg-config/gtk-4.0:ro` (and `gtk-3.0`).',
    ],
  },
  {
    id: 'xresources',
    category: 'desktop',
    name: 'Xresources',
    icon: 'Xresources.png',
    homepage: 'https://wiki.archlinux.org/title/X_resources',
    summary:
      'The sixteen ANSI colors, foreground, background and the orange cursor for xterm, URxvt, st and other X programs.',
    files: [
      { label: 'Dark', out: 'xresources/cyclotron-dark.Xresources' },
      { label: 'Light', out: 'xresources/cyclotron-light.Xresources' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/X11/cyclotron-$v.Xresources {{base}}/xresources/cyclotron-$v.Xresources
done
xrdb -merge ~/.config/X11/cyclotron-dark.Xresources # or cyclotron-light`,
    configure: {
      caption: '~/.Xresources',
      code: '#include ".config/X11/cyclotron-dark.Xresources"',
    },
    notes: [
      '`xrdb` runs `~/.Xresources` through the C preprocessor, so the `#include` path is relative to your home folder. Programs read the resources when they start, so reopen open terminals.',
    ],
  },
  {
    id: 'hyprland',
    category: 'desktop',
    name: 'Hyprland',
    icon: 'Hyprland.png',
    homepage: 'https://hypr.land',
    summary:
      'Window and group borders with the focused one in orange, the sixteen roles as $cyclotron_* variables for the rest of your config.',
    files: [
      { label: 'Dark', out: 'hyprland/cyclotron-dark.conf' },
      { label: 'Light', out: 'hyprland/cyclotron-light.conf' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/hypr/cyclotron-$v.conf {{base}}/hyprland/cyclotron-$v.conf
done`,
    configure: {
      caption: '~/.config/hypr/hyprland.conf (after your general block)',
      code: 'source = ~/.config/hypr/cyclotron-dark.conf # or cyclotron-light.conf',
    },
    notes: [
      'Later settings win, so source the file after your own `general` and `group` blocks, or drop the `col.*` lines from them.',
      'Variables such as `$cyclotron_teal` and `$cyclotron_accent` are available to anything below the `source` line.',
    ],
  },
  {
    id: 'i3',
    category: 'desktop',
    name: 'i3 and sway',
    icon: 'i3.png',
    homepage: 'https://i3wm.org',
    summary:
      'Window colors with the focused title in orange and urgent windows in red, plus bar colors written with the same $cyclotron_* variables.',
    files: [
      { label: 'Dark', out: 'i3/cyclotron-dark.conf' },
      { label: 'Light', out: 'i3/cyclotron-light.conf' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.config/i3/cyclotron-$v.conf {{base}}/i3/cyclotron-$v.conf
done`,
    configure: {
      caption: '~/.config/i3/config (above the bar block)',
      code: `include ~/.config/i3/cyclotron-dark.conf

bar {
    colors {
        background $cyclotron_surface
        statusline $cyclotron_fg
        separator  $cyclotron_border
        focused_workspace  $cyclotron_accent    $cyclotron_accent    $cyclotron_bg
        active_workspace   $cyclotron_highlight $cyclotron_highlight $cyclotron_fg
        inactive_workspace $cyclotron_surface   $cyclotron_surface   $cyclotron_dim
        urgent_workspace   $cyclotron_urgent    $cyclotron_urgent    $cyclotron_bg
        binding_mode       $cyclotron_mode      $cyclotron_mode      $cyclotron_bg
    }
}`,
    },
    notes: [
      'Needs i3 4.20 or later for `include`. Reload with `$mod+Shift+r`.',
      'The same file works in sway: save it under `~/.config/sway` and include it from the sway config. The bar colors go in the `bar` block there too.',
    ],
  },
  {
    id: 'rofi',
    category: 'desktop',
    name: 'rofi',
    icon: 'Rofi.png',
    homepage: 'https://github.com/davatorium/rofi',
    summary:
      'Launcher themes: an orange frame and prompt, matched characters in orange, the selected row on the selection highlight.',
    files: [
      { label: 'Dark', out: 'rofi/cyclotron-dark.rasi' },
      { label: 'Light', out: 'rofi/cyclotron-light.rasi' },
    ],
    install: `for v in dark light; do
  curl -fsSL --create-dirs -o ~/.local/share/rofi/themes/cyclotron-$v.rasi {{base}}/rofi/cyclotron-$v.rasi
done`,
    configure: {
      caption: '~/.config/rofi/config.rasi (at the end)',
      code: '@theme "cyclotron-dark"',
    },
    notes: [
      'Needs rofi 1.7 or later. Preview without changing the config with `rofi -show drun -theme cyclotron-light`, or pick one with `rofi-theme-selector`.',
    ],
  },
  {
    id: 'dunst',
    category: 'desktop',
    name: 'dunst',
    icon: 'Dunst.png',
    homepage: 'https://dunst-project.org',
    summary:
      'Notification colors as a drop-in: normal notifications framed in orange, critical ones in red, low urgency in gray.',
    files: [
      { label: 'Dark', out: 'dunst/cyclotron-dark.conf' },
      { label: 'Light', out: 'dunst/cyclotron-light.conf' },
    ],
    install: `mkdir -p ~/.config/dunst/dunstrc.d
[ -e ~/.config/dunst/dunstrc ] || touch ~/.config/dunst/dunstrc
curl -fsSL -o ~/.config/dunst/dunstrc.d/90-cyclotron.conf {{base}}/dunst/cyclotron-dark.conf # or cyclotron-light.conf
killall dunst`,
    notes: [
      'Needs dunst 1.8 or later. Drop-ins are read only next to the `dunstrc` dunst uses, so the commands create an empty `~/.config/dunst/dunstrc` if there is none; dunst then uses its built-in defaults for everything else.',
      'dunst starts again with the next notification. On 1.11 or later, `dunstctl reload` applies the change without restarting.',
    ],
  },
  {
    id: 'macos',
    category: 'web',
    name: 'macOS Colors',
    icon: 'macOS.png',
    homepage: 'https://support.apple.com/guide/mac-help/use-colors-in-documents-mh27898/mac',
    summary:
      'Color lists for the system color picker, so all sixteen colors are one click away in Pages, Keynote, Pixelmator, Sketch and any other app that uses it.',
    files: [
      { label: 'Light', out: 'macos/cyclotron-light.clr' },
      { label: 'Dark', out: 'macos/cyclotron-dark.clr' },
    ],
    install: `mkdir -p ~/Library/Colors
curl -fsSL -o ~/Library/Colors/"Cyclotron Light.clr" {{base}}/macos/cyclotron-light.clr
curl -fsSL -o ~/Library/Colors/"Cyclotron Dark.clr" {{base}}/macos/cyclotron-dark.clr`,
    notes: [
      'Open the color picker (⇧⌘C in most apps), choose the Color Palettes tab, and pick Cyclotron Light or Cyclotron Dark from the menu. Apps that are already open may need a restart before the lists appear.',
      'The picker names each list after its file, so keep the `Cyclotron Light.clr` and `Cyclotron Dark.clr` names.',
    ],
  },
  {
    id: 'slack',
    category: 'web',
    name: 'Slack',
    icon: 'Slack.png',
    homepage: 'https://slack.com',
    summary:
      'Four-color theme strings: the orange accent on selected items, warm paper or dark neutrals for navigation.',
    files: [
      { label: 'Dark', out: 'slack/cyclotron-dark.txt' },
      { label: 'Light', out: 'slack/cyclotron-light.txt' },
    ],
    install: `curl -fsSL {{base}}/slack/cyclotron-dark.txt | pbcopy # or cyclotron-light.txt`,
    notes: [
      'In Slack, open Preferences → Appearance → Custom theme, click Import theme next to Theme Colors, paste, and Apply. Set Slack to dark or light mode to match.',
      'Each string holds the four custom theme colors in order: system navigation, selected items, presence indication, notifications. Turn off Window gradient to keep the navigation color flat.',
    ],
  },
  {
    id: 'css',
    category: 'web',
    name: 'CSS',
    icon: 'CSS.png',
    homepage: 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch',
    summary:
      'Every color as an OKLCH custom property: fixed light and dark sets, plus tokens that follow color-scheme.',
    files: [{ label: 'cyclotron.css', out: 'css/cyclotron.css' }],
    install: `curl -fsSLO {{base}}/css/cyclotron.css`,
    configure: {
      caption: 'your stylesheet',
      code: `@import "cyclotron.css";

body {
  background: var(--cyclotron-bg);
  color: var(--cyclotron-fg);
}
a { color: var(--cyclotron-orange); }
.pinned-dark { color-scheme: dark; } /* tokens switch to dark here */`,
    },
    notes: [
      '`oklch()` and `light-dark()` work in every current browser (Safari 17.5, Chrome 123 and Firefox 120 or later).',
      'Roles: `bg`, `surface`, `highlight`, `border`, `muted`, `dim`, `fg`, then the accents `red`, `orange`, `amber`, `yellow`, `green`, `teal`, `blue`, `purple` and `pink`.',
    ],
  },
  {
    id: 'tailwind',
    category: 'web',
    name: 'Tailwind CSS',
    icon: 'Tailwind.png',
    homepage: 'https://tailwindcss.com',
    summary:
      'A Tailwind v4 theme: bg-background, text-orange, border-border and friends follow color-scheme with no dark: variants. This site is built with it.',
    files: [{ label: 'cyclotron.tailwind.css', out: 'tailwind/cyclotron.tailwind.css' }],
    install: `curl -fsSL -o src/styles/cyclotron.tailwind.css {{base}}/tailwind/cyclotron.tailwind.css`,
    configure: {
      caption: 'src/styles/global.css',
      code: `@import "tailwindcss";
@import "./cyclotron.tailwind.css";`,
    },
    notes: [
      'Markup: `<body class="bg-background text-foreground">` and `<a class="text-orange">`. Pin a subtree with `scheme-light` or `scheme-dark`.',
      'Fixed variants are there too: `bg-light-background`, `text-dark-orange` and so on. Tailwind’s own palette (`red-500` and the rest) stays available.',
      'Needs Tailwind CSS v4.',
    ],
  },
  {
    id: 'prism',
    category: 'web',
    name: 'Prism.js',
    icon: 'Prismjs.png',
    homepage: 'https://prismjs.com',
    summary:
      'Syntax highlighting for web pages with the Neovim roles. One file follows the system appearance; two more pin a variant.',
    files: [
      { label: 'Auto', out: 'prism/prism-cyclotron.css' },
      { label: 'Light', out: 'prism/prism-cyclotron-light.css' },
      { label: 'Dark', out: 'prism/prism-cyclotron-dark.css' },
    ],
    install: `curl -fsSLO {{base}}/prism/prism-cyclotron.css`,
    configure: {
      caption: 'your HTML, in place of a Prism theme',
      code: `<link rel="stylesheet" href="prism-cyclotron.css">`,
    },
    notes: [
      'The auto file uses `light-dark()`, which works in Safari 17.5, Chrome 123 and Firefox 120 or later. For older browsers, use the Light or Dark file.',
      'Also works with tools that emit Prism token classes, such as rehype-prism and Docusaurus.',
    ],
  },
  {
    id: 'highlightjs',
    category: 'web',
    name: 'highlight.js',
    icon: 'Highlightjs.png',
    homepage: 'https://highlightjs.org',
    summary:
      'Syntax highlighting for web pages with the Neovim roles, including the v11 scope classes. One file follows the system appearance; two more pin a variant.',
    files: [
      { label: 'Auto', out: 'highlightjs/cyclotron.css' },
      { label: 'Light', out: 'highlightjs/cyclotron-light.css' },
      { label: 'Dark', out: 'highlightjs/cyclotron-dark.css' },
    ],
    install: `curl -fsSL -o cyclotron-hljs.css {{base}}/highlightjs/cyclotron.css`,
    configure: {
      caption: 'your HTML, in place of a highlight.js theme',
      code: `<link rel="stylesheet" href="cyclotron-hljs.css">`,
    },
    notes: [
      'The auto file uses `light-dark()`, which works in Safari 17.5, Chrome 123 and Firefox 120 or later. For older browsers, use the Light or Dark file.',
      'Needs highlight.js 11 for `function`, `class` and `this` to get their own colors; older versions fall back to plain text for them.',
    ],
  },
  {
    id: 'pygments',
    category: 'web',
    name: 'Pygments',
    icon: 'Pygments.png',
    homepage: 'https://pygments.org',
    summary:
      'Styles with the Neovim roles, installable with pip, for Sphinx, MkDocs, Jupyter and pygmentize. Stylesheets for .highlight markup come with it.',
    files: [
      { label: 'Wheel (.whl)', out: 'pygments/cyclotron_pygments-1.0.0-py3-none-any.whl' },
      { label: 'Auto CSS', out: 'pygments/pygments-cyclotron.css' },
      { label: 'Light CSS', out: 'pygments/pygments-cyclotron-light.css' },
      { label: 'Dark CSS', out: 'pygments/pygments-cyclotron-dark.css' },
    ],
    install: `pip install {{base}}/pygments/cyclotron_pygments-1.0.0-py3-none-any.whl`,
    configure: {
      caption: 'conf.py (Sphinx)',
      code: `pygments_style = 'cyclotron-light'
pygments_dark_style = 'cyclotron-dark'  # Furo and other themes with a dark mode`,
    },
    notes: [
      'The package registers `cyclotron-dark` and `cyclotron-light` with Pygments, so anything that takes a style name finds them: `pygmentize -O style=cyclotron-dark`, IPython’s `TerminalInteractiveShell.highlighting_style` and the rest.',
      'For a static site that already writes Pygments markup (Jekyll with Rouge, MkDocs codehilite, Pelican), link a stylesheet instead: `curl -fsSLO {{base}}/pygments/pygments-cyclotron.css`. The auto file follows the system appearance through `light-dark()`.',
    ],
  },
  {
    id: 'shiki',
    category: 'web',
    name: 'Shiki',
    icon: 'Shiki.png',
    homepage: 'https://shiki.style',
    summary:
      'The VS Code themes as Shiki themes, for Astro, VitePress, Starlight and anything else that highlights with Shiki.',
    files: [
      { label: 'Dark', out: 'shiki/cyclotron-dark.json' },
      { label: 'Light', out: 'shiki/cyclotron-light.json' },
    ],
    install: `for v in dark light; do
  curl -fsSLO {{base}}/shiki/cyclotron-$v.json
done`,
    configure: {
      caption: 'highlight.ts',
      code: `import { codeToHtml } from 'shiki';
import cyclotronDark from './cyclotron-dark.json' with { type: 'json' };
import cyclotronLight from './cyclotron-light.json' with { type: 'json' };

const html = await codeToHtml(code, {
  lang: 'ts',
  themes: { light: cyclotronLight, dark: cyclotronDark },
});`,
    },
    notes: [
      'With two themes, Shiki writes the light colors inline and the dark ones as `--shiki-dark` variables. Switch with CSS: `@media (prefers-color-scheme: dark) { .shiki, .shiki span { color: var(--shiki-dark) !important; background-color: var(--shiki-dark-bg) !important; } }`',
      'In Astro, pass the imported JSON to `markdown.shikiConfig.themes` the same way.',
    ],
  },
  {
    id: 'starlight',
    category: 'web',
    name: 'Starlight',
    icon: 'Starlight.png',
    homepage: 'https://starlight.astro.build',
    summary:
      "Starlight's accent and gray scales in the palette, for both of its themes. Pairs with the Shiki themes for code blocks.",
    files: [{ label: 'cyclotron.css', out: 'starlight/cyclotron.css' }],
    install: `curl -fsSL --create-dirs -o src/styles/cyclotron.css {{base}}/starlight/cyclotron.css`,
    configure: {
      caption: 'astro.config.mjs',
      code: `starlight({
  title: 'My Docs',
  customCss: ['./src/styles/cyclotron.css'],
})`,
    },
    notes: [
      "For code blocks, load the Shiki JSON with `ExpressiveCodeTheme.fromJSONString` (from `'@astrojs/starlight/expressive-code'`) and pass both to `expressiveCode.themes`.",
    ],
  },
  {
    id: 'vitepress',
    category: 'web',
    name: 'VitePress',
    icon: 'VitePress.png',
    homepage: 'https://vitepress.dev',
    summary:
      "The default theme's colors in the palette: orange brand, warm paper or dark neutrals, and custom blocks in the diagnostic roles.",
    files: [{ label: 'cyclotron.css', out: 'vitepress/cyclotron.css' }],
    install: `curl -fsSL --create-dirs -o .vitepress/theme/cyclotron.css {{base}}/vitepress/cyclotron.css`,
    configure: {
      caption: '.vitepress/theme/index.ts',
      code: `import DefaultTheme from 'vitepress/theme';
import './cyclotron.css';

export default DefaultTheme;`,
    },
    notes: [
      'For code blocks, import the Shiki JSON in `.vitepress/config.ts` and set `markdown: { theme: { light: cyclotronLight, dark: cyclotronDark } }`.',
    ],
  },
  {
    id: 'matplotlib',
    category: 'web',
    name: 'matplotlib',
    icon: 'Matplotlib.png',
    homepage: 'https://matplotlib.org',
    summary:
      'Style sheets for figures, axes, grids and legends, with a ten-color cycle in the same order as matplotlib’s own C0–C9.',
    files: [
      { label: 'Dark', out: 'matplotlib/cyclotron-dark.mplstyle' },
      { label: 'Light', out: 'matplotlib/cyclotron-light.mplstyle' },
    ],
    install: `dir="$(python3 -c 'import matplotlib; print(matplotlib.get_configdir())')/stylelib"
mkdir -p "$dir"
for v in dark light; do
  curl -fsSL -o "$dir/cyclotron-$v.mplstyle" {{base}}/matplotlib/cyclotron-$v.mplstyle
done`,
    configure: {
      caption: 'your script or notebook',
      code: `import matplotlib.pyplot as plt
plt.style.use('cyclotron-dark')  # or cyclotron-light`,
    },
    notes: [
      'matplotlib reads the style library when it is imported, so restart a running kernel (or call `plt.style.reload_library()`) after installing.',
      '`plt.style.use` also takes the URL of an `.mplstyle` file directly. Colormaps are left as they are. Needs matplotlib 3.5 or later.',
    ],
  },
];
