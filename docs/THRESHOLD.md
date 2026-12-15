# The Threshold — developed website

Status: developed concept inside the lab. No production code is changed, and the
live CIT website is untouched. The other five directions are not modified.

Open it on the local server:

```
cd cit-nav-lab && python3 -m http.server 4188 --bind 127.0.0.1
```

Then `http://127.0.0.1:4188/docs/exploration/threshold/index.html`.

This file replaces the earlier Stage 1 record. The seven-page build described
there has been developed into the site below; `docs/exploration/site/01.html`
stays as the record of the first premise and is unchanged.

---

## 1. The navigation philosophy, and how it works

The site does not begin with its own structure. It begins with one question:

> **What brings you here?**

Six answers are the primary navigation. They are not a section list in
disguise, and they are not a menu with decoration under it:

| Reason | What it opens |
| --- | --- |
| To study | Programmes, the curriculum, faculty, other programmes, research |
| To know what it costs | Tuition, scholarships, payment, referral, parents |
| To live here | Student Life, Dormitory Life, Spiritual Life, Student Care, Career & Calling, Campus Spaces |
| To apply | How to apply, requirements, FAQ, apply now |
| To visit | Campus today, the spaces, the future campus, arranging a visit |
| To understand CIT | Brief, vision, faith, RLAC, research, news, the future |

The reasons were chosen from the 48 real CIT labels and from what the five
testers tried to do. The institution keeps its own vocabulary **inside** each
reason: "Explore Study Programs", "Tuition & Scholarships", "Dormitory Life",
"Statement of Faith" and the rest are all present, with their CIT names. Nothing
was renamed. The familiar labels sit one step below the visitor's reason, not
one level above it.

**How the question is introduced.** On the home page the question is the page.
It is not a modal, a banner or a strip under a hero: the h1 is the question, set
large in Gotham Bold on the maroon field, and the six reasons hang on a list
beside it. On every inner page the same question sits behind the "Reasons"
control in the masthead.

