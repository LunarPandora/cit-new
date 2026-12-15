# Six navigation directions — rejected

**This build was rejected on 11 December 2026.** The six concepts shared one
structure: a bar, a panel of links, a hero and a card grid. The current
exploration is six complete website directions in
`docs/exploration/site/index.html`, described in `docs/NAV-EXPLORATION-V6.md`. Earlier explorations are kept as
`docs/NAV-EXPLORATION-V4.md`, `docs/NAV-EXPLORATION-V3.md`, `docs/exploration/v4.html`
and `docs/exploration/v3.html`. The text below is kept
as a record of the rejected build, not as a direction.

---

# The rejected build

Approved and built. The six concepts use the approved visual direction: paper,
warm tone, one translucent layer, rounded media, no page rules and no card
grids. Brand, labels and the accessibility contract are unchanged.

- Visual board: `docs/mac-direction-v2.jpg`.
- IA audit: `docs/ia-audit.md`.
- Accessibility contract: `docs/accessibility-contract.md`.
- Validation report: `docs/VALIDATION.md`.
- Captures: `docs/mac/impl-*.png`.

## 1. Shared rules

- Primary order: Academics, Admissions, Life at Calvin, About, News & Events,
  More to Explore.
- Calvin Research Center is third in About.
- All 16 audience destinations are reachable in every concept, through a
  disclosure. Nothing is shown all at once at rest.
- Apply, Visit and Search are reachable at every width. Contact Us is inside
  Helpful Links, which is reachable in every concept.
- Group summaries appear when a group opens.
- Duplicate labels carry their group in the accessible name.
- Every link is a placeholder. Nothing navigates.
- One focus ring: 2 px gold, 2 px offset. Every control is at least 44 × 44.

## 2. The six

| | A Quiet Portico | B Expansive Shelf | C Reading Room | D Field | E Two Layers | F Curtain |
| --- | --- | --- | --- | --- | --- | --- |
| Navigation at rest | Maroon ribbon + paper masthead | Floating pill | Place, centred wordmark, Index | Photo page + right rail | Paper bar + maroon rail | One bottom dock |
| Opening | Attached shelf | Board in flow, page moves | Paper plane | Paper panel over the photo | Drawer + separate flyout | Curtain, modal |
| Pattern | Disclosure | Disclosure | Disclosure | Disclosure / modal | Two disclosures | Modal |
| Audience entry | Ribbon disclosures | Board column | Plane utility line | Panel foot | Maroon rail | Curtain line |
| Distinctive move | Named gutter | Whole map | Contents plane | Photo rail | Two edges | Rising ladder |

### A — Quiet Portico

Two tiers. The maroon ribbon holds the four audience groups as disclosures and
Search. The paper masthead holds the logo, the six sections, Visit and Apply. A
section opens an attached shelf: a left gutter names it, its summary sits under
the name, three columns hold the links, and one photograph fills the right. The
page takes a 10% tint and stays readable. Mobile: a full-height sheet with
accordions for the sections and the audience groups.

### B — Expansive Shelf

A floating pill holds the logo, the six sections, Search, Visit, Apply and
Explore. Explore pushes the page down and opens one board: an audience column
with all 16 audience links, four section columns with all 32 links and their
summaries, and one tall photograph. Every destination is one decision away. The
board scrolls inside itself when the content is taller than the viewport.
Mobile: a two-column directory of section tiles, the selected section's links
below, and the audience groups as pills.

### C — Reading Room

A publication row: place left, wordmark centred, Search and Index right. No
section labels at rest. Index lowers a paper plane: six section names in Gotham
Narrow, the active section's summary and links beneath, and one utility line
where each audience group opens its own links. Moving across the names with the
keyboard changes the links. Mobile: a full contents list, every section and
every audience group visible, two columns of links.

### D — Field

The photograph is the page: wordmark top-left, Search top-right, headline and
actions bottom-left, and a quiet rail of six labelled tiles down the right edge.
The rail opens a paper panel with the active section's summary and links, a
switch list for the other five sections, and the four audience groups at its
foot. The rail stays visible while the panel is open. Mobile: a bottom rail and
a bottom sheet with the same content.

### E — Two Layers

A paper bar holds the six sections, Search, Visit and Apply. A maroon rail runs
down the right edge with the four audience groups set vertically. The bar opens
a drawer with a maroon section strip and the active section's links; the rail
opens its own flyout. Two menus, two edges, one institution. Mobile: a horizontal
audience rail under the header, and a sections sheet with the maroon strip.

### F — Curtain

No top bar. The wordmark sits inside the page and a floating ink dock holds
Menu, Search, Apply and Visit. Menu lifts an ink curtain from below: a stepped
ladder of six sections, the active section's summary and links beside it, one
tall image, and the four audience groups on a quiet line. The dock moves inside
the dialog, so Close is never outside a modal. Mobile: the same curtain, with
the dock sticky at the bottom.

## 3. What changed from the earlier build

- The old inset panel, maroon top rule, dark audience column, half-height band,
  image rows and 72 px strip are gone. Each concept now uses the approved
  material system.
- Primary order changed to the approved visitor-first order.
- Calvin Research Center moved to third in About.
- Audience items are exposed in all six.
- Visit is in every desktop header or dock.
- Group summaries are shown in every open surface.
- Every open surface is a named navigation landmark.
- Hero scrims were strengthened after a real-image contrast measurement failed.

## 4. Checks

`tsc --noEmit`, `eslint`, `next build`: pass.

Implementation validation: 30 axe runs (Chromium, Firefox, WebKit) with 0
violations; 12 keyboard runs with open, close, Escape and focus restore; 0
controls under 44 × 44; no horizontal scroll at 320, 390, 640, 834 or 1280;
reduced motion instant; photo contrast 6.48 to 16.08. Full detail and limits in
`docs/VALIDATION.md`.
