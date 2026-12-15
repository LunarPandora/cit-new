# CIT public website — foundational architecture and experience proposal

Date: 12 December 2026. Status: **architecture record. The experience direction
is approved. Nothing is implemented.**
Scope: the public website on `calvin.ac.id`. This document covers the content
foundation, the audience and intention model, the navigation model, and how The
Threshold consumes them. It does not restyle production pages and does not
rebuild the live site.

Companion artifact: `data/content-model.ts` — the proposed record shape,
sixteen canonical records, and the resolver the Threshold would call.
It is a design artifact, not wired into the app.

**Revised 12 December 2026.** `docs/EXPERIENCE-DIRECTION.md` replaces section 4
(the entry model) and section 7.4 (what happens to the built Threshold) of this
document. The entry layer is no longer the first screen and no longer uses the
doorway metaphor. Everything else here still stands, including the destination
inventory, the canonical rule, the audience model, the gaps and decisions
D2–D8.

**Approved 12 December 2026.** `docs/EXPERIENCE-DIRECTION.md` revision 3 is the
approved experience direction. That approval amends rule 9 in section 6, as
recorded there. It does not approve a prototype and does not authorize
implementation.

---

## 1. What this proposal is built on

### 1.1 Sources

| Source | What it gives | Confidence |
| --- | --- | --- |
| `calvin.ac.id` public pages (home, Undergraduate Program, What and Why CIT, Scholarship, Life at Calvin, News and Events, Calvin Research Center) | Official wording, programmes, four statements, founder, research, address, contacts | High for what it states; it is not a full inventory |
| `apply.calvin.ac.id` | The application form and programme images; the e-PMB guide | High as a system reference |
| `data/navigation.ts` | The 48 approved public labels in 10 groups, 3 actions, search | High — this is the approved label set |
| `data/page.ts` | The compiled official copy used across the explorations | High, dated 10 December 2026 |
| Brand guide 2025, fonts, logos, photography | Identity constraints | High |
| Five usability responses, 11 December 2026 | Where five CIT email users hesitated | **Low as a sample.** Five staff, not applicants or parents |
| Six-direction evaluation and the Threshold build | What a visitor-first navigation can carry | Medium — prototype evidence, not visitor evidence |

### 1.2 What the audit found

1. **The public model has 48 labels and no current-student layer.** Parents,
   Alumni, Offices and Helpful Links exist; current students do not. Their needs
   live entirely in KEPLER and Moodle today.
2. **Internal structure is presented as public navigation.** Offices (Rectorate,
   LPMI, LPPM, PPKPT) are four acronyms with no context, and two of the four
   meanings are inferred, not confirmed.
3. **Three labels are duplicated by design** — Tuition & Scholarships, Schedule a
   Visit, Academic Calendar — so 48 labels are 45 unique destinations. Without a
   canonical rule, they drift into different facts.
4. **Money and visits are structurally buried.** Tuition sits inside Admissions;
   a parent who wants a number has to guess the admission path. The visit is
   inside Admissions too.
5. **Life at Calvin has six labels and no overview.** Student, Dormitory and
   Spiritual Life are not self-explaining, and 2 of 5 testers said so directly.
6. **Institutional depth is thin where trust is built.** No leadership, no
   governance, no history, no published policies, no statement of faith page.
7. **Research is a real differentiator with no entry of its own** — five groups,
   Rp24.75bn in industry grants, a student fellowship — reachable only as the
   sixth item inside About.
8. **There is no directory and no independent search path.** Every discovery
   route depends on the menu a visitor happens to open.
9. **Content is missing, not just disorganised.** Nine programme pages have names
   and concentrations but no curriculum, entry requirements or outcomes; tuition
   has no figures; the calendar has no dates; the library has no hours.
10. **Mobile choice load is the known failure.** A full 48-label surface was
    called overwhelming in the usability responses.

### 1.3 The audience model is new and untested

The four audiences in the brief are an institutional decision, not a measured
finding. We have no responses from current students, no responses from parents,
and no responses from institutional visitors. Everything below about those three
groups is derived from their stated questions and from what CIT publishes, and
must be tested (section 11).

---

## 2. The complete set of public destinations

Today's public model:

