# Research prototype: implementation handover

Date: 12 December 2026. Status: **built locally. Not deployed. Not production.
The study has not run. D11 is still open.**

Approval: the controlled research prototype only, per the authorization of
12 December 2026. This note records what is built, what is not, and what still
blocks a faithful task run.

It does not change `docs/EXPERIENCE-DIRECTION.md`, `docs/PILOT-PLAN.md` or any
approved decision.

---

## 1. Routes implemented

Twelve destination routes and two find surfaces. One destination route is
dynamic: `/study/[programme]`, with nine programme instances.

| Route | Page | Record | Status |
| --- | --- | --- | --- |
| `/` | Home page, both D11 variants | none | Built |
| `/costs` | Tuition & Scholarships | `costs` | Built |
| `/study` | Explore Study Programs | `study` | Built |
| `/study/[programme]` | Programme sheet, 9 instances | no record | Built |
| `/life` | Life at Calvin | `life` | Built |
| `/life/dormitory` | Dormitory Life | `dormitory` | Built |
| `/life/spiritual` | Spiritual Life | `spiritual` | Built |
| `/visit` | Schedule a Visit | `visit` | Built |
| `/parents` | What Parents Need to Know | `parents` | Built |
| `/research` | Calvin Research Center | `research` | Built |
| `/apply` | How to Apply | `apply` | Built |
| `/connect` | Contact Us | `connect` | Built |
| `/directory` | Every page | derived | Built |
| `/search` | Search | derived | Built |

Paths are the canonical paths in `data/content-model.ts`. No path has a
trailing slash. No path was renamed or nested. The earlier navigation lab
stays at `/lab`. The hero study is separate: `/hero-study?direction=a|b|c`
renders three opening directions for review. It is not a destination route.

The nine programme slugs are `ibda`, `cds`, `ires`, `cfp`, `bms`, `scce`, `asd`,
`dbi` and `emi`. Each one renders `/study/<slug>`.

---

## 2. Home page

The page keeps the approved six-part order and the continuous reading line.

1. **Place and name.** One wide photograph of the Menara Calvin forecourt. The
   approved D16 wording follows on paper. No programme count. No sentence calls
   CIT a "university".
2. **What CIT holds to.** The motto in large type, then the four statements in
   CIT's words, on ruled lines.
3. **How learning works.** The curriculum sentence, a ruled evidence list and
   one laboratory photograph. The 88.8% figure does not appear.
4. **Life here.** One full-bleed community photograph, then three ruled links to
   Life at Calvin, Dormitory Life and Spiritual Life.
5. **What brings you here.** The transition line, the exact question, the
   starting-point list and the neutral task line, all on the maroon field.
6. **Recent stories, next step.** Three dated news titles, a source line, and a
   closing sentence with three prose links.

No text is set on a photograph. Every photograph has a factual caption. No
caption names a person.

### D11 comparison

| Variant | Address | Starting points |
| --- | --- | --- |
| A | `/?variant=a` (default) | Four audience groups |
| B | `/?variant=b` | Six visitor reasons |

The prototype bar above the header carries the switch. The bar is test chrome,
not part of the design.

Only the starting-point list and its panel change. The six parts, the copy, the
type, the colour, the photographs, the header, the footer, the task line and the
panel behaviour are identical. The type sizes descend in both variants; the
six-line list is taller.

Part 5 uses a vertical tablist. Arrow keys, Home and End move the selection.
Escape closes the panel. "Change starting point" closes the panel and returns
focus to the selected line. The neutral line is: "In a hurry: Costs · Visit ·
Apply · Contact. Or see every page."

The closed state says "Choose a line." It does not tell the participant that
nothing is hidden. That wording would bias Task 6.

---

## 3. Supporting pages

The pages share one shell: prototype bar, header, skip link, one `h1`, the
record summary as standfirst, the footer. Their bodies differ so the pages do
not read as one repeated template.

| Page | Composition | One action | Labelled gap or fixture |
| --- | --- | --- | --- |
| `/costs` | Coverage list, then the figure blocks | How to apply | V3, V4, payment and referral |
| `/study` | Curriculum sentence, two faculty lists | What it costs | V1, no printed count |
| `/study/[programme]` | Code line, concentrations, the rest of the sheet | How to apply | D-2, F2 |
| `/life` | One community photograph, three sections | Arrange a visit | V2, V10 |
| `/life/dormitory` | Three published facts | Arrange a visit | V2, room rules |
| `/life/spiritual` | One description of the weekly meeting | Life at Calvin | Chapel times |
| `/visit` | Address, contact route, forecourt photograph | Contact admissions | D-1 |
| `/research` | Three figures, five groups, the fellowship | Study at CIT | No 88.8% |
| `/parents` | Four link rows that own their facts | How to apply | V10, F3 |
| `/apply` | Three routes to start | Open the application form | V5 |
| `/connect` | Contact channels, address, office list | Schedule a visit | V11 |

