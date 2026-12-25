# janine-lindenmann.de

[![Build State](https://github.com/Tiliavir/janine-lindenmann.de/workflows/ci/badge.svg)](https://github.com/Tiliavir/janine-lindenmann.de/actions)

Janines Website für ihre Tätigkeit als Freie Rednerin (IHK):
https://www.janine-lindenmann.de

## Local Development

You need Hugo extended and Dart Sass in the versions pinned in `.github/workflows/ci.yml`
(both available as release binaries on GitHub).

Install all required packages and run the first build to verify everything is working:

```bash
npm i
npm run build
```

To serve the page, use:

```bash
  hugo serve
```

To build the release version, use:

```bash
  hugo build --minify -d html -b https://www.janine-lindenmann.de
```

## Releasing

In the pull request, set the new version (`YY.MM.DD`) in `package.json` and `package-lock.json`, add a section
`## [YY.MM.DD] - YYYY-MM-DD` to [CHANGELOG.md](CHANGELOG.md), then merge. The deploy workflow sees the untagged version,
builds and validates the site, uploads it, and creates the tag and the GitHub release. Never push tags by hand.
Further releases on the same day get `-1`, `-2` … appended. Changes that do not affect the site need no new version.

## Preview on the NAS

Run the *Preview image* workflow manually (Actions → Run workflow, pick a branch). It builds the site with
root-relative links and pushes an nginx image to `ghcr.io/tiliavir/janine-lindenmann.de:<branch>`
(plus `:sha-<commit>`). Runs unprivileged on port 8080, e.g. `docker run -p 8080:8080 ghcr.io/tiliavir/janine-lindenmann.de:main`.
No PHP: the contact form does not work in the preview, and `.htaccess` (CSP) is not applied.

## Image Preprocessing

```bash
  convert image.jpg image.webp
  mogrify -strip -auto-orient -resize 2000x2000 *.webp
```

## Testimonials

The swipeable testimonials row on the start page is rendered by the `testimonials` shortcode
from `data/testimonials.yaml`. Quote **verbatim**: exactly as written, typos and emojis included;
mark omissions with `[...]` in the data; the page does not show the marker. First names only,
no surnames; couples are joined with "und", never "&". The order in the data is the order on the page. No links to Google on the page:
the optional `url` (Google review) is kept in the data for reference and is not rendered.

## Scroll effects

All in `assets/scss/utility/_scroll-effects.scss`:

- `fx-up` fades in once when it scrolls into view (`assets/js/scroll-effects.js`; `js-fx` and
  `is-visible` are added by script and therefore safelisted in `purgecss.mjs`).
- `fly-left` / `fly-right` (ceremony tiles) fly in along an arc, scrubbed by the scroll position
  (CSS scroll-driven animations; the HTML validator does not know these properties yet, so
  `vnu-check.mjs` filters them). Browsers without support show the tiles statically.

Without JavaScript or with reduced motion everything is shown right away.

## Machine-readable metadata

- `layouts/_default/baseof.html` contains the schema.org JSON-LD (`ProfessionalService`), canonical link, `vcs-git` link to this repo and Open Graph tags.
- `static/llms.txt` is a hand-written summary of the site for LLMs ([llmstxt.org](https://llmstxt.org/)).
  **Update it whenever services, region, process or contact details change**, including its "Stand" line.
  `npm run build` runs `llms-check.mjs`: every link must point to a built page, telephone, e-mail and every named `areaServed` must match the JSON-LD.
- Pages with `noindex: true` and `sitemap.disable: true` in their front matter (e.g. 401/404) are excluded from the sitemap and search engines.
- Slider images need alt texts: `{{< image-slider images="a.webp,b.webp" alts="Text A|Text B" >}}`.

## Security headers

`static/.htaccess` sets a strict Content-Security-Policy: everything must come from this origin, and inline
`<script>` blocks are only allowed by SHA-256 hash. `npm run build` runs `csp-hashes.mjs`, which hashes all inline
scripts in `public/` and writes them into `public/.htaccess`. It fails the build on inline event handlers
(`onclick=` etc. – use `addEventListener`) or external scripts. Embedding anything external (fonts, maps, videos)
requires extending the CSP.
