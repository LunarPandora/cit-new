# Controlled homepage prototype brief

Date: 12 December 2026. Status: **brief only. Nothing built. Build not approved.**
Governing document: `docs/EXPERIENCE-DIRECTION.md` revision 3, approved
12 December 2026.
Accessibility: `docs/accessibility-contract.md`, WCAG 2.2 AA.

The experience direction is approved. The prototype is not. This brief defines
the one artefact that the next approval would cover.

---

## 1. Scope

**One home page. Six parts. One continuous reading direction.**

Nothing else. No inner page, no directory, no search results page, no menu page,
no second template. The header, the Menu and the footer exist only as far as the
home page needs them.

**Proposed, not approved:** section 11 proposes a small set of supporting pages,
because the approved eight-task study needs destinations that one page cannot
provide. It is a proposal for your review. It does not change this section for
the design, and it is not part of the current approval.

The page must let a visitor see who CIT is before it asks what they want. Part 5
must not become the page's whole identity.

---

## 2. The six parts

| Part | Job | Lead element | Photograph |
| --- | --- | --- | --- |
| 1. Place and name | Say what this is and where it is | One wide photograph | The tower and the complex forecourt |
| 2. What CIT holds to | State the belief, in CIT's words | Large type | None |
| 3. How learning works | Show the academic model with evidence | Ruled evidence list | Laboratory teaching |
| 4. Life here | Show what it is like to be a student | One full-bleed photograph | Community |
| 5. What brings you here | Turn from the institution to the visitor | The maroon field | None |
| 6. Recent stories, next step | Show the institution alive, then close | Dated list | Two small, dated |

### Fixed copy

Part 1 uses the approved wording (D16):

> **Calvin Institute of Technology**
> A Reformed Christian institution of higher education in Kemayoran, Jakarta.
> CIT teaches technology and business through a Reformed Liberal Arts
> Curriculum, and researches from the first semester.

Then one line of place, smaller:

> On the eighth floor of Menara Calvin, in the RMCI complex. A campus is planned
> in BSD.

No programme count appears. V1 is open. No sentence uses "university".

Part 5 keeps the question exactly: **"What brings you here?"**

---

## 3. Part 5, in both D11 variants

Two variants. Same page, same content, same type, same interaction, same
breakpoints. **Only the number of starting-point lines changes.**

### Variant A — four starting points

The four audience groups, in the visitor's voice, as recorded in the content
model:

| Line | Leads to |
| --- | --- |
| I want to study at CIT | Future student |
| I'm a parent or guardian | Parent or guardian |
| I'm already part of CIT | Current student |
| I want to understand CIT | Institutional or external visitor |

### Variant B — six starting points

The six reasons from the Threshold build, recorded in `docs/THRESHOLD.md`:

| Line |
| --- |
| To study |
| To know what it costs |
| To live here |
| To apply |
| To visit |
| To understand CIT |

These six are the existing, built wording. They are not new copy. If D11 moves
toward six, CIT confirms the final wording before the test, and the same six
lines are used in both variants of the test.

### What must be identical in both variants

- The transition line that closes Part 4.
- The maroon field: full-bleed, the only colour block on the page.
- Descending type size, one line each, no icons, no cards, no borders, no
  shadows.
- The neutral task line after the list: *"In a hurry: Costs · Visit · Apply ·
  Contact. Or see every page."*
- The panel behaviour: one open at a time, tablist pattern, focus moves into the
  panel, "Change starting point" as the way out.
- The vertical space Part 5 takes, as far as the count allows. Variant B is
  taller. It may not gain extra decoration to fill the space.

### What the comparison must show

Record, for each variant:

| Question | How it is judged |
| --- | --- |
| Is the hierarchy clear? | Which line the eye reaches first, and whether the order reads as a set. |
| Is it readable? | Line length, type size, and whether six lines become a list to scan rather than lines to read. |
| Does the visitor understand it? | Can a participant say what the choice does, without being told. |
| Does the composition hold? | Whether Part 5 still reads as a turn, not a menu, at 1440, 834 and 390. |

