# CIT — six complete website directions

Status: exploration only. Production code is untouched.

Open `docs/exploration/site/index.html` on the local server:
`python3 -m http.server 4188` in `cit-nav-lab`, then
`http://127.0.0.1:4188/docs/exploration/site/index.html`.

Each direction is a complete page, not a navbar on a template: header, navigation
in two states, a representative page with real CIT content, a footer, and a mobile
layout. Captures: `docs/exploration/shots-site/`.

## Brand resources used, and where

| Resource | File | Use |
| --- | --- | --- |
| Logo, colour | `assets/brand/cit-logo-color.png` | Paper and light grounds, 150–218 px |
| Logo, white | `assets/brand/cit-logo-white.png` | Maroon (01) and ink (06) grounds |
| Design guide | `CIT-Style-and-content/Design Guide/DesignGuide 2025.pptx` | Colours, logo minimum width, Gotham, "avoid rounded square elements" |
| Typography | `public/fonts/Gotham ScreenSmart`, `public/fonts/Gotham Narrow` | Book 400, Medium 500, Bold 700, Black 800. No other family |
| Colour tokens | `css/lab.css` (`:root`), guide | Maroon `#800507`, gold `#FCAF17`, grey `#808285`, ink, paper; guide blue `#0F4C81` named, not used as a field |
| Navigation | `cit-nav-lab/data/navigation.ts` | 6 sections, 32 section links, 4 audience groups, 16 links; unchanged |
| Content | `cit-nav-lab/data/page.ts`, `calvin.ac.id`, `apply.calvin.ac.id` | Programmes, motto, four charges, founder, CRC, 88.8%, BSD plan, address, contacts |
| Photography | `Gambar Gedung RMCI-CIT`, `assets/photos`, CIT admissions site | Tower, grounds, campus life, MoU, BSD land and renders, programme images |

Not used: the AI-generated image in the building folder, stock photography, any
new font, any invented claim.

## The six directions

**01 The Threshold — invitation.** Maroon field, paper type, gold hairlines.
Navigation asks what brings you here; six reasons open the pages each reason needs.
The page is a letter: four ways in, nine programmes with a preview plate, the
founder, four charges, the future campus.

**02 The Term — time.** Paper, full-width rules, dates in Gotham Narrow, a year
ruler. The ruler filters the page and the agenda. The record, a contact strip, and
the long view. The date in the hero is the real date.

**03 The Grounds — place.** An architectural survey: site paper, dimension rails,
large building photographs. The navigation is a plan of six grounds. The page
covers Menara Calvin today, the 44.4k sqm BSD campus, and the rooms that carry the
curriculum.

**04 The Catalogue — document.** A book: folio rail, running head, one measure of
Gotham Narrow, marginal notes, numbered plates. The navigation is a contents
spread. Six chapters, from the programme table to the dated record.

**05 The Question — query.** A reference index: one large question, everything else
small, dense and alphabetical. Typing fades every destination that does not match.
No images are used for navigation.

**06 The Web — relation.** A night map: ink ground, gold lines, white type. The
navigation is a graph of six anchors joined by relations. The page shows the
anchors, their connections, and a student's route through them.

## Shared behaviour

- Navigation opens as a full surface in every direction; the page behind is locked;
  Escape closes; focus returns to the opener.
- Keyboard: every control is a button, a link or the input. Focus is visible in gold.
- The plan zones and the map nodes work with Enter and Space.
- Reduced motion is respected.
- All links are placeholders. Nothing navigates.

## Checks

- Chromium at 1440, 768 and 390 wide: no horizontal overflow on any of the seven
  pages.
- No JavaScript error, no failed request, no 404 on any page at any of the widths.
- Every navigation surface opened and closed in the test run; every filter and the
  plan/map selection exercised.
- Screens reviewed for each direction, at desktop and mobile.

## Limits

Screen-reader naming is written but not tested with a reader. No accessibility
audit, no contrast measurement, no real device test. Content is a selection, not
the whole site. Forms and links are not wired. The six pages are one representative
page each, not a full information architecture.

Next step (started 12 December 2026): The Threshold is developed into a seven-page
site at `docs/exploration/threshold/`. The other five directions are unchanged.
See `docs/THRESHOLD.md`.