`/visit` does not take a booking. It states the published contact route and
links to `/connect`. `/connect` prints the published contact details as text.
The prototype sends no message.

`/life` and `/visit` reuse a homepage photograph. No supporting page adds a new
photograph.

---

## 4. Directory and search

`/directory` lists the ten built content pages in A–Z order. It has one `h1`,
one list, no groups and no icons. It does not depend on a starting point.

`/search` indexes the same ten pages. The index carries the canonical title,
the approved aliases and a small set of approved labels: for example "Costs",
"Connect", "Parents" and "Dormitory". The input filters live. The page shows a
result count and an empty state. It has no ranking and no audience filter.

Both surfaces are filtered to the pages that exist (fixture F1). `/about` and
`/news` are linkable records, but they are not built, so they do not appear.
No link in the prototype points at them. Task 8 works in both directions:

- Directory: "How to Apply" opens `/apply`.
- Search: "connect" or "contact" opens `/connect`.

---

## 5. Gaps, fixtures and photography

| Item | What it blocks | What the prototype shows |
| --- | --- | --- |
| V1 programme count | `/study`, directory and search summaries | The list, no printed total |
| V2 dormitory location | `/life`, `/life/dormitory` | The requirement and the 24×7 guard note, no place |
| V3 tuition figures | `/costs` | A labelled tuition block |
| V4 scholarships | `/costs` | The scholarship block, no amounts |
| V5 documents and dates | `/apply` | The rolling-admission route, labelled gap |
| V10 student care | `/parents` | One labelled care gap |
| V11 office names | `/connect` | The published titles, no expansion |
| V12 88.8% source | Not used | The figure does not appear |
| D-1 visit times and route | `/visit`, Task 5 | The published contact route, labelled |
| D-2 concentrations | `/study/[programme]`, Task 3 | A labelled gap, no example |
| P1–P7 photography consent | All photographs | Public captions; consent is tracked here, not in the interface |

Fixtures:

| # | Fixture | Where |
| --- | --- | --- |
| F1 | Directory and search filtered to built pages | `/directory`, `/search` |
| F2 | Programme sheet with a gap block | `/study/[programme]` |
| F3 | `/parents` as a link page | `/parents` |
| F4 | One action per page | All pages |

Photographs used: the four held files in `public/photos/` and two real tower
files copied from `docs/exploration/site/img/`. All are CIT files. The
prototype is for internal review only. Consent for publication is not on file;
this note, not the interface, records that. No generated image, stock image,
programme illustration, BSD render or
unlabelled architectural render is used.

No content record or canonical destination was changed. The prototype reads
`data/content-model.ts` and `data/page.ts`. It adds `data/prototype.ts` for
selection and structure only.

---

## 6. Responsive check

Checked in Chromium at 1440 × 1000, 834 × 1000 and 390 × 844. Checked 320 × 700
for overflow only.

| Width | Result |
| --- | --- |
| 1440 | One reading column, margin notes, no horizontal scroll |
| 834 | Reflowed, header shortcuts visible, no horizontal scroll |
| 390 | Logo, Apply, Search and Menu fit on one row; no horizontal scroll |
| 320 | Header wraps to two rows; no horizontal scroll |

At 390 the Menu's first group is Costs, Visit, Contact, then Every page. Apply
and Search stay in the header. That gives two taps for Costs and the directory,
and one tap for Search.

The preview browser was hidden during part of the check. Some captures were
still frames. The layout measurements came from the live DOM, not only from the
captures.

---

## 7. Accessibility check

Automated: axe-core, WCAG 2.0/2.1/2.2 A and AA, injected into the running page.

| Surface | Width | Result |
| --- | --- | --- |
| Home A, closed | 1440 | 0 violations |
| Home A, panel open | 1440 | 0 violations |
| Home A, panel open | 390 | 0 violations |
| Home A, Menu open | 390 | 0 violations |
| `/costs` | 1440 | 0 violations |
| `/study` | 1440 | 0 violations |
| `/study/cds` | 1440 | 0 violations |
| `/directory` | 1440 | 0 violations |
| `/search?q=connect` | 1440 | 0 violations |
| `/parents` | 1440 | 0 violations |
| `/connect` | 1440 | 0 violations |

