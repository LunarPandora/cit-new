# CIT navigation — accessibility contract

Target: **WCAG 2.2 Level AA**. This contract applies to all six directions. It
does not change their architectures. It defines how each surface behaves and
what must be true before implementation is accepted.

Nothing here is implemented. The tests below were run on a neutral fixture for
the shared pattern, not on the six designs.

---

## 1. Two interaction patterns

Use the W3C ARIA Authoring Practices **Disclosure Navigation Pattern** for
conventional menus. Do not use `role="menu"`, `menuitem` or `aria-haspopup` for
site navigation.

### Disclosure (non-modal)

Used when the page stays visible and usable around the surface.

- Trigger: `<button type="button" aria-expanded="false" aria-controls="panel-id">`.
- Panel: follows its trigger in the DOM. It has a heading that names it.
- Open: focus stays on the trigger. Tab moves into the panel.
- Close: Escape, a second press on the trigger, a pointer press outside.
- Escape returns focus to the trigger.
- Focus leaving the panel closes it, so focus is never behind an open surface.
- No focus trap.

### Modal dialog

Used only when the surface covers the page and focus behind it would be hidden.

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` the panel heading.
- Background `inert` (header, main, footer).
- Focus moves inside on open (close button, or the active section link).
- Tab and Shift+Tab stay inside.
- Escape and the close control both close.
- Focus returns to the trigger that opened it.
- The close control is inside the dialog. For F, the dock is rendered inside
  the dialog so the close control is not outside a modal.

---

## 2. Which pattern each direction uses

| Direction | Surface | Pattern | Why |
| --- | --- | --- | --- |
| A desktop | Shelf | Disclosure | Light tint, page stays legible and usable |
| A tablet / mobile | Sheet | Modal | Covers the viewport |
| B | Board | Disclosure | In normal flow; the page moves, nothing is covered |
| C | Plane | Disclosure | Page stays visible on the left |
| D desktop | Photo panel | Disclosure | Page stays visible; rail stays reachable |
| D mobile | Photo panel | Modal | Covers the viewport |
| E bar | Drawer | Disclosure | Rail stays separate and reachable |
| E rail | Flyout | Disclosure | Second layer, page visible |
| F desktop / mobile | Curtain | Modal | Covers the page; dock moves inside the dialog |

A and C used a blurred dim in the visual pass. Blur is removed: the page behind
a non-modal disclosure must stay readable if focus reaches it. A now uses a 10%
tint and C uses 8%, both with no blur.

---

## 3. Shared requirements

### Landmarks and structure

- One `<header>`, one `<main id="main">`, one `<footer>`.
- `<nav aria-label="Primary">` for the six sections.
- `<nav aria-label="Information for">` for the four audience groups.
- A skip link is the first focusable element and targets `#main`.
- One `<h1>` per page. Panel group names are `<h2>` inside the nav.
- Links use `<a href>`; only disclosure triggers are `<button>`.
- Lists use `<ul>` for link groups. No div-only menus.

### Focus

- Ring: 2 px solid `#FCAF17`, offset 2 px. It must be visible on paper, maroon
  and photography (add a 1 px dark inner ring on light photos if needed).
- `scroll-padding-top` equals the sticky header height, so focus is not hidden
  under the header.
- A surface that can cover the page closes when focus leaves it.
- After a modal closes, focus returns to its trigger, not to `<body>`.

### Targets

- Every control is at least 44 × 44 px, including the 12–13 px utility and
  ribbon labels. Hit area comes from padding, not type size.
- Inline links inside a sentence are exempt (WCAG 2.2 Target Size, inline
  exception). Do not shrink controls to match text size.

### Contrast, measured

Pairs used by the directions. Ratios computed with the WCAG relative luminance
formula; see `docs/a11y/contrast.json`.

| Pair | Ratio | AA normal text |
| --- | --- | --- |
| Ink on paper | 17.14 | pass |
| Muted on paper | 6.05 | pass |
| Muted on warm tone | 5.45 | pass |
| Maroon on paper | 10.45 | pass |
| Maroon on warm tone | 9.41 | pass |
| White on maroon | 10.81 | pass |
| White on deep maroon | 13.84 | pass |
| Maroon ink on gold | 9.48 | pass |
| Gold on maroon | 5.81 | pass |
| Gold on maroon ink | 9.48 | pass |
| **Brand grey on paper** | **3.72** | **fail** |
| White on ink | 17.74 | pass |
| White 75% on ink | 10.29 | pass |
| White 60% on ink | 7.02 | pass |
| **White 60% on maroon** | **4.50** | **borderline fail** |
| White 72% on maroon | 6.00 | pass |
| Navy on paper | 8.56 | pass |
| White on navy | 8.86 | pass |

Rules that follow:

1. Brand grey `#808285` is for non-text only (rules, icons, large surfaces). It
   passes the 3:1 UI threshold but fails 4.5:1 for text. Use muted `#5A616B`
   for small grey text.
2. On maroon, normal text uses white at 72% or more. 60% is allowed only for
   large text (22 px bold in the E strip); E now uses 72%.
3. Text over photography needs a fixed scrim. Measure the brightest area of the
   photo; the gradients in D and F are a starting point, not proof.

### Motion

- One easing curve per direction, 200–400 ms. No parallax, no looping motion.
- `prefers-reduced-motion: reduce` removes travel and fade. State changes stay
  instant and visible.
- Nothing auto-plays or auto-opens.

### Zoom and reflow

- At 320 CSS px (400% zoom on a 1280 window) there is no horizontal scroll.
- At 200% text size, labels wrap and no control clips.
- The lab renders in a scaled 1280 canvas. Zoom tests on the lab stage are not
  valid; test the standalone page.

