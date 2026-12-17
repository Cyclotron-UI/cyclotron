# Cyclotron

A warm, atomic-age color theme in light and dark, with ports for editors,
terminals, shells, and more.

**[cyclotron.page](https://cyclotron.page)**: preview both variants, browse
the palette, and get downloads and install commands for every port.

![The Cyclotron Light and Dark palettes](public/images/cyclotron-palettes.svg)

This repository holds the theme's color tokens, the generators that turn
them into each port, the generated files, and the site.

## Layout

- `tokens/cyclotron.json` is the source of truth: the sixteen roles for each
  variant, the diagnostic and diff tints, and which role fills each ANSI slot.
  Colors are written in OKLCH, as `oklch(L% C H)`; the hex each port needs is
  derived from that, and a color outside the sRGB gamut fails the build.
  Change a color here and every port follows.
- `scripts/ports/<id>.ts` generates one port. Each default-exports a function
  from the tokens to the files (or zip archives) it publishes. Shared types and
  color helpers are in `scripts/lib/tokens.ts`.
- `scripts/build.ts` runs the generators into `public/downloads/`, copies the
  Tailwind port to `src/styles/`, writes `src/data/palette.json` (hexes) and
  `palette-oklch.json` (the OKLCH source values) for the site, writes the
  palette preview above to `public/images/cyclotron-palettes.svg` (from
  `scripts/lib/palette-svg.ts`), and builds `cyclotron-all.zip`.
- `src/data/ports.ts` describes every port for the site: published files,
  install commands, config snippet, and notes. To add a port, write a
  generator and an entry here.
- `scripts/favicon.ts` generates the favicons, touch icon and web app manifest
  in `public/` from `src/assets/favicon.svg`, using the
  [RealFaviconGenerator](https://realfavicongenerator.net) libraries. These
  are committed too.
- `colors/cyclotron.vim` is a copy of the Vim port at the repository root, so
  the repository installs as a Vim or Neovim plugin (and is picked up by
  [vimcolorschemes](https://vimcolorschemes.com)). The Lua port stays out of
  it because it needs mini.nvim.
- `public/downloads/`, `colors/` and the two `src/data/palette*.json` files are generated
  but committed, so the site builds without running the generators.

## Commands

| Command              | Does                                                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `pnpm ports`         | Regenerate every port from the tokens (needs `zip`; the macOS color lists and Terminal.app profiles need `swift`) |
| `pnpm ports vim zed` | Regenerate only those ports                                                                                       |
| `pnpm favicon`       | Regenerate the favicons in `public/` from `src/assets/favicon.svg`                                                |
| `pnpm dev`           | Dev server at http://localhost:4321                                                                               |
| `pnpm build`         | Static site in `dist/`                                                                                            |
| `pnpm lint`          | Lint with oxlint                                                                                                  |
| `pnpm format`        | Format with oxfmt, and Prettier for `.astro` files                                                                |
| `pnpm format:check`  | Check formatting without writing                                                                                  |

The repo requires pnpm (`devEngines` in `package.json`), and
`pnpm-workspace.yaml` sets a two-week cooldown: pnpm only installs package
versions published at least 14 days ago.

`site` in `astro.config.mjs` is `https://cyclotron.page`, so the install
commands are written with absolute URLs at build time. If you deploy a fork,
change it to your own domain, or remove it and the page fills the URLs in
from its own origin. Analytics (PostHog) only load on `cyclotron.page`, and
only when `PUBLIC_POSTHOG_KEY` is set at build time (see `.env.example`).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

The light palette was inspired by the light style of
[atomic.nvim](https://github.com/kurund/atomic.nvim); the dark palette is
derived from the light palette.

## License

[MIT](LICENSE).

The illustrations in `src/assets/art/` were generated with Google Gemini and
are provided under the same MIT terms as the rest of the repository, to the
extent any rights in them exist.

## Trademarks

Product names and the tools Cyclotron has ports for are trademarks of their
respective owners. Cyclotron is an independent project and is not affiliated
with or endorsed by them. The port artwork doesn't use official logos.