The comparison is not a vote on which version looks better. A preference with no
reason is recorded as a preference.

---

## 4. Viewports

| Width | What must be true |
| --- | --- |
| **1440** | The reading column holds its measure. Part 5's lines are set in descending size without crowding. No element depends on hover. |
| **834** | The same reading line, reflowed. Photographs keep their crop logic. Part 5 keeps its hierarchy. |
| **390** | Header shows the logo, Apply and Search. Costs, Visit and Contact are in the first group of the Menu. Part 5's list never exceeds six lines. No horizontal scroll at 320. |

Test at 1440, 834 and 390. Check 320 for overflow only.

---

## 5. Design constraints

**Required**

- The official CIT lockup, in colour on paper and white on maroon.
- Gotham and Gotham Narrow only. No substitute web font presented as Gotham.
- The approved colour roles: maroon `#800507`, gold `#FCAF17`, grey `#808285`,
  ink `#16181d`, paper `#f5f2ea`. Gold as a rule and an arrow, never as a fill.
- One button system. One accent colour.
- Real CIT photography only.
- The asymmetry and the pacing of one continuous read.

**Prohibited**

- Generated images, stock photography, unlabelled architectural renders.
- Generic SaaS or dashboard aesthetics.
- Repetitive equal-card grids.
- Arbitrary uppercase micro-labels or decorative metadata.
- Unnecessary boxes, borders, shadows, or a second button style.
- A second mobile navigation system: no drawer, no floating button, no bottom
  bar.
- Text over a photograph without a measured scrim.
- Any figure without a date and a source.

**Where the distinction comes from:** typography, composition, whitespace,
hierarchy, the relationship between image and text, and purposeful interaction.

These rules apply to the supporting pages in section 11 without exception. A
supporting page is a test surface, not a licence for a second visual language.

---

## 6. Content rules

| Rule | Consequence for the prototype |
| --- | --- |
| No invented fact, figure, programme, tuition amount or scholarship. | Where content is missing, the slot is labelled "pending V…" in the handover note, not filled with sample copy. |
| D13: no programme illustrations. | None appear. |
| D14: no BSD render. | The planned campus is one sentence, future tense. No image. |
| D15: no undated figure as evidence. | 88.8% appears only with CIT attribution, or not at all. |
| Photography consent is not on file. | The prototype uses the four held files, marked provisional, for internal review only. No caption names a person. |
| V1 and V2 are open. | No programme count. No dormitory building, floor or distance. |

---

## 7. Accessibility acceptance

The page is checked against `docs/accessibility-contract.md` before it is shown
for review.

| Check | Target |
| --- | --- |
| axe-core, WCAG 2.0/2.1/2.2 A and AA | 0 violations, closed and with a panel open |
| Landmarks | One header, one main, one footer, named primary navigation, skip link first |
| Headings | One `h1`; parts and panels in order; no level skipped |
| Targets | Every control at least 44 × 44 px |
| Focus | 2 px gold ring, visible on paper, maroon and photography; focus returns to the trigger |
| Keyboard | Part 5's list and panel usable with Tab, Enter, arrow keys and Escape |
| Contrast | Every pair from the contract's table, measured, not assumed |
| Text on photography | Measured from rendered pixels, at each crop used |
| Reflow | No horizontal scroll at 320; no clipped control at 200% text |
| Motion | 200–400 ms, one curve, reduced motion respected, nothing autoplays |

An automated pass is not a usability result. It is a floor.

---

## 8. Deliverables

1. One page, served locally. Both variants reachable by one switch that does not
   change the layout.
2. Screen captures at 1440, 834 and 390, for both variants, with Part 5 closed
   and with one panel open.
3. A check log: axe result, keyboard result, target sizes, measured contrast,
   overflow at 320.
