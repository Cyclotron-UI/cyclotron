# Contributing to Cyclotron

Thanks for your interest! Bug reports, fixes to existing ports, and new ports
are all welcome.

## Setup

You need Node.js (see `engines` in `package.json`) and pnpm, which the repo
requires. With [Corepack](https://nodejs.org/api/corepack.html) enabled,
the right pnpm version is picked up from `package.json`.

```sh
pnpm install
pnpm dev
```

## Where changes go

Everything in `public/downloads/` is generated. **Don't edit those files by
hand**; your change will be overwritten the next time the ports are built.

- **Colors**: edit `tokens/cyclotron.json`. Colors are OKLCH, and a color
  outside the sRGB gamut fails the build.
- **A port's output**: edit its generator in `scripts/ports/<id>.ts`.
- **A port's description, install commands or notes on the site**: edit its
  entry in `src/data/ports.ts`.
- **A new port**: add a generator in `scripts/ports/` and an entry in
  `src/data/ports.ts`.

Then regenerate and commit the generated files along with your change:

```sh
pnpm ports            # every port (needs `zip`; macOS ports need `swift`)
pnpm ports vim zed    # only the ports you touched
```

## Before you open a pull request

```sh
pnpm lint
pnpm format
pnpm typecheck
pnpm build
```

CI runs the same checks. Keep pull requests focused on one change, and for a
new port, include a screenshot of it in use.

## Licensing

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