| Layer | Count | Content |
| --- | --- | --- |
| Primary sections | 6 | Academics, Admissions, Life at Calvin, About, News & Events, More to Explore |
| Primary items | 32 | 4 + 6 + 6 + 8 + 4 + 4 |
| Audience groups | 4 | Parents, Alumni, Offices, Helpful Links |
| Audience items | 16 | 5 + 3 + 4 + 4 |
| **Public labels** | **48** | **45 unique destinations** (3 labels appear twice) |
| Actions | 3 | Apply Now, Visit Calvin, Request Info |
| Search | 1 | Search CIT |
| External systems | 4 known | `apply.calvin.ac.id`, KEPLER, Moodle, campaign site |

The full label-by-label inventory is **Appendix A**. It adds, for each label: the
group it sits in today, the canonical target proposed here, and the evidence we
have for its content.

### 2.1 The canonical rule

**One topic, one canonical destination. Every other appearance is an alias.**

| Label today | Canonical target | Rule |
| --- | --- | --- |
| Tuition & Scholarships (Admissions) | `/costs` | Canonical record |
| Tuition & Scholarships (Parents) | `/costs?from=parents` | Alias; parent framing, same facts |
| Schedule a Visit (Admissions, Parents) | `/visit` | One destination |
| Academic Calendar (Academics, Helpful Links) | `/academic-calendar` | One destination |
| Apply Now (action, Admissions item) | `apply.calvin.ac.id` | One external system |

This takes 48 labels to 45 canonical targets without removing a single label.

### 2.2 What the model must add

The four-audience model needs destinations the current label set does not have.
These are additions, not renames:

| Proposed destination | Why it is needed | Evidence |
| --- | --- | --- |
| `/parents` — a parent context page | Answers "can I trust CIT with my child" in one place, then links to canonical content | Stated parent question; no such page today |
| `/parents/faq` | Parent FAQ is an approved label with no page | Label only today |
| `/students` — a public student hub | Current students are an audience with no public entry; links to KEPLER, Moodle, calendar, library, announcements | Brief section 2C; label set has no student layer |
| `/about/faith`, `/about/vision`, `/about/leadership`, `/about/history`, `/about/governance` | Trust content that does not exist | Labels exist; content does not |
| `/events`, `/gallery` | Approved labels with no page | Label only today |
| `/news/[slug]` — one article template | Six news items exist, no article page | `data/page.ts` news items |
| `/directory` | The complete, independent discovery mechanism the brief requires | No directory today |
| `/search` | Search is named but has no destination | Action only today |
| `/work` | "Vocations at Calvin" is a label with no page | Label only today |

Resulting public tree: **45 canonical targets for today's labels**, plus **7
destinations no label covers** — `/students`, `/about/leadership`,
`/about/governance`, `/about/history`, `/about/policies`, `/directory`,
`/search` — plus two templates (programme, news article). No label is removed.

### 2.3 What the 48 labels can actually show today

| State | Labels | Meaning |
| --- | --- | --- |
| Confirmed content | 11 | A page or the core facts exist |
| Partial | 9 | A name, or one fact, but not a full page |
| External system | 1 | Apply Now, on `apply.calvin.ac.id` |
| Label only | 27 | The label is approved; no content was found |

This is the most important number in the document. **More than half the public
navigation promises a page that does not exist yet.** That is a content problem,
and no navigation design fixes it.

---

## 3. The audience model

### 3.1 The four pathways

| Pathway | The question they arrive with | What earns their trust | What they must be able to reach |
| --- | --- | --- | --- |
| **Future student** | "Could CIT be the right place for me?" | A programme that fits, a clear cost, a way in | Programmes, curriculum, cost, life, visit, apply |
| **Parent or guardian** | "Can I trust CIT with my child's education and development?" | Evidence of formation, credible academics, a number, someone to call | Identity and faith, academic quality, cost and scholarships, welfare, dormitory, safety, contacts |
| **Current student** | "How do I get what I need today?" | Speed, and the system they already use | Calendar, library, announcements, activities, spiritual life, support, KEPLER and Moodle |
| **Institutional or external visitor** | "What is CIT, what does it stand for, how does it operate?" | Specific, dated, attributable facts | History, vision, faith, leadership, governance, faculties, research, partnerships, news, offices, policies |

### 3.2 Second-order audiences

Alumni, staff, employers, media, prospective faculty and partners are real, but
they are not four equal doors. They enter through the institutional or the
current-student pathway and are served by named blocks inside those pages
(Alumni, Offices, Work at Calvin, Media). Do not add a fifth door for them
without evidence.