4. A handover note with three lines: *direction approved; prototype only; not
   for production*. It also lists every labelled gap (V1, V2, V3, V12, P1–P7).
5. A one-page comparison note for D11, using the four questions in section 3.

---

## 9. Out of scope

- Every inner page, including the seven page types. **Exception, if section 11
  is approved:** the study destinations listed there, and nothing beyond them.
- The directory, the search page, the footer as a full site index.
- A CMS, a database, personalization, analytics, cookies, a login.
- Any change to production routes or content.
- Deployment, or a public URL.
- Purchasing, downloading or generating photographs.
- A claim that the direction works. Only the pilot and the twenty-person test
  can say anything about that.

---

## 10. Sequence, and what each step needs

| Step | Needs | State |
| --- | --- | --- |
| 1. This brief | Experience approval | **Done.** |
| 2. Build the page, both variants | Explicit prototype approval | **Waiting.** |
| 3. Accessibility checks | The build | Not started |
| 4. Pilot, three to five people (10.6) | The build, and the eight tasks prepared | Not started |
| 5. Adjust duration, keep eight tasks | Pilot result | Not started |
| 6. Twenty participants, five per group | Pilot result, recruitment | Not started |
| 7. Decide D11 | Test result, per group first | Not started |
| 8. Implementation approval | Everything above | Not authorized |

No step starts because the step before it "looks fine". Each one needs its own
approval.

If section 11 is approved, step 2 also covers its supporting pages, and the
step 3 checks apply to each page shape, not only to the home page. That is a
scope change, so it needs its own approval; it does not come with step 2.

---

## 11. Supporting pages for the study (proposed, not approved)

Date: 12 December 2026. Status: **proposal. No page is built. This section is
not part of the prototype approval, and it does not change the page design.**

It answers O-1 in `docs/PILOT-PLAN.md`, section I: one home page cannot carry
the eight approved tasks. This section proposes the smallest set of destinations
that makes all eight tasks runnable. It does not propose a website.

### 11.1 The problem, in one table

| Task | Needs | Exists in one home page? |
| --- | --- | --- |
| 1. Identity in 10 seconds | The home page | Yes |
| 2. Yearly cost | A tuition destination | No |
| 3. Programme and concentration | A programme list and a programme page | No |
| 4. Life, chapel, dormitory | A life destination | No |
| 5. Arrange a visit | A visit destination and a route | No |
| 6. A page for another audience | A page with a different audience | No |
| 7. 390 px: Costs, Search, directory | A directory and a search surface | No |
| 8. Two pages from directory and search | At least two other real pages | No |

Six of the eight tasks, and part of a seventh, need a destination that the home
page does not provide. The study cannot run on one page. That is the whole of
O-1.

### 11.2 The rule for what may be built

1. **A page is built only if a task needs it.** No page is added because a site
   "should" have it.
2. **One page shape does most of the work.** Ten destinations share one
   record shape. Two special shapes exist: the programme sheet, and the find
   surface.
3. **No page type is designed here.** `EXPERIENCE-DIRECTION.md` 11.2 lists seven
   page types. Those are not designed, tested or implied by this section.
4. **Paths are the canonical paths in `data/content-model.ts`.** No path is
   invented, renamed or nested for the study. No trailing slash is added.
5. **One destination per topic, at every starting point.** The pathway changes
   what is offered, never where a topic lives.
6. **Verified content only.** Where a fact is missing, the page shows a labelled
   gap. It does not show an example, a sample figure or a plausible number.
7. **The home page stays the design.** Supporting pages are quiet. They carry
   the tokens, the type and the header. They do not compete with Part 5.

### 11.3 The proposed inventory

Twelve destinations and two find surfaces. Ten are existing content records.
One is a programme sheet. One is the home page. Nothing else is built.

