# AGENTS.md

- Verify changes like CI does: `npm ci --ignore-scripts`, `npm run lint`, `npm run build`.
  `build` also validates HTML/CSS/SVG via `postbuild` (`vnu-check.mjs`, needs Java); `build:preview` skips that.
  Hugo extended and Dart Sass versions: `.github/workflows/ci.yml`.
- Content rules (testimonials, `llms.txt`, CSP, alt texts): `README.md`.
- Release: version bump and `CHANGELOG.md` section belong in the PR, merging deploys (`README.md`, Releasing). Never push tags.