Manual checks: one `h1` per page, one header, one main, one footer, a named
shortcuts navigation, a skip link first, 44 px header and action targets, a
2 px gold focus ring, and no text on photography.

Tested with scripted events: Menu Escape closes the panel and returns focus to
the trigger. Part 5 Escape closes the panel and returns focus to the selected
line. Arrow Down moves the selection and the focus. The panel opens and closes
with the expected state.

Not tested: a real screen reader, real touch input, or a complete Tab pass with
a visible browser window. The preview browser was hidden, so real pointer and
Tab presses were not reliable. These remain open before the pilot.

---

## 8. Checks run

| Check | Command | Result |
| --- | --- | --- |
| Type check | `npx tsc --noEmit` | Pass |
| Lint, changed source | `npx eslint app components data lib` | Pass |
| Build | `npm run build` | Pass, 28 pages |
| Route smoke test | `curl` on 24 URLs | All 200 |
| Axe | 11 runs | 0 violations |

The whole-repository `npm run lint` still reports `require()` errors in the
existing `docs/a11y/*.js` scripts. Those files were not changed. They are not
part of the prototype build.

No test suite exists in this project. No test was added. The checks above are
the automated floor.

---

## 9. What prevents a faithful task run

| Task | State | Blocker |
| --- | --- | --- |
| 1. Identity | Runnable | None |
| 2. Yearly cost | Runnable as a labelled gap | V3 and V4. 10.3 allows a labelled placeholder. |
| 3. Programme and concentration | Route only | D-2. The sheet cannot name one accurate concentration. |
| 4. Life, chapel, dormitory | Runnable | V2 for location only; the requirement is present |
| 5. Arrange a visit | Route only | D-1. The contact route is stated, but CIT has not confirmed it as the booking route. |
| 6. Another audience | Runnable with one ruling | Parent group uses `/research`, which is not strict (O-4) |
| 7. 390 px: Costs, Search, directory | Runnable | None |
| 8. Directory and search | Runnable | None |

The parent Task 6 target is not strict. `/research` is open to parents. The
other three groups have a strict target: future student → `/parents`, current
student → `/research`, institutional → `/life/dormitory`.

Photography consent (P1–P7) is still open. The prototype is for internal review
only.

The prototype bar is visible to participants. It labels the build and switches
the variant. It is not part of the design. The moderator should record that it
was present.

---

## 10. Files

Added:

- `data/prototype.ts`
- `components/home/HomePage.tsx`
- `components/home/StartingPoints.tsx`
- `components/site/PrototypeBar.tsx`
- `components/site/SiteHeader.tsx`
- `components/site/SiteFooter.tsx`
- `components/site/PageShell.tsx`
- `components/site/ActionLink.tsx`
- `components/site/Notes.tsx`
- `components/search/SearchClient.tsx`
- `app/costs/page.tsx`
- `app/study/page.tsx`
- `app/study/[programme]/page.tsx`
- `app/life/page.tsx`
- `app/life/dormitory/page.tsx`
- `app/life/spiritual/page.tsx`
- `app/visit/page.tsx`
- `app/parents/page.tsx`
- `app/research/page.tsx`
- `app/apply/page.tsx`
- `app/connect/page.tsx`
- `app/directory/page.tsx`
- `app/search/page.tsx`
- `app/lab/page.tsx`
- `public/photos/menara-calvin.jpg`
- `public/photos/menara-calvin-steps.jpg`

Changed:

- `app/page.tsx` (now the prototype home page)
- `app/layout.tsx` (metadata and paper background)
- `app/globals.css` (shell, margin note, focus ring, paper background)

The earlier lab components are unchanged. The lab is at `/lab`.

---

## 11. Boundary

This build does not do any of the following:

- Deploy, publish or open a public URL.
- Change production routes or content records.
- Add a CMS, a database, analytics, cookies or personalization.
- Run the pilot or the twenty-person study.
- Close D11 or favour four over six.
- Fill V1–V12, D-1, D-2 or P1–P7 with a placeholder fact.
- Claim that the direction works.

The next step is a pilot of the procedure, then the twenty-person study, as
`docs/PILOT-PLAN.md` sets out. Both need their own approval.