| # | Destination | Path | Record and status | Tasks |
| --- | --- | --- | --- | --- |
| 1 | Home page | `/` | — | 1, 6 start, 7 |
| 2 | Tuition & Scholarships | `/costs` | `costs`, partial | 2, 7 |
| 3 | Study | `/study` | `study`, partial | 3 |
| 4 | Programme sheet | `/study/[programme]` | no record; one sheet, 9 or 10 instances | 3 |
| 5 | Life at Calvin | `/life` | `life`, partial | 4 |
| 6 | Dormitory Life | `/life/dormitory` | `dormitory`, published | 4, 6 |
| 7 | Spiritual Life | `/life/spiritual` | `spiritual`, partial | 4 |
| 8 | Schedule a Visit | `/visit` | `visit`, published | 5 |
| 9 | Calvin Research Center | `/research` | `research`, published | 6 |
| 10 | What Parents Need to Know | `/parents` | `parents`, planned | 6 |
| 11 | How to Apply | `/apply` | `apply`, published | 8, header |
| 12 | Contact Us | `/connect` | `connect`, published | 5 route, 8 |
| — | Public Directory | `/directory` | derived from `publicDirectory()` | 7, 8 |
| — | Search | `/search` | derived from `searchIndex()` | 7, 8 |

**Routes:** 12 destination routes, plus `/directory` and `/search`. One route is
dynamic: `/study/[programme]`.

### 11.4 What changed from the inventory you proposed

Your list is the right shape. Six changes are needed, and each has a reason.

| Your entry | Proposed | Why |
| --- | --- | --- |
| `/costs/` | `/costs` | The model's canonical path has no trailing slash. A prototype that adds one becomes a second URL for the same topic. |
| `/study/[programme]/` | `/study` **and** `/study/[programme]` | Task 3 needs a list to choose from before a programme page. Without `/study`, the participant must find a programme from search or the panel, which is a different task. |
| `/student-life/` | `/life` | The canonical topic is "Life at Calvin", `/life`, with `/life/dormitory` and `/life/spiritual` beneath it. `/student-life` would be a second path and a second name for one topic. |
| `/about/research/` | `/research` | See 11.9. `/research` is the canonical path. Nesting it under `/about` repeats the exact problem `FOUNDATION.md` 1.2, item 7 names: research buried inside About. |
| `/directory/`, `/search/` | `/directory`, `/search` | Same rule: no trailing slash. Both are surfaces, not content records, and neither depends on a starting point. |
| — | `/parents`, `/life/dormitory`, `/life/spiritual`, `/apply`, `/connect` | Added because tasks 4, 5, 6 and 8 need them. `/apply` and `/connect` also have to exist at 390 px, because Apply is in the header and Contact is in the Menu. |

Two pages your list did not have and this proposal does **not** add: `/about`
and `/news`. They are linkable records, so the directory and search would
normally expose them. The study's directory and search list only the pages that
exist (11.8, fixture F1). No dead end is shown to a participant.

### 11.5 Per-destination requirements

Common to every supporting page:

- The header from the prototype: lockup, Apply, Search, and the Menu at 390.
- One `h1`, the record title. The standfirst is the record summary, unchanged.
- The footer from the prototype.
- Skip link first; 44 px targets; 2 px gold focus ring; no new interaction.
- No photograph, unless the page already needs one for its own subject. No
  supporting page adds a new photograph.
- Type only or one small image. No card grids, no boxes, no second button style.
- A visible labelled gap wherever a fact is missing. The label says what is
  missing, not what the answer will be.

