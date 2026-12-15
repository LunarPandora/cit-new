# Implementation validation — six navigation concepts

Date: 11 December 2026. Scope: the six implemented concepts in
`components/concepts/`, at 1280 × 720 and 390 × 740, plus 320 and 640 widths.

This report covers the implementations, not the earlier fixture. The fixture
result (19/19) is in `docs/a11y/results.json` and is not repeated here.

---

## 1. Environment

| | |
| --- | --- |
| Chromium | 1161, Playwright 1.51 |
| Firefox | 1475, Playwright 1.51 |
| WebKit | 2140, Playwright 1.51 |
| Machine | macOS, 2× device scale for captures |
| Lab | `next dev` on `localhost:3000` |
| Tool | `axe-core` from the project's `node_modules` |

The lab renders each concept in a 1280 × 720 or 390 × 740 stage. The stage
carries `data-vp`, and the concepts' compact variants follow that attribute, so
the mobile layout is the real mobile layout. Two things do not follow the stage:
`vw` units use the browser window, and the 320/640 runs therefore set the
browser viewport to the tested width as well.

---

## 2. Automated accessibility

axe-core, WCAG 2.0/2.1/2.2 A and AA tags, run on the stage element.

| Concept | Closed | Open | Firefox | WebKit |
| --- | --- | --- | --- | --- |
| A Quiet Portico | 0 | 0 | 0 | 0 |
| B Expansive Shelf | 0 | 0 | 0 | 0 |
| C Reading Room | 0 | 0 | 0 | 0 |
| D Field | 0 | 0 | 0 | 0 |
| E Two Layers | 0 | 0 | 0 | 0 |
| F Curtain | 0 | 0 | 0 | 0 |

30 runs, 0 violations. The only earlier violation was B's 28 px board links;
the board now uses 44 px rows.

`color-contrast` is reported as *incomplete* on photo-backed text in some runs,
because axe cannot sample a photograph. Section 6 measures those pairs directly.

---

## 3. Keyboard

Each concept was opened with the keyboard (focus the trigger, press Enter), then
tested for: focus position after open, Tab into the panel, Escape, and focus
restoration.

| Concept | Opens | Focus after open | Tab reaches panel | Escape closes | Focus returns to trigger |
| --- | --- | --- | --- | --- | --- |
| A desktop | yes | trigger | 7 presses | yes | trigger |
| A mobile | yes | close button | 1 | yes | menu button |
| B desktop | yes | trigger | 1 | yes | Explore |
| B mobile | yes | close button | 1 | yes | Explore |
| C desktop | yes | trigger | 1 | yes | Index |
| C mobile | yes | close button | 1 | yes | Index |
| D desktop | yes | trigger | 6 | yes | rail tile |
| D mobile | yes | close button | 1 | yes | rail tile |
| E desktop | yes | trigger | 8 | yes | section trigger |
| E mobile | yes | close button | 1 | yes | menu button |
| F desktop | yes | active section | 1 | yes | dock Menu |
| F mobile | yes | active section | 1 | yes | dock Menu |

12 of 12 open, close and restore focus. A, D and E need several Tab presses
because their panels follow the whole navigation group, not each trigger; this
is the shared-panel form of the disclosure pattern.

---

## 4. Target size

Every visible button and link in the stage was measured at layout size, not
scaled size. Inline links inside a sentence are exempt.

- 12 runs (6 concepts × desktop and mobile): **0 controls under 44 × 44**.
- Fixed during this pass: `BrandButton` (37 → 44), the wordmark link (34 → 44),
  footer utility links (20 → 44), B's board rows (28 → 44), D's panel rows
  (40 → 44), A's Visit link (30 → 44 wide).

---

## 5. Responsive and zoom

| Width | Result |
| --- | --- |
| 320 | No horizontal scroll in any concept (stage and scroll container both 0). |
| 390 | No horizontal scroll. |
| 640 (200% of 1280) | No stage scroll. Four concepts clip 20 px of decorative overflow inside the stage, which has `overflow-x: hidden`; no text or control is cut. |
| 834 | No horizontal scroll. |
| 1280 | No horizontal scroll. |

The 320 and 640 runs set the browser viewport to that width, so `vw`-based type
uses the correct scale. Screenshots: `docs/mac/impl-<concept>-320.png` and
`-640.png`.

---

## 6. Contrast over real images

Method: hide the text, screenshot its exact box, read every pixel with `sharp`,
take the brightest background pixel, and compute the WCAG ratio against the text
colour. This measures the rendered photograph plus its scrim, not an estimate.

| Concept | Element | Ratio | AA |
| --- | --- | --- | --- |
| B | h1, white | 8.19 | pass |
| B | lede, white 85% | 15.33 | pass |
| D | h1, white | 6.48 | pass |
| D | lede, white 85% | 15.89 | pass |
| F | h1, white | 12.58 | pass |
| F | lede, white 85% | 16.08 | pass |

The first measurement failed: B 2.61, D 2.01, F 2.52. The bottom gradients were
too weak where the text sits. A second, stronger bottom scrim was added to each
hero, and the numbers above are the re-measurement. A, C and E put their h1 on
paper, so they are not in this table.

---

## 7. Reduced motion

With `prefers-reduced-motion: reduce`, A's shelf became visible in **36 ms** after
the trigger press. The transition duration is 0 in every concept, so the state
change is instant and still visible.

---

## 8. Accessibility tree

Chromium's full AX tree, menu open:

| Concept | Landmarks |
| --- | --- |
| A | Primary |
| B | Primary, Information for |
| C | Primary |
| D | Primary |
| E | Primary |
| F | Primary |

C, D and F had no navigation landmark before this pass; each open surface is now
a named navigation. A's audience panel and E's flyout are named "Information
for". The trigger's `aria-expanded` state is set in every concept and was
confirmed by the keyboard runs.

---

## 9. Cross-browser

Firefox 1475 and WebKit 2140: all six concepts open, close with Escape, and
report **0 axe violations**. No page errors in either browser.

---

## 10. What is still not tested

- **No real screen reader.** The accessibility tree was inspected, but VoiceOver
  and NVDA were not run. Announcements, reading order and verbosity are unverified.
- **No real device.** Touch, iOS Safari and Android Chrome were not tested.
- **No text-only 200% zoom.** Reflow at 320 and 640 was tested; browser text
  scaling was not.
- **Photo contrast is sampled at the text box**, not across every image and every
  viewport. The scrim is fixed, so the result should hold, but a new photograph
  needs a new measurement.
- **B's board scrolls internally** at 1280 (about 100 px) because 48 destinations
  at 44 px do not fit in 600 px. The scrollbar is an overlay on macOS and may be
  invisible to some users.
- **The lab is a simulation.** `vw` units and the 320/640 runs needed a viewport
  override; a production page should be tested again at real widths.
- **No Safari manual run.** WebKit automation is not Safari, and it does not
  include Safari's reader mode, extensions or system settings.

These limits must be closed before final acceptance.

---

## 11. Evidence

- `docs/mac/impl-<concept>-<desktop|mobile>-<closed|open>.png` — 24 captures.
- `docs/mac/impl-<concept>-<320|640>.png` — 12 width captures.
- `docs/a11y/implementation-results.json` — axe, targets, keyboard, console.
- `docs/a11y/validation.json` — widths, reduced motion, AX tree, photo contrast,
  Firefox and WebKit.
