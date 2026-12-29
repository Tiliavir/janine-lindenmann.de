# Changelog

Notable changes to the website. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions by date (`YY.MM.DD`, further releases on the same day get `-1`, `-2` …).
Releasing: see [README](README.md#releasing). Dependency updates are not listed.

## [26.12.30] - 2026-12-30

### Removed

- The new mobile menu from 26.12.29, released by mistake. The previous menu is back.

## [26.12.29] - 2026-12-29

### Changed

- Mobile menu: full-screen in brown, growing out of a round menu button, with the current page underlined and links to e-mail, phone, WhatsApp and Instagram. The line below the header is thinner. Desktop stays the same.
- The menu closes with Escape.

## [26.12.24-1] - 2026-12-24

### Fixed

- Start page: a new portrait shows up right away instead of the old one from the browser cache.

## [26.12.24] - 2026-12-24

### Added

- Testimonials: new reviews, as chosen by Janine.
- Impressum: photo credits.
- `llms.txt`: Janine's answers to frequent questions, travel costs, booking and possible locations.
- Link to the source repository in the page head.

### Changed

- Redesign of all pages, same brand: title card over the banner, ceremony tiles with images that fly in on scroll, contact form as a brown band with visible labels and a WhatsApp button, footer without the repeated navigation.
- Testimonials: swipeable row (arrows on desktop) instead of the marquee; quoted verbatim, first names only, no links to Google.
- Ceremony pages: all sections are closed at first, the possible course of the ceremony has numbered steps.
- New banner images on the start, Freie Trauung and Kinderwillkommensfest pages; new portrait on the start page.
- Banner images cross-fade without flicker and zoom slowly.

### Fixed

- Banner images are cropped around the center on wide screens instead of showing only the upper part.

## [26.10.21] - 2026-10-21

### Fixed

- Contact form works right after a new release: browsers no longer keep outdated pages.

### Security

- Contact form: malformed or oversized requests are rejected cleanly.
- Only the contact form's PHP file can be requested, all others are blocked.

## [26.10.09] - 2026-10-09

### Changed

- Internal only, the site looks as before: SonarCloud findings fixed, GitHub Actions pinned.

## [26.10.03] - 2026-10-03

### Added

- `llms.txt`: summary of the site for AI assistants.
- Search engines and link previews: canonical links, preview image, more structured data.

### Changed

- Accessibility: German labels for screen readers, one main heading per page, descriptions for the banner images, no moving content with reduced motion.

### Fixed

- Spelling and grammar on all pages; wrong page descriptions; Datenschutz and Impressum corrected.
- Link previews in WhatsApp, Facebook and LinkedIn; sitemap reference in `robots.txt`.

### Security

- Strict Content Security Policy and HTTPS-only access.

## [26.06.26] - 2026-06-26

### Added

- Two new testimonials.

### Changed

- Prices are no longer published; both ceremony pages invite to ask for an individual offer.
- Freie Trauung: duration about 45 minutes (previously 30–45).
- Kinderwillkommensfest: new wording on the christening alternative, first meeting without a fixed place.

## [26.02.14] - 2026-02-14

### Added

- Soft transitions between pages.

## [26.01.03] - 2026-01-03

### Removed

- Freie Trauung: price for 2027.

## [26.01.01] - 2026-01-01

### Added

- Three new testimonials.
- Freie Trauung: price for 2027; personal questionnaire and Wedding Guide as part of the offer.
- Start page: WhatsApp link above the contact form.

### Changed

- Travel costs are charged from kilometre 51.
- Contact form asks for both names ("Eure Namen").
- Über mich: text shortened.

## [25.11.07] - 2025-11-07

### Changed

- Start page: two new banner images.

## [25.09.14] - 2025-09-14

### Added

- Contact page: WhatsApp as a second way to get in touch.

## [25.08.31-1] - 2025-08-31

### Fixed

- Logo size in the footer.

## [25.08.31] - 2025-08-31

### Changed

- New logo image.
- Contact form asks for the place of residence instead of the phone number; date and place are labelled as those of the ceremony.
- Banner images load in the resolution that fits the screen.

### Fixed

- Page width on large screens.

## [25.08.21] - 2025-08-21

### Fixed

- Pages can no longer be scrolled sideways.
- Line breaks in contact form messages are kept.

## [25.07.01] - 2025-07-01

### Changed

- Travel costs: 0.60 € per km (previously 0.50 €).

## [25.05.18] - 2025-05-18

### Changed

- More keywords for search engines.

## [25.05.12-2] - 2025-05-12

### Changed

- Logo in the header revised.

## [25.05.12-1] - 2025-05-12

Same content as 25.05.12, released again.

## [25.05.12] - 2025-05-12

### Changed

- New logo in the header.
- Only images at the top of a page are loaded with priority.

## [25.04.27-7] - 2025-04-27

### Fixed

- Images at the top of a page are preloaded reliably and in medium size.

## [25.04.27-6] - 2025-04-27

### Changed

- Images start with a small version; images are no longer compressed a second time by the server.

## [25.04.27-5] - 2025-04-27

### Changed

- Images at the top of a page are preloaded.

## [25.04.27-4] - 2025-04-27

### Fixed

- Pages no longer jump while images load.

## [25.04.27-3] - 2025-04-27

### Changed

- Internal only: images use the `<picture>` element.

## [25.04.27-2] - 2025-04-27

### Changed

- Images: the small version is the default.

## [25.04.27-1] - 2025-04-27

### Changed

- Images at the top of a page load first, all others when needed.

## [25.04.27] - 2025-04-27

### Changed

- Images are delivered in several sizes, so phones load less data.

## [25.04.25] - 2025-04-25

### Changed

- Internal only: page head and favicon tidied up.

## [25.04.23-1] - 2025-04-23

### Security

- Contact form: input is limited in length, cleaned and protected against mail header injection.

## [25.04.23] - 2025-04-23

### Changed

- Smaller stylesheet, pages load faster.

## [25.04.22] - 2025-04-22

First release.