| Page | Minimum content | Entry points | Interactions | Verified now? | Must stay unavailable until |
| --- | --- | --- | --- | --- | --- |
| `/` | Unchanged. Both D11 variants. | — | Panel, Menu, Search | Yes, four held photographs | Nothing new |
| `/costs` | What the page covers: tuition, scholarships, payment, referral. A labelled tuition block: "Tuition figures per programme and intake are being confirmed." Scholarship block, payment block, referral block. One next step: Apply. | Part 5 task line, path panel (future student, parent), directory, search | Links only | The page's explanation and its route | **V3** tuition figures; **V4** scholarship names, criteria, amounts, deadlines |
| `/study` | The academic model in one paragraph. The programme list, each row a link to its sheet. No count of programmes. Two faculties. One next step: Costs. | Path panel, directory, search | Links only | The model sentence, faculty names, programme names | **V1** the count. The page must not print "nine" or "ten". |
| `/study/[programme]` | Programme name, faculty, its concentrations, and a labelled block for curriculum, entry requirements and outcomes. One next step: Apply. | `/study` row only | Links only | Programme names and concentrations from CIT's published pages — **once the text is supplied** (D-2) | **D-2** concentration text. Curriculum and outcomes are not on CIT's site, so they stay labelled gaps. |
| `/life` | Three short sections: student life, dormitory, spiritual life. The dormitory requirement in CIT's words. Chapel, without times. Links to the two child pages. | Path panel, directory, search | Links only | The dormitory requirement, the weekly worship description | **V2** where the dormitory is. No building, floor or distance. Chapel times are a gap. |
| `/life/dormitory` | The requirement, the 24×7 guard note, and a labelled gap for rooms, rules and what to bring. | `/life`, directory | Links only | The requirement and the guard note | **V2**. No location claim. |
| `/life/spiritual` | Weekly worship and study, grounded in Reformed doctrine. A labelled gap for times and small groups. | `/life`, directory | Links only | The description | Chapel times are not published. |
| `/visit` | Where CIT is: Menara Calvin, eighth floor, RMCI, Kemayoran. How to come. One action: request a visit through the published contact route. No form, no calendar. | Part 5 task line, path panel, directory, search | One link to `/connect` | The address and the contact route as published | **D-1** visit times and the booking route. Until CIT confirms, the route is stated as the contact route, not as a booking system. |
| `/research` | Five groups from 2026, Rp24.75bn in industry grants, the student fellowship, one next step. No 88.8%. | Path panel (institutional), directory, search | Links only | The five groups, the grant figure, the fellowship | Nothing blocks the page. **V12** would be needed before 88.8% is used; it is not used. |
| `/parents` | The record summary as standfirst, then four rows: cost, housing, formation, a person to call. Each links to the page that owns the fact. Care and safety: labelled gap. | Path panel (parent), directory | Links only | The summary, and the four destinations | **V10** student care and safety. **V3** and **V2** for the rows that depend on them. |
| `/apply` | Rolling admissions, the three ways to start, and a labelled gap for documents and the 2027 dates. One action: the external application. | Header (Apply), path panel, directory, search | One external link | The rolling-admission sentence | **V5** documents and intake dates. The external form is linked, not rebuilt. |
| `/connect` | Address, the admissions contact channel, and one office list with no acronym expansion. | Menu, `/visit`, directory, search | Links only | The address and the contact channel | **V11** office names and meanings. Do not expand LPMI, LPPM or PPKPT. |
| `/directory` | `publicDirectory()`, filtered to the pages that exist. One `h1`, one list, no groups invented. | Menu ("Every page"), header at 390 | Links only | The 12 linkable records | The filter is a fixture (F1). In production, the list is the full 12. |
| `/search` | `searchIndex()`, filtered to the pages that exist. A labelled input, results as a list, an empty state. | Header (Search) | Type, submit, read results | The index | Same fixture. No ranking, no suggestions, no filters. |

### 11.6 Page-to-task map

| Destination | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | ✓ | start | start | start | start | start | ✓ | start |
| `/costs` | | ✓ | | | | | ✓ | |
| `/study` | | | ✓ | | | | | |
| `/study/[programme]` | | | ✓ | | | | | |
| `/life` | | | | ✓ | | | | |
| `/life/dormitory` | | | | ✓ | | ✓ | | |
| `/life/spiritual` | | | | ✓ | | | | |
| `/visit` | | | | | ✓ | | | |
| `/research` | | | | | | ✓ | | |
| `/parents` | | | | | | ✓ | | |
| `/apply` | | | | | | | | ✓ |
| `/connect` | | | | | ✓ route | | | ✓ |
| `/directory` | | | | | | | ✓ | ✓ |
| `/search` | | | | | | | ✓ | ✓ |