### 3.3 The rule that keeps this from fragmenting

**Audience-aware, not audience-restricted.** Concretely, in this proposal:

- The pathway choice changes *order, framing and next steps*. It never changes
  facts and never blocks a link.
- Every destination is reachable from `/directory` and `/search` in one step,
  whichever pathway was chosen.
- A parent can open the programme pages; a future student can open governance;
  a current student can open admissions.
- The pathway is a view, not a gate. No login, no form, no cookie required, and
  no forced sequence.
- A visitor can change pathway from any page, in one control, without losing the
  page they are on.

---

## 4. The intention model: the doors

> **Superseded in part.** The four pathways and their intents below still hold.
> Their place on the page does not: the home page now leads with institutional
> storytelling, and the pathways open in one part of it. See
> `docs/EXPERIENCE-DIRECTION.md` sections 4 and 6. There, the number of starting
> points (four or six) is open as **D11**. The recommendation of four below is a
> recommendation, not a decision.

### 4.1 Recommendation

Four doors, in the visitor's own voice, plus a permanent "straight to" row:

```
What brings you here?

  I want to study at CIT          →
  I'm a parent or guardian        →
  I'm already part of CIT         →
  I want to understand CIT        →

  Straight to:  Apply · Costs · Visit · Contact · Every destination
```

Why four doors and not six reasons:

- The four door questions are the four questions in the brief, and each has a
  different standard of proof. A future student wants fit; a parent wants
  assurance; a student wants speed; an institutional visitor wants evidence.
  Six task reasons cannot carry that difference.
- The task shortcuts keep the strongest finding from the usability test: money
  and visits must be visible without a guess. They are also the answer for the
  visitor who does not want to classify themselves.
- The six reasons are not lost. They become the *intents inside* the doors, and
  the pages already built for cost, life, visit, study and apply are reused
  unchanged.

If the client prefers the six reasons as the first screen, the model below still
holds: only the top-level grouping changes from audience to task. That is
decision D1.

### 4.2 Doors, intents and canonical destinations

Each door opens five or six intents. Each intent names its destinations, and one
next step.

**Door 1 — I want to study at CIT** (future student)

| Intent | Destinations | Next step |
| --- | --- | --- |
| Find my programme | `/study`, 9 programme pages | Open a programme |
| Understand the curriculum | `/about/curriculum`, `/study#teaching` | See how RLAC runs |
| Know what it costs | `/costs`, `/costs#scholarships` | Ask for the schedule |
| See where I would live | `/life`, `/life/dormitory`, `/life/spaces` | See the rooms |
| Visit before deciding | `/visit` | Arrange a visit |
| Apply | `/apply`, `/apply/requirements`, `/apply/faq` | Start the application |

**Door 2 — I'm a parent or guardian**

| Intent | Destinations | Next step |
| --- | --- | --- |
| Trust the education | `/about`, `/about/faith`, `/about/curriculum`, `/about/leadership` | Read what CIT holds to |
| Judge the academics | `/study`, programme pages, `/research` | Compare programmes |
| Plan the cost | `/costs`, `/costs#scholarships`, `/costs#payment` | Ask for the schedule |
| Know my child is cared for | `/life/care`, `/life/dormitory`, `/about/policies` (to create) | Contact Student Care |
| See the place | `/visit`, `/life/spaces` | Arrange a visit |
| Talk to someone | `/connect`, `/parents/faq` | Call or write |

**Door 3 — I'm already part of CIT** (current student first; staff and alumni
named inside)

| Intent | Destinations | Next step |
| --- | --- | --- |
| Today's dates and notices | `/academic-calendar`, `/news`, `/events` | Open the calendar |
| Course materials and systems | KEPLER, Moodle (external, authenticated) | Sign in |
| Study support and library | `/connect/library`, `/life/care` | Ask the library |
| Life and activities | `/life/student`, `/events`, `/life/spaces` | See what is on |
| Spiritual formation | `/life/spiritual` | Chapel times |
| Graduating and after | `/life/career`, `/news/stories` | Alumni stories |

**Door 4 — I want to understand CIT** (institutional and external)