### Screen reader

- `aria-expanded` announces open and closed on the trigger.
- Each panel is named by its heading.
- Duplicate labels carry their group: "Admissions · Tuition & Scholarships"
  and "Parents · Tuition & Scholarships".
- No hover-only content. Everything shown on hover is also shown on focus.
- Search is a labelled control: visible "Search" at desktop, `aria-label` at
  mobile.

---

## 4. Per-direction acceptance criteria

**A — Quiet Portico**
- Ribbon audience labels become disclosures, or one "Information for" panel
  holds all four groups. The 16 audience items are reachable.
- Ribbon items have 44 px hit areas (the ribbon is 44 px tall; padding is
  vertical only).
- Shelf is a disclosure; 10% tint, no blur; closes on focus-out and Escape.
- The header stays above the tint and keeps its focus ring visible.

**B — Expansive Shelf**
- The board follows the Explore button in the DOM, or focus moves to the board
  heading on open. Tab must not skip the board.
- No focus trap. Escape closes and returns focus to Explore.
- The push-down must not move the focused element out of view.

**C — Reading Room**
- The Index button stays visible above the plane at every width.
- No blur; plane is a disclosure; closes on focus-out and Escape.
- The four audience labels become disclosures with their 16 items.
- Names change on hover **and** focus, never hover only.

**D — Field**
- Rail tiles are 44 × 44 minimum; the label is part of the link name.
- Panel is a disclosure on desktop, a modal on mobile.
- Labels over photography are measured against the darkest and lightest areas;
  add a local scrim if any label drops below 4.5:1.
- The rail stays reachable while the desktop panel is open.

**E — Two Layers**
- Two independent disclosures. Each trigger has its own `aria-expanded` and
  `aria-controls`.
- Vertical labels keep horizontal text in the DOM; `writing-mode` is visual only.
- The flyout closes on focus-out; the rail stays visible.
- Strip text uses white 72% on maroon.

**F — Curtain**
- Curtain is a modal dialog; the dock is inside it so Close is never outside.
- Focus moves to the active section link on open.
- Trap, Escape, dock close, focus returns to the dock trigger.
- Add the four audience groups, or journey 6 and 7 fail.

---

## 5. Validation performed

Environment: Chromium 1148 through Playwright, macOS, 1280 × 900 and 390 × 800.
Fixture: `docs/a11y/nav-pattern.html`. Runner: `docs/a11y/test-nav-pattern.js`.
Result file: `docs/a11y/results.json`.

| Check | Result |
| --- | --- |
| axe-core, closed page, WCAG 2.0/2.1/2.2 A and AA | 0 violations |
| axe-core, dialog open | 0 violations |
| Tab order: skip link, brand, About | pass |
| Keyboard reaches the About trigger | pass |
| Enter opens the panel | pass |
| Focus stays on the trigger after open | pass |
| Next Tab enters the panel at its first link | pass |
| Focus ring is 2 px and visible | pass |
| Escape closes and restores focus to the trigger | pass |
| Open panel does not cover its trigger | pass |
| All visible controls are at least 44 × 44 | pass |
| Panel closes when focus leaves it | pass |
| Outside click closes the panel | pass |
| Dialog: focus inside, `aria-modal`, background inert | pass |
| Tab trapped inside the open sheet (24 presses) | pass |
| Escape closes the sheet, restores focus, clears inert | pass |
| 320 px viewport has no horizontal scroll | pass |
| Reduced motion removes the transition | pass |
| Accessibility tree: two named navigations, one main | pass |

**19 of 19 checks pass.** This proves the pattern, not the six directions.

### Implementation results (11 December 2026)

The six concepts were then tested as built. Full detail: `docs/VALIDATION.md`.

- axe-core: 30 runs (Chromium, Firefox, WebKit), **0 violations**.
- Keyboard: 12 of 12 open, close with Escape, and restore focus.
- Targets: **0 controls under 44 × 44** in 12 runs.
- 320, 390, 640, 834 and 1280: no horizontal scroll.
- Reduced motion: shelf visible in 36 ms, no transition.
- Photo-backed text, measured from rendered pixels: B 8.19, D 6.48, F 12.58
  for the h1; the ledes are 15.33, 15.89 and 16.08. The first measurement
  failed (2.01 to 2.61), and the hero scrims were strengthened.
- Landmarks: every concept exposes a named Primary navigation when open; B also
exposes Information for, and A and E name their audience panels.

Contrast: 16 of 18 pairs pass AA for normal text. Two do not: brand grey on
paper (3.72) and white 60% on maroon (4.50). The contract restricts grey to
non-text and raises the maroon labels to 72% (6.00).

---

## 6. Known limits

- No real screen reader was run. The accessibility tree was inspected, but
  VoiceOver and NVDA were not. Announcements and reading order are unverified.
- WebKit automation is not Safari. Safari's reader mode, extensions and system
  settings were not tested.
- Text-only 200% zoom was not tested. Reflow at 320 and 640 was.
- Photo contrast was measured at the text box of three heroes, not across every
  image and every viewport. A new photograph needs a new measurement.
- Hover/focus parity is specified, not measured on every control.
- Touch behaviour was not tested on a real device.
- B's board scrolls inside itself at 1280, because 48 destinations at 44 px do
  not fit in 600 px. The macOS scrollbar is an overlay and may be invisible.
- Automated tools found no WCAG A/AA violations. That is not proof of
  usability, and it does not replace manual testing.

These limits must be closed before the final prototype is accepted.