✓ = the task's destination. "start" = the page where the task begins.

### 11.7 Factual dependencies

No page in this inventory is fully blocked. Each has a usable core and a
labelled gap. That is deliberate: it lets the study run on what CIT has already
published, and it stops the prototype from stating anything CIT has not said.

| Dependency | Blocks on the page | What the page shows instead |
| --- | --- | --- |
| **V1** programme count | `/study`, the directory | The list, no number |
| **V2** dormitory location | `/life`, `/life/dormitory`, `/visit`, `/parents` | "Required for the first two semesters", no place |
| **V3** tuition figures | `/costs`, `/parents` | A labelled tuition gap |
| **V4** scholarships | `/costs`, `/parents` | The scholarship section, no amounts |
| **V5** admission documents and dates | `/apply` | Rolling admission, labelled gap |
| **V10** student care | `/parents` | One labelled care gap |
| **V11** office names | `/connect` | Titles as published, no expansion |
| **V12** 88.8% source | Not used | The figure does not appear |
| **D-1** visit times and booking route | `/visit`, task 5 | The contact route, labelled as the way to ask |
| **D-2** per-programme concentrations | `/study/[programme]`, task 3 | Programme names only, until the text is supplied |
| **P1–P7** photographs and consent | Nothing in this inventory | No supporting page adds a photograph |

**D-1 and D-2 are new.** They are not in `docs/VERIFICATION-TRACKER.md`, and
this section does not add them there. If you approve them, they become V13 and
V14 in that tracker, or they are added to the photography and V1/V2 request
before it is sent.

- **D-1:** visit times, and how a visitor asks for one. Task 5 cannot be judged
  without a stated route. CIT publishes no booking page that has been found.
- **D-2:** the concentration list for each programme, as CIT words it. The
  programme names and some concentrations exist on CIT's pages, but not in a
  form this project has verified. Task 3 needs one accurate concentration.

**Consequence for the study:** task 2 can run on a labelled gap, because 10.3
says so. Task 3 cannot: "one accurate concentration" needs D-2. Task 5 cannot:
"names the booking route" needs D-1. Those two are the only tasks this proposal
does not unblock by itself.

### 11.8 Fixtures, approved copy and labelled gaps

Three classes of content. Every line on every supporting page belongs to one.

| Class | Meaning | May be published later? |
| --- | --- | --- |
| **Approved copy** | Text from CIT's published pages, from an approved record summary, or from `EXPERIENCE-DIRECTION.md`. | Yes, after proofreading and the normal sign-off. |
| **Labelled gap** | A visible note that says which fact is missing and which item will supply it. No example, no range, no "coming soon". | Only after the fact is confirmed and the note is removed. |
| **Fixture** | Structure that exists for the test: a route, a filtered list, a programme sheet, a link row. | No. It is deleted at handover, or rebuilt as its own page type. |

Fixtures in this inventory:

| # | Fixture | Where | Why it is not publishable |
| --- | --- | --- | --- |
| F1 | Directory and search filtered to built pages | `/directory`, `/search` | The production list is the full set of linkable records. The filter exists so a participant meets no dead end. |
| F2 | Programme sheet with a gap block | `/study/[programme]` | The sheet is a test scaffold for a page type that is not designed. |
| F3 | `/parents` as a link page | `/parents` | The record is `planned`. The page exists to give task 6 a single-audience destination. Its summary is approved copy; its four rows link to pages that own the facts. |
| F4 | One action per page | All | The number and kind of actions per page type is a design decision for the page-type pass, not for this test. |

Rules:

- A fixture may not state a fact. F3's rows say "Cost", "Housing", "Formation",
  "A person to call", and each links out. They do not summarise the linked page.
- A labelled gap is never dressed as design. No icon, no illustration, no
  "exciting things are coming".
- The handover note lists every fixture and every gap, with its item (V1, V3,
  D-1 and so on). Nothing is left for a reader to discover.

### 11.9 Task 6: which destination, and why

You asked whether `/about/research/` is the right Task 6 destination. It is not.
`/research` is.

| Candidate | Verdict | Reason |
| --- | --- | --- |
| `/about/research/` | **No** | Not a canonical path. It nests research inside About, which is the problem `FOUNDATION.md` 1.2 item 7 records. It also inherits `/about`'s copy, which calls CIT "a research university" — D16 forbids that word — and waits on V9 for leadership, history and faith. |
| `/research` | **Yes for a current-student participant** | Canonical, `published`, and its audience array excludes current students. Its content is real: five groups, Rp24.75bn, the fellowship. |
| `/about` | **No** | D16 conflict in the summary, and five V9 gaps. It is not built in this inventory. |
| `/life/dormitory` | **Yes for an institutional participant** | Published, and its audience array excludes institutional visitors. |
| `/parents` | **Yes for a future-student participant** | It is the only single-audience page that can be built without inventing a fact. |
| `/students`, `/academic-calendar`, `/library` | **No** | All `planned`. Their content waits on V6, V7 and V8. A hub of dead links would corrupt this very task. |

The underlying problem, stated plainly: the four pages that belong to one
audience are all `planned`. With verified content only, no single page excludes
a **parent**. So the pair list is:

| Participant group | Task 6 target | Reading of "belongs to another audience" |
| --- | --- | --- |
| Future student | `/parents` | Strict: the page excludes future students. |
| Current student | `/research` | Strict: the page excludes current students. |
| Institutional or external | `/life/dormitory` | Strict: the page excludes institutional visitors. |
| Parent or guardian | `/research` | **Not strict.** `/research` is open to parents; it is mainly for institutional visitors and prospective students. |

**One ruling is needed for the parent group** (O-4). The options:

1. Read "belongs to another audience" as "is mainly for another audience" for
   this one group, and record the reading in the handover. No page is added.
2. Build `/students` as a link hub with V6–V8 gaps. It would give parents a
   strict target, but it is a page of placeholders, and a participant who meets
   it may read it as "nothing works", which is a different finding.
3. Exclude parents from task 6. Not recommended: 10.4 reports task 6 per group
   and 10.5 fails the module on one instance anywhere, so a missing group leaves
   the module undecided.

Recommendation: option 1, with the wording recorded and reported. It keeps the
task's purpose (nothing is hidden) and adds no page for one participant type.
The moderator must use the approved pair for the participant's group, never a
page chosen during the session.

### 11.10 Task 8: the two pages

Two distinct destinations, both verified, both reachable without a starting
point, and neither used as the destination of another task.

| Surface | Page | Why this page |
| --- | --- | --- |
| Directory | `/apply` | Published. Its title is unambiguous in an A–Z list. It is not the destination of tasks 1–7. |
| Search | `/connect` | Published. It answers a plain term ("contact") and it is not the destination of tasks 1–7. |

Both are in `publicDirectory()` and `searchIndex()`, so no new record is needed.
`/apply` is also in the header at 390 px, which makes the directory route the
honest one: the participant must use the list, not the header.