| Intent | Destinations | Next step |
| --- | --- | --- |
| Identity and purpose | `/about`, `/about/vision`, `/about/faith` | Read the statement |
| Leadership and governance | `/about/leadership`, `/about/governance` | Meet the leadership |
| Academic organisation | `/study`, `/study/faculty`, `/research` | See the faculties |
| Research and contribution | `/research`, 5 group pages | Read the groups |
| Partnerships | `/about/partnerships` | Contact partnerships |
| News, publications, offices | `/news`, `/events`, `/connect/offices`, `/about/policies` | Find an office |

Every intent has at least one destination that exists today as content, except
where Appendix C marks a gap. Where a page does not exist yet, the intent shows
the nearest real page and a contact route — it does not show a dead link.

### 4.3 What the visitor sees after choosing

Not a menu. A short, written answer to the door question, then the intents, then
one "start here" action, then "also useful" for the other doors. The pattern is
the one already built and tested in The Threshold:

- the question stays on screen;
- the chosen door opens its intents beside it (desktop) or below it (tablet) or
  replaces the door list (phone, with a back control);
- every panel ends with two or three other doors, so changing direction costs
  nothing.

---

## 5. One shared content architecture

### 5.1 Canonical versus contextual

| Canonical (lives once, approved once) | Contextual (lives in the relationship) |
| --- | --- |
| The fact, figure, policy, date, name | The order intents appear in a door |
| The page body and its evidence | The one-sentence framing for that audience |
| The canonical URL | The recommended next step for that audience |
| Owner, approval status, review date | Which other doors link here |
| Programme data, tuition schedule, contacts | Promotional emphasis, imagery choice |

A contextual view may not restate a figure. It links to the canonical record and
may quote one sentence from it. If the number changes, it changes in one place.

### 5.2 Record shape

```
id, title, canonicalPath, type, summary,
audiences[], intents[], topics[],
related[], nextSteps[], aliases[],
owner, status, sources[], lastReviewed
```

`data/content-model.ts` implements this with sixteen records. These show the
pattern and the hard cases:

| Record | Shows |
| --- | --- |
| Tuition & Scholarships | One canonical record serving three doors, with two aliases |
| Apply | External system, canonical target, next step |
| Dormitory Life | Content that serves a future student and a parent with different framing |
| Statement of Faith | Institutional content that a parent door also needs |
| Visit | A destination that is an action and a page |
| Student Life overview | The page that fixes the "no overview" finding |
| Library | A current-student need that is also Helpful Links |
| Calvin Research Center | Differentiator with no public entry today |
| Current students, calendar, library, parents | Planned records: the resolver reports them as gaps instead of linking a dead page |

Check the model:

```
npx tsc data/content-model.ts --noEmit --strict
# and the resolver, which reports what cannot be linked yet:
# future student: 7 links, no gaps
# parent: 9 links, gap: /parents
# current student: 5 links, gaps: /academic-calendar, /students, /library
# institutional: 6 links, no gaps
```

The model compiles under `--strict`, `verifyModel()` returns no problems, and the
current-student door reports its three missing pages rather than rendering empty
links. That is the architecture doing its job: it shows the gap before launch,
not after.

### 5.3 Reuse matrix

| Canonical content | Future student | Parent | Current student | Institutional |
| --- | --- | --- | --- | --- |
| Programmes | primary | supporting | — | primary |
| Tuition & scholarships | primary | primary | — | supporting |
| Admissions | primary | supporting | — | supporting |
| Life overview, dormitory | primary | primary | supporting | supporting |
| Spiritual life | supporting | supporting | primary | supporting |
| Statement of faith, vision | supporting | primary | supporting | primary |
| Research | supporting | supporting | — | primary |
| News and events | supporting | supporting | primary | primary |
| Offices and contacts | supporting | primary | supporting | primary |
| Academic calendar | supporting | supporting | primary | supporting |
| Library, student care | — | supporting | primary | — |

Read across: no column owns content. Read down: no row is duplicated.

---

## 6. Navigation model

Three independent mechanisms, plus persistent actions:

| Mechanism | Job | Always available |
| --- | --- | --- |
| **The Threshold** | Guided entry by intention; explains and recommends | From home and from the header control |
| **Directory** | Complete, alphabetical and grouped access to all 45+ destinations | `/directory`, header, footer |
| **Search** | Known-item lookup across labels, programmes, offices, news | `/search`, header, keyboard shortcut |
| **Actions** | Apply, Costs, Visit, Contact | Header at every width, footer |

Rules:

1. The pathway changes order, framing and next steps only.
2. No content is hidden behind a pathway choice.
3. The directory and search never depend on the pathway.
4. A visitor can change pathway from any page in one control, and stays on the
   page they are reading.
5. Choosing a pathway needs no account, form or personal data.
6. No forced sequence: every page is reachable directly.
7. Every page has a stable URL. Browser back, bookmarks and search results all
   work without the pathway state.
8. On a phone the door list never exceeds six lines; intents open one door at a
   time.
9. Apply, Costs, Visit and Contact stay directly accessible from every page at
   every width. At 390 px, Apply and Search are visible in the header, and
   Costs, Visit and Contact are in the first group of the existing Menu.
10. Duplicate labels keep their CIT names and show their group, e.g.
    "Parents · Tuition & Scholarships".

> **Amended 12 December 2026.** Rule 9 was amended when
> `docs/EXPERIENCE-DIRECTION.md` revision 3 was approved. The old rule said the
> four actions "stay visible at every width". The guarantee is direct access,
> not permanent visibility. All four stay reachable from every page, and none
> needs a scroll past Part 5. At 390 px, Apply and Search keep their place in the
> header; Costs, Visit and Contact sit in the first group of the Menu, two taps
> from any page. No second mobile navigation system is added. The earlier note,
> kept as history: the narrowing was recorded on 12 December 2026 against
> `EXPERIENCE-DIRECTION.md` 6.1–6.3 and waited for this approval.

### 6.1 What is deliberately not built

No personalization engine, no cookie-based pathway memory, no behavioural
targeting, no login for public content, no separate subdomain per audience, no
duplicated content repository. The pathway is a deterministic view computed from
the content records.

### 6.2 Why not remember the choice

