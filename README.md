# housecairn.app

[![Pages](https://github.com/HouseCairn/website/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/HouseCairn/website/actions/workflows/pages.yml?query=branch%3Amain)
[![License: AGPL-3.0-only](https://img.shields.io/badge/license-AGPL--3.0--only-blue.svg)](LICENSE)
[![Site](https://img.shields.io/badge/site-housecairn.app-41BDF5)](https://housecairn.app)

**Your home's upkeep, remembered for you.**

[HouseCairn](https://github.com/HouseCairn/housecairn) tracks what each room and
appliance needs, reminds the household when it's due, and tells you what to buy.
Projects, quotes and budget too. It is free software that you host yourself
(self-hosting is free), and it connects to Home Assistant if you use it.

This repository is the public website of HouseCairn, <https://housecairn.app>:
English at `/`, French at `/fr/`.

![The home page of housecairn.app on a desktop browser: the title "Your home's upkeep, remembered for you.", the paragraph that says what HouseCairn does, the first examples, and the To do screen of the application in a browser and on a phone. The Beta status tag is above the title.](docs/screenshot.webp)

For example:

- test the smoke detector every six months, without remembering the last time;
- clean the ventilation filter every three months, with a warning when the
  spare filters run low;
- book the yearly boiler service, with the boiler's model and warranty at hand;
- repaint the living room, with its quotes and its budget, planned, committed
  and paid.

Static site built with [Astro](https://astro.build). No JavaScript in the browser, no
cookies, no analytics and no external resources: the Manrope font is self-hosted
(one variable file, Latin subset).

## The HouseCairn repositories

- [housecairn](https://github.com/HouseCairn/housecairn): the web application, to install first.
- [home-assistant-addons](https://github.com/HouseCairn/home-assistant-addons): HouseCairn as a Home Assistant app (add-on).
- [home-assistant-housecairn](https://github.com/HouseCairn/home-assistant-housecairn): the Home Assistant integration (HACS).
- [housecairn-mobile](https://github.com/HouseCairn/housecairn-mobile): the phone app for iOS and Android, iPhone beta on TestFlight, not on the stores yet.
- [website](https://github.com/HouseCairn/website): the site <https://housecairn.app> (this repository).

Website: <https://housecairn.app>. Documentation, in English and French:
<https://docs.housecairn.app>.


## Build and preview

Node.js 22.23.4 or newer (CI uses Node 24).

```sh
npm ci              # exact versions from package-lock.json
npm run build       # checks the design tokens, then writes the static site to dist/
npm run preview     # serves dist/ on http://localhost:4321
npm run check       # strict-CSP output, no JavaScript, weight budget
npm run lighthouse  # Lighthouse, home, privacy and terms in both languages, mobile and desktop
```

Set `ASTRO_TELEMETRY_DISABLED=1` to turn off Astro's own build telemetry. `npm run
lighthouse` needs Chrome (found automatically, or set `CHROME_PATH`).

## Structure

| Path | Content |
| --- | --- |
| `src/i18n/ui.ts` | All page text, English and French, same keys, except the legal pages |
| `src/i18n/legal.ts` | Privacy policy and terms of use, English and French, and `LEGAL`: the controller, the contact address and the hosting provider, read from the build environment, and the date of the last change |
| `src/components/Home.astro`, `Roadmap.astro`, `Steps.astro`, `Video.astro`, `Legal.astro` | Page bodies, shared by both languages |
| `src/components/Shot.astro` | A screenshot in a browser or phone frame: AVIF and WebP, declared dimensions |
| `src/assets/app/` | Real application screenshots, English and French |
| `src/styles/` | `tokens.css` (generated), `font.css`, `global.css` |
| `design/tokens.json` | Copy of the application's design tokens |
| `src/pages/` | Routes: `/`, `/roadmap/`, `/video/`, `/privacy/`, `/terms/`, the same under `/fr/`, and `/404.html` |
| `public/media/` | The video tour: one MP4 narrated in English, its English and French WebVTT subtitles, and its poster |
| `public/` | Logo, favicons, Open Graph images, `robots.txt` |
| `scripts/` | Tokens, checks, Lighthouse, Open Graph images |

## Rules for the content

- **Only what exists.** Every feature named on the site exists on the `main` branch of
  the application; check its code or documentation before adding one. Integrations carry
  their real state (available, partial, planned). Released versions are in beta, and the
  latest final release is still 0.7.0: the site says so.
- **One message.** The headline, the paragraph and the examples of the first section are
  those of the [message](https://docs.housecairn.app/developer/message/) of the
  application's documentation; change them there first.
- **Real screenshots only.** Nothing is drawn or simulated. Screenshots use the fictional
  demo home of the application, in the page's language.
- **Same colours as the application.** `npm run tokens` writes `src/styles/tokens.css` from
  `design/tokens.json`, a copy of the application's file. The build fails if the CSS is out
  of date, and CI fails if the copy differs from the application's `main`.

## Privacy policy and terms of use

`/privacy/` and `/terms/` (and their French pages) cover the mobile app and household sync on the
hosted relay. They are the pages the subscription screen of the app and the listings of the
stores link to. Every statement comes from the `main` branch of
[housecairn-mobile](https://github.com/HouseCairn/housecairn-mobile) (`docs/threat-model.md`,
`docs/protocol.md`, `docs/adr/0005-relay-server.md`, `docs/adr/0006-subscription.md`) and of
[housecairn-relay](https://github.com/HouseCairn/housecairn-relay) (`docs/subscription.md` and
the code). A change there that alters what is processed, by whom or for how long is followed by
a change of these pages and of their date (`LEGAL.updated`).

The identity of the controller, the contact address and the name of the hosting provider are
never written in the repository. The build reads them from three environment variables, in
`LEGAL` (`src/i18n/legal.ts`), used by both pages in both languages:

| Variable | Content | Placeholder when it is missing |
| --- | --- | --- |
| `LEGAL_CONTROLLER_NAME` | Name of the controller, who provides the hosted service | `[CONTROLLER_NAME]` |
| `LEGAL_CONTACT_EMAIL` | Contact address for data requests, also the `mailto:` link | `[CONTACT_EMAIL]` |
| `LEGAL_HOSTING_PROVIDER` | Name of the provider that hosts the relay, its backups and the push gateway | `[HOSTING_PROVIDER]` |

The maintainer sets them as repository variables of GitHub Actions (Settings, Secrets and
variables, Actions, Variables; variables, not secrets, since they are published on the pages),
and `.github/workflows/pages.yml` passes them to the build through `env:`. A local build or the
CI of a pull request without them shows the placeholders. The Pages workflow sets
`LEGAL_REQUIRED=1`: if one variable is missing, the build fails with the list of the missing
ones, so the pages are never published with a placeholder. A contact address that is not an
e-mail address, or a value with a control character, fails every build. Astro escapes the
values in the HTML, and the address is percent-encoded in its `mailto:` link.

```sh
LEGAL_CONTROLLER_NAME="Jane Doe" LEGAL_CONTACT_EMAIL="privacy@example.com" \
LEGAL_HOSTING_PROVIDER="Example Hosting" npm run build
```

## Application screenshots

1. Run a local instance of the application (its `CONTRIBUTING.md`, Local development).
2. Create two accounts, then add the demo home to each:
   `manage.py load_demo_data --owner <e-mail> --language en`, and the same with `fr`.
3. Sign in with each account, browser language set to match, and capture Today, Projects
   and Rooms at 390 x 844 (phone) and Today at 1280 x 800 (desktop), at device scale 2. The
   application calls them To do, Projects and Home since the new look; the file names keep
   the old words.
4. Check that nothing real is visible, then replace the files in `src/assets/app/`
   (`today-phone`, `today-desktop`, `projects-phone`, `rooms-phone`, `.en.png` and
   `.fr.png`). The build converts them to AVIF and WebP.
5. The section "How it's used" follows the two examples of the demo home (the descaling of
   the espresso machine, the bathroom project). Its phone captures (`usage-descaling-phone`,
   `usage-stock-phone`, `usage-bathroom-phone`) are taken after marking *Descaling* done
   once, so that the stock shows one filter left, marked low.

## Video tour

`/video/` and `/fr/video/` play a two-minute tour narrated in English, filmed in the demo
home of the application, in its colours and font. There is one video: the French page shows
the same file with French subtitles on by default; the English page has English and French
subtitles, both off by default. The video was filmed before the new look of the application
and shows the old screens; a line under it says so, until it is filmed again.

- `public/media/housecairn-tour.mp4`: H.264 High, 1920x1080, 30 fps, AAC 128 kb/s, CRF 25,
  `+faststart` so that playback starts before the whole file is downloaded. About 24 MB:
  GitHub warns from 50 MiB per file and blocks from 100 MiB, and a Pages site may weigh up
  to 1 GB.
- `public/media/housecairn-tour.en.vtt` and `.fr.vtt`: the subtitles, timed on the English
  voice, at most two lines of 42 characters and one to six seconds per cue. The French
  track translates what the English voice says.
- `public/media/housecairn-tour-poster.webp` (and `src/assets/tour-poster.webp` for the
  home page): a frame of the Today screen.

The player has `preload="metadata"` and never starts by itself. The home page only links to
the video page, with a lazy-loaded poster, so the video stays outside its weight budget.

## Checks in CI

`.github/workflows/ci.yml` runs on every pull request:

- the design tokens match the application's `main`;
- the build;
- `npm run check`: no inline `<style>`, no `style=` attribute, no script other than the
  JSON-LD block, no `data:` URI, no resource from another site (posters and subtitle tracks
  included), no `autoplay`, no JavaScript file, and the budget of the home page (HTML 20 KB
  and CSS 12 KB compressed, one font file of 30 KB at most);
- `npm run lighthouse`: on the home page, the privacy policy and the terms of use, 100 in SEO
  and accessibility, at least 95 in the other categories, mobile and desktop, English and
  French, at most 200 KB transferred on mobile and no JavaScript.
  A first run of the home page, not counted, warms up Chrome.

## Content Security Policy

The output works under a strict CSP: stylesheets are files (`build.inlineStylesheets:
"never"`), assets are never inlined (`vite.build.assetsInlineLimit: 0`), and the only inline
script is JSON-LD. A matching policy, for a host that lets you set headers (GitHub Pages
does not):

```
default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; media-src 'self';
base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

## Deployment

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on every push
to `main`. The custom domain `housecairn.app` is a repository setting (Settings, Pages),
not set by the workflow. The build needs the three repository variables of the legal pages
(above); without them the workflow fails and the site already online stays as it is.

## Licence

AGPL-3.0-only, like the application. HouseCairn, by Robvred.