Rejected for this pair: `/costs`, `/visit`, `/life`, `/study`, `/research`,
`/parents` (they are other tasks' destinations, so task 8 would measure memory),
`/about` and `/news` (not built), and every `planned` page (no content).

### 11.11 Task 5: what "arrange a visit" means

No booking system. No date picker. No form. No invented availability.

Task 5's success condition is "Visit page in two taps, **and names the booking
route**". A route is not a transaction. The proposal:

- `/visit` states the address, how to come, and one sentence: to arrange a
  visit, contact admissions. The contact route is the published channel.
- The page links to `/connect`. It does not pre-fill a message, open a messaging
  app, or start a phone call.
- The participant says the route out loud. The moderator records the words. No
  participant is asked to send anything, and the prototype sends nothing.

This is sufficient for task 5 **if** CIT confirms the route (D-1). If the
published channel is not the way CIT wants visits requested, the page must not
imply that it is. In that case task 5 waits.

### 11.12 390 px, task 7, and no second navigation

Task 7 needs Costs, Search and the directory in two taps each at 390 px. The
proposal uses only parts that already exist:

| Target | Tap 1 | Tap 2 | Note |
| --- | --- | --- | --- |
| Costs | Menu | Costs | Costs is in the first group of the Menu. |
| Search | Search | — | Search is in the header. One tap. Typing is not a tap. |
| Directory | Menu | Every page | "Every page" is the last item in the Menu, and it is the same wording as the homepage's neutral task line. |

- The header holds the lockup, Apply, Search and the Menu trigger. Nothing else.
- No drawer, no bottom bar, no floating button, no second sheet. The Menu is the
  same disclosure the prototype already specifies, with `aria-expanded` and
  focus returned to the trigger.
- No item needs a scroll to be reachable. The header is sticky, so task 7 does
  not depend on the participant scrolling, and "no scroll past Part 5" stays
  measurable.
- The Menu's first group is Costs, Visit and Contact. Then "Every page".
  Apply and Search are in the header, so they are one tap and never inside the
  Menu.
- 44 × 44 px per control at 390. The lockup and three controls (Apply, Search,
  Menu) is the maximum that fits; that is why Visit and Contact are one tap
  inside the Menu and not in the header. This is the amended rule 9 in
  `FOUNDATION.md` 6.

### 11.13 Recommendation for O-1

| Option | Consequence |
| --- | --- |
| **A. Controlled multi-page research prototype** | All eight tasks run. Both D11 variants stay identical apart from the count. The cost is 12 content routes, one template and two special shapes, and a new approval gate. Risk: the supporting pages get read as an inner-page design, or as implementation. Mitigation: they are labelled test surfaces, use no page-type design, and are listed as fixtures. |
| **B. Existing production website as the test environment** | No build. Real content and real routes. But it tests the current site, not the approved direction: no Part 5, no six parts, no D11 comparison, no audience-aware start. Tasks 1 and 6 would measure a different design, so their results cannot inform D11, and the session would answer a question nobody asked. It also needs the public site to be reachable and unchanged during sessions. |
| **C. Mark tasks as not runnable** | Only task 1 and part of task 7 remain. Five tasks lost means 10.3, 10.4 and 10.5 cannot be applied, and the study cannot say whether the direction works. `EXPERIENCE-DIRECTION.md` 13.6 would stay open with no evidence path. Not recommended. |

**Recommendation: option A**, with this inventory and no additions. It is the
only option that runs the approved tasks on the approved direction. It is
smaller than it looks: ten of the twelve destinations are existing records with
approved summaries, one template serves ten of them, and no page type is
designed.

If you prefer a smaller step, the honest fallback is A with tasks 3 and 5 marked
"not runnable — D-1, D-2", which is a real reduction of the study and would need
its own approval. Do not take that step silently.

### 11.14 What this section does not approve

- It does not approve the prototype, the home page, or any supporting page.
- It does not approve an inner-page design, the seven page types, or a template
  for production.
- It does not add a route, change a canonical path, or change a record.
- It does not fill V1–V12, D-1, D-2 or P1–P7 with a placeholder fact.
- It does not close D11, and it does not favour four or six.
- It does not make the pilot runnable: O-2, O-3, O-4, O-6 to O-8, O-10 to O-14
  are still open in `docs/PILOT-PLAN.md`.
- It does not authorize implementation, deployment or a public URL.
