# AGENTS.md

- Verify changes like CI does: `npm ci --ignore-scripts`, `npm run lint`, `npm run build`.
  `build` also validates HTML/CSS/SVG via `postbuild` (`vnu-check.mjs`, needs Java); `build:preview` skips that.
  Hugo extended and Dart Sass versions: `.github/actions/setup/action.yml`.
- Content rules (testimonials, `llms.txt`, CSP, alt texts): `README.md`.
- Release: a new `CHANGELOG.md` section (the only place with the version) belongs in the PR, merging deploys (`README.md`, Releasing). Never push tags.