**How a choice reveals destinations.** Each reason opens a panel of four to
eight named destinations, a one-sentence note, and one primary action ("Open the
study page"). The panel is on the page, beside the reasons on a wide screen and
under the chosen reason on a narrow one. There is no dropdown and no hover-only
menu: the panel is real content, reachable and readable by keyboard and by touch.

**How the relation between reason and links reads.** A gold hairline divides the
choice from its consequence. The chosen reason is set in paper white and carries
a gold arrow; the others step back to a lighter maroon. The panel repeats the
chosen reason as its heading, so the link list always says which question it
answers.

**How visitors move between reasons without losing context.** Every panel ends
with "Also from here" — two or three other reasons as text buttons. Choosing one
swaps the panel in place. The visitor stays exactly where they are, on the same
page, with the same scroll position. This is the answer to "I picked one thing,
but I meant another": they do not go back, and they do not start again.

**The full index is the last resort, not the front door.** "Every destination,
A–Z" appears under the doors and in the footer. All 48 labels are kept there.

## 2. The website developed around it

Eleven pages, one stylesheet, one script:

| Page | Reason it serves | Content |
| --- | --- | --- |
| `index.html` | The question | Question and six reasons, then nine programmes with a preview plate, the cost band, life with an overview, the visit split, the institution and research, the founder, a closing list of the six reasons |
| `study.html` | To study | Nine programmes in two faculties, RLAC, faculty and mentors, other programmes |
| `costs.html` | To know what it costs | Tuition route, scholarships, payment and referral, what parents need to know, parent FAQ |
| `life.html` | To live here | A single overview, then Student Life, Dormitory Life, Spiritual Life, Student Care, Career & Calling, Campus Spaces |
| `apply.html` | To apply | Contact block, three routes, requirements, admissions FAQ |
| `visit.html` | To visit | Photo opening, today, the spaces, the future campus, arranging a visit |
| `about.html` | To understand CIT | Brief, vision and mission, statement of faith, RLAC, research, news, future campus |
| `research.html` | To study | Calvin Research Center: five groups, student fellowship, partnerships |
| `connect.html` | Contact | Contact routes, address, the four offices, library and calendar, parents and alumni |
| `work.html` | To understand CIT | Teaching, research and professional roles, the offices |
| `find.html` | Everything | All 48 labels in ten groups, with built pages linked |

Composition rules, applied on every page:

- Maroon is the threshold; paper is the letter. A page passes between them
  rather than stacking coloured sections.
- The margin note names the chapter in sentence case — "The programmes",
  "Living here", "Payment & referral". No numbered eyebrows, no uppercase
  micro-labels, no decorative metadata.
- Photographs are full-bleed or column-wide, and **text is never set on a
  photograph**. The visit page puts the photo and the invitation side by side.
- Lists are ruled lines, not cards. There is no tile grid, no rounded button and
  no icon row anywhere in the direction.
- Gold is a hairline, an arrow and one italic-free highlight per heading. It is
  never a fill.

## 3. How the usability findings shaped it

These are the five provisional responses. Each one is answered by structure or
content, not by an extra button.

| Finding | Response in this build |
| --- | --- |
| Tuition and scholarships were hard to find; one tester called them "hidden in the Admissions tab" | "To know what it costs" is one of six reasons, in the first screen, in the visitor's words. A cost band with three ruled routes sits on the home page. `costs.html` is a whole page with its own address, and it answers the parent questions before the application ones. |
| Campus visits were not immediately obvious | "To visit" is a reason. The home page has a full-width visit split with the address and one action. Apply links to it. `visit.html` ends with two ways to arrange a visit. |
| Student Life needed a clearer explanation and a relation to Spiritual Life and Dormitories | "To live here" opens `life.html`, which begins with "Life at Calvin is one thing with six parts" and states the relation in one sentence: Student Life is the whole, Dormitory Life is where it happens, Spiritual Life is what holds it together. Each part then has its own section and anchor. The home page repeats the three-part explanation, not the labels alone. |
| Contact should be easy to access | "Talk to us" is in the masthead at every width and every page. The admissions email, WhatsApp and 0800 number sit in the footer of every page. `connect.html` is one click from the masthead and lists the offices and the library. Contact details are also on the Apply opening, the Visit address and the Cost page. |
| Mobile navigation felt overwhelming | On a phone the door list is six large lines, never 48 rows. Choosing one replaces the list with that reason's panel and a "← All six reasons" return; the intro collapses, so the links appear at the top of the screen. Menu items are 44 px, and the panel never scrolls sideways. |
| Headline contrast and busy colour use | Text on photography is gone. The hero type is paper on maroon (9.7:1) and gold on maroon for one phrase (5.8:1). One button system: a gold hairline under a bold label. No red-and-blue pair. |
| AI imagery was disliked | Only CIT's own supplied photographs and programme images are used. |

## 4. What makes it distinctive

- **The question is the home page.** Most institutional sites put their structure
  first and their question in a hero line. Here the first screen is a question
  and six reasons, and the structure is what you get after you answer.
- **One gold line.** The vertical rule between the reasons and their panel is the
  threshold: what you bring on one side, what it opens on the other. It recurs as
  the top rule of every margin note.
- **The letter.** Paper body, maroon cover, gold hairline, Gotham only. The page
  numbers, boxes and cards of a conventional site are absent.
- **Room to breathe.** Headlines run to 82 px; sections are 100 px apart; the
  measure is kept near 46 characters. Nothing is packed into a grid of equal
  cells.
- **Every reason is a page, not a menu.** The six reasons lead to six substantial
  pages written for that reason, so the navigation promise is kept by content.

## 5. Desktop, tablet and mobile

- **1440 and wider:** three columns in the question — the question, the six
  reasons, the panel — with the gold rule between choice and consequence. Page
  sections use a margin note and a wide body column.
- **1024:** the question stacks above the doors; the panel sits beside them.
  Page sections keep the margin note until 1120, then stack.
- **834 (tablet portrait):** doors full width, panel directly under them. The
  duplicate panel heading is suppressed here so it does not read as a seventh
  door. Sections are single column with the note as a ruled label.
- **720 and below:** one door at a time. The doors are 24–32 px lines; choosing
  one hides the intro and the list and shows the panel with a back control.
- **390 and 320:** masthead keeps the lockup, "Talk", "Apply" and the Reasons
  control; the word "Reasons" is kept down to 360 px and the icon carries the
  control below that. No horizontal scrolling at any width tested.

## 6. Accessibility and interaction testing

Run in Chromium with Playwright and axe-core, 11 pages × 5 widths
(1440, 1024, 834, 390, 320) = 55 runs:

- axe-core (WCAG 2.0/2.1/2.2 A and AA), overlay closed **and** open:
  **0 violations in all 55 runs.**
- No horizontal overflow at any page or width (checked to 1 px).
- Every visible control is at least 44 px high, except inline links inside
  running text (the WCAG exception).
- The reasons are a real tablist: `role="tablist"`, one `tab` per reason,
  `aria-selected`, `aria-controls`, a roving `tabindex`, and Arrow keys, Home and
  End move the selection. The panel is `role="tabpanel"` labelled by its tab.
- On inner pages the question is a dialog: `aria-modal`, the page behind is
  `inert`, focus moves inside on open, Tab stays inside, Escape closes, and focus
  returns to the "Reasons" control. Verified on all 11 pages at all 5 widths.
- One `h1` per page (the overlay heading is an `h2`), no duplicate ids, every
  image has `alt`, reduced motion removes transitions and smooth scrolling.
- Journeys walked as real clicks, not hover states:

| Journey | Result |
| --- | --- |
| Programmes and applying | Home → To study → Explore Study Programs → Study. Programme rows swap the preview plate; "Apply now" is in the masthead on every page. |
| Parent: tuition and scholarships | Home → To know what it costs → Scholarships → Costs, then Parents and Parent FAQ. |
| Campus visit | Home → To visit → Campus Spaces → Visit, and Apply → Schedule a Visit → the arrange section. |
| Student life | Home → To live here → Student Life → the life overview, then Dormitory and Spiritual Life. |
| Offices, library, contact | Masthead "Talk to us" → Contact, offices, library; footer on every page; index in the overlay and footer. |

## 7. Files changed, and limits

Changed in this stage:

- `docs/exploration/threshold/index.html` — rebuilt around the question.
- `study.html`, `visit.html`, `apply.html` — rebuilt.
- `costs.html`, `life.html`, `about.html`, `connect.html` — new pages.
- `research.html`, `work.html`, `find.html` — rebuilt for the new navigation.
- `css/threshold.css` — rewritten as the complete site stylesheet.
- `js/threshold.js` — rewritten: six reasons, two question instances, tablist,
  dialog, programme plate.
- `docs/exploration/shots-threshold/` — 13 captures, all from this build: home
  at 1440, 834, 390 and with a reason chosen; the overlay at 1440 and 390; each
  page at 1440. The older captures from the Stage 1 build were removed because
  they no longer matched the site.
- This file.

Unchanged: `../site/css/brand.css`, `../site/img/` (shared assets),
`data/navigation.ts`, `data/page.ts`, `01.html`–`06.html`, and the other five
directions.

Known limits:

- **No tuition figures.** CIT's content does not supply amounts, and inventing
  them would be wrong. `costs.html` shows what each part covers and gives a
  direct route to the office for the current schedule. This is a content gap,
  not a design one, and it must be closed before launch.
- The pages about offices and roles are thin, because the supplied content has
  names but no descriptions. `work.html` has no vacancy data.
- Nine pages are built; 41 of the 48 labels point at a section or are marked
  "not built" in `find.html`. They keep their CIT names.
- No screen reader was run. The tree is written, not heard. Chromium only;
  Firefox and Safari were not tested. No real device or touch test.
- The five usability responses are still provisional and were not re-tested
  against this build.
- All content is a selection from CIT's own pages. Nothing here claims more than
  the live site.

## 8. Next

Stop here. The Term is not started, no concept has been selected, and nothing is
deployed. Stage 3 begins only on approval.

**Direction changed 12 December 2026.** The client asked for an evolved
direction that keeps visitor-oriented discovery but leads with institutional
storytelling and real photography. `docs/EXPERIENCE-DIRECTION.md` records it.
This build stays as evidence: its pages become canonical destinations and its
tablist and panel become the interaction for the starting points. Its maroon
cover, its paper letter and its front-door question are not carried forward as
the site's identity. The accessibility results here prove the pattern, not the
new design.

The architecture this concept would sit on is proposed in `docs/FOUNDATION.md`:
four audience pathways, one canonical content record per topic, a directory and
search that do not depend on the pathway, and the record shape in
`data/content-model.ts`. The six reasons in this build become the intents inside
those four doors.