Remembering the pathway across visits makes assumptions about identity ("you are
a parent because you clicked once") and creates a state the URL cannot explain.
Recommendation: keep the choice for the session only, show it in the header, and
always offer "change". Decision D5.

---

## 7. How The Threshold consumes this model

### 7.1 Resolution, at build time

```
content records  ──►  pathway definitions  ──►  resolved views
   (facts)             (order, framing)          (static HTML)
```

For each pathway, the build resolves its intents in order, each intent to its
destination records and their titles and summaries, plus the next step and the
"also useful" doors. The result is static markup: no runtime query, no client
state required to render.

### 7.2 Resolution, at click time

The door control only changes which static view is shown. It does not fetch or
filter content. Deep links work because every destination is a real page.

### 7.3 Diagram

```
                    ┌──────────────────────────────┐
   Layer 3          │  Authoritative content       │  owners, approvals
                    │  pages, programmes, policy   │
                    └──────────────┬───────────────┘
                                   │ one record per topic
                    ┌──────────────▼───────────────┐
   Layer 2          │  Relationships               │  audiences, intents,
                    │  aliases, related, next step │  topics, status
                    └──────────────┬───────────────┘
                                   │ resolved at build
                    ┌──────────────▼───────────────┐
   Layer 1          │  Experience                  │  doors, intents,
                    │  Threshold, directory, search│  pages, transitions
                    └──────────────────────────────┘
```

### 7.4 What changes in the existing Threshold build

> **Superseded.** The interaction pattern is kept; the visual world and the
> front-door position are released. See `docs/EXPERIENCE-DIRECTION.md`,
> section 10.

| Part | Action |
| --- | --- |
| The question surface, gold rule, door list, panel, "also from here" | Keep — already built and tested |
| Six reasons | Retune to four doors plus the task row (D1) |
| `study`, `costs`, `life`, `apply`, `visit`, `about`, `research`, `connect`, `work`, `find` pages | Keep; they become the canonical destinations |
| `find.html` | Becomes `/directory`, the independent directory |
| Header | Add a visible Search control; keep Talk and Apply |
| Footer | Add the directory, search, calendar, library and the four doors |
| Navigation data | Move from a hand-written label list to the relationship records |

No page needs to be thrown away. The work is a re-grouping of the entry layer and
a data move, not a rewrite.

---

## 8. Technical architecture

### 8.1 Three layers

| Layer | Responsibility | Artefacts | Owner | Change rate |
| --- | --- | --- | --- | --- |
| 1 — Experience | Threshold, pathways, page composition, responsive behaviour, transitions | Next.js routes, components, CSS tokens | Web team | With design |
| 2 — Content and relationships | Canonical records, audience and intent links, aliases, search index, status | `data/content-model.ts` today; a CMS or structured files later | Web team plus content lead | Monthly |
| 3 — Authoritative information | Official facts, programmes, tuition policy, institutional copy, news, assets | Approved pages, PDFs, programme data, admissions system | Named content owners | When the institution changes |

### 8.2 Implementation shape

- **Next.js app** (already in the lab), static or incrementally rendered routes.
- **Content records** compiled at build; no database is required to launch.
  A CMS can sit behind Layer 3 later without changing Layer 1.
- **Search index** generated from the same records at build; client-side for the
  first version, with labels, programme names, offices and news in scope.
- **Stable routes**, one per canonical record, with a permanent redirect for any
  old URL that changes.
- **External systems** stay external: `apply.calvin.ac.id`, KEPLER, Moodle. The
  public site links to them, states what they are, and never mirrors their
  content. Single sign-on is out of scope for this phase.
- **No separate subdomains** for audiences. `calvin.ac.id` stays one site.
- **Accessibility**: WCAG 2.2 AA, following `docs/accessibility-contract.md`;
  the Threshold build already records 0 axe violations in 55 runs.

### 8.3 Why deterministic relations, not personalization

The model is a lookup, not a prediction. It is auditable: anyone can read a
record and see which doors show it and why. It fails safely: if a relation is
wrong, a link is in the wrong order, not a page is missing. It needs no consent,
no tracking and no model.

---

## 9. Gaps, conflicts and approvals

### 9.1 Blocking gaps (cannot launch the parent or student pathway without them)

| Gap | Why it blocks | Owner needed |
| --- | --- | --- |
| Tuition figures, per programme and intake | "Plan the cost" is a primary parent and student intent | Finance / Admissions |
| Scholarship names, criteria, amounts, deadlines | Same | Admissions / Scholarship office |
| Admission requirements and document list | Apply intent | Admissions |
| Programme detail: curriculum per programme, entry requirements, outcomes | Programme pages are names only | Academic office per faculty |
| Academic calendar dates | Current-student intent | Academic administration |
| Library hours, access, catalogue link | Current-student intent | Library |
| KEPLER and Moodle: URL, purpose, access rule | Current-student intent | IT |
| Student care and safety: what is published | Parent trust intent | Student affairs |
| Leadership, governance, history, statement of faith | Institutional trust intent | Rectorate |

### 9.2 Conflicts to resolve

| Conflict | Detail | Recommendation |
| --- | --- | --- |
| Nine programme names vs nine programme pages | Names and concentrations exist; no per-programme page content | Build one template, request content per programme |
| "About" holds eight items of different kinds | Identity, faith, research, partnerships and the future campus in one group | Split into identity / academics / research / institution, inside the doors only |
| Two "Life" ideas | The live site's Life at Calvin page and the six nav labels | One overview page owns the explanation; the six labels become its sections |
| Offices acronyms | LPMI and LPPM meanings inferred; PPKPT unknown | Confirm full names and a one-line purpose for each |
| 88.8% and the BSD figures | Used in the explorations; basis not re-verified | Confirm source, cohort and date before publication |
| Alumni stories | Four quotes exist on the live site; class years vary by page | One approved version per person, with consent |
| Photography | Student faces in campus photos; one AI-generated image in the assets | Confirm consent and do not use the AI image |

**Checked 12 December 2026.** CIT publishes 88.8% on its "What and Why CIT"
page (average of the last three cohorts) and 44.4k sqm on its home page. Both
are CIT's own figures; the cohort years and the method are still missing. CIT's
own pages also give both 9 and 10 undergraduate programmes: Computational
Biology is on the admissions site and in the menu, but not on the Undergraduate
Program page. See `docs/EXPERIENCE-DIRECTION.md`, V1 and V12.

### 9.3 Content that exists but has no approved label

Scholarship page, alumni stories page, campaign pages, and the e-PMB guide. Each
needs a decision: canonical page, redirect, or archive.

---

## 10. Risks

| Risk | How this model answers it |
| --- | --- |
| Four sites in one | One domain, one content set, pathways are views |
| Duplicated facts that disagree | One canonical record per topic; aliases cannot hold facts |
| Audience gating | Directory and search are independent; no content is hidden |
| Extra navigation complexity | Four doors, then intents, then pages; the directory is the escape hatch |
| Mobile overload | Six lines maximum per surface; one door at a time |
| Content rot | Owner, status and review date on every record |
| Personalization creep | Deterministic relations only; no tracking |
| Thin pages presented as full ones | Gaps are listed and no page invents content |

---

## 11. Validation plan

Test before implementation, on a clickable static prototype (the existing
Threshold build with the door set changed), with at least 5 participants in each
audience group — not only CIT staff.

### 11.1 Tasks

| # | Task | Audience | Success criterion |
| --- | --- | --- | --- |
| 1 | Find a programme that fits and say what it covers | Future student | Programme page in ≤2 clicks; can name a concentration |
| 2 | Find what one year costs and whether help exists | Future student, parent | Cost page in ≤2 clicks; finds scholarships |
| 3 | Find out what happens outside class, including chapel and dormitory | Future student, parent | Life overview in ≤2 clicks; explains the relation |
| 4 | Arrange a campus visit | All | Visit route in ≤2 clicks; finds how to book |
| 5 | Judge whether CIT is academically credible | Parent, institutional | Reaches programmes and research; can name evidence |
| 6 | Find today's calendar, library and course systems | Current student | Calendar and systems in ≤2 clicks |
| 7 | Find an office and a named contact | Institutional, parent | Office and a contact route in ≤2 clicks |
| 8 | Reach a page from a different audience than the one chosen | All | 100% success — this is the audience-aware test |

### 11.2 Measures

Success rate, first click, wrong turns, time on task, and one question: "Did this
site try to limit what you could see?" Plus mobile runs at 390 px and a keyboard
run. A tree test (10 participants, no UI) before the clickable test, to check
that the four door words match how people describe themselves.

### 11.3 What would make us reject the door model

- Fewer than 4 of 5 participants find the cost page from the parent door.
- Any participant believes they cannot see content outside their chosen door.
- The directory is used as the first click by more than half of participants —
  that would mean the doors do not match real intentions.

---

## 12. Decisions needed

| # | Decision | Recommendation |
| --- | --- | --- |
| D1 | Four doors or six task reasons as the first screen | **Four doors plus the task row.** It matches the four questions in the brief and keeps costs and visits visible. The six reasons become intents. **Still open.** The same question is recorded as D11 in `docs/EXPERIENCE-DIRECTION.md` 3.5 and 13.2. Both variants are compared in the prototype, so this recommendation is not a decision. |
| D2 | Where alumni and staff sit | Inside door 3 as named blocks, not a fifth door, until there is evidence |
| D3 | Pathway URLs (`/for/parents`) or door state only | Provide `/for/parents` and `/for/students` as context entry pages that link to canonical content; never a duplicate tree |
| D4 | A public current-student hub | **Yes**, `/students`, with links out to KEPLER and Moodle; authenticated services stay in their own systems |
| D5 | Remember the chosen pathway | Session only, shown in the header, always changeable |
| D6 | Publish tuition figures or "request the schedule" | **Publish.** A parent pathway without a number does not answer the question |
| D7 | Who approves each canonical record | Name one owner per section before build; no page without an owner |
| D8 | Directory scope | All public destinations, including external systems, with their type stated |

---

## 13. What this proposal does not do

- It does not restyle or rebuild the live site.
- It does not add a CMS, a database or a personalization service.
- It does not invent tuition, scholarship, calendar, leadership or policy facts.
- It does not remove or rename any of the 48 labels.
- It does not add a fifth audience door.
- It does not claim validation it has not had: the audience model is untested.

---

## Appendix A — Destination inventory

Status key: **C** = content confirmed on `calvin.ac.id`; **P** = partial content
(name, or one fact, but not a page); **L** = approved label only, no content
found; **X** = external system.

| Label | Group today | Canonical target | Status |
| --- | --- | --- | --- |
| Explore Study Programs | Academics | `/study` | C |
| Other Programs | Academics | `/study/other` | L |
| Academic Calendar | Academics, Helpful Links | `/academic-calendar` | L |
| Faculty & Mentors | Academics | `/study/faculty` | L |
| How to Apply | Admissions | `/apply` | C |
| Tuition & Scholarships | Admissions, Parents | `/costs` | P |
| Referral Program | Admissions | `/apply/referral` | L |
| Schedule a Visit | Admissions, Parents | `/visit` | C |
| Admissions FAQ | Admissions | `/apply/faq` | L |
| Apply Now | Admissions, action | `apply.calvin.ac.id` | X |
| Spiritual Life | Life at Calvin | `/life/spiritual` | P |
| Dormitory Life | Life at Calvin | `/life/dormitory` | C |
| Student Life | Life at Calvin | `/life/student` | P |
| Student Care | Life at Calvin | `/life/care` | L |
| Career & Calling | Life at Calvin | `/life/career` | P |
| Campus Spaces | Life at Calvin | `/life/spaces` | C |
| Calvin in Brief | About | `/about` | P |
| Vision & Mission | About | `/about/vision` | L |
| Calvin Research Center | About | `/research` | C |
| More Than Education | About | `/about/formation` | P |
| Statement of Faith | About | `/about/faith` | L |
| Reformed Liberal Arts Curriculum (RLAC) | About | `/about/curriculum` | P |
| Partnerships | About | `/about/partnerships` | P |
| Future of Calvin | About | `/about/future` | C |
| News | News & Events | `/news` | C |
| Events | News & Events | `/events` | L |
| Student Achievements | News & Events | `/news/achievements` | P |
| Gallery | News & Events | `/gallery` | L |
| Wonder Space | More to Explore | `/study/other#wonder-space` | L |
| The U Project | More to Explore | `/study/other#u-project` | L |
| Your Next Chapter | More to Explore | `/study/other#next-chapter` | L |
| Challenge Accepted! | More to Explore | `/study/other#challenge-accepted` | L |
| What Parents Need to Know | Parents | `/parents` | L |
| Parent Stories | Parents | `/news/stories` | L |
| Parent FAQ | Parents | `/parents/faq` | L |
| Alumni Stories | Alumni | `/news/stories` | C |
| Honor Graduates | Alumni | `/alumni/honours` | L |
| Alumni Events | Alumni | `/events` | L |
| Rectorate | Offices | `/connect/offices#rectorate` | L |
| LPMI | Offices | `/connect/offices#lpmi` | L |
| LPPM | Offices | `/connect/offices#lppm` | L |
| PPKPT | Offices | `/connect/offices#ppkpt` | L |
| Library | Helpful Links | `/connect/library` | L |
| Vocations at Calvin | Helpful Links | `/work` | L |
| Contact Us | Helpful Links | `/connect` | C |
| Request Info | Action | `/connect` | L |
| Search CIT | Action | `/search` | L |
| Visit Calvin | Action | `/visit` | C |
| KEPLER | System, not in nav | external | X |
| Moodle | System, not in nav | external | X |

Count: 48 labels, 45 canonical targets, 2 new system links, 1 search.

## Appendix B — Content reuse by door

| Canonical record | Door 1 | Door 2 | Door 3 | Door 4 |
| --- | --- | --- | --- | --- |
| Programmes, curriculum | ● | ○ | — | ● |
| Tuition & scholarships | ● | ● | — | ○ |
| Apply | ● | ○ | — | ○ |
| Visit | ● | ● | — | ○ |
| Life, dormitory, spaces | ● | ● | ○ | ○ |
| Spiritual life | ○ | ○ | ● | ○ |
| Identity, faith, vision | ○ | ● | ○ | ● |
| Research | ○ | ○ | — | ● |
| News, events | ○ | ○ | ● | ● |
| Offices, contacts | ○ | ● | ○ | ● |
| Calendar, library, care | ○ | ○ | ● | — |
| Work at Calvin | — | — | ○ | ○ |

● primary  ○ supporting  — not shown in that door

## Appendix C — Content needed before build

| Page | Needed from | Blocks |
| --- | --- | --- |
| `/costs` | Finance, Admissions | Doors 1 and 2 |
| `/parents` | Admissions, Student affairs | Door 2 |
| `/students` | IT, Academic administration | Door 3 |
| `/about/leadership`, `/about/governance` | Rectorate | Door 4 |
| `/about/faith`, `/about/history` | Rectorate | Doors 2 and 4 |
| `/study/*` programme pages | Faculty offices | Doors 1, 2, 4 |
| `/academic-calendar` | Academic administration | Door 3 |
| `/connect/library` | Library | Door 3 |
| `/events`, `/gallery` | Communications | Doors 3 and 4 |
| `/about/policies` | Rectorate | Door 2 |
